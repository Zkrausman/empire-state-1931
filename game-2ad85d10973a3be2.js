var Wu=Object.create;var mh=Object.defineProperty;var ju=Object.getOwnPropertyDescriptor;var e5=Object.getOwnPropertyNames;var t5=Object.getPrototypeOf,i5=Object.prototype.hasOwnProperty;var n5=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var s5=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of e5(e))!i5.call(n,s)&&s!==t&&mh(n,s,{get:()=>e[s],enumerable:!(i=ju(e,s))||i.enumerable});return n};var r5=(n,e,t)=>(t=n!=null?Wu(t5(n)):{},s5(e||!n||!n.__esModule?mh(t,"default",{value:n,enumerable:!0}):t,n));var Vp=n5((kM,pE)=>{pE.exports="./assets/district-VKTVQ7CR.webp"});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var td=0,mc=1,id=2;var Zn=1,nd=2,Ks=3,Li=0,Dt=1,kt=2,Hi=0,zs=1,Ec=2,_c=3,yc=4,sd=5;var Wn=100,rd=101,od=102,ad=103,ld=104,cd=200,fd=201,hd=202,dd=203,Mc=204,Tc=205,pd=206,ud=207,Ad=208,gd=209,md=210,Ed=211,_d=212,yd=213,Md=214,Ho=0,qo=1,Do=2,vs=3,ko=4,$o=5,Xo=6,Yo=7,xc=0,Td=1,xd=2,Bi=0,Sc=1,Rc=2,vc=3,zr=4,Ic=5,Oc=6,bc=7,rc="attached",Sd="detached",Bc=300,In=301,jn=302,Ls=303,ua=304,Lr=306,Ei=1e3,mi=1001,Is=1002,mt=1003,Aa=1004;var es=1005;var We=1006,Hs=1007;var pi=1008;var ni=1009,Cc=1010,Vc=1011,qs=1012,ga=1013,Ci=1014,ui=1015,$t=1016,ma=1017,Ea=1018,Ds=1020,Nc=35902,Uc=35899,Pc=1021,Fc=1022,Xt=1023,Ji=1026,On=1027,bn=1028,_a=1029,Bn=1030,ya=1031;var Ma=1033,Hr=33776,qr=33777,Dr=33778,kr=33779,Ta=35840,xa=35841,Sa=35842,Ra=35843,va=36196,Ia=37492,Oa=37496,ba=37488,Ba=37489,$r=37490,Ca=37491,Va=37808,Na=37809,Ua=37810,Pa=37811,Fa=37812,Ja=37813,wa=37814,Ga=37815,Ka=37816,za=37817,La=37818,Ha=37819,qa=37820,Da=37821,ka=36492,$a=36494,Xa=36495,Ya=36283,Qa=36284,Xr=36285,Za=36286;var Hn=2300,qn=2301,Ko=2302,oc=2303,ac=2400,lc=2401,cc=2402,Rd=2500;var Jc=0,Yr=1,ks=2,vd=3200;var Wa=0,Id=1,cn="",Tt="srgb",Ht="srgb-linear",gr="linear",it="srgb";var zo=7680;var Od=519,bd=512,Bd=513,Cd=514,ja=515,Vd=516,Nd=517,el=518,Ud=519,wc=35044,Cn=35048;var Gc="300 es",Ii=2e3,Os=2001;function o5(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function a5(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=bs("canvas");return n.style.display="block",n}var Eh={},Bs=null;function mr(...n){let e="THREE."+n.shift();Bs?Bs("log",e,...n):console.log(e,...n)}function Fd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Se(...n){n=Fd(n);let e="THREE."+n.shift();if(Bs)Bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ce(...n){n=Fd(n);let e="THREE."+n.shift();if(Bs)Bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ln(...n){let e=n.join(" ");e in Eh||(Eh[e]=!0,Se(...n))}function Jd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wd={[Ho]:qo,[Do]:Xo,[ko]:Yo,[vs]:$o,[qo]:Ho,[Xo]:Do,[Yo]:ko,[$o]:vs},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,ur=Math.PI/180,Dn=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function l5(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function c5(n,e,t){return n!==e?(t-n)/(e-n):0}function Ar(n,e,t){return(1-t)*n+t*e}function f5(n,e,t,i){return Ar(n,e,1-Math.exp(-t*i))}function h5(n,e=1){return e-Math.abs(Kc(n,e*2)-e)}function d5(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function p5(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function u5(n,e){return n+Math.floor(Math.random()*(e-n+1))}function A5(n,e){return n+Math.random()*(e-n)}function g5(n){return n*(.5-Math.random())}function m5(n){n!==void 0&&(_h=n);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E5(n){return n*ur}function _5(n){return n*Dn}function y5(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function M5(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function T5(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function x5(n,e,t,i,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(l*f,a*h,a*d,l*c);break;case"YZY":n.set(a*d,l*f,a*h,l*c);break;case"ZXZ":n.set(a*h,a*d,l*f,l*c);break;case"XZX":n.set(l*f,a*g,a*p,l*c);break;case"YXY":n.set(a*p,l*f,a*g,l*c);break;case"ZYZ":n.set(a*g,a*p,l*f,l*c);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var si={DEG2RAD:ur,RAD2DEG:Dn,generateUUID:Oi,clamp:He,euclideanModulo:Kc,mapLinear:l5,inverseLerp:c5,lerp:Ar,damp:f5,pingpong:h5,smoothstep:d5,smootherstep:p5,randInt:u5,randFloat:A5,randFloatSpread:g5,seededRandom:m5,degToRad:E5,radToDeg:_5,isPowerOfTwo:y5,ceilPowerOfTwo:M5,floorPowerOfTwo:T5,setQuaternionFromProperEuler:x5,normalize:rt,denormalize:vi},Ke=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],m=r[o+3];if(h!==m||a!==d||c!==p||f!==g){let u=a*d+c*p+f*g+h*m;u<0&&(d=-d,p=-p,g=-g,m=-m,u=-u);let A=1-l;if(u<.9995){let T=Math.acos(u),I=Math.sin(T);A=Math.sin(A*T)/I,l=Math.sin(l*T)/I,a=a*A+d*l,c=c*A+p*l,f=f*A+g*l,h=h*A+m*l}else{a=a*A+d*l,c=c*A+p*l,f=f*A+g*l,h=h*A+m*l;let T=1/Math.sqrt(a*a+c*c+f*f+h*h);a*=T,c*=T,f*=T,h*=T}}e[t]=a,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],f=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=l*g+f*h+a*p-c*d,e[t+1]=a*g+f*d+c*h-l*p,e[t+2]=c*g+f*p+l*d-a*h,e[t+3]=f*g-l*h-a*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),f=l(s/2),h=l(r/2),d=a(i/2),p=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=d*f*h+c*p*g,this._y=c*p*h-d*f*g,this._z=c*f*g+d*p*h,this._w=c*f*h-d*p*g;break;case"YXZ":this._x=d*f*h+c*p*g,this._y=c*p*h-d*f*g,this._z=c*f*g-d*p*h,this._w=c*f*h+d*p*g;break;case"ZXY":this._x=d*f*h-c*p*g,this._y=c*p*h+d*f*g,this._z=c*f*g+d*p*h,this._w=c*f*h-d*p*g;break;case"ZYX":this._x=d*f*h-c*p*g,this._y=c*p*h+d*f*g,this._z=c*f*g-d*p*h,this._w=c*f*h+d*p*g;break;case"YZX":this._x=d*f*h+c*p*g,this._y=c*p*h+d*f*g,this._z=c*f*g-d*p*h,this._w=c*f*h-d*p*g;break;case"XZY":this._x=d*f*h-c*p*g,this._y=c*p*h-d*f*g,this._z=c*f*g+d*p*h,this._w=c*f*h+d*p*g;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],f=t[6],h=t[10],d=i+l+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>l&&i>h){let p=2*Math.sqrt(1+i-l-h);this._w=(f-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+f)/p}else{let p=2*Math.sqrt(1+h-i-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,f=t._w;return this._x=i*f+o*l+s*c-r*a,this._y=s*f+o*a+r*l-i*c,this._z=r*f+o*c+i*a-s*l,this._w=o*f-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),f=Math.sin(c);a=Math.sin(a*c)/f,t=Math.sin(t*c)/f,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*i),f=2*(l*t-r*s),h=2*(r*i-o*t);return this.x=t+a*c+o*h-l*f,this.y=i+a*f+l*c-r*h,this.z=s+a*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new J,yh=new fi,Ue=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c)}set(e,t,i,s,r,o,l,a,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=a,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],f=i[4],h=i[7],d=i[2],p=i[5],g=i[8],m=s[0],u=s[3],A=s[6],T=s[1],I=s[4],y=s[7],x=s[2],S=s[5],v=s[8];return r[0]=o*m+l*T+a*x,r[3]=o*u+l*I+a*S,r[6]=o*A+l*y+a*v,r[1]=c*m+f*T+h*x,r[4]=c*u+f*I+h*S,r[7]=c*A+f*y+h*v,r[2]=d*m+p*T+g*x,r[5]=d*u+p*I+g*S,r[8]=d*A+p*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],f=e[8];return t*o*f-t*l*c-i*r*f+i*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],f=e[8],h=f*o-l*c,d=l*a-f*r,p=c*r-o*a,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=h*m,e[1]=(s*c-f*i)*m,e[2]=(l*i-s*o)*m,e[3]=d*m,e[4]=(f*t-s*a)*m,e[5]=(s*r-l*t)*m,e[6]=p*m,e[7]=(i*a-c*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Ue,Mh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S5(){let n={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=en(s.r),s.g=en(s.g),s.b=en(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ln("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ln("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ht]:{primaries:e,whitePoint:i,transfer:gr,toXYZ:Mh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Mh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),n}var Le=S5();function en(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=bs("canvas")),hs.width=e.width,hs.height=e.height;let s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=en(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(en(t[i]/255)*255):t[i]=en(t[i]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R5=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R5++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var v5=0,wl=new J,Nt=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,s=mi,r=We,o=pi,l=Xt,a=ni,c=n.DEFAULT_ANISOTROPY,f=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v5++}),this.uuid=Oi(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Bc;Nt.DEFAULT_ANISOTROPY=1;var Qe=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,c=a[0],f=a[4],h=a[8],d=a[1],p=a[5],g=a[9],m=a[2],u=a[6],A=a[10];if(Math.abs(f-d)<.01&&Math.abs(h-m)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+m)<.1&&Math.abs(g+u)<.1&&Math.abs(c+p+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,y=(p+1)/2,x=(A+1)/2,S=(f+d)/4,v=(h+m)/4,E=(g+u)/4;return I>y&&I>x?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=S/i,r=v/i):y>x?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=E/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=v/r,s=E/r),this.set(i,s,r,t),this}let T=Math.sqrt((u-g)*(u-g)+(h-m)*(h-m)+(d-f)*(d-f));return Math.abs(T)<.001&&(T=1),this.x=(u-g)/T,this.y=(h-m)/T,this.z=(d-f)/T,this.w=Math.acos((c+p+A-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Nt(s),o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Er=class extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ne=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,l,a,c,f,h,d,p,g,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c,f,h,d,p,g,m,u)}set(e,t,i,s,r,o,l,a,c,f,h,d,p,g,m,u){let A=this.elements;return A[0]=e,A[4]=t,A[8]=i,A[12]=s,A[1]=r,A[5]=o,A[9]=l,A[13]=a,A[2]=c,A[6]=f,A[10]=h,A[14]=d,A[3]=p,A[7]=g,A[11]=m,A[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*f,p=o*h,g=l*f,m=l*h;t[0]=a*f,t[4]=-a*h,t[8]=c,t[1]=p+g*c,t[5]=d-m*c,t[9]=-l*a,t[2]=m-d*c,t[6]=g+p*c,t[10]=o*a}else if(e.order==="YXZ"){let d=a*f,p=a*h,g=c*f,m=c*h;t[0]=d+m*l,t[4]=g*l-p,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-l,t[2]=p*l-g,t[6]=m+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*f,p=a*h,g=c*f,m=c*h;t[0]=d-m*l,t[4]=-o*h,t[8]=g+p*l,t[1]=p+g*l,t[5]=o*f,t[9]=m-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*f,p=o*h,g=l*f,m=l*h;t[0]=a*f,t[4]=g*c-p,t[8]=d*c+m,t[1]=a*h,t[5]=m*c+d,t[9]=p*c-g,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,p=o*c,g=l*a,m=l*c;t[0]=a*f,t[4]=m-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-l*f,t[2]=-c*f,t[6]=p*h+g,t[10]=d-m*h}else if(e.order==="XZY"){let d=o*a,p=o*c,g=l*a,m=l*c;t[0]=a*f,t[4]=-h,t[8]=c*f,t[1]=d*h+m,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=l*f,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I5,e,O5)}lookAt(e,t,i){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),gn.crossVectors(i,ai),gn.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),gn.crossVectors(i,ai)),gn.normalize(),Ao.crossVectors(ai,gn),s[0]=gn.x,s[4]=Ao.x,s[8]=ai.x,s[1]=gn.y,s[5]=Ao.y,s[9]=ai.y,s[2]=gn.z,s[6]=Ao.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],f=i[1],h=i[5],d=i[9],p=i[13],g=i[2],m=i[6],u=i[10],A=i[14],T=i[3],I=i[7],y=i[11],x=i[15],S=s[0],v=s[4],E=s[8],R=s[12],B=s[1],N=s[5],b=s[9],V=s[13],C=s[2],U=s[6],H=s[10],K=s[14],$=s[3],D=s[7],j=s[11],te=s[15];return r[0]=o*S+l*B+a*C+c*$,r[4]=o*v+l*N+a*U+c*D,r[8]=o*E+l*b+a*H+c*j,r[12]=o*R+l*V+a*K+c*te,r[1]=f*S+h*B+d*C+p*$,r[5]=f*v+h*N+d*U+p*D,r[9]=f*E+h*b+d*H+p*j,r[13]=f*R+h*V+d*K+p*te,r[2]=g*S+m*B+u*C+A*$,r[6]=g*v+m*N+u*U+A*D,r[10]=g*E+m*b+u*H+A*j,r[14]=g*R+m*V+u*K+A*te,r[3]=T*S+I*B+y*C+x*$,r[7]=T*v+I*N+y*U+x*D,r[11]=T*E+I*b+y*H+x*j,r[15]=T*R+I*V+y*K+x*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],f=e[2],h=e[6],d=e[10],p=e[14],g=e[3],m=e[7],u=e[11],A=e[15],T=a*p-c*d,I=l*p-c*h,y=l*d-a*h,x=o*p-c*f,S=o*d-a*f,v=o*h-l*f;return t*(m*T-u*I+A*y)-i*(g*T-u*x+A*S)+s*(g*I-m*x+A*v)-r*(g*y-m*S+u*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],f=e[10];return t*(o*f-l*c)-i*(r*f-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],f=e[8],h=e[9],d=e[10],p=e[11],g=e[12],m=e[13],u=e[14],A=e[15],T=t*l-i*o,I=t*a-s*o,y=t*c-r*o,x=i*a-s*l,S=i*c-r*l,v=s*c-r*a,E=f*m-h*g,R=f*u-d*g,B=f*A-p*g,N=h*u-d*m,b=h*A-p*m,V=d*A-p*u,C=T*V-I*b+y*N+x*B-S*R+v*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=(l*V-a*b+c*N)*U,e[1]=(s*b-i*V-r*N)*U,e[2]=(m*v-u*S+A*x)*U,e[3]=(d*S-h*v-p*x)*U,e[4]=(a*B-o*V-c*R)*U,e[5]=(t*V-s*B+r*R)*U,e[6]=(u*y-g*v-A*I)*U,e[7]=(f*v-d*y+p*I)*U,e[8]=(o*b-l*B+c*E)*U,e[9]=(i*B-t*b-r*E)*U,e[10]=(g*S-m*y+A*T)*U,e[11]=(h*y-f*S-p*T)*U,e[12]=(l*R-o*N-a*E)*U,e[13]=(t*N-i*R+s*E)*U,e[14]=(m*I-g*x-u*T)*U,e[15]=(f*x-h*I+d*T)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,c=r*o,f=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,f*l+i,f*a-s*o,0,c*a-s*l,f*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,f=o+o,h=l+l,d=r*c,p=r*f,g=r*h,m=o*f,u=o*h,A=l*h,T=a*c,I=a*f,y=a*h,x=i.x,S=i.y,v=i.z;return s[0]=(1-(m+A))*x,s[1]=(p+y)*x,s[2]=(g-I)*x,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(d+A))*S,s[6]=(u+T)*S,s[7]=0,s[8]=(g+I)*v,s[9]=(u-T)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),l=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let c=1/o,f=1/l,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=f,Ti.elements[5]*=f,Ti.elements[6]*=f,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Ii,a=!1){let c=this.elements,f=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,m;if(a)g=r/(o-r),m=o*r/(o-r);else if(l===Ii)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(l===Os)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Ii,a=!1){let c=this.elements,f=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,m;if(a)g=1/(o-r),m=o/(o-r);else if(l===Ii)g=-2/(o-r),m=-(o+r)/(o-r);else if(l===Os)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new J,Ti=new Ne,I5=new J(0,0,0),O5=new J(1,1,1),gn=new J,Ao=new J,ai=new J,xh=new Ne,Sh=new fi,tn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],f=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b5=0,Rh=new J,ps=new fi,$i=new Ne,go=new J,or=new J,B5=new J,C5=new fi,vh=new J(1,0,0),Ih=new J(0,1,0),Oh=new J(0,0,1),bh={type:"added"},V5={type:"removed"},us={type:"childadded",child:null},Gl={type:"childremoved",child:null},dt=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b5++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new tn,i=new fi,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ue}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(or,go,this.up):$i.lookAt(go,or,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ps.setFromRotationMatrix($i),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),us.child=e,this.dispatchEvent(us),us.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V5),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,B5),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,C5,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,f=a.length;c<f;c++){let h=a[c];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(l){let a=[];for(let c in l){let f=l[c];delete f.metadata,a.push(f)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dt.DEFAULT_UP=new J(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},N5={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let u=t.getJointPose(m,i),A=this._getHandJoint(c,m);u!==null&&(A.matrix.fromArray(u.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=u.radius),A.visible=u!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(N5)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Le.workingColorSpace){return this.r=e,this.g=t,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Le.workingColorSpace){if(e=Kc(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kl(o,r,e+1/3),this.g=Kl(o,r,e),this.b=Kl(o,r,e-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=Gd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Le.workingToColorSpace(Jt.copy(this),e),Math.round(He(Jt.r*255,0,255))*65536+Math.round(He(Jt.g*255,0,255))*256+Math.round(He(Jt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Le.workingColorSpace){Le.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,f=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=f<=.5?h/(o+l):h/(2-o-l),o){case i:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-i)/h+2;break;case r:a=(i-s)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=f,e}getRGB(e,t=Le.workingColorSpace){return Le.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Tt){Le.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(mo);let i=Ar(mn.h,mo.h,t),s=Ar(mn.s,mo.s,t),r=Ar(mn.l,mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Oe;Oe.NAMES=Gd;var yr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new J,Xi=new J,zl=new J,Yi=new J,As=new J,gs=new J,Bh=new J,Ll=new J,Hl=new J,ql=new J,Dl=new Qe,kl=new Qe,$l=new Qe,Tn=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Xi.subVectors(i,t),zl.subVectors(e,t);let o=xi.dot(xi),l=xi.dot(Xi),a=xi.dot(zl),c=Xi.dot(Xi),f=Xi.dot(zl),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*a-l*f)*d,g=(o*f-l*a)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,Yi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Yi.x),a.addScaledVector(o,Yi.y),a.addScaledVector(l,Yi.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Dl.setScalar(0),kl.setScalar(0),$l.setScalar(0),Dl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Xi.subVectors(e,t),xi.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),xi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;As.subVectors(s,i),gs.subVectors(r,i),Ll.subVectors(e,i);let a=As.dot(Ll),c=gs.dot(Ll);if(a<=0&&c<=0)return t.copy(i);Hl.subVectors(e,s);let f=As.dot(Hl),h=gs.dot(Hl);if(f>=0&&h<=f)return t.copy(s);let d=a*h-f*c;if(d<=0&&a>=0&&f<=0)return o=a/(a-f),t.copy(i).addScaledVector(As,o);ql.subVectors(e,r);let p=As.dot(ql),g=gs.dot(ql);if(g>=0&&p<=g)return t.copy(r);let m=p*c-a*g;if(m<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(i).addScaledVector(gs,l);let u=f*g-p*h;if(u<=0&&h-f>=0&&p-g>=0)return Bh.subVectors(r,s),l=(h-f)/(h-f+(p-g)),t.copy(s).addScaledVector(Bh,l);let A=1/(u+m+d);return o=m*A,l=d*A,t.copy(i).addScaledVector(As,o).addScaledVector(gs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),_o.subVectors(this.max,ar),ms.subVectors(e.a,ar),Es.subVectors(e.b,ar),_s.subVectors(e.c,ar),En.subVectors(Es,ms),_n.subVectors(_s,Es),wn.subVectors(ms,_s);let t=[0,-En.z,En.y,0,-_n.z,_n.y,0,-wn.z,wn.y,En.z,0,-En.x,_n.z,0,-_n.x,wn.z,0,-wn.x,-En.y,En.x,0,-_n.y,_n.x,0,-wn.y,wn.x,0];return!Xl(t,ms,Es,_s,_o)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,ms,Es,_s,_o))?!1:(yo.crossVectors(En,_n),t=[yo.x,yo.y,yo.z],Xl(t,ms,Es,_s,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new J,new J,new J,new J,new J,new J,new J,new J],Si=new J,Eo=new hi,ms=new J,Es=new J,_s=new J,En=new J,_n=new J,wn=new J,ar=new J,_o=new J,yo=new J,Gn=new J;function Xl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gn.fromArray(n,r);let l=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),a=e.dot(Gn),c=t.dot(Gn),f=i.dot(Gn);if(Math.max(-Math.max(a,c,f),Math.min(a,c,f))>l)return!1}return!0}var ji=U5();function U5(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(i[a]=0,i[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(i[a]=1024>>-c-14,i[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(i[a]=c+15<<10,i[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(i[a]=31744,i[a|256]=64512,s[a]=24,s[a|256]=24):(i[a]=31744,i[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,r[a]=c|f}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function P5(n){Math.abs(n)>65504&&Se("DataUtils.toHalfFloat(): Value out of range."),n=He(n,-65504,65504),ji.floatView[0]=n;let e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function F5(n){let e=n>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(n&1023)]+ji.exponentTable[e],ji.floatView[0]}var Tr=class{static toHalfFloat(e){return P5(e)}static fromHalfFloat(e){return F5(e)}},vt=new J,Mo=new Ke,J5=0,At=class extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J5++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var xr=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sr=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},w5=new hi,lr=new J,Yl=new J,Zt=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w5.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Yl)),this.expandByPoint(lr.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G5=0,gi=new Ne,Ql=new dt,ys=new J,li=new hi,cr=new hi,Vt=new J,_t=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G5++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o5(e)?Sr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];cr.setFromBufferAttribute(l),this.morphTargetsRelative?(Vt.addVectors(li.min,cr.min),li.expandByPoint(Vt),Vt.addVectors(li.max,cr.max),li.expandByPoint(Vt)):(li.expandByPoint(cr.min),li.expandByPoint(cr.max))}li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,f=l.count;c<f;c++)Vt.fromBufferAttribute(l,c),a&&(ys.fromBufferAttribute(e,c),Vt.add(ys)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new At(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let E=0;E<i.count;E++)l[E]=new J,a[E]=new J;let c=new J,f=new J,h=new J,d=new Ke,p=new Ke,g=new Ke,m=new J,u=new J;function A(E,R,B){c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,B),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,B),f.sub(c),h.sub(c),p.sub(d),g.sub(d);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(N),u.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(N),l[E].add(m),l[R].add(m),l[B].add(m),a[E].add(u),a[R].add(u),a[B].add(u))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,R=T.length;E<R;++E){let B=T[E],N=B.start,b=B.count;for(let V=N,C=N+b;V<C;V+=3)A(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let I=new J,y=new J,x=new J,S=new J;function v(E){x.fromBufferAttribute(s,E),S.copy(x);let R=l[E];I.copy(R),I.sub(x.multiplyScalar(x.dot(R))).normalize(),y.crossVectors(S,R);let N=y.dot(a[E])<0?-1:1;o.setXYZW(E,I.x,I.y,I.z,N)}for(let E=0,R=T.length;E<R;++E){let B=T[E],N=B.start,b=B.count;for(let V=N,C=N+b;V<C;V+=3)v(e.getX(V+0)),v(e.getX(V+1)),v(e.getX(V+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new J,r=new J,o=new J,l=new J,a=new J,c=new J,f=new J,h=new J;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),m=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,u),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,u),l.add(f),a.add(f),c.add(f),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(l,a){let c=l.array,f=l.itemSize,h=l.normalized,d=new c.constructor(a.length*f),p=0,g=0;for(let m=0,u=a.length;m<u;m++){l.isInterleavedBufferAttribute?p=a[m]*l.data.stride+l.offset:p=a[m]*f;for(let A=0;A<f;A++)d[g++]=c[p++]}return new At(d,f,h)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let f=0,h=c.length;f<h;f++){let d=c[f],p=e(d,i);a.push(p)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],f=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(s[a]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Lt=new J,xn=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zl=new J,K5=new J,z5=new Ue,Ri=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zl.subVectors(i,t).cross(K5.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||z5.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L5=0,Wt=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L5++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Tc,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new J,Wl=new J,To=new J,xo=new J,$n=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wl.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(To),l=xo.dot(this.direction),a=-xo.dot(To),c=xo.lengthSq(),f=Math.abs(1-o*o),h,d,p,g;if(f>0)if(h=o*a-l,d=o*l-a,g=r*f,h>=0)if(d>=-g)if(d<=g){let m=1/f;h*=m,d*=m,p=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*a)+c;else d=-r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*a)+c;else d<=-g?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-a),r),p=-h*h+d*(d+2*a)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-a),r),p=d*(d+2*a)+c):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-a),r),p=-h*h+d*(d+2*a)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wl).addScaledVector(To,d),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,f=l.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,m=t.y-o.y,u=t.z-o.z,A=i.x-o.x,T=i.y-o.y,I=i.z-o.z,y=Math.abs(a),x=Math.abs(c),S=Math.abs(f),v,E,R,B,N,b,V,C,U,H,K,$;if(y>=x&&y>=S?(R=a,b=h,U=g,$=A,a>=0?(v=c,E=f,B=d,N=p,V=m,C=u,H=T,K=I):(v=f,E=c,B=p,N=d,V=u,C=m,H=I,K=T)):x>=S?(R=c,b=d,U=m,$=T,c>=0?(v=f,E=a,B=p,N=h,V=u,C=g,H=I,K=A):(v=a,E=f,B=h,N=p,V=g,C=u,H=A,K=I)):(R=f,b=p,U=u,$=I,f>=0?(v=a,E=c,B=h,N=d,V=g,C=m,H=A,K=T):(v=c,E=a,B=d,N=h,V=m,C=g,H=T,K=A)),R===0)return null;let D=v/R,j=E/R,te=1/R,_e=B-D*b,ge=N-j*b,Ze=V-D*U,Je=C-j*U,we=H-D*$,X=K-j*$,Z=we*Je-X*Ze,de=_e*X-ge*we,Be=Ze*ge-Je*_e;if(s){if(Z<0||de<0||Be<0)return null}else if((Z<0||de<0||Be<0)&&(Z>0||de>0||Be>0))return null;let ue=Z+de+Be;if(ue===0)return null;let Ve=te*(Z*b+de*U+Be*$);return(ue>0?Ve<0:Ve>0)?null:this.at(Ve/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Wt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ch=new Ne,Kn=new $n,So=new Zt,Vh=new J,Ro=new J,vo=new J,Io=new J,jl=new J,Oo=new J,Nh=new J,bo=new J,Fe=class extends dt{constructor(e=new _t,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Oo.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let f=l[a],h=r[a];f!==0&&(jl.fromBufferAttribute(h,e),o?Oo.addScaledVector(jl,f):Oo.addScaledVector(jl.sub(t),f))}t.add(Oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),Kn.copy(e.ray).recast(e.near),!(So.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(So,Vh)===null||Kn.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Kn.copy(e.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let u=d[g],A=o[u.materialIndex],T=Math.max(u.start,p.start),I=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let y=T,x=I;y<x;y+=3){let S=l.getX(y),v=l.getX(y+1),E=l.getX(y+2);s=Bo(this,A,e,i,c,f,h,S,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let u=g,A=m;u<A;u+=3){let T=l.getX(u),I=l.getX(u+1),y=l.getX(u+2);s=Bo(this,o,e,i,c,f,h,T,I,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let u=d[g],A=o[u.materialIndex],T=Math.max(u.start,p.start),I=Math.min(a.count,Math.min(u.start+u.count,p.start+p.count));for(let y=T,x=I;y<x;y+=3){let S=y,v=y+1,E=y+2;s=Bo(this,A,e,i,c,f,h,S,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let u=g,A=m;u<A;u+=3){let T=u,I=u+1,y=u+2;s=Bo(this,o,e,i,c,f,h,T,I,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function H5(n,e,t,i,s,r,o,l){let a;if(e.side===Dt?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===Li,l),a===null)return null;bo.copy(l),bo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:n}}function Bo(n,e,t,i,s,r,o,l,a,c){n.getVertexPosition(l,Ro),n.getVertexPosition(a,vo),n.getVertexPosition(c,Io);let f=H5(n,e,t,i,Ro,vo,Io,Nh);if(f){let h=new J;Tn.getBarycoord(Nh,Ro,vo,Io,h),s&&(f.uv=Tn.getInterpolatedAttribute(s,l,a,c,h,new Ke)),r&&(f.uv1=Tn.getInterpolatedAttribute(r,l,a,c,h,new Ke)),o&&(f.normal=Tn.getInterpolatedAttribute(o,l,a,c,h,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new J,materialIndex:0};Tn.getNormal(Ro,vo,Io,d.normal),f.face=d,f.barycoord=h}return f}var fr=new Qe,Uh=new Qe,Ph=new Qe,q5=new Qe,Fh=new Ne,Co=new J,ec=new Zt,Jh=new Ne,tc=new $n,Rr=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(s),e.ray.intersectsSphere(ec)!==!1&&(Jh.copy(s).invert(),tc.copy(e.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Uh.fromBufferAttribute(s.attributes.skinIndex,e),Ph.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fr.copy(t),t.set(0,0,0,0)):(fr.set(...t,1),t.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ph.getComponent(r);if(o!==0){let l=Uh.getComponent(r);Fh.multiplyMatrices(i.bones[l].matrixWorld,i.boneInverses[l]),t.addScaledVector(q5.copy(fr).applyMatrix4(Fh),o)}}return t.isVector4&&(t.w=fr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ns=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jt=class extends Nt{constructor(e=null,t=1,i=1,s,r,o,l,a,c=mt,f=mt,h,d){super(null,o,l,a,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wh=new Ne,D5=new Ne,vr=class n{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:D5;wh.multiplyMatrices(l,t[r]),wh.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new jt(t,e,e,Xt,ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Se("Skeleton: No bone found with UUID:",r),o=new Ns),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},nn=class extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new Ne,Gh=new Ne,Vo=[],Kh=new hi,k5=new Ne,hr=new Fe,dr=new Zt,qt=class extends Fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k5)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),Kh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),dr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(i),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Gh.multiplyMatrices(i,Ms),hr.matrixWorld=Gh,hr.raycast(e,Vo);for(let o=0,l=Vo.length;o<l;o++){let a=Vo[o];a.instanceId=r,a.object=this,t.push(a)}Vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jt(new Float32Array(s*this.count),s,this.count,bn,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zn=new Zt,$5=new Ke(.5,.5),No=new J,Us=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],f=r[4],h=r[5],d=r[6],p=r[7],g=r[8],m=r[9],u=r[10],A=r[11],T=r[12],I=r[13],y=r[14],x=r[15];if(s[0].setComponents(c-o,p-f,A-g,x-T).normalize(),s[1].setComponents(c+o,p+f,A+g,x+T).normalize(),s[2].setComponents(c+l,p+h,A+m,x+I).normalize(),s[3].setComponents(c-l,p-h,A-m,x-I).normalize(),i)s[4].setComponents(a,d,u,y).normalize(),s[5].setComponents(c-a,p-d,A-u,x-y).normalize();else if(s[4].setComponents(c-a,p-d,A-u,x-y).normalize(),t===Ii)s[5].setComponents(c+a,p+d,A+u,x+y).normalize();else if(t===Os)s[5].setComponents(a,d,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){zn.center.set(0,0,0);let t=$5.distanceTo(e.center);return zn.radius=.7071067811865476+t,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ps=class extends Wt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new J,ea=new J,zh=new Ne,pr=new $n,Uo=new Zt,ic=new J,Lh=new J,Xn=class extends dt{constructor(e=new _t,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)jo.fromBufferAttribute(t,s-1),ea.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=jo.distanceTo(ea);e.setAttribute("lineDistance",new gt(i,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;zh.copy(s).invert(),pr.copy(e.ray).applyMatrix4(zh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let m=p,u=g-1;m<u;m+=c){let A=f.getX(m),T=f.getX(m+1),I=Po(this,e,pr,a,A,T,m);I&&t.push(I)}if(this.isLineLoop){let m=f.getX(g-1),u=f.getX(p),A=Po(this,e,pr,a,m,u,g-1);A&&t.push(A)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let m=p,u=g-1;m<u;m+=c){let A=Po(this,e,pr,a,m,m+1,m);A&&t.push(A)}if(this.isLineLoop){let m=Po(this,e,pr,a,g-1,p,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Po(n,e,t,i,s,r,o){let l=n.geometry.attributes.position;if(jo.fromBufferAttribute(l,s),ea.fromBufferAttribute(l,r),t.distanceSqToSegment(jo,ea,ic,Lh)>i)return;ic.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ic);if(!(c<e.near||c>e.far))return{distance:c,point:Lh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hh=new J,qh=new J,Ir=class extends Xn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Hh.fromBufferAttribute(t,s),qh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hh.distanceTo(qh);e.setAttribute("lineDistance",new gt(i,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Or=class extends Xn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Wt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dh=new Ne,fc=new $n,Fo=new Zt,Jo=new J,br=class extends dt{constructor(e=new _t,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Dh.copy(s).invert(),fc.copy(e.ray).applyMatrix4(Dh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,m=p;g<m;g++){let u=c.getX(g);Jo.fromBufferAttribute(h,u),kh(Jo,u,a,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p;g<m;g++)Jo.fromBufferAttribute(h,g),kh(Jo,g,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function kh(n,e,t,i,s,r,o){let l=fc.distanceSqToPoint(n);if(l<t){let a=new J;fc.closestPointToPoint(n,a),a.applyMatrix4(i);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Br=class extends Nt{constructor(e=[],t=In,i,s,r,o,l,a,c,f){super(e,t,i,s,r,o,l,a,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Sn=class extends Nt{constructor(e,t,i=Ci,s,r,o,l=mt,a=mt,c,f=Ji,h=1){if(f!==Ji&&f!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,l,a,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends Sn{constructor(e,t=Ci,i=In,s,r,o=mt,l=mt,a,c=Ji){let f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Js=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],f=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(h,2));function g(m,u,A,T,I,y,x,S,v,E,R){let B=y/v,N=x/E,b=y/2,V=x/2,C=S/2,U=v+1,H=E+1,K=0,$=0,D=new J;for(let j=0;j<H;j++){let te=j*N-V;for(let _e=0;_e<U;_e++){let ge=_e*B-b;D[m]=ge*T,D[u]=te*I,D[A]=C,c.push(D.x,D.y,D.z),D[m]=0,D[u]=0,D[A]=S>0?1:-1,f.push(D.x,D.y,D.z),h.push(_e/v),h.push(1-j/E),K+=1}}for(let j=0;j<E;j++)for(let te=0;te<v;te++){let _e=d+te+U*j,ge=d+te+U*(j+1),Ze=d+(te+1)+U*(j+1),Je=d+(te+1)+U*j;a.push(_e,ge,Je),a.push(ge,Ze,Je),$+=6}l.addGroup(p,$,R),p+=$,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],p=[],g=0,m=[],u=i/2,A=0;T(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(f),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function T(){let y=new J,x=new J,S=0,v=(t-e)/i;for(let E=0;E<=r;E++){let R=[],B=E/r,N=B*(t-e)+e;for(let b=0;b<=s;b++){let V=b/s,C=V*a+l,U=Math.sin(C),H=Math.cos(C);x.x=N*U,x.y=-B*i+u,x.z=N*H,h.push(x.x,x.y,x.z),y.set(U,v,H).normalize(),d.push(y.x,y.y,y.z),p.push(V,1-B),R.push(g++)}m.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let B=m[R][E],N=m[R+1][E],b=m[R+1][E+1],V=m[R][E+1];(e>0||R!==0)&&(f.push(B,N,V),S+=3),(t>0||R!==r-1)&&(f.push(N,b,V),S+=3)}c.addGroup(A,S,0),A+=S}function I(y){let x=g,S=new Ke,v=new J,E=0,R=y===!0?e:t,B=y===!0?1:-1;for(let b=1;b<=s;b++)h.push(0,u*B,0),d.push(0,B,0),p.push(.5,.5),g++;let N=g;for(let b=0;b<=s;b++){let C=b/s*a+l,U=Math.cos(C),H=Math.sin(C);v.x=R*H,v.y=u*B,v.z=R*U,h.push(v.x,v.y,v.z),d.push(0,B,0),S.x=U*.5+.5,S.y=H*.5*B+.5,p.push(S.x,S.y),g++}for(let b=0;b<s;b++){let V=x+b,C=N+b;y===!0?f.push(C,C+1,V):f.push(C+1,C,V),E+=3}c.addGroup(A,E,y===!0?1:2),A+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bi=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),c=l+1,f=a+1,h=e/l,d=t/a,p=[],g=[],m=[],u=[];for(let A=0;A<f;A++){let T=A*d-o;for(let I=0;I<c;I++){let y=I*h-r;g.push(y,-T,0),m.push(0,0,1),u.push(I/l),u.push(1-A/a)}}for(let A=0;A<a;A++)for(let T=0;T<l;T++){let I=T+c*A,y=T+c*(A+1),x=T+1+c*(A+1),S=T+1+c*A;p.push(I,y,S),p.push(y,x,S)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if($h(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if($h(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gt(n){let e={};for(let t=0;t<n.length;t++){let i=ts(n[t]);for(let s in i)e[s]=i[s]}return e}function $h(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X5(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}var Kd={clone:ts,merge:Gt},Y5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Wt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y5,this.fragmentShader=Q5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=X5(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends Wt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var na=class extends Wt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends Wt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Z5(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Xh(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=n[l+a]}return s}function W5(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Gi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends Gi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case lc:r=e,l=2*t-i;break;case cc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case lc:o=e,a=2*i-t;break;case cc:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),m=g*g,u=m*g,A=-d*u+2*d*m-d*g,T=(1+d)*u+(-1.5-2*d)*m+(-.5+d)*g+1,I=(-1-p)*u+(1.5+p)*m+.5*g,y=p*u-p*m;for(let x=0;x!==l;++x)r[x]=A*o[f+x]+T*o[c+x]+I*o[a+x]+y*o[h+x];return r}},oa=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,f=(i-t)/(s-t),h=1-f;for(let d=0;d!==l;++d)r[d]=o[c+d]*h+o[a+d]*f;return r}},aa=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},la=class extends Gi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,f=this.inTangents,h=this.outTangents;if(!f||!h){let g=(i-t)/(s-t),m=1-g;for(let u=0;u!==l;++u)r[u]=o[c+u]*m+o[a+u]*g;return r}let d=l*2,p=e-1;for(let g=0;g!==l;++g){let m=o[c+g],u=o[a+g],A=p*d+g*2,T=h[A],I=h[A+1],y=e*d+g*2,x=f[y],S=f[y+1],v=eA(i,t,T,x,s);r[g]=zd(v,m,I,S,u)}return r}};function zd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function j5(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function eA(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=zd(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=j5(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mn(t,this.TimeBufferType),this.values=Mn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mn(e.times,Array),values:Mn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lo(e.settings)&&(i.settings={inTangents:Mn(e.settings.inTangents,Array),outTangents:Mn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new la(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hn:t=this.InterpolantFactoryMethodDiscrete;break;case qn:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Se("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hn;case this.InterpolantFactoryMethodLinear:return qn;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lo(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){Ce("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Ce("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&a5(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ce("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],f=e[l+1];if(c!==f&&(l!==1||c!==e[0]))if(s)a=!0;else{let h=l*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let m=t[h+g];if(m!==t[d+g]||m!==t[p+g]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let h=l*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=qn;var sn=class extends ii{constructor(e,t,i){super(e,t,i)}};sn.prototype.ValueTypeName="bool";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=Hn;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Nr.prototype.ValueTypeName="color";var rn=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};rn.prototype.ValueTypeName="number";var ca=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),c=e*l;for(let f=c+l;c!==f;c+=4)fi.slerpFlat(r,0,o,c-l,o,c,a);return r}},on=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};on.prototype.ValueTypeName="quaternion";on.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends ii{constructor(e,t,i){super(e,t,i)}};an.prototype.ValueTypeName="string";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=Hn;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Rn.prototype.ValueTypeName="vector";var Ur=class{constructor(e="",t=-1,i=[],s=Rd){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,l=i.length;o!==l;++o)t.push(iA(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ii.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let f=Z5(a);a=Xh(a,1,f),c=Xh(c,1,f),!s&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new rn(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],f=c.name.match(r);if(f&&f.length>1){let h=f[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tA(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rn;case"vector":case"vector2":case"vector3":case"vector4":return Rn;case"color":return Nr;case"quaternion":return on;case"bool":case"boolean":return sn;case"string":return an}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function iA(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tA(n.type);if(n.times===void 0){let i=[],s=[];W5(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Lo(n.settings)&&(t.settings={inTangents:Mn(n.settings.inTangents,Float32Array),outTangents:Mn(n.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Qh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Qh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Qh(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fa=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),a?a(f):f},this.setURLModifier=function(f){return a=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new fa,Ki=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},hc=class extends Error{constructor(e,t){super(e),this.response=t}},ws=class extends Ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:i,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=Wi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,m=0,u=new ReadableStream({start(A){T();function T(){h.read().then(({done:I,value:y})=>{if(I)A.close();else{m+=y.byteLength;let x=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:p});for(let S=0,v=f.length;S<v;S++){let E=f[S];E.onProgress&&E.onProgress(x)}A.enqueue(y),T()}},I=>{A.error(I)})}}});return new Response(u)}else throw new hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Fi.add(`file:${e}`,c);let f=Wi[e];delete Wi[e];for(let h=0,d=f.length;h<d;h++){let p=f[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let f=Wi[e];if(f===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let h=0,d=f.length;h<d;h++){let p=f[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ts=new WeakMap,ha=class extends Ki{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ts.get(o);h===void 0&&(h=[],Ts.set(o,h)),h.push({onLoad:t,onError:s})}return o}let l=bs("img");function a(){f(),t&&t(this);let h=Ts.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Ts.delete(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),Fi.remove(`image:${e}`);let d=Ts.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var Yn=class extends Ki{constructor(e){super(e)}load(e,t,i,s){let r=new Nt,o=new ha(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Qn=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Qn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nc=new Ne,Zh=new J,Wh=new J,Gs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new J,Go=new fi,Pi=new J,Fr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Go,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Go,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wo,Go,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Go,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new J,jh=new Ke,ed=new Ke,yt=class extends Fr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dn*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,jh,ed),t.subVectors(ed,jh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends Gs{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Dn*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Jr=class extends Qn{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pc=class extends Gs{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0}},wr=class extends Qn{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zi=class extends Fr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=f*this.view.offsetY,a=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends Gs{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vn=class extends Qn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ln=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sc=new WeakMap,Gr=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{sc.has(o)===!0?(s&&s(sc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),sc.set(a,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xs=-90,Ss=1,da=class extends dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yt(xs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new yt(xs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new yt(xs,Ss,e,t);o.layers=this.layers,this.add(o);let l=new yt(xs,Ss,e,t);l.layers=this.layers,this.add(l);let a=new yt(xs,Ss,e,t);a.layers=this.layers,this.add(a);let c=new yt(xs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Os)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Lc="\\[\\]\\.:\\/",nA=new RegExp("["+Lc+"]","g"),Hc="[^"+Lc+"]",sA="[^"+Lc.replace("\\.","")+"]",rA=/((?:WC+[\/:])*)/.source.replace("WC",Hc),oA=/(WCOD+)?/.source.replace("WCOD",sA),aA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),lA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),cA=new RegExp("^"+rA+oA+aA+lA+"$"),fA=["material","materials","bones","map"],Ac=class{constructor(e,t,i){let s=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nA,"")}static parseTrackName(e){let t=cA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Ac;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Kr=class extends kn{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var gc=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function qc(n,e,t,i){let s=hA(i);switch(t){case Pc:return n*e;case bn:return n*e/s.components*s.byteLength;case _a:return n*e/s.components*s.byteLength;case Bn:return n*e*2/s.components*s.byteLength;case ya:return n*e*2/s.components*s.byteLength;case Fc:return n*e*3/s.components*s.byteLength;case Xt:return n*e*4/s.components*s.byteLength;case Ma:return n*e*4/s.components*s.byteLength;case Hr:case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:case Ra:return Math.max(n,16)*Math.max(e,8)/4;case Ta:case Sa:return Math.max(n,8)*Math.max(e,8)/2;case va:case Ia:case ba:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case $r:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ka:case $a:case Xa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ya:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xr:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hA(n){switch(n){case ni:case Cc:return{byteLength:1,components:1};case qs:case Vc:case $t:return{byteLength:2,components:1};case ma:case Ea:return{byteLength:2,components:4};case Ci:case ga:case ui:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pA(n){let e=new WeakMap;function t(l,a){let c=l.array,f=l.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(a,d),n.bufferData(a,c,f),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,a,c){let f=a.array,h=a.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,f);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let m=h[p];n.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(n.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var uA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AA=`#ifdef USE_ALPHAHASH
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
#endif`,gA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,EA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_A=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yA=`#ifdef USE_AOMAP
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
#endif`,MA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TA=`#ifdef USE_BATCHING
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
#endif`,xA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IA=`#ifdef USE_IRIDESCENCE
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
#endif`,OA=`#ifdef USE_BUMPMAP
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
#endif`,bA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,UA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,JA=`#define PI 3.141592653589793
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
} // validated`,wA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,GA=`vec3 transformedNormal = objectNormal;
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
#endif`,KA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qA="gl_FragColor = linearToOutputTexel( gl_FragColor );",DA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kA=`#ifdef USE_ENVMAP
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
#endif`,$A=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,XA=`#ifdef USE_ENVMAP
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
#endif`,YA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QA=`#ifdef USE_ENVMAP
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
#endif`,ZA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,pg=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Vm=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Jm=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,wm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Km=`#define TOON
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
}`,zm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:uA,alphahash_pars_fragment:AA,alphamap_fragment:gA,alphamap_pars_fragment:mA,alphatest_fragment:EA,alphatest_pars_fragment:_A,aomap_fragment:yA,aomap_pars_fragment:MA,batching_pars_vertex:TA,batching_vertex:xA,begin_vertex:SA,beginnormal_vertex:RA,bsdfs:vA,iridescence_fragment:IA,bumpmap_pars_fragment:OA,clipping_planes_fragment:bA,clipping_planes_pars_fragment:BA,clipping_planes_pars_vertex:CA,clipping_planes_vertex:VA,color_fragment:NA,color_pars_fragment:UA,color_pars_vertex:PA,color_vertex:FA,common:JA,cube_uv_reflection_fragment:wA,defaultnormal_vertex:GA,displacementmap_pars_vertex:KA,displacementmap_vertex:zA,emissivemap_fragment:LA,emissivemap_pars_fragment:HA,colorspace_fragment:qA,colorspace_pars_fragment:DA,envmap_fragment:kA,envmap_common_pars_fragment:$A,envmap_pars_fragment:XA,envmap_pars_vertex:YA,envmap_physical_pars_fragment:og,envmap_vertex:QA,fog_vertex:ZA,fog_pars_vertex:WA,fog_fragment:jA,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ig,lights_lambert_fragment:ng,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:ag,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:fg,lights_physical_fragment:hg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:ug,lights_fragment_end:Ag,lightprobes_pars_fragment:gg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:Mg,map_pars_fragment:Tg,map_particle_fragment:xg,map_particle_pars_fragment:Sg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Ig,morphcolor_vertex:Og,morphnormal_vertex:bg,morphtarget_pars_vertex:Bg,morphtarget_vertex:Cg,normal_fragment_begin:Vg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Pg,normal_vertex:Fg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:zg,opaque_fragment:Lg,packing:Hg,premultiplied_alpha_fragment:qg,project_vertex:Dg,dithering_fragment:kg,dithering_pars_fragment:$g,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Wg,shadowmask_pars_fragment:jg,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:im,skinnormal_vertex:nm,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:fm,uv_pars_vertex:hm,uv_vertex:dm,worldpos_vertex:pm,background_vert:um,background_frag:Am,backgroundCube_vert:gm,backgroundCube_frag:mm,cube_vert:Em,cube_frag:_m,depth_vert:ym,depth_frag:Mm,distance_vert:Tm,distance_frag:xm,equirect_vert:Sm,equirect_frag:Rm,linedashed_vert:vm,linedashed_frag:Im,meshbasic_vert:Om,meshbasic_frag:bm,meshlambert_vert:Bm,meshlambert_frag:Cm,meshmatcap_vert:Vm,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Pm,meshphong_vert:Fm,meshphong_frag:Jm,meshphysical_vert:wm,meshphysical_frag:Gm,meshtoon_vert:Km,meshtoon_frag:zm,points_vert:Lm,points_frag:Hm,shadow_vert:qm,shadow_frag:Dm,sprite_vert:km,sprite_frag:$m},fe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Di={basic:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Gt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Gt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Gt([fe.points,fe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Gt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Gt([fe.common,fe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Gt([fe.sprite,fe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Gt([fe.common,fe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Gt([fe.lights,fe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Di.physical={uniforms:Gt([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var tl={r:0,b:0,g:0},Xm=new Ne,hp=new Ue;hp.set(-1,0,0,0,1,0,0,0,1);function Ym(n,e,t,i,s,r){let o=new Oe(0),l=s===!0?0:1,a,c,f=null,h=0,d=null;function p(T){let I=T.isScene===!0?T.background:null;if(I&&I.isTexture){let y=T.backgroundBlurriness>0;I=e.get(I,y)}return I}function g(T){let I=!1,y=p(T);y===null?u(o,l):y&&y.isColor&&(u(y,1),I=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,I){let y=p(I);y&&(y.isCubeTexture||y.mapping===Lr)?(c===void 0&&(c=new Fe(new Js(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:ts(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(I.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=Le.getTransfer(y.colorSpace)!==it,(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new Fe(new bi(2,2),new je({name:"BackgroundMaterial",uniforms:ts(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,a.material.toneMapped=Le.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function u(T,I){T.getRGB(tl,zc(n)),t.buffers.color.setClear(tl.r,tl.g,tl.b,I,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,I=1){o.set(T),l=I,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(o,l)},render:g,addToRenderList:m,dispose:A}}function Qm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function l(N,b,V,C,U){let H=!1,K=h(N,C,V,b);r!==K&&(r=K,c(r.object)),H=p(N,C,V,U),H&&g(N,C,V,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(N,b,V,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function a(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function h(N,b,V,C){let U=C.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let K=N.isInstancedMesh===!0?N.id:0,$=H[K];$===void 0&&($={},H[K]=$);let D=$[V.id];D===void 0&&(D={},$[V.id]=D);let j=D[U];return j===void 0&&(j=d(a()),D[U]=j),j}function d(N){let b=[],V=[],C=[];for(let U=0;U<t;U++)b[U]=0,V[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:V,attributeDivisors:C,object:N,attributes:{},index:null}}function p(N,b,V,C){let U=r.attributes,H=b.attributes,K=0,$=V.getAttributes();for(let D in $)if($[D].location>=0){let te=U[D],_e=H[D];if(_e===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),te===void 0||te.attribute!==_e||_e&&te.data!==_e.data)return!0;K++}return r.attributesNum!==K||r.index!==C}function g(N,b,V,C){let U={},H=b.attributes,K=0,$=V.getAttributes();for(let D in $)if($[D].location>=0){let te=H[D];te===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));let _e={};_e.attribute=te,te&&te.data&&(_e.data=te.data),U[D]=_e,K++}r.attributes=U,r.attributesNum=K,r.index=C}function m(){let N=r.newAttributes;for(let b=0,V=N.length;b<V;b++)N[b]=0}function u(N){A(N,0)}function A(N,b){let V=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;V[N]=1,C[N]===0&&(n.enableVertexAttribArray(N),C[N]=1),U[N]!==b&&(n.vertexAttribDivisor(N,b),U[N]=b)}function T(){let N=r.newAttributes,b=r.enabledAttributes;for(let V=0,C=b.length;V<C;V++)b[V]!==N[V]&&(n.disableVertexAttribArray(V),b[V]=0)}function I(N,b,V,C,U,H,K){K===!0?n.vertexAttribIPointer(N,b,V,U,H):n.vertexAttribPointer(N,b,V,C,U,H)}function y(N,b,V,C){m();let U=C.attributes,H=V.getAttributes(),K=b.defaultAttributeValues;for(let $ in H){let D=H[$];if(D.location>=0){let j=U[$];if(j===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let te=j.normalized,_e=j.itemSize,ge=e.get(j);if(ge===void 0)continue;let Ze=ge.buffer,Je=ge.type,we=ge.bytesPerElement,X=Je===n.INT||Je===n.UNSIGNED_INT||j.gpuType===ga;if(j.isInterleavedBufferAttribute){let Z=j.data,de=Z.stride,Be=j.offset;if(Z.isInstancedInterleavedBuffer){for(let ue=0;ue<D.locationSize;ue++)A(D.location+ue,Z.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<D.locationSize;ue++)u(D.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let ue=0;ue<D.locationSize;ue++)I(D.location+ue,_e/D.locationSize,Je,te,de*we,(Be+_e/D.locationSize*ue)*we,X)}else{if(j.isInstancedBufferAttribute){for(let Z=0;Z<D.locationSize;Z++)A(D.location+Z,j.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Z=0;Z<D.locationSize;Z++)u(D.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Z=0;Z<D.locationSize;Z++)I(D.location+Z,_e/D.locationSize,Je,te,_e*we,_e/D.locationSize*Z*we,X)}}else if(K!==void 0){let te=K[$];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(D.location,te);break;case 3:n.vertexAttrib3fv(D.location,te);break;case 4:n.vertexAttrib4fv(D.location,te);break;default:n.vertexAttrib1fv(D.location,te)}}}}T()}function x(){R();for(let N in i){let b=i[N];for(let V in b){let C=b[V];for(let U in C){let H=C[U];for(let K in H)f(H[K].object),delete H[K];delete C[U]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let b=i[N.id];for(let V in b){let C=b[V];for(let U in C){let H=C[U];for(let K in H)f(H[K].object),delete H[K];delete C[U]}}delete i[N.id]}function v(N){for(let b in i){let V=i[b];for(let C in V){let U=V[C];if(U[N.id]===void 0)continue;let H=U[N.id];for(let K in H)f(H[K].object),delete H[K];delete U[N.id]}}}function E(N){for(let b in i){let V=i[b],C=N.isInstancedMesh===!0?N.id:0,U=V[C];if(U!==void 0){for(let H in U){let K=U[H];for(let $ in K)f(K[$].object),delete K[$];delete U[H]}delete V[C],Object.keys(V).length===0&&delete i[b]}}}function R(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:B,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:u,disableUnusedAttributes:T}}function Zm(n,e,t){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function o(a,c,f){f!==0&&(n.drawArraysInstanced(i,a,c,f),t.update(c,i,f))}function l(a,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,f);let d=0;for(let p=0;p<f;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Wm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Xt&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let E=v===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ni&&v!==ui&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=a(c);f!==c&&(Se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),A=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:u,maxAttributes:A,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:y,maxSamples:x,samples:S}}function jm(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ri,l=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,m=h.clipIntersection,u=h.clipShadows,A=n.get(h);if(!s||g===null||g.length===0||r&&!u)r?f(null):c();else{let T=r?0:i,I=T*4,y=A.clippingState||null;a.value=y,y=f(g,d,I,p);for(let x=0;x!==I;++x)y[x]=t[x];A.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=T}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,g){let m=h!==null?h.length:0,u=null;if(m!==0){if(u=a.value,g!==!0||u===null){let A=p+m*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(u===null||u.length<A)&&(u=new Float32Array(A));for(let I=0,y=p;I!==m;++I,y+=4)o.copy(h[I]).applyMatrix4(T,l),o.normal.toArray(u,y),u[y+3]=o.constant}a.value=u,a.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,u}}var Xs=4,e0=6,t0=20,i0=256,Qr=new zi,Hd=new Oe,Dc=null,kc=0,$c=0,Xc=!1,n0=new J,is=new J,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=n0}=r;Dc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,kc,$c),this._renderer.xr.enabled=Xc,e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===In||e.mapping===jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:We,minFilter:We,generateMipmaps:!1,type:$t,format:Xt,colorSpace:Ht,depthBuffer:!1},s=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=s0(r)),this._blurMaterial=o0(r,e,t),this._ggxMaterial=r0(r,e,t)}return s}_compileMaterial(e){let t=new Fe(new _t,e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,i,s,r){let a=new yt(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Hd),h.toneMapping=Bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fe(new Js,new di({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,u=m.material,A=!1,T=e.background;T?T.isColor&&(u.color.copy(T),e.background=null,A=!0):(u.color.copy(Hd),A=!0);for(let I=0;I<6;I++){let y=I%3;y===0?(a.up.set(0,c[I],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+f[I],r.y,r.z)):y===1?(a.up.set(0,0,c[I]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+f[I],r.z)):(a.up.set(0,c[I],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+f[I]));let x=this._cubeSize;$s(s,y*x,I>2?x:0,x,x),h.setRenderTarget(s),A&&h.render(m,a),h.render(e,a)}h.toneMapping=p,h.autoClear=d,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===In||e.mapping===jn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;$s(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Qr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[i];l.material=o;let a=o.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-f*f),d=c*1.25,p=h*d,{_lodMax:g}=this,m=this._sizeLods[i],u=3*m*(i>g-Xs?i-g+Xs:0),A=4*(this._cubeSize-m);a.envMap.value=e.texture,a.roughness.value=p,a.mipInt.value=g-t,$s(r,u,A,3*m,2*m),s.setRenderTarget(r),s.render(l,Qr),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=g-i,$s(e,u,A,3*m,2*m),s.setRenderTarget(e),s.render(l,Qr)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let c=l.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],h=3*f*(s>this._lodMax-Xs?s-this._lodMax+Xs:0),d=4*(this._cubeSize-f);$s(t,h,d,3*f,2*f),o.setRenderTarget(t),o.render(a,Qr)}};function s0(n){let e=[],t=[],i=n,s=n-Xs+1+e0;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let l=1/(o-2),a=-l,c=1+l,f=[a,a,c,a,c,c,a,a,c,c,a,c],h=6,d=6,p=3,g=new Float32Array(p*d*h),m=new Float32Array(p*d*h);for(let A=0;A<h;A++){let T=A%3*2/3-1,I=A>2?0:-1,y=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];g.set(y,p*d*A);for(let x=0;x<d;x++){let S=f[x*2]*2-1,v=f[x*2+1]*2-1;A===0?is.set(1,v,S):A===1?is.set(-S,1,-v):A===2?is.set(-S,v,1):A===3?is.set(-1,v,-S):A===4?is.set(-S,-1,v):is.set(S,v,-1),is.toArray(m,(A*d+x)*p)}}let u=new _t;u.setAttribute("position",new At(g,p)),u.setAttribute("outputDirection",new At(m,p)),t.push(new Fe(u,null)),i>Xs&&i--}return{lodMeshes:t,sizeLods:e}}function qd(n,e,t){let i=new wt(n,e,t);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $s(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function r0(n,e,t){return new je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:i0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function o0(n,e,t){return new je({name:"SphericalGaussianBlur",defines:{SAMPLES:t0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Dd(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function kd(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var sl=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),l=t.minFilter;return t.minFilter===pi&&(t.minFilter=We),new da(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function a0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ls||p===ua)if(e.has(d)){let g=e.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let m=new sl(g.height);return m.fromEquirectangularTexture(n,d),e.set(d,m),d.addEventListener("dispose",c),l(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let p=d.mapping,g=p===Ls||p===ua,m=p===In||p===jn;if(g||m){let u=t.get(d),A=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==A)return i===null&&(i=new nl(n)),u=g?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{let T=d.image;return g&&T&&T.height>0||m&&T&&a(T)?(i===null&&(i=new nl(n)),u=g?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",f),u.texture):null}}}return d}function l(d,p){return p===Ls?d.mapping=In:p===ua&&(d.mapping=jn),d}function a(d){let p=0,g=6;for(let m=0;m<g;m++)d[m]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(d){let p=d.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function l0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ln("WebGLRenderer: "+i+" extension not supported."),s}}}function c0(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function a(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,m=0;if(g===void 0)return;if(p!==null){let T=p.array;m=p.version;for(let I=0,y=T.length;I<y;I+=3){let x=T[I+0],S=T[I+1],v=T[I+2];d.push(x,S,S,v,v,x)}}else{let T=g.array;m=g.version;for(let I=0,y=T.length/3-1;I<y;I+=3){let x=I+0,S=I+1,v=I+2;d.push(x,S,S,v,v,x)}}let u=new(g.count>=65535?Sr:xr)(d,1);u.version=m;let A=r.get(h);A&&e.remove(A),r.set(h,u)}function f(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:l,update:a,getWireframeAttribute:f}}function f0(n,e,t){let i;function s(h){i=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),t.update(d,i,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let m=0;for(let u=0;u<p;u++)m+=d[u];t.update(m,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=f}function h0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d0(n,e,t){let i=new WeakMap,s=new Qe;function r(o,l,a){let c=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(l);if(d===void 0||d.count!==h){let R=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],A=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),m===!0&&(I=3);let y=l.attributes.position.count*I,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*x*4*h),v=new Er(S,y,x,h);v.type=ui,v.needsUpdate=!0;let E=I*4;for(let B=0;B<h;B++){let N=u[B],b=A[B],V=T[B],C=y*x*4*B;for(let U=0;U<N.count;U++){let H=U*E;p===!0&&(s.fromBufferAttribute(N,U),S[C+H+0]=s.x,S[C+H+1]=s.y,S[C+H+2]=s.z,S[C+H+3]=0),g===!0&&(s.fromBufferAttribute(b,U),S[C+H+4]=s.x,S[C+H+5]=s.y,S[C+H+6]=s.z,S[C+H+7]=0),m===!0&&(s.fromBufferAttribute(V,U),S[C+H+8]=s.x,S[C+H+9]=s.y,S[C+H+10]=s.z,S[C+H+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new Ke(y,x)},i.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let g=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function p0(n,e,t,i,s){let r=new WeakMap;function o(c){let f=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return d}function l(){r=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:l}}var u0={[Sc]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function A0(n,e,t,i,s,r){let o=new wt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=new _t;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(c,f),d=new zi(-1,1,1,-1,0,1),p=null,g=null,m=!1,u,A=null,T=[],I=!1;this.setSize=function(y,x){o.setSize(y,x),l!==null&&l.setSize(y,x),a!==null&&a.setSize(y,x);for(let S=0;S<T.length;S++){let v=T[S];v.setSize&&v.setSize(y,x)}},this.setEffects=function(y){T=y,I=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new wt(x,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),a=new wt(x,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));for(let v=0;v<T.length;v++){let E=T[v];E.setSize&&E.setSize(x,S)}},this.begin=function(y,x){if(m||y.toneMapping===Bi&&T.length===0)return!1;if(A=x,x!==null){let S=x.width,v=x.height;(o.width!==S||o.height!==v)&&this.setSize(S,v)}return I===!1&&y.setRenderTarget(o),u=y.toneMapping,y.toneMapping=Bi,!0},this.hasRenderPass=function(){return I},this.end=function(y,x){y.toneMapping=u,m=!0;let S=o,v=l;for(let E=0;E<T.length;E++){let R=T[E];R.enabled!==!1&&(R.render(y,v,S,x),R.needsSwap!==!1&&(S=v,v=v===l?a:l))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,f.defines={},Le.getTransfer(p)===it&&(f.defines.SRGB_TRANSFER="");let E=u0[g];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(A),y.render(h,d),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c.dispose(),f.dispose()}}var dp=new Nt,Zc=new Sn(1,1),pp=new Er,up=new Wo,Ap=new Br,$d=[],Xd=[],Yd=new Float32Array(16),Qd=new Float32Array(9),Zd=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function al(n,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function E0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function y0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Ot(t,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),bt(t,i)}}function M0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Ot(t,i))return;Qd.set(i),n.uniformMatrix3fv(this.addr,!1,Qd),bt(t,i)}}function T0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Ot(t,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),bt(t,i)}}function x0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function v0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function I0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function b0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function C0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=t.isReversedDepthBuffer()?el:ja,r=Zc):r=dp,t.setTexture2D(e||r,s)}function V0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||up,s)}function N0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ap,s)}function U0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pp,s)}function P0(n){switch(n){case 5126:return g0;case 35664:return m0;case 35665:return E0;case 35666:return _0;case 35674:return y0;case 35675:return M0;case 35676:return T0;case 5124:case 35670:return x0;case 35667:case 35671:return S0;case 35668:case 35672:return R0;case 35669:case 35673:return v0;case 5125:return I0;case 36294:return O0;case 36295:return b0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return U0}}function F0(n,e){n.uniform1fv(this.addr,e)}function J0(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function w0(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function G0(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function K0(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z0(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L0(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H0(n,e){n.uniform1iv(this.addr,e)}function q0(n,e){n.uniform2iv(this.addr,e)}function D0(n,e){n.uniform3iv(this.addr,e)}function k0(n,e){n.uniform4iv(this.addr,e)}function $0(n,e){n.uniform1uiv(this.addr,e)}function X0(n,e){n.uniform2uiv(this.addr,e)}function Y0(n,e){n.uniform3uiv(this.addr,e)}function Q0(n,e){n.uniform4uiv(this.addr,e)}function Z0(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Zc:o=dp;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function W0(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function j0(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ap,r[o])}function e1(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pp,r[o])}function t1(n){switch(n){case 5126:return F0;case 35664:return J0;case 35665:return w0;case 35666:return G0;case 35674:return K0;case 35675:return z0;case 35676:return L0;case 5124:case 35670:return H0;case 35667:case 35671:return q0;case 35668:case 35672:return D0;case 35669:case 35673:return k0;case 5125:return $0;case 36294:return X0;case 36295:return Y0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return e1}}var Wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P0(t.type)}},jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function i1(n,e,t){let i=n.name,s=i.length;for(Yc.lastIndex=0;;){let r=Yc.exec(i),o=Yc.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Wd(t,c===void 0?new Wc(l,n,e):new jc(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new ef(l),Wd(t,h)),t=h}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);i1(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n1=37297,s1=0;function r1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var ep=new Ue;function o1(n){Le._getMatrix(ep,Le.workingColorSpace,n);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(Le.getTransfer(n)){case gr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+r1(n.getShaderSource(e),l)}else return r}function a1(n,e){let t=o1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var l1={[Sc]:"Linear",[Rc]:"Reinhard",[vc]:"Cineon",[zr]:"ACESFilmic",[Oc]:"AgX",[bc]:"Neutral",[Ic]:"Custom"};function c1(n,e){let t=l1[e];return t===void 0?(Se("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new J;function f1(){Le.getLuminanceCoefficients(il);let n=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function d1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Wr(n){return n!==""}function ip(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(u1,g1)}var A1=new Map;function g1(n,e){let t=ze[e];if(t===void 0){let i=A1.get(e);if(i!==void 0)t=ze[i],Se('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return tf(t)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(m1,E1)}function E1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _1={[Zn]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function y1(n){return _1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[In]:"ENVMAP_TYPE_CUBE",[jn]:"ENVMAP_TYPE_CUBE",[Lr]:"ENVMAP_TYPE_CUBE_UV"};function T1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":M1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var x1={[jn]:"ENVMAP_MODE_REFRACTION"};function S1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R1={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Td]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function v1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R1[n.combine]||"ENVMAP_BLENDING_NONE"}function I1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function O1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=y1(t),c=T1(t),f=S1(t),h=v1(t),d=I1(t),p=h1(t),g=d1(r),m=s.createProgram(),u,A,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),u.length>0&&(u+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),A.length>0&&(A+=`
`)):(u=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),A=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?ze.tonemapping_pars_fragment:"",t.toneMapping!==Bi?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,a1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),o=tf(o),o=ip(o,t),o=np(o,t),l=tf(l),l=ip(l,t),l=np(l,t),o=sp(o),l=sp(l),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,u=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,A=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let I=T+u+o,y=T+A+l,x=jd(s,s.VERTEX_SHADER,I),S=jd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,x),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(N){if(n.debug.checkShaderErrors){let b=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(x)||"",C=s.getShaderInfoLog(S)||"",U=b.trim(),H=V.trim(),K=C.trim(),$=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,S);else{let j=tp(s,x,"vertex"),te=tp(s,S,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+U+`
`+j+`
`+te)}else U!==""?Se("WebGLProgram: Program Info Log:",U):(H===""||K==="")&&(D=!1);D&&(N.diagnostics={runnable:$,programLog:U,vertexShader:{log:H,prefix:u},fragmentShader:{log:K,prefix:A}})}s.deleteShader(x),s.deleteShader(S),E=new Ys(s,m),R=p1(s,m)}let E;this.getUniforms=function(){return E===void 0&&v(this),E};let R;this.getAttributes=function(){return R===void 0&&v(this),R};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,n1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var b1=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sf(e),t.set(e,i)),i}},sf=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function B1(n){return n===Bn||n===$r||n===Xr}function C1(n,e,t,i,s,r){let o=new _r,l=new nf,a=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return a.add(E),E===0?"uv":`uv${E}`}function m(E,R,B,N,b,V){let C=N.fog,U=b.geometry,H=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,$=e.get(E.envMap||H,K),D=$&&$.mapping===Lr?$.image.height:null,j=p[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&Se("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_e=te!==void 0?te.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Ze,Je,we,X;if(j){let ft=Di[j];Ze=ft.vertexShader,Je=ft.fragmentShader}else{Ze=E.vertexShader,Je=E.fragmentShader;let ft=l.getVertexShaderStage(E),et=l.getFragmentShaderStage(E);l.update(E,ft,et),we=ft.id,X=et.id}let Z=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Be=b.isInstancedMesh===!0,ue=b.isBatchedMesh===!0,Ve=!!E.map,It=!!E.matcap,De=!!$,Ye=!!E.aoMap,ct=!!E.lightMap,$e=!!E.bumpMap&&E.wireframe===!1,ut=!!E.normalMap,Ct=!!E.displacementMap,Qt=!!E.emissiveMap,Et=!!E.metalnessMap,St=!!E.roughnessMap,w=E.anisotropy>0,Ut=E.clearcoat>0,st=E.dispersion>0,O=E.retroreflectivity>0,_=E.iridescence>0,G=E.sheen>0,q=E.transmission>0,Y=w&&!!E.anisotropyMap,ne=Ut&&!!E.clearcoatMap,se=Ut&&!!E.clearcoatNormalMap,Q=Ut&&!!E.clearcoatRoughnessMap,ee=_&&!!E.iridescenceMap,re=_&&!!E.iridescenceThicknessMap,Re=G&&!!E.sheenColorMap,ce=G&&!!E.sheenRoughnessMap,oe=!!E.specularMap,ve=!!E.specularColorMap,be=!!E.specularIntensityMap,Pe=q&&!!E.transmissionMap,F=q&&!!E.thicknessMap,ae=!!E.gradientMap,W=!!E.alphaMap,le=E.alphaTest>0,Ae=!!E.alphaHash,ie=!!E.extensions,Ie=Bi;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let Te={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:Ze,fragmentShader:Je,defines:E.defines,customVertexShaderID:we,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ue,batchingColor:ue&&b._colorsTexture!==null,instancing:Be,instancingColor:Be&&b.instanceColor!==null,instancingMorph:Be&&b.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ve,matcap:It,envMap:De,envMapMode:De&&$.mapping,envMapCubeUVHeight:D,aoMap:Ye,lightMap:ct,bumpMap:$e,normalMap:ut,displacementMap:Ct,emissiveMap:Qt,normalMapObjectSpace:ut&&E.normalMapType===Id,normalMapTangentSpace:ut&&E.normalMapType===Wa,packedNormalMap:ut&&E.normalMapType===Wa&&B1(E.normalMap.format),metalnessMap:Et,roughnessMap:St,anisotropy:w,anisotropyMap:Y,clearcoat:Ut,clearcoatMap:ne,clearcoatNormalMap:se,clearcoatRoughnessMap:Q,dispersion:st,retroreflection:O,iridescence:_,iridescenceMap:ee,iridescenceThicknessMap:re,sheen:G,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:oe,specularColorMap:ve,specularIntensityMap:be,transmission:q,transmissionMap:Pe,thicknessMap:F,gradientMap:ae,opaque:E.transparent===!1&&E.blending===zs&&E.alphaToCoverage===!1,alphaMap:W,alphaTest:le,alphaHash:Ae,combine:E.combine,mapUv:Ve&&g(E.map.channel),aoMapUv:Ye&&g(E.aoMap.channel),lightMapUv:ct&&g(E.lightMap.channel),bumpMapUv:$e&&g(E.bumpMap.channel),normalMapUv:ut&&g(E.normalMap.channel),displacementMapUv:Ct&&g(E.displacementMap.channel),emissiveMapUv:Qt&&g(E.emissiveMap.channel),metalnessMapUv:Et&&g(E.metalnessMap.channel),roughnessMapUv:St&&g(E.roughnessMap.channel),anisotropyMapUv:Y&&g(E.anisotropyMap.channel),clearcoatMapUv:ne&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:se&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(E.sheenRoughnessMap.channel),specularMapUv:oe&&g(E.specularMap.channel),specularColorMapUv:ve&&g(E.specularColorMap.channel),specularIntensityMapUv:be&&g(E.specularIntensityMap.channel),transmissionMapUv:Pe&&g(E.transmissionMap.channel),thicknessMapUv:F&&g(E.thicknessMap.channel),alphaMapUv:W&&g(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ut||w),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!U.attributes.uv&&(Ve||W),fog:!!C,useFog:E.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&ut===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ge,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Ve&&E.map.isVideoTexture===!0&&Le.getTransfer(E.map.colorSpace)===it,decodeVideoTextureEmissive:Qt&&E.emissiveMap.isVideoTexture===!0&&Le.getTransfer(E.emissiveMap.colorSpace)===it,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===kt,flipSided:E.side===Dt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ie&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&E.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=a.has(1),Te.vertexUv2s=a.has(2),Te.vertexUv3s=a.has(3),a.clear(),Te}function u(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)R.push(B),R.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(A(R,E),T(R,E),R.push(n.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function A(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapCubeUVHeight),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.morphAttributeCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function T(E,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function I(E){let R=p[E.type],B;if(R){let N=Di[R];B=Kd.clone(N.uniforms)}else B=E.uniforms;return B}function y(E,R){let B=f.get(R);return B!==void 0?++B.usedTimes:(B=new O1(n,R,E,s),c.push(B),f.set(R,B)),B}function x(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),f.delete(E.cacheKey),E.destroy()}}function S(E){l.remove(E)}function v(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:I,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:v}}function V1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function N1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,g,m,u,A){let T=n[e];return T===void 0?(T={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:u,group:A},n[e]=T):(T.id=d.id,T.object=d,T.geometry=p,T.material=g,T.materialVariant=o(d),T.groupOrder=m,T.renderOrder=d.renderOrder,T.z=u,T.group=A),e++,T}function a(d,p,g,m,u,A,T){T.reversedDepth===!0&&(u=-u);let I=l(d,p,g,m,u,A);g.transmission>0?i.push(I):g.transparent===!0?s.push(I):t.push(I)}function c(d,p,g,m,u,A){let T=l(d,p,g,m,u,A);g.transmission>0?i.unshift(T):g.transparent===!0?s.unshift(T):t.unshift(T)}function f(d,p){t.length>1&&t.sort(d||N1),i.length>1&&i.sort(p||op),s.length>1&&s.sort(p||op)}function h(){for(let d=e,p=n.length;d<p;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:f}}function U1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ap,n.set(i,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Oe};break;case"SpotLight":t={position:new J,direction:new J,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function F1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var J1=0;function w1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G1(n){let e=new P1,t=F1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let s=new J,r=new Ne,o=new Ne;function l(c){let f=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,m=0,u=0,A=0,T=0,I=0,y=0,x=0,S=0,v=0,E=0,R=0,B=0;c.sort(w1);for(let b=0,V=c.length;b<V;b++){let C=c[b],U=C.color,H=C.intensity,K=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Bn?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=U.r*H,h+=U.g*H,d+=U.b*H;else if(C.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(C.sh.coefficients[D],H);B++}else if(C.isSunLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,te=t.get(C);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=$;let _e=j.getViewportCount();for(let ge=0;ge<_e;ge++)i.sunShadowMatrix[m+ge]=j.getMatrix(ge),i.sunShadowCascade[m+ge]=j._cascadeData[ge];m+=_e,g++}i.sun[p]=D,p++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,te=t.get(C);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.directionalShadow[u]=te,i.directionalShadowMap[u]=$,i.directionalShadowMatrix[u]=C.shadow.matrix,x++}i.directional[u]=D,u++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(U).multiplyScalar(H),D.distance=K,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[T]=D;let j=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,j.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[T]=j.matrix,C.castShadow){let te=t.get(C);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.spotShadow[T]=te,i.spotShadowMap[T]=$,v++}T++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(U).multiplyScalar(H),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[I]=D,I++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let j=C.shadow,te=t.get(C);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,te.shadowCameraNear=j.camera.near,te.shadowCameraFar=j.camera.far,i.pointShadow[A]=te,i.pointShadowMap[A]=$,i.pointShadowMatrix[A]=C.shadow.matrix,S++}i.point[A]=D,A++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(H),D.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[y]=D,y++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==u||N.pointLength!==A||N.spotLength!==T||N.rectAreaLength!==I||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==x||N.numPointShadows!==S||N.numSpotShadows!==v||N.numSpotMaps!==E||N.numLightProbes!==B)&&(i.sun.length=p,i.directional.length=u,i.spot.length=T,i.rectArea.length=I,i.point.length=A,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=B,N.sunLength=p,N.directionalLength=u,N.pointLength=A,N.spotLength=T,N.rectAreaLength=I,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=x,N.numPointShadows=S,N.numSpotShadows=v,N.numSpotMaps=E,N.numLightProbes=B,i.version=J1++)}function a(c,f){let h=0,d=0,p=0,g=0,m=0,u=0,A=f.matrixWorldInverse;for(let T=0,I=c.length;T<I;T++){let y=c[T];if(y.isSunLight){let x=i.sun[h];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(A),h++}else if(y.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(A),d++}else if(y.isSpotLight){let x=i.spot[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(A),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(A),g++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(A),o.identity(),r.copy(y.matrixWorld),r.premultiply(A),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(A),p++}else if(y.isHemisphereLight){let x=i.hemi[u];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(A),u++}}}return{setup:l,setupView:a,state:i}}function lp(n){let e=new G1(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function l(d){i.push(d)}function a(d){s.push(d)}function c(){e.setup(t)}function f(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function K1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new lp(n),e.set(s,[l])):r>=o.length?(l=new lp(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`,H1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],q1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],cp=new Ne,Zr=new J,Qc=new J;function D1(n,e,t){let i=new Us,s=new Ke,r=new Ke,o=new Qe,l=new na,a=new sa,c={},f=t.maxTextureSize,h={[Li]:Dt,[Dt]:Li,[kt]:kt},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:z1,fragmentShader:L1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Fe(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zn;let A=this.type;this.render=function(S,v,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;this.type===nd&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zn);let R=n.getRenderTarget(),B=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),b=n.state;b.setBlending(Hi),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let V=A!==this.type;V&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=S.length;C<U;C++){let H=S[C],K=H.shadow;if(K===void 0){Se("WebGLShadowMap:",H,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let $=K.getFrameExtents();s.multiply($),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/$.x),s.x=r.x*$.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/$.y),s.y=r.y*$.y,K.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=D,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ks){if(H.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new wt(s.x,s.y,{format:Bn,type:$t,minFilter:We,magFilter:We,generateMipmaps:!1}),K.map.texture.name=H.name+".shadowMap",K.map.depthTexture=new Sn(s.x,s.y,ui),K.map.depthTexture.name=H.name+".shadowMapDepth",K.map.depthTexture.format=Ji,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=mt,K.map.depthTexture.magFilter=mt}else H.isPointLight?(K.map=new sl(s.x),K.map.depthTexture=new ta(s.x,Ci)):(K.map=new wt(s.x,s.y),K.map.depthTexture=new Sn(s.x,s.y,Ci)),K.map.depthTexture.name=H.name+".shadowMap",K.map.depthTexture.format=Ji,this.type===Zn?(K.map.depthTexture.compareFunction=D?el:ja,K.map.depthTexture.minFilter=We,K.map.depthTexture.magFilter=We):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=mt,K.map.depthTexture.magFilter=mt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let j=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();H.isPointLight!==!0&&K.updateMatrices(H,E);for(let te=0;te<j;te++){let _e=K.getCamera(te);if(H.isPointLight){let ge=K.camera,Ze=K.matrix,Je=H.distance||ge.far;Je!==ge.far&&(ge.far=Je,ge.updateProjectionMatrix()),Zr.setFromMatrixPosition(H.matrixWorld),ge.position.copy(Zr),Qc.copy(ge.position),Qc.add(H1[te]),ge.up.copy(q1[te]),ge.lookAt(Qc),ge.updateMatrixWorld(),Ze.makeTranslation(-Zr.x,-Zr.y,-Zr.z),cp.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),K._frustum.setFromProjectionMatrix(cp,ge.coordinateSystem,ge.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,te),n.clear();else{te===0&&(n.setRenderTarget(K.map),n.clear());let ge=K.getViewport(te);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),b.viewport(o)}i=K.getFrustum(te),y(v,E,_e,H,this.type)}K.isPointLightShadow!==!0&&this.type===Ks&&T(K,E),K.needsUpdate=!1}A=this.type,u.needsUpdate=!1,n.setRenderTarget(R,B,N)};function T(S,v){let E=e.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new wt(s.x,s.y,{format:Bn,type:$t}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,m,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,E,p,m,null)}function I(S,v,E,R){let B=null,N=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)B=N;else if(B=E.isPointLight===!0?a:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let b=B.uuid,V=v.uuid,C=c[b];C===void 0&&(C={},c[b]=C);let U=C[V];U===void 0&&(U=B.clone(),C[V]=U,v.addEventListener("dispose",x)),B=U}if(B.visible=v.visible,B.wireframe=v.wireframe,R===Ks?B.side=v.shadowSide!==null?v.shadowSide:v.side:B.side=v.shadowSide!==null?v.shadowSide:h[v.side],B.alphaMap=v.alphaMap,B.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,B.map=v.map,B.clipShadows=v.clipShadows,B.clippingPlanes=v.clippingPlanes,B.clipIntersection=v.clipIntersection,B.displacementMap=v.displacementMap,B.displacementScale=v.displacementScale,B.displacementBias=v.displacementBias,B.wireframeLinewidth=v.wireframeLinewidth,B.linewidth=v.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let b=n.properties.get(B);b.light=E}return B}function y(S,v,E,R,B){if(S.visible===!1)return;if(S.layers.test(v.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Ks)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let V=e.update(S),C=S.material;if(Array.isArray(C)){let U=V.groups;for(let H=0,K=U.length;H<K;H++){let $=U[H],D=C[$.materialIndex];if(D&&D.visible){let j=I(S,D,R,B);S.onBeforeShadow(n,S,v,E,V,j,$),n.renderBufferDirect(E,null,V,j,S,$),S.onAfterShadow(n,S,v,E,V,j,$)}}}else if(C.visible){let U=I(S,C,R,B);S.onBeforeShadow(n,S,v,E,V,U,null),n.renderBufferDirect(E,null,V,U,S,null),S.onAfterShadow(n,S,v,E,V,U,null)}}let b=S.children;for(let V=0,C=b.length;V<C;V++)y(b[V],v,E,R,B)}function x(S){S.target.removeEventListener("dispose",x);for(let E in c){let R=c[E],B=S.target.uuid;B in R&&(R[B].dispose(),delete R[B])}}}function k1(n,e){function t(){let F=!1,ae=new Qe,W=null,le=new Qe(0,0,0,0);return{setMask:function(Ae){W!==Ae&&!F&&(n.colorMask(Ae,Ae,Ae,Ae),W=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,ie,Ie,Te,ft){ft===!0&&(Ae*=Te,ie*=Te,Ie*=Te),ae.set(Ae,ie,Ie,Te),le.equals(ae)===!1&&(n.clearColor(Ae,ie,Ie,Te),le.copy(ae))},reset:function(){F=!1,W=null,le.set(-1,0,0,0)}}}function i(){let F=!1,ae=!1,W=null,le=null,Ae=null;return{setReversed:function(ie){if(ae!==ie){let Ie=e.get("EXT_clip_control");ie?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ae=ie;let Te=Ae;Ae=null,this.setClear(Te)}},getReversed:function(){return ae},setTest:function(ie){ie?Z(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(ie){W!==ie&&!F&&(n.depthMask(ie),W=ie)},setFunc:function(ie){if(ae&&(ie=wd[ie]),le!==ie){switch(ie){case Ho:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case ko:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ie}},setLocked:function(ie){F=ie},setClear:function(ie){Ae!==ie&&(Ae=ie,ae&&(ie=1-ie),n.clearDepth(ie))},reset:function(){F=!1,W=null,le=null,Ae=null,ae=!1}}}function s(){let F=!1,ae=null,W=null,le=null,Ae=null,ie=null,Ie=null,Te=null,ft=null;return{setTest:function(et){F||(et?Z(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(et){ae!==et&&!F&&(n.stencilMask(et),ae=et)},setFunc:function(et,Mi,Ni){(W!==et||le!==Mi||Ae!==Ni)&&(n.stencilFunc(et,Mi,Ni),W=et,le=Mi,Ae=Ni)},setOp:function(et,Mi,Ni){(ie!==et||Ie!==Mi||Te!==Ni)&&(n.stencilOp(et,Mi,Ni),ie=et,Ie=Mi,Te=Ni)},setLocked:function(et){F=et},setClear:function(et){ft!==et&&(n.clearStencil(et),ft=et)},reset:function(){F=!1,ae=null,W=null,le=null,Ae=null,ie=null,Ie=null,Te=null,ft=null}}}let r=new t,o=new i,l=new s,a=new WeakMap,c=new WeakMap,f={},h={},d={},p=new WeakMap,g=[],m=null,u=!1,A=null,T=null,I=null,y=null,x=null,S=null,v=null,E=new Oe(0,0,0),R=0,B=!1,N=null,b=null,V=null,C=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,$=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),K=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),K=$>=2);let j=null,te={},_e=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ze=new Qe().fromArray(_e),Je=new Qe().fromArray(ge);function we(F,ae,W,le){let Ae=new Uint8Array(4),ie=n.createTexture();n.bindTexture(F,ie),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<W;Ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ae+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return ie}let X={};X[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Z(n.DEPTH_TEST),o.setFunc(vs),$e(!1),ut(mc),Z(n.CULL_FACE),Ye(Hi);function Z(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function de(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Be(F,ae){return d[F]!==ae?(n.bindFramebuffer(F,ae),d[F]=ae,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ue(F,ae){let W=g,le=!1;if(F){W=p.get(ae),W===void 0&&(W=[],p.set(ae,W));let Ae=F.textures;if(W.length!==Ae.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Ie=Ae.length;ie<Ie;ie++)W[ie]=n.COLOR_ATTACHMENT0+ie;W.length=Ae.length,le=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,le=!0);le&&n.drawBuffers(W)}function Ve(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let It={[Wn]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};It[ad]=n.MIN,It[ld]=n.MAX;let De={[cd]:n.ZERO,[fd]:n.ONE,[hd]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[md]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[pd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[yd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(F,ae,W,le,Ae,ie,Ie,Te,ft,et){if(F===Hi){u===!0&&(de(n.BLEND),u=!1);return}if(u===!1&&(Z(n.BLEND),u=!0),F!==sd){if(F!==A||et!==B){if((T!==Wn||x!==Wn)&&(n.blendEquation(n.FUNC_ADD),T=Wn,x=Wn),et)switch(F){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ce("WebGLState: Invalid blending: ",F);break}else switch(F){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _c:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",F);break}I=null,y=null,S=null,v=null,E.set(0,0,0),R=0,A=F,B=et}return}Ae=Ae||ae,ie=ie||W,Ie=Ie||le,(ae!==T||Ae!==x)&&(n.blendEquationSeparate(It[ae],It[Ae]),T=ae,x=Ae),(W!==I||le!==y||ie!==S||Ie!==v)&&(n.blendFuncSeparate(De[W],De[le],De[ie],De[Ie]),I=W,y=le,S=ie,v=Ie),(Te.equals(E)===!1||ft!==R)&&(n.blendColor(Te.r,Te.g,Te.b,ft),E.copy(Te),R=ft),A=F,B=!1}function ct(F,ae){F.side===kt?de(n.CULL_FACE):Z(n.CULL_FACE);let W=F.side===Dt;ae&&(W=!W),$e(W),F.blending===zs&&F.transparent===!1?Ye(Hi):Ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let le=F.stencilWrite;l.setTest(le),le&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function ut(F){F!==td?(Z(n.CULL_FACE),F!==b&&(F===mc?n.cullFace(n.BACK):F===id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),b=F}function Ct(F){F!==V&&(K&&n.lineWidth(F),V=F)}function Qt(F,ae,W){F?(Z(n.POLYGON_OFFSET_FILL),(C!==ae||U!==W)&&(C=ae,U=W,o.getReversed()&&(ae=-ae),n.polygonOffset(ae,W))):de(n.POLYGON_OFFSET_FILL)}function Et(F){F?Z(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function St(F){F===void 0&&(F=n.TEXTURE0+H-1),j!==F&&(n.activeTexture(F),j=F)}function w(F,ae,W){W===void 0&&(j===null?W=n.TEXTURE0+H-1:W=j);let le=te[W];le===void 0&&(le={type:void 0,texture:void 0},te[W]=le),(le.type!==F||le.texture!==ae)&&(j!==W&&(n.activeTexture(W),j=W),n.bindTexture(F,ae||X[F]),le.type=F,le.texture=ae)}function Ut(){let F=te[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function st(){try{n.compressedTexImage2D(...arguments)}catch(F){Ce("WebGLState:",F)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(F){Ce("WebGLState:",F)}}function _(){try{n.texSubImage2D(...arguments)}catch(F){Ce("WebGLState:",F)}}function G(){try{n.texSubImage3D(...arguments)}catch(F){Ce("WebGLState:",F)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ce("WebGLState:",F)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ce("WebGLState:",F)}}function ne(){try{n.texStorage2D(...arguments)}catch(F){Ce("WebGLState:",F)}}function se(){try{n.texStorage3D(...arguments)}catch(F){Ce("WebGLState:",F)}}function Q(){try{n.texImage2D(...arguments)}catch(F){Ce("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){Ce("WebGLState:",F)}}function re(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function Re(F,ae){h[F]!==ae&&(n.pixelStorei(F,ae),h[F]=ae)}function ce(F){Ze.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ze.copy(F))}function oe(F){Je.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Je.copy(F))}function ve(F,ae){let W=c.get(ae);W===void 0&&(W=new WeakMap,c.set(ae,W));let le=W.get(F);le===void 0&&(le=n.getUniformBlockIndex(ae,F.name),W.set(F,le))}function be(F,ae){let le=c.get(ae).get(F);a.get(ae)!==le&&(n.uniformBlockBinding(ae,le,F.__bindingPointIndex),a.set(ae,le))}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},j=null,te={},d={},p=new WeakMap,g=[],m=null,u=!1,A=null,T=null,I=null,y=null,x=null,S=null,v=null,E=new Oe(0,0,0),R=0,B=!1,N=null,b=null,V=null,C=null,U=null,Ze.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Z,disable:de,bindFramebuffer:Be,drawBuffers:ue,useProgram:Ve,setBlending:Ye,setMaterial:ct,setFlipSided:$e,setCullFace:ut,setLineWidth:Ct,setPolygonOffset:Qt,setScissorTest:Et,activeTexture:St,bindTexture:w,unbindTexture:Ut,compressedTexImage2D:st,compressedTexImage3D:O,texImage2D:Q,texImage3D:ee,pixelStorei:Re,getParameter:re,updateUBOMapping:ve,uniformBlockBinding:be,texStorage2D:ne,texStorage3D:se,texSubImage2D:_,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:Y,scissor:ce,viewport:oe,reset:Pe}}function $1(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,f=new WeakMap,h=new Set,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,_){return g?new OffscreenCanvas(O,_):bs("canvas")}function u(O,_,G){let q=1,Y=st(O);if((Y.width>G||Y.height>G)&&(q=G/Math.max(Y.width,Y.height)),q<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ne=Math.floor(q*Y.width),se=Math.floor(q*Y.height);d===void 0&&(d=m(ne,se));let Q=_?m(ne,se):d;return Q.width=ne,Q.height=se,Q.getContext("2d").drawImage(O,0,0,ne,se),Se("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ne+"x"+se+")."),Q}else return"data"in O&&Se("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),O;return O}function A(O){return O.generateMipmaps}function T(O){n.generateMipmap(O)}function I(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,_,G,q,Y,ne=!1){if(O!==null){if(n[O]!==void 0)return n[O];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let se;q&&(se=e.get("EXT_texture_norm16"),se||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&se&&(Q=se.R16_EXT),G===n.SHORT&&se&&(Q=se.R16_SNORM_EXT)),_===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),_===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&se&&(Q=se.RG16_EXT),G===n.SHORT&&se&&(Q=se.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(G===n.UNSIGNED_SHORT&&se&&(Q=se.RGB16_EXT),G===n.SHORT&&se&&(Q=se.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let ee=ne?gr:Le.getTransfer(Y);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=ee===it?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&se&&(Q=se.RGBA16_EXT),G===n.SHORT&&se&&(Q=se.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(O,_){let G;return O?_===null||_===Ci||_===Ds?G=n.DEPTH24_STENCIL8:_===ui?G=n.DEPTH32F_STENCIL8:_===qs&&(G=n.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ci||_===Ds?G=n.DEPTH_COMPONENT24:_===ui?G=n.DEPTH_COMPONENT32F:_===qs&&(G=n.DEPTH_COMPONENT16),G}function S(O,_){return A(O)===!0||O.isFramebufferTexture&&O.minFilter!==mt&&O.minFilter!==We?Math.log2(Math.max(_.width,_.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?_.mipmaps.length:1}function v(O){let _=O.target;_.removeEventListener("dispose",v),R(_),_.isVideoTexture&&f.delete(_),_.isHTMLTexture&&h.delete(_)}function E(O){let _=O.target;_.removeEventListener("dispose",E),N(_)}function R(O){let _=i.get(O);if(_.__webglInit===void 0)return;let G=O.source,q=p.get(G);if(q){let Y=q[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&B(O),Object.keys(q).length===0&&p.delete(G)}i.remove(O)}function B(O){let _=i.get(O);n.deleteTexture(_.__webglTexture);let G=O.source,q=p.get(G);delete q[_.__cacheKey],o.memory.textures--}function N(O){let _=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let Y=0;Y<_.__webglFramebuffer[q].length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[q][Y]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=O.textures;for(let q=0,Y=G.length;q<Y;q++){let ne=i.get(G[q]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(O)}let b=0;function V(){b=0}function C(){return b}function U(O){b=O}function H(){let O=b;return O>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),b+=1,O}function K(O){let _=[];return _.push(O.wrapS),_.push(O.wrapT),_.push(O.wrapR||0),_.push(O.magFilter),_.push(O.minFilter),_.push(O.anisotropy),_.push(O.internalFormat),_.push(O.format),_.push(O.type),_.push(O.generateMipmaps),_.push(O.premultiplyAlpha),_.push(O.flipY),_.push(O.unpackAlignment),_.push(O.colorSpace),_.join()}function $(O,_){let G=i.get(O);if(O.isVideoTexture&&w(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&G.__version!==O.version){let q=O.image;if(q===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,O,_);return}}else O.isExternalTexture&&(G.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+_)}function D(O,_){let G=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&G.__version!==O.version){de(G,O,_);return}else O.isExternalTexture&&(G.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+_)}function j(O,_){let G=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&G.__version!==O.version){de(G,O,_);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+_)}function te(O,_){let G=i.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&G.__version!==O.version){Be(G,O,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+_)}let _e={[Ei]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Is]:n.MIRRORED_REPEAT},ge={[mt]:n.NEAREST,[Aa]:n.NEAREST_MIPMAP_NEAREST,[es]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Hs]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},Ze={[bd]:n.NEVER,[Ud]:n.ALWAYS,[Bd]:n.LESS,[ja]:n.LEQUAL,[Cd]:n.EQUAL,[el]:n.GEQUAL,[Vd]:n.GREATER,[Nd]:n.NOTEQUAL};function Je(O,_){if(_.type===ui&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===We||_.magFilter===Hs||_.magFilter===es||_.magFilter===pi||_.minFilter===We||_.minFilter===Hs||_.minFilter===es||_.minFilter===pi)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,_e[_.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,_e[_.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,_e[_.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,ge[_.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,ge[_.minFilter]),_.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Ze[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===mt||_.minFilter!==es&&_.minFilter!==pi||_.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function we(O,_){let G=!1;O.__webglInit===void 0&&(O.__webglInit=!0,_.addEventListener("dispose",v));let q=_.source,Y=p.get(q);Y===void 0&&(Y={},p.set(q,Y));let ne=K(_);if(ne!==O.__cacheKey){Y[ne]===void 0&&(Y[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Y[ne].usedTimes++;let se=Y[O.__cacheKey];se!==void 0&&(Y[O.__cacheKey].usedTimes--,se.usedTimes===0&&B(_)),O.__cacheKey=ne,O.__webglTexture=Y[ne].texture}return G}function X(O,_,G){return Math.floor(Math.floor(O/G)/_)}function Z(O,_,G,q){let ne=O.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,G,q,_.data);else{ne.sort((Re,ce)=>Re.start-ce.start);let se=0;for(let Re=1;Re<ne.length;Re++){let ce=ne[se],oe=ne[Re],ve=ce.start+ce.count,be=X(oe.start,_.width,4),Pe=X(ce.start,_.width,4);oe.start<=ve+1&&be===Pe&&X(oe.start+oe.count-1,_.width,4)===be?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++se,ne[se]=oe)}ne.length=se+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Re=0,ce=ne.length;Re<ce;Re++){let oe=ne[Re],ve=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Pe=ve%_.width,F=Math.floor(ve/_.width),ae=be,W=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Pe,F,ae,W,G,q,_.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function de(O,_,G){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let Y=we(O,_),ne=_.source;t.bindTexture(q,O.__webglTexture,n.TEXTURE0+G);let se=i.get(ne);if(ne.version!==se.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let W=Le.getPrimaries(Le.workingColorSpace),le=_.colorSpace===cn?null:Le.getPrimaries(_.colorSpace),Ae=_.colorSpace===cn||W===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=u(_.image,!1,s.maxTextureSize);ee=Ut(_,ee);let re=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),ce=y(_.internalFormat,re,Re,_.normalized,_.colorSpace,_.isVideoTexture);Je(q,_);let oe,ve=_.mipmaps,be=_.isVideoTexture!==!0,Pe=se.__version===void 0||Y===!0,F=ne.dataReady,ae=S(_,ee);if(_.isDepthTexture)ce=x(_.format===On,_.type),Pe&&(be?t.texStorage2D(n.TEXTURE_2D,1,ce,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ce,ee.width,ee.height,0,re,Re,null));else if(_.isDataTexture)if(ve.length>0){be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ae,ce,ve[0].width,ve[0].height);for(let W=0,le=ve.length;W<le;W++)oe=ve[W],be?F&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,oe.width,oe.height,re,Re,oe.data):t.texImage2D(n.TEXTURE_2D,W,ce,oe.width,oe.height,0,re,Re,oe.data);_.generateMipmaps=!1}else be?(Pe&&t.texStorage2D(n.TEXTURE_2D,ae,ce,ee.width,ee.height),F&&Z(_,ee,re,Re)):t.texImage2D(n.TEXTURE_2D,0,ce,ee.width,ee.height,0,re,Re,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){be&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,ce,ve[0].width,ve[0].height,ee.depth);for(let W=0,le=ve.length;W<le;W++)if(oe=ve[W],_.format!==Xt)if(re!==null)if(be){if(F)if(_.layerUpdates.size>0){let Ae=qc(oe.width,oe.height,_.format,_.type);for(let ie of _.layerUpdates){let Ie=oe.data.subarray(ie*Ae/oe.data.BYTES_PER_ELEMENT,(ie+1)*Ae/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ie,oe.width,oe.height,1,re,Ie)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,ee.depth,re,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,ce,oe.width,oe.height,ee.depth,0,oe.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,ee.depth,re,Re,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,ce,oe.width,oe.height,ee.depth,0,re,Re,oe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ae,ce,ve[0].width,ve[0].height);for(let W=0,le=ve.length;W<le;W++)oe=ve[W],_.format!==Xt?re!==null?be?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,oe.width,oe.height,re,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,W,ce,oe.width,oe.height,0,oe.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?F&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,oe.width,oe.height,re,Re,oe.data):t.texImage2D(n.TEXTURE_2D,W,ce,oe.width,oe.height,0,re,Re,oe.data)}else if(_.isDataArrayTexture)if(be){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,ce,ee.width,ee.height,ee.depth),F)if(_.layerUpdates.size>0){let W=qc(ee.width,ee.height,_.format,_.type);for(let le of _.layerUpdates){let Ae=ee.data.subarray(le*W/ee.data.BYTES_PER_ELEMENT,(le+1)*W/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ee.width,ee.height,1,re,Re,Ae)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,re,Re,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,ee.width,ee.height,ee.depth,0,re,Re,ee.data);else if(_.isData3DTexture)be?(Pe&&t.texStorage3D(n.TEXTURE_3D,ae,ce,ee.width,ee.height,ee.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,re,Re,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ce,ee.width,ee.height,ee.depth,0,re,Re,ee.data);else if(_.isFramebufferTexture){if(Pe)if(be)t.texStorage2D(n.TEXTURE_2D,ae,ce,ee.width,ee.height);else{let W=ee.width,le=ee.height;for(let Ae=0;Ae<ae;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,ce,W,le,0,re,Re,null),W>>=1,le>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let W=n.canvas;if(W.hasAttribute("layoutsubtree")||W.setAttribute("layoutsubtree","true"),ee.parentNode!==W){W.appendChild(ee),h.add(_),W.onpaint=le=>{let Ae=le.changedElements;for(let ie of h)Ae.includes(ie.image)&&(ie.needsUpdate=!0)},W.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ae=n.RGBA,ie=n.RGBA,Ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,ie,Ie,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(be&&Pe){let W=st(ve[0]);t.texStorage2D(n.TEXTURE_2D,ae,ce,W.width,W.height)}for(let W=0,le=ve.length;W<le;W++)oe=ve[W],be?F&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,re,Re,oe):t.texImage2D(n.TEXTURE_2D,W,ce,re,Re,oe);_.generateMipmaps=!1}else if(be){if(Pe){let W=st(ee);t.texStorage2D(n.TEXTURE_2D,ae,ce,W.width,W.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,Re,ee)}else t.texImage2D(n.TEXTURE_2D,0,ce,re,Re,ee);A(_)&&T(q),se.__version=ne.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function Be(O,_,G){if(_.image.length!==6)return;let q=we(O,_),Y=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+G);let ne=i.get(Y);if(Y.version!==ne.__version||q===!0){t.activeTexture(n.TEXTURE0+G);let se=Le.getPrimaries(Le.workingColorSpace),Q=_.colorSpace===cn?null:Le.getPrimaries(_.colorSpace),ee=_.colorSpace===cn||se===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let re=_.isCompressedTexture||_.image[0].isCompressedTexture,Re=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let ie=0;ie<6;ie++)!re&&!Re?ce[ie]=u(_.image[ie],!0,s.maxCubemapSize):ce[ie]=Re?_.image[ie].image:_.image[ie],ce[ie]=Ut(_,ce[ie]);let oe=ce[0],ve=r.convert(_.format,_.colorSpace),be=r.convert(_.type),Pe=y(_.internalFormat,ve,be,_.normalized,_.colorSpace),F=_.isVideoTexture!==!0,ae=ne.__version===void 0||q===!0,W=Y.dataReady,le=S(_,oe);Je(n.TEXTURE_CUBE_MAP,_);let Ae;if(re){F&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Pe,oe.width,oe.height);for(let ie=0;ie<6;ie++){Ae=ce[ie].mipmaps;for(let Ie=0;Ie<Ae.length;Ie++){let Te=Ae[Ie];_.format!==Xt?ve!==null?F?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,0,0,Te.width,Te.height,ve,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,Pe,Te.width,Te.height,0,Te.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,0,0,Te.width,Te.height,ve,be,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,Pe,Te.width,Te.height,0,ve,be,Te.data)}}}else{if(Ae=_.mipmaps,F&&ae){Ae.length>0&&le++;let ie=st(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Pe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Re){F?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ce[ie].width,ce[ie].height,ve,be,ce[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pe,ce[ie].width,ce[ie].height,0,ve,be,ce[ie].data);for(let Ie=0;Ie<Ae.length;Ie++){let ft=Ae[Ie].image[ie].image;F?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,0,0,ft.width,ft.height,ve,be,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,Pe,ft.width,ft.height,0,ve,be,ft.data)}}else{F?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ve,be,ce[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pe,ve,be,ce[ie]);for(let Ie=0;Ie<Ae.length;Ie++){let Te=Ae[Ie];F?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,0,0,ve,be,Te.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,Pe,ve,be,Te.image[ie])}}}A(_)&&T(n.TEXTURE_CUBE_MAP),ne.__version=Y.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function ue(O,_,G,q,Y,ne){let se=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),ee=y(G.internalFormat,se,Q,G.normalized,G.colorSpace),re=i.get(_),Re=i.get(G);if(Re.__renderTarget=_,!re.__hasExternalTextures){let ce=Math.max(1,_.width>>ne),oe=Math.max(1,_.height>>ne);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,ne,ee,ce,oe,_.depth,0,se,Q,null):t.texImage2D(Y,ne,ee,ce,oe,0,se,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Y,Re.__webglTexture,0,Et(_)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Y,Re.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(O,_,G){if(n.bindRenderbuffer(n.RENDERBUFFER,O),_.depthBuffer){let q=_.depthTexture,Y=q&&q.isDepthTexture?q.type:null,ne=x(_.stencilBuffer,Y),se=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(_),ne,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(_),ne,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ne,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,O)}else{let q=_.textures;for(let Y=0;Y<q.length;Y++){let ne=q[Y],se=r.convert(ne.format,ne.colorSpace),Q=r.convert(ne.type),ee=y(ne.internalFormat,se,Q,ne.normalized,ne.colorSpace);St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(_),ee,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(_),ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(O,_,G){let q=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(_.depthTexture);if(Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,_.depthTexture.addEventListener("dispose",v)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Je(n.TEXTURE_CUBE_MAP,_.depthTexture);let re=r.convert(_.depthTexture.format),Re=r.convert(_.depthTexture.type),ce;_.depthTexture.format===Ji?ce=n.DEPTH_COMPONENT24:_.depthTexture.format===On&&(ce=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ce,_.width,_.height,0,re,Re,null)}}else $(_.depthTexture,0);let ne=Y.__webglTexture,se=Et(_),Q=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ee=_.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ji)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Q,ne,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ee,Q,ne,0);else if(_.depthTexture.format===On)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,Q,ne,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ee,Q,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(O){let _=i.get(O),G=O.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==O.depthTexture){let q=O.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",Y)};q.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=q}if(O.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)It(_.__webglFramebuffer[q],O,q);else{let q=O.texture.mipmaps;q&&q.length>0?It(_.__webglFramebuffer[0],O,0):It(_.__webglFramebuffer,O,0)}else if(G){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),Ve(_.__webglDepthbuffer[q],O,!1);else{let Y=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ne)}}else{let q=O.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ve(_.__webglDepthbuffer,O,!1);else{let Y=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(O,_,G){let q=i.get(O);_!==void 0&&ue(q.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&De(O)}function ct(O){let _=O.texture,G=i.get(O),q=i.get(_);O.addEventListener("dispose",E);let Y=O.textures,ne=O.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,o.memory.textures++),ne){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<_.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(se)for(let Q=0,ee=Y.length;Q<ee;Q++){let re=i.get(Y[Q]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&St(O)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let ee=Y[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let re=r.convert(ee.format,ee.colorSpace),Re=r.convert(ee.type),ce=y(ee.internalFormat,re,Re,ee.normalized,ee.colorSpace,O.isXRRenderTarget===!0),oe=Et(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ce,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Je(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)ue(G.__webglFramebuffer[Q][ee],O,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ue(G.__webglFramebuffer[Q],O,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(_)&&T(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let Q=0,ee=Y.length;Q<ee;Q++){let re=Y[Q],Re=i.get(re),ce=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ce=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Re.__webglTexture),Je(ce,re),ue(G.__webglFramebuffer,O,re,n.COLOR_ATTACHMENT0+Q,ce,0),A(re)&&T(ce)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Q=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,q.__webglTexture),Je(Q,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)ue(G.__webglFramebuffer[ee],O,_,n.COLOR_ATTACHMENT0,Q,ee);else ue(G.__webglFramebuffer,O,_,n.COLOR_ATTACHMENT0,Q,0);A(_)&&T(Q),t.unbindTexture()}O.depthBuffer&&De(O)}function $e(O){let _=O.textures;for(let G=0,q=_.length;G<q;G++){let Y=_[G];if(A(Y)){let ne=I(O),se=i.get(Y).__webglTexture;t.bindTexture(ne,se),T(ne),t.unbindTexture()}}}let ut=[],Ct=[];function Qt(O){if(O.samples>0){if(St(O)===!1){let _=O.textures,G=O.width,q=O.height,Y=n.COLOR_BUFFER_BIT,ne=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(O),Q=_.length>1;if(Q)for(let re=0;re<_.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let ee=O.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<_.length;re++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let Re=i.get(_[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,Y,n.NEAREST),a===!0&&(ut.length=0,Ct.length=0,ut.push(n.COLOR_ATTACHMENT0+re),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(ut.push(ne),Ct.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let re=0;re<_.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let Re=i.get(_[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&a){let _=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Et(O){return Math.min(s.maxSamples,O.samples)}function St(O){let _=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function w(O){let _=o.render.frame;f.get(O)!==_&&(f.set(O,_),O.update())}function Ut(O,_){let G=O.colorSpace,q=O.format,Y=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||G!==Ht&&G!==cn&&(Le.getTransfer(G)===it?(q!==Xt||Y!==ni)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",G)),_}function st(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.getTextureUnits=C,this.setTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=D,this.setTexture3D=j,this.setTextureCube=te,this.rebindTextures=Ye,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=St,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function X1(n,e){function t(i,s=cn){let r,o=Le.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ea)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cc)return n.BYTE;if(i===Vc)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===$t)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===Xt)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===bn)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===Bn)return n.RG;if(i===ya)return n.RG_INTEGER;if(i===Ma)return n.RGBA_INTEGER;if(i===Hr||i===qr||i===Dr||i===kr)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ta||i===xa||i===Sa||i===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===Ia||i===Oa||i===ba||i===Ba||i===$r||i===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===va||i===Ia)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ba)return r.COMPRESSED_R11_EAC;if(i===Ba)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Va||i===Na||i===Ua||i===Pa||i===Fa||i===Ja||i===wa||i===Ga||i===Ka||i===za||i===La||i===Ha||i===qa||i===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Va)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ga)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ka)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===za)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===La)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Da)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===$a||i===Xa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ya||i===Qa||i===Xr||i===Za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new je({vertexShader:Y1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,f=null,h=null,d=null,p=null,g=null,m=typeof XRWebGLBinding<"u",u=new rf,A={},T=t.getContextAttributes(),I=null,y=null,x=[],S=[],v=new Ke,E=null,R=null,B=new yt;B.viewport=new Qe;let N=new yt;N.viewport=new Qe;let b=[B,N],V=new pa,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=x[X];return Z===void 0&&(Z=new Vs,x[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=x[X];return Z===void 0&&(Z=new Vs,x[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=x[X];return Z===void 0&&(Z=new Vs,x[X]=Z),Z.getHandSpace()};function H(X){let Z=S.indexOf(X.inputSource);if(Z===-1)return;let de=x[Z];de!==void 0&&(de.update(X.inputSource,X.frame,c||o),de.dispatchEvent({type:X.type,data:X.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",$);for(let X=0;X<x.length;X++){let Z=S[X];Z!==null&&(S[X]=null,x[X].disconnect(Z))}C=null,U=null,u.reset();for(let X in A)delete A[X];if(e.setRenderTarget(I),p=null,d=null,h=null,s=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",$),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Be=null,ue=null;T.depth&&(ue=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=T.stencil?On:Ji,Be=T.stencil?Ds:Ci);let Ve={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wt(d.textureWidth,d.textureHeight,{format:Xt,type:ni,depthTexture:new Sn(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new wt(p.framebufferWidth,p.framebufferHeight,{format:Xt,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function $(X){for(let Z=0;Z<X.removed.length;Z++){let de=X.removed[Z],Be=S.indexOf(de);Be>=0&&(S[Be]=null,x[Be].disconnect(de))}for(let Z=0;Z<X.added.length;Z++){let de=X.added[Z],Be=S.indexOf(de);if(Be===-1){for(let Ve=0;Ve<x.length;Ve++)if(Ve>=S.length){S.push(de),Be=Ve;break}else if(S[Ve]===null){S[Ve]=de,Be=Ve;break}if(Be===-1)break}let ue=x[Be];ue&&ue.connect(de)}}let D=new J,j=new J;function te(X,Z,de){D.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);let Be=D.distanceTo(j),ue=Z.projectionMatrix.elements,Ve=de.projectionMatrix.elements,It=ue[14]/(ue[10]-1),De=ue[14]/(ue[10]+1),Ye=(ue[9]+1)/ue[5],ct=(ue[9]-1)/ue[5],$e=(ue[8]-1)/ue[0],ut=(Ve[8]+1)/Ve[0],Ct=It*$e,Qt=It*ut,Et=Be/(-$e+ut),St=Et*-$e;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(St),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ue[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let w=It+Et,Ut=De+Et,st=Ct-St,O=Qt+(Be-St),_=Ye*De/Ut*w,G=ct*De/Ut*w;X.projectionMatrix.makePerspective(st,O,_,G,w,Ut),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function _e(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,de=X.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(de=u.depthFar)),V.near=N.near=B.near=Z,V.far=N.far=B.far=de,(C!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,U=V.far),V.layers.mask=X.layers.mask|6,B.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let Be=X.parent,ue=V.cameras;_e(V,Be);for(let Ve=0;Ve<ue.length;Ve++)_e(ue[Ve],Be);ue.length===2?te(V,B,N):V.projectionMatrix.copy(B.projectionMatrix),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),ge(X,V,Be)};function ge(X,Z,de){de===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Dn*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(X){a=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(V)},this.getCameraTexture=function(X){return A[X]};let Ze=null;function Je(X,Z){if(f=Z.getViewerPose(c||o),g=Z,f!==null){let de=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Be=!1;de.length!==V.cameras.length&&(V.cameras.length=0,Be=!0);for(let De=0;De<de.length;De++){let Ye=de[De],ct=null;if(p!==null)ct=p.getViewport(Ye);else{let ut=h.getViewSubImage(d,Ye);ct=ut.viewport,De===0&&(e.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(y))}let $e=b[De];$e===void 0&&($e=new yt,$e.layers.enable(De),$e.viewport=new Qe,b[De]=$e),$e.matrix.fromArray(Ye.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ye.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ct.x,ct.y,ct.width,ct.height),De===0&&(V.matrix.copy($e.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Be===!0&&V.cameras.push($e)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let De=h.getDepthInformation(de[0]);De&&De.isValid&&De.texture&&u.init(De,s.renderState)}if(ue&&ue.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<de.length;De++){let Ye=de[De].camera;if(Ye){let ct=A[Ye];ct||(ct=new Cr,A[Ye]=ct);let $e=h.getCameraImage(Ye);ct.sourceTexture=$e}}}}for(let de=0;de<x.length;de++){let Be=S[de],ue=x[de];Be!==null&&ue!==void 0&&ue.update(Be,Z,c||o)}Ze&&Ze(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let we=new fp;we.setAnimationLoop(Je),this.setAnimationLoop=function(X){Ze=X},this.dispose=function(){}}},Z1=new Ne,gp=new Ue;gp.set(-1,0,0,0,1,0,0,0,1);function W1(n,e){function t(u,A){u.matrixAutoUpdate===!0&&u.updateMatrix(),A.value.copy(u.matrix)}function i(u,A){A.color.getRGB(u.fogColor.value,zc(n)),A.isFog?(u.fogNear.value=A.near,u.fogFar.value=A.far):A.isFogExp2&&(u.fogDensity.value=A.density)}function s(u,A,T,I,y){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(u,A):A.isMeshLambertMaterial?(r(u,A),A.envMap&&(u.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(u,A),h(u,A)):A.isMeshPhongMaterial?(r(u,A),f(u,A),A.envMap&&(u.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(u,A),d(u,A),A.isMeshPhysicalMaterial&&p(u,A,y)):A.isMeshMatcapMaterial?(r(u,A),g(u,A)):A.isMeshDepthMaterial?r(u,A):A.isMeshDistanceMaterial?(r(u,A),m(u,A)):A.isMeshNormalMaterial?r(u,A):A.isLineBasicMaterial?(o(u,A),A.isLineDashedMaterial&&l(u,A)):A.isPointsMaterial?a(u,A,T,I):A.isSpriteMaterial?c(u,A):A.isShadowMaterial?(u.color.value.copy(A.color),u.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(u,A){u.opacity.value=A.opacity,A.color&&u.diffuse.value.copy(A.color),A.emissive&&u.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(u.map.value=A.map,t(A.map,u.mapTransform)),A.alphaMap&&(u.alphaMap.value=A.alphaMap,t(A.alphaMap,u.alphaMapTransform)),A.bumpMap&&(u.bumpMap.value=A.bumpMap,t(A.bumpMap,u.bumpMapTransform),u.bumpScale.value=A.bumpScale,A.side===Dt&&(u.bumpScale.value*=-1)),A.normalMap&&(u.normalMap.value=A.normalMap,t(A.normalMap,u.normalMapTransform),u.normalScale.value.copy(A.normalScale),A.side===Dt&&u.normalScale.value.negate()),A.displacementMap&&(u.displacementMap.value=A.displacementMap,t(A.displacementMap,u.displacementMapTransform),u.displacementScale.value=A.displacementScale,u.displacementBias.value=A.displacementBias),A.emissiveMap&&(u.emissiveMap.value=A.emissiveMap,t(A.emissiveMap,u.emissiveMapTransform)),A.specularMap&&(u.specularMap.value=A.specularMap,t(A.specularMap,u.specularMapTransform)),A.alphaTest>0&&(u.alphaTest.value=A.alphaTest);let T=e.get(A),I=T.envMap,y=T.envMapRotation;I&&(u.envMap.value=I,u.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(y)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(gp),u.reflectivity.value=A.reflectivity,u.ior.value=A.ior,u.refractionRatio.value=A.refractionRatio),A.lightMap&&(u.lightMap.value=A.lightMap,u.lightMapIntensity.value=A.lightMapIntensity,t(A.lightMap,u.lightMapTransform)),A.aoMap&&(u.aoMap.value=A.aoMap,u.aoMapIntensity.value=A.aoMapIntensity,t(A.aoMap,u.aoMapTransform))}function o(u,A){u.diffuse.value.copy(A.color),u.opacity.value=A.opacity,A.map&&(u.map.value=A.map,t(A.map,u.mapTransform))}function l(u,A){u.dashSize.value=A.dashSize,u.totalSize.value=A.dashSize+A.gapSize,u.scale.value=A.scale}function a(u,A,T,I){u.diffuse.value.copy(A.color),u.opacity.value=A.opacity,u.size.value=A.size*T,u.scale.value=I*.5,A.map&&(u.map.value=A.map,t(A.map,u.uvTransform)),A.alphaMap&&(u.alphaMap.value=A.alphaMap,t(A.alphaMap,u.alphaMapTransform)),A.alphaTest>0&&(u.alphaTest.value=A.alphaTest)}function c(u,A){u.diffuse.value.copy(A.color),u.opacity.value=A.opacity,u.rotation.value=A.rotation,A.map&&(u.map.value=A.map,t(A.map,u.mapTransform)),A.alphaMap&&(u.alphaMap.value=A.alphaMap,t(A.alphaMap,u.alphaMapTransform)),A.alphaTest>0&&(u.alphaTest.value=A.alphaTest)}function f(u,A){u.specular.value.copy(A.specular),u.shininess.value=Math.max(A.shininess,1e-4)}function h(u,A){A.gradientMap&&(u.gradientMap.value=A.gradientMap)}function d(u,A){u.metalness.value=A.metalness,A.metalnessMap&&(u.metalnessMap.value=A.metalnessMap,t(A.metalnessMap,u.metalnessMapTransform)),u.roughness.value=A.roughness,A.roughnessMap&&(u.roughnessMap.value=A.roughnessMap,t(A.roughnessMap,u.roughnessMapTransform)),A.envMap&&(u.envMapIntensity.value=A.envMapIntensity)}function p(u,A,T){u.ior.value=A.ior,A.sheen>0&&(u.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),u.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(u.sheenColorMap.value=A.sheenColorMap,t(A.sheenColorMap,u.sheenColorMapTransform)),A.sheenRoughnessMap&&(u.sheenRoughnessMap.value=A.sheenRoughnessMap,t(A.sheenRoughnessMap,u.sheenRoughnessMapTransform))),A.clearcoat>0&&(u.clearcoat.value=A.clearcoat,u.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(u.clearcoatMap.value=A.clearcoatMap,t(A.clearcoatMap,u.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,t(A.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(u.clearcoatNormalMap.value=A.clearcoatNormalMap,t(A.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Dt&&u.clearcoatNormalScale.value.negate())),A.dispersion>0&&(u.dispersion.value=A.dispersion),A.retroreflectivity>0&&(u.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(u.iridescence.value=A.iridescence,u.iridescenceIOR.value=A.iridescenceIOR,u.iridescenceThicknessMinimum.value=A.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=A.iridescenceThicknessRange[1],A.iridescenceMap&&(u.iridescenceMap.value=A.iridescenceMap,t(A.iridescenceMap,u.iridescenceMapTransform)),A.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=A.iridescenceThicknessMap,t(A.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),A.transmission>0&&(u.transmission.value=A.transmission,u.transmissionSamplerMap.value=T.texture,u.transmissionSamplerSize.value.set(T.width,T.height),A.transmissionMap&&(u.transmissionMap.value=A.transmissionMap,t(A.transmissionMap,u.transmissionMapTransform)),u.thickness.value=A.thickness,A.thicknessMap&&(u.thicknessMap.value=A.thicknessMap,t(A.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=A.attenuationDistance,u.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(u.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(u.anisotropyMap.value=A.anisotropyMap,t(A.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=A.specularIntensity,u.specularColor.value.copy(A.specularColor),A.specularColorMap&&(u.specularColorMap.value=A.specularColorMap,t(A.specularColorMap,u.specularColorMapTransform)),A.specularIntensityMap&&(u.specularIntensityMap.value=A.specularIntensityMap,t(A.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,A){A.matcap&&(u.matcap.value=A.matcap)}function m(u,A){let T=e.get(A).light;u.referencePosition.value.setFromMatrixPosition(T.matrixWorld),u.nearDistance.value=T.shadow.camera.near,u.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,e,t,i){let s={},r={},o=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(y,x){let S=x.program;i.uniformBlockBinding(y,S)}function c(y,x){let S=s[y.id];S===void 0&&(u(y),S=f(y),s[y.id]=S,y.addEventListener("dispose",T));let v=x.program;i.updateUBOMapping(y,v);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function f(y){let x=h();y.__bindingPointIndex=x;let S=n.createBuffer(),v=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function h(){for(let y=0;y<l;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ce("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],S=y.uniforms,v=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,R=S.length;E<R;E++){let B=S[E];if(Array.isArray(B))for(let N=0,b=B.length;N<b;N++)p(B[N],E,N,v);else p(B,E,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,S,v){if(m(y,x,S,v)===!0){let E=y.__offset,R=y.value;if(Array.isArray(R)){let B=0;for(let N=0;N<R.length;N++){let b=R[N],V=A(b);g(b,y.__data,B),typeof b!="number"&&typeof b!="boolean"&&!b.isMatrix3&&!ArrayBuffer.isView(b)&&(B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(R,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function g(y,x,S){typeof y=="number"||typeof y=="boolean"?x[0]=y:y.isMatrix3?(x[0]=y.elements[0],x[1]=y.elements[1],x[2]=y.elements[2],x[3]=0,x[4]=y.elements[3],x[5]=y.elements[4],x[6]=y.elements[5],x[7]=0,x[8]=y.elements[6],x[9]=y.elements[7],x[10]=y.elements[8],x[11]=0):ArrayBuffer.isView(y)?x.set(new y.constructor(y.buffer,y.byteOffset,x.length)):y.toArray(x,S)}function m(y,x,S,v){let E=y.value,R=x+"_"+S;if(v[R]===void 0)return typeof E=="number"||typeof E=="boolean"?v[R]=E:ArrayBuffer.isView(E)?v[R]=E.slice():v[R]=E.clone(),!0;{let B=v[R];if(typeof E=="number"||typeof E=="boolean"){if(B!==E)return v[R]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(B.equals(E)===!1)return B.copy(E),!0}}return!1}function u(y){let x=y.uniforms,S=0,v=16;for(let R=0,B=x.length;R<B;R++){let N=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,V=N.length;b<V;b++){let C=N[b],U=Array.isArray(C.value)?C.value:[C.value];for(let H=0,K=U.length;H<K;H++){let $=U[H],D=A($),j=S%v,te=j%D.boundary,_e=j+te;S+=te,_e!==0&&v-_e<D.storage&&(S+=v-_e),C.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=S,S+=D.storage}}}let E=S%v;return E>0&&(S+=v-E),y.__size=S,y.__cache={},this}function A(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",y),x}function T(y){let x=y.target;x.removeEventListener("dispose",T);let S=o.indexOf(x.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function I(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:a,update:c,dispose:I}}var eE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function tE(){return qi===null&&(qi=new jt(eE,16,16,Bn,$t),qi.name="DFG_LUT",qi.minFilter=We,qi.magFilter=We,qi.wrapS=mi,qi.wrapT=mi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var rl=class{constructor(e={}){let{canvas:t=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let m=p,u=new Set([Ma,ya,_a]),A=new Set([ni,Ci,qs,Ds,ma,Ea]),T=new Uint32Array(4),I=new Int32Array(4),y=new J,x=null,S=null,v=[],E=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,N=!1,b=null,V=null,C=null,U=null;this._outputColorSpace=Tt;let H=0,K=0,$=null,D=-1,j=null,te=new Qe,_e=new Qe,ge=null,Ze=new Oe(0),Je=0,we=t.width,X=t.height,Z=1,de=null,Be=null,ue=new Qe(0,0,we,X),Ve=new Qe(0,0,we,X),It=!1,De=new Us,Ye=!1,ct=!1,$e=new Ne,ut=new J,Ct=new Qe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function St(){return $===null?Z:1}let w=i;function Ut(M,P){return t.getContext(M,P)}let st,O,_,G,q,Y,ne,se,Q,ee,re,Re,ce,oe,ve,be,Pe,F,ae,W,le,Ae,ie;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Mi,!1),w===null){let P="webgl2";if(w=Ut(P,M),w===null)throw Ut(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(M){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Mi,!1),Ce("WebGLRenderer: "+M.message),M}function Ie(){st=new l0(w),st.init(),le=new X1(w,st),O=new Wm(w,st,e,le),_=new k1(w,st),O.reversedDepthBuffer&&d&&_.buffers.depth.setReversed(!0),V=w.createFramebuffer(),C=w.createFramebuffer(),U=w.createFramebuffer(),G=new h0(w),q=new V1,Y=new $1(w,st,_,q,O,le,G),ne=new a0(B),se=new pA(w),Ae=new Qm(w,se),Q=new c0(w,se,G,Ae),ee=new p0(w,Q,se,Ae,G),F=new d0(w,O,Y),ve=new jm(q),re=new C1(B,ne,st,O,Ae,ve),Re=new W1(B,q),ce=new U1,oe=new K1(st),Pe=new Ym(B,ne,_,ee,g,a),be=new D1(B,ee,O),ie=new j1(w,G,O,_),ae=new Zm(w,st,G),W=new f0(w,st,G),G.programs=re.programs,B.capabilities=O,B.extensions=st,B.properties=q,B.renderLists=ce,B.shadowMap=be,B.state=_,B.info=G}m!==ni&&(R=new A0(m,t.width,t.height,l,s,r));let Te=new of(B,w);this.xr=Te,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let M=st.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=st.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(M){M!==void 0&&(Z=M,this.setSize(we,X,!1))},this.getSize=function(M){return M.set(we,X)},this.setSize=function(M,P,k=!0){if(Te.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,X=P,t.width=Math.floor(M*Z),t.height=Math.floor(P*Z),k===!0&&(t.style.width=M+"px",t.style.height=P+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(we*Z,X*Z).floor()},this.setDrawingBufferSize=function(M,P,k){we=M,X=P,Z=k,t.width=Math.floor(M*k),t.height=Math.floor(P*k),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(m===ni){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(ue)},this.setViewport=function(M,P,k,z){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,P,k,z),_.viewport(te.copy(ue).multiplyScalar(Z).round())},this.getScissor=function(M){return M.copy(Ve)},this.setScissor=function(M,P,k,z){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,P,k,z),_.scissor(_e.copy(Ve).multiplyScalar(Z).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(M){_.setScissorTest(It=M)},this.setOpaqueSort=function(M){de=M},this.setTransparentSort=function(M){Be=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,k=!0){let z=0;if(M){let L=!1;if($!==null){let pe=$.texture.format;L=u.has(pe)}if(L){let pe=$.texture.type,Ee=A.has(pe),he=Pe.getClearColor(),ye=Pe.getClearAlpha(),xe=he.r,Ge=he.g,ke=he.b;Ee?(T[0]=xe,T[1]=Ge,T[2]=ke,T[3]=ye,w.clearBufferuiv(w.COLOR,0,T)):(I[0]=xe,I[1]=Ge,I[2]=ke,I[3]=ye,w.clearBufferiv(w.COLOR,0,I))}else z|=w.COLOR_BUFFER_BIT}P&&(z|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),b=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Mi,!1),Pe.dispose(),ce.dispose(),oe.dispose(),q.dispose(),ne.dispose(),ee.dispose(),Ae.dispose(),ie.dispose(),re.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",lh),Te.removeEventListener("sessionend",ch),Jn.stop()};function ft(M){M.preventDefault(),mr("WebGLRenderer: Context Lost."),N=!0}function et(){mr("WebGLRenderer: Context Restored."),N=!1;let M=G.autoReset,P=be.enabled,k=be.autoUpdate,z=be.needsUpdate,L=be.type;Ie(),G.autoReset=M,be.enabled=P,be.autoUpdate=k,be.needsUpdate=z,be.type=L}function Mi(M){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ni(M){let P=M.target;P.removeEventListener("dispose",Ni),Du(P)}function Du(M){ku(M),q.remove(M)}function ku(M){let P=q.get(M).programs;P!==void 0&&(P.forEach(function(k){re.releaseProgram(k)}),M.isShaderMaterial&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,k,z,L,pe){P===null&&(P=Qt);let Ee=L.isMesh&&L.matrixWorld.determinantAffine()<0,he=Yu(M,P,k,z,L);_.setMaterial(z,Ee);let ye=k.index,xe=1;if(z.wireframe===!0){if(ye=Q.getWireframeAttribute(k),ye===void 0)return;xe=2}let Ge=k.drawRange,ke=k.attributes.position,Me=Ge.start*xe,tt=(Ge.start+Ge.count)*xe;pe!==null&&(Me=Math.max(Me,pe.start*xe),tt=Math.min(tt,(pe.start+pe.count)*xe)),ye!==null?(Me=Math.max(Me,0),tt=Math.min(tt,ye.count)):ke!=null&&(Me=Math.max(Me,0),tt=Math.min(tt,ke.count));let Rt=tt-Me;if(Rt<0||Rt===1/0)return;Ae.setup(L,z,he,k,ye);let pt,at=ae;if(ye!==null&&(pt=se.get(ye),at=W,at.setIndex(pt)),L.isMesh)z.wireframe===!0?(_.setLineWidth(z.wireframeLinewidth*St()),at.setMode(w.LINES)):at.setMode(w.TRIANGLES);else if(L.isLine){let Pt=z.linewidth;Pt===void 0&&(Pt=1),_.setLineWidth(Pt*St()),L.isLineSegments?at.setMode(w.LINES):L.isLineLoop?at.setMode(w.LINE_LOOP):at.setMode(w.LINE_STRIP)}else L.isPoints?at.setMode(w.POINTS):L.isSprite&&at.setMode(w.TRIANGLES);if(L.isBatchedMesh)if(st.get("WEBGL_multi_draw"))at.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Pt=L._multiDrawStarts,me=L._multiDrawCounts,zt=L._multiDrawCount,Xe=ye?se.get(ye).bytesPerElement:1,Ai=q.get(z).currentProgram.getUniforms();for(let Ui=0;Ui<zt;Ui++)Ai.setValue(w,"_gl_DrawID",Ui),at.render(Pt[Ui]/Xe,me[Ui])}else if(L.isInstancedMesh)at.renderInstances(Me,Rt,L.count);else if(k.isInstancedBufferGeometry){let Pt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,me=Math.min(k.instanceCount,Pt);at.renderInstances(Me,Rt,me)}else at.render(Me,Rt)};function ah(M,P,k,z){b!==null&&M.isNodeMaterial&&b.setObject(z,M),Ye===!0&&ve.setState(M,k,!1),M.transparent===!0&&M.side===kt&&M.forceSinglePass===!1?(M.side=Dt,M.needsUpdate=!0,uo(M,P,z),M.side=Li,M.needsUpdate=!0,uo(M,P,z),M.side=kt):uo(M,P,z)}this.compile=function(M,P,k=null){k===null&&(k=M),b!==null&&b.renderStart(M,P,k),S=oe.get(k),S.init(P),E.push(S),k.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(S.pushLight(L),L.castShadow&&S.pushShadow(L))}),M!==k&&M.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(S.pushLight(L),L.castShadow&&S.pushShadow(L))}),S.setupLights(),b!==null&&b.updateLights(S.state.lightsArray),ct=this.localClippingEnabled,Ye=ve.init(this.clippingPlanes,ct),Ye===!0&&ve.setGlobalState(this.clippingPlanes,P),b!==null&&be.render(S.state.shadowsArray,k,P);let z=new Set;return M.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let pe=L.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let he=pe[Ee];ah(he,k,P,L),z.add(he)}else ah(pe,k,P,L),z.add(pe)}),S=E.pop(),b!==null&&b.renderEnd(),z},this.compileAsync=function(M,P,k=null){let z=this.compile(M,P,k);return new Promise(L=>{function pe(){if(z.forEach(function(Ee){let ye=q.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&z.delete(Ee)}),z.size===0){L(M);return}setTimeout(pe,10)}st.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Nl=null;function $u(M){Nl&&Nl(M)}function lh(){Jn.stop()}function ch(){Jn.start()}let Jn=new fp;Jn.setAnimationLoop($u),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(M){Nl=M,Te.setAnimationLoop(M),M===null?Jn.stop():Jn.start()},Te.addEventListener("sessionstart",lh),Te.addEventListener("sessionend",ch),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;b!==null&&b.renderStart(M,P);let k=Te.enabled===!0&&Te.isPresenting===!0,z=R!==null&&($===null||k)&&R.begin(B,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(P),P=Te.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,P,$),S=oe.get(M,E.length),S.init(P),S.state.textureUnits=Y.getTextureUnits(),E.push(S),$e.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),De.setFromProjectionMatrix($e,Ii,P.reversedDepth),ct=this.localClippingEnabled,Ye=ve.init(this.clippingPlanes,ct),x=ce.get(M,v.length),x.init(),v.push(x),Te.enabled===!0&&Te.isPresenting===!0){let Ee=B.xr.getDepthSensingMesh();Ee!==null&&Ul(Ee,P,-1/0,B.sortObjects)}Ul(M,P,0,B.sortObjects),x.finish(),b!==null&&b.updateLights(S.state.lightsArray),B.sortObjects===!0&&x.sort(de,Be),Et=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Et&&Pe.addToRenderList(x,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ye===!0&&ve.beginShadows();let L=S.state.shadowsArray;if(be.render(L,M,P),Ye===!0&&ve.endShadows(),(z&&R.hasRenderPass())===!1){let Ee=x.opaque,he=x.transmissive;if(S.setupLights(),P.isArrayCamera){let ye=P.cameras;if(he.length>0)for(let xe=0,Ge=ye.length;xe<Ge;xe++){let ke=ye[xe];hh(Ee,he,M,ke)}Et&&Pe.render(M);for(let xe=0,Ge=ye.length;xe<Ge;xe++){let ke=ye[xe];fh(x,M,ke,ke.viewport)}}else he.length>0&&hh(Ee,he,M,P),Et&&Pe.render(M),fh(x,M,P)}$!==null&&K===0&&(Y.updateMultisampleRenderTarget($),Y.updateRenderTargetMipmap($)),z&&R.end(B),M.isScene===!0&&M.onAfterRender(B,M,P),Ae.resetDefaultState(),D=-1,j=null,E.pop(),E.length>0?(S=E[E.length-1],Y.setTextureUnits(S.state.textureUnits),Ye===!0&&ve.setGlobalState(B.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?x=v[v.length-1]:x=null,b!==null&&b.renderEnd()};function Ul(M,P,k,z){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLightProbeGrid)S.pushLightProbeGrid(M);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(De)){z&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4($e);let Ee=ee.update(M),he=M.material;he.visible&&x.push(M,Ee,he,k,Ct.z,null,P)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(De))){let Ee=ee.update(M),he=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ct.copy(Ee.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4($e)),Array.isArray(he)){let ye=Ee.groups;for(let xe=0,Ge=ye.length;xe<Ge;xe++){let ke=ye[xe],Me=he[ke.materialIndex];Me&&Me.visible&&x.push(M,Ee,Me,k,Ct.z,ke,P)}}else he.visible&&x.push(M,Ee,he,k,Ct.z,null,P)}}let pe=M.children;for(let Ee=0,he=pe.length;Ee<he;Ee++)Ul(pe[Ee],P,k,z)}function fh(M,P,k,z){let{opaque:L,transmissive:pe,transparent:Ee}=M;S.setupLightsView(k),Ye===!0&&ve.setGlobalState(B.clippingPlanes,k),z&&_.viewport(te.copy(z)),L.length>0&&po(L,P,k),pe.length>0&&po(pe,P,k),Ee.length>0&&po(Ee,P,k),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function hh(M,P,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Me=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new wt(1,1,{generateMipmaps:!0,type:Me?$t:ni,minFilter:pi,samples:Math.max(4,O.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let pe=S.state.transmissionRenderTarget[z.id],Ee=z.viewport||te;pe.setSize(Ee.z*B.transmissionResolutionScale,Ee.w*B.transmissionResolutionScale);let he=B.getRenderTarget(),ye=B.getActiveCubeFace(),xe=B.getActiveMipmapLevel();B.setRenderTarget(pe),B.getClearColor(Ze),Je=B.getClearAlpha(),Je<1&&B.setClearColor(16777215,.5),B.clear(),Et&&Pe.render(k);let Ge=B.toneMapping;B.toneMapping=Bi;let ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Ye===!0&&ve.setGlobalState(B.clippingPlanes,z),po(M,k,z),Y.updateMultisampleRenderTarget(pe),Y.updateRenderTargetMipmap(pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let tt=0,Rt=P.length;tt<Rt;tt++){let pt=P[tt],{object:at,geometry:Pt,material:me,group:zt}=pt;if(me.side===kt&&at.layers.test(z.layers)){let Xe=me.side;me.side=Dt,me.needsUpdate=!0,dh(at,k,z,Pt,me,zt),me.side=Xe,me.needsUpdate=!0,Me=!0}}Me===!0&&(Y.updateMultisampleRenderTarget(pe),Y.updateRenderTargetMipmap(pe))}B.setRenderTarget(he,ye,xe),B.setClearColor(Ze,Je),ke!==void 0&&(z.viewport=ke),B.toneMapping=Ge}function po(M,P,k){let z=P.isScene===!0?P.overrideMaterial:null;for(let L=0,pe=M.length;L<pe;L++){let Ee=M[L],{object:he,geometry:ye,group:xe}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&z!==null&&(Ge=z),he.layers.test(k.layers)&&dh(he,P,k,ye,Ge,xe)}}function dh(M,P,k,z,L,pe){b!==null&&L.isNodeMaterial&&b.setObject(M,L),M.onBeforeRender(B,P,k,z,L,pe),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),L.onBeforeRender(B,P,k,z,M,pe),L.transparent===!0&&L.side===kt&&L.forceSinglePass===!1?(L.side=Dt,L.needsUpdate=!0,B.renderBufferDirect(k,P,z,L,M,pe),L.side=Li,L.needsUpdate=!0,B.renderBufferDirect(k,P,z,L,M,pe),L.side=kt):B.renderBufferDirect(k,P,z,L,M,pe),M.onAfterRender(B,P,k,z,L,pe)}function uo(M,P,k){P.isScene!==!0&&(P=Qt);let z=q.get(M),L=S.state.lights,pe=S.state.shadowsArray,Ee=L.state.version,he=re.getParameters(M,L.state,pe,P,k,S.state.lightProbeGridArray),ye=re.getProgramCacheKey(he),xe=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=ne.get(M.envMap||z.environment,Ge),z.envMapRotation=z.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,xe===void 0&&(M.addEventListener("dispose",Ni),xe=new Map,z.programs=xe);let ke=xe.get(ye);if(ke!==void 0){if(z.currentProgram===ke&&z.lightsStateVersion===Ee)return uh(M,he),ke}else he.uniforms=re.getUniforms(M),b!==null&&M.isNodeMaterial&&b.build(M,k,he),M.onBeforeCompile(he,B),ke=re.acquireProgram(he,ye),xe.set(ye,ke),z.uniforms=he.uniforms;let Me=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Me.clippingPlanes=ve.uniform),uh(M,he),z.needsLights=Zu(M),z.lightsStateVersion=Ee,z.needsLights&&(Me.ambientLightColor.value=L.state.ambient,Me.lightProbe.value=L.state.probe,Me.sunLights.value=L.state.sun,Me.sunLightShadows.value=L.state.sunShadow,Me.directionalLights.value=L.state.directional,Me.directionalLightShadows.value=L.state.directionalShadow,Me.spotLights.value=L.state.spot,Me.spotLightShadows.value=L.state.spotShadow,Me.rectAreaLights.value=L.state.rectArea,Me.ltc_1.value=L.state.rectAreaLTC1,Me.ltc_2.value=L.state.rectAreaLTC2,Me.pointLights.value=L.state.point,Me.pointLightShadows.value=L.state.pointShadow,Me.hemisphereLights.value=L.state.hemi,Me.sunShadowMatrix.value=L.state.sunShadowMatrix,Me.sunShadowCascade.value=L.state.sunShadowCascade,Me.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Me.spotLightMatrix.value=L.state.spotLightMatrix,Me.spotLightMap.value=L.state.spotLightMap,Me.pointShadowMatrix.value=L.state.pointShadowMatrix),z.lightProbeGrid=S.state.lightProbeGridArray.length>0,z.currentProgram=ke,z.uniformsList=null,ke}function ph(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Ys.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function uh(M,P){let k=q.get(M);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function Xu(M,P){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;y.setFromMatrixPosition(P.matrixWorld);for(let k=0,z=M.length;k<z;k++){let L=M[k];if(L.texture!==null&&L.boundingBox.containsPoint(y))return L}return null}function Yu(M,P,k,z,L){P.isScene!==!0&&(P=Qt),Y.resetTextureUnits();let pe=P.fog,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,he=$===null?B.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Le.workingColorSpace,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,xe=ne.get(z.envMap||Ee,ye),Ge=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ke=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Me=!!k.morphAttributes.position,tt=!!k.morphAttributes.normal,Rt=!!k.morphAttributes.color,pt=Bi;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=B.toneMapping);let at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Pt=at!==void 0?at.length:0,me=q.get(z),zt=S.state.lights;if(Ye===!0&&(ct===!0||M!==j)){let ht=M===j&&z.id===D;ve.setState(z,M,ht)}let Xe=!1;z.version===me.__version?(me.needsLights&&me.lightsStateVersion!==zt.state.version||me.outputColorSpace!==he||L.isBatchedMesh&&me.batching===!1||!L.isBatchedMesh&&me.batching===!0||L.isBatchedMesh&&me.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&me.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&me.instancing===!1||!L.isInstancedMesh&&me.instancing===!0||L.isSkinnedMesh&&me.skinning===!1||!L.isSkinnedMesh&&me.skinning===!0||L.isInstancedMesh&&me.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&me.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&me.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&me.instancingMorph===!1&&L.morphTexture!==null||me.envMap!==xe||z.fog===!0&&me.fog!==pe||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==ve.numPlanes||me.numIntersection!==ve.numIntersection)||me.vertexAlphas!==Ge||me.vertexTangents!==ke||me.morphTargets!==Me||me.morphNormals!==tt||me.morphColors!==Rt||me.toneMapping!==pt||me.morphTargetsCount!==Pt||!!me.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Xe=!0):(Xe=!0,me.__version=z.version);let Ai=me.currentProgram;Xe===!0&&(Ai=uo(z,P,L),b&&z.isNodeMaterial&&b.onUpdateProgram(z,Ai,me));let Ui=!1,pn=!1,cs=!1,ot=Ai.getUniforms(),Mt=me.uniforms;if(_.useProgram(Ai.program)&&(Ui=!0,pn=!0,cs=!0),z.id!==D&&(D=z.id,pn=!0),me.needsLights){let ht=Xu(S.state.lightProbeGridArray,L);me.lightProbeGrid!==ht&&(me.lightProbeGrid=ht,pn=!0)}if(Ui||j!==M){_.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(w,"projectionMatrix",M.projectionMatrix),ot.setValue(w,"viewMatrix",M.matrixWorldInverse);let An=ot.map.cameraPosition;An!==void 0&&An.setValue(w,ut.setFromMatrixPosition(M.matrixWorld)),O.logarithmicDepthBuffer&&ot.setValue(w,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ot.setValue(w,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,pn=!0,cs=!0)}if(me.needsLights&&(zt.state.sunShadowMap.length>0&&ot.setValue(w,"sunShadowMap",zt.state.sunShadowMap,Y),zt.state.directionalShadowMap.length>0&&ot.setValue(w,"directionalShadowMap",zt.state.directionalShadowMap,Y),zt.state.spotShadowMap.length>0&&ot.setValue(w,"spotShadowMap",zt.state.spotShadowMap,Y),zt.state.pointShadowMap.length>0&&ot.setValue(w,"pointShadowMap",zt.state.pointShadowMap,Y)),L.isSkinnedMesh){ot.setOptional(w,L,"bindMatrix"),ot.setOptional(w,L,"bindMatrixInverse");let ht=L.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),ot.setValue(w,"boneTexture",ht.boneTexture,Y))}L.isBatchedMesh&&(ot.setOptional(w,L,"batchingTexture"),ot.setValue(w,"batchingTexture",L._matricesTexture,Y),ot.setOptional(w,L,"batchingIdTexture"),ot.setValue(w,"batchingIdTexture",L._indirectTexture,Y),ot.setOptional(w,L,"batchingColorTexture"),L._colorsTexture!==null&&ot.setValue(w,"batchingColorTexture",L._colorsTexture,Y));let un=k.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&F.update(L,k,Ai),(pn||me.receiveShadow!==L.receiveShadow)&&(me.receiveShadow=L.receiveShadow,ot.setValue(w,"receiveShadow",L.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Mt.envMapIntensity.value=P.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=tE()),pn){if(ot.setValue(w,"toneMappingExposure",B.toneMappingExposure),me.needsLights&&Qu(Mt,cs),pe&&z.fog===!0&&Re.refreshFogUniforms(Mt,pe),Re.refreshMaterialUniforms(Mt,z,Z,X,S.state.transmissionRenderTarget[M.id]),me.needsLights&&me.lightProbeGrid){let ht=me.lightProbeGrid;Mt.probesSH.value=ht.texture,Mt.probesMin.value.copy(ht.boundingBox.min),Mt.probesMax.value.copy(ht.boundingBox.max),Mt.probesResolution.value.copy(ht.resolution)}Ys.upload(w,ph(me),Mt,Y)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ys.upload(w,ph(me),Mt,Y),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ot.setValue(w,"center",L.center),ot.setValue(w,"modelViewMatrix",L.modelViewMatrix),ot.setValue(w,"normalMatrix",L.normalMatrix),ot.setValue(w,"modelMatrix",L.matrixWorld),z.uniformsGroups!==void 0){let ht=z.uniformsGroups;for(let An=0,fs=ht.length;An<fs;An++){let gh=ht[An];ie.update(gh,Ai),ie.bind(gh,Ai)}}return Ai}function Qu(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Zu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,P,k){let z=q.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),q.get(M.texture).__webglTexture=P,q.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let k=q.get(M);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,k=0){$=M,H=P,K=k;let z=null,L=!1,pe=!1;if(M){let he=q.get(M);if(he.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(w.FRAMEBUFFER,he.__webglFramebuffer),te.copy(M.viewport),_e.copy(M.scissor),ge=M.scissorTest,_.viewport(te),_.scissor(_e),_.setScissorTest(ge),D=-1;return}else if(he.__webglFramebuffer===void 0)Y.setupRenderTarget(M);else if(he.__hasExternalTextures)Y.rebindTextures(M,q.get(M.texture).__webglTexture,q.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ge=M.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&q.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let xe=q.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(xe[P])?z=xe[P][k]:z=xe[P],L=!0):M.samples>0&&Y.useMultisampledRTT(M)===!1?z=q.get(M).__webglMultisampledFramebuffer:Array.isArray(xe)?z=xe[k]:z=xe,te.copy(M.viewport),_e.copy(M.scissor),ge=M.scissorTest}else te.copy(ue).multiplyScalar(Z).floor(),_e.copy(Ve).multiplyScalar(Z).floor(),ge=It;if(k!==0&&(z=V),_.bindFramebuffer(w.FRAMEBUFFER,z)&&_.drawBuffers(M,z),_.viewport(te),_.scissor(_e),_.setScissorTest(ge),L){let he=q.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,k)}else if(pe){let he=P;for(let ye=0;ye<M.textures.length;ye++){let xe=q.get(M.textures[ye]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+ye,xe.__webglTexture,k,he)}}else if(M!==null&&k!==0){let he=q.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,he.__webglTexture,k)}D=-1};function Ah(M){let P=q.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=O.textureFormatReadable(M.format),P.__typeReadable=O.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,k,z,L,pe,Ee,he=0){if(!(M&&M.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),ye){_.bindFramebuffer(w.FRAMEBUFFER,ye);try{let xe=M.textures[he],Ge=xe.format,ke=xe.type;M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+he);let Me=Ah(xe);if(Me.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-z&&k>=0&&k<=M.height-L&&w.readPixels(P,k,z,L,le.convert(Ge),le.convert(ke),pe)}finally{let xe=$!==null?q.get($).__webglFramebuffer:null;_.bindFramebuffer(w.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(M,P,k,z,L,pe,Ee,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),ye)if(P>=0&&P<=M.width-z&&k>=0&&k<=M.height-L){_.bindFramebuffer(w.FRAMEBUFFER,ye);let xe=M.textures[he],Ge=xe.format,ke=xe.type;M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+he);let Me=Ah(xe);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.bufferData(w.PIXEL_PACK_BUFFER,pe.byteLength,w.STREAM_READ),w.readPixels(P,k,z,L,le.convert(Ge),le.convert(ke),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let Rt=$!==null?q.get($).__webglFramebuffer:null;_.bindFramebuffer(w.FRAMEBUFFER,Rt);let pt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Jd(w,pt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,pe),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(tt),w.deleteSync(pt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,k=0){let z=Math.pow(2,-k),L=Math.floor(M.image.width*z),pe=Math.floor(M.image.height*z),Ee=P!==null?P.x:0,he=P!==null?P.y:0;Y.setTexture2D(M,0),w.copyTexSubImage2D(w.TEXTURE_2D,k,0,0,Ee,he,L,pe),_.unbindTexture()},this.copyTextureToTexture=function(M,P,k=null,z=null,L=0,pe=0){let Ee,he,ye,xe,Ge,ke,Me,tt,Rt,pt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(k!==null)Ee=k.max.x-k.min.x,he=k.max.y-k.min.y,ye=k.isBox3?k.max.z-k.min.z:1,xe=k.min.x,Ge=k.min.y,ke=k.isBox3?k.min.z:0;else{let Mt=Math.pow(2,-L);Ee=Math.floor(pt.width*Mt),he=Math.floor(pt.height*Mt),M.isDataArrayTexture?ye=pt.depth:M.isData3DTexture?ye=Math.floor(pt.depth*Mt):ye=1,xe=0,Ge=0,ke=0}z!==null?(Me=z.x,tt=z.y,Rt=z.z):(Me=0,tt=0,Rt=0);let at=le.convert(P.format),Pt=le.convert(P.type),me;P.isData3DTexture?(Y.setTexture3D(P,0),me=w.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Y.setTexture2DArray(P,0),me=w.TEXTURE_2D_ARRAY):(Y.setTexture2D(P,0),me=w.TEXTURE_2D),_.activeTexture(w.TEXTURE0),_.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,P.flipY),_.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),_.pixelStorei(w.UNPACK_ALIGNMENT,P.unpackAlignment);let zt=_.getParameter(w.UNPACK_ROW_LENGTH),Xe=_.getParameter(w.UNPACK_IMAGE_HEIGHT),Ai=_.getParameter(w.UNPACK_SKIP_PIXELS),Ui=_.getParameter(w.UNPACK_SKIP_ROWS),pn=_.getParameter(w.UNPACK_SKIP_IMAGES);_.pixelStorei(w.UNPACK_ROW_LENGTH,pt.width),_.pixelStorei(w.UNPACK_IMAGE_HEIGHT,pt.height),_.pixelStorei(w.UNPACK_SKIP_PIXELS,xe),_.pixelStorei(w.UNPACK_SKIP_ROWS,Ge),_.pixelStorei(w.UNPACK_SKIP_IMAGES,ke);let cs=M.isDataArrayTexture||M.isData3DTexture,ot=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let Mt=q.get(M),un=q.get(P),ht=q.get(Mt.__renderTarget),An=q.get(un.__renderTarget);_.bindFramebuffer(w.READ_FRAMEBUFFER,ht.__webglFramebuffer),_.bindFramebuffer(w.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let fs=0;fs<ye;fs++)cs&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,q.get(M).__webglTexture,L,ke+fs),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,q.get(P).__webglTexture,pe,Rt+fs)),w.blitFramebuffer(xe,Ge,Ee,he,Me,tt,Ee,he,w.DEPTH_BUFFER_BIT,w.NEAREST);_.bindFramebuffer(w.READ_FRAMEBUFFER,null),_.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(L!==0||M.isRenderTargetTexture||q.has(M)){let Mt=q.get(M),un=q.get(P);_.bindFramebuffer(w.READ_FRAMEBUFFER,C),_.bindFramebuffer(w.DRAW_FRAMEBUFFER,U);for(let ht=0;ht<ye;ht++)cs?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Mt.__webglTexture,L,ke+ht):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Mt.__webglTexture,L),ot?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,un.__webglTexture,pe,Rt+ht):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,un.__webglTexture,pe),L!==0?w.blitFramebuffer(xe,Ge,Ee,he,Me,tt,Ee,he,w.COLOR_BUFFER_BIT,w.NEAREST):ot?w.copyTexSubImage3D(me,pe,Me,tt,Rt+ht,xe,Ge,Ee,he):w.copyTexSubImage2D(me,pe,Me,tt,xe,Ge,Ee,he);_.bindFramebuffer(w.READ_FRAMEBUFFER,null),_.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ot?M.isDataTexture||M.isData3DTexture?w.texSubImage3D(me,pe,Me,tt,Rt,Ee,he,ye,at,Pt,pt.data):P.isCompressedArrayTexture?w.compressedTexSubImage3D(me,pe,Me,tt,Rt,Ee,he,ye,at,pt.data):w.texSubImage3D(me,pe,Me,tt,Rt,Ee,he,ye,at,Pt,pt):M.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,pe,Me,tt,Ee,he,at,Pt,pt.data):M.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,pe,Me,tt,pt.width,pt.height,at,pt.data):w.texSubImage2D(w.TEXTURE_2D,pe,Me,tt,Ee,he,at,Pt,pt);_.pixelStorei(w.UNPACK_ROW_LENGTH,zt),_.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Xe),_.pixelStorei(w.UNPACK_SKIP_PIXELS,Ai),_.pixelStorei(w.UNPACK_SKIP_ROWS,Ui),_.pixelStorei(w.UNPACK_SKIP_IMAGES,pn),pe===0&&P.generateMipmaps&&w.generateMipmap(me),_.unbindTexture()},this.initRenderTarget=function(M){q.get(M).__webglFramebuffer===void 0&&Y.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Y.setTextureCube(M,0):M.isData3DTexture?Y.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Y.setTexture2DArray(M,0):Y.setTexture2D(M,0),_.unbindTexture()},this.resetState=function(){H=0,K=0,$=null,_.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),t.unpackColorSpace=Le._getUnpackColorSpace()}};var ns={1:35,2:30,3:25},ss=[7,0,0],jr={Jaw:[0,0,0],Drum:[-1.75,-.62,1.22],Flag:[-3,2,1.8],BagA:[-.75,-1.1,2.6],BagB:[.35,-1.1,2.6],NoseEye:[0,0,0],Hoist:[1.35,2.4,2.6],CameraOpen:[-6,1,18],CameraPull:[-10,7,25]};var af=[.662308,.039968,-.748165],Vi=26*Math.PI/180,[mp,iE,Ep]=af,_p=Math.cos(Vi),yp=Math.sin(Vi),Mp=mp*yp-Ep*_p,ll=(mp*_p+Ep*yp)/Mp,Tp=iE/Mp;function Vn(n){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var ri=class{positions=[];colors=[];indices=[];tint=new Oe;vertex(e,t){this.positions.push(...e),this.tint.setHex(t),this.colors.push(this.tint.r,this.tint.g,this.tint.b)}face(e,t,i,s,r){let o=this.positions.length/3;this.vertex(t,e),this.vertex(i,e),this.vertex(s,e),this.indices.push(o,o+1,o+2),r&&(this.vertex(r,e),this.indices.push(o,o+2,o+3))}floor(e,t,i,s,r,o){let l=t-r/2,a=t+r/2,c=s+o/2,f=s-o/2;this.face(e,[l,i,c],[a,i,c],[a,i,f],[l,i,f])}box(e,t,i,s,r,o,l,a=1){let c=t-r/2,f=t+r/2,h=s+l/2,d=s-l/2,p=t-r*a/2,g=t+r*a/2,m=s+l*a/2,u=s-l*a/2,A=i+o;this.face(e,[c,i,h],[f,i,h],[g,A,m],[p,A,m]),this.face(e,[f,i,h],[f,i,d],[g,A,u],[g,A,m]),this.face(e,[f,i,d],[c,i,d],[p,A,u],[g,A,u]),this.face(e,[c,i,d],[c,i,h],[p,A,m],[p,A,u]),a>0&&this.floor(e,t,A,s,r*a,l*a)}round(e,t,i,s,r,o,l,a=10){let c=(f,h,d)=>{let p=f*2*Math.PI/a;return[t+Math.sin(p)*h,d,s+Math.cos(p)*h]};for(let f=0;f<a;f++){let h=c(f,r,i),d=c(f+1,r,i),p=c(f+1,l,i+o),g=c(f,l,i+o);this.face(e,h,d,p,l?g:void 0),l&&this.face(e,g,p,[t,i+o,s])}}geometry(){let e=new _t;return e.setAttribute("position",new gt(this.positions,3)),e.setAttribute("color",new gt(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t){let i=new Fe(this.geometry(),t);return i.name=e,i}},cl=class{list=[];add(e,t,i,s,r,o,l){this.list.push({x:e,y:t,z:i,w:s,h:r,d:o,tint:l})}shadowMap(){let t=new Uint8Array(262144);for(let{x:r,y:o,z:l,w:a,h:c,d:f}of this.list){let h=Math.max(0,Math.round((l-f/2+1792)/4)),d=Math.min(512,Math.round((l+f/2+1792)/4));for(let p=h;p<d;p++){let g=r+ll*(p*4+2-1792)+1024,m=Math.max(0,Math.round((g-a/2)/4)),u=Math.min(512,Math.round((g+a/2)/4));for(let A=m;A<u;A++){let T=p*512+A;t[T]=Math.min(255,Math.max(t[T],c+o))}}}let i=new Float32Array(512);for(let r=0;r<t.length;r++){let o=r%512;i[o]=Math.max(t[r],i[o]-4*Tp),t[r]=Math.round(i[o])}let s=new jt(t,512,512,bn);return s.name="Raking light \xB7 projected roof heights",s.minFilter=s.magFilter=We,s.needsUpdate=!0,s}mesh(e){let t=new ri;t.box(16777215,0,0,0,1,1,1);let i=t.geometry();i.deleteAttribute("color");let s=new qt(i,e,this.list.length);s.name="Setback masonry";let r=new Ne,o=new Oe,l=new J;return this.list.forEach(({x:a,y:c,z:f,w:h,h:d,d:p,tint:g},m)=>{r.makeScale(h,d,p).setPosition(l.set(a,c,f)),s.setMatrixAt(m,r),s.setColorAt(m,o.setHex(g))}),s}};function xp(n){let s=h=>-1309-h*.477,r=(h,d,p=0)=>[h,d,s(h)+p];function o(h,d,p,g,m,u,A){n.face(h,r(d,p,A),r(g,m,A),r(g,m+u,A),r(d,p+u,A))}let l=465,a=896;for(let h of[l,a]){let d=s(h);n.box(3753555,h,-2,d,33,9,56,.94),n.box(11376769,h,7,d,28,35,51,.79),n.box(13481885,h,40,d,24,3,43);for(let p of[-18,0,18])n.box(11376769,h,43,d+p,22,47,8,.88),n.box(13481885,h,89,d+p,20,3,8),n.box(11376769,h,92,d+p,19,5,7,.86);for(let p of[-9,9])for(let g of[-1,1]){let m=[h-10,68,d+p+g*6],u=[h-10,83,d+p],A=[h+10,83,d+p],T=[h+10,68,d+p+g*6];n.face(11376769,g>0?m:T,u,g>0?T:m),n.face(11376769,g>0?T:m,u,A);let I=[h-10,83,d+p+g*6];n.face(11376769,m,g>0?I:u,g>0?u:I)}n.box(11376769,h,82,d,20,7.4,40),n.box(13481885,h,88,d,21,2,42)}let c=251,f=1110;o(3753555,c,37,f,37,5,15),o(13481885,c,42,f,42,1.4,15),n.face(8287849,r(c,43,15),r(f,43,15),r(f,43,-15),r(c,43,-15));for(let[h,d,p]of[[c,l,13],[l,a,30],[a,f,13]]){let g=u=>46+48*(h===l?(2*u-1)**2:h===c?u*u:(1-u)**2),m=(d-h)/p;for(let u=0;u<p;u++){let A=h+u*m,T=g(u/p),I=g((u+1)/p);for(let y of[-15,15])o(3753555,A,T,A+m,I,2.45,y),u>0&&o(3753555,A,43,A+1.18,43,T-43,y);u%2===0&&o(13481885,A,T+2.45,A+m,I+2.45,.6,15)}}}var Bt=n=>-1580+n*.31,fn=535,Ws=-768,eo=15193005,fl=11237472,Zs=6252653,Nn=3292746,Sp=[13280133,11183260,11965303,14798261,11174259,13219486,14996924,9208704];function nE(n,e,t,i){n.face(Nn,[e-7,t+.13,i+10],[e,t+.13,i+10],[e+3.5,t+.13,i-3],[e-3.5,t+.13,i-3]);for(let s of[-1.8,1.8])for(let r of[-1.8,1.8])n.box(Nn,e+s,t,i+r,.45,4,.45);n.round(9527621,e,t+4,i,3.1,6.6,3.1);for(let s=0;s<3;s++)n.round(Nn,e,t+4.4+s*2.7,i,3.2,.26,3.2);n.round(Zs,e,t+10.6,i,3.55,2.7,0)}function sE(n,e,t,i,s,r){n.box(Zs,e,t-1.8,i,s+.8,.9,r+.8),n.box(eo,e,t-1,i,s+1.4,1.3,r+1.4),n.floor(7565159,e,t+.4,i,s-1,r-1),n.floor(Nn,e+s*.18-1.3,t+.51,i-r*.1+4,12.6,23),n.box(10192762,e+s*.18,t,i-r*.1,10,6.8,15),n.box(6314069,e+s*.18,t+.45,i-r*.1+7.55,2.5,3.9,.21);for(let o=-1;o<=1;o++)n.box(Nn,e+o*4.1,t+.43,i+r*.15,3.3,1.35,6.8,.71),n.floor(10333358,e+o*4.1,t+1.83,i+r*.15,2.24,4.25);n.box(Zs,e+s*.18,t+6.7,i-r*.1,11,.65,16);for(let o=-2;o<=2;o++)n.box(eo,e+o*.2*s,t-16,i+r*.5,.9,17,1.1),n.box(eo,e-s*.5,t-16,i+o*.2*r,1.1,17,.9);nE(n,e-s*.23,t+.4,i-r*.23),n.box(fl,e+s*.24,t,i-r*.29,3.5,12,3.5),n.box(Nn,e+s*.24,t+12,i-r*.29,4.1,1,4.1)}var to=[{x:-75,z:-432,h:138,w:53,d:39},{x:375,z:-432,h:154,w:46,d:38},{x:675,z:-624,h:130,w:58,d:36},{x:-75,z:-624,h:193,w:51,d:43}];function Rp(n,e){let t=Vn(19310930),i=Vn(13),s=()=>Sp[Math.floor(t()*Sp.length)];for(let{x:a,z:c,h:f,w:h,d}of to)n.add(a,0,c,114,71,72,fl),n.add(a,71,c,h+23,f-120,d+15,eo),n.add(a,f-49,c,h,49,d,14202767),sE(e,a,f,c,h,d);let r=[{x:-225,z:-912,h:195,cap:0},{x:825,z:-624,h:171,cap:1},{x:75,z:-1008,h:128,cap:2},{x:-375,z:-624,h:163,cap:2},{x:975,z:-1008,h:166,cap:2}];for(let{x:a,z:c,h:f,cap:h}of r){let d=h===1?13280648:eo;n.add(a,0,c,109,f*.34,72,fl),n.add(a,f*.34,c,77,f*.19,58,d),n.add(a,f*.53,c,46,f*.47,42,d),e.box(15783072,a,f-.1,c,49,2.5,45);for(let p of[-20,-13,13,20])e.box(16308629,a+p,f*.53,c+21,2,f*.47+5,2),e.box(16308629,a-23,f*.53,c+p,2,f*.47+5,2);if(h===0)e.box(6523268,a,f+2,c,44,32,40,.27),e.box(14529391,a,f+34,c,12,5,11,.7),e.box(16113843,a,f+39,c,8,9,8,0);else if(h===1){for(let p=0;p<5;p++){let g=24-p*4;e.round(p%2?11184029:15853261,a,f+2+p*9,c,g,9,g-5,12),e.round(Zs,a,f+10+p*9,c,g-4,.7,g-4,12)}e.round(14731419,a,f+47,c,4,11,0,8)}else n.add(a,f+2,c,32,18,30,12822152),e.box(15385984,a,f+20,c,33,7,31,.72),e.box(Zs,a,f+27,c,19,6,17)}for(let a=1;a<=24;a++){let c=-48-a*96;for(let f=-13;f<18;f++){let h=f*150+75;if(h<c*.77-200||h>590-c*2||c<Bt(h)+62||to.some(T=>T.x===h&&T.z===c)||r.some(T=>T.x===h&&T.z===c))continue;let d=c-Bt(h)<184,p=a===7||a===6||f===2,g=d||h<-675||h>1300?2:3,m=h-60+(f===1?10:0),u=h+60-(f===0?10:0),A=m;for(let T=0;T<g;T++){let I=(u-A)/(g-T)*(T===g-1?1:.68+.64*t()),y=A+I*.5;A+=I;let x=37+t()*38,S=c+(t()-.5)*(76-x),v=a===7&&f>=0&&f<4,E=Math.round(v?7+t()*10:12+t()**1.85*(d?25:p?52:112)),R=s(),B=E>58,N=c===-1200&&f===3?E*.46:E;if(n.add(y,0,S,I-2,N,x,R),B){let b=12+Math.round(t()*20);if(n.add(y,N,S,I-10,b,x-15,R),y>10&&y<635&&S>-1020&&i()>.35){let V=y-I*.14,C=S-x*.12;e.floor(Nn,V-1.5,N+b+.21,C+4,5,12),e.box(fl,V,N+b,C,3.5,7,3.5),e.box(Nn,V,N+b+7,C,4,.9,4)}}else t()<.5&&h>-600&&h<1100&&n.add(y+I*(t()-.5)*.42,N,S+(t()-.5)*x*.48,I*.42,4+6*t(),12,s())}}}for(let a=0;a<3;a++)for(let c=-31;c<48;c++){let f=(c+t()*.32)*93,h=Bt(f)-fn-132-a*624-t()*187;if(f<h*.86-380||h>0)continue;let d=Math.exp(-((f-1910)**2)/12e4)+.68*Math.exp(-((f+480)**2)/14e4),p=23+18*a+(52+d*140)*t()**2.3,g=58+t()*83,m=s();n.add(f,0,h,g,p,105,m),p>63&&n.add(f,p,h,g*.61,19+t()*39,69,m)}e.face(5328713,[-4200,0,1800],[4900,0,1800],[4900,0,Bt(4900)],[-4200,0,Bt(-4200)]),e.face(7695714,[-4200,0,Bt(-4200)-fn],[4900,0,Bt(4900)-fn],[4900,0,Bt(4900)-fn-1480],[-4200,0,Bt(-4200)-fn-1480]);let o=a=>Bt(a)-fn-1479,l=Vn(923);for(let a=-4200;a<4900;){let c=a+17+l()*56,f=16+l()**2*39;e.face(7629922,[a,0,o(a)],[c,0,o(c)],[c,f,o(c)],[a,f,o(a)]),a=c}xp(e),e.floor(11640192,150,.45,-789,32,1440);for(let a=-144;a>=-1488;a-=96)for(let c of[-1,1])e.floor(15388331,150+18*c,.45,a,4,78),e.floor(8547929,150+24*c,.45,a+48,16,14);for(let a=-1300;a<2100;a+=102){let c=Bt(a)+t()*42;e.box(Zs,a,-4,c-32,31,6,80),e.box(13015670,a,2,c-22,23,8,47),e.box(8483174,a,10,c-22,25,4,49,.71)}}var js=2569030,vp=16772547;function rE(n,e){let t=new ri;for(let[r,o,l]of n)for(let a=0;a<13;a++)t.floor(16777215,r,o,l,.01,.01);let i=new je({name:"Wind on the steam stacks",transparent:!0,depthWrite:!1,uniforms:e.uniforms,vertexShader:`
      uniform float seconds;
      uniform float gust;
      varying vec2 uvPuff;
      varying float opacity;
      void main() {
        // Four vertices per puff. Its centre is an actual chimney outlet.
        int corner = gl_VertexID % 4;
        uvPuff = vec2(corner == 1 || corner == 2 ? 1. : -1.,corner >= 2 ? 1. : -1.);
        float id = float(gl_VertexID/4);
        float age = fract(seconds*.284+id/13.+position.x*.0045);
        vec4 world = modelMatrix * vec4(position,1.);
        float gustPath = age * (1.-exp(-age*7.));
        float curl = sin(id*3.71+age*4.);
        world.x += -8.*gustPath + age*(curl*5.-4.);
        world.y += 3. + age*(36.-17.*abs(gust)) + curl*age;
        world.z += 54.*gustPath*gust + age*4.*cos(id*1.41);
        vec4 eye = viewMatrix * world;
        eye.xy += uvPuff*(2.9+age*(10.+1.6*curl));
        gl_Position = projectionMatrix * eye;
        opacity = .215 * (1.-age) * smoothstep(0.,.067,age);
      }`,fragmentShader:`
      uniform float dusk;
      varying vec2 uvPuff;
      varying float opacity;
      void main() {
        vec3 color = mix(vec3(1.2,.91,.66),vec3(.38,.31,.35),dusk);
        gl_FragColor = vec4(color,opacity*(1.-smoothstep(.01,1.,dot(uvPuff,uvPuff))));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=t.mesh("Boiler steam",i);return s.frustumCulled=!1,s}function oE(n,e){let{x:t,z:i,h:s,w:r,d:o}=to[1],l=Vn(931),a=[js,6901568,6584201,13346159,16768941],c=new ri,f=i+o*.5-2;n.box(js,t,s+.46,f+.85,r,.74,.44);for(let m=0;m<13;m++){let u=t-17+m*2.1+.43*l(),A=f-.87*l(),T=m%3?js:vp,I=a[Math.floor(l()*a.length)],y=2.15+.44*l();n.floor(3551022,u-.46,s+.47,A+.09,1.8,1.04);for(let x of[-1,1])c.box(js,u+x*.18,0,A,.24,.97,.32);c.box(I,u,.74,A,.84,y-1.16,.68,.87),c.box(14263683,u,y-.42,A,.47,.51,.51),m%4&&(c.box(T,u,y+.06,A,.92,.12,.82),c.box(T,u,y+.17,A,.54,.27,.52,.87)),m%3===0&&(c.box(I,u-.5,y-.94,A,.25,1.44,.25),c.box(15187338,u-.5,y+.5,A,.23,.28,.22))}let h=c.mesh("Spectators on the parapet",e);h.position.y=s+.46;let d=h.geometry.attributes.position;d.setUsage(Cn);let p=d.array.slice();function g(m,u,A){for(let T=0;T<d.count;T++){let I=p[T*3],y=p[T*3+1],x=Math.floor((I-t+18)/2.1),S=y*(.085+.046*Math.sin(m*2.7+x)+.06*u),v=A*.27*Math.max(0,Math.sin(m*7+x));d.setXYZ(T,I-.47*S,y+v,p[T*3+2]+S)}d.needsUpdate=!0}return{mesh:h,lean:g}}function Ip(n,e,t){let i=[],s=[],r=new ri;for(let{x:g,h:m,z:u,w:A,d:T}of to){i.push([g+A*.24,m+13,u-T*.29]);let I=g-A*.37,y=u+T*.28;e.box(js,I,m,y,.47,18,.47),s.push([I,m+18,y]);for(let x=0;x<8;x++){let S=x*1.53,v=(x+1)*1.53;r.face(x%3===0?js:vp,[-v,-3.55+.24*v,0],[-S,-3.55+.24*S,0],[-S,0,0],[-v,0,0])}}let o=r.mesh("Rooftop pennants",t),l=Array.from(o.geometry.index.array);o.geometry.setIndex(l.concat(l.slice().reverse())),o.frustumCulled=!1;let a=o.geometry.attributes.position;a.setUsage(Cn);let c=a.array.slice(),{mesh:f,lean:h}=oE(e,t),d=rE(i,t);n.add(d,o,f);function p(g,m,u,A=!1){A||h(g,m,u);let T=Vi+.67*m,I=-Math.cos(T),y=Math.sin(T);for(let x=0;x<s.length;x++){let[S,v,E]=s[x];for(let R=x*32;R<(x+1)*32;R++){let B=-c[3*R],N=c[3*R+1],b=B/12.24,V=Math.sin(9*b-11*g+x)*b,C=(5-6*Math.abs(m))*b*b;a.setXYZ(R,S+B*I,v+N-C+V,E+B*y+.55*V)}}a.needsUpdate=!0}return p(0,0,0),{steam:d,pennants:o,update:p,dispose:()=>d.material.dispose()}}var aE=6381928,rs=2304565,lE=16762225,hl=16772547,Op=1344;function cE(n){let e=Math.floor(n/12),t=Math.max(0,(n-e*12-3)/9);return 96*e+48*(1-Math.cos(Math.PI*t))}function fE(n){let e=new ri;e.floor(rs,-.35,.53,.56,3.7,7.3),e.box(16495946,0,.68,0,2.95,1.18,6.1),e.box(rs,0,1.86,.82,2.83,1.37,3.94,.87),e.box(16767369,0,3.22,.82,2.74,.32,3.65),e.floor(hl,0,1.91,-2.58,2.4,.76);let t=new qt(e.geometry(),n,42);t.name="Fifth Avenue cabs",t.instanceMatrix.setUsage(Cn),t.frustumCulled=!1;let i=[16777215,10001596,16764302,16777180,8414793].map(o=>new Oe(o));for(let o=0;o<t.count;o++)t.setColorAt(o,i[o*17%i.length]);let s=new Ne;function r(o){for(let l=0;l<t.count;l++){let a=Math.floor(l/3),c=l%3,f=a%2===0,h=cE(o+(f?0:5.4)-c*.44),d=(Math.floor(a/2)*192+h-11*c+Op)%Op,p=f?-1450+d:-93-d,g=150+(f?-1:1)*(a%4<2?5:10);s.makeRotationY(f?Math.PI:0).setPosition(g,0,p),t.setMatrixAt(l,s)}t.instanceMatrix.needsUpdate=!0}return{taxis:t,move:r}}function hE(n,e){for(let i=-215;i<835;i+=25)Math.abs(i-150)<20||(n.box(rs,i,0,Ws,1.2,13,3.4),n.box(aE,i,10,Ws,1.55,2.6,4.6,1.48));n.box(rs,310,12,Ws,1080,2.45,10);for(let i of[-4,-2,2,4])n.box(14272428,310,14.45,Ws+i,1080,.56,.49);let t=new ri;for(let i=-2;i<=2;i++){let s=i*22;t.box(9193265,s,15.05,0,21,2.6,4.8),t.box(4472642,s,17.65,0,20.7,2.1,4.7);for(let r=-4;r<=4;r++){let o=s+r*2.13,l=2.39;t.face(lE,[o-.77,17.88,l],[o+.77,17.88,l],[o+.77,19.52,l],[o-.77,19.52,l])}t.box(13349262,s,19.75,0,21.8,.92,5.26,.87),t.box(10391157,s,20.67,0,16,.5,2.22)}return t.mesh("Third Avenue El",e)}function bp(n,e){let t=new ri;t.box(rs,0,-1,0,35,4.8,10,.87),t.box(e,-2,3.8,0,19,4.4,9),t.box(hl,4,8.2,0,9,4.3,7),t.box(rs,4,11.2,0,9.3,1.2,7.4),t.box(hl,4,12.5,0,10,.9,8),t.round(rs,-6,8.2,0,2.05,8,1.86,6),t.round(14324304,-6,13.6,0,2.11,1.6,2.11,6);for(let i of[-1,1])for(let s=0;s<3;s++){let r=-s*23,o=i*(5+8*s),l=[r-75,-.52,o+i*22],a=[r-32,-.52,o+i*7];t.face(15723227,[r+11,-.52,o],i<0?l:a,i<0?a:l)}return t.face(hl,[-16,-.48,3.5],[-16,-.48,-3.5],[-102,-.48,0]),t.mesh("East River tug",n)}function Bp(n,e,t){let{taxis:i,move:s}=fE(t),r=hE(e,t),o=bp(t,11757368),l=bp(t,6717065);return o.rotation.y=-Math.atan(.31),l.rotation.y=Math.PI+o.rotation.y,n.add(r,i,o,l),a=>{s(a),r.position.set(98+14.6*a,0,Ws);let c=528+6.9*a,f=818-5.5*a;o.position.set(c,0,Bt(c)-211),l.position.set(f,0,Bt(f)-391)}}var dE=1024,lf=336;function Cp(){let n=new yt(76,dE/lf,.35,8e3);return n.position.set(-7,1,14),n.rotation.set(-36*Math.PI/180,-32*Math.PI/180,0,"YXZ"),n.updateMatrixWorld(),n}function uE(n,e,t){let i=Cp(),s=1040,r=2*s*Math.tan(i.fov*Math.PI/360),o=new Fe(new bi(r*i.aspect,r),new je({name:"Manhattan \xB7 projected district",toneMapped:!0,uniforms:{sheet:{value:e},sunlight:t.uniforms.sunlight,dusk:t.uniforms.dusk,river:t.uniforms.river},vertexShader:`
      varying vec2 plan;
      void main() {
        plan = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 plan;
      uniform sampler2D sheet;
      uniform float sunlight, dusk, river;
      void main() {
        // RGB holds sqrt(linear radiance / 4), with alpha for the skyline.
        // Shadow travels from the distant river down the avenue.
        float edge = (1.-sunlight)*1.56-.28;
        float near = clamp((.893-plan.y)*3.23,0.,1.);
        float shade = smoothstep(near-.27,near+.27,edge);
        // With MSAA a covered sample can put the pixel centre outside
        // the quad. Stay a texel inside this row to avoid a line in the sky.
        const float inset = 1. / ${lf}.;
        float y = clamp(plan.y,inset,1.-inset);
        vec4 day = texture2D(sheet,vec2(plan.x,(y+2.*dusk)/3.));
        vec3 dark = texture2D(sheet,vec2(plan.x,(y+1.)/3.)).rgb;
        if (day.a<.5) discard;
        dark = mix(dark,day.rgb*vec3(.78,.84,.92),dusk);
        vec3 result = mix(day.rgb,dark,shade);
        float mist = smoothstep(.72,.91,plan.y);
        result *= mix(vec3(1.),mix(vec3(.88,1.,1.06),vec3(.844,1.16,1.79),mist),river);
        gl_FragColor = vec4(4.*result*result,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return o.name="Projected district",e.generateMipmaps=!1,e.minFilter=We,o.position.set(0,0,-s).applyMatrix4(i.matrixWorld).sub(n.position),o.quaternion.copy(n.quaternion).invert(),o.position.applyQuaternion(o.quaternion),o.quaternion.multiply(i.quaternion),o}async function AE(){let{default:n}=await Promise.resolve().then(()=>r5(Vp(),1)),e=await new Yn().loadAsync(n);return e.name="September city \xB7 sun, shade and dusk",e}function Np(n,e,t,i=AE){let s=n.children.filter(a=>a!==e.steam&&a!==e.pennants),r,o,l=!1;return{ready(){return o??Promise.resolve()},update(){let a=n.userData.lowCost===!0;if(a&&!o&&!l&&(o=i().then(c=>{if(l)return c.dispose();r=uE(n,c,t),r.visible=!1,n.add(r)},()=>{})),!r)return!1;if(r.visible!==a){r.visible=a;for(let c of s)c.visible=!a}return a},dispose(){l=!0,r&&(r.removeFromParent(),r.geometry.dispose(),r.material.uniforms.sheet.value.dispose(),r.material.dispose())}}}var Up="ECNRRUFBc3Sx08LDUlRiVXJzg3OyxcLDY2WDhoODgoPw8fHxMjBzcjMyVWTEwtLSgoKDg2RkdXTGx8HEg4KDgnR0hITw8PDwERE0JVJCdHTVxrWlNDVFNXN0hHXGyLSlRUWFhnR1hIXw8PDxMSJSZEFBc3LEw8LCY2SDhHJyg4PGyMHFg4SDg4ODg4Pw8PDwRDR0ZjM0REajpMO1dGZ1dlRVZWbGxcPEhXaEhXV1hIXw8PDwEiEjQiIRVDS0w6SzM0NVY1RUZWXFxbPDY2OEg3R1hIXw8PDwJCJFRUNEVVWztrS2VUVVZlRVZWXGyMPGZmaHh2VlhYXW19LUhoaGhoWFhYXx8PDwMSBRYUFBYWHBwcHBYmFycmFicnLTxdHEgoKDgnJxgoHW19HTgoKCgoKCgoLw8PDwIhIzQ0MzZVXFxqO2M0NUVnRkdHTG2MLGZVeFhYSEhITW19DThISEhIODhITw8PDwgFCAYCAAIBDQsOGggICAgABQEFDgoODQcICAgCBQQGDQwODQgICAgAAQcXHAwdDCgICAgHFxgYHw8PDwgGCAgAAAQVFhkICxcIBwgFFRYWGy0rLigICAgCFAMUFggbGxgICAgDFRYnHHx9DTgIGAgHJyc4Lx8fDxUFBgYAAAEBBxcoCRUGBgcBAQEBCBoZGhgICAgCJBMlGyssHSgIGAgUJCQkLCwsLSgICAgEJSUmLCotHBUECAgAEAc3LZ2NHSgIGBgHOCg4Lx8PHxgICAgABQEGGRwtHRYHFgcBERISGRsaHBgICAgCFBYnLC09HRgICAgHJycnLx8fHxgICAgCEAIRChwaDQgICAgCEAMTCxsdDBcHFxcEFBUVHBwdHBgGCAgFFhcYLFx8CjgICAgIKCgoLw8PDwgICAgABQBlB3wqHAgICAgBcxKWTF4uPxUGBQcCEAQwDC4ZDhYHBgcDIhQjHR4cHhgICAgDBQYnHh8PHxUFBQcCAAMQDA4ZDggICAgABAIGDg4eDgcFCAgEBAUVDR0eDggICAgGFhcXHg4eHggICAgABgEHCgsODgUICAgEEAYXHRwuDggICAgHFxcXHg4ODhgHCAcAAAEBDQkOCgcGCAcCAgMDDgwODAgICAgABBYHDg4fDwUHBgcEFAUVCAsZDAYGBgcFFRUFCwwLDAYEBwYCEhIDDBotCwYFBwYCAgISDBoMGgMTCAgQAhAUDHhNCxgICBgBFBMWDw0fDgIDBwcCAgYFDBwLDBcHCAgGFhcXHw8fDwMBBBIAAAAAChcaFwQDBAQBEQERChkaGRECFRUgAAAAChUrFhYlJxYgEQESHAodGxITGCgzIxc3TIycHCgYKCgoKDgoPw8PDwQUFSUhIhIiGDY5ODQUFiYhIAMzOTc6OTQlGEggEAdHXIyMHCgoKDgoSEhITw8PDwMSJjZzJCRFPT49PVEhIjFAABAQFkY2RUEiJGUyIiU1Xj49bkQUFiYSEiY2Pi4uLiQUFhYTEAQgDR4qHhUWJgcUIxUkHh4tHhMUFhYSEAUjDi4uHiMRJBEjFBQUHCorKCEREzQgABYlLi0sTCVFNUY2NjY2Pi4uPjEDFSYgAAY2Pi0uLRMSCBgTEycnLBwcHBgYGBgXNycnPw8fHwICBBUCEAMRCxwaDAUGBgYCEgISCxwbDBMFBAYCAAMRCwwKDRUGBgYDAwQEDA0cHRUEBgUEFBUVHAkdGRYFBwYVFRYWHBwdHBUGBwcQAxYWHBkdGgYHCAgAAAgoHBwMDBgYGAgIKCgoLw8PDwcICAgSBBMUGxwcHRcXCBgDExMTHBwcHRcGCAYAAAICDBkdGRgICAgCBRUWHh4eHggICAgGFhYWHh4eHhUDGBcQAAABDBgdCgMDGBgAAAcXHBwcDBgICAgXFxcoHw8PDxIUGAgDBBYWKg0aHRQjJiUwABMDLBotLDUlNjYzExQUHR0tLSIhJDIgAiASKxgbKSESBTUSAgQkKzsbGyVFNkY0JCUlLh4uHhIRJBMgASACOhcbKTEhJ2ajIBg3bCxsLDhXeFhoOEg4Tw8PDwEiISMyEiMSJTc3NzMiNVVSIiREW4yKS1ZWVmZlVVVVbj4+PjIyMkJQAAEQFzY2RVJCQ0NRESEhJ0hHSFJDQ3SCEBQjPE1LbGRlZXVzMzQ0PF1MXVMiNUREM0VFXTwtTTJCNkaBATMUPC0+PjEzI0QwABExOEw4XDMiFSUTEyU1TDgdOyU1NiY1NjZGTSwtLCICFzciEAU2PCweLhIDJSUgAhADKBwbHSQTJSQjAxQUHCosKiUlJSUkFBQVHCwdLCMjFSQUEAUVHCosKhIDFzcgAAY2Ph4uHicnJycnJycnLh4eHhQEBiYSExUlLRktHRMCFxcSEAUmLR0dHRcXFxcWJiYnPh0uLhUVBwcAAxAGKhwdHRQTBgUCFAMVCRcbGRMCBhUBEAUWGSgbGBMEBhYAAAcoLHwsLBcnGBgXKCgoLw8PDwQDBhYSEgISGxsbHBYWFhYSAgMTHBwcHBQTFhUQAhEDGxccGRMFGBgDAAUWHh4eHhgYGBgVFhYWHh4eHhYEBwUTAhQTHBkcGRgICAgABQYWHR0eHhgICBgAAQQVDR4eHhgGCAcCAAVCHSxNCxgHCAgGNCZGHx8fDwcGCAYDAAQQCCkrBggGCAYDAQMRDhweCgcGCAgDAwgYHGxtDBgIGBgIKCgoHw8PDwUDBwcQBAcXGywbLRcXGAgXJxcXHi4eLhIDAgMAAgEDChkHCQMTBAQCAxUFGxwKGwIEFCQjEwQUDBwcHBQTFiYgAAAADRsdGwcWJyYiAgISHRsdHBMTBiYgAAQUKxobGxcmJyclFRYmLx4fHhICAyISAQICFhgYGBIyMjJCEiIiKzw6S0IyIjMwAAERGjw6OzQ0NDQzIyQ0LDw8PDMjJDQwAAQkPDw8PDQ0NUVENDQ0LTw8PDQyJ0VFNTc3PKe7JydFSFdHR0c3Tx0fHCIiGEhDIya3TZ2NHTg4OEg4SDhYTx8fDwMjFCUwARECGBkqKyQUFiYiIhIjGCYqKiUlJiYTEyMTKSgpKCQUKCghIAdHTY2dHSgoKCgoSEhITw8PDwMDBBMQAxAEJxgqKiMSBxcjJCZGOyocKwgoGCgmRzdHTh4eHhICAgMAAAAABAUVCBMECBgSEAc4PDydDDgoGCgoODg4Pw8PDwQTFychExSGWzwcPCgXKBgldmhoXw8PDwICBiUwAQASBxgYKzY2RzZRAhMULB4dLiIDBCYhEAMgChsXKyUmNzc0IhY2Lh4eHhMTBRYBEgITCRsrHBUWBhYCEgMTGhsbGxMDFQUBEgIUGyg8GxUUFhUUJBQUGyosGiMEFgYRIAQlGzwcHRYXBxcEJSUlLCwtLSMDBgUSExQUGxkcGhMDCAgBAAcoLGxsDCgIGAgIKCg4Lw8PDwMFBgcBEAIBCgsaDBYECBUDExUlHBstHBcICAgAAxUWHB0uHhUHBQgBEAIQCBkXCxgGCBgEFRcnLEycDAgIGAgHKCgoLw8PDwgICAgBFANVCpyKLAgICAgDRBNlXU8tTxQSFRQgAAYlLAwcKyYlJiY2FiYmLx4fLiISEyMiAhMEGxspKiMTIyQiExQUGywrLCITFCQjAwUVHS0dLSU1JSUlFRUFHS4uLSMCExISAAIBChkZFxMUFicgAxcXHBw8HBcnJycnFycXLh4OHxMEBRUkFBUVGxwZDCMSBBMTAAQTHCwsGxIBEhISAAMRChsaFxITBRUSERQTLBscGiYWJyckAyUULi0eHRIRBzZAAic3TBwsHDcmWDhXN0g4Xw8PDxEQESEgAAAQFxUlJCETIyREFScnOyw7PTMjJENCEiIiKyorODRDNEQzIyMjLCssOiMkNUVAAiQ0PT49PTZGRlZVJTU1Pj4+LjQ0REVBEBERKj06PERFVUVSIiMjLD08PUNhY4KFNTU1PFtbeXOCg5OFNTVFO2trenFRQoNQEUVFa1hZiGKDc4N1VWVVamlqeWIyNnZkIldXjJysXGZ3Z4d3R3hYfx8fLyIxIzEyIkMzS1tZaVNSQ0NDQ0NTW2tra2EQEREgASESSDdYR0EiI1RDIBZVW0wqalRlVYZmVmdmfk5OXlIhFURDIiZFTDxrSlVFRlVXNldXXj8+TlESEiMgAAAQF0dGOUM0MzQxMTFBOEhISUIDJUUyEAZVXFtrSjZGRldWVldnbj4uPiMiFzczEyhXXXw9HCgnODg4SEhYXw8PHwIiFzZQAAABCCk5KzcnSEhREiZGXy4fHxESJWZwAAKhSnx5bDZnaGhjg6hYbw8PDwIRFFQxIiNUWpkaRjVUN1c0VWZmbi0eLCERFzcwASIFTBwcHRc3ODg3N0hITw8PDwETEhQQEAERCRkYChMUGCgSEhYnLKysHCgoKCgXNzgoLw8PDwISEhIQAAEBBig1JDMTFxcQEyR1a2wrTBcnFxcUdWWFfk4uPyMDFRUDEhQjHC0sHBICExMQAAEBCRkoGBMDFSURAQYlHSwsGxISGCgkFBgnPHx8HCgoGCgoOCg4Pw8PDwIDFAUQAAEBBxYnFyMEFyciEQU2O1xbPDcnKCg2RjdXTx8fHxMCFkZiEhVFWyxrSzZWV2d2RkdHXy8fHyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHCAcTBBQFHg0ODhUGBwcAAwEEHQkODBQFBxcUAwcmHAwcDBgXGBgXJxcnLx8fDwUDFgUQAwYmHQ4eDhYWFxcWFhYWHh4eHhISExUQAAUVGx0aHRIDAwMDExMTGxwbGwMDBRUQAgUVHC0tLSMDExQQAgEDGhspGxIDBBQCEhMSHCwsKxMTJUZCIhMjLDotPTMzJkZTIAU0Pi4+PjRERUVTIhMjKy07PTRFRVVCIiMiLC07LTRTVWV1NSY2Pj4+PlZlZmZmNjY2Pk4+TkJCQ2NQECExOGtXZ1NDJHRQBDZ2bl5dbWNCNERFQzVEPU09TURURVVFRUZFTk49TUIyQ0NABDQ1TT08TERERERFRUZGTU09TUIyI0IgERISHT0sSyNDJEQ1RTZGTT09TTIRJDNFNDdGPj4tLTERJEREIAdCHi49PTVFRVVXNzdHTj4uPjEiIjIgAiESKCooOTIyIjIhERERKDooKjIhM0NiEhMjK0xbW2NTU2NUIyQkLFxbXGIiMjMzEBQhCjc3SUNCQ0IzMzQzOkhKSEIjNFVAAAZFXj49TUMiJCMiEjMTKywsOzIiFCQgAyQ0LTwsLCETFCQTEAUlLS0tLCIhFCMkBBYmLTosKCISIzQwAhY2LSksOjISJERCAAY2OzwqSzVERlZHNjc3Tx8uPiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUUBwcAAwUFDh4OHgMDBAUBAhEDGwkIGgIUBhYUFAUmLh4eHhMCBBQQAAEBDCodGxUVFiYTFAYmLR0dHSIDFRYSBCUlLS0tLiYmFiYlJSYmLS0tLSMkIyQTIiMjKTspKyQkJSUjIyQkLCw8LCMiFTQzAAYlLUxNPEU1RUVFNTY2PU1NTUERIiEjEAMRFzk4NjIRMiIxESERGUhJRzETFDU0JCYmLU1NXUVFRVZWJicnLk5OXlQUFSUgAQU1PD08PTMTFSUQAAERDDssOyMTJSQiQjRETUxdTEMhNFJgEiU0PFtsa3AxMUFCEyIUNllmWVEzMkREFBUmK2tbbGMiIyMTMzREO0tMTDQ0NDU0REREXExMTEITJCQwAARETEw8PTMUNDQwEiEUKyxMPTVFRUVENCVFPU1NPTMyNDM0RTVFPDo8KzVFRkVFNUVFTEw9PDNDRERgAAU1Oys9TUVFVkZVNTVFPDw8PDNERFVQABESLD1NTURERUVERTVFTTxNPkMzNUVDMAVFTD0tPjVGRkZFRUVGTT09PTRENUUxJSQmTT0+PjQjJTU0JSU2PCstLSU1JTU2NjY2PS0tLSMiIyQgBSIWOis8LCQ0JTU0FBY2PTw9LSMjMyQgAyU2LDw8PCMhIzI0JSY2LUo8OTEhImKBEyY2Lk1Me3EiIoNSEBZlXk5MfWIxMjFCMjNDOldaWGEyM6NyIBZWXV1cfHIzRFRiIASBLU1NXVMyNEJCMzMzSjc7R0MyRUVAAzVVPD09PjZWVlZWRkZWTT09PjIzFUUgABBBPD08PTQUJjYzEyZGTS0uPiMTJBQiEAMgCCcXFyQjJjYwAiUVLBwtHTMSFSQiExQVGyssHCISExMQAAISHCosKSITEyQgAAUlLS0cLRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHGBgQBBEFHQkODQUHCBgDAwQVDQwOHQYECBgjAAYWKxssHBgYGCgWJycnLh4fHxQEFQUQAxIEKBoaGwMUFRUTAhMTChsbGiQUCCggAAcnLDw8LCgoOCg3JzgnPx8fHxMjJCQQAyAEKCYYKiQkJCUTIyMkKCkpKSMkJSUyEiISLBsrGyU1NjUyIyMjLCwsKyQTN0dQABYnPCs8PCdHV1dXNzc3Px8fLyIzNDQwBCUlJzo4OzM0NDUzJDQ1Kjs6OzQzJTQiEAMRGjo8OjVFRkZENDQ1PDs8PDQzJUVAAARFOzo8PDMiRTRDMzM0SjpMO0VFVlZTNDNEO0tMS0RCV3eAABc3PMzMPDd3eIiISEg4Ty8vLyNTVWViEBMgGolqaGVkZXRxISExOId5iHRUVnZyFCU2Ontra1eHd4eGNkc3Pk4+TkRFRmZSMzREW0pLSUVFR2dQABdnbJ2sPFhoaGhXV2hobx8fHxVFRkZAABERFzpJO0U1RUZREREiKUpJSlVFJ1dTREZWWzlbNjdWV1dWVldnXj1eLCU1R1dQARImTJysHDhYWFhXV0hYXx8fHxRFREVAEBERGTtIS1VFNlZEREVlbT4uPidHR1dVZWVmbj4+PjUkFkZDMAQxGiopKiQlJ0dAABZGTi4uLiU0NzY0JCY3PSwuKiY2NzZHNzc3Pi0uLSVFN0dQAydHPCwtLCdHR0dXRzhHPx4vHyRFRlZRABMhGx07PiU2VkdSAhMTLC0sLSRDNURDEyMkKjcsSTRENVVEJCUlLDs8SzMyRVVgAxUmPDxNPTZmZmZ1NTU2PT09TTJCc1OQAAERGTtKTGRkdHWCIiIiK0xLTFNTZXR0NEVGazg8WVNSRoaTIBZHWztrS1aGd4eHR1dXXy8vPzJDM2RCIBIhKTpIW0NkVHVhMTFBSVpZa1MzN2djNDhXbCkdLCdXV1hoSEhoby0vLiIkJkdCMAYwCxxqLCZHSFhGMxhYXx8fHxMjJCQREAIhCCk4OUMjFzczMyZWXIssLCc3ODhGVldXTx8fHxISBjYgAAERCCYpGyIUGDcyIAY3PW1tHSgoKDg3NzhITx8fHxQTGDcyEwZHPGltGRg3ODhHRzhYThwfHRQUCDgyEwZkK1wrHCgoODhGRjhIPw8PDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYECBYAAAAQDBkdCQQDGBgTExcXG7urCxgYGBgXJygYLw8PDwQTFCQQAQARGCcpKCQTCBgTAAgYLJyMHCgoKCgoODgoPw8PDwQEFgUUAwUVGBwbHBMSBCMQAAERGxcaFxQjBCMREQIRGhgqKBMCBSUjEAU1LS0tLSECIxMiEhISGSsqKxQkJSUjIxMjDBssLCMhFjQwAAFAHBprJzZFOEdDMSU0Lx8PHhIjNkZABCY2OotrOyZXSFhGNjc3Px8vHxM0MzQyEjISOCknKTRSV6fEIBdHXH18XUeHiKi4OEhITz8/PzJBQ1JgABEhKGlpenFCMlMzIiMjK1xKa1N0ZIR0JCQkK2xbbGEyE0MjMzVUW0dLSkISJXZiIAZWWkt7W1Z2Z5eGVmdXbj4+TjMjNVVQAiATSTxMTENCVnWjMzZmXHw8TEZmh3eWVldnby8vLzJSU2NyIBIwKkhoVlNiY2NjMjMyO0pLWVNUVYVgEURTXU08XURDNUUzQ0RVXDg8STQzJ1dEIBZWXJycPCdHR1dGVldXXy8vHxMTJCUgAAAAGBooGyIiFSQTJCUlOigsKhITKEhQABdITGs8LBhISEhISEhITw8PDwM0N0dQEAEQCSyYGzZHSFhSEgUjLR4tHhQjCGhhMyd4XY2dLThIWFhYODhYTw8PHwIjMzNCMAJBCUhHNjNDQ0NCQjNCOUlJSURUV2dhAzVmXFxsPDdXZ2dmZmdnby8fLyNDFEMiMyNESUc6RzRDRFRDM0NDSTg5SDMSFVVhAAVWWjqLO0ZWZ2dmVkdXXh4vHyIjM0NAABERFzlHOUNDQ0NBISEhKElISUIyJVQzMzdXW2YsJyZFR1ZXV1dYXRsuHCIiJkdBIAdHSyucHBdIOFhISEhIXh4fHxIjJDQwABABFzpJOkIxIzIyMzNDOkg6SUESFkZQAAZma0srKydHSEhmVldnbx8fHxEiJDVBIAIwGBs3OzRFRkZRARQyHC0rHSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgGCBgQAAcmLAwsHBgYKBgXJzcnLx8fHxcWFxYDAiMCKgwcGyQRJzSjISZVawuLOYZEp0XGRWdGby8+PmAyIYNTIyU1OX1YjFIxMzJAEBAQG0g6SEIyIkMiAxITKjg6SjITJmdUFBc3PG1sTDdnV2dYODgoPx8fLxMiJCMTIBMhGio6OSIjFBQgAyQkOysrHCQkJTU0JCU1LDw8LCITEyQjMyQzKjopKzQ0NTU0JDQkOys8KzMhMzIwEBERGzg7NUIyQ0JBIRIiK0lLSUEiElMwAiEjOzg6alNTVGRjIyQkPExLXEIzNGRCESMSPEwsW0IxNnXAAjRFbDtbapZ2p5fWRnhXjz9OXnAxMUEwEjASNEVEZVFRQVFQICAhJGNkZGEyRaaCIzY3W5ybi2amh8enN0g4T09Ob1NCVGR0IBY2OjtLXFJiU2NhEiEjKEhaalNjc3RyIyQ0Kmtaa1JDRHRiIiMjK0xLXER0ZXVkNDQ0PFxMXEQzRlZjMzZ1ejorPDdGZ1dmdnd3fi4vLyNDY1NyISIyKDk5O0RUZGVxIjIiOjs6OzJTU3RQABISKjs7TDRCVWRzNDRFTT1NTVIzM4VRM0VFXTk8akV0ZXRmVlZWXEo8SkMzJmZQEAdWbFtcOjZWR2dXV2dnbi4uLSMiGFdiIyhYXX2NHShIWFhoSEhYXw8fDwERJVRiIiXESrm5SUZVZ2dyciOTbU0tXSEiNIWgAAGxK4yKPEZneHh0k0hYXw8fDwIyM0NCQjNSSVlJWVNDU1NiUlJSWlpaamIyM0NAABEiGEZJV0MzRnZgAAZWfDxcTDZmV3dnVmdXby8fLyNCI1IxMjEySTg5RjIiJ2dhA0dXXFxsHDdHSFhYSEhIXx8PDwIiNFRQABBgKVw4XDIhJEMzMjVTXUw7SUEREzIgAAZVXDg7STAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQCBAIUAAURDg0dGhIDAxUUFAUVHh4cHRMSJBIgAAEBHRkcKCIjNERSEyMkPj0tPTNDRVVQARRELCwsPDZWVmZVNSY2Li4uPiMyM0MyIBNAFylnNjIzJFVDJBUmK4x7S0VVV2dmNic3Px8fLyMiFCMhAAIQG0k5NzQkJTQhEREhKjk6OTQkNzcwAyU2OxscLCc3N0hGNjc3Px8fHwI0IzQyEiISNRcmKCM0MzQyMiIjNjcnJyQ0N1dSEBY3TEw9LCdISFhXNzhIPy8fHxMyFTMyIBJQFyhINiIRFUQxEiITGzs8KyVFRkZDJCQkLCwsLCIhJDNSEAU0Sik6KkQ0VUVlNUY2XS0+LUExQUFQAiIjJkg3SFJSUlJjIzQkOFlISFEyMkIyEhMSGEk4WTITR3dhAihITHx8PDdoaHh4SEhITx8fHxMzU0RUIBQxGTo4OkNTU1RVRUVFSTpIOTNDNFRSMzIzSkpKSlNiNZXUREVFXHxbbHaWtrbWRlZGXk5OXlFBUpLCIjNDSmxqmqOzw8PSQ1JDWouLm5FiYqOQEBFxSntqm4MzN2hkZFd3jIyMLDhYSHhnV2h4jx8PHwMjJERQAAAgF0l2JjQ0N1dQAANUa6yrTDdXWFhkZGZ2fx8fHyRDNWRjYmSDnV1rWUVlVmZkg4SUnV5NXUMiFlVgA0Zlfj4+PkZWVmZmVlZmbj4uPjIiJVNCIiQzPD1LTFRUZWVkJDU1TU5NTkIxM1JjMyZFPVlcaHFBQ6PDIBZWXl5cnJO0xMTWVldXXm5tfXFSY5SgABEhK05afWOktLSzQ0VVXW1tfXNTRXViY2Z2jjo9TDJBRWRUUBeHbHt8NzZkVmZXV2dnby4/LSEyRmZgASVmXV1dLSdXV2doV1hYXx8fHxJDQ0RTMjQzTEw7TERUVFRTMzQzPD1MPTJCNFNUIBZFTk1dSjRUVWVmRTZGTj4+TjJCVGRwAzZGTk5NTVJRY5LENEdWXm19fKFSUnNjMCVBPH1onHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUVFhUUFBUVKBwaDRUTFiQDAAQjDSwtHRISJBQiAiMTLSwtHBIyJEMwEAAQGygrKCIyR1aDIzcnSxtsLCdXaGhnNzg4Px8PHwJDQlNTEhQjJ0lHWUIxJEMyEAIgGzkrODRDNERBERIhKzo7OTEhFTMgAAEQGzZ7JjU0J0UxERIiLhsuGyEiJzcyIhY2PLzMLDhIOEhGRzc3Px8PHxIhIyIhEAIQCDc4NjMjIzMiIiIiKUg5STIyN1dQABc3PFxdLShYWFhXNzg4Px8fHxIyM0MyERMiFygnKCIiR2diEidHPIyMLDhYWGhoODg4Px8fHxIyNFVQAAU1JrpGOzRVVWZmNSc3Om1KXUIiI0MzEiQTKUk4STJDQ0NEIyMTKTo5OTJCJVVQEBhITFwsTDZmVndoODg4Ty8vLyMjMzNDESQjKjo5OjNDRFRTIzQkOzs7OzRUVFRVNDU1Ozs7OzNSNGNkNDQ0S0p7SVRjdHR0NUVFS0pLSkIzVpaQEAZWTZ2tPVZ2d5eWRkdHXy8vPzNTY3RwASESOUtaW1R0dISCMzNDS1xbXFNyVaSkVFZmfk5dbWWlpaW2Zmd3fk5OXlJSc3OgA0EUWk1LfHSEhJWTQ1RUbF1cbVJzg6SgACIhLV1MfWNjVHRjU2RkfFhMWkR0ZHR1ZWV1fUtdXEIyNnRUQBZ2fj0+SjZmVmZmZld3bz4+PjJDZnZwA0d3by8+PjNDRnZkQ1ZmbIucOkZ2d3d3V1dnbx8vLiIyNnaAEBKyS4x6TDZ2h4eDhGhoXy8vLzJDVWWTIiRjOZyZS1V1loaSYiV0Xj8tTjNzdIOEU2V0fU5MXVSEhISFZWZ2jl5OXkJERHRVQBZ0Pj49TkRlZWVnVldXbj4+TjRDNVVlNTdGXj4+PjNUZWVwMzFVPT5OTkVlZmZmNjdHTz4+PjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQjFTQyEAQgCkpKSDMjNkZhFCdHPIyMLCc3SEhYSDhITw8fDwIzM0NENDQ0ODtISlNCI0NAAAQzTExLS1NDU1NURERETExcTFExMjJDMBQxLFtaWmEyMkIyIhMiK1paaVNjU2NTMjMzO2tbamIiJ3dQESETPGtsKzdXWGhkNUhITw8PDwISJUZQEAEhKpm5STZWV2hiQjVGPj4uTjIiJ1dkMyhHbb28PTdnWGhoR1hIXx8fHxIhIjEwEiAiKXZpV2EhImNQEyFkLFlaalNjVHRiQkJCS1pbWlIjN3dkNDg4Pb28LUdoWGh4OEhIPw8PDwMyIzMiEAIgGmhbV1MUJUVDIyY2PUw9TTM0NEVTIzQkSCs5KzNDRnakREZWTJysPFZ2h4eWVkdXXy8vLyJDU2RzQBNxKnhYaGJjc3RxMTExSXl4eXNkZqaAECZ1nj8+TkZ2d4eGZmd3jz8/PzNiRYR0VFVlbktNWlMzRpaBEUdXfTo+SkZ1doaHV1dnbTs9PDNEV4d0MBdnba2tPUd3d4d3Z1hobx8fHxRjhXOkY3V0jV5MbHWFlYWVdXWFjl5OXkKDdKSQACVVfk5NbVSUlaWmZnZmfk5OXlOCdKOGNVdWbk5NXWJzc5SlQ2dmfj89fWSFhZWGZmdnbl5OXkRkVXZmNVdGbz8tTjV1dnZ3V1dnbz8/PjRENnZARENmXy8uTiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANTRWVgABVFTT09TTVlZWVlRjZWTj4+PjNDRGRQABERKkgoSENTVWRjM0VVXTxNTUNSRHOAEAVle1tcW3RzlISVZWV1fFxsbGFRYmJzMURCV2p5d5KCk5KUQkRDSnp6eoFiY9O0NEVVTIx7u6PDtOTWVVVWXI2MnJJSQ2JQAmEja2haeWJidqbVMCdXfIycXFaWp6fHV2hofy8/P0KDg6OkM0RESGt5ioOkpLS1NUVFSYuJi4NjRZZgEjAUTFlcbFIiNnVgEBEgLKisR0dlV3dhQTRETy4vLSNEV2d2NVhIW7yrLEdnaGhoSEhIXx8fHxNjZIRzMzQzTUxLaWR0dXWDQ0RETF1cbVNjdZWQABZVfj8+XkRjZGSFRFZFXj5NS2V1dXWGVlZWbk5OTlN0dbbAIBdXXk9ObmV0VYZ2VVdWbk8+XjVVZnZhZFV2Xj8uTjZ2ZnZ3V1dXXz8/PyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN0ZJSEJEdGSFxbXGNjVHOABEImbV1NXHV1dYV2RldXXV5dXVJTdHSWRVdGXk5NXlKRY6JxEBIhPWtMeIOihLOSMjNDTWxtbGFjU6SGJig4Pm5cnXRDRVVVMzY0Tj49TkRUZWVwFDZGTj8uPjVmZmZ2RkdGTj8uPz";function Pp(n){let e=new Uint8Array(n.count*12),t=atob(Up);for(let s=0;s<t.length;s++)e[s]=t.charCodeAt(s);let i=new Kr(e,12);for(let[s,r]of["street","side","roof"].entries())n.geometry.setAttribute(r+"Light",new xn(i,4,s*4));return n}function gE(){let n=Vn(93031),e=new Uint8Array(256*256*4);for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r=n()<.32,o=4+Math.floor(11*n()),l=.93+.07*n();for(let a=0;a<16;a++)for(let c=0;c<16;c++){let f=4*(256*(i*16+a)+s*16+c),h=c>2&&c<13&&a>2&&a<14,d=h&&c!==3&&c!==12&&a<13&&a!==8;e[f]=(h?d?a>o?119:54:86:a===2&&c>1&&c<14?255:c===0?170:211)*l,e[f+1]=d?255:0,e[f+2]=r&&d?255:0,e[f+3]=(i*13+Math.floor(s/4)*7)%17*15}}let t=new jt(e,256,256);return t.name="Sash windows \xB7 linear data",t.generateMipmaps=!0,t.wrapS=t.wrapT=Ei,t.minFilter=pi,t.magFilter=We,t.needsUpdate=!0,t}var Fp=`
  uniform float seconds;
  uniform float river;
  uniform float dusk;
  uniform float sunlight;
  varying vec3 vWorld;
  varying vec3 vColor;
  varying vec3 vNormalCity;
  varying vec3 vLocal;
  varying vec3 vGrid;
  varying vec3 vSize;
  varying float vSeed;
  #ifdef MASONRY
    varying vec2 vDaylight;
  #endif
`,dl=Fp+`
  #ifdef MASONRY
    attribute vec4 streetLight, sideLight, roofLight;
    vec2 dose(vec4 levels,vec2 uv) {
      float level = mix(mix(levels.x,levels.y,uv.x),mix(levels.z,levels.w,uv.x),uv.y);
      float sun = mod(level,16.)/40.;
      return vec2(floor(level/16.)/15.,sun*sun);
    }
  #endif
  void main() {
    vec3 p = position;
    #ifdef MASONRY
      vSize = vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
      vLocal = position * vSize;
      p = (instanceMatrix * vec4(p, 1.)).xyz;
      vColor = instanceColor;
      if (normal.y>.5) vDaylight = dose(roofLight,position.xz+.5);
      else if (abs(normal.x)>.5) vDaylight = dose(sideLight,vec2(position.z+.5,position.y));
      else vDaylight = dose(streetLight,vec2(position.x+.5,position.y));
      vSeed = fract(dot(instanceMatrix[3].xz, vec2(.3571,.7634)));
    #else
      vColor = color;
      #ifdef USE_INSTANCING
        p = (instanceMatrix * vec4(p,1.)).xyz;
        vColor *= instanceColor;
      #endif
      vLocal = position;
      vSize = vec3(0.);
      vSeed = 0.;
    #endif
    vGrid = p;
    vWorld = (modelMatrix * vec4(p,1.)).xyz;
    vNormalCity = mat3(modelMatrix) * normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }`,pl=Fp+`
  uniform sampler2D sashes;
  uniform sampler2D shade;
  float fleck(vec2 p) {
    vec3 a = fract(p.xyx * vec3(.1031,.103,.0973));
    a += dot(a, a.yzx + 31.32);
    return fract((a.x+a.y)*a.z);
  }
  void main() {
    vec3 viewRay = vWorld - cameraPosition;
    float distanceM = length(viewRay);
    vec3 ray = viewRay / distanceM;
    float height = vWorld.y + 380.;
    // Carry the hull's shadow across the river, then down Fifth. Use world
    // metres and this draw's light value so scrubbing a replay stays exact.
    float along = clamp((vWorld.z+vWorld.x*-.38+1840.+.58*height)/1690.,0.,1.);
    float shadeEdge = (1.-sunlight)*1.56-.28;
    float eclipse = smoothstep(along-.27,along+.27,shadeEdge);
    float corridor = 1.-smoothstep(90.,810.,abs(vGrid.x-238.));
    eclipse *= (.64+.36*corridor)*(1.-.35*dusk);
    float direct = 1.-eclipse;
    vec3 n = normalize(vNormalCity);
    float roof = max(0., n.y);
    vec3 key = vec3(${af.join(",")});
    float face = dot(n,key);
    float sun = pow(max(0.,dot(ray,key)), 7.);
    float light = (.75 + .25 * sin(dot(vWorld.xz, vec2(.019,.009)) + seconds*.19))
      * smoothstep(0.,115.,height+10.);
    float skyline = smoothstep(1250., 3900., distanceM);
    vec2 shadeUV = (vec2(vGrid.x+${ll.toFixed(7)}*vGrid.z,vGrid.z)+vec2(1024.,1792.))/2048.;
    #ifdef MASONRY
      // Clear the filter footprint of the wall's own roof. A sample right
      // on its edge casts a sawtooth pattern down its sunward face.
      if (n.x>.8) shadeUV.x += 4.8/2048.;
    #endif
    float projected = texture2D(shade,shadeUV).r*255.;
    float occluded = smoothstep(1.,9.,projected-height) * (1.-smoothstep(1350.,1800.,distanceM));
    light *= (1.-.85*occluded)*(.18+.82*direct);
    vec3 amber = mix(vec3(1.6,.85,.38),vec3(.94,.64,.48), river);
    vec3 cool = mix(vec3(.16,.265,.44),vec3(.105,.23,.40),river);
    vec3 glow = mix(vec3(.97,.445,.22),vec3(.61,.68,.76),river);
    vec3 haze = mix(vec3(.16,.29,.47),vec3(.13,.30,.46),river);
    vec3 stone = vColor;
    float lights = 0.;
    vec3 returnLight = vec3(0.);
    #ifdef MASONRY
      if (roof < .5) {
        float width = abs(dot(vSize.xz, vec2(step(.5,abs(n.z)),step(.5,abs(n.x)))));
        float u = abs(n.z) > .5 ? vLocal.x : vLocal.z;
        float columns = max(1.,round(width / (2.6+1.2*vSeed)));
        float floors = max(1.,round(vSize.y / 3.5));
        vec2 coord = vec2((u/width+.5)*columns, vLocal.y/vSize.y*floors);
        vec4 sash = texture2D(sashes, (coord+floor(vSeed*97.))/16.);
        vec2 aa = fwidth(coord);
        float trim = min(width*.5-abs(u),vSize.y-vLocal.y);
        float band = 1.-smoothstep(.45,1.65+aa.y,trim);
        float reveal = 1.-.48*(1.-smoothstep(.2,2.2,vSize.y-vLocal.y));
        stone *= mix(sash.r,1.,band) * reveal;
        stone += vec3(.16,.25,.33)*sash.g*max(.2,roof+.6)*(1.-band);
        float bank = smoothstep(0.,.14,seconds*.082+.24-sash.a*.46-vSeed*.65);
        lights = sash.b * (.014 + dusk*(.022+bank*(.13+.35*vSeed))) * (1.-band)
          * (1.-smoothstep(1250.,2350.,distanceM));
        stone *= .72 + .28*smoothstep(0.,.25, vLocal.y/vSize.y);
        // Wide limestone piers and soot below the cornice. Let details
        // disappear continuously once the window covers less than a pixel.
        float resolved = 1.-smoothstep(.32,1.28,max(aa.x,aa.y));
        float bay = 2.+floor(3.*vSeed);
        float post = abs(fract(coord.x/bay+.5)-.5)*bay;
        float pier = 1.-smoothstep(.026,.17+aa.x*.4,post);
        float drip = texture2D(sashes, vec2(coord.x*.056+vSeed,.4*vSeed)).r;
        float runoff = (1.-drip)*(1.-smoothstep(1.,12.,vSize.y-vLocal.y));
        stone *= 1.+(.22*pier-.28*runoff)*resolved;
        // At this height the panes look down onto lit roofs and the avenue.
        // A rough grazing reflection breaks up the edge of glass banks.
        float rake = 1.-max(dot(n,-ray),0.);
        float pane = sash.g*(1.-band)*resolved;
        float glint = smoothstep(.1,.72,rake)*(.18+.82*sash.r);
        returnLight += pane*glint*(.22+.78*direct)*(.07*cool+.095*amber)
          *(.35+.65*smoothstep(20.,145.,height))*(1.-.76*dusk);
      } else {
        float curb = min(vSize.x*.5-abs(vLocal.x),vSize.z*.5-abs(vLocal.z));
        float coping = 1.-smoothstep(.15,1.2+fwidth(curb),curb);
        // Vary roof profiles independently from the masonry tint. Some are
        // bare tar, some have pairs of glazed monitors, others a vent hood.
        vec2 plan = vLocal.xz/vSize.xz;
        if (vSeed < .42) plan = plan.yx;
        vec2 hood = plan - .38*(fract(vSeed*vec2(13.,23.))-.5);
        float twin = step(.76,vSeed);
        float edge = max(abs(abs(hood.x)-twin*.124)-(.093-.041*twin),
                         abs(hood.y)-(.074+.163*fract(vSeed*5.)));
        float aa = max(.014,1.1*fwidth(edge));
        float monitor = 1.-smoothstep(-aa,aa,edge);
        float grit = texture2D(sashes,plan*.83+vSeed).r;
        stone = mix(stone,vec3(.31),.56)*(.89+.14*grit);
        float tar = .29+.104*fract(vSeed*3.7);
        stone *= mix(tar,.58,coping);
        stone += monitor*mix(vec3(-.032),vec3(.049,.062,.079),step(.51,vSeed))
          * step(.19,vSeed)*(1.-coping);
        // Rolled roofing, a runoff mark at the monitor and the cooler
        // reflection in the inclined glass. Keep every shadow on its roof.
        float pitch = (vSeed<.42?vLocal.z:vLocal.x)*.41;
        float width = fwidth(pitch);
        float joint = abs(fract(pitch)-.5);
        float seam = (1.-smoothstep(.024,.075+.6*width,joint))*.09/(.09+width);
        seam *= 1.-smoothstep(.13,.45,width);
        float drain = smoothstep(.37,.5,abs(plan.y))*(1.-smoothstep(.0,.055,abs(hood.x)));
        stone *= 1.-.23*seam-.17*drain;
        float spec = max(0.,normalize(key-ray).y);
        float glaze = smoothstep(.83,.995,spec)*(.38+.62*vSeed);
        float skylight = monitor*step(.51,vSeed)*(1.-coping);
        returnLight += skylight*(cool*.12 + glow*glaze*.59*direct)
          * (1.-.76*dusk)*(1.-.82*occluded);
      }
    #endif
    float street = smoothstep(0.,145.,height);
    vec3 color = stone * (cool * (.48+.5*street+.31*roof)
      + amber * (max(0.,face) * 1.52 + .82*roof) * light * (1.-.72*dusk));
    #ifdef MASONRY
      // Sky visibility stays in the shadows. Only the reflected sun follows
      // the moving eclipse. Fade back to the distant haze beyond the bake.
      float proximity = 1.-smoothstep(1030.,1450.,distanceM);
      float openSky = mix(.47+1.12*vDaylight.x,.48+.62*vDaylight.x,roof);
      vec3 ambient = cool*(.48+.5*street+.31*roof);
      vec3 bounce = amber * vDaylight.y * 2.9 * direct * (1.-.78*dusk);
      color += proximity*(stone*(ambient*(openSky-1.)+bounce)+returnLight);
    #endif
    color *= (1.-.38*dusk)*(1.-occluded*.19);
    if (height > .1 && height < .6 && roof>.95) {
      vec2 streetPos = vGrid.xz;
      float crossStreet = abs(mod(streetPos.y+48.,96.)-48.);
      float curb = abs(streetPos.x-150.);
      float streetLight = .75+.25*smoothstep(2.,14.,crossStreet);
      streetLight += .13*sin(streetPos.x*1.22)*smoothstep(6.,16.,crossStreet);
      streetLight *= (1.-smoothstep(12.,32.,curb)) * (.17+.83*direct);
      streetLight *= .48+.52*smoothstep(4.,12.,abs(streetPos.y+748.));
      color += mix(vec3(.24,.118,.036),vec3(.14,.053,.022),dusk)*(1.-.61*occluded)*streetLight;
      color += vec3(.22,.11,.028)*(1.-smoothstep(.55,1.6,curb))*smoothstep(25.,39.,crossStreet);
    }
    color += lights * vec3(1.4,.74,.26);
    #ifdef VEHICLES
      float buff = smoothstep(.22,.89,stone.r);
      color = mix(stone*vec3(.31,.39,.53),stone*vec3(1.31,1.22,1.15),buff);
      if (height < -.2) {
        color = vec3(.82,.90,.94)*(.81+.12*sin(.42*vLocal.x+seconds*4.));
      }
    #endif
    #ifdef WATER
      vec2 p = vWorld.xz;
      vec2 dir = normalize(key.xz);
      float facing = dot(normalize(viewRay.xz),dir);
      float reflection = exp(-abs(facing-.9998)*184.);
      float secondsSlow = seconds*.32;
      vec2 ripple = vec2(dot(p,vec2(-dir.y,dir.x))*.066,dot(dir,p)*.123);
      ripple.x += sin(ripple.y*1.7 + secondsSlow)*.19;
      float a = fleck(floor(ripple));
      float b = fleck(floor(ripple*vec2(1.7,2.)));
      float streak = smoothstep(.71,.94,.78*a+.22*b + .09*sin(ripple.y+seconds*2.2));
      color = mix(vec3(.062,.114,.163),vec3(.052,.17,.28),river);
      color += glow * (.06+.08*a + reflection*(.34+streak*1.7)+streak*.11)*direct;
      color += vec3(.09,.12,.17)*streak*eclipse;
      // Intersect the mirrored view ray with the actual bridge plane.
      // The piers reach 97 m and the roadway is 43 m above this surface.
      vec2 r = mat2(${Math.cos(Vi)},-${Math.sin(Vi)},${Math.sin(Vi)},${Math.cos(Vi)})*viewRay.xz/max(-viewRay.y,1.);
      float span = vGrid.z+1309.+vGrid.x*.477;
      float h = -span/min(-.1,r.y+.477*r.x)+(a-.5)*19.;
      float x = vGrid.x+r.x*h+(b-.5)*17.;
      float pier = min(abs(x-465.),abs(x-896.));
      float column = (1.-smoothstep(8.,23.,pier))*(1.-smoothstep(88.,102.,h))*step(0.,h);
      float road = (1.-smoothstep(2.,10.,abs(h-43.)))*step(251.,x)*step(x,1110.);
      float fresnel = .14+.81*pow(1.-abs(ray.y),5.);
      color *= 1.-.2*(1.-smoothstep(6.,20.,abs(span-38.)))-fresnel*max(road,column);
      color *= 1.-.43*dusk;
    #endif
    color *= mix(vec3(1.),vec3(.51,.62,.79),eclipse);
    float fog = 1.-exp(-pow(.00047*distanceM,2.));
    float horizon = smoothstep(-.36, -.046, ray.y);
    vec3 sky = mix(haze,glow*(.65+.42*sun),horizon*(.28+.42*skyline));
    sky = mix(sky, mix(vec3(.14,.16,.32),vec3(.75,.35,.28),horizon*skyline),dusk);
    sky = mix(sky,mix(vec3(.115,.207,.36),sky,.67*horizon),eclipse*.75);
    color = mix(color, sky, min(.985,fog*(.64+.34*skyline)));
    float lost = smoothstep(1800.,3300.,distanceM)*smoothstep(-.19,-.07,ray.y);
    color = mix(color, mix(glow,vec3(1.,.46,.27),dusk), lost*.06);
    float air = smoothstep(-.151,-.051,ray.y)*smoothstep(1530.,3200.,distanceM);
    vec3 mist = mix(vec3(.92,.452,.174),vec3(.65,.64,.63),river);
    color = mix(color,mix(mist,vec3(.73,.245,.143),dusk),air*.81);
    // Warm dust caught just below the disappearing glow of the sun.
    float dust = pow(sun,3.) * smoothstep(-.62,-.18,ray.y) * (1.-smoothstep(-.21,-.065,ray.y));
    color += (direct*direct)*dust*vec3(.24,.103,.039)*(1.-.45*river-.66*dusk);
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Jp(n){let e={sashes:{value:gE()},shade:{value:n},seconds:{value:0},dusk:{value:0},river:{value:0},gust:{value:0},sunlight:{value:1}},t=new je({name:"Setback fa\xE7ades",defines:{MASONRY:1},uniforms:e,vertexShader:dl,fragmentShader:pl}),i=new je({name:"Rooftops",uniforms:e,vertexShader:dl,fragmentShader:pl,vertexColors:!0}),s=new je({name:"Sun path",defines:{WATER:1},uniforms:e,vertexShader:dl,fragmentShader:pl,vertexColors:!0}),r=new je({name:"Traffic",defines:{VEHICLES:1},uniforms:e,vertexShader:dl,fragmentShader:pl,vertexColors:!0});return{masonry:t,details:i,water:s,vehicles:r,uniforms:e}}function cf(n=!1){let e=new ci;e.name="Manhattan \xB7 1931",e.position.y=-380,e.rotation.y=-Vi;let t=new cl,i=new ri;Rp(t,i);let{masonry:s,details:r,water:o,vehicles:l,uniforms:a}=Jp(t.shadowMap()),c=Ip(e,i,r),f=Bp(e,i,l);f(0);let h=new ri;h.face(10149375,[-4200,-1,Bt(-4200)],[4900,-1,Bt(4900)],[4900,-1,Bt(4900)-fn],[-4200,-1,Bt(-4200)-fn]),e.add(Pp(t.mesh(s)),i.mesh("Roofs & piers",r),h.mesh("East River",o));let d=Np(e,c,r);return n&&(e.userData.lowCost=!0,d.update()),{root:e,ready:d.ready,update(p,g){a.sunlight.value=e.userData.sunlight??1,a.gust.value=p.cueWind,a.seconds.value=g?0:p.tick/120;let m=d.update();m||f(a.seconds.value),c.update(a.seconds.value,p.cueWind,+(!g&&p.lockTick!=null),m),a.river.value=+(p.dispatch===2),a.dusk.value=+(p.dispatch===3)},dispose(){d.dispose(),e.traverse(p=>{p instanceof Fe&&p.geometry.dispose(),p instanceof qt&&p.dispose()}),s.dispose(),r.dispose(),o.dispose(),c.dispose(),l.dispose(),a.sashes.value.dispose(),a.shade.value.dispose(),e.removeFromParent()}}}function ff(n,e){if(e===Jc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ks||e===Yr){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ks)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function wp(n){let e=new Map,t=new Map,i=n.clone();return Gp(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Gp(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Gp(n.children[i],e.children[i],t)}var ul=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new Al(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Al(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ln.extractUrlBase(e);o=ln.resolveURL(c,this.path)}else o=ln.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new ws(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(f){t(f),r.manager.itemEnd(e)},l)}catch(f){l(f)}},i,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===qp){try{o[qe.KHR_BINARY_GLTF]=new Cf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let h=this.pluginCallbacks[f](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let h=r.extensionsUsed[f],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new Af;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new Vf(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new Nf;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new Uf;break;default:d.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function mE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function xt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uf=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,f=new Oe(16777215);a.color!==void 0&&f.setRGB(a.color[0],a.color[1],a.color[2],Ht);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new vn(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wr(f),c.distance=h;break;case"spot":c=new Jr(f),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),ki(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return i._getNodeRef(t.cache,l,a)})}},Af=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,i){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(r,r)}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ht)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Tt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],Ht),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],Ht),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Tt)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ti:null}extendMaterialParams(e,t){let i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Of=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=i.textureLoader;if(l.uri){let c=i.options.manager.getHandler(l.uri);c!==null&&(a=c)}return i.loadTextureImage(e,o.source,a)}},bf=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=i.textureLoader;if(l.uri){let c=i.options.manager.getHandler(l.uri);c!==null&&(a=c)}return i.loadTextureImage(e,o.source,a)}},Al=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,c=s.byteLength||0,f=s.count,h=s.byteStride,d=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,h,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(f*h);return o.decodeGltfBuffer(new Uint8Array(p),f,h,d,s.mode,s.filter),p})})}else return null}},Bf=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(f=>(a[c]=f,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let f=c.pop(),h=f.isGroup?f.children:[f],d=c[0].count,p=[];for(let g of h){let m=new Ne,u=new J,A=new fi,T=new J(1,1,1),I=new qt(g.geometry,g.material,d);for(let x=0;x<d;x++)a.TRANSLATION&&u.fromBufferAttribute(a.TRANSLATION,x),a.ROTATION&&A.fromBufferAttribute(a.ROTATION,x),a.SCALE&&T.fromBufferAttribute(a.SCALE,x),I.setMatrixAt(x,m.compose(u,A,T));let y=null;for(let x in a)if(x==="_COLOR_0"){let S=a[x];I.instanceColor=new nn(S.array,S.itemSize,S.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(y===null){let v=I.geometry;y=new _t,y.name=v.name;for(let E in v.attributes)y.setAttribute(E,v.attributes[E]);for(let E in v.morphAttributes)y.morphAttributes[E]=v.morphAttributes[E];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let E of v.groups)y.addGroup(E.start,E.count,E.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),I.geometry=y}let S=a[x];y.setAttribute(x,new nn(S.array,S.itemSize,S.normalized))}dt.prototype.copy.call(I,g),this.parser.assignFinalMaterial(I),p.push(I)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}},qp="glTF",io=12,Kp={JSON:1313821514,BIN:5130562},Cf=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,io),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-io,r=new DataView(e,io),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Kp.JSON){let c=new Uint8Array(e,io+o,l);this.content=i.decode(c)}else if(a===Kp.BIN){let c=io+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let f in o){let h=Ff[f]||f.toLowerCase();l[h]=o[f]}for(let f in e.attributes){let h=Ff[f]||f.toLowerCase();if(o[f]!==void 0){let d=i.accessors[e.attributes[f]],p=er[d.componentType];c[h]=p.name,a[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(h,d){s.decodeDracoFile(f,function(p){for(let g in p.attributes){let m=p.attributes[g],u=a[g];u!==void 0&&(m.normalized=u)}h(p)},l,c,Ht,d)})})}},Nf=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Uf=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},gl=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,f=s-t,h=(i-t)/f,d=h*h,p=d*h,g=e*c,m=g-c,u=-2*p+3*d,A=p-d,T=1-u,I=A-d+h;for(let y=0;y!==l;y++){let x=o[m+y+l],S=o[m+y+a]*f,v=o[g+y+l],E=o[g+y]*f;r[y]=T*x+I*S+u*v+A*E}return r}},EE=new fi,Pf=class extends gl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return EE.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zp={9728:mt,9729:We,9984:Aa,9985:Hs,9986:es,9987:pi},Lp={33071:mi,33648:Is,10497:Ei},hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ff={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Un={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_E={CUBICSPLINE:void 0,LINEAR:qn,STEP:Hn},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),n.DefaultMaterial}function os(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ki(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ME(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,f=e.length;c<f;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],l=[],a=[];for(let c=0,f=e.length;c<f;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;l.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let f=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=f),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function TE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xE(n){let e,t=n.extensions&&n.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=n.indices+":"+pf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+pf(n.targets[i]);return e}function pf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Jf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var RE=new Ne,wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=i&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Yn(this.options.manager):this.textureLoader=new Gr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ws(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return os(r,l,s),ki(l,s),Promise.all(i._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,f]of o.children.entries())r(f,l.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ln.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=hf[s.type],l=er[s.componentType],a=s.normalized===!0,c=new l(s.count*o);return Promise.resolve(new At(c,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=hf[s.type],c=er[s.componentType],f=c.BYTES_PER_ELEMENT,h=f*a,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,m,u;if(p&&p!==h){let A=Math.floor(d/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+A+":"+s.count,I=t.cache.get(T);I||(m=new c(l,A*p,s.count*p/f),I=new kn(m,p/f),t.cache.add(T,I)),u=new xn(I,a,d%p/f,g)}else l===null?m=new c(s.count*a):m=new c(l,d,s.count*a),u=new At(m,a,g);if(s.sparse!==void 0){let A=hf.SCALAR,T=er[s.sparse.indices.componentType],I=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,x=new T(o[1],I,s.sparse.count*A),S=new c(o[2],y,s.sparse.count*a);l!==null&&(u=new At(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let v=0,E=x.length;v<E;v++){let R=x[v];if(u.setX(R,S[v*a]),a>=2&&u.setY(R,S[v*a+1]),a>=3&&u.setZ(R,S[v*a+2]),a>=4&&u.setW(R,S[v*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=g}return u})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=i.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,i).then(function(f){f.flipY=!1,f.name=o.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);let d=(r.samplers||{})[o.sampler]||{};return f.magFilter=zp[d.magFilter]||We,f.minFilter=zp[d.minFilter]||pi,f.wrapS=Lp[d.wrapS]||Ei,f.wrapT=Lp[d.wrapT]||Ei,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==mt&&f.minFilter!==We,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1;if(o.bufferView!==void 0)a=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return a=l.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(a).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(m){let u=new Nt(m);u.needsUpdate=!0,d(u)}),t.load(ln.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&l.revokeObjectURL(a),ki(h,o),h.userData.mimeType=o.mimeType||SE(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let l=i.extensions!==void 0?i.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+i.uuid,a=this.cache.get(l);a||(a=new Fs,Wt.prototype.copy.call(a,i),a.color.copy(i.color),a.map=i.map,a.sizeAttenuation=!1,this.cache.add(l,a)),i=a}else if(e.isLine){let l="LineBasicMaterial:"+i.uuid,a=this.cache.get(l);a||(a=new Ps,Wt.prototype.copy.call(a,i),a.color.copy(i.color),a.map=i.map,this.cache.add(l,a)),i=a}if(s||r||o){let l="ClonedMaterial:"+i.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=i.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(i))),i=a}e.material=i}getMaterialType(){return ei}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,l={},a=r.extensions||{},c=[];if(a[qe.KHR_MATERIALS_UNLIT]){let h=s[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Oe(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Ht),l.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Tt)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=kt);let f=r.alphaMode||df.OPAQUE;if(f===df.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===df.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==di&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==di&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==di){let h=r.emissiveFactor;l.emissive=new Oe().setRGB(h[0],h[1],h[2],Ht)}return r.emissiveTexture!==void 0&&o!==di&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){let h=new o(l);return r.name&&(h.name=r.name),ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&os(s,h,r),h})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(l){return i[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Hp(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],f=xE(c),h=s[f];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Hp(new _t,c,t),c.mode===_i.TRIANGLE_STRIP?d=d.then(p=>ff(p,Yr)):c.mode===_i.TRIANGLE_FAN&&(d=d.then(p=>ff(p,ks))),s[f]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let f=o[a].material===void 0?yE(this.cache):this.getDependency("material",o[a].material);l.push(f)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),f=a[a.length-1],h=[];for(let p=0,g=f.length;p<g;p++){let m=f[p],u=o[p],A,T=c[p];if(u.mode===_i.TRIANGLES||u.mode===_i.TRIANGLE_STRIP||u.mode===_i.TRIANGLE_FAN||u.mode===void 0){let I=r.isSkinnedMesh===!0,y=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");I&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),A=I&&y?new Rr(m,T):new Fe(m,T),A.isSkinnedMesh===!0&&A.normalizeSkinWeights()}else if(u.mode===_i.LINES)A=new Ir(m,T);else if(u.mode===_i.LINE_STRIP)A=new Xn(m,T);else if(u.mode===_i.LINE_LOOP)A=new Or(m,T);else if(u.mode===_i.POINTS)A=new br(m,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(A.geometry.morphAttributes).length>0&&TE(A,r),A.name=t.createUniqueName(r.name||"mesh_"+e),ki(A,r),u.extensions&&os(s,A,u),t.assignFinalMaterial(A),h.push(A)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&os(s,h[0],r),h[0];let d=new ci;r.extensions&&os(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new yt(si.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ki(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let c=0,f=o.length;c<f;c++){let h=o[c];if(h){l.push(h);let d=new Ne;r!==null&&d.fromArray(r.array,c*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new vr(l,a)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],c=[],f=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],m=p.target,u=m.node,A=s.parameters!==void 0?s.parameters[g.input]:g.input,T=s.parameters!==void 0?s.parameters[g.output]:g.output;m.node!==void 0&&(o.push(this.getDependency("node",u)),l.push(this.getDependency("accessor",A)),a.push(this.getDependency("accessor",T)),c.push(g),f.push(m))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(f)]).then(function(h){let d=h[0],p=h[1],g=h[2],m=h[3],u=h[4],A=[];for(let I=0,y=d.length;I<y;I++){let x=d[I],S=p[I],v=g[I],E=m[I],R=u[I];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let B=i._createAnimationTracks(x,S,v,E,R);if(B)for(let N=0;N<B.length;N++)A.push(B[N])}let T=new Ur(r,void 0,A);return ki(T,s),T})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=s.weights.length;a<c;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],l=s.children||[];for(let c=0,f=l.length;c<f;c++)o.push(i.getDependency("node",l[c]));let a=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let f=c[0],h=c[1],d=c[2];d!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(d,RE)});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);if(f.userData.pivot!==void 0&&h.length>0){let p=f.userData.pivot,g=h[0];f.pivot=new J().fromArray(p),f.position.x-=p[0],f.position.y-=p[1],f.position.z-=p[2],g.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let f;if(r.isBone===!0?f=new Ns:c.length>1?f=new ci:c.length===1?f=c[0]:f=new dt,f!==c[0])for(let h=0,d=c.length;h<d;h++)f.add(c[h]);if(r.name&&(f.userData.name=r.name,f.name=o),ki(f,r),r.extensions&&os(i,f,r),r.matrix!==void 0){let h=new Ne;h.fromArray(r.matrix),f.applyMatrix4(h)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(f);s.associations.set(f,{...h})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ci;i.name&&(r.name=s.createUniqueName(i.name)),ki(r,i),i.extensions&&os(t,r,i);let o=i.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let f=0,h=a.length;f<h;f++){let d=a[f];d.parent!==null?r.add(wp(d)):r.add(d)}let c=f=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof Wt||d instanceof Nt)&&h.set(d,p);return f.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(p){p.morphTargetInfluences&&a.push(p.name?p.name:p.uuid)}Un[r.path]===Un.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let f;switch(Un[r.path]){case Un.weights:f=rn;break;case Un.rotation:f=on;break;case Un.translation:case Un.scale:f=Rn;break;default:i.itemSize===1?f=rn:f=Rn;break}let h=s.interpolation!==void 0?_E[s.interpolation]:qn,d=this._getArrayFromAccessor(i);for(let p=0,g=a.length;p<g;p++){let m=new f(a[p]+"."+Un[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof on?Pf:gl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vE(n,e,t){let i=e.attributes,s=new hi;if(i.POSITION!==void 0){let l=t.json.accessors[i.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(s.set(new J(a[0],a[1],a[2]),new J(c[0],c[1],c[2])),l.normalized){let f=Jf(er[l.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new J,a=new J;for(let c=0,f=r.length;c<f;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let m=Jf(er[d.componentType]);a.multiplyScalar(m)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}n.boundingBox=s;let o=new Zt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Hp(n,e,t){let i=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){n.setAttribute(l,a)})}for(let o in i){let l=Ff[o]||o.toLowerCase();l in n.attributes||s.push(r(i[o],l))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(l){n.setIndex(l)});s.push(o)}return Le.workingColorSpace!==Ht&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Le.workingColorSpace}" not supported.`),ki(n,e),vE(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ME(n,e.targets,t):n})}var Dp="./assets/hero-AVVKVZ5Y.glb";var{clamp:$p,lerp:kp,smoothstep:ml,degToRad:OE}=si,bE=new J(0,1,0);function Xp(n){function e(A){let T=n.getObjectByName(A);if(!T)throw new Error("Missing hero node "+A);return T}let t=e("PropPort"),i=e("PropStarboard"),s=e("Ship"),r=e("Drum"),o=e("Needle"),l=e("UpperJaw"),a=e("LowerJaw"),c=e("Brake"),f=e("Salute"),h=e("Hem"),d=e("Flag"),p=BE(e("Signal")),g=CE(n,e("BagA"),e("BagB"),e("Hoist")),m=new Set,u=new Set;return n.traverse(A=>{A instanceof Fe&&(m.add(A.geometry),Array.isArray(A.material)?A.material.forEach(T=>u.add(T)):u.add(A.material))}),{root:n,update(A,T){let I=T?0:A.tick/120,y=A.lockTick===null?-1:A.tick-A.lockTick,x=A.grazeTick===null||T?-1:(A.tick-A.grazeTick)/120,S=x<0?0:.135*Math.sin(x*31)*Math.exp(-x*8);s.position.fromArray(A.nose),s.rotation.y=A.yaw,t.rotation.x=11.3*I,i.rotation.x=.63-11.3*I,r.rotation.z=A.drumAngle,o.rotation.z=OE(120-200*$p(A.load,0,1.2)),l.rotation.z=S-.335*ml(y,12,42),a.rotation.z=-l.rotation.z,c.rotation.z=A.held?-.24:.12,f.rotation.z=1.71*ml(y,50,100)-.54*ml(y,171,212),h.rotation.z=-.07-.58*Math.abs(A.cueWind)+.055*Math.sin(13*I),d.rotation.y=(A.cueWind>0?.48:.69)*A.cueWind,p(I,A.cueWind,T),g.update(A,y,T)},dispose(){g.dispose(),m.forEach(A=>A.dispose()),u.forEach(A=>A.dispose()),n.removeFromParent()}}}function BE(n){n.frustumCulled=!1;let e=n.geometry.getAttribute("position"),t=new Float32Array(e.count*2);for(let i=0;i<e.count;i++)t[2*i]=e.getX(i),t[2*i+1]=e.getY(i);return(i,s,r)=>{let o=Math.abs(s),l=r?0:.095+.125*o;for(let a=0;a<e.count;a++){let c=t[2*a],f=t[2*a+1],h=-c/3.08,d=Math.sin(11*h-17*i+f*.6),p=Math.sin(14*h-22*i+2*f),g=h*h*(.75-.87*o+.13*s);e.setXYZ(a,c*(.82+.16*o),f-g+h*d*l,h*p*l-.25*h*h*s)}e.needsUpdate=!0,n.geometry.computeVertexNormals()}}function CE(n,e,t,i){let s=new qt(new Vr(.024,.024,1,7,1,!0),new ei({color:5518635,roughness:.62}),2);s.name="SlingLines",s.frustumCulled=!1,s.instanceMatrix.setUsage(Cn),s.visible=!1,n.add(s);let r=new J,o=new J,l=new dt,a=[e,t];return{update(c,f,h){s.visible=f>18;for(let d=0;d<2;d++){let p=a[d],g=d?jr.BagB:jr.BagA,m=d?c.bagB:c.bagA,u=d?1:-1;r.set(.55*u,0,0),i.localToWorld(r),n.worldToLocal(r);let A=d?m*(1.48-.48*m):m*(.46+.54*c.bagB);p.position.set(kp(g[0],r.x,A),g[1]+3.2*m,kp(g[2],r.z,m)+.23*Math.sin(Math.PI*m));let T=$p((c.drumAngle-.09-d*.3)/2.21,0,1),I=h||f>=0?0:Math.min(1,c.load*2.2)*Math.pow(Math.sin(T*Math.PI),2);if(p.rotation.z=u*.234*I,p.rotation.y=u*(.16*Math.sin(Math.PI*m)+.18*I),!s.visible)continue;o.subVectors(p.position,r);let y=ml(f,18,62);l.position.copy(r).addScaledVector(o,.5*y),l.scale.y=o.length()*y,l.quaternion.setFromUnitVectors(bE,o.normalize()),l.updateMatrix(),s.setMatrixAt(d,l.matrix)}s.instanceMatrix.needsUpdate=!0},dispose(){s.dispose()}}}async function Yp(){let{scene:n}=await new ul().loadAsync(Dp);return Xp(n)}var VE=[[1.58,.84],[1.74,1.17],[2.1,1.65],[2.9,2.32],[4,3.06],[5.75,3.92],[7.6,4.61],[10,5.24],[13,5.72],[17,5.97],[21,5.93],[25,5.64],[30,5.03]];function no(n,e,t,i){let s=Math.cos(i),r=Math.sin(i),o=s*e.x-r*e.z,l=r*e.x+s*e.z;if(o<.01)return 1;let a=s*(n.x-t[0])-r*(n.z-t[2]),c=r*(n.x-t[0])+s*(n.z-t[2]),f=10;for(let[h,d]of VE){let p=(h-a)/o;if(p<=0)continue;let g=Math.hypot(c+p*l,n.y-t[1]+p*e.y)-d;f=Math.min(f,g/(.0365*p))}return si.smoothstep(f,-.74,.78)}function Qp(n,e,t){let i=n.getObjectByName("Pouch0"),s=n.getObjectByName("Pouch1"),r=new J;return(o,l)=>{if(!i||!s)return;i.localToWorld(r.set(-.134,-.87,-.036));let a=no(r,e,o,l);s.localToWorld(r.set(.134,-.87,.036));let c=no(r,e,o,l);t.set(i.matrixWorld.elements[12],s.matrixWorld.elements[12],a,c)}}var El=`
  uniform vec4 cargo;
  vec3 wovenLight(vec3 dye, vec3 N, vec3 V, vec3 sun, float dusk, float blue) {
    float x = modelMatrix[3].x;
    float gain = x==cargo.x ? cargo.z : x==cargo.y ? cargo.w : 0.;
    float red = smoothstep(.32,.58,dye.r-dye.g)*(1.-smoothstep(.06,.16,dye.g));
    float returnLight = (.76+.34*N.y)*smoothstep(-1.32,-.84,position.y);
    float edge = 1.-clamp(dot(N,V),0.,1.);
    float grazing = edge*edge*smoothstep(-.28,.26,dot(N,sun));
    vec3 tint = mix(vec3(1.,.097,.009),vec3(.78,.117,.043),blue);
    return red*gain*tint*(.24*returnLight+.66*grazing)*(1.-.33*dusk);
  }
`;async function Zp(n,e,t,i){if(i.aborted||n.isContextLost())return;let s=e.style.display,r=null,o=0,l;try{if(e.style.display="none",t(),i.aborted||n.isContextLost()||(r=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),!r))return;n.flush();let a=r,c=performance.now()+900;await new Promise(f=>{l=()=>f(),i.addEventListener("abort",l,{once:!0});function h(){o=0,n.isContextLost()||performance.now()>=c||n.clientWaitSync(a,0,0)!==n.TIMEOUT_EXPIRED?f():o=requestAnimationFrame(h)}h()})}finally{l&&i.removeEventListener("abort",l),o&&cancelAnimationFrame(o),r&&n.deleteSync(r),e.style.display=s}}var NE=new zi(-1,1,1,-1,0,1),Gf=class extends _t{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},UE=new Gf,_l=class{constructor(e){this._mesh=new Fe(UE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,NE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function Wp(){let n=new wt(1,1,{type:$t,magFilter:mt,minFilter:mt}),e=new je({depthTest:!1,depthWrite:!1,uniforms:{source:{value:n.texture}},vertexShader:`
      varying vec2 tex;
      void main() {
        tex=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      uniform sampler2D source;
      varying vec2 tex;
      void main() {
        gl_FragColor=texture2D(source,tex);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new _l(e);return{begin(i){n.setSize(i.domElement.width,i.domElement.height),i.setRenderTarget(n)},end(i){i.setRenderTarget(null),t.render(i)},dispose(){n.dispose(),e.dispose(),t.dispose()}}}var yl=`
  uniform float blueSky;
  vec3 reflectBank(vec3 lit, vec3 ray, vec3 sun, float dusk) {
    float bank = smoothstep(-.028,.105,ray.y)*(1.-smoothstep(.19,.55,ray.y));
    float facing = max(dot(ray,sun),0.);
    float halo = facing*facing;
    vec3 warm = mix(vec3(1.48,.965,.63),vec3(1.62,.81,.55),dusk);
    warm = mix(warm,vec3(1.025,1.047,1.09),blueSky);
    vec3 glaze = mix(vec3(1.),warm,bank*(.73+.27*halo));
    float lip = max(0.,1.-abs(ray.y-sun.y)*4.4);
    vec3 light = mix(vec3(.36,.122,.029),vec3(.12,.14,.16),blueSky);
    return lit*glaze + light*lip*lip*(.18+.82*halo*halo)*(1.-.38*dusk);
  }
`,Ml=`
  uniform vec4 shipFrame;
  vec3 reflectHull(vec3 surface, vec3 point, vec3 ray, float gloss, float dusk) {
    vec2 axis = shipFrame.zw;
    mat2 local = mat2(axis.x,-axis.y,axis.y,axis.x);
    vec2 xz = local*(point.xz-shipFrame.xy);
    vec2 dir = local*ray.xz;
    vec3 scale = vec3(1./16.55,1./5.97,1./5.97);
    vec3 eye = vec3(xz.x-18.,point.y,xz.y)*scale;
    vec3 path = vec3(dir.x,ray.y,dir.y)*scale;
    float inv = 1./dot(path,path);
    float t = max(0.,-dot(eye,path)*inv);
    vec3 centre = eye + t*path;
    float d = 1.-dot(centre,centre);
    float blur = .09+.012*t;
    float coverage = smoothstep(-blur,blur,d);
    // At grazing incidence continue the tangent into the feathered edge.
    vec2 hit = centre.yz - path.yz*sqrt(max(0.,d)*inv);
    float height = hit.x/max(.22,length(hit));
    float upper = smoothstep(-.24,.29,height);
    vec3 radiance = mix(vec3(.045,.066,.104),vec3(.75,.79,.82),upper);
    radiance += vec3(.44,.26,.104)*smoothstep(.57,1.,height);
    radiance *= 1.-.55*(1.-smoothstep(.016,.14,abs(height)));
    return mix(surface, surface*.26 + radiance*(.64-.33*dusk), coverage*gloss);
  }
`;function jp(n,e){let t=n<4?3.06+(n-4)*.74/1.1:n<5.75?3.06+(n-4)*.86/1.75:n<7.6?3.92+(n-5.75)*.69/1.85:4.61+(n-7.6)*.63/2.4;return Math.sqrt((t*1.009)**2-e*e)+.031}function PE(n){for(let e=2868;e<3076;e+=2){let t=(n.getX(e)+n.getX(e+1))*.5,i=(n.getY(e)+n.getY(e+1))*.5,s=(.138+.008*(t-4))/.126,r=(n.getX(e)-t)*s,o=(n.getY(e)-i)*s*(e>=3068?1.05:.98),l=e<2902?-.025:e<2914?-.064:e<2964?-.1:e<3008?-.135+(t-5.91)*.13:e<3044?.044:e<3056?.063:0;if(e<2896||e>=3008&&e<3036){let f=e<2896?4.025:6.845;l+=Math.sign(t-f)*.055*(i-.59)}let a=t+l+.13*(i-.64),c=.64+1.06*(i-.64);n.setXYZ(e,a+r,c+o,jp(a+r,c+o)),n.setXYZ(e+1,a-r,c-o,jp(a-r,c-o))}}function FE(n){let o=[0,2,5,8,10,13,16,18,20],l=new Uint16Array(n.length-2304-1344);l.set(n.subarray(0,1806));let a=1806;for(let c=1;c<o.length;c++){let f=1806+o[c-1]*192,h=1806+(o[c]-1)*192;for(let d=0;d<192;d+=6)l[a++]=n[f+d],l[a++]=n[f+d+1],l[a++]=n[h+d+2],l[a++]=n[f+d],l[a++]=n[h+d+2],l[a++]=n[h+d+5]}return l.set(n.subarray(5646,5826),a),l.set(n.subarray(7170),a+5826-5646),new At(l,1)}function eu(n){let e=n.getObjectByName("Airframe"),t=n.getObjectByName("Indicator");if(!(e instanceof Fe)||!(t instanceof Fe))return;let i=t.geometry;if(i.attributes.position.count!==64||i.index?.count!==144)return;let s,r=o=>{if(o&&!s){let l=e.geometry,a=l.index?.array,c=l.attributes.position;if(!(a instanceof Uint16Array)||a.length!==18222||a[168]!==2868||a[654]!==3260||a[1806]!==3268||a[5646]!==3269||a[5826]!==4614||a[7170]!==5428||!(c instanceof At)||c.count!==10180)return;let f=c.clone();PE(f),l.setAttribute("position",f),l.setIndex(FE(a)),s=i.clone();let h=s.attributes.position;for(let d=0;d<24;d++)h.setX(d,Math.sign(h.getX(d))*(h.getY(d)>0?.057:.068));s.boundingSphere=null,s.boundingBox=null}t.geometry=o&&s?s:i};return{set:r,dispose(){r(!1),s?.dispose()}}}var Lf=20,Hf=24,Kf=5,as=Hf*(Lf-1)*2*6,hn=(Lf-6)*6,JE=4*Hf*4*6,zf=as+4*hn+JE;function wE(n,e){let t=n.clone(),i=t.attributes.position.array,s=t.attributes.color.array,r=[1.55,.77,1,.5,1.55];for(let c=0;c<i.length;c+=Kf*3){let f=s[c+6],h=s[c+7],d=s[c+8];for(let p=0;p<Kf;p++){let g=c+3*p,m=r[p];s[g]=f*m,s[g+1]=h*m,s[g+2]=d*m}for(let p=c+3;p<=c+9;p+=6)i[p+1]=.74*i[p+1]+.26*i[c+7],i[p+2]=.74*i[p+2]+.26*i[c+8]}let o=e.index.array,l=new Uint16Array(o.length-zf);l.set(o.subarray(as,as+hn)),l.set(o.subarray(as+3*hn,as+4*hn),hn),l.set(o.subarray(zf+2*hn),2*hn);let a=new _t;for(let c in e.attributes)a.setAttribute(c,e.attributes[c]);return a.setIndex(new At(l,1)),a.boundingSphere=e.boundingSphere,{gores:t,trim:a}}function tu(n){let e=n.getObjectByName("Gores"),t=n.getObjectByName("Airframe");if(!(e instanceof Fe)||!(t instanceof Fe))return;let i=e.geometry,s=t.geometry,r=s.index?.array,{position:o,color:l}=i.attributes;if(o.count!==Hf*Lf*Kf||o.array.length!==o.count*3||!(l?.array instanceof Float32Array)||l.array.length!==o.count*3||r?.length!==26334||r[0]!==0||r[as]!==1920||r[as+3*hn]!==2010||r[zf+2*hn]!==2868)return;let a,c=f=>{f?(a??=wE(i,s),e.geometry=a.gores,t.geometry=a.trim):(e.geometry=i,t.geometry=s)};return{set:c,dispose(){c(!1),a?.gores.dispose(),a?.trim.dispose()}}}function iu(n,e){let t=new Map,i=[],s=tu(n),r=s&&eu(n),o=n.getObjectByName("SlingLines"),l=o instanceof qt?o:null,a=l?.geometry,c=a?.clone().scale(2.25,1,2.25),f=l?.material,h=f instanceof ei?new di({color:f.color,side:f.side}):null;n.traverse(g=>{if(g===l||!(g instanceof Fe)||!g.geometry.getAttribute("color")||!(g.material instanceof ei))return;let m=g.material;t.has(m)||t.set(m,new je({vertexColors:!0,side:m.side,uniforms:{...e,metal:{value:m.metalness},silver:{value:+(m.name==="DopeSilver")}},vertexShader:yl+Ml+El+`
        uniform vec3 lamp;
        uniform float transmitted, night, metal, silver;
        varying vec3 paint;
        void main() {
          vec4 world=modelMatrix*vec4(position,1.);
          vec3 V=normalize(cameraPosition-world.xyz);
          vec3 N=normalize(mat3(modelMatrix)*normal);
          #ifdef DOUBLE_SIDED
          N*=sign(dot(N,V));
          #endif
          float edge=1.-max(dot(N,V),0.);
          float lit=max(dot(N,lamp),0.);
          vec3 reflected=reflect(-V,N);
          float warm=max(0.,1.-abs(reflected.y-.09)*8.);
          float arc=clamp(1.-abs(dot(N,lamp)),0.,1.);
          float up=smoothstep(-.26,.31,reflected.y);
          vec3 env=mix(vec3(.16,.21,.32),vec3(.75,.89,1.05),N.y*.5+.5);
          env*=mix(.5,1.,transmitted)*(1.-.53*night);
          vec3 light=env + lit*mix(vec3(1.94,.91,.30),vec3(.72,.21,.04),night);
          light+=vec3(.71,.42,.20)*max(dot(N,vec3(-.72,.61,.34)),0.)*(.3+.7*transmitted);
          vec3 steel=mix(vec3(.082,.097,.135),vec3(.95,1.06,1.16),up);
          paint=color.rgb*mix(light,steel*(.54+.46*transmitted)*(1.-.55*night)+light*.28,metal);
          // The keel sees the city rather than the bright upper hemisphere.
          float below = 1.-smoothstep(-.145,.08,N.y);
          paint*=mix(vec3(1.),mix(vec3(.64,.68,.74),vec3(.335,.37,.48),below),silver);
          if (world.x < -2.45 && world.y < -1.8 && world.y > -4.3) {
            paint *= 1. - .31*smoothstep(.18,.51,N.y);
          }
          if (silver>.5) paint=reflectBank(paint,reflected,lamp,night);
          float glint=(warm*.26+arc*arc*arc*arc*(.27+edge*edge))*(.20+.80*transmitted);
          paint+=vec3(1.,.51,.126)*glint*(.53+.67*silver)*metal;
          // Only the mast is fixed at x = -5.5. Airframe shares its steel.
          if (modelMatrix[3].x == -5.5 && position.y > -11.6) {
            // Filter raised trim at the native software resolution. Preserve the
            // broad hood panels, the recessed glass and the amber porthole lights.
            float y=position.y;
            vec3 satin=vec3(.19,.23,.28)*(.55+.45*transmitted)*(1.-.55*night);
            const float fac=.31;
            if (y>=-4.26 && y<-1.775) {
              vec2 p=abs(position.xz);
              float depth=max(max(p.x,p.y),(p.x+p.y)*.707107)-(2.25+(-1.8-y)*.599174)*.92388;
              if (abs(depth)>.0005 && depth<.158)
                paint=mix(paint,satin*(.53+1.34*(y+4.22)/2.42),1.62*fac);
              if (N.y>.36 && N.y<.59) paint=reflectHull(paint,world.xyz,reflected,.81,night);
            } else {
              bool windows=(y>=-1.58 && y<=-.18)||(y>=-7. && y<-4.68)||(y>=-10.8 && y<-7.67);
              float trim=smoothstep(.038,.21,color.g)*(1.-smoothstep(.04,.14,color.r-color.b));
              if(windows) {
                paint=mix(paint,.44*satin,fac*(.26+.85*trim));
                float glass=.47*(1.-smoothstep(.05,.32,color.r-color.b));
                paint=reflectHull(paint,world.xyz,reflected,glass,night);
              }
              else paint=mix(paint,1.44*satin,fac*(.05+.6*trim));
            }
          }
          if (color.r-color.g>.32 && color.g<.16)
            paint+=wovenLight(color.rgb,N,V,lamp,night,blueSky);
          gl_Position=projectionMatrix*viewMatrix*world;
        }
      `,fragmentShader:`
        varying vec3 paint;
        void main() {
          gl_FragColor=vec4(paint,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})),i.push({mesh:g,original:m,lean:t.get(m)})});let d=!1;function p(g){if(g!==d){d=g,s?.set(g),r?.set(g);for(let m of i)m.mesh.material=g?m.lean:m.original;l&&a&&c&&(l.geometry=g?c:a,f&&h&&(l.material=g?h:f))}}return{set:p,dispose(){p(!1);for(let g of t.values())g.dispose();s?.dispose(),r?.dispose(),c?.dispose(),h?.dispose()}}}var GE=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Software Rasterizer|Apple Software Renderer|Microsoft Basic Render Driver)\b/i;function Tl(n){try{let e=n.getExtension("WEBGL_debug_renderer_info"),t=n.getParameter(e?.UNMASKED_RENDERER_WEBGL??n.RENDERER);return typeof t=="string"&&GE.test(t)}catch{return!1}}async function nu(n){let e,t=new Promise(i=>{e=setTimeout(i,120)});try{await Promise.race([n,t])}catch{}finally{clearTimeout(e)}}function su(n,e=!1){let t=e?3:0,i=0,s=0,r=0,o=-1,l=-1;function a(){i=s=r=0,o=l=-1}return{clear:a,get tier(){return t},sample(c,f){let h=c-o,d=o>=0&&f>l;if(o=c,l=f,!d)return i=s=r=0,!1;if(h<4)return!1;if(i=h>(n?36:24)?i+1:Math.max(0,i-2),s=h<(n?25:18)?s+1:Math.max(0,s-3),r=h>=120?r+1:0,r>=2&&h>=300&&t<3)t=3;else if(r>=3&&t<3)t=Math.max(2,t+1);else if(i>=48&&t<2)t++;else if(s>=480&&t>0)t--;else return!1;return i=s=r=0,!0}}}function ru(n,e,t,i,s){let r=Math.min(i,n?1.25:1.5,Math.sqrt((n?9e5:2073600)/(e*t)));if(s===3){let l=Math.sqrt(82944/(e*t));return Math.min(r,Math.max(216/Math.min(e,t),l))}let o=Math.min(r,300/Math.min(e,t));return Math.max(o,r*[1,.82,.67][s])}function KE(n,e){if(e<=n)return 0;if(n<.001)return e/2;let t=0,i=2*e;for(let s=0;s<14;s++){let r=(t+i)/2;.5*(Math.hypot(n,r)+n*n*Math.asinh(r/n)/r)<e?t=r:i=r}return(t+i)/8}var ls=56,qf=4;function zE(){let n=new bi(1,1,ls+qf,1),{uv:e,position:t}=n.attributes;for(let i=0;i<e.count;i++){let s=i%(ls+qf+1);if(e.setX(i,Math.min(s,ls)/ls),s<=ls)continue;let r=(s-ls)*Math.PI/(2*qf);e.setY(i,.5+(e.getY(i)-.5)*Math.cos(r)),t.setZ(i,.25*Math.sin(r))}return n}function ou(){let n={eye:{value:new J},jaw:{value:new J},drop:{value:0},lineLength:{value:0},haul:{value:0},load:{value:0},warning:{value:0},clock:{value:0}},e=new je({name:"Braided hawser",side:kt,uniforms:n,vertexShader:`
      uniform vec3 eye, jaw;
      uniform float drop;
      varying vec2 rope;
      #ifndef LOW_RES
        varying float tip;
      #endif
      void main() {
        float t = uv.x;
        rope = vec2(t, uv.y*2.-1.);
        vec3 p = mix(jaw,eye,t) - vec3(0.,4.*drop*t*(1.-t),0.);
        vec3 tangent = eye-jaw-vec3(0.,4.*drop*(1.-2.*t),0.);
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(p,1.);
        vec3 delta = mat3(modelViewMatrix)*tangent;
        vec2 axis = delta.xy + delta.z * clip.xy / (clip.w * vec2(projectionMatrix[0][0],projectionMatrix[1][1]));
        vec2 normal = vec2(-axis.y,axis.x) / max(.00001,length(axis));
        float invAspect = projectionMatrix[0][0] / projectionMatrix[1][1];
        // The 3 px minimum on a 200 px-high crop includes both dark edges.
        #ifdef LOW_RES
          float width = max(.02315 * min(1., 1./invAspect), .051*projectionMatrix[1][1]/clip.w);
        #else
          float width = max(.015 * min(1., 1./invAspect), .051*projectionMatrix[1][1]/clip.w);
        #endif
        clip.xy += vec2(invAspect,1.)*normal * (width*clip.w*rope.y);
        #ifndef LOW_RES
          float radius = width*clip.w;
          tip = (t-1.) * max(12.,length(axis)*projectionMatrix[1][1]/radius) + position.z;
          clip.xy += vec2(invAspect,1.)*vec2(normal.y,-normal.x)*(radius*position.z);
        #endif
        gl_Position = clip;
      }
    `,fragmentShader:`
      varying vec2 rope;
      #ifndef LOW_RES
        varying float tip;
      #endif
      uniform float lineLength, haul, load, warning, clock;
      void main() {
        float v = rope.y;
        float u = rope.x * lineLength + haul;
        float thread = u*mix(5.,7.,warning) + v*.22;
        float twill = (1.-smoothstep(.24,.55,fwidth(thread)))*cos(thread*6.283);
        #ifdef LOW_RES
          // At 216 px a five-sample ribbon leaves a 2.6 px red core.
          float aa = .48*fwidth(v);
          float rim = smoothstep(.52-aa,.52+aa,abs(v));
          float alpha = 1.-smoothstep(.89-aa,.89+aa,abs(v));
        #else
          float rim = smoothstep(.46,.86,abs(v-.1));
          float alpha = 1.;
        #endif
        float hot = pow(max(0.,cos(rope.x*11.+clock*9.)),9.)*warning;
        vec3 red = vec3(.79,.021,.002) * (.88+.15*twill+.24*load);
        red += vec3(.31,.092,.012) * smoothstep(-.21,.51,v);
        red += vec3(.84,.41,.15) * hot;
        vec3 light = mix(red,vec3(.041,.007,.005),rim);
        #ifndef LOW_RES
          // A short waxed binding, with a single brass turn behind the end.
          float roundEdge = length(vec2(max(0.,tip+.35)/.60,v-.06));
          float band = 1.-smoothstep(.075,.195,abs(tip+.38));
          vec3 knot = mix(vec3(.31,.024,.006),vec3(.84,.408,.114),band);
          knot *= .59+.76*smoothstep(-.43,.32,v);
          knot *= 1.-.8*smoothstep(.56,.96,roundEdge);
          light = mix(light,knot,smoothstep(-.76,-.56,tip));
        #endif
        gl_FragColor = vec4(light,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new je({name:"Braided hawser \xB7 low resolution",side:kt,uniforms:n,defines:{LOW_RES:1},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,transparent:!0,depthWrite:!1}),i=new Fe(zE(),e);return i.name="Jaw to NoseEye",i.frustumCulled=!1,{mesh:i,update(s,r,o,l,a=!1){i.material=a?t:e,i.geometry.setDrawRange(0,a?ls*6:1/0);let c=s.result?.failure==="break"?(s.tick-s.result.tick)/120:-1;i.visible=s.distance>.035&&c<.34,i.visible&&(n.jaw.value.copy(o),n.eye.value.copy(l),c>=0&&(n.eye.value.lerp(o,si.smoothstep(c,0,.38)),n.eye.value.y-=7*c*c),n.drop.value=KE(s.distance,s.paidLength),n.lineLength.value=Math.max(s.distance,s.paidLength),n.haul.value=s.drumAngle*.36,n.warning.value=Number(s.warning),n.load.value=si.clamp(s.load,0,1),n.clock.value=r?0:s.tick/120)},dispose(){e.dispose(),t.dispose(),i.geometry.dispose()}}}function au(n){let e=Math.atan2(n.z,n.x),t=256,i=128,s=new Uint16Array(t*i*4),r=Tr.toHalfFloat,o=a=>Math.exp(-a*a);for(let a=0;a<t;a++){let c=2*Math.PI*((a+.5)/t-.5),f=.027+.108*(.5+.5*Math.cos(91*Math.floor(a/3)))+.026*Math.sin(a*1.4),h=.5+.5*Math.cos(a*13.24),d=Math.pow(Math.max(0,Math.cos(c-e)),42),p=Math.pow(Math.max(0,Math.cos(c-1.83)),4);for(let g=0;g<i;g++){let m=Math.sin(Math.PI*((g+.5)/i-.5)),u=4*(a+g*t),A=8.4*d*o((m-n.y)/.115),T=.26+.28*m+p*o((m-.52)/.23)*3.4,I=1.34*o(m/.14),y=.018+.24*h*(m>-.22?1:.25),x=m<f-.107,S=x&&Math.cos(a*91.14+g*2.9)>.939?.46:0;s[u]=r(x?.47*y+S:.59*T+I+A),s[u+1]=r(x?.83*y+.56*S:.84*T+.65*I+.624*A),s[u+2]=r(x?1.21*y+.2*S:T+.28*I+.25*A),s[u+3]=r(1)}}let l=new jt(s,t,i,Xt,$t);return l.mapping=Ls,l.magFilter=l.minFilter=We,l.needsUpdate=!0,l}function LE(){let n=19310930,e=new Uint8Array(16384);for(let i=0;i<e.length;i++)n=Math.imul(1664525,n)+1013904223>>>0,e[i]=n>>>24;let t=new jt(e,128,128,bn);return t.minFilter=t.magFilter=We,t.wrapS=t.wrapT=Ei,t.needsUpdate=!0,t}function lu(){let n=LE(),e={uNoise:{value:n},uSun:{value:new J},uTime:{value:0},uBlue:{value:0},uDusk:{value:0},uVisible:{value:1}},t=new je({name:"September sky",depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 ray;
      void main() {
        vec2 tangent = vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
        ray = (vec4(position.xy / tangent, -1., 0.) * viewMatrix).xyz;
        gl_Position = vec4(position.xy, 1., 1.);
      }
    `,fragmentShader:`
      uniform sampler2D uNoise;
      uniform vec3 uSun;
      uniform float uTime, uBlue, uDusk, uVisible;
      varying vec3 ray;
      float noise2D(vec2 p) {
        vec2 f = fract(p);
        return texture2D(uNoise, (floor(p) + f*f*(3.-2.*f) + .5) / 128.).r;
      }
      // Cirrus sweeps across a thinner, warmer layer of maritime haze.
      float streak(vec2 p) {
        float n = noise2D(p) * .49;
        p *= 2.13; n += noise2D(p) * .27;
        p *= 2.03; n += noise2D(p) * .146;
        p *= 2.38; n += noise2D(p) * .082;
        return n;
      }
      void main() {
        vec3 d = normalize(ray);
        float h = d.y;
        float theta = atan(d.x, -d.z);
        float r = length(d-uSun);
        vec3 horizon = mix(vec3(1.01,.385,.117), vec3(.77,.74,.67), uBlue);
        vec3 zenith = mix(vec3(.047,.143,.283), vec3(.039,.133,.32), uBlue);
        horizon = mix(horizon, vec3(.90,.243,.126),uDusk);
        zenith = mix(zenith, vec3(.023,.036,.118),uDusk);
        vec3 light = mix(vec3(1.,.40,.082), vec3(1.,.72,.39),uBlue);
        float arc = pow(max(0., dot(d,uSun)), 8.);
        vec3 col = mix(horizon, zenith, 1.-exp(-max(h, 0.)*10.4));
        col += light * arc * .184 * exp(-abs(h)*6.);
        if (h > -.014) {
          vec2 p = vec2(theta*4.0 + uTime*.036, log(max(.01, h+.067))*4.25);
          p.y += p.x*.23 + .57 * noise2D(p*.76);
          float high = streak(p+vec2(8.4,11.7));
          float low = streak(p*vec2(1.5,1.98) + vec2(uTime*.015,16.91));
          float edge = smoothstep(.418,.65, high + (low-.5)*.31);
          float fill = smoothstep(.59,.775, high + (low-.5)*.32);
          vec3 underside = mix(vec3(.42,.14,.048), vec3(.128,.097,.143),smoothstep(.03,.27,h));
          vec3 lip = mix(horizon,light*1.28,arc) * (1.-.45*uDusk);
          vec3 cloud = mix(lip, underside, fill*.9 + .075);
          col = mix(col, cloud, edge * smoothstep(-.006,.096,h) * .56 * (1.-.8*smoothstep(.32,.83,h)));
          col += light * (smoothstep(.59,.76,low) * .154) * (1.-uDusk*.5);
        }
        col = mix(col, vec3(.148,.212,.286)*(1.-.62*uDusk),smoothstep(.0,.165,-h));
        // Warm atmospheric scattering remains after the direct light vanishes.
        float gain = (1.-.28*uBlue-.32*uDusk);
        col += gain * light * ((.26+.28*uVisible)*exp(-r*6.) + uVisible*2.14*exp(-r*19.));
        float disk = 1.-smoothstep(.036,.037 + fwidth(r),r);
        col += gain * vec3(9.8,6.2,2.7) * disk;
        col += gain * light * (2.6*exp(-r*51.) + .53*exp(-abs(h-uSun.y)*353.-r*8.)) * uVisible;
        gl_FragColor = vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        // Sub-LSB ordered dither, locked to pixels, no temporal grain.
        gl_FragColor.rgb += (fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.;
      }
    `}),i=new Fe(new bi(2,2),t);return i.name="Sky",i.frustumCulled=!1,i.renderOrder=1e3,{sky:i,uniforms:e,dispose(){i.geometry.dispose(),t.dispose(),n.dispose()}}}var cu={diagonal:{yaw:35,radius:15.9,height:.43,focusX:2.45,focusY:-1.37,fov:48,sunX:4.86},broadside:{yaw:17,radius:18.8,height:.24,focusX:2,focusY:-1.18,fov:36,sunX:5.1},rooftop:{yaw:31,radius:14.4,height:4.36,focusX:2.52,focusY:-.62,fov:57,sunX:5.25}},tr="diagonal",{degToRad:Df,lerp:dn,smoothstep:xl}=si;function kf(n=tr,e=16/9){let t=cu[n],i=1-xl(e,.52,1.4),s=Df(dn(t.yaw,40,i)),r=dn(t.radius,20,i);return new J(r*Math.sin(s)+t.sunX-dn(t.focusX,4.15,i),0,-r*Math.cos(s)).normalize().setY(.04).normalize().applyAxisAngle(new J(0,1,0),-.007*i)}function fu(n,e,t,i=tr){let s=cu[i],r=1-xl(t,.52,1.4),{sinceGraze:o,sinceCatch:l}=e,a=e.reduced||o<0?0:Math.sin(11*o)*Math.exp(-4.1*o),c=e.reduced||l<0?0:1-(1+3.4*l)*Math.exp(-3.4*l),f=e.reduced?0:1-xl(e.x,0,7),h=e.reduced?0:Math.max(0,e.x-8),d=e.reduced?0:1-xl(e.age??.45,0,.45),p=Df(dn(s.yaw,40,r)-6*c),g=dn(s.radius,20,r)+7.4*c+.71*a-.8*f+.72*h+.32*d,m=dn(s.focusX,4.15,r)-(1.04+.2*r)*f+(.38-.18*r)*h-(e.reduced?.19*r:0),u=dn(s.focusY,-3.12,r)-1.57*c,A=e.reduced?0:si.clamp(e.z,-3,3)*.085;n.position.set(m-g*Math.sin(p),dn(s.height,.48,r)+4.26*c+a*.33+.145*d,A+g*Math.cos(p)),n.lookAt(m,u,A);let T=dn(18.5,22.1,r),I=2*Math.atan(T/(2*g*t)),y=si.radToDeg(Math.max(Df(s.fov),I));(n.aspect!==t||n.fov!==y||n.far!==8e3)&&(n.fov=y,n.aspect=t,n.near=.35,n.far=8e3,n.updateProjectionMatrix()),n.updateMatrixWorld()}function hu(n,e){let t=n.name==="Stainless";n.onBeforeCompile=i=>{Object.assign(i.uniforms,e);let s=`varying vec3 vMast;
`;i.vertexShader=s+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMast = (modelMatrix * vec4(position,1.)).xyz;`),i.fragmentShader=(t?Ml:"")+s+`uniform vec3 lamp; uniform float transmitted,night;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eyeRay = normalize(vViewPosition);
      vec3 N = inverseTransformDirection(normal,viewMatrix);
      vec3 R = inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
      float incidence = clamp(dot(normal,eyeRay),0.,1.);
      float fresnel = pow(1.-incidence,3.);
      float golden = smoothstep(.05,.32,diffuseColor.r-diffuseColor.b);
      float warmEdge = pow(max(0.,1.-abs(dot(N,lamp)+.075)),12.);
      float horizon = exp(-abs(R.y-.115)*13.);
      vec3 brass = vec3(1.,.60,.19);
      float edge = (warmEdge * (.21+.79*fresnel) + .28*horizon) * (.32+.68*transmitted);
      outgoingLight += brass * edge * (.031+.67*golden);
      ${t?`
        float y = vMast.y;
        // Winged tower axis is 5.5 m back from the jaw. The deck meshes
        // have their own shaded plinths, outside this lantern treatment.
        if (vMast.x < -2.45 || (vMast.x < 1. && y < -4.35)) {
          float band = smoothstep(-4.34,-4.15,y)*(1.-smoothstep(-1.87,-1.77,y));
          float panel = smoothstep(.18,.51,N.y)*band;
          float sky = smoothstep(-4.26,-1.81,y);
          vec3 hood = mix(vec3(.36,.46,.59),vec3(1.12,1.24,1.32),sky);
          outgoingLight *= mix(vec3(1.),hood,panel);
          float under = y > -1.59 ? -.185-y : y > -7. ? -4.68-y : -7.69-y;
          float glass = step(0.,under)*(1.-smoothstep(1.23,1.34,under));
          float cavity = exp(-max(0.,under)*5.5)*glass;
          outgoingLight *= (1.-.54*cavity);
          float lower = smoothstep(0.,1.42,under);
          float reflection = exp(-abs(under-.57+.15*R.x)*5.);
          outgoingLight += glass * (vec3(.068,.11,.148) * reflection *
             (.44+.56*transmitted) * (1.-golden) + brass*golden*(.082+.36*night));
          outgoingLight *= 1.-glass*lower*.19;
          float finish = max(panel*.81,glass*.47)*(1.-golden);
          if (finish > 0.) outgoingLight = reflectHull(outgoingLight,vMast,R,finish,night);
          outgoingLight += brass * (.035+.38*night)*golden;
        } else if (y < -3.7) {
          // The gondola's substantially warmer glass catches the last light.
          outgoingLight += brass * golden * (.17+.56*night);
        }
      `:`
        // Contact shade underneath the drum housing and the operator's boots.
        if (abs(vMast.y+1.6)<.04) {
          vec2 d = max(abs(vMast.xz-vec2(-1.61,1.25))-vec2(.8,.91),vec2(0.));
          float plinth = exp(-10.*length(d));
          float boots = exp(-6.*length(vMast.xz-vec2(-2.72,1.62)));
          outgoingLight *= 1.-.65*max(plinth,boots);
        }
        outgoingLight += brass * golden * (.075+.18*night) * (.22+fresnel);
      `}
      #include <opaque_fragment>
    `)},n.customProgramCacheKey=()=>t?"lantern":"fittings"}function du(n,e){let t=new Set;n.traverse(i=>{if(i instanceof Fe){i.castShadow=i.name!=="Limestone",i.receiveShadow=!0;for(let s of Array.isArray(i.material)?i.material:[i.material])!(s instanceof ei)||t.has(s)||(t.add(s),s.name==="Stainless"||s.name==="Brass"||s.name==="Gunmetal"?hu(s,e):s.name==="Canvas"?(s.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=El+`varying vec3 vReturn; uniform vec3 lamp; uniform float blueSky,night;
`+r.vertexShader.replace("#include <begin_vertex>",`
            #include <begin_vertex>
            vec3 toCamera = cameraPosition - (modelMatrix*vec4(position,1.)).xyz;
            vReturn = wovenLight(color.rgb,normalize(mat3(modelMatrix)*normal),normalize(toCamera),lamp,night,blueSky);
          `),r.fragmentShader=`varying vec3 vReturn;
`+r.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += vReturn;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"woven cloth"):s.name==="DopeSilver"&&(s.metalness=.54,s.roughness=.285,s.envMapIntensity=1.24,s.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=`varying vec3 vCloth;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCloth = position;`),r.fragmentShader=yl+`varying vec3 vCloth; uniform vec3 lamp; uniform float transmitted,night;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            vec3 f = floor(vCloth*64.);
            vec3 p = fract(f*.1031);
            p += dot(p,p.yzx+33.33);
            float fibre = fract((p.x+p.y)*p.z)-.5;
            float blur = 1.-smoothstep(.018,.069,length(fwidth(vCloth)));
            float polish = sin(vCloth.x*1.8 + sin(vCloth.y*.83 + vCloth.z*.71));
            roughnessFactor += .024*polish + fibre*.086*blur;
            diffuseColor.rgb *= 1. + .058*fibre*blur;
          `).replace("#include <opaque_fragment>",`
            vec3 toEye = normalize(vViewPosition);
            vec3 toLight = mat3(viewMatrix) * lamp;
            vec3 skyRay = inverseTransformDirection(reflect(-toEye,normal),viewMatrix);
            float upper = smoothstep(-.37,.31,skyRay.y);
            float tangent = 1. - max(0.,dot(normal,toEye));
            float scatter = pow(tangent, 2.);
            float seam = pow(tangent, 8.);
            float arc = dot(normal,toLight);
            float angular = length(toEye + toLight);
            float corona = exp(-angular*6.0);
            // A narrow reflected amber horizon separates the cool, street-lit
            // underside of the canvas from the much brighter skylight above.
            outgoingLight *= mix(vec3(.48,.56,.72),vec3(1.04,1.06,1.08),upper);
            outgoingLight += vec3(.66,.29,.064) * exp(-abs(skyRay.y-.094)*12.) *
              (.17+.83*transmitted) * (.9-.56*night);
            outgoingLight = reflectBank(outgoingLight, skyRay, lamp, night);
            float kiss = pow(max(0., 1.-abs(arc+.09)), 8.) * (.2+.8*scatter);
            outgoingLight += vec3(1.,.51,.15) * (.73-.22*night) *
              (kiss + (1.4*scatter + 11.*seam)*corona) * (.25+.75*transmitted);
            outgoingLight += vec3(1.,.35,.073) * exp(-angular*15.) * (.27+1.3*transmitted);
            #include <opaque_fragment>
          `)},s.customProgramCacheKey=()=>"doped fabric"))}})}function pu(n,e,t,i=tr){e.outputColorSpace=Tt,e.toneMapping=zr,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Zn;let s=lu(),r=new vn(16765082,4.45),o=new Pr(13954047,8557745,.93),l=new vn(16769210,1.22);l.position.set(-7,6,3),r.castShadow=!0,r.target.position.set(-1,-1,0);let a=t?512:1024;r.shadow.mapSize.set(a,a);let c=r.shadow.camera;Object.assign(c,{left:-9,right:9,bottom:-10,top:8,near:.5,far:70}),c.updateProjectionMatrix(),r.shadow.bias=-105e-6,r.shadow.normalBias=.024,r.shadow.radius=1.55;let f=kf(i),h=Math.atan2(f.z,f.x),d=e.extensions.has("EXT_color_buffer_float")?au(f):null;n.environment=d;let p=new yr(15253404,46e-5);n.fog=p,n.add(r,r.target,o,l,s.sky);let g=s.uniforms,m=new Qe,u={lamp:g.uSun,transmitted:g.uVisible,night:g.uDusk,blueSky:g.uBlue,shipFrame:{value:m},cargo:{value:new Qe(0,0,0,0)}},A=-1;return{rim:u,setBudget(T){let I=T>=2?a/2:a;r.shadow.mapSize.set(I,I)},update(T,I,y,x,S){A!==T.aspect&&(g.uSun.value.copy(kf(i,T.aspect)),n.environmentRotation.y=h-Math.atan2(g.uSun.value.z,g.uSun.value.x),r.position.copy(g.uSun.value).multiplyScalar(32).add(r.target.position),A=T.aspect),m.set(I[0],I[2],Math.cos(y),-Math.sin(y));let v=S===2,E=S===3,R=no(T.position,g.uSun.value,I,y);return g.uVisible.value=R,g.uTime.value=x,g.uBlue.value=Number(v),g.uDusk.value=Number(E),n.environmentIntensity=(E?.29:.59)*(.63+.37*R),o.color.setHex(E?10007551:v?9751295:11062527),o.intensity=(E?.86:.99)*(d?1:1.8),r.color.setHex(E?16752474:v?16772302:16759141),r.intensity=E?2.7:v?3.3:6.4,l.color.setHex(v?10800895:E?16757618:16766109),l.intensity=(E?1.32:1.68)*(.35+.65*R),p.color.setHex(E?12482915:v?14082026:16041630),R},dispose(){n.environment=null,d?.dispose(),s.dispose(),r.shadow.dispose()}}}function uu(n,e,t,i,s,r){r?(n.position.set(...r.position),n.lookAt(...r.target),n.fov=r.fov,n.aspect=r.aspect,n.updateProjectionMatrix(),n.updateMatrixWorld()):fu(n,{x:e.nose[0],z:e.nose[2],age:e.tick/120,reduced:t,sinceGraze:e.grazeTick===null?-1:(e.tick-e.grazeTick)/120,sinceCatch:e.lockTick===null?-1:(e.tick-e.lockTick)/120},i,s)}function Au(n,e,t,i=tr){let s=new Mr,r=new yt(40,16/9,.35,8e3),o=r.clone(),l=new rl({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),a=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<=500,c=pu(s,l,a,i),f=ou();du(e.root,c.rim);let h=Qp(e.root,c.rim.lamp.value,c.rim.cargo.value),d=iu(e.root,c.rim);s.add(t.root,e.root,f.mesh);let p=l.extensions.has("EXT_color_buffer_float")&&l.getContext().getContextAttributes()?.antialias?Wp():null,g=["Jaw","NoseEye","BagA","BagB","Drum","Flag","Hoist"],m=g.map(V=>e.root.getObjectByName(V)),u=g.map(V=>new J(...jr[V])),A=new J;l.info.autoReset=!1;let T=1,I=1,y=1,x=0,S=0,v=!1,E=new URLSearchParams(location.search).get("qa")==="1",R=!E&&Tl(l.getContext()),B=su(a,R);E||document.addEventListener("visibilitychange",B.clear);function N(V=B.tier){let C=ru(a,T,I,y,V);c.setBudget(V);let U=Math.max(1,Math.round(T*C)),H=Math.max(1,Math.round(I*C));(U!==n.width||H!==n.height)&&l.setSize(U,H,!1)}function b(V,C,U,H=!1){uu(r,V,C,T/I,i,U);let K=B.tier===3&&(!H||R);t.root.userData.lowCost=K,l.shadowMap.enabled=!K,d.set(K),e.update(V,C),t.root.userData.sunlight=c.update(r,V.nose,V.yaw,C?0:V.tick/120,V.dispatch),h(V.nose,V.yaw),t.update(V,C);for(let $=0;$<m.length;$++)m[$]?m[$].getWorldPosition(u[$]):g[$]==="NoseEye"&&u[$].set(...V.nose);f.update(V,C,u[0],u[1],K&&!H),l.info.reset(),K&&p?.begin(l),l.render(s,r),K&&p?.end(l),x=l.info.render.calls,S=l.info.render.triangles}return{async prepare(V,C){if(!R)return;let U=l.getContext();await Zp(U,n,()=>b(V,!1),C)},resize(V,C,U){B.clear(),T=Math.max(1,V),I=Math.max(1,C),y=Math.max(.5,U||1),N(),v=!1},pose(V,C){uu(o,V,C,T/I,i);let U=o.getWorldDirection(A).multiplyScalar(20).add(o.position);return{position:o.position.toArray(),target:U.toArray(),fov:o.fov,aspect:o.aspect}},render(V,C,U){v&&(N(),v=!1),!E&&!document.hidden&&B.sample(performance.now(),V.tick)&&N(),b(V,C,U)},photo(V,C,U){let H=document.createElement("canvas"),K=U?.aspect??T/I;H.width=Math.round(1440*Math.min(1,K)),H.height=Math.round(1440/Math.max(1,K));let $=H.getContext("2d",{alpha:!1});if(!$)throw new Error("Cannot allocate photograph");return R&&B.tier===3?(l.setSize(Math.round(768*Math.min(1,K)),Math.round(768/Math.max(1,K)),!1),v=!0):Math.abs(K-T/I)>1e-6?(l.setSize(H.width,H.height,!1),v=!0):(B.tier>0||v)&&(N(0),v=B.tier>0),c.setBudget(0),b(V,C,U,!0),$.drawImage(n,0,0,H.width,H.height),H},metrics(){let V={};return g.forEach((C,U)=>{A.copy(u[U]).project(r),V[C]={x:(A.x+1)*T/2,y:(1-A.y)*I/2,visible:Math.abs(A.x)<=1&&Math.abs(A.y)<=1&&Math.abs(A.z)<=1}}),{anchors:V,calls:x,triangles:S,width:n.width,height:n.height,quality:(a?"mobile":"desktop")+["","-82","-67","-lean"][B.tier]}},dispose(){document.removeEventListener("visibilitychange",B.clear),s.remove(e.root,t.root,f.mesh),p?.dispose(),d.dispose(),f.dispose(),c.dispose(),l.dispose()}}}var so=19310930,Rl={1:{gusts:[[240,139,1]],period:0,haul:3.1,approach:1,governAt:2.2,across:4.8,resistance:7.8},2:{gusts:[[204,108,-1],[312,101,.97]],period:530,haul:3.1,approach:1.16,governAt:2.1,across:6.8,resistance:7.4},3:{gusts:[[270,134,1]],period:455,haul:2.85,approach:1.68,governAt:1.8,across:6,resistance:9}};function gu(n,e){let{gusts:t,period:i}=Rl[n],s=ns[n]*120+84,r=[],o=e;function l(){return o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296}for(let c=0;c<s;c+=i||s){let f=e===so?0:Math.round((l()-.5)*44),h=e===so?1:(.91+.09*l())*(l()<.5?-1:1);for(let[d,p,g]of t)r.push([c+f+d,p,h*g])}function a(c){for(let[f,h,d]of r){if(f>c)break;let p=c-f;if(p<h)return d*Math.min(1,(p+1)/17,(h-p)/43)}return 0}return{wind:a,onset:c=>r.some(([f])=>f===c)}}var Pn=.9;function $f(n,e,t,i){return t||i>=Pn?"delivery":i<.85&&e<=ns[n]*120*.75?"gold":"clean"}var Eu="empire-state-1931/bests",_u=1,mu={delivery:1,clean:2,gold:3};function HE(n,e){return n.stamp?e?.stamp?n.stamp!==e.stamp?mu[n.stamp]>mu[e.stamp]:n.peakLoad!==e.peakLoad?n.peakLoad<e.peakLoad:n.tick<e.tick:!0:!1}function Xf(n){return n[1]?.stamp?n[2]?.stamp?3:2:1}function Yf(n,e){if(!HE(e,n[e.dispatch]))return n;let t=Object.freeze({...n,[e.dispatch]:e});try{localStorage.setItem(Eu,JSON.stringify({version:_u,bests:t}))}catch{}return t}function qE(n,e){return!!n&&n.dispatch===e&&n.failure===null&&Number.isSafeInteger(n.seed)&&Number.isSafeInteger(n.tick)&&n.tick>0&&n.tick<=ns[e]*120&&Number.isSafeInteger(n.photoTick)&&n.photoTick>n.tick&&Number.isSafeInteger(n.grazes)&&n.grazes>=0&&Number.isFinite(n.peakLoad)&&n.peakLoad>=0&&Number.isFinite(n.closest)&&n.closest>=0&&n.warned===n.peakLoad>=Pn&&n.stamp===$f(e,n.tick,n.grazes,n.peakLoad)}function Qf(){let n={};try{let e=JSON.parse(localStorage.getItem(Eu)??"null");if(e?.version===_u)for(let t of[1,2,3]){let i=e.bests?.[t];if(!qE(i,t))break;n[t]=Object.freeze(i)}}catch{}return Object.freeze(n)}var Kt=1/120,ir=16,DE=34,kE=5.8,$E=14,yu=10,XE=3.1,Zf=42,Mu=.6*120,Wf=6,Tu=4,jf=.06,YE=.18,eh=ss[0]+.02;function nr(n,e,t){return Math.min(t,Math.max(e,n))}function oo(n){let e=nr(n,0,1);return e*e*(3-2*e)}var vl=class{cx=ss[0];cz=ss[2];vx=-.32;vz=.12;omega=.008;reset=0;brakeHeat=0;spanwise=0;x=ss[0];z=ss[2];yaw=0;distance=ss[0];closing=-this.vx;length=eh;speed=0;load=0;updateEye(){let e=Math.sin(this.yaw),t=Math.cos(this.yaw);this.x=this.cx+ir*(1-t),this.z=this.cz+ir*e,this.distance=Math.sqrt(this.x*this.x+this.z*this.z),this.closing=-(this.vx+ir*e*this.omega),this.spanwise=this.vz+ir*t*this.omega}tension(){let e=this.distance-this.length;if(e<=0)return 0;let t=(this.z*this.spanwise-this.x*this.closing)/this.distance;return Math.max(0,DE*e+kE*(t+this.speed))}winch(e,t){let{haul:i,approach:s,governAt:r}=Rl[e];if(t&&!this.reset){let o=s+(i-s)*nr((this.length-.28)/r,0,1);this.speed+=nr(o-this.speed,-12*Kt,5*Kt)}else{let o=.3+2.8*nr((this.distance-this.length+.05)*5,0,1),l=this.reset?-4:-o;this.speed+=nr(l-this.speed,-38*Kt,5*Kt)}this.length=nr(this.length-this.speed*Kt,0,yu),(this.length===0||this.length===yu)&&(this.speed=0)}settled(){return this.x<=.51*1&&Math.abs(this.z)<.65*1&&this.closing>=0&&this.closing**2+this.spanwise**2<(1.5*1)**2&&Math.abs(this.yaw)<=8*Math.PI/180}advance(e,t,i){let{across:s,resistance:r}=Rl[e];this.reset&&this.reset--,!t&&this.speed>0&&!this.reset&&this.brakeHeat>Wf&&(this.reset=Math.min(Mu,Math.ceil((this.brakeHeat-Wf)*Tu))),this.winch(e,t);let o=this.tension()/this.distance,l=-o*this.x,a=-o*this.z,c=Math.sin(this.yaw)*l+Math.cos(this.yaw)*a,f=Math.abs(i)*(2-r*this.vx);this.vx+=(l+1.5-1.25*this.vx+f)*Kt,this.vz+=(a+s*i-2.5*this.cz-(t?1.2:2.3)*this.vz)*Kt,this.omega+=(1.4*c/ir+.165*i-3.1*this.yaw-(t?1.9:2.75)*this.omega)*Kt,this.cx+=this.vx*Kt,this.cz+=this.vz*Kt,this.yaw+=this.omega*Kt,this.updateEye();let h=this.x<=YE&&this.closing>0&&!this.reset&&!this.settled();if(h&&(this.vx=Math.max(1.8,this.closing*.75),this.reset=62),this.x<jf&&(this.cx+=jf-this.x,this.vx=Math.max(this.vx,-ir*Math.sin(this.yaw)*this.omega)),(h||this.x<jf)&&this.updateEye(),this.load=this.tension()/$E,e!==1){let d=this.speed>0?Math.max(0,this.load-Pn):0;this.brakeHeat=Math.min(Wf+Mu/Tu,this.brakeHeat*.999+d)}return h}seat(e){let t=e<=Zf?(1-oo(e/Zf))/(1-oo((e-1)/Zf)):0;this.closing=this.x*(1-t)*120,this.speed=Math.min(XE,this.length*(1-t)*120),this.x*=t,this.z*=t,this.yaw*=t,this.distance*=t,this.length=Math.max(0,this.length-this.speed*Kt),this.load=0}flyBy(){this.load=0,this.vx+=(3-this.vx)*4*Kt,this.cx+=this.vx*Kt,this.cz+=this.vz*Kt,this.yaw+=this.omega*Kt,this.updateEye(),this.speed=0}};var Su=64,Ru=133,vu=100,WE=30;function jE(n,e){if(n!==1&&n!==2&&n!==3)throw new RangeError("Unknown dispatch");if(!Number.isSafeInteger(e)||e<0||e>4294967295)throw new RangeError("Invalid seed")}function sr(n,e=so){jE(n,e);let t=ns[n]*120,i=new vl,{wind:s,onset:r}=gu(n,e),o=[],l=Object.freeze([]),a=0,c=!1,f="approach",h=0,d=0,p=0,g=0,m=!1,u=null,A=null,T=0,I=0,y=null,x=null,S=null;function v(U){l=Object.freeze([...l,Object.freeze({tick:a,type:U})])}function E(){return Object.freeze({dispatch:n,seed:e,tick:a,phase:f,held:c,secondsLeft:(t-(S?.tick??A??a))/120,nose:Object.freeze([i.x,0,i.z]),yaw:i.yaw,distance:i.distance,closingSpeed:i.closing,wind:s(a),cueWind:s(a+84),paidLength:i.length,drumAngle:(eh-i.length)/.36,drumSpeed:i.speed/.36,load:i.load,warning:m,overloadTicks:p,grazeTick:u,lockTick:A,bagA:T,bagB:I,result:S})}let R=E(),B=R;function N(U){y=a,S=Object.freeze({dispatch:n,seed:e,failure:U,tick:A??a,stamp:A===null?null:$f(n,A,h,g),photoTick:U?B.tick:a,closest:B.distance,peakLoad:g,grazes:h,warned:g>=Pn}),v("shutter")}function b(U){U!==c&&(c=U,o.push(Object.freeze({tick:a,held:c}))),r(a+84)&&v("gustCue"),r(a)&&v("gust"),i.advance(n,c,s(a))&&(u=a,h++,v("graze")),g=Math.max(g,i.load),i.load>=Pn&&!m&&v("warning"),m=i.load>=Pn,p=i.load>=1?p+1:0,d=i.settled()?d+1:0,p>=42?(f="failed",v("break"),N("break")):d>=24?(A=a,f="hoist",v("lock")):a>=t&&(f="failed",v("timeout"),N("timeout"))}function V(){if(c=m=!1,p=0,A!==null){let U=a-A;i.seat(U),U===Su&&v("bagA"),U===Ru&&v("bagB"),T=oo((U-Su)/vu),I=oo((U-Ru)/vu),!S&&T>.45&&I>.45&&N(null)}else i.flyBy();y!==null&&a===y+WE&&(f="paper",v("paper"))}function C(U){a++;let H=f==="approach";return H?b(U):f!=="paper"&&V(),R=E(),H&&f!=="failed"&&R.distance<B.distance&&(B=R),y===a&&(x=S?.failure?B:R),R}return{step:C,snapshot:()=>R,events:()=>l,photoSnapshot:()=>x,replay:U=>Object.freeze({contract:1,build:U,dispatch:n,seed:e,edges:Object.freeze(o.slice())})}}function Ol(n,e){let t=0,i=n.length;for(;t<i;){let s=t+i>>>1;n[s].tick<=e?t=s+1:i=s}return t>0&&n[t-1].held}function Iu(n,e){if(n.contract!==1)throw new RangeError("Unsupported replay contract");if(!Number.isSafeInteger(e)||e<0)throw new RangeError("Invalid replay tick");let t=sr(n.dispatch,n.seed),i=0;for(let s of n.edges){if(!Number.isSafeInteger(s.tick)||s.tick<=i||typeof s.held!="boolean")throw new RangeError("Invalid replay edge");i=s.tick}for(let s=1;s<=e;s++)t.step(Ol(n.edges,s));return t}function Ou(n){return{contract:1,build:n,dispatch:1,seed:so,edges:[{tick:1,held:!0},{tick:228,held:!1},{tick:495,held:!0}]}}function bu(n,e,t,i){let s=new AbortController,r={signal:s.signal},o=i?.pointer,l=i?.key,a=i?.latched??!1,c=()=>o!==void 0||l!==void 0||a,f=c();function h(u){try{n.setPointerCapture(u)}catch{}}function d(){let u=c();u!==f&&(f=u,n.setAttribute("aria-pressed",String(u)),e(u))}function p(){let u=o;o=l=void 0,a=!1,u!==void 0&&n.hasPointerCapture(u)&&n.releasePointerCapture(u),d()}function g(){p(),t()}function m(u){u.pointerId===o&&(o=void 0,d())}return n.addEventListener("pointerdown",u=>{!u.isPrimary||u.button!==0||o!==void 0||n.disabled||document.hidden||(u.preventDefault(),o=u.pointerId,a=!1,h(o),d(),n.focus({preventScroll:!0}))},r),window.addEventListener("pointerup",m,r),window.addEventListener("pointercancel",m,r),window.addEventListener("pointermove",u=>{u.buttons&1||m(u)},r),n.addEventListener("lostpointercapture",m,r),n.addEventListener("contextmenu",u=>u.preventDefault(),r),window.addEventListener("keydown",u=>{if(n.disabled||document.hidden||u.defaultPrevented||u.altKey||u.ctrlKey||u.metaKey||u.isComposing)return;let A=u.target===n;!A&&u.target!==document.body&&u.target!==document.documentElement||u.code!=="Space"&&!(A&&u.code==="Enter")||(u.preventDefault(),!(u.repeat||l!==void 0)&&(l=u.code,a=!1,d()))},r),window.addEventListener("keyup",u=>{u.code===l&&(u.preventDefault(),l=void 0,d())},r),n.addEventListener("click",u=>{u.detail===0&&!n.disabled&&!document.hidden&&(a=!a,d())},r),window.addEventListener("blur",g,r),window.addEventListener("pagehide",g,r),document.addEventListener("visibilitychange",()=>{document.hidden&&g()},r),n.setAttribute("aria-pressed",String(f)),o!==void 0&&h(o),f&&n.focus({preventScroll:!0}),{take(){s.abort();let u={pointer:o,key:l,latched:a};return o=l=void 0,f=a=!1,n.setAttribute("aria-pressed","false"),u},release:p,dispose(){s.abort(),p()}}}var bl={1:"The 13th Pass",2:"East River Reversal",3:"Last Post"},ao="In 1931, a blimp made twelve passes at the Empire State Building. The mail stayed behind. A cameraman staged the pickup. You got one more pass.",lo="Alternate history \xB7 Played in 3D";function Bl(n){let e=bl[n.dispatch],t=n.grazes>0||n.closest<=2,i=n.failure==="break",s=n.stamp?{1:"MAIL LEAVES THE MAST",2:"CROSSWIND BEATEN",3:"LAST POST ALOFT"}[n.dispatch]:i?"LINE SLIPS AT THE MAST":t?"SO CLOSE ABOVE FIFTH AVENUE":"MAIL MISSES THE BOAT",r=n.dispatch===3&&(n.grazes>0||!i&&t),o=n.stamp?"":r?"Let it swing. Release on \u201CFast approach.\u201D":i?"Ease off when the flag snaps.":n.grazes?"Slow the nose before it reaches the jaws.":"Reel in while the flag hangs loose.",l=n.stamp?"Two bags aloft above Fifth Avenue.":"The mail waits on the roof.",a=n.stamp||(i?"Line slip":"Time up"),c=(n.peakLoad*100).toFixed(1),f=[85,90,100].find(m=>n.peakLoad<m/100&&c===m+".0"),h=(f?"<"+f:c)+"%",d=(n.tick/120).toFixed(2)+" s",p=n.closest.toFixed(2)+" m",g=n.stamp?`Locked in ${d} \xB7 Peak load ${h}`:`Closest ${p} \xB7 Peak load ${h}`;return{title:e,headline:s,correction:o,caption:l,stamp:a,load:h,time:d,gap:p,readings:g}}function Bu(n,e){if(n.phase==="hoist")return"Locked \xB7 Lifting mail";if(n.phase==="failed")return n.result?.failure==="break"?"Line slipped":"Time up";if(n.warning||n.overloadTicks)return"Ease off";if(n.grazeTick!==null&&n.tick-n.grazeTick<80)return"Swing back \xB7 Try again";if(n.dispatch===3&&n.nose[0]<=2.4&&n.closingSpeed>1.5)return"Ease off \xB7 Fast approach";if(n.cueWind!==0||Math.abs(n.wind)>.1)return"Ease off";let t=n.dispatch===2?n.paidLength-n.distance>.75:Math.abs(n.nose[2])>1.4;return!n.held&&t?"Ease \xB7 Let it swing":e?"Reel in":"Hold to reel \xB7 Release to ease"}function Cu(n){return n.overloadTicks>0?"Overload":n.warning?"High load":n.phase==="approach"&&n.dispatch>1&&(n.grazeTick===null||n.tick-n.grazeTick>=84)&&n.drumSpeed*.36<-3.15?"Brake slipping":"Load"}function Vu(n){return Math.max(0,Math.min(1.2,n))*200-120}function Nu(n){let e=Math.round(n*100);return(e===85||e===90||e===100)&&n<e/100?e-1:e}function Uu(){let n=[];for(let e=0;e<=24;e++){if(e>=17&&e<20)continue;let t=e%5===0;n.push(`<path d="M0 -54v${t?12:6}" stroke="${e>=20?"#fff2d5":"#251d17"}"
      stroke-width="${t?3.4:2}" transform="rotate(${e*10-120})"/>`)}return`<svg viewBox="-74 -74 148 148" class="winch-dial" aria-hidden="true">
    <defs>
      <linearGradient id="bezel" x2=".48" y2="1">
        <stop stop-color="#593210"/><stop offset=".15" stop-color="#ffe6a6"/>
        <stop offset=".22" stop-color="#fff6d8"/><stop offset=".29" stop-color="#cd9140"/>
        <stop offset=".50" stop-color="#8c501e"/><stop offset=".66" stop-color="#edbd73"/>
        <stop offset=".77" stop-color="#6b3615"/><stop offset=".91" stop-color="#3c2214"/>
        <stop offset="1" stop-color="#cb8540"/>
      </linearGradient>
      <linearGradient id="lip" href="#bezel" x1=".45" y1="1" x2="0" y2="0"/>
      <radialGradient id="enamel" cx=".54" cy=".57" r=".56">
        <stop stop-color="#fff9e4"/><stop offset=".74" stop-color="#f1e0ba"/>
        <stop offset=".93" stop-color="#dec291"/><stop offset="1" stop-color="#86603b"/>
      </radialGradient>
    </defs>
    <circle r="72" fill="url(#bezel)" stroke="#28190e" stroke-width="3"/>
    <circle r="67" fill="url(#lip)" stroke="#613914" stroke-width="1.5"/>
    <path d="M-59 -37l5 1m-3 -4 2 1M34 60l-1 -3M47 51l-3 -2" stroke="#482308" stroke-width="1.5" opacity=".65"/>
    <path d="M-59 -36l5 1M33 60l-1 -3M46 51l-3 -2" stroke="#ffedb2" opacity=".8"/>
    <circle r="64" fill="#332119" stroke="#ffe3a6" stroke-width="1"/>
    <circle r="60" fill="url(#enamel)"/>
    <path d="M-4 -56H4L0 -43Z" fill="#dd8f1d" stroke="#713d12" stroke-width="1.5" transform="rotate(50)"/>
    <path d="M44.17 -25.5A51 51 0 0 1 50.23 -8.86" fill="none" stroke="#b2351a" stroke-dasharray="6 5.8" stroke-width="10"/>
    <path d="M50.23 -8.86A51 51 0 0 1 44.17 25.5" fill="none" stroke="#952311" stroke-width="12"/>
    ${n.join("")}
    <g text-anchor="middle" fill="#251d17" font-size="18">
      <text x="-30" y="23">0</text><text x="-11" y="-25">50</text><text x="29" y="1">100</text>
      <text y="45" font-size="15" letter-spacing="1">LOAD</text>
    </g>
    <path d="M-32 39h10m44 0h10" stroke="#906333" stroke-width="2"/>
    <use href="#winch-hand" x="2" y="3" fill="#5b370f" opacity=".4"/>
    <g fill="#cc371b" stroke="#50180e" stroke-width="1.6">
      <g id="winch-hand" class="winch-needle" transform="rotate(-120)">
        <path d="M0 -54L4 -6V10L6 13V17Q0 19 -6 17V13L-4 10V-6Z"/>
      </g>
    </g>
    <circle r="10" fill="url(#bezel)" stroke="#291c0e" stroke-width="2"/>
    <circle r="6.5" fill="url(#lip)" stroke="#72471f"/>
    <path d="M-5 2L5 -2" stroke="#321e11" stroke-width="2"/>
  </svg>`}var ih=new Float32Array(64),nh=new Float32Array(64);for(let n=0;n<64;++n){let e=((n&7)+.19)*Math.PI/4,t=((n>>3)+.37)*Math.PI/4;ih[n]=Math.cos(e+t)+Math.cos(e-t),nh[n]=Math.cos(2*e)+Math.cos(2*t)}for(let n of[ih,nh]){let e=n.slice().sort();for(let t=0;t<n.length;t++)n[t]=(e.indexOf(n[t])+.5)/64}function co(n){return Math.min(1,Math.max(0,n))}function Pu(n,e,t,i,s,r){let o=r?i-.39*i*(1-i):i,l=.3*o+.7*co((o-ih[t])*5+.5),a=.28*s+.72*co((s-nh[t])*6+.5);n[e]=28+(215-73*a)*(1-l),n[e+1]=31+(196-179*a)*(1-l),n[e+2]=30+(164-151*a)*(1-l),n[e+3]=255}var rr;function e_(n){if(rr?.dusk===n)return rr.words;let e=rr?new Uint8ClampedArray(rr.words.buffer):new Uint8ClampedArray(5101*32*4);for(let t=0;t<=5100;++t){let i=co((228-t/20)/199);for(let s=0;s<32;++s)Pu(e,(t*32+s)*4,s,i,0,n)}return rr={dusk:n,words:new Uint32Array(e.buffer)},rr.words}function Fu(n,e=!1){let{width:t,height:i,data:s}=n,r=e_(e),o=s.byteOffset%4?null:new Uint32Array(s.buffer,s.byteOffset,t*i);for(let l=0,a=0;l<i;l++){let c=(l&3)<<3|l&4;for(let f=0;f<t;f++,a+=4){let h=s[a],d=s[a+1],p=s[a+2],g=c^f&7,m=h-Math.max(d,p)-28;if(o&&m<=0)o[a>>>2]=r[5*h+13*d+2*p<<5|g];else{let u=co(m/90),A=co((228-(.25*h+.65*d+.1*p))/199-.44*u);Pu(s,a,g,A,u,e)}}}}var oi="#1c1f1e",yi="#a83026",t_="#f3e3c2",fo='"Source Serif 4", Georgia, serif',i_='"Barlow Condensed", "Arial Narrow", sans-serif',rh=1440,sh=1312;function Ju(){return Promise.allSettled([document.fonts.load('700 128px "Source Serif 4"'),document.fonts.load('400 36px "Source Serif 4"'),document.fonts.load('600 32px "Barlow Condensed"')])}function n_(n){let e=document.createElement("canvas");e.width=e.height=192;let t=e.getContext("2d"),i=t.createImageData(192,192),s=19310930;for(let r=0;r<i.data.length;r+=4){s=Math.imul(1664525,s)+1013904223>>>0;let o=s&128?252:66;i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=s>>>28}t.putImageData(i,0,0),n.fillStyle=n.createPattern(e,"repeat"),n.fillRect(0,0,rh,n.canvas.height)}function wu(n,e,t={}){let i=document.createElement("canvas"),s=e.width/e.height;if(!Number.isFinite(s)||s<=0)throw Error("Empty photograph");let r=s<.75,o=r?1200:Math.round(sh/s),l=r?Math.round(o*s):sh;i.width=rh,i.height=o+862,i.dataset.paper=String(n.photoTick),i.dataset.dispatch=String(n.dispatch);let{title:a,headline:c,caption:f,stamp:h,load:d,time:p,gap:g,readings:m}=Bl(n);i.setAttribute("role","img"),i.setAttribute("aria-label",`The Evening Dispatch. New York, September 30, 1931. ${c}. ${f} ${a}, ${h}. ${m}. ${lo}.`);let u=i.getContext("2d",{alpha:!1,willReadFrequently:!0});function A(v,E,R,B=2,N=oi){u.fillStyle=N,u.fillRect(v,E,R,B)}function T(v,E,R,B,N=sh,b=oi,V="center",C=0){u.textAlign=V,u.font=B,u.fillStyle=b,u.letterSpacing=C+"px",u.fillText(v,E,R,N)}function I(v,E,R,B,N,b=oi,V="center",C=2){T(v,E,R,"600 "+B+"px "+i_,N,b,V,C)}A(0,0,rh,i.height,t_),I("LATE EDITION",60,66,32,215,yi,"left",4),I("TWO CENTS",1380,66,32,215,yi,"right",4),u.strokeStyle=yi,u.lineWidth=4,u.strokeRect(695,40,50,32),u.stroke(new Path2D("M696 41L720 58L744 41"));for(let v of[-1,1]){u.save(),u.translate(720,56),u.scale(v,1);for(let E=0;E<3;E++)A(34,E*10-13,54-12*E,6,yi);A(108,-2,315,3,yi),u.restore()}T("The Evening Dispatch",720,179,"700 142px "+fo,1330,oi,"center",-5),A(58,213,1324,5),I("VOL. I",62,253,28,150,oi,"left"),I("NEW YORK, WEDNESDAY, SEPTEMBER 30, 1931",720,253,34,940,oi,"center",3),I("NO. 13",1378,253,28,150,oi,"right"),A(58,265,1324),u.strokeStyle=oi,u.lineWidth=4,u.strokeRect(60,280,l+8,o+8),u.drawImage(e,64,284,l,o);try{let v=u.getImageData(64,284,l,o);Fu(v,n.dispatch===3),u.putImageData(v,64,284)}catch{u.save(),u.filter="grayscale(1) sepia(.28)",u.drawImage(e,64,284,l,o),u.restore()}if(r){let v=104+l,E=1376-v,R=v+E/2;I("FROM THE FILES",R,360,50,E,yi,"center",5),A(v,386,E,5),A(v,397,E);let B=Math.min(77,Math.round(E/9));u.font="400 "+B+"px "+fo,u.letterSpacing="0px";let N=[],b="";for(let U of ao.split(" "))u.measureText(b+U).width>E&&(N.push(b.trim()),b=""),b+=U+" ";N.push(b.trim());let V=Math.min(B*1.31,815/(N.length-1)),C=911-V*(N.length-1)/2;N.forEach((U,H)=>T(U,v,C+H*V,u.font,E,oi,"left")),A(v,1382,E,2),I("EMPIRE STATE  \xB7  1931",R,1444,40,E,oi,"center",3)}u.translate(0,284+o),I("DISPATCH 0"+n.dispatch+"   /   "+a.toUpperCase(),60,54,35,574,yi,"left",3),T(f,1380,54,"400 37px "+fo,702,oi,"right"),A(58,74,1324,3),I(c,720,223,183,1330,oi,"center",1),A(58,249,1324,6),A(58,260,1324),[n.stamp?["TIME TO LOCK",p]:["CLOSEST APPROACH",g],["PEAK LOAD",d],[n.stamp?"BAGS ALOFT":"GRAZES",n.stamp?"2":String(n.grazes)]].forEach(([v,E],R)=>{let B=230+R*344;R&&A(B-172,300,2,130),I(v,B,332,32,308,oi,"center",3),T(E,B,422,"700 87px "+fo,306)}),u.save(),u.translate(1234,366),u.rotate(-.115),u.strokeStyle=yi,u.lineWidth=7,u.strokeRect(-140,-71,280,142),u.lineWidth=2,u.strokeRect(-131,-62,262,124),I("AIR MAIL",0,-20,34,220,yi,"center",6),A(-108,-10,216,3,yi),I(h.toUpperCase(),0,43,64,240,yi),u.restore(),A(58,473,1324,4);let S=n.dispatch===3&&n.stamp?[1,2,3].map(v=>"0"+v+" "+(t[v]?.stamp||v===3&&n.stamp||"\u2014").toUpperCase()).join("   \xB7   "):"EMPIRE STATE, 1931   /   THE 13TH PASS";return I(S,60,532,36,685,oi,"left"),T(lo,1380,532,"700 39px "+fo,614,yi,"right"),u.resetTransform(),n_(u),i}function Gu(n,e){let t=document.createElement("canvas"),i=t.getContext("2d",{alpha:!1});if(!i||typeof ResizeObserver>"u"){n.replaceChildren(e);return}t.setAttribute("role","img"),t.setAttribute("aria-label",e.getAttribute("aria-label")||"");function s(o,l){let a=Math.min(1,devicePixelRatio*Math.min(o/e.width,l/e.height));if(!a)return;let c=Math.round(e.width*a),f=Math.round(e.height*a);c===t.width&&f===t.height||(t.width=c,t.height=f,t.style.width=c/devicePixelRatio+"px",i.imageSmoothingQuality="high",i.drawImage(e,0,0,c,f),e.hidden=!0,t.hidden=!1)}t.hidden=!0,n.replaceChildren(e,t);let r=new ResizeObserver(([o])=>{s(o.contentRect.width,o.contentRect.height)});return r.observe(n),()=>r.disconnect()}var ho=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`,s_=ho('<path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="on" d="M16 9q3 3 0 6m3-10q6 7 0 14"/><path class="off" d="m16 10 5 5m0-5-5 5"/>'),r_=ho('<circle cx="15" cy="12" r="6.5"/><path class="off" d="M2 8h3M1 12h3m-2 4h3"/><path class="on" d="M13.5 10v4m3-4v4"/>'),o_=ho('<path d="M3 10a9 9 0 1 1 1 8M3 4v6h6"/>'),a_=ho('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>'),l_=ho('<path d="M3 12h17M13 5l7 7-7 7"/>');function Yt(n,e){n.textContent!==e&&(n.textContent=e)}function Ku(n,e,t){let i=document.createElement("div");i.className="dispatch-ui",i.innerHTML=`
    <button id="winch" aria-pressed="false" aria-keyshortcuts="Space" aria-describedby="how-to"></button>
    <span class="sr-only" id="how-to">Hold the screen or Space to reel in. Release when the pennant snaps to ease the line. With a screen reader, activate to switch between reeling and easing.</span>
    <div class="folio"><span>EMPIRE STATE, 1931</span>The 13th Pass</div>
    <div class="entry"><span class="ornament"></span><b></b></div>
    <div class="instrument">
      ${Uu()}
      <div class="plate"><div class="readout"><span></span><time></time></div>
        <strong role="status"></strong>
      </div>
    </div>
    <section class="edition" aria-label="Front page and result" hidden>
      <div class="exposure"></div>
      <div class="outcome">
        <div class="ornament"></div>
        <h2 id="run-outcome"></h2>
        <div class="stats" id="run-stats"></div>
        <p class="advice" id="run-advice"></p>
        <div class="commands">
          <button id="next" aria-describedby="run-outcome run-stats run-advice">${l_}Next dispatch</button>
          <button id="retry" aria-describedby="run-outcome run-stats run-advice">${o_}Retry same wind</button>
          <button id="save">${a_}Save front page</button>
        </div>
        <div class="notice" role="status"></div>
        <details>
          <summary><span>Dispatches &amp; stamps</span><span class="compact">Run details</span></summary>
          <div class="compact">
            <div class="stats"></div>
            <p></p>
          </div>
          <nav aria-label="Practice a dispatch"></nav>
          <p>The line slips after 0.35 seconds at 100% load or more. A shorter spike can pass.</p>
          <p>Earn a delivery stamp for a catch. A clean catch has no graze or load warning. Warnings start at 90% load. Gold also needs at least 25% of the time left and a peak load below 85%.</p>
          <p>Best runs rank by stamp, then lower peak load, then faster time.</p>
          <p>${ao} <em>${lo}.</em></p>
        </details>
      </div>
    </section>
    <div class="options">
      <button id="sound" aria-label="Sound">${s_}</button>
      <button id="motion" aria-label="Reduced motion">${r_}</button>
    </div>`,n.append(i);let s=K=>i.querySelector(K),r=s("#winch"),o=s("#sound"),l=s("#motion"),a=s(".winch-needle"),c=s("strong"),f=s("time"),h=s(".readout span"),d=s(".plate"),p=s(".edition"),g=s(".exposure"),m=s("details"),u=s(".notice"),A=s("#retry"),T=s("#next"),I=s("#save"),y,x=()=>y??=Ju(),S=setTimeout(x,0),v,E,R=!1,B=0,N=bu(r,K=>{K||(R=!0),e.hold(K)},()=>{v?.mode==="live"&&e.pause()},t);function b(K,$,D){K.setAttribute("aria-pressed",String($)),K.title=D}o.onclick=()=>{e.mute(!v?.muted),o.matches(":focus")&&!o.matches(":focus-visible")&&o.blur()},l.onclick=()=>{e.reducedMotion(!v?.reducedMotion),l.matches(":focus")&&!l.matches(":focus-visible")&&l.blur()},A.onclick=()=>e.retry(),T.onclick=()=>e.next();let V=[1,2,3].map(K=>{let $=document.createElement("button");return $.onclick=()=>e.practice(K),s("nav").append($),$});function C(){B++,E?.(),E=void 0,p.hidden=!0,g.replaceChildren(),m.open=!1,Yt(u,""),I.onclick=null}function U(K){let{mode:$,snapshot:D,reducedMotion:j,muted:te}=K,_e=v;if(v=K,!p.hidden&&D.phase!=="paper"&&C(),$!==_e?.mode||D.dispatch!==_e?.snapshot.dispatch){i.dataset.mode=$,r.disabled=$==="result",($==="result"||$==="paused")&&N.release(),($==="demo"||$==="ready")&&(R=!1),_e?.mode==="result"&&r.focus({preventScroll:!0});let X=$==="demo",de=X?"Hold to take over":$==="paused"?"Resume":"Hold to reel";Yt(s(".entry b"),de),Yt(s(".entry span"),X?"DEMO":bl[D.dispatch]),r.setAttribute("aria-label",$==="live"?"Reel in":de)}if(te!==_e?.muted&&b(o,!te,te?"Sound off":"Sound on"),j!==_e?.reducedMotion&&(b(l,j,"Reduced motion "+(j?"on":"off")),i.classList.toggle("still",j)),$!=="live")return;let ge=Vu(D.load);a.setAttribute("transform","rotate("+ge+")"),Yt(f,Math.max(0,Math.ceil(D.secondsLeft))+" s");let Ze=D.warning||D.overloadTicks>0;d.classList.toggle("warning",Ze);let Je=Cu(D),we=Nu(D.load)+"%";Yt(h,Je==="Brake slipping"?Je+" \xB7 "+we+" load":Je+" "+we),!D.held&&D.tick>0&&(R=!0),Yt(c,Bu(D,K.hasReleased??R)),D.overloadTicks&&!_e?.snapshot.overloadTicks?c.setAttribute("aria-label","Overload. Ease off."):!D.overloadTicks&&c.hasAttribute("aria-label")&&c.removeAttribute("aria-label")}function H(K,$){let D=++B,{mode:j,bests:te={}}=v||{},_e=j==="demo",ge=Bl(K);p.hidden=!1,p.setAttribute("aria-hidden",String(_e)),p.classList.toggle("miss",!!K.failure),I.disabled=!0,_e||(Yt(s(".outcome .ornament"),"Dispatch 0"+K.dispatch+" \xB7 "+ge.title),Yt(s("h2"),K.stamp?ge.stamp+" stamp":K.failure==="break"?"Line slipped":"Time up"),Yt(s(".advice"),ge.correction||(K.dispatch===1&&$.width>=.75*$.height?ao:ge.caption)),Yt(s("#run-stats"),ge.readings),Yt(s(".compact .stats"),ge.readings),Yt(s(".compact p"),K.stamp?ge.caption:""),T.hidden=!K.stamp||K.dispatch===3,V.forEach((we,X)=>{let Z=X+1;we.hidden=Z>1&&!te[Z-1];let de=te[Z];Yt(we,bl[Z]+(de?" \xB7 "+de.stamp:""))}),m.ontoggle=()=>{m.open&&m.scrollIntoView({block:"nearest"})},s(".outcome").scrollTop=0,(T.hidden?A:T).focus({preventScroll:!0}));function Ze(){if(B===D)try{let we=wu(K,$,te);if(E?.(),E=Gu(g,we),_e)return;I.disabled=!1;let X=0;I.onclick=()=>{let Z=++X,de=ue=>{B===D&&Z===X&&Yt(u,ue)},Be=()=>de("Save unavailable. Your front page is still here.");try{we.toBlob(ue=>{if(!ue)return Be();try{let Ve=document.createElement("a");Ve.download="evening-dispatch-"+K.dispatch+"-"+K.photoTick+".png",Ve.href=URL.createObjectURL(ue),setTimeout(()=>URL.revokeObjectURL(Ve.href),3e4),Ve.hidden=!0,document.body.append(Ve);try{Ve.click()}finally{Ve.remove()}de("")}catch{Be()}},"image/png")}catch{Be()}}}catch{$.setAttribute("aria-label",ge.headline+". "+ge.caption),g.replaceChildren($),_e||Yt(u,"Print unavailable. Showing the original photograph.")}}let Je=x();document.fonts.status==="loaded"?Ze():(g.replaceChildren($),Je.then(Ze))}return{update:U,showResult:H,dispose(){clearTimeout(S),C(),N.dispose(),i.remove()}}}var Cl=class{previous=0;bank=0;reset(e){this.previous=e,this.bank=0}advance(e){if(e<=this.previous)return 0;this.bank+=(e-this.previous)*120,this.previous=e;let t=Math.floor((this.bank+1e-6)/1e3);return this.bank-=t*1e3,Math.min(8,t)}},Vl=class{queue=[];held=!1;push(e){(this.queue.at(-1)??this.held)!==e&&this.queue.push(e)}read(){return this.held=this.queue.shift()??this.held,this.held}reset(e=!1){this.queue.length=0,this.held=e}};var c_=["pass:input","pass:press","pass:drum","pass:drawn","pass:unlock","pass:audio"];function zu(){for(let n of c_)performance.clearMarks(n)}var f_=960,Lu="pass13.reduced.v1";function h_(){try{let n=localStorage.getItem(Lu);if(n!==null)return n==="1"}catch{}return matchMedia("(prefers-reduced-motion: reduce)").matches}function Hu(n,e,t,i){let s=new Vl,r=new Cl,o=Ou(n),l=sr(o.dispatch,o.seed),a="demo",c=Qf(),f=h_(),h=null,d=!1,p=!1,g=null,m=null,u=()=>({mode:a,snapshot:l.snapshot(),hasReleased:d,muted:e.muted,reducedMotion:f,bests:c});function A(b){return{snapshot:b,reduced:f,pose:t.pose(b,f)}}function T(b=!1){g=m=null,d=!1,p=!1,s.reset(b),e.reset(),r.reset(performance.now())}function I(b,V,C){h=null,a=b,l=sr(V,C),T(),m=A(l.snapshot())}function y(b){b.phase==="approach"&&(!m||b.distance<m.snapshot.distance)&&(m=A(b));let V=l.photoSnapshot();V&&!g&&(g=m?.snapshot.tick===V.tick?m:A(V))}function x(b,V=!1){let C=l.events().length,U=l.snapshot(),H=l.step(b);U.phase==="approach"&&U.held&&!b&&(d=!0),y(H);let K=a==="live"&&!h;if(H.phase==="paper"&&a==="live"&&(!h&&H.result?.stamp&&(c=Yf(c,H.result)),a="result"),K){V&&(H.tick===1&&H.drumSpeed!==0&&performance.mark("pass:drum"),S(),performance.mark("pass:drawn"),e.unlock(),performance.mark("pass:unlock"));let $=l.events();e.update(H,$.length===C?[]:$.slice(C)),V&&performance.mark("pass:audio")}}function S(b=!1){let V=l.snapshot();if(B.update(u()),V.phase==="paper"&&V.result&&g){if(p)b&&t.render(g.snapshot,g.reduced);else{let C=t.photo(g.snapshot,g.reduced,g.pose);p=!0,B.showResult(V.result,C)}return}t.render(V,f)}function v(b){if(h||document.hidden||a!=="live"&&a!=="demo"||a==="demo"&&f)return!1;let V=r.advance(b);for(let C=0;C<V;C++)if(a==="demo"){let U=l.snapshot().tick+1;U>=f_?I("demo",o.dispatch,o.seed):x(Ol(o.edges,U))}else a==="live"&&x(s.read());return V>0}function E(b,V){a!=="result"||b>Xf(c)||(I("ready",b,V),S())}let B=i({hold(b){if(document.hidden||a==="result")return;let V=performance.now();if(!(!b&&a!=="live"))if(a!=="live"||h){if(!b)return;zu(),performance.mark("pass:input"),a==="demo"||h?I("live",1):a="live",r.reset(V),s.reset(),performance.mark("pass:press"),s.push(!0),x(s.read(),!0)}else v(V)&&S(),b&&e.unlock(),s.push(b),B.update(u())},pause(){h||(a==="live"&&(a="paused"),s.reset(),e.reset(),r.reset(performance.now()),B.update(u()))},mute(b){e.setMuted(b),B.update(u())},reducedMotion(b){f=b;try{localStorage.setItem(Lu,b?"1":"0")}catch{}a==="demo"&&I("demo",o.dispatch,o.seed),S()},retry(){if(a!=="result")return;let{dispatch:b,seed:V}=l.snapshot();I("ready",b,V),S()},next(){let{dispatch:b,result:V}=l.snapshot();V?.stamp&&b<3&&E(b+1)},practice:b=>E(b)});return{qa:{build:n,view:u,snapshot:()=>l.snapshot(),events:()=>l.events(),replay:()=>l.replay(n),demo:()=>o,seek(b,V,C=!1){if(V>7200)throw new RangeError("Beyond the longest dispatch");let U=Iu(b,V);return T(),h=b,l=U,d=l.replay(n).edges.some(H=>!H.held),a=C?"demo":l.snapshot().phase==="paper"?"result":"live",y(l.snapshot()),S(),l.snapshot()},step(b,V){if(!Number.isSafeInteger(b)||b<0||b>7200)throw new RangeError("Invalid step count");h||(h=a==="demo"?o:l.replay(n),e.reset());for(let C=0;C<b;C++)x(V??Ol(h.edges,l.snapshot().tick+1));return S(),l.snapshot()},photo:()=>g&&{snapshot:g.snapshot,pose:g.pose},paper:()=>document.querySelector("canvas[data-paper]"),pose:()=>t.pose(l.snapshot(),f),metrics:()=>t.metrics()},start(b){b?(a="live",l=b.sim,T(!0),m=A(b.rest),y(l.snapshot()),S(),performance.mark("pass:drawn"),e.update(l.snapshot(),l.events()),performance.mark("pass:audio")):(I("demo",o.dispatch,o.seed),S()),r.reset(performance.now())},frame(b){v(b)&&S()},resize(){S(!0)},resumeClock(){r.reset(performance.now())},dispose(){B.dispose(),e.dispose()}}}var oh=document.querySelector("#scene"),d_=document.querySelector("#ui"),p_=document.documentElement.dataset.build,qu=!1,Fn;oh.addEventListener("webglcontextlost",n=>{n.preventDefault(),qu=!0;let e=document.querySelector("#cover");e&&(e.hidden=!1),Fn?.(),fallback("The 3D view lost its graphics connection. Try again to restart the game.")},{once:!0});async function u_(){let n=oh.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!n){fallback("WebGL 2 is unavailable. Enable hardware acceleration or try a different browser.");return}posterInput.prepare();let e=new AbortController,t={signal:e.signal},i=new URLSearchParams(location.search).get("qa")==="1",s=!i&&Tl(n),r=0,o=posterInput,l=[];function a(x){return l.push(x),x}Fn=()=>{Fn=void 0,cancelAnimationFrame(r),e.abort(),delete window.__PASS__,o.dispose();for(let x of l.reverse())x.dispose()},window.addEventListener("pagehide",x=>{x.persisted||Fn?.()},t);let c=Yp(),f=s?a(cf(!0)):null,h=await c;if(!Fn){h.dispose();return}a(h);let d=f??a(cf()),p=a(Au(oh,h,d));if(f&&(await nu(f.ready()),!Fn||(p.resize(innerWidth,innerHeight,devicePixelRatio),await p.prepare(sr(1).snapshot(),e.signal),!Fn)))return;let{audio:g,hold:m,pull:u}=posterInput.take();o=g;let A=Hu(p_,g,p,x=>Ku(d_,x,m));posterInput.dispose(),o=A;let T=()=>p.resize(innerWidth,innerHeight,devicePixelRatio);window.addEventListener("resize",()=>{T(),A.resize()},t),document.addEventListener("visibilitychange",()=>A.resumeClock(),t),window.addEventListener("pageshow",()=>A.resumeClock(),t),T(),A.start(u),performance.mark("pass:scene");let I=document.querySelector("#cover");I&&(I.hidden=!0),i&&(window.__PASS__=A.qa),performance.mark("pass:ready");function y(x){A.frame(x),r=requestAnimationFrame(y)}r=requestAnimationFrame(y)}u_().catch(n=>{Fn?.(),qu||(console.warn("Scene load failed",n),fallback("The airship could not load. Check your connection and try again."))});
