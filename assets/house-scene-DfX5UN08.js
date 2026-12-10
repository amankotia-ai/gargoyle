const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/live-Dzdr3QRS.js","assets/index-CltU6rqN.js","assets/index-C94a690C.css"])))=>i.map(i=>d[i]);
import{_ as lc}from"./index-CltU6rqN.js";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="160",tu=0,io=1,eu=2,cc=1,nu=2,An=3,Kn=0,qe=1,gn=2,fn=0,zi=1,so=2,ro=3,ao=4,Oa=5,Cn=100,iu=101,su=102,oo=103,lo=104,ru=200,sr=201,au=202,ou=203,ba=204,rr=205,lu=206,cu=207,uu=208,hu=209,du=210,fu=211,pu=212,mu=213,gu=214,_u=0,vu=1,xu=2,ar=3,Mu=4,yu=5,Su=6,bu=7,uc=0,Eu=1,Tu=2,jn=0,wu=1,Au=2,Ru=3,Cu=4,Pu=5,Lu=6,co="attached",Du="detached",hc=300,Gi=301,Vi=302,Ea=303,Ta=304,vr=306,or=1e3,sn=1001,lr=1002,Pe=1003,uo=1004,zr=1005,Me=1006,Uu=1007,pi=1008,Dn=1009,Iu=1010,Nu=1011,Ba=1012,dc=1013,vn=1014,Pn=1015,fs=1016,fc=1017,pc=1018,ui=1020,Fu=1021,tn=1023,Ou=1024,Bu=1025,Un=1026,Hi=1027,zu=1028,mc=1029,ku=1030,gc=1031,_c=1033,kr=33776,Gr=33777,Vr=33778,Hr=33779,ho=35840,fo=35841,po=35842,mo=35843,vc=36196,go=37492,_o=37496,vo=37808,xo=37809,Mo=37810,yo=37811,So=37812,bo=37813,Eo=37814,To=37815,wo=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Lo=37821,Wr=36492,Do=36494,Uo=36495,Gu=36283,Io=36284,No=36285,Fo=36286,cr=2300,ur=2301,Xr=2302,Oo=2400,Bo=2401,zo=2402,Vu=2500,Gg=0,Vg=1,Hg=2,xc=3e3,hi=3001,Hu=3200,Wu=3201,za=0,Xu=1,rn="",Ie="srgb",Fn="srgb-linear",ka="display-p3",xr="display-p3-linear",hr="linear",me="srgb",dr="rec709",fr="p3",vi=7680,ko=519,qu=512,Yu=513,ju=514,Ga=515,Ku=516,Zu=517,$u=518,Ju=519,wa=35044,Go=35048,Aa="300 es",Ra=1035,Ln=2e3,pr=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vo=1234567;const us=Math.PI/180,Wi=180/Math.PI;function pn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function Va(i,t){return(i%t+t)%t}function Qu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function th(i,t,e){return i!==t?(e-i)/(t-i):0}function hs(i,t,e){return(1-e)*i+e*t}function eh(i,t,e,n){return hs(i,t,1-Math.exp(-e*n))}function nh(i,t=1){return t-Math.abs(Va(i,t*2)-t)}function ih(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ah(i,t){return i+Math.random()*(t-i)}function oh(i){return i*(.5-Math.random())}function lh(i){i!==void 0&&(Vo=i);let t=Vo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ch(i){return i*us}function uh(i){return i*Wi}function Ca(i){return(i&i-1)===0&&i!==0}function hh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),p=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*p,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*p,a*l);break;case"ZXZ":i.set(c*p,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wg={DEG2RAD:us,RAD2DEG:Wi,generateUUID:pn,clamp:Be,euclideanModulo:Va,mapLinear:Qu,inverseLerp:th,lerp:hs,damp:eh,pingpong:nh,smoothstep:ih,smootherstep:sh,randInt:rh,randFloat:ah,randFloatSpread:oh,seededRandom:lh,degToRad:ch,radToDeg:uh,isPowerOfTwo:Ca,ceilPowerOfTwo:hh,floorPowerOfTwo:mr,setQuaternionFromProperEuler:dh,normalize:ce,denormalize:_n};class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],p=n[7],h=n[2],d=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],v=s[4],E=s[7],R=s[2],T=s[5],y=s[8];return r[0]=o*_+a*M+c*R,r[3]=o*m+a*v+c*T,r[6]=o*f+a*E+c*y,r[1]=l*_+u*M+p*R,r[4]=l*m+u*v+p*T,r[7]=l*f+u*E+p*y,r[2]=h*_+d*M+g*R,r[5]=h*m+d*v+g*T,r[8]=h*f+d*E+g*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],p=u*o-a*l,h=a*c-u*r,d=l*r-o*c,g=e*p+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=p*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qr.makeScale(t,e)),this}rotate(t){return this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qr=new $t;function Mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){const i=ps("canvas");return i.style.display="block",i}const Ho={};function ds(i){i in Ho||(Ho[i]=!0,console.warn(i))}const Wo=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xo=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ws={[Fn]:{transfer:hr,primaries:dr,toReference:i=>i,fromReference:i=>i},[Ie]:{transfer:me,primaries:dr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xr]:{transfer:hr,primaries:fr,toReference:i=>i.applyMatrix3(Xo),fromReference:i=>i.applyMatrix3(Wo)},[ka]:{transfer:me,primaries:fr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xo),fromReference:i=>i.applyMatrix3(Wo).convertLinearToSRGB()}},ph=new Set([Fn,xr]),le={enabled:!0,_workingColorSpace:Fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ph.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ws[t].toReference,s=ws[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ws[i].primaries},getTransfer:function(i){return i===rn?hr:ws[i].transfer}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xi;class yc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xi===void 0&&(xi=ps("canvas")),xi.width=t.width,xi.height=t.height;const n=xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ps("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mh=0;class Sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=pn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jr(s[o].image)):r.push(jr(s[o]))}else r=jr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gh=0;class ke extends qi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=sn,s=sn,r=Me,o=pi,a=tn,c=Dn,l=ke.DEFAULT_ANISOTROPY,u=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=pn(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===hi?Ie:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ie?hi:xc}set encoding(t){ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===hi?Ie:rn}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=hc;ke.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],p=c[8],h=c[1],d=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,E=(d+1)/2,R=(f+1)/2,T=(u+h)/4,y=(p+_)/4,U=(g+m)/4;return v>E&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=y/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=y/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(p-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(ds("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===hi?Ie:rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class De extends _h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bc extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vh extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(p!==_||c!==h||l!==d||u!==g){let m=1-a;const f=c*h+l*d+u*g+p*_,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const R=Math.sqrt(v),T=Math.atan2(R,f*M);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const E=a*M;if(c=c*m+h*E,l=l*m+d*E,u=u*m+g*E,p=p*m+_*E,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=R,l*=R,u*=R,p*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],p=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*p+c*d-l*h,t[e+1]=c*g+u*h+l*p-a*d,t[e+2]=l*g+u*d+a*h-c*p,t[e+3]=u*g-a*p-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),p=a(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*p+l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p-h*d*g;break;case"YXZ":this._x=h*u*p+l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p+h*d*g;break;case"ZXY":this._x=h*u*p-l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p-h*d*g;break;case"ZYX":this._x=h*u*p-l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p+h*d*g;break;case"YZX":this._x=h*u*p+l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p-h*d*g;break;case"XZY":this._x=h*u*p-l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],p=e[10],h=n+a+p;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){const d=2*Math.sqrt(1+n-a-p);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){const d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),p=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*p+this._w*h,this._x=n*p+this._x*h,this._y=s*p+this._y*h,this._z=r*p+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*u,this.y=n+c*u+a*l-r*p,this.z=s+c*p+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new O,qo=new Yi;class $n{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Rs.subVectors(this.max,Qi),Mi.subVectors(t.a,Qi),yi.subVectors(t.b,Qi),Si.subVectors(t.c,Qi),Bn.subVectors(yi,Mi),zn.subVectors(Si,yi),ni.subVectors(Mi,Si);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ni.y,ni.x,0];return!Zr(e,Mi,yi,Si,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,Mi,yi,Si,Rs))?!1:(Cs.crossVectors(Bn,zn),e=[Cs.x,Cs.y,Cs.z],Zr(e,Mi,yi,Si,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new O,new O,new O,new O,new O,new O,new O,new O],on=new O,As=new $n,Mi=new O,yi=new O,Si=new O,Bn=new O,zn=new O,ni=new O,Qi=new O,Rs=new O,Cs=new O,ii=new O;function Zr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),u=n.dot(ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const xh=new $n,ts=new O,$r=new O;class On{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add($r)),this.expandByPoint(ts.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new O,Jr=new O,Ps=new O,kn=new O,Qr=new O,Ls=new O,ta=new O;class Mr{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jr.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=kn.dot(this.direction),c=-kn.dot(Ps),l=kn.lengthSq(),u=Math.abs(1-o*o);let p,h,d,g;if(u>0)if(p=o*c-a,h=o*a-c,g=r*u,p>=0)if(h>=-g)if(h<=g){const _=1/u;p*=_,h*=_,d=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h=-r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h<=-g?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+h*(h+2*c)+l):h<=g?(p=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+h*(h+2*c)+l);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jr).addScaledVector(Ps,h),d}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-h.z)*p,c=(t.max.z-h.z)*p):(a=(t.max.z-h.z)*p,c=(t.min.z-h.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){Qr.subVectors(e,t),Ls.subVectors(n,t),ta.crossVectors(Qr,Ls);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const c=a*this.direction.dot(Ls.crossVectors(kn,Ls));if(c<0)return null;const l=a*this.direction.dot(Qr.cross(kn));if(l<0||c+l>o)return null;const u=-a*kn.dot(ta);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,r,o,a,c,l,u,p,h,d,g,_,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,p,h,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,p,h,d,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=p,f[14]=h,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const h=o*u,d=o*p,g=a*u,_=a*p;e[0]=c*u,e[4]=-c*p,e[8]=l,e[1]=d+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,d=c*p,g=l*u,_=l*p;e[0]=h+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,d=c*p,g=l*u,_=l*p;e[0]=h-_*a,e[4]=-o*p,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,d=o*p,g=a*u,_=a*p;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+_,e[1]=c*p,e[5]=_*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-h*p,e[8]=g*p+d,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*p+g,e[10]=h-_*p}else if(t.order==="XZY"){const h=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-p,e[8]=l*u,e[1]=h*p+_,e[5]=o*u,e[9]=d*p-g,e[2]=g*p-d,e[6]=a*u,e[10]=_*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,yh)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Gn.crossVectors(n,$e),Gn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Gn.crossVectors(n,$e)),Gn.normalize(),Ds.crossVectors($e,Gn),s[0]=Gn.x,s[4]=Ds.x,s[8]=$e.x,s[1]=Gn.y,s[5]=Ds.y,s[9]=$e.y,s[2]=Gn.z,s[6]=Ds.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],p=n[5],h=n[9],d=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],v=n[7],E=n[11],R=n[15],T=s[0],y=s[4],U=s[8],x=s[12],S=s[1],L=s[5],D=s[9],G=s[13],P=s[2],F=s[6],q=s[10],Y=s[14],Z=s[3],I=s[7],z=s[11],$=s[15];return r[0]=o*T+a*S+c*P+l*Z,r[4]=o*y+a*L+c*F+l*I,r[8]=o*U+a*D+c*q+l*z,r[12]=o*x+a*G+c*Y+l*$,r[1]=u*T+p*S+h*P+d*Z,r[5]=u*y+p*L+h*F+d*I,r[9]=u*U+p*D+h*q+d*z,r[13]=u*x+p*G+h*Y+d*$,r[2]=g*T+_*S+m*P+f*Z,r[6]=g*y+_*L+m*F+f*I,r[10]=g*U+_*D+m*q+f*z,r[14]=g*x+_*G+m*Y+f*$,r[3]=M*T+v*S+E*P+R*Z,r[7]=M*y+v*L+E*F+R*I,r[11]=M*U+v*D+E*q+R*z,r[15]=M*x+v*G+E*Y+R*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],p=t[6],h=t[10],d=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*p-s*l*p-r*a*h+n*l*h+s*a*d-n*c*d)+_*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*u-n*l*u)+f*(-s*a*u-e*c*p+e*a*h+s*o*p-n*o*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],p=t[9],h=t[10],d=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=p*m*l-_*h*l+_*c*d-a*m*d-p*c*f+a*h*f,v=g*h*l-u*m*l-g*c*d+o*m*d+u*c*f-o*h*f,E=u*_*l-g*p*l+g*a*d-o*_*d-u*a*f+o*p*f,R=g*p*c-u*_*c-g*a*h+o*_*h+u*a*m-o*p*m,T=e*M+n*v+s*E+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/T;return t[0]=M*y,t[1]=(_*h*r-p*m*r-_*s*d+n*m*d+p*s*f-n*h*f)*y,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*y,t[3]=(p*c*r-a*h*r-p*s*l+n*h*l+a*s*d-n*c*d)*y,t[4]=v*y,t[5]=(u*m*r-g*h*r+g*s*d-e*m*d-u*s*f+e*h*f)*y,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*y,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*d+e*c*d)*y,t[8]=E*y,t[9]=(g*p*r-u*_*r-g*n*d+e*_*d+u*n*f-e*p*f)*y,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*y,t[11]=(u*a*r-o*p*r-u*n*l+e*p*l+o*n*d-e*a*d)*y,t[12]=R*y,t[13]=(u*_*s-g*p*s+g*n*h-e*_*h-u*n*m+e*p*m)*y,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*y,t[15]=(o*p*s-u*a*s+u*n*c-e*p*c-o*n*h+e*a*h)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,p=a+a,h=r*l,d=r*u,g=r*p,_=o*u,m=o*p,f=a*p,M=c*l,v=c*u,E=c*p,R=n.x,T=n.y,y=n.z;return s[0]=(1-(_+f))*R,s[1]=(d+E)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(d-E)*T,s[5]=(1-(h+f))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*y,s[9]=(m-M)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=bi.set(s[0],s[1],s[2]).length();const o=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const l=1/r,u=1/o,p=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=p,ln.elements[9]*=p,ln.elements[10]*=p,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln){const c=this.elements,l=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),h=(n+s)/(n-s);let d,g;if(a===Ln)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln){const c=this.elements,l=1/(e-t),u=1/(n-s),p=1/(o-r),h=(e+t)*l,d=(n+s)*u;let g,_;if(a===Ln)g=(o+r)*p,_=-2*p;else if(a===pr)g=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new O,ln=new ie,Mh=new O(0,0,0),yh=new O(1,1,1),Gn=new O,Ds=new O,$e=new O,Yo=new ie,jo=new Yi;class yr{constructor(t=0,e=0,n=0,s=yr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jo.setFromEuler(this),this.setFromQuaternion(jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yr.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sh=0;const Ko=new O,Ei=new Yi,bn=new ie,Us=new O,es=new O,bh=new O,Eh=new Yi,Zo=new O(1,0,0),$o=new O(0,1,0),Jo=new O(0,0,1),Th={type:"added"},wh={type:"removed"};class Se extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new O,e=new yr,n=new Yi,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new $t}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Zo,t)}rotateY(t){return this.rotateOnAxis($o,t)}rotateZ(t){return this.rotateOnAxis(Jo,t)}translateOnAxis(t,e){return Ko.copy(t).applyQuaternion(this.quaternion),this.position.add(Ko.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zo,t)}translateY(t){return this.translateOnAxis($o,t)}translateZ(t){return this.translateOnAxis(Jo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Us.copy(t):Us.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(es,Us,this.up):bn.lookAt(Us,es,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(bn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Th)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),p=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new O(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new O,En=new O,ea=new O,Tn=new O,Ti=new O,wi=new O,Qo=new O,na=new O,ia=new O,sa=new O;let Is=!1;class un{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),En.subVectors(n,e),ea.subVectors(t,e);const o=cn.dot(cn),a=cn.dot(En),c=cn.dot(ea),l=En.dot(En),u=En.dot(ea),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;const h=1/p,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getUV(t,e,n,s,r,o,a,c){return Is===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Is=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),En.subVectors(t,e),cn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),cn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Is===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Is=!0),un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ti.subVectors(s,n),wi.subVectors(r,n),na.subVectors(t,n);const c=Ti.dot(na),l=wi.dot(na);if(c<=0&&l<=0)return e.copy(n);ia.subVectors(t,s);const u=Ti.dot(ia),p=wi.dot(ia);if(u>=0&&p<=u)return e.copy(s);const h=c*p-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ti,o);sa.subVectors(t,r);const d=Ti.dot(sa),g=wi.dot(sa);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(wi,a);const m=u*g-d*p;if(m<=0&&p-u>=0&&d-g>=0)return Qo.subVectors(r,s),a=(p-u)/(p-u+(d-g)),e.copy(s).addScaledVector(Qo,a);const f=1/(m+_+h);return o=_*f,a=h*f,e.copy(n).addScaledVector(Ti,o).addScaledVector(wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Va(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ra(o,r,t+1/3),this.g=ra(o,r,t),this.b=ra(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return le.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Be(Oe.r*255,0,255))*65536+Math.round(Be(Oe.g*255,0,255))*256+Math.round(Be(Oe.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ie){le.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ns);const n=hs(Vn.h,Ns.h,e),s=hs(Vn.s,Ns.s,e),r=hs(Vn.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Jt;Jt.NAMES=Tc;let Ah=0;class Jn extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=zi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=rr,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==rr&&(n.blendDst=this.blendDst),this.blendEquation!==Cn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class wc extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new O,Fs=new ee;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class Ac extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rc extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ye extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rh=0;const nn=new ie,aa=new Se,Ai=new O,Je=new $n,ns=new $n,Ce=new O;class ze extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mc(t)?Rc:Ac)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ye(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Je.min,ns.min),Je.expandByPoint(Ce),Ce.addVectors(Je.max,ns.max),Je.expandByPoint(Ce)):(Je.expandByPoint(ns.min),Je.expandByPoint(ns.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ce.fromBufferAttribute(a,l),c&&(Ai.fromBufferAttribute(t,l),Ce.add(Ai)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let S=0;S<a;S++)l[S]=new O,u[S]=new O;const p=new O,h=new O,d=new O,g=new ee,_=new ee,m=new ee,f=new O,M=new O;function v(S,L,D){p.fromArray(s,S*3),h.fromArray(s,L*3),d.fromArray(s,D*3),g.fromArray(o,S*2),_.fromArray(o,L*2),m.fromArray(o,D*2),h.sub(p),d.sub(p),_.sub(g),m.sub(g);const G=1/(_.x*m.y-m.x*_.y);isFinite(G)&&(f.copy(h).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(G),M.copy(d).multiplyScalar(_.x).addScaledVector(h,-m.x).multiplyScalar(G),l[S].add(f),l[L].add(f),l[D].add(f),u[S].add(M),u[L].add(M),u[D].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let S=0,L=E.length;S<L;++S){const D=E[S],G=D.start,P=D.count;for(let F=G,q=G+P;F<q;F+=3)v(n[F+0],n[F+1],n[F+2])}const R=new O,T=new O,y=new O,U=new O;function x(S){y.fromArray(r,S*3),U.copy(y);const L=l[S];R.copy(L),R.sub(y.multiplyScalar(y.dot(L))).normalize(),T.crossVectors(U,L);const G=T.dot(u[S])<0?-1:1;c[S*4]=R.x,c[S*4+1]=R.y,c[S*4+2]=R.z,c[S*4+3]=G}for(let S=0,L=E.length;S<L;++S){const D=E[S],G=D.start,P=D.count;for(let F=G,q=G+P;F<q;F+=3)x(n[F+0]),x(n[F+1]),x(n[F+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,p=new O;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let f=0;f<u;f++)h[g++]=l[d++]}return new Le(h,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,p=l.length;u<p;u++){const h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){const d=l[p];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],p=r[l];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new ie,si=new Mr,Os=new On,el=new O,Ri=new O,Ci=new O,Pi=new O,oa=new O,Bs=new O,zs=new ee,ks=new ee,Gs=new ee,nl=new O,il=new O,sl=new O,Vs=new O,Hs=new O;class Ke extends Se{constructor(t=new ze,e=new wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],p=r[c];u!==0&&(oa.fromBufferAttribute(p,t),o?Bs.addScaledVector(oa,u):Bs.addScaledVector(oa.sub(e),u))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Os.containsPoint(si.origin)===!1&&(si.intersectSphere(Os,el)===null||si.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(r).invert(),si.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,R=v;E<R;E+=3){const T=a.getX(E),y=a.getX(E+1),U=a.getX(E+2);s=Ws(this,f,t,n,l,u,p,T,y,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){const M=a.getX(m),v=a.getX(m+1),E=a.getX(m+2);s=Ws(this,o,t,n,l,u,p,M,v,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,R=v;E<R;E+=3){const T=E,y=E+1,U=E+2;s=Ws(this,f,t,n,l,u,p,T,y,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){const M=m,v=m+1,E=m+2;s=Ws(this,o,t,n,l,u,p,M,v,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ch(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Kn,a),c===null)return null;Hs.copy(a),Hs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Hs);return l<e.near||l>e.far?null:{distance:l,point:Hs.clone(),object:i}}function Ws(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ri),i.getVertexPosition(c,Ci),i.getVertexPosition(l,Pi);const u=Ch(i,t,e,n,Ri,Ci,Pi,Vs);if(u){s&&(zs.fromBufferAttribute(s,a),ks.fromBufferAttribute(s,c),Gs.fromBufferAttribute(s,l),u.uv=un.getInterpolation(Vs,Ri,Ci,Pi,zs,ks,Gs,new ee)),r&&(zs.fromBufferAttribute(r,a),ks.fromBufferAttribute(r,c),Gs.fromBufferAttribute(r,l),u.uv1=un.getInterpolation(Vs,Ri,Ci,Pi,zs,ks,Gs,new ee),u.uv2=u.uv1),o&&(nl.fromBufferAttribute(o,a),il.fromBufferAttribute(o,c),sl.fromBufferAttribute(o,l),u.normal=un.getInterpolation(Vs,Ri,Ci,Pi,nl,il,sl,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new O,materialIndex:0};un.getNormal(Ri,Ci,Pi,p.normal),u.face=p}return u}class vs extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],p=[];let h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function g(_,m,f,M,v,E,R,T,y,U,x){const S=E/y,L=R/U,D=E/2,G=R/2,P=T/2,F=y+1,q=U+1;let Y=0,Z=0;const I=new O;for(let z=0;z<q;z++){const $=z*L-G;for(let Q=0;Q<F;Q++){const k=Q*S-D;I[_]=k*M,I[m]=$*v,I[f]=P,l.push(I.x,I.y,I.z),I[_]=0,I[m]=0,I[f]=T>0?1:-1,u.push(I.x,I.y,I.z),p.push(Q/y),p.push(1-z/U),Y+=1}}for(let z=0;z<U;z++)for(let $=0;$<y;$++){const Q=h+$+F*z,k=h+$+F*(z+1),J=h+($+1)+F*(z+1),et=h+($+1)+F*z;c.push(Q,k,et),c.push(k,J,et),Z+=6}a.addGroup(d,Z,x),d+=Z,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Xi(i[e]);for(const s in n)t[s]=n[s]}return t}function Ph(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cc(i){return i.getRenderTarget()===null?i.outputColorSpace:le.workingColorSpace}const Lh={clone:Xi,merge:Ve};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=Ph(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ha extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Qe extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class Ih extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Li,Di,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Li,Di,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Li,Di,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Li,Di,t,e);a.layers=this.layers,this.add(a);const c=new Qe(Li,Di,t,e);c.layers=this.layers,this.add(c);const l=new Qe(Li,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pc extends ke{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nh extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ds("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===hi?Ie:rn),this.texture=new Pc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Me}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:fn});r.uniforms.tEquirect.value=e;const o=new Ke(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=Me),new Ih(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const la=new O,Fh=new O,Oh=new $t;class oi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=la.subVectors(n,e).cross(Fh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Oh.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new On,Xs=new O;class Wa{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],p=s[6],h=s[7],d=s[8],g=s[9],_=s[10],m=s[11],f=s[12],M=s[13],v=s[14],E=s[15];if(n[0].setComponents(c-r,h-l,m-d,E-f).normalize(),n[1].setComponents(c+r,h+l,m+d,E+f).normalize(),n[2].setComponents(c+o,h+u,m+g,E+M).normalize(),n[3].setComponents(c-o,h-u,m-g,E-M).normalize(),n[4].setComponents(c-a,h-p,m-_,E-v).normalize(),e===Ln)n[5].setComponents(c+a,h+p,m+_,E+v).normalize();else if(e===pr)n[5].setComponents(a,p,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xs.x=s.normal.x>0?t.max.x:t.min.x,Xs.y=s.normal.y>0?t.max.y:t.min.y,Xs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bh(i,t){const e=t.isWebGL2,n=new WeakMap;function s(l,u){const p=l.array,h=l.usage,d=p.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,p,h),l.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(p instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,u,p){const h=u.array,d=u._updateRange,g=u.updateRanges;if(i.bindBuffer(p,l),d.count===-1&&g.length===0&&i.bufferSubData(p,0,h),g.length!==0){for(let _=0,m=g.length;_<m;_++){const f=g[_];e?i.bufferSubData(p,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count):i.bufferSubData(p,f.start*h.BYTES_PER_ELEMENT,h.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(p,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):i.bufferSubData(p,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const h=n.get(l);(!h||h.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const p=n.get(l);if(p===void 0)n.set(l,s(l,u));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,l,u),p.version=l.version}}return{get:o,remove:a,update:c}}class Xa extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,p=t/a,h=e/c,d=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const M=f*h-o;for(let v=0;v<l;v++){const E=v*p-r;g.push(E,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){const v=M+l*f,E=M+l*(f+1),R=M+1+l*(f+1),T=M+1+l*f;d.push(v,E,T),d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.width,t.height,t.widthSegments,t.heightSegments)}}var zh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kh=`#ifdef USE_ALPHAHASH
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
#endif`,Gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xh=`#ifdef USE_AOMAP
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
#endif`,qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$h=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jh=`#ifdef USE_IRIDESCENCE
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
#endif`,Qh=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ld=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,_d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Dd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,tf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ef=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,If=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`#include <common>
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
}`,qf=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Yf=`#define DISTANCE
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
}`,jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qf=`#include <common>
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
}`,tp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ep=`#define LAMBERT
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
}`,np=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ip=`#define MATCAP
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
}`,sp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rp=`#define NORMAL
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
}`,ap=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,op=`#define PHONG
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
}`,lp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cp=`#define STANDARD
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
}`,up=`#define STANDARD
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
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,hp=`#define TOON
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
}`,dp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fp=`uniform float size;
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
}`,pp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_p=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,vp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qt={alphahash_fragment:zh,alphahash_pars_fragment:kh,alphamap_fragment:Gh,alphamap_pars_fragment:Vh,alphatest_fragment:Hh,alphatest_pars_fragment:Wh,aomap_fragment:Xh,aomap_pars_fragment:qh,batching_pars_vertex:Yh,batching_vertex:jh,begin_vertex:Kh,beginnormal_vertex:Zh,bsdfs:$h,iridescence_fragment:Jh,bumpmap_pars_fragment:Qh,clipping_planes_fragment:td,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:rd,color_pars_vertex:ad,color_vertex:od,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:ud,displacementmap_pars_vertex:hd,displacementmap_vertex:dd,emissivemap_fragment:fd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:_d,envmap_common_pars_fragment:vd,envmap_pars_fragment:xd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Dd,envmap_vertex:yd,fog_vertex:Sd,fog_pars_vertex:bd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:wd,lightmap_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Ud,lights_toon_pars_fragment:Id,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:kd,lights_fragment_end:Gd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:jd,map_particle_pars_fragment:Kd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:$d,morphcolor_vertex:Jd,morphnormal_vertex:Qd,morphtarget_pars_vertex:tf,morphtarget_vertex:ef,normal_fragment_begin:nf,normal_fragment_maps:sf,normal_pars_fragment:rf,normal_pars_vertex:af,normal_vertex:of,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:hf,iridescence_pars_fragment:df,opaque_fragment:ff,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:_f,dithering_pars_fragment:vf,roughnessmap_fragment:xf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Sf,shadowmap_vertex:bf,shadowmask_pars_fragment:Ef,skinbase_vertex:Tf,skinning_pars_vertex:wf,skinning_vertex:Af,skinnormal_vertex:Rf,specularmap_fragment:Cf,specularmap_pars_fragment:Pf,tonemapping_fragment:Lf,tonemapping_pars_fragment:Df,transmission_fragment:Uf,transmission_pars_fragment:If,uv_pars_fragment:Nf,uv_pars_vertex:Ff,uv_vertex:Of,worldpos_vertex:Bf,background_vert:zf,background_frag:kf,backgroundCube_vert:Gf,backgroundCube_frag:Vf,cube_vert:Hf,cube_frag:Wf,depth_vert:Xf,depth_frag:qf,distanceRGBA_vert:Yf,distanceRGBA_frag:jf,equirect_vert:Kf,equirect_frag:Zf,linedashed_vert:$f,linedashed_frag:Jf,meshbasic_vert:Qf,meshbasic_frag:tp,meshlambert_vert:ep,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:sp,meshnormal_vert:rp,meshnormal_frag:ap,meshphong_vert:op,meshphong_frag:lp,meshphysical_vert:cp,meshphysical_frag:up,meshtoon_vert:hp,meshtoon_frag:dp,points_vert:fp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:_p,sprite_frag:vp},ut={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},mn={basic:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ve([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ve([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ve([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ve([ut.points,ut.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ve([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ve([ut.common,ut.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ve([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ve([ut.sprite,ut.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ve([ut.common,ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ve([ut.lights,ut.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};mn.physical={uniforms:Ve([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const qs={r:0,b:0,g:0};function xp(i,t,e,n,s,r,o){const a=new Jt(0);let c=r===!0?0:1,l,u,p=null,h=0,d=null;function g(m,f){let M=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,c):v&&v.isColor&&(_(v,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===vr)?(u===void 0&&(u=new Ke(new vs(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Xi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=le.getTransfer(v.colorSpace)!==me,(p!==v||h!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,p=v,h=v.version,d=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ke(new Xa(2,2),new Zn({name:"BackgroundMaterial",uniforms:Xi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,f){m.getRGB(qs,Cc(i)),n.buffers.color.setClear(qs.r,qs.g,qs.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),c=f,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function Mp(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null);let l=c,u=!1;function p(P,F,q,Y,Z){let I=!1;if(o){const z=_(Y,q,F);l!==z&&(l=z,d(l.object)),I=f(P,Y,q,Z),I&&M(P,Y,q,Z)}else{const z=F.wireframe===!0;(l.geometry!==Y.id||l.program!==q.id||l.wireframe!==z)&&(l.geometry=Y.id,l.program=q.id,l.wireframe=z,I=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(I||u)&&(u=!1,U(P,F,q,Y),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function h(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,F,q){const Y=q.wireframe===!0;let Z=a[P.id];Z===void 0&&(Z={},a[P.id]=Z);let I=Z[F.id];I===void 0&&(I={},Z[F.id]=I);let z=I[Y];return z===void 0&&(z=m(h()),I[Y]=z),z}function m(P){const F=[],q=[],Y=[];for(let Z=0;Z<s;Z++)F[Z]=0,q[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:Y,object:P,attributes:{},index:null}}function f(P,F,q,Y){const Z=l.attributes,I=F.attributes;let z=0;const $=q.getAttributes();for(const Q in $)if($[Q].location>=0){const J=Z[Q];let et=I[Q];if(et===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),J===void 0||J.attribute!==et||et&&J.data!==et.data)return!0;z++}return l.attributesNum!==z||l.index!==Y}function M(P,F,q,Y){const Z={},I=F.attributes;let z=0;const $=q.getAttributes();for(const Q in $)if($[Q].location>=0){let J=I[Q];J===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));const et={};et.attribute=J,J&&J.data&&(et.data=J.data),Z[Q]=et,z++}l.attributes=Z,l.attributesNum=z,l.index=Y}function v(){const P=l.newAttributes;for(let F=0,q=P.length;F<q;F++)P[F]=0}function E(P){R(P,0)}function R(P,F){const q=l.newAttributes,Y=l.enabledAttributes,Z=l.attributeDivisors;q[P]=1,Y[P]===0&&(i.enableVertexAttribArray(P),Y[P]=1),Z[P]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,F),Z[P]=F)}function T(){const P=l.newAttributes,F=l.enabledAttributes;for(let q=0,Y=F.length;q<Y;q++)F[q]!==P[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function y(P,F,q,Y,Z,I,z){z===!0?i.vertexAttribIPointer(P,F,q,Z,I):i.vertexAttribPointer(P,F,q,Y,Z,I)}function U(P,F,q,Y){if(n.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const Z=Y.attributes,I=q.getAttributes(),z=F.defaultAttributeValues;for(const $ in I){const Q=I[$];if(Q.location>=0){let k=Z[$];if(k===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){const J=k.normalized,et=k.itemSize,ft=e.get(k);if(ft===void 0)continue;const _t=ft.buffer,Mt=ft.type,Et=ft.bytesPerElement,wt=n.isWebGL2===!0&&(Mt===i.INT||Mt===i.UNSIGNED_INT||k.gpuType===dc);if(k.isInterleavedBufferAttribute){const Kt=k.data,H=Kt.stride,ve=k.offset;if(Kt.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)R(Q.location+At,Kt.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let At=0;At<Q.locationSize;At++)E(Q.location+At);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let At=0;At<Q.locationSize;At++)y(Q.location+At,et/Q.locationSize,Mt,J,H*Et,(ve+et/Q.locationSize*At)*Et,wt)}else{if(k.isInstancedBufferAttribute){for(let Kt=0;Kt<Q.locationSize;Kt++)R(Q.location+Kt,k.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Kt=0;Kt<Q.locationSize;Kt++)E(Q.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Kt=0;Kt<Q.locationSize;Kt++)y(Q.location+Kt,et/Q.locationSize,Mt,J,et*Et,et/Q.locationSize*Kt*Et,wt)}}else if(z!==void 0){const J=z[$];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Q.location,J);break;case 3:i.vertexAttrib3fv(Q.location,J);break;case 4:i.vertexAttrib4fv(Q.location,J);break;default:i.vertexAttrib1fv(Q.location,J)}}}}T()}function x(){D();for(const P in a){const F=a[P];for(const q in F){const Y=F[q];for(const Z in Y)g(Y[Z].object),delete Y[Z];delete F[q]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;const F=a[P.id];for(const q in F){const Y=F[q];for(const Z in Y)g(Y[Z].object),delete Y[Z];delete F[q]}delete a[P.id]}function L(P){for(const F in a){const q=a[F];if(q[P.id]===void 0)continue;const Y=q[P.id];for(const Z in Y)g(Y[Z].object),delete Y[Z];delete q[P.id]}}function D(){G(),u=!0,l!==c&&(l=c,d(l.object))}function G(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:D,resetDefaultState:G,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:E,disableUnusedAttributes:T}}function yp(i,t,e,n){const s=n.isWebGL2;let r;function o(u){r=u}function a(u,p){i.drawArrays(r,u,p),e.update(p,r,1)}function c(u,p,h){if(h===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,u,p,h),e.update(p,r,h)}function l(u,p,h){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h;g++)this.render(u[g],p[g]);else{d.multiDrawArraysWEBGL(r,u,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=p[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Sp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=h>0,E=o||t.has("OES_texture_float"),R=v&&E,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:E,floatVertexTextures:R,maxSamples:T}}function bp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new oi,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){const g=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,v=M*4;let E=f.clippingState||null;c.value=E,E=u(g,h,v,d);for(let R=0;R!==v;++R)E[R]=e[R];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,g){const _=p!==null?p.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,E=d;v!==_;++v,E+=4)o.copy(p[v]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ep(i){let t=new WeakMap;function e(o,a){return a===Ea?o.mapping=Gi:a===Ta&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ea||a===Ta)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Nh(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dc extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fi=4,rl=[.125,.215,.35,.446,.526,.582],ci=20,ca=new Dc,al=new Jt;let ua=null,ha=0,da=0;const li=(1+Math.sqrt(5))/2,Ui=1/li,ol=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,li,Ui),new O(0,li,-Ui),new O(Ui,0,li),new O(-Ui,0,li),new O(li,Ui,0),new O(-li,Ui,0)];class ll{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,ha,da),t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Me,minFilter:Me,generateMipmaps:!1,type:fs,format:tn,colorSpace:Fn,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tp(r)),this._blurMaterial=wp(r,t,e)}return s}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){const a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,h=u.toneMapping;u.getClearColor(al),u.toneMapping=jn,u.autoClear=!1;const d=new wc({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Ke(new vs,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(al),_=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):M===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const v=this._cubeSize;Ys(s,M*v,f>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gi||t.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ol[(s-1)%ol.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,p=new Ke(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ci-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const f=[];let M=0;for(let y=0;y<ci;++y){const U=y/_,x=Math.exp(-U*U/2);f.push(x),y===0?M+=x:y<m&&(M+=2*x)}for(let y=0;y<f.length;y++)f[y]=f[y]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;const E=this._sizeLods[s],R=3*E*(s>v-Fi?s-v+Fi:0),T=4*(this._cubeSize-E);Ys(e,R,T,3*E,2*E),c.setRenderTarget(e),c.render(p,ca)}}function Tp(i){const t=[],e=[],n=[];let s=i;const r=i-Fi+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Fi?c=rl[o-i+Fi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,p=1+l,h=[u,u,p,u,p,p,u,u,p,p,u,p],d=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*d),v=new Float32Array(m*g*d),E=new Float32Array(f*g*d);for(let T=0;T<d;T++){const y=T%3*2/3-1,U=T>2?0:-1,x=[y,U,0,y+2/3,U,0,y+2/3,U+1,0,y,U,0,y+2/3,U+1,0,y,U+1,0];M.set(x,_*g*T),v.set(h,m*g*T);const S=[T,T,T,T,T,T];E.set(S,f*g*T)}const R=new ze;R.setAttribute("position",new Le(M,_)),R.setAttribute("uv",new Le(v,m)),R.setAttribute("faceIndex",new Le(E,f)),t.push(R),s>Fi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new De(i,t,e);return n.texture.mapping=vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wp(i,t,e){const n=new Float32Array(ci),s=new O(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function ul(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function hl(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function qa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ap(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ea||c===Ta,u=c===Gi||c===Vi;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=t.get(a);return e===null&&(e=new ll(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),t.set(a,p),p.texture}else{if(t.has(a))return t.get(a).texture;{const p=a.image;if(l&&p&&p.height>0||u&&p&&s(p)){e===null&&(e=new ll(i));const h=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cp(i,t,e,n){const s={},r=new WeakMap;function o(p){const h=p.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(p,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(p){const h=p.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const d=p.morphAttributes;for(const g in d){const _=d[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(p){const h=[],d=p.index,g=p.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let v=0,E=M.length;v<E;v+=3){const R=M[v+0],T=M[v+1],y=M[v+2];h.push(R,T,T,y,y,R)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,E=M.length/3-1;v<E;v+=3){const R=v+0,T=v+1,y=v+2;h.push(R,T,T,y,y,R)}}else return;const m=new(Mc(h)?Rc:Ac)(h,1);m.version=_;const f=r.get(p);f&&t.remove(f),r.set(p,m)}function u(p){const h=r.get(p);if(h){const d=p.index;d!==null&&h.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:u}}function Pp(i,t,e,n){const s=n.isWebGL2;let r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function u(d,g){i.drawElements(r,g,a,d*c),e.update(g,r,1)}function p(d,g,_){if(_===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,d*c,_),e.update(g,r,_)}function h(d,g,_){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<_;f++)this.render(d[f]/c,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,_);let f=0;for(let M=0;M<_;M++)f+=g[M];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=p,this.renderMultiDraw=h}function Lp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dp(i,t){return i[0]-t[0]}function Up(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Ip(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,o=new fe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,p){const h=l.morphTargetInfluences;if(t.isWebGL2===!0){const d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0;let _=r.get(u);if(_===void 0||_.count!==g){let P=function(){D.dispose(),r.delete(u),u.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let U=0;M===!0&&(U=1),v===!0&&(U=2),E===!0&&(U=3);let x=u.attributes.position.count*U,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const L=new Float32Array(x*S*4*g),D=new bc(L,x,S,g);D.type=Pn,D.needsUpdate=!0;const G=U*4;for(let F=0;F<g;F++){const q=R[F],Y=T[F],Z=y[F],I=x*S*4*F;for(let z=0;z<q.count;z++){const $=z*G;M===!0&&(o.fromBufferAttribute(q,z),L[I+$+0]=o.x,L[I+$+1]=o.y,L[I+$+2]=o.z,L[I+$+3]=0),v===!0&&(o.fromBufferAttribute(Y,z),L[I+$+4]=o.x,L[I+$+5]=o.y,L[I+$+6]=o.z,L[I+$+7]=0),E===!0&&(o.fromBufferAttribute(Z,z),L[I+$+8]=o.x,L[I+$+9]=o.y,L[I+$+10]=o.z,L[I+$+11]=Z.itemSize===4?o.w:1)}}_={count:g,texture:D,size:new ee(x,S)},r.set(u,_),u.addEventListener("dispose",P)}let m=0;for(let M=0;M<h.length;M++)m+=h[M];const f=u.morphTargetsRelative?1:1-m;p.getUniforms().setValue(i,"morphTargetBaseInfluence",f),p.getUniforms().setValue(i,"morphTargetInfluences",h),p.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{const d=h===void 0?0:h.length;let g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let v=0;v<d;v++)g[v]=[v,0];n[u.id]=g}for(let v=0;v<d;v++){const E=g[v];E[0]=v,E[1]=h[v]}g.sort(Up);for(let v=0;v<8;v++)v<d&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Dp);const _=u.morphAttributes.position,m=u.morphAttributes.normal;let f=0;for(let v=0;v<8;v++){const E=a[v],R=E[0],T=E[1];R!==Number.MAX_SAFE_INTEGER&&T?(_&&u.getAttribute("morphTarget"+v)!==_[R]&&u.setAttribute("morphTarget"+v,_[R]),m&&u.getAttribute("morphNormal"+v)!==m[R]&&u.setAttribute("morphNormal"+v,m[R]),s[v]=T,f+=T):(_&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}const M=u.morphTargetsRelative?1:1-f;p.getUniforms().setValue(i,"morphTargetBaseInfluence",M),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Np(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,p=t.get(c,u);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return p}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Sr extends ke{constructor(t,e,n,s,r,o,a,c,l,u){if(u=u!==void 0?u:Un,u!==Un&&u!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Un&&(n=vn),n===void 0&&u===Hi&&(n=ui),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pe,this.minFilter=c!==void 0?c:Pe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Uc=new ke,Ic=new Sr(1,1);Ic.compareFunction=Ga;const Nc=new bc,Fc=new vh,Oc=new Pc,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function ji(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function br(i,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ae(e,n)}}function Gp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Ae(e,n)}}function Vp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Ae(e,n)}}function Hp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Yp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function $p(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Ic:Uc;e.setTexture2D(t||r,s)}function Jp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fc,s)}function Qp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oc,s)}function tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nc,s)}function em(i){switch(i){case 5126:return Fp;case 35664:return Op;case 35665:return Bp;case 35666:return zp;case 35674:return kp;case 35675:return Gp;case 35676:return Vp;case 5124:case 35670:return Hp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return Yp;case 36294:return jp;case 36295:return Kp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(i,t){i.uniform1fv(this.addr,t)}function im(i,t){const e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function sm(i,t){const e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function rm(i,t){const e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function am(i,t){const e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function om(i,t){const e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lm(i,t){const e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function hm(i,t){i.uniform3iv(this.addr,t)}function dm(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function pm(i,t){i.uniform2uiv(this.addr,t)}function mm(i,t){i.uniform3uiv(this.addr,t)}function gm(i,t){i.uniform4uiv(this.addr,t)}function _m(i,t,e){const n=this.cache,s=t.length,r=br(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uc,r[o])}function vm(i,t,e){const n=this.cache,s=t.length,r=br(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fc,r[o])}function xm(i,t,e){const n=this.cache,s=t.length,r=br(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oc,r[o])}function Mm(i,t,e){const n=this.cache,s=t.length,r=br(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nc,r[o])}function ym(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return am;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return um;case 35668:case 35672:return hm;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Mm}}class Sm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ym(e.type)}}class Em{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),o=fa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_l(e,l===void 0?new Sm(a,i,t):new bm(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Em(a),_l(e,p)),e=p}}}class ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wm=37297;let Am=0;function Rm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Cm(i){const t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(i);let n;switch(t===e?n="":t===fr&&e===dr?n="LinearDisplayP3ToLinearSRGB":t===dr&&e===fr&&(n="LinearSRGBToLinearDisplayP3"),i){case Fn:case xr:return[n,"LinearTransferOETF"];case Ie:case ka:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function xl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rm(i.getShaderSource(t),o)}else return s}function Pm(i,t){const e=Cm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Lm(i,t){let e;switch(t){case wu:e="Linear";break;case Au:e="Reinhard";break;case Ru:e="OptimizedCineon";break;case Cu:e="ACESFilmic";break;case Lu:e="AgX";break;case Pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Dm(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Oi).join(`
`)}function Um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Oi).join(`
`)}function Im(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oi(i){return i!==""}function Ml(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(Fm,Bm)}const Om=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Bm(i,t){let e=qt[t];if(e===void 0){const n=Om.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(i){return i.replace(zm,km)}function km(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Vm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uc:t="ENVMAP_BLENDING_MULTIPLY";break;case Eu:t="ENVMAP_BLENDING_MIX";break;case Tu:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Gm(e),l=Vm(e),u=Hm(e),p=Wm(e),h=Xm(e),d=e.isWebGL2?"":Dm(e),g=Um(e),_=Im(r),m=s.createProgram();let f,M,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Oi).join(`
`),f.length>0&&(f+=`
`),M=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Oi).join(`
`),M.length>0&&(M+=`
`)):(f=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),M=[d,bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oi).join(`
`)),o=Pa(o),o=Ml(o,e),o=yl(o,e),a=Pa(a),a=Ml(a,e),a=yl(a,e),o=Sl(o),a=Sl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const E=v+f+o,R=v+M+a,T=vl(s,s.VERTEX_SHADER,E),y=vl(s,s.FRAGMENT_SHADER,R);s.attachShader(m,T),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(D){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(y).trim();let q=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,y);else{const Z=xl(s,T,"vertex"),I=xl(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+Z+`
`+I)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||F==="")&&(Y=!1);Y&&(D.diagnostics={runnable:q,programLog:G,vertexShader:{log:P,prefix:f},fragmentShader:{log:F,prefix:M}})}s.deleteShader(T),s.deleteShader(y),x=new ir(s,m),S=Nm(s,m)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let S;this.getAttributes=function(){return S===void 0&&U(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,wm)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=y,this}let Ym=0;class jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Km(t),e.set(t,n)),n}}class Km{constructor(t){this.id=Ym++,this.code=t,this.usedTimes=0}}function Zm(i,t,e,n,s,r,o){const a=new Ec,c=new jm,l=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function m(x,S,L,D,G){const P=D.fog,F=G.geometry,q=x.isMeshStandardMaterial?D.environment:null,Y=(x.isMeshStandardMaterial?e:t).get(x.envMap||q),Z=Y&&Y.mapping===vr?Y.image.height:null,I=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=z!==void 0?z.length:0;let Q=0;F.morphAttributes.position!==void 0&&(Q=1),F.morphAttributes.normal!==void 0&&(Q=2),F.morphAttributes.color!==void 0&&(Q=3);let k,J,et,ft;if(I){const Ft=mn[I];k=Ft.vertexShader,J=Ft.fragmentShader}else k=x.vertexShader,J=x.fragmentShader,c.update(x),et=c.getVertexShaderID(x),ft=c.getFragmentShaderID(x);const _t=i.getRenderTarget(),Mt=G.isInstancedMesh===!0,Et=G.isBatchedMesh===!0,wt=!!x.map,Kt=!!x.matcap,H=!!Y,ve=!!x.aoMap,At=!!x.lightMap,Rt=!!x.bumpMap,yt=!!x.normalMap,he=!!x.displacementMap,Gt=!!x.emissiveMap,A=!!x.metalnessMap,b=!!x.roughnessMap,W=x.anisotropy>0,at=x.clearcoat>0,st=x.iridescence>0,nt=x.sheen>0,St=x.transmission>0,ct=W&&!!x.anisotropyMap,xt=at&&!!x.clearcoatMap,Pt=at&&!!x.clearcoatNormalMap,Vt=at&&!!x.clearcoatRoughnessMap,it=st&&!!x.iridescenceMap,ae=st&&!!x.iridescenceThicknessMap,Ht=nt&&!!x.sheenColorMap,Nt=nt&&!!x.sheenRoughnessMap,bt=!!x.specularMap,pt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,re=St&&!!x.transmissionMap,pe=St&&!!x.thicknessMap,Wt=!!x.gradientMap,lt=!!x.alphaMap,N=x.alphaTest>0,dt=!!x.alphaHash,ht=!!x.extensions,Ut=!!F.attributes.uv1,C=!!F.attributes.uv2,rt=!!F.attributes.uv3;let tt=jn;return x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(tt=i.toneMapping),{isWebGL2:u,shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:k,fragmentShader:J,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Et,instancing:Mt,instancingColor:Mt&&G.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Fn,map:wt,matcap:Kt,envMap:H,envMapMode:H&&Y.mapping,envMapCubeUVHeight:Z,aoMap:ve,lightMap:At,bumpMap:Rt,normalMap:yt,displacementMap:h&&he,emissiveMap:Gt,normalMapObjectSpace:yt&&x.normalMapType===Xu,normalMapTangentSpace:yt&&x.normalMapType===za,metalnessMap:A,roughnessMap:b,anisotropy:W,anisotropyMap:ct,clearcoat:at,clearcoatMap:xt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Vt,iridescence:st,iridescenceMap:it,iridescenceThicknessMap:ae,sheen:nt,sheenColorMap:Ht,sheenRoughnessMap:Nt,specularMap:bt,specularColorMap:pt,specularIntensityMap:Bt,transmission:St,transmissionMap:re,thicknessMap:pe,gradientMap:Wt,opaque:x.transparent===!1&&x.blending===zi,alphaMap:lt,alphaTest:N,alphaHash:dt,combine:x.combine,mapUv:wt&&_(x.map.channel),aoMapUv:ve&&_(x.aoMap.channel),lightMapUv:At&&_(x.lightMap.channel),bumpMapUv:Rt&&_(x.bumpMap.channel),normalMapUv:yt&&_(x.normalMap.channel),displacementMapUv:he&&_(x.displacementMap.channel),emissiveMapUv:Gt&&_(x.emissiveMap.channel),metalnessMapUv:A&&_(x.metalnessMap.channel),roughnessMapUv:b&&_(x.roughnessMap.channel),anisotropyMapUv:ct&&_(x.anisotropyMap.channel),clearcoatMapUv:xt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(x.sheenRoughnessMap.channel),specularMapUv:bt&&_(x.specularMap.channel),specularColorMapUv:pt&&_(x.specularColorMap.channel),specularIntensityMapUv:Bt&&_(x.specularIntensityMap.channel),transmissionMapUv:re&&_(x.transmissionMap.channel),thicknessMapUv:pe&&_(x.thicknessMap.channel),alphaMapUv:lt&&_(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||W),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Ut,vertexUv2s:C,vertexUv3s:rt,pointsUvs:G.isPoints===!0&&!!F.attributes.uv&&(wt||lt),fog:!!P,useFog:x.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:G.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ht&&x.extensions.derivatives===!0,extensionFragDepth:ht&&x.extensions.fragDepth===!0,extensionDrawBuffers:ht&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function f(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(M(S,x),v(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function M(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function v(x,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function E(x){const S=g[x.type];let L;if(S){const D=mn[S];L=Lh.clone(D.uniforms)}else L=x.uniforms;return L}function R(x,S){let L;for(let D=0,G=l.length;D<G;D++){const P=l[D];if(P.cacheKey===S){L=P,++L.usedTimes;break}}return L===void 0&&(L=new qm(i,S,x,r),l.push(L)),L}function T(x){if(--x.usedTimes===0){const S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),x.destroy()}}function y(x){c.remove(x)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:R,releaseProgram:T,releaseShaderCache:y,programs:l,dispose:U}}function $m(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,h,d,g,_,m){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:h,material:d,groupOrder:g,renderOrder:p.renderOrder,z:_,group:m},i[t]=f):(f.id=p.id,f.object=p,f.geometry=h,f.material=d,f.groupOrder=g,f.renderOrder=p.renderOrder,f.z=_,f.group=m),t++,f}function a(p,h,d,g,_,m){const f=o(p,h,d,g,_,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(p,h,d,g,_,m){const f=o(p,h,d,g,_,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(p,h){e.length>1&&e.sort(p||Jm),n.length>1&&n.sort(h||El),s.length>1&&s.sort(h||El)}function u(){for(let p=t,h=i.length;p<h;p++){const d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Qm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tl,i.set(n,[o])):s>=r.length?(o=new Tl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function e0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let n0=0;function i0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s0(i,t){const e=new t0,n=e0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new O);const r=new O,o=new ie,a=new ie;function c(u,p){let h=0,d=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let _=0,m=0,f=0,M=0,v=0,E=0,R=0,T=0,y=0,U=0,x=0;u.sort(i0);const S=p===!0?Math.PI:1;for(let D=0,G=u.length;D<G;D++){const P=u[D],F=P.color,q=P.intensity,Y=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*q*S,d+=F.g*q*S,g+=F.b*q*S;else if(P.isLightProbe){for(let I=0;I<9;I++)s.probe[I].addScaledVector(P.sh.coefficients[I],q);x++}else if(P.isDirectionalLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){const z=P.shadow,$=n.get(P);$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,s.directionalShadow[_]=$,s.directionalShadowMap[_]=Z,s.directionalShadowMatrix[_]=P.shadow.matrix,E++}s.directional[_]=I,_++}else if(P.isSpotLight){const I=e.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(F).multiplyScalar(q*S),I.distance=Y,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,s.spot[f]=I;const z=P.shadow;if(P.map&&(s.spotLightMap[y]=P.map,y++,z.updateMatrices(P),P.castShadow&&U++),s.spotLightMatrix[f]=z.matrix,P.castShadow){const $=n.get(P);$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,s.spotShadow[f]=$,s.spotShadowMap[f]=Z,T++}f++}else if(P.isRectAreaLight){const I=e.get(P);I.color.copy(F).multiplyScalar(q),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),s.rectArea[M]=I,M++}else if(P.isPointLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity*S),I.distance=P.distance,I.decay=P.decay,P.castShadow){const z=P.shadow,$=n.get(P);$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=P.shadow.matrix,R++}s.point[m]=I,m++}else if(P.isHemisphereLight){const I=e.get(P);I.skyColor.copy(P.color).multiplyScalar(q*S),I.groundColor.copy(P.groundColor).multiplyScalar(q*S),s.hemi[v]=I,v++}}M>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=g;const L=s.hash;(L.directionalLength!==_||L.pointLength!==m||L.spotLength!==f||L.rectAreaLength!==M||L.hemiLength!==v||L.numDirectionalShadows!==E||L.numPointShadows!==R||L.numSpotShadows!==T||L.numSpotMaps!==y||L.numLightProbes!==x)&&(s.directional.length=_,s.spot.length=f,s.rectArea.length=M,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+y-U,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=x,L.directionalLength=_,L.pointLength=m,L.spotLength=f,L.rectAreaLength=M,L.hemiLength=v,L.numDirectionalShadows=E,L.numPointShadows=R,L.numSpotShadows=T,L.numSpotMaps=y,L.numLightProbes=x,s.version=n0++)}function l(u,p){let h=0,d=0,g=0,_=0,m=0;const f=p.matrixWorldInverse;for(let M=0,v=u.length;M<v;M++){const E=u[M];if(E.isDirectionalLight){const R=s.directional[h];R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),h++}else if(E.isSpotLight){const R=s.spot[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),g++}else if(E.isRectAreaLight){const R=s.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),a.identity(),o.copy(E.matrixWorld),o.premultiply(f),a.extractRotation(o),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const R=s.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){const R=s.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function wl(i,t){const e=new s0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(p){n.push(p)}function a(p){s.push(p)}function c(p){e.setup(n,p)}function l(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function r0(i,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let c;return a===void 0?(c=new wl(i,t),e.set(r,[c])):o>=a.length?(c=new wl(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}class a0 extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o0 extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u0(i,t,e){let n=new Wa;const s=new ee,r=new ee,o=new fe,a=new a0({depthPacking:Wu}),c=new o0,l={},u=e.maxTextureSize,p={[Kn]:qe,[qe]:Kn,[gn]:gn},h=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ke(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let f=this.type;this.render=function(T,y,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const G=f!==An&&this.type===An,P=f===An&&this.type!==An;for(let F=0,q=T.length;F<q;F++){const Y=T[F],Z=Y.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const I=Z.getFrameExtents();if(s.multiply(I),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/I.x),s.x=r.x*I.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/I.y),s.y=r.y*I.y,Z.mapSize.y=r.y)),Z.map===null||G===!0||P===!0){const $=this.type!==An?{minFilter:Pe,magFilter:Pe}:{};Z.map!==null&&Z.map.dispose(),Z.map=new De(s.x,s.y,$),Z.map.texture.name=Y.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const z=Z.getViewportCount();for(let $=0;$<z;$++){const Q=Z.getViewport($);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o),Z.updateMatrices(Y,$),n=Z.getFrustum(),E(y,U,Z.camera,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===An&&M(Z,U),Z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(x,S,L)};function M(T,y){const U=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new De(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,U,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,U,d,_,null)}function v(T,y,U,x){let S=null;const L=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=U.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const D=S.uuid,G=y.uuid;let P=l[D];P===void 0&&(P={},l[D]=P);let F=P[G];F===void 0&&(F=S.clone(),P[G]=F,y.addEventListener("dispose",R)),S=F}if(S.visible=y.visible,S.wireframe=y.wireframe,x===An?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:p[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=U}return S}function E(T,y,U,x,S){if(T.visible===!1)return;if(T.layers.test(y.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const G=t.update(T),P=T.material;if(Array.isArray(P)){const F=G.groups;for(let q=0,Y=F.length;q<Y;q++){const Z=F[q],I=P[Z.materialIndex];if(I&&I.visible){const z=v(T,I,x,S);T.onBeforeShadow(i,T,y,U,G,z,Z),i.renderBufferDirect(U,null,G,z,T,Z),T.onAfterShadow(i,T,y,U,G,z,Z)}}}else if(P.visible){const F=v(T,P,x,S);T.onBeforeShadow(i,T,y,U,G,F,null),i.renderBufferDirect(U,null,G,F,T,null),T.onAfterShadow(i,T,y,U,G,F,null)}}const D=T.children;for(let G=0,P=D.length;G<P;G++)E(D[G],y,U,x,S)}function R(T){T.target.removeEventListener("dispose",R);for(const U in l){const x=l[U],S=T.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function h0(i,t,e){const n=e.isWebGL2;function s(){let N=!1;const dt=new fe;let ht=null;const Ut=new fe(0,0,0,0);return{setMask:function(C){ht!==C&&!N&&(i.colorMask(C,C,C,C),ht=C)},setLocked:function(C){N=C},setClear:function(C,rt,tt,mt,Ft){Ft===!0&&(C*=mt,rt*=mt,tt*=mt),dt.set(C,rt,tt,mt),Ut.equals(dt)===!1&&(i.clearColor(C,rt,tt,mt),Ut.copy(dt))},reset:function(){N=!1,ht=null,Ut.set(-1,0,0,0)}}}function r(){let N=!1,dt=null,ht=null,Ut=null;return{setTest:function(C){C?Et(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(C){dt!==C&&!N&&(i.depthMask(C),dt=C)},setFunc:function(C){if(ht!==C){switch(C){case _u:i.depthFunc(i.NEVER);break;case vu:i.depthFunc(i.ALWAYS);break;case xu:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Mu:i.depthFunc(i.EQUAL);break;case yu:i.depthFunc(i.GEQUAL);break;case Su:i.depthFunc(i.GREATER);break;case bu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=C}},setLocked:function(C){N=C},setClear:function(C){Ut!==C&&(i.clearDepth(C),Ut=C)},reset:function(){N=!1,dt=null,ht=null,Ut=null}}}function o(){let N=!1,dt=null,ht=null,Ut=null,C=null,rt=null,tt=null,mt=null,Ft=null;return{setTest:function(ot){N||(ot?Et(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ot){dt!==ot&&!N&&(i.stencilMask(ot),dt=ot)},setFunc:function(ot,te,Yt){(ht!==ot||Ut!==te||C!==Yt)&&(i.stencilFunc(ot,te,Yt),ht=ot,Ut=te,C=Yt)},setOp:function(ot,te,Yt){(rt!==ot||tt!==te||mt!==Yt)&&(i.stencilOp(ot,te,Yt),rt=ot,tt=te,mt=Yt)},setLocked:function(ot){N=ot},setClear:function(ot){Ft!==ot&&(i.clearStencil(ot),Ft=ot)},reset:function(){N=!1,dt=null,ht=null,Ut=null,C=null,rt=null,tt=null,mt=null,Ft=null}}}const a=new s,c=new r,l=new o,u=new WeakMap,p=new WeakMap;let h={},d={},g=new WeakMap,_=[],m=null,f=!1,M=null,v=null,E=null,R=null,T=null,y=null,U=null,x=new Jt(0,0,0),S=0,L=!1,D=null,G=null,P=null,F=null,q=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,I=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(z)[1]),Z=I>=1):z.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Z=I>=2);let $=null,Q={};const k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),et=new fe().fromArray(k),ft=new fe().fromArray(J);function _t(N,dt,ht,Ut){const C=new Uint8Array(4),rt=i.createTexture();i.bindTexture(N,rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ht;tt++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(dt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(dt+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return rt}const Mt={};Mt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Mt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Et(i.DEPTH_TEST),c.setFunc(ar),Gt(!1),A(io),Et(i.CULL_FACE),yt(fn);function Et(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Kt(N,dt){return d[N]!==dt?(i.bindFramebuffer(N,dt),d[N]=dt,n&&(N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt)),!0):!1}function H(N,dt){let ht=_,Ut=!1;if(N)if(ht=g.get(dt),ht===void 0&&(ht=[],g.set(dt,ht)),N.isWebGLMultipleRenderTargets){const C=N.texture;if(ht.length!==C.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,tt=C.length;rt<tt;rt++)ht[rt]=i.COLOR_ATTACHMENT0+rt;ht.length=C.length,Ut=!0}}else ht[0]!==i.COLOR_ATTACHMENT0&&(ht[0]=i.COLOR_ATTACHMENT0,Ut=!0);else ht[0]!==i.BACK&&(ht[0]=i.BACK,Ut=!0);Ut&&(e.isWebGL2?i.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function ve(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const At={[Cn]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};if(n)At[oo]=i.MIN,At[lo]=i.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(At[oo]=N.MIN_EXT,At[lo]=N.MAX_EXT)}const Rt={[ru]:i.ZERO,[sr]:i.ONE,[au]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[rr]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(N,dt,ht,Ut,C,rt,tt,mt,Ft,ot){if(N===fn){f===!0&&(wt(i.BLEND),f=!1);return}if(f===!1&&(Et(i.BLEND),f=!0),N!==Oa){if(N!==M||ot!==L){if((v!==Cn||T!==Cn)&&(i.blendEquation(i.FUNC_ADD),v=Cn,T=Cn),ot)switch(N){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ao:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ao:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,R=null,y=null,U=null,x.set(0,0,0),S=0,M=N,L=ot}return}C=C||dt,rt=rt||ht,tt=tt||Ut,(dt!==v||C!==T)&&(i.blendEquationSeparate(At[dt],At[C]),v=dt,T=C),(ht!==E||Ut!==R||rt!==y||tt!==U)&&(i.blendFuncSeparate(Rt[ht],Rt[Ut],Rt[rt],Rt[tt]),E=ht,R=Ut,y=rt,U=tt),(mt.equals(x)===!1||Ft!==S)&&(i.blendColor(mt.r,mt.g,mt.b,Ft),x.copy(mt),S=Ft),M=N,L=!1}function he(N,dt){N.side===gn?wt(i.CULL_FACE):Et(i.CULL_FACE);let ht=N.side===qe;dt&&(ht=!ht),Gt(ht),N.blending===zi&&N.transparent===!1?yt(fn):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);const Ut=N.stencilWrite;l.setTest(Ut),Ut&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),W(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function A(N){N!==tu?(Et(i.CULL_FACE),N!==G&&(N===io?i.cullFace(i.BACK):N===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),G=N}function b(N){N!==P&&(Z&&i.lineWidth(N),P=N)}function W(N,dt,ht){N?(Et(i.POLYGON_OFFSET_FILL),(F!==dt||q!==ht)&&(i.polygonOffset(dt,ht),F=dt,q=ht)):wt(i.POLYGON_OFFSET_FILL)}function at(N){N?Et(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function st(N){N===void 0&&(N=i.TEXTURE0+Y-1),$!==N&&(i.activeTexture(N),$=N)}function nt(N,dt,ht){ht===void 0&&($===null?ht=i.TEXTURE0+Y-1:ht=$);let Ut=Q[ht];Ut===void 0&&(Ut={type:void 0,texture:void 0},Q[ht]=Ut),(Ut.type!==N||Ut.texture!==dt)&&($!==ht&&(i.activeTexture(ht),$=ht),i.bindTexture(N,dt||Mt[N]),Ut.type=N,Ut.texture=dt)}function St(){const N=Q[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(N){et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function re(N){ft.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function pe(N,dt){let ht=p.get(dt);ht===void 0&&(ht=new WeakMap,p.set(dt,ht));let Ut=ht.get(N);Ut===void 0&&(Ut=i.getUniformBlockIndex(dt,N.name),ht.set(N,Ut))}function Wt(N,dt){const Ut=p.get(dt).get(N);u.get(dt)!==Ut&&(i.uniformBlockBinding(dt,Ut,N.__bindingPointIndex),u.set(dt,Ut))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,Q={},d={},g=new WeakMap,_=[],m=null,f=!1,M=null,v=null,E=null,R=null,T=null,y=null,U=null,x=new Jt(0,0,0),S=0,L=!1,D=null,G=null,P=null,F=null,q=null,et.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Et,disable:wt,bindFramebuffer:Kt,drawBuffers:H,useProgram:ve,setBlending:yt,setMaterial:he,setFlipSided:Gt,setCullFace:A,setLineWidth:b,setPolygonOffset:W,setScissorTest:at,activeTexture:st,bindTexture:nt,unbindTexture:St,compressedTexImage2D:ct,compressedTexImage3D:xt,texImage2D:bt,texImage3D:pt,updateUBOMapping:pe,uniformBlockBinding:Wt,texStorage2D:Ht,texStorage3D:Nt,texSubImage2D:Pt,texSubImage3D:Vt,compressedTexSubImage2D:it,compressedTexSubImage3D:ae,scissor:Bt,viewport:re,reset:lt}}function d0(i,t,e,n,s,r,o){const a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let p;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):ps("canvas")}function _(A,b,W,at){let st=1;if((A.width>at||A.height>at)&&(st=at/Math.max(A.width,A.height)),st<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const nt=b?mr:Math.floor,St=nt(st*A.width),ct=nt(st*A.height);p===void 0&&(p=g(St,ct));const xt=W?g(St,ct):p;return xt.width=St,xt.height=ct,xt.getContext("2d").drawImage(A,0,0,St,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+St+"x"+ct+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Ca(A.width)&&Ca(A.height)}function f(A){return a?!1:A.wrapS!==sn||A.wrapT!==sn||A.minFilter!==Pe&&A.minFilter!==Me}function M(A,b){return A.generateMipmaps&&b&&A.minFilter!==Pe&&A.minFilter!==Me}function v(A){i.generateMipmap(A)}function E(A,b,W,at,st=!1){if(a===!1)return b;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=b;if(b===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RGBA){const St=st?hr:le.getTransfer(at);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=St===me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function R(A,b,W){return M(A,W)===!0||A.isFramebufferTexture&&A.minFilter!==Pe&&A.minFilter!==Me?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){return A===Pe||A===uo||A===zr?i.NEAREST:i.LINEAR}function y(A){const b=A.target;b.removeEventListener("dispose",y),x(b),b.isVideoTexture&&u.delete(b)}function U(A){const b=A.target;b.removeEventListener("dispose",U),L(b)}function x(A){const b=n.get(A);if(b.__webglInit===void 0)return;const W=A.source,at=h.get(W);if(at){const st=at[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(A),Object.keys(at).length===0&&h.delete(W)}n.remove(A)}function S(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const W=A.source,at=h.get(W);delete at[b.__cacheKey],o.memory.textures--}function L(A){const b=A.texture,W=n.get(A),at=n.get(b);if(at.__webglTexture!==void 0&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(W.__webglFramebuffer[st]))for(let nt=0;nt<W.__webglFramebuffer[st].length;nt++)i.deleteFramebuffer(W.__webglFramebuffer[st][nt]);else i.deleteFramebuffer(W.__webglFramebuffer[st]);W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer[st])}else{if(Array.isArray(W.__webglFramebuffer))for(let st=0;st<W.__webglFramebuffer.length;st++)i.deleteFramebuffer(W.__webglFramebuffer[st]);else i.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&i.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let st=0;st<W.__webglColorRenderbuffer.length;st++)W.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(W.__webglColorRenderbuffer[st]);W.__webglDepthRenderbuffer&&i.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let st=0,nt=b.length;st<nt;st++){const St=n.get(b[st]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(b[st])}n.remove(b),n.remove(A)}let D=0;function G(){D=0}function P(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function F(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){const W=n.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){const at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,A,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Y(A,b){const W=n.get(A);if(A.version>0&&W.__version!==A.version){et(W,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Z(A,b){const W=n.get(A);if(A.version>0&&W.__version!==A.version){et(W,A,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function I(A,b){const W=n.get(A);if(A.version>0&&W.__version!==A.version){ft(W,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const z={[or]:i.REPEAT,[sn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},$={[Pe]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[Uu]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Q={[qu]:i.NEVER,[Ju]:i.ALWAYS,[Yu]:i.LESS,[Ga]:i.LEQUAL,[ju]:i.EQUAL,[$u]:i.GEQUAL,[Ku]:i.GREATER,[Zu]:i.NOTEQUAL};function k(A,b,W){if(W?(i.texParameteri(A,i.TEXTURE_WRAP_S,z[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,z[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,z[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,$[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,$[b.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==sn||b.wrapT!==sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,T(b.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==Pe&&b.minFilter!==Me&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const at=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===Pe||b.minFilter!==zr&&b.minFilter!==pi||b.type===Pn&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===fs&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(A,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function J(A,b){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",y));const at=b.source;let st=h.get(at);st===void 0&&(st={},h.set(at,st));const nt=F(b);if(nt!==A.__cacheKey){st[nt]===void 0&&(st[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[nt].usedTimes++;const St=st[A.__cacheKey];St!==void 0&&(st[A.__cacheKey].usedTimes--,St.usedTimes===0&&S(b)),A.__cacheKey=nt,A.__webglTexture=st[nt].texture}return W}function et(A,b,W){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);const st=J(A,b),nt=b.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+W);const St=n.get(nt);if(nt.version!==St.__version||st===!0){e.activeTexture(i.TEXTURE0+W);const ct=le.getPrimaries(le.workingColorSpace),xt=b.colorSpace===rn?null:le.getPrimaries(b.colorSpace),Pt=b.colorSpace===rn||ct===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Vt=f(b)&&m(b.image)===!1;let it=_(b.image,Vt,!1,s.maxTextureSize);it=Gt(b,it);const ae=m(it)||a,Ht=r.convert(b.format,b.colorSpace);let Nt=r.convert(b.type),bt=E(b.internalFormat,Ht,Nt,b.colorSpace,b.isVideoTexture);k(at,b,ae);let pt;const Bt=b.mipmaps,re=a&&b.isVideoTexture!==!0&&bt!==vc,pe=St.__version===void 0||st===!0,Wt=R(b,it,ae);if(b.isDepthTexture)bt=i.DEPTH_COMPONENT,a?b.type===Pn?bt=i.DEPTH_COMPONENT32F:b.type===vn?bt=i.DEPTH_COMPONENT24:b.type===ui?bt=i.DEPTH24_STENCIL8:bt=i.DEPTH_COMPONENT16:b.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Un&&bt===i.DEPTH_COMPONENT&&b.type!==Ba&&b.type!==vn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=vn,Nt=r.convert(b.type)),b.format===Hi&&bt===i.DEPTH_COMPONENT&&(bt=i.DEPTH_STENCIL,b.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ui,Nt=r.convert(b.type))),pe&&(re?e.texStorage2D(i.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,Ht,Nt,null));else if(b.isDataTexture)if(Bt.length>0&&ae){re&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,bt,Bt[0].width,Bt[0].height);for(let lt=0,N=Bt.length;lt<N;lt++)pt=Bt[lt],re?e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt.width,pt.height,Ht,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,lt,bt,pt.width,pt.height,0,Ht,Nt,pt.data);b.generateMipmaps=!1}else re?(pe&&e.texStorage2D(i.TEXTURE_2D,Wt,bt,it.width,it.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Ht,Nt,it.data)):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,Ht,Nt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,bt,Bt[0].width,Bt[0].height,it.depth);for(let lt=0,N=Bt.length;lt<N;lt++)pt=Bt[lt],b.format!==tn?Ht!==null?re?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,pt.width,pt.height,it.depth,Ht,pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,bt,pt.width,pt.height,it.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,pt.width,pt.height,it.depth,Ht,Nt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,bt,pt.width,pt.height,it.depth,0,Ht,Nt,pt.data)}else{re&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,bt,Bt[0].width,Bt[0].height);for(let lt=0,N=Bt.length;lt<N;lt++)pt=Bt[lt],b.format!==tn?Ht!==null?re?e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,pt.width,pt.height,Ht,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,bt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt.width,pt.height,Ht,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,lt,bt,pt.width,pt.height,0,Ht,Nt,pt.data)}else if(b.isDataArrayTexture)re?(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,bt,it.width,it.height,it.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Ht,Nt,it.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,Ht,Nt,it.data);else if(b.isData3DTexture)re?(pe&&e.texStorage3D(i.TEXTURE_3D,Wt,bt,it.width,it.height,it.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Ht,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,Ht,Nt,it.data);else if(b.isFramebufferTexture){if(pe)if(re)e.texStorage2D(i.TEXTURE_2D,Wt,bt,it.width,it.height);else{let lt=it.width,N=it.height;for(let dt=0;dt<Wt;dt++)e.texImage2D(i.TEXTURE_2D,dt,bt,lt,N,0,Ht,Nt,null),lt>>=1,N>>=1}}else if(Bt.length>0&&ae){re&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,bt,Bt[0].width,Bt[0].height);for(let lt=0,N=Bt.length;lt<N;lt++)pt=Bt[lt],re?e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ht,Nt,pt):e.texImage2D(i.TEXTURE_2D,lt,bt,Ht,Nt,pt);b.generateMipmaps=!1}else re?(pe&&e.texStorage2D(i.TEXTURE_2D,Wt,bt,it.width,it.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Nt,it)):e.texImage2D(i.TEXTURE_2D,0,bt,Ht,Nt,it);M(b,ae)&&v(at),St.__version=nt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,W){if(b.image.length!==6)return;const at=J(A,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);const nt=n.get(st);if(st.version!==nt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const St=le.getPrimaries(le.workingColorSpace),ct=b.colorSpace===rn?null:le.getPrimaries(b.colorSpace),xt=b.colorSpace===rn||St===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Vt=b.image[0]&&b.image[0].isDataTexture,it=[];for(let lt=0;lt<6;lt++)!Pt&&!Vt?it[lt]=_(b.image[lt],!1,!0,s.maxCubemapSize):it[lt]=Vt?b.image[lt].image:b.image[lt],it[lt]=Gt(b,it[lt]);const ae=it[0],Ht=m(ae)||a,Nt=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),pt=E(b.internalFormat,Nt,bt,b.colorSpace),Bt=a&&b.isVideoTexture!==!0,re=nt.__version===void 0||at===!0;let pe=R(b,ae,Ht);k(i.TEXTURE_CUBE_MAP,b,Ht);let Wt;if(Pt){Bt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,pt,ae.width,ae.height);for(let lt=0;lt<6;lt++){Wt=it[lt].mipmaps;for(let N=0;N<Wt.length;N++){const dt=Wt[N];b.format!==tn?Nt!==null?Bt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N,pt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N,0,0,dt.width,dt.height,Nt,bt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N,pt,dt.width,dt.height,0,Nt,bt,dt.data)}}}else{Wt=b.mipmaps,Bt&&re&&(Wt.length>0&&pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,pt,it[0].width,it[0].height));for(let lt=0;lt<6;lt++)if(Vt){Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,it[lt].width,it[lt].height,Nt,bt,it[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pt,it[lt].width,it[lt].height,0,Nt,bt,it[lt].data);for(let N=0;N<Wt.length;N++){const ht=Wt[N].image[lt].image;Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N+1,0,0,ht.width,ht.height,Nt,bt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N+1,pt,ht.width,ht.height,0,Nt,bt,ht.data)}}else{Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt,bt,it[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pt,Nt,bt,it[lt]);for(let N=0;N<Wt.length;N++){const dt=Wt[N];Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N+1,0,0,Nt,bt,dt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,N+1,pt,Nt,bt,dt.image[lt])}}}M(b,Ht)&&v(i.TEXTURE_CUBE_MAP),nt.__version=st.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function _t(A,b,W,at,st,nt){const St=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),xt=E(W.internalFormat,St,ct,W.colorSpace);if(!n.get(b).__hasExternalTextures){const Vt=Math.max(1,b.width>>nt),it=Math.max(1,b.height>>nt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,nt,xt,Vt,it,b.depth,0,St,ct,null):e.texImage2D(st,nt,xt,Vt,it,0,St,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,n.get(W).__webglTexture,0,Rt(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,n.get(W).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let at=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||yt(b)){const st=b.depthTexture;st&&st.isDepthTexture&&(st.type===Pn?at=i.DEPTH_COMPONENT32F:st.type===vn&&(at=i.DEPTH_COMPONENT24));const nt=Rt(b);yt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,at,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){const at=Rt(b);W&&yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,b.width,b.height):yt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{const at=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let st=0;st<at.length;st++){const nt=at[st],St=r.convert(nt.format,nt.colorSpace),ct=r.convert(nt.type),xt=E(nt.internalFormat,St,ct,nt.colorSpace),Pt=Rt(b);W&&yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,b.width,b.height):yt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const at=n.get(b.depthTexture).__webglTexture,st=Rt(b);if(b.depthTexture.format===Un)yt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===Hi)yt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function wt(A){const b=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,A)}else if(W){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]=i.createRenderbuffer(),Mt(b.__webglDepthbuffer[at],A,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),Mt(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(A,b,W){const at=n.get(A);b!==void 0&&_t(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&wt(A)}function H(A){const b=A.texture,W=n.get(A),at=n.get(b);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,o.memory.textures++);const st=A.isWebGLCubeRenderTarget===!0,nt=A.isWebGLMultipleRenderTargets===!0,St=m(A)||a;if(st){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let xt=0;xt<b.mipmaps.length;xt++)W.__webglFramebuffer[ct][xt]=i.createFramebuffer()}else W.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)W.__webglFramebuffer[ct]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(nt)if(s.drawBuffers){const ct=A.texture;for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Vt=n.get(ct[xt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&yt(A)===!1){const ct=nt?b:[b];W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){const Pt=ct[xt];W.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);const Vt=r.convert(Pt.format,Pt.colorSpace),it=r.convert(Pt.type),ae=E(Pt.internalFormat,Vt,it,Pt.colorSpace,A.isXRRenderTarget===!0),Ht=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),k(i.TEXTURE_CUBE_MAP,b,St);for(let ct=0;ct<6;ct++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)_t(W.__webglFramebuffer[ct][xt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else _t(W.__webglFramebuffer[ct],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);M(b,St)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){const ct=A.texture;for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Vt=ct[xt],it=n.get(Vt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),k(i.TEXTURE_2D,Vt,St),_t(W.__webglFramebuffer,A,Vt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),M(Vt,St)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ct,at.__webglTexture),k(ct,b,St),a&&b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)_t(W.__webglFramebuffer[xt],A,b,i.COLOR_ATTACHMENT0,ct,xt);else _t(W.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,ct,0);M(b,St)&&v(ct),e.unbindTexture()}A.depthBuffer&&wt(A)}function ve(A){const b=m(A)||a,W=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let at=0,st=W.length;at<st;at++){const nt=W[at];if(M(nt,b)){const St=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ct=n.get(nt).__webglTexture;e.bindTexture(St,ct),v(St),e.unbindTexture()}}}function At(A){if(a&&A.samples>0&&yt(A)===!1){const b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],W=A.width,at=A.height;let st=i.COLOR_BUFFER_BIT;const nt=[],St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(A),xt=A.isWebGLMultipleRenderTargets===!0;if(xt)for(let Pt=0;Pt<b.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){nt.push(i.COLOR_ATTACHMENT0+Pt),A.depthBuffer&&nt.push(St);const Vt=ct.__ignoreDepthValues!==void 0?ct.__ignoreDepthValues:!1;if(Vt===!1&&(A.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),xt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Pt]),Vt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[St]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[St])),xt){const it=n.get(b[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,st,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<b.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Pt]);const Vt=n.get(b[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function yt(A){const b=n.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(A){const b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Gt(A,b){const W=A.colorSpace,at=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Ra||W!==Fn&&W!==rn&&(le.getTransfer(W)===me?a===!1?t.has("EXT_sRGB")===!0&&at===tn?(A.format=Ra,A.minFilter=Me,A.generateMipmaps=!1):b=yc.sRGBToLinear(b):(at!==tn||st!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=Z,this.setTextureCube=I,this.rebindTextures=Kt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=yt}function f0(i,t,e){const n=e.isWebGL2;function s(r,o=rn){let a;const c=le.getTransfer(o);if(r===Dn)return i.UNSIGNED_BYTE;if(r===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Iu)return i.BYTE;if(r===Nu)return i.SHORT;if(r===Ba)return i.UNSIGNED_SHORT;if(r===dc)return i.INT;if(r===vn)return i.UNSIGNED_INT;if(r===Pn)return i.FLOAT;if(r===fs)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fu)return i.ALPHA;if(r===tn)return i.RGBA;if(r===Ou)return i.LUMINANCE;if(r===Bu)return i.LUMINANCE_ALPHA;if(r===Un)return i.DEPTH_COMPONENT;if(r===Hi)return i.DEPTH_STENCIL;if(r===Ra)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===zu)return i.RED;if(r===mc)return i.RED_INTEGER;if(r===ku)return i.RG;if(r===gc)return i.RG_INTEGER;if(r===_c)return i.RGBA_INTEGER;if(r===kr||r===Gr||r===Vr||r===Hr)if(c===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===kr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===kr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ho||r===fo||r===po||r===mo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ho)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===po)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vc)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===go||r===_o)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===go)return c===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_o)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vo||r===xo||r===Mo||r===yo||r===So||r===bo||r===Eo||r===To||r===wo||r===Ao||r===Ro||r===Co||r===Po||r===Lo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===vo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===So)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Eo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===To)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ao)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ro)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Co)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Po)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lo)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wr||r===Do||r===Uo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Wr)return c===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Do)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gu||r===Io||r===No||r===Fo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Wr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Io)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===No)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ui?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class p0 extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class os extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new os;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class g0 extends qi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,d=null,g=null;const _=e.getContextAttributes();let m=null,f=null;const M=[],v=[],E=new ee;let R=null;const T=new Qe;T.layers.enable(1),T.viewport=new fe;const y=new Qe;y.layers.enable(2),y.viewport=new fe;const U=[T,y],x=new p0;x.layers.enable(1),x.layers.enable(2);let S=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=M[k];return J===void 0&&(J=new pa,M[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=M[k];return J===void 0&&(J=new pa,M[k]=J),J.getGripSpace()},this.getHand=function(k){let J=M[k];return J===void 0&&(J=new pa,M[k]=J),J.getHandSpace()};function D(k){const J=v.indexOf(k.inputSource);if(J===-1)return;const et=M[J];et!==void 0&&(et.update(k.inputSource,k.frame,l||o),et.dispatchEvent({type:k.type,data:k.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",P);for(let k=0;k<M.length;k++){const J=v[k];J!==null&&(v[k]=null,M[k].disconnect(J))}S=null,L=null,t.setRenderTarget(m),d=null,h=null,p=null,s=null,f=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const J={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new De(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,et=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?Hi:Un,et=_.stencil?ui:vn);const _t={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};p=new XRWebGLBinding(s,e),h=p.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),f=new De(h.textureWidth,h.textureHeight,{format:tn,type:Dn,depthTexture:new Sr(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const Mt=t.properties.get(f);Mt.__ignoreDepthValues=h.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(k){for(let J=0;J<k.removed.length;J++){const et=k.removed[J],ft=v.indexOf(et);ft>=0&&(v[ft]=null,M[ft].disconnect(et))}for(let J=0;J<k.added.length;J++){const et=k.added[J];let ft=v.indexOf(et);if(ft===-1){for(let Mt=0;Mt<M.length;Mt++)if(Mt>=v.length){v.push(et),ft=Mt;break}else if(v[Mt]===null){v[Mt]=et,ft=Mt;break}if(ft===-1)break}const _t=M[ft];_t&&_t.connect(et)}}const F=new O,q=new O;function Y(k,J,et){F.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(et.matrixWorld);const ft=F.distanceTo(q),_t=J.projectionMatrix.elements,Mt=et.projectionMatrix.elements,Et=_t[14]/(_t[10]-1),wt=_t[14]/(_t[10]+1),Kt=(_t[9]+1)/_t[5],H=(_t[9]-1)/_t[5],ve=(_t[8]-1)/_t[0],At=(Mt[8]+1)/Mt[0],Rt=Et*ve,yt=Et*At,he=ft/(-ve+At),Gt=he*-ve;J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Gt),k.translateZ(he),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();const A=Et+he,b=wt+he,W=Rt-Gt,at=yt+(ft-Gt),st=Kt*wt/b*A,nt=H*wt/b*A;k.projectionMatrix.makePerspective(W,at,st,nt,A,b),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function Z(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;x.near=y.near=T.near=k.near,x.far=y.far=T.far=k.far,(S!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,L=x.far);const J=k.parent,et=x.cameras;Z(x,J);for(let ft=0;ft<et.length;ft++)Z(et[ft],J);et.length===2?Y(x,T,y):x.projectionMatrix.copy(T.projectionMatrix),I(k,x,J)};function I(k,J,et){et===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(et.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Wi*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(k){c=k,h!==null&&(h.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)};let z=null;function $(k,J){if(u=J.getViewerPose(l||o),g=J,u!==null){const et=u.views;d!==null&&(t.setRenderTargetFramebuffer(f,d.framebuffer),t.setRenderTarget(f));let ft=!1;et.length!==x.cameras.length&&(x.cameras.length=0,ft=!0);for(let _t=0;_t<et.length;_t++){const Mt=et[_t];let Et=null;if(d!==null)Et=d.getViewport(Mt);else{const Kt=p.getViewSubImage(h,Mt);Et=Kt.viewport,_t===0&&(t.setRenderTargetTextures(f,Kt.colorTexture,h.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(f))}let wt=U[_t];wt===void 0&&(wt=new Qe,wt.layers.enable(_t),wt.viewport=new fe,U[_t]=wt),wt.matrix.fromArray(Mt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Mt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Et.x,Et.y,Et.width,Et.height),_t===0&&(x.matrix.copy(wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ft===!0&&x.cameras.push(wt)}}for(let et=0;et<M.length;et++){const ft=v[et],_t=M[et];ft!==null&&_t!==void 0&&_t.update(ft,J,l||o)}z&&z(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Q=new Lc;Q.setAnimationLoop($),this.setAnimationLoop=function(k){z=k},this.dispose=function(){}}}function _0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Cc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,v,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&d(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*v,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v0(i,t,e,n){let s={},r={},o=[];const a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,v){const E=v.program;n.uniformBlockBinding(M,E)}function l(M,v){let E=s[M.id];E===void 0&&(g(M),E=u(M),s[M.id]=E,M.addEventListener("dispose",m));const R=v.program;n.updateUBOMapping(M,R);const T=t.render.frame;r[M.id]!==T&&(h(M),r[M.id]=T)}function u(M){const v=p();M.__bindingPointIndex=v;const E=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function p(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=s[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,y=E.length;T<y;T++){const U=Array.isArray(E[T])?E[T]:[E[T]];for(let x=0,S=U.length;x<S;x++){const L=U[x];if(d(L,T,x,R)===!0){const D=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let P=0;for(let F=0;F<G.length;F++){const q=G[F],Y=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+P,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,E,R){const T=M.value,y=v+"_"+E;if(R[y]===void 0)return typeof T=="number"||typeof T=="boolean"?R[y]=T:R[y]=T.clone(),!0;{const U=R[y];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return R[y]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(M){const v=M.uniforms;let E=0;const R=16;for(let y=0,U=v.length;y<U;y++){const x=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,L=x.length;S<L;S++){const D=x[S],G=Array.isArray(D.value)?D.value:[D.value];for(let P=0,F=G.length;P<F;P++){const q=G[P],Y=_(q),Z=E%R;Z!==0&&R-Z<Y.boundary&&(E+=R-Z),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=Y.storage}}}const T=E%R;return T>0&&(E+=R-T),M.__size=E,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class Bc{constructor(t={}){const{canvas:e=fh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const f=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;const v=this;let E=!1,R=0,T=0,y=null,U=-1,x=null;const S=new fe,L=new fe;let D=null;const G=new Jt(0);let P=0,F=e.width,q=e.height,Y=1,Z=null,I=null;const z=new fe(0,0,F,q),$=new fe(0,0,F,q);let Q=!1;const k=new Wa;let J=!1,et=!1,ft=null;const _t=new ie,Mt=new ee,Et=new O,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Kt(){return y===null?Y:1}let H=n;function ve(w,B){for(let V=0;V<w.length;V++){const j=w[V],X=e.getContext(j,B);if(X!==null)return X}return null}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",dt,!1),H===null){const B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),H=ve(B,w),H===null)throw ve(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let At,Rt,yt,he,Gt,A,b,W,at,st,nt,St,ct,xt,Pt,Vt,it,ae,Ht,Nt,bt,pt,Bt,re;function pe(){At=new Rp(H),Rt=new Sp(H,At,t),At.init(Rt),pt=new f0(H,At,Rt),yt=new h0(H,At,Rt),he=new Lp(H),Gt=new $m,A=new d0(H,At,yt,Gt,Rt,pt,he),b=new Ep(v),W=new Ap(v),at=new Bh(H,Rt),Bt=new Mp(H,At,at,Rt),st=new Cp(H,at,he,Bt),nt=new Np(H,st,at,he),Ht=new Ip(H,Rt,A),Vt=new bp(Gt),St=new Zm(v,b,W,At,Rt,Bt,Vt),ct=new _0(v,Gt),xt=new Qm,Pt=new r0(At,Rt),ae=new xp(v,b,W,yt,nt,h,c),it=new u0(v,nt,Rt),re=new v0(H,he,Rt,yt),Nt=new yp(H,At,he,Rt),bt=new Pp(H,At,he,Rt),he.programs=St.programs,v.capabilities=Rt,v.extensions=At,v.properties=Gt,v.renderLists=xt,v.shadowMap=it,v.state=yt,v.info=he}pe();const Wt=new g0(v,H);this.xr=Wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(F,q,!1))},this.getSize=function(w){return w.set(F,q)},this.setSize=function(w,B,V=!0){if(Wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,q=B,e.width=Math.floor(w*Y),e.height=Math.floor(B*Y),V===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(F*Y,q*Y).floor()},this.setDrawingBufferSize=function(w,B,V){F=w,q=B,Y=V,e.width=Math.floor(w*V),e.height=Math.floor(B*V),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(z)},this.setViewport=function(w,B,V,j){w.isVector4?z.set(w.x,w.y,w.z,w.w):z.set(w,B,V,j),yt.viewport(S.copy(z).multiplyScalar(Y).floor())},this.getScissor=function(w){return w.copy($)},this.setScissor=function(w,B,V,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,B,V,j),yt.scissor(L.copy($).multiplyScalar(Y).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(w){yt.setScissorTest(Q=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){I=w},this.getClearColor=function(w){return w.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(w=!0,B=!0,V=!0){let j=0;if(w){let X=!1;if(y!==null){const gt=y.texture.format;X=gt===_c||gt===gc||gt===mc}if(X){const gt=y.texture.type,Tt=gt===Dn||gt===vn||gt===Ba||gt===ui||gt===fc||gt===pc,It=ae.getClearColor(),Ot=ae.getClearAlpha(),jt=It.r,zt=It.g,Xt=It.b;Tt?(d[0]=jt,d[1]=zt,d[2]=Xt,d[3]=Ot,H.clearBufferuiv(H.COLOR,0,d)):(g[0]=jt,g[1]=zt,g[2]=Xt,g[3]=Ot,H.clearBufferiv(H.COLOR,0,g))}else j|=H.COLOR_BUFFER_BIT}B&&(j|=H.DEPTH_BUFFER_BIT),V&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xt.dispose(),Pt.dispose(),Gt.dispose(),b.dispose(),W.dispose(),nt.dispose(),Bt.dispose(),re.dispose(),St.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",Ft),Wt.removeEventListener("sessionend",ot),ft&&(ft.dispose(),ft=null),te.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=he.autoReset,B=it.enabled,V=it.autoUpdate,j=it.needsUpdate,X=it.type;pe(),he.autoReset=w,it.enabled=B,it.autoUpdate=V,it.needsUpdate=j,it.type=X}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){const B=w.target;B.removeEventListener("dispose",ht),Ut(B)}function Ut(w){C(w),Gt.remove(w)}function C(w){const B=Gt.get(w).programs;B!==void 0&&(B.forEach(function(V){St.releaseProgram(V)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,V,j,X,gt){B===null&&(B=wt);const Tt=X.isMesh&&X.matrixWorld.determinant()<0,It=Es(w,B,V,j,X);yt.setMaterial(j,Tt);let Ot=V.index,jt=1;if(j.wireframe===!0){if(Ot=st.getWireframeAttribute(V),Ot===void 0)return;jt=2}const zt=V.drawRange,Xt=V.attributes.position;let be=zt.start*jt,Ze=(zt.start+zt.count)*jt;gt!==null&&(be=Math.max(be,gt.start*jt),Ze=Math.min(Ze,(gt.start+gt.count)*jt)),Ot!==null?(be=Math.max(be,0),Ze=Math.min(Ze,Ot.count)):Xt!=null&&(be=Math.max(be,0),Ze=Math.min(Ze,Xt.count));const Re=Ze-be;if(Re<0||Re===1/0)return;Bt.setup(X,j,It,V,Ot);let Mn,_e=Nt;if(Ot!==null&&(Mn=at.get(Ot),_e=bt,_e.setIndex(Mn)),X.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*Kt()),_e.setMode(H.LINES)):_e.setMode(H.TRIANGLES);else if(X.isLine){let Zt=j.linewidth;Zt===void 0&&(Zt=1),yt.setLineWidth(Zt*Kt()),X.isLineSegments?_e.setMode(H.LINES):X.isLineLoop?_e.setMode(H.LINE_LOOP):_e.setMode(H.LINE_STRIP)}else X.isPoints?_e.setMode(H.POINTS):X.isSprite&&_e.setMode(H.TRIANGLES);if(X.isBatchedMesh)_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)_e.renderInstances(be,Re,X.count);else if(V.isInstancedBufferGeometry){const Zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nr=Math.min(V.instanceCount,Zt);_e.renderInstances(be,Re,Nr)}else _e.render(be,Re)};function rt(w,B,V){w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Ee(w,B,V),w.side=Kn,w.needsUpdate=!0,Ee(w,B,V),w.side=gn):Ee(w,B,V)}this.compile=function(w,B,V=null){V===null&&(V=w),m=Pt.get(V),m.init(),M.push(m),V.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),w!==V&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(v._useLegacyLights);const j=new Set;return w.traverse(function(X){const gt=X.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){const It=gt[Tt];rt(It,V,X),j.add(It)}else rt(gt,V,X),j.add(gt)}),M.pop(),m=null,j},this.compileAsync=function(w,B,V=null){const j=this.compile(w,B,V);return new Promise(X=>{function gt(){if(j.forEach(function(Tt){Gt.get(Tt).currentProgram.isReady()&&j.delete(Tt)}),j.size===0){X(w);return}setTimeout(gt,10)}At.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let tt=null;function mt(w){tt&&tt(w)}function Ft(){te.stop()}function ot(){te.start()}const te=new Lc;te.setAnimationLoop(mt),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(w){tt=w,Wt.setAnimationLoop(w),w===null?te.stop():te.start()},Wt.addEventListener("sessionstart",Ft),Wt.addEventListener("sessionend",ot),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(B),B=Wt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,y),m=Pt.get(w,M.length),m.init(),M.push(m),_t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),k.setFromProjectionMatrix(_t),et=this.localClippingEnabled,J=Vt.init(this.clippingPlanes,et),_=xt.get(w,f.length),_.init(),f.push(_),Yt(w,B,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Z,I),this.info.render.frame++,J===!0&&Vt.beginShadows();const V=m.state.shadowsArray;if(it.render(V,w,B),J===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(_,w),m.setupLights(v._useLegacyLights),B.isArrayCamera){const j=B.cameras;for(let X=0,gt=j.length;X<gt;X++){const Tt=j[X];oe(_,w,Tt,Tt.viewport)}}else oe(_,w,B);y!==null&&(A.updateMultisampleRenderTarget(y),A.updateRenderTargetMipmap(y)),w.isScene===!0&&w.onAfterRender(v,w,B),Bt.resetDefaultState(),U=-1,x=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function Yt(w,B,V,j){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||k.intersectsSprite(w)){j&&Et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);const Tt=nt.update(w),It=w.material;It.visible&&_.push(w,Tt,It,V,Et.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||k.intersectsObject(w))){const Tt=nt.update(w),It=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Et.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Et.copy(Tt.boundingSphere.center)),Et.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){const Ot=Tt.groups;for(let jt=0,zt=Ot.length;jt<zt;jt++){const Xt=Ot[jt],be=It[Xt.materialIndex];be&&be.visible&&_.push(w,Tt,be,V,Et.z,Xt)}}else It.visible&&_.push(w,Tt,It,V,Et.z,null)}}const gt=w.children;for(let Tt=0,It=gt.length;Tt<It;Tt++)Yt(gt[Tt],B,V,j)}function oe(w,B,V,j){const X=w.opaque,gt=w.transmissive,Tt=w.transparent;m.setupLightsView(V),J===!0&&Vt.setGlobalState(v.clippingPlanes,V),gt.length>0&&de(X,gt,B,V),j&&yt.viewport(S.copy(j)),X.length>0&&Lt(X,B,V),gt.length>0&&Lt(gt,B,V),Tt.length>0&&Lt(Tt,B,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function de(w,B,V,j){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;const gt=Rt.isWebGL2;ft===null&&(ft=new De(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?fs:Dn,minFilter:pi,samples:gt?4:0})),v.getDrawingBufferSize(Mt),gt?ft.setSize(Mt.x,Mt.y):ft.setSize(mr(Mt.x),mr(Mt.y));const Tt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(G),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();const It=v.toneMapping;v.toneMapping=jn,Lt(w,V,j),A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft);let Ot=!1;for(let jt=0,zt=B.length;jt<zt;jt++){const Xt=B[jt],be=Xt.object,Ze=Xt.geometry,Re=Xt.material,Mn=Xt.group;if(Re.side===gn&&be.layers.test(j.layers)){const _e=Re.side;Re.side=qe,Re.needsUpdate=!0,se(be,V,j,Ze,Re,Mn),Re.side=_e,Re.needsUpdate=!0,Ot=!0}}Ot===!0&&(A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft)),v.setRenderTarget(Tt),v.setClearColor(G,P),v.toneMapping=It}function Lt(w,B,V){const j=B.isScene===!0?B.overrideMaterial:null;for(let X=0,gt=w.length;X<gt;X++){const Tt=w[X],It=Tt.object,Ot=Tt.geometry,jt=j===null?Tt.material:j,zt=Tt.group;It.layers.test(V.layers)&&se(It,B,V,Ot,jt,zt)}}function se(w,B,V,j,X,gt){w.onBeforeRender(v,B,V,j,X,gt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(v,B,V,j,w,gt),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=qe,X.needsUpdate=!0,v.renderBufferDirect(V,B,j,X,w,gt),X.side=Kn,X.needsUpdate=!0,v.renderBufferDirect(V,B,j,X,w,gt),X.side=gn):v.renderBufferDirect(V,B,j,X,w,gt),w.onAfterRender(v,B,V,j,X,gt)}function Ee(w,B,V){B.isScene!==!0&&(B=wt);const j=Gt.get(w),X=m.state.lights,gt=m.state.shadowsArray,Tt=X.state.version,It=St.getParameters(w,X.state,gt,B,V),Ot=St.getProgramCacheKey(It);let jt=j.programs;j.environment=w.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(w.isMeshStandardMaterial?W:b).get(w.envMap||j.environment),jt===void 0&&(w.addEventListener("dispose",ht),jt=new Map,j.programs=jt);let zt=jt.get(Ot);if(zt!==void 0){if(j.currentProgram===zt&&j.lightsStateVersion===Tt)return an(w,It),zt}else It.uniforms=St.getUniforms(w),w.onBuild(V,It,v),w.onBeforeCompile(It,v),zt=St.acquireProgram(It,Ot),jt.set(Ot,zt),j.uniforms=It.uniforms;const Xt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=Vt.uniform),an(w,It),j.needsLights=Ts(w),j.lightsStateVersion=Tt,j.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=zt,j.uniformsList=null,zt}function Qn(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function an(w,B){const V=Gt.get(w);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function Es(w,B,V,j,X){B.isScene!==!0&&(B=wt),A.resetTextureUnits();const gt=B.fog,Tt=j.isMeshStandardMaterial?B.environment:null,It=y===null?v.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Fn,Ot=(j.isMeshStandardMaterial?W:b).get(j.envMap||Tt),jt=j.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xt=!!V.morphAttributes.position,be=!!V.morphAttributes.normal,Ze=!!V.morphAttributes.color;let Re=jn;j.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Mn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=Mn!==void 0?Mn.length:0,Zt=Gt.get(j),Nr=m.state.lights;if(J===!0&&(et===!0||w!==x)){const en=w===x&&j.id===U;Vt.setState(j,w,en)}let xe=!1;j.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Nr.state.version||Zt.outputColorSpace!==It||X.isBatchedMesh&&Zt.batching===!1||!X.isBatchedMesh&&Zt.batching===!0||X.isInstancedMesh&&Zt.instancing===!1||!X.isInstancedMesh&&Zt.instancing===!0||X.isSkinnedMesh&&Zt.skinning===!1||!X.isSkinnedMesh&&Zt.skinning===!0||X.isInstancedMesh&&Zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Zt.instancingColor===!1&&X.instanceColor!==null||Zt.envMap!==Ot||j.fog===!0&&Zt.fog!==gt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Vt.numPlanes||Zt.numIntersection!==Vt.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==zt||Zt.morphTargets!==Xt||Zt.morphNormals!==be||Zt.morphColors!==Ze||Zt.toneMapping!==Re||Rt.isWebGL2===!0&&Zt.morphTargetsCount!==_e)&&(xe=!0):(xe=!0,Zt.__version=j.version);let ti=Zt.currentProgram;xe===!0&&(ti=Ee(j,B,X));let eo=!1,Ji=!1,Fr=!1;const Ne=ti.getUniforms(),ei=Zt.uniforms;if(yt.useProgram(ti.program)&&(eo=!0,Ji=!0,Fr=!0),j.id!==U&&(U=j.id,Ji=!0),eo||x!==w){Ne.setValue(H,"projectionMatrix",w.projectionMatrix),Ne.setValue(H,"viewMatrix",w.matrixWorldInverse);const en=Ne.map.cameraPosition;en!==void 0&&en.setValue(H,Et.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&Ne.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ne.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Ji=!0,Fr=!0)}if(X.isSkinnedMesh){Ne.setOptional(H,X,"bindMatrix"),Ne.setOptional(H,X,"bindMatrixInverse");const en=X.skeleton;en&&(Rt.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Ne.setValue(H,"boneTexture",en.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Ne.setOptional(H,X,"batchingTexture"),Ne.setValue(H,"batchingTexture",X._matricesTexture,A));const Or=V.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0&&Rt.isWebGL2===!0)&&Ht.update(X,V,ti),(Ji||Zt.receiveShadow!==X.receiveShadow)&&(Zt.receiveShadow=X.receiveShadow,Ne.setValue(H,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ei.envMap.value=Ot,ei.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Ji&&(Ne.setValue(H,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&$i(ei,Fr),gt&&j.fog===!0&&ct.refreshFogUniforms(ei,gt),ct.refreshMaterialUniforms(ei,j,Y,q,ft),ir.upload(H,Qn(Zt),ei,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ir.upload(H,Qn(Zt),ei,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ne.setValue(H,"center",X.center),Ne.setValue(H,"modelViewMatrix",X.modelViewMatrix),Ne.setValue(H,"normalMatrix",X.normalMatrix),Ne.setValue(H,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const en=j.uniformsGroups;for(let Br=0,Qc=en.length;Br<Qc;Br++)if(Rt.isWebGL2){const no=en[Br];re.update(no,ti),re.bind(no,ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ti}function $i(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Ts(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(w,B,V){Gt.get(w.texture).__webglTexture=B,Gt.get(w.depthTexture).__webglTexture=V;const j=Gt.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=V===void 0,j.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,B){const V=Gt.get(w);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,V=0){y=w,R=B,T=V;let j=!0,X=null,gt=!1,Tt=!1;if(w){const Ot=Gt.get(w);Ot.__useDefaultFramebuffer!==void 0?(yt.bindFramebuffer(H.FRAMEBUFFER,null),j=!1):Ot.__webglFramebuffer===void 0?A.setupRenderTarget(w):Ot.__hasExternalTextures&&A.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);const jt=w.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Tt=!0);const zt=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?X=zt[B][V]:X=zt[B],gt=!0):Rt.isWebGL2&&w.samples>0&&A.useMultisampledRTT(w)===!1?X=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[V]:X=zt,S.copy(w.viewport),L.copy(w.scissor),D=w.scissorTest}else S.copy(z).multiplyScalar(Y).floor(),L.copy($).multiplyScalar(Y).floor(),D=Q;if(yt.bindFramebuffer(H.FRAMEBUFFER,X)&&Rt.drawBuffers&&j&&yt.drawBuffers(w,X),yt.viewport(S),yt.scissor(L),yt.setScissorTest(D),gt){const Ot=Gt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ot.__webglTexture,V)}else if(Tt){const Ot=Gt.get(w.texture),jt=B||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.__webglTexture,V||0,jt)}U=-1},this.readRenderTargetPixels=function(w,B,V,j,X,gt,Tt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){yt.bindFramebuffer(H.FRAMEBUFFER,It);try{const Ot=w.texture,jt=Ot.format,zt=Ot.type;if(jt!==tn&&pt.convert(jt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Xt=zt===fs&&(At.has("EXT_color_buffer_half_float")||Rt.isWebGL2&&At.has("EXT_color_buffer_float"));if(zt!==Dn&&pt.convert(zt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===Pn&&(Rt.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-j&&V>=0&&V<=w.height-X&&H.readPixels(B,V,j,X,pt.convert(jt),pt.convert(zt),gt)}finally{const Ot=y!==null?Gt.get(y).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(w,B,V=0){const j=Math.pow(2,-V),X=Math.floor(B.image.width*j),gt=Math.floor(B.image.height*j);A.setTexture2D(B,0),H.copyTexSubImage2D(H.TEXTURE_2D,V,0,0,w.x,w.y,X,gt),yt.unbindTexture()},this.copyTextureToTexture=function(w,B,V,j=0){const X=B.image.width,gt=B.image.height,Tt=pt.convert(V.format),It=pt.convert(V.type);A.setTexture2D(V,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment),B.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,j,w.x,w.y,X,gt,Tt,It,B.image.data):B.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,j,w.x,w.y,B.mipmaps[0].width,B.mipmaps[0].height,Tt,B.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,j,w.x,w.y,Tt,It,B.image),j===0&&V.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,V,j,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const gt=w.max.x-w.min.x+1,Tt=w.max.y-w.min.y+1,It=w.max.z-w.min.z+1,Ot=pt.convert(j.format),jt=pt.convert(j.type);let zt;if(j.isData3DTexture)A.setTexture3D(j,0),zt=H.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)A.setTexture2DArray(j,0),zt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Xt=H.getParameter(H.UNPACK_ROW_LENGTH),be=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ze=H.getParameter(H.UNPACK_SKIP_PIXELS),Re=H.getParameter(H.UNPACK_SKIP_ROWS),Mn=H.getParameter(H.UNPACK_SKIP_IMAGES),_e=V.isCompressedTexture?V.mipmaps[X]:V.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,w.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,w.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,w.min.z),V.isDataTexture||V.isData3DTexture?H.texSubImage3D(zt,X,B.x,B.y,B.z,gt,Tt,It,Ot,jt,_e.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(zt,X,B.x,B.y,B.z,gt,Tt,It,Ot,_e.data)):H.texSubImage3D(zt,X,B.x,B.y,B.z,gt,Tt,It,Ot,jt,_e),H.pixelStorei(H.UNPACK_ROW_LENGTH,Xt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,be),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),H.pixelStorei(H.UNPACK_SKIP_ROWS,Re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Mn),X===0&&j.generateMipmaps&&H.generateMipmap(zt),yt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){R=0,T=0,y=null,yt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ka?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===xr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ie?hi:xc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===hi?Ie:Fn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class x0 extends Bc{}x0.prototype.isWebGL1Renderer=!0;class zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ii extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class M0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new O;class Bi{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Al=new O,Rl=new fe,Cl=new fe,y0=new O,Pl=new ie,js=new O,ma=new On,Ll=new ie,ga=new Mr;class Xg extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=co,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,js),this.boundingBox.expandByPoint(js)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,js),this.boundingSphere.expandByPoint(js)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(s),t.ray.intersectsSphere(ma)!==!1&&(Ll.copy(s).invert(),ga.copy(t.ray).applyMatrix4(Ll),!(this.boundingBox!==null&&ga.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ga)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===co?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Rl.fromBufferAttribute(s.attributes.skinIndex,t),Cl.fromBufferAttribute(s.attributes.skinWeight,t),Al.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Cl.getComponent(r);if(o!==0){const a=Rl.getComponent(r);Pl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(y0.copy(Al).applyMatrix4(Pl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class S0 extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kc extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pe,u=Pe,p,h){super(null,o,a,c,l,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dl=new ie,b0=new ie;class Gc{constructor(t=[],e=[]){this.uuid=pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:b0;Dl.multiplyMatrices(a,e[r]),Dl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Gc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new kc(e,t,t,tn,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new S0),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Ul extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new ie,Il=new ie,Ks=[],Nl=new $n,E0=new ie,is=new Ke,ss=new On;class qg extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),Nl.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),ss.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),Il.multiplyMatrices(n,Ni),is.matrixWorld=Il,is.raycast(t,Ks);for(let o=0,a=Ks.length;o<a;o++){const c=Ks[o];c.instanceId=r,c.object=this,e.push(c)}Ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class T0 extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fl=new O,Ol=new O,Bl=new ie,_a=new Mr,Zs=new On;class Vc extends Se{constructor(t=new ze,e=new T0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Ol);t.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Bl.copy(s).invert(),_a.copy(t.ray).applyMatrix4(Bl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new O,u=new O,p=new O,h=new O,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const f=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let v=f,E=M-1;v<E;v+=d){const R=g.getX(v),T=g.getX(v+1);if(l.fromBufferAttribute(m,R),u.fromBufferAttribute(m,T),_a.distanceSqToSegment(l,u,h,p)>c)continue;h.applyMatrix4(this.matrixWorld);const U=t.ray.origin.distanceTo(h);U<t.near||U>t.far||e.push({distance:U,point:p.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const f=Math.max(0,o.start),M=Math.min(m.count,o.start+o.count);for(let v=f,E=M-1;v<E;v+=d){if(l.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),_a.distanceSqToSegment(l,u,h,p)>c)continue;h.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(h);T<t.near||T>t.far||e.push({distance:T,point:p.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const zl=new O,kl=new O;class Yg extends Vc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zl.fromBufferAttribute(e,s),kl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zl.distanceTo(kl);t.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jg extends Vc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class w0 extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gl=new ie,La=new Mr,$s=new On,Js=new O;class A0 extends Se{constructor(t=new ze,e=new w0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),$s.radius+=r,t.ray.intersectsSphere($s)===!1)return;Gl.copy(s).invert(),La.copy(t.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,_=d;g<_;g++){const m=l.getX(g);Js.fromBufferAttribute(p,m),Vl(Js,m,c,s,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let g=h,_=d;g<_;g++)Js.fromBufferAttribute(p,g),Vl(Js,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vl(i,t,e,n,s,r,o){const a=La.distanceSqToPoint(i);if(a<e){const c=new O;La.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}class Kg extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],p=[],h=[],d=[];let g=0;const _=[],m=n/2;let f=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function M(){const E=new O,R=new O;let T=0;const y=(e-t)/n;for(let U=0;U<=r;U++){const x=[],S=U/r,L=S*(e-t)+t;for(let D=0;D<=s;D++){const G=D/s,P=G*c+a,F=Math.sin(P),q=Math.cos(P);R.x=L*F,R.y=-S*n+m,R.z=L*q,p.push(R.x,R.y,R.z),E.set(F,y,q).normalize(),h.push(E.x,E.y,E.z),d.push(G,1-S),x.push(g++)}_.push(x)}for(let U=0;U<s;U++)for(let x=0;x<r;x++){const S=_[x][U],L=_[x+1][U],D=_[x+1][U+1],G=_[x][U+1];u.push(S,L,G),u.push(L,D,G),T+=6}l.addGroup(f,T,0),f+=T}function v(E){const R=g,T=new ee,y=new O;let U=0;const x=E===!0?t:e,S=E===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let D=0;D<=s;D++){const P=D/s*c+a,F=Math.cos(P),q=Math.sin(P);y.x=x*q,y.y=m*S,y.z=x*F,p.push(y.x,y.y,y.z),h.push(0,S,0),T.x=F*.5+.5,T.y=q*.5*S+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){const G=R+D,P=L+D;E===!0?u.push(P,P+1,G):u.push(P+1,P,G),U+=3}l.addGroup(f,U,E===!0?1:2),f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],p=new O,h=new O,d=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],v=f/n;let E=0;f===0&&o===0?E=.5/e:f===n&&c===Math.PI&&(E=-.5/e);for(let R=0;R<=e;R++){const T=R/e;p.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),p.y=t*Math.cos(o+v*a),p.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),m.push(T+E,1-v),M.push(l++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const v=u[f][M+1],E=u[f][M],R=u[f+1][M],T=u[f+1][M+1];(f!==0||o>0)&&d.push(v,E,T),(f!==n-1||c<Math.PI)&&d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class R0 extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class C0 extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zg extends C0{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $g extends Jn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}function Qs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function L0(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Hl(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function Xc(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class Er{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class D0 extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oo,endingEnd:Oo}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bo:r=t,a=2*e-n;break;case zo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bo:o=t,c=2*n-e;break;case zo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,E=d*m-d*_;for(let R=0;R!==a;++R)r[R]=f*o[u+R]+M*o[l+R]+v*o[c+R]+E*o[p+R];return r}}class U0 extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*p+o[c+h]*u;return r}}class I0 extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class xn{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new I0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new U0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new D0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case ur:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&P0(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{const p=a*n,h=p-n,d=p+n;for(let g=0;g!==n;++g){const _=e[p+g];if(_!==e[h+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const p=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ur;class Ki extends xn{}Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=cr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;class qc extends xn{}qc.prototype.ValueTypeName="color";class gr extends xn{}gr.prototype.ValueTypeName="number";class N0 extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let u=l+a;l!==u;l+=4)Yi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class xs extends xn{InterpolantFactoryMethodLinear(t){return new N0(this.times,this.values,this.getValueSize(),t)}}xs.prototype.ValueTypeName="quaternion";xs.prototype.DefaultInterpolation=ur;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Zi extends xn{}Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=cr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends xn{}_r.prototype.ValueTypeName="vector";class Jg{constructor(t,e=-1,n,s=Vu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=pn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(O0(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=L0(c);c=Hl(c,1,u),l=Hl(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],u=l.name.match(r);if(u&&u.length>1){const p=u[1];let h=s[p];h||(s[p]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(p,h,d,g,_){if(d.length!==0){const m=[],f=[];Xc(d,m,f,g),m.length!==0&&_.push(new p(h,m,f))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let p=0;p<l.length;p++){const h=l[p].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let _=0;_<h[g].morphTargets.length;_++)d[h[g].morphTargets[_]]=-1;for(const _ in d){const m=[],f=[];for(let M=0;M!==h[g].morphTargets.length;++M){const v=h[g];m.push(v.time),f.push(v.morphTarget===_?1:0)}s.push(new gr(".morphTargetInfluence["+_+"]",m,f))}c=d.length*o}else{const d=".bones["+e[p].name+"]";n(_r,d+".position",h,"pos",s),n(xs,d+".quaternion",h,"rot",s),n(_r,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function F0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return _r;case"color":return qc;case"quaternion":return xs;case"bool":case"boolean":return Ki;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=F0(i.type);if(i.times===void 0){const e=[],n=[];Xc(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Yn={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class B0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){const p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){const d=l[p],g=l[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const z0=new B0;class Ms{constructor(t){this.manager=t!==void 0?t:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const wn={};class k0 extends Error{constructor(t,e){super(t),this.response=e}}class Qg extends Ms{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Yn.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(wn[t]!==void 0){wn[t].push({onLoad:e,onProgress:n,onError:s});return}wn[t]=[],wn[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=wn[t],p=l.body.getReader(),h=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=h?parseInt(h):0,g=d!==0;let _=0;const m=new ReadableStream({start(f){M();function M(){p.read().then(({done:v,value:E})=>{if(v)f.close();else{_+=E.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,y=u.length;T<y;T++){const U=u[T];U.onProgress&&U.onProgress(R)}f.enqueue(E),M()}})}}});return new Response(m)}else throw new k0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Yn.add(t,l);const u=wn[t];delete wn[t];for(let p=0,h=u.length;p<h;p++){const d=u[p];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=wn[t];if(u===void 0)throw this.manager.itemError(t),l;delete wn[t];for(let p=0,h=u.length;p<h;p++){const d=u[p];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class G0 extends Ms{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Yn.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=ps("img");function c(){u(),Yn.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(p){u(),s&&s(p),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class t_ extends Ms{constructor(t){super(t)}load(t,e,n,s){const r=new ke,o=new G0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Tr extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class e_ extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const va=new ie,Wl=new O,Xl=new O;class Ya{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class V0 extends Ya{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Wi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class n_ extends Tr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new V0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ql=new ie,rs=new O,xa=new O;class H0 extends Ya{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),s.makeTranslation(-rs.x,-rs.y,-rs.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql)}}class i_ extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new H0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class W0 extends Ya{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class s_ extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new W0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class r_{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class a_ extends Ms{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Yn.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Yn.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Yn.add(t,c),r.manager.itemStart(t)}}class o_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yl(){return(typeof performance>"u"?Date:performance).now()}const ja="\\[\\]\\.:\\/",X0=new RegExp("["+ja+"]","g"),Ka="[^"+ja+"]",q0="[^"+ja.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Ka),j0=/(WCOD+)?/.source.replace("WCOD",q0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ka),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ka),$0=new RegExp("^"+Y0+j0+K0+Z0+"$"),J0=["material","materials","bones","map"];class Q0{constructor(t,e,n){const s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ue{constructor(t,e,n){this.path=e,this.parsedPath=n||ue.parseTrackName(e),this.node=ue.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ue.Composite(t,e,n):new ue(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){const e=$0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ue.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ue.Composite=Q0;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);le.enabled=!1;const Dt=Math.PI,ge=Dt/180,We=(i,t,e)=>Math.max(t,Math.min(e,i)),dn=i=>i*i*(3-2*i),kt=(i,t,e)=>{const n=We((e-i)/(t-i),0,1);return n*n*(3-2*n)},K={ident(){const i=new Float32Array(16);return i[0]=i[5]=i[10]=i[15]=1,i},mul(i,t){const e=new Float32Array(16);for(let n=0;n<4;n++){const s=t[n*4],r=t[n*4+1],o=t[n*4+2],a=t[n*4+3];for(let c=0;c<4;c++)e[n*4+c]=i[c]*s+i[4+c]*r+i[8+c]*o+i[12+c]*a}return e},trans(i,t,e){const n=K.ident();return n[12]=i,n[13]=t,n[14]=e,n},scale(i,t,e){const n=K.ident();return n[0]=i,n[5]=t,n[10]=e,n},rotY(i){const t=K.ident(),e=Math.cos(i),n=Math.sin(i);return t[0]=e,t[2]=-n,t[8]=n,t[10]=e,t},rotX(i){const t=K.ident(),e=Math.cos(i),n=Math.sin(i);return t[5]=e,t[6]=n,t[9]=-n,t[10]=e,t},persp(i,t,e,n){const s=1/Math.tan(i/2),r=new Float32Array(16);return r[0]=s/t,r[5]=s,r[10]=(n+e)/(e-n),r[11]=-1,r[14]=2*n*e/(e-n),r},ortho(i,t,e,n,s,r){const o=K.ident();return o[0]=2/(t-i),o[5]=2/(n-e),o[10]=-2/(r-s),o[12]=-(t+i)/(t-i),o[13]=-(n+e)/(n-e),o[14]=-(r+s)/(r-s),o},look(i,t,e){let n=i[0]-t[0],s=i[1]-t[1],r=i[2]-t[2],o=Math.hypot(n,s,r);n/=o,s/=o,r/=o;let a=e[1]*r-e[2]*s,c=e[2]*n-e[0]*r,l=e[0]*s-e[1]*n;o=Math.hypot(a,c,l),a/=o,c/=o,l/=o;const u=s*l-r*c,p=r*a-n*l,h=n*c-s*a,d=new Float32Array(16);return d[0]=a,d[1]=u,d[2]=n,d[4]=c,d[5]=p,d[6]=s,d[8]=l,d[9]=h,d[10]=r,d[12]=-(a*i[0]+c*i[1]+l*i[2]),d[13]=-(u*i[0]+p*i[1]+h*i[2]),d[14]=-(n*i[0]+s*i[1]+r*i[2]),d[15]=1,d},inv(i){const t=i,e=new Float32Array(16),n=t[0]*t[5]-t[1]*t[4],s=t[0]*t[6]-t[2]*t[4],r=t[0]*t[7]-t[3]*t[4],o=t[1]*t[6]-t[2]*t[5],a=t[1]*t[7]-t[3]*t[5],c=t[2]*t[7]-t[3]*t[6],l=t[8]*t[13]-t[9]*t[12],u=t[8]*t[14]-t[10]*t[12],p=t[8]*t[15]-t[11]*t[12],h=t[9]*t[14]-t[10]*t[13],d=t[9]*t[15]-t[11]*t[13],g=t[10]*t[15]-t[11]*t[14],_=1/(n*g-s*d+r*h+o*p-a*u+c*l);return e[0]=(t[5]*g-t[6]*d+t[7]*h)*_,e[1]=(t[2]*d-t[1]*g-t[3]*h)*_,e[2]=(t[13]*c-t[14]*a+t[15]*o)*_,e[3]=(t[10]*a-t[9]*c-t[11]*o)*_,e[4]=(t[6]*p-t[4]*g-t[7]*u)*_,e[5]=(t[0]*g-t[2]*p+t[3]*u)*_,e[6]=(t[14]*r-t[12]*c-t[15]*s)*_,e[7]=(t[8]*c-t[10]*r+t[11]*s)*_,e[8]=(t[4]*d-t[5]*p+t[7]*l)*_,e[9]=(t[1]*p-t[0]*d-t[3]*l)*_,e[10]=(t[12]*a-t[13]*r+t[15]*n)*_,e[11]=(t[9]*r-t[8]*a-t[11]*n)*_,e[12]=(t[5]*u-t[4]*h-t[6]*l)*_,e[13]=(t[0]*h-t[1]*u+t[2]*l)*_,e[14]=(t[13]*s-t[12]*o-t[14]*n)*_,e[15]=(t[8]*o-t[9]*s+t[10]*n)*_,e},tp(i,t){return[i[0]*t[0]+i[4]*t[1]+i[8]*t[2]+i[12],i[1]*t[0]+i[5]*t[1]+i[9]*t[2]+i[13],i[2]*t[0]+i[6]*t[1]+i[10]*t[2]+i[14],i[3]*t[0]+i[7]*t[1]+i[11]*t[2]+i[15]]}},ms=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},vt=i=>{const t=parseInt(i.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},mi=i=>{let t=i;return()=>(t=t*16807%2147483647,t/2147483647)};let Da=0;class Ct{constructor(){this.a=[],this.m=null,this.bv=Da}v(t,e,n,s,r,o,a,c){const l=this.m;if(l){const u=l[0]*t+l[4]*e+l[8]*n+l[12],p=l[1]*t+l[5]*e+l[9]*n+l[13],h=l[2]*t+l[6]*e+l[10]*n+l[14],d=l[0]*s+l[4]*r+l[8]*o,g=l[1]*s+l[5]*r+l[9]*o,_=l[2]*s+l[6]*r+l[10]*o;t=u,e=p,n=h,s=d,r=g,o=_}this.a.push(t,e,n,s,r,o,a[0],a[1],a[2],c)}quad(t,e,n,s){for(const r of[0,1,2,0,2,3])this.v(t[r][0],t[r][1],t[r][2],e[0],e[1],e[2],n,s)}box(t,e,n,s,r,o,a,c){const l=this.bv?Math.min(c===13?this.bv*3.5:this.bv,.45*Math.min(s-t,r-e,o-n)):0;if(l>.0012)return this.rbox(t,e,n,s,r,o,l,a,c);this.quad([[s,e,o],[s,e,n],[s,r,n],[s,r,o]],[1,0,0],a,c),this.quad([[t,e,n],[t,e,o],[t,r,o],[t,r,n]],[-1,0,0],a,c),this.quad([[t,r,o],[s,r,o],[s,r,n],[t,r,n]],[0,1,0],a,c),this.quad([[t,e,n],[s,e,n],[s,e,o],[t,e,o]],[0,-1,0],a,c),this.quad([[t,e,o],[s,e,o],[s,r,o],[t,r,o]],[0,0,1],a,c),this.quad([[s,e,n],[t,e,n],[t,r,n],[s,r,n]],[0,0,-1],a,c)}rbox(t,e,n,s,r,o,a,c,l){const u=[[t,s],[e,r],[n,o]],p=[[t+a,s-a],[e+a,r-a],[n+a,o-a]],h=[(t+s)/2,(e+r)/2,(n+o)/2],d=(m,f,M,v)=>{const E=[f,M,v],R=[p[0][f],p[1][M],p[2][v]],T=[0,0,0];return R[m]=u[m][E[m]],T[m]=E[m]?1:-1,[R,T]},g=(m,f,M)=>{const v=f[0][0]-m[0][0],E=f[0][1]-m[0][1],R=f[0][2]-m[0][2],T=M[0][0]-m[0][0],y=M[0][1]-m[0][1],U=M[0][2]-m[0][2],x=(m[0][0]+f[0][0]+M[0][0])/3-h[0],S=(m[0][1]+f[0][1]+M[0][1])/3-h[1],L=(m[0][2]+f[0][2]+M[0][2])/3-h[2],D=(E*U-R*y)*x+(R*T-v*U)*S+(v*y-E*T)*L>=0;for(const G of D?[m,f,M]:[m,M,f])this.v(G[0][0],G[0][1],G[0][2],G[1][0],G[1][1],G[1][2],c,l)},_=(m,f,M,v)=>{g(m,f,M),g(m,M,v)};for(const m of[0,1])_(d(0,m,0,0),d(0,m,1,0),d(0,m,1,1),d(0,m,0,1)),_(d(1,0,m,0),d(1,1,m,0),d(1,1,m,1),d(1,0,m,1)),_(d(2,0,0,m),d(2,1,0,m),d(2,1,1,m),d(2,0,1,m));for(const m of[0,1])for(const f of[0,1]){_(d(0,m,f,0),d(1,m,f,0),d(1,m,f,1),d(0,m,f,1)),_(d(1,0,m,f),d(2,0,m,f),d(2,1,m,f),d(1,1,m,f)),_(d(0,m,0,f),d(2,m,0,f),d(2,m,1,f),d(0,m,1,f));for(const M of[0,1])g(d(0,m,f,M),d(1,m,f,M),d(2,m,f,M))}}}function ai(i){const t=new M0(new Float32Array(i.a),10),e=new ze;return e.setAttribute("position",new Bi(t,3,0)),e.setAttribute("normal",new Bi(t,3,3)),e.setAttribute("color",new Bi(t,3,6)),e.setAttribute("aMat",new Bi(t,1,9)),e}const wr="vec3 pageCol(){return uGrade>.5?mix(uPage2,uPage,clamp(gl_FragCoord.y/uResY,0.,1.)):uPage;}",gi="uniform vec4 uCut;uniform vec4 uCutZ;",_i="bool inFoot(vec3 p){return p.x>uCut.y&&p.x<uCut.z&&p.z>uCutZ.x&&p.z<uCutZ.y;}float cutH(vec3 p){float s=clamp((p.x-uCut.y)/(uCut.z-uCut.y),0.,1.),q=clamp(uCut.x*(1.+uCutZ.w)-uCutZ.w*s,0.,1.);return mix(7.25,uCutZ.z,q);}bool cutAway(vec3 p){return uCut.w>.5&&inFoot(p)&&p.y>cutH(p);}",Rn=`in vec3 position;in vec3 normal;in vec3 color;in float aMat;
uniform mat4 uVP,uM;
out vec3 vPos;out vec3 vN;out vec3 vCol;out vec3 vLp;out vec3 vLn;out float vMat;
void main(){vec4 w=uM*vec4(position,1.);vPos=w.xyz;vN=mat3(uM)*normal;vCol=color;vLp=position;vLn=normal;vMat=aMat;gl_Position=uVP*w;}`,jl="in vec3 position;uniform mat4 uVP,uM;out vec3 vW;void main(){vec4 w=uM*vec4(position,1.);vW=w.xyz;gl_Position=uVP*w;}",Kl=`precision highp float;in vec3 vW;${gi}out vec4 o;${_i}void main(){if(cutAway(vW))discard;o=vec4(1.);}`,Zl=`precision highp float;precision highp sampler2DShadow;
in vec3 vPos;in vec3 vN;in vec3 vCol;in vec3 vLp;in vec3 vLn;in float vMat;
uniform vec3 uCam,uSun,uSunCol,uSkyCol,uGndCol,uPage,uPage2,uFog,uEmitCol;
uniform mat4 uLVP,uSVP;
uniform sampler2DShadow uShadow,uOcc;
uniform sampler2D uGrass,uWood,uAO;
uniform float uClipY,uExp,uShR,uOccR,uGrade,uResY,uEmit,uAOOn,uCurve,uBack,uEnv,uClay,uTwo,uDraw;
uniform vec3 uDrawCol;
uniform vec2 uRes;
uniform vec4 uLP[8];uniform vec3 uLC[8],uLB0[8],uLB1[8];
uniform vec3 uWB;uniform float uSat;
${gi}
out vec4 o;
${_i}
const vec2 PD[8]=vec2[8](vec2(-.61,.33),vec2(.12,-.82),vec2(.74,.41),vec2(-.28,-.31),vec2(.35,.9),vec2(-.92,-.24),vec2(.58,-.36),vec2(-.1,.52));
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}
mat2 rot2(){float a=hash(gl_FragCoord.xy)*6.2832;float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float sunSh(vec3 p,vec3 n,mat2 R){
  vec4 q=uLVP*vec4(p+n*.05,1.);vec3 s=q.xyz*.5+.5;
  if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;
  /* Gargoyle addition: the four corners of the kernel and its middle are read first. Where they agree, which is
     most of any picture, the twelve taps between them would agree too, so only shadow edges pay for all sixteen. */
  float z=s.z-.0006,sum=0.;
  for(int i=0;i<4;i+=3)for(int j=0;j<4;j+=3)sum+=texture(uShadow,vec3(s.xy+R*((vec2(float(i),float(j))-1.5)*uShR),z));
  float mid=sum+texture(uShadow,vec3(s.xy,z));
  if(mid<.01)return 0.;if(mid>4.99)return 1.;
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){if((i==0||i==3)&&(j==0||j==3))continue;sum+=texture(uShadow,vec3(s.xy+R*((vec2(float(i),float(j))-1.5)*uShR),z));}
  return sum/16.;
}
float skyVis(vec3 p,vec3 n,mat2 R){
  vec4 q=uSVP*vec4(p+n*.35+vec3(0.,.05,0.),1.);vec3 s=q.xyz*.5+.5;float sum=0.;
  for(int i=0;i<8;i++)sum+=texture(uOcc,vec3(s.xy+R*PD[i]*uOccR,s.z-.0016));
  return sum/8.;
}
/* Gargoyle addition: the grade. A warm white balance before the curve (a lived-in house under late light, not a
   grey render), and a touch more colour after it. */
vec3 tone(vec3 c){c=pow(1.-exp(-c*uWB*uExp),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),uCurve);return clamp(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSat),0.,1.);}
${wr}
void main(){
  if(vPos.y<uClipY)discard;
  if(cutAway(vPos))discard;
  int m=int(vMat+.5);vec3 PG=pageCol();
  vec3 Ng=normalize(vN),N=Ng,V=normalize(uCam-vPos);
  /* a thin two-sided surface (curtain fabric) is lit on the side it is seen from */
  if(uTwo>.5&&dot(N,V)<0.)N=-N;
  float d=length(vPos-uCam);float fg=max(1.-exp(-d*uFog.z),smoothstep(uFog.x,uFog.y,length(vPos.xz)));
  /* poche: where the cut opens a wall or slab, its inside shows as solid ink, as on a drawn plan (and as the
     drawing's own fill once the house has turned into its drawing) */
  if(uCut.w>.5&&!gl_FrontFacing&&inFoot(vPos)){o=vec4(mix(mix(vec3(.17,.17,.165),uDrawCol*.92,uDraw),PG,fg),1.);return;}
  if(m==7){o=vec4(mix(mix(vCol,PG,fg),PG,uDraw),1.);return;}
  if(m==9){o=vec4(mix(mix(mix(vCol,uEmitCol,uEmit),PG,fg),PG,uDraw),1.);return;}
  float ao=uAOOn>.5?texture(uAO,gl_FragCoord.xy/uRes).r:1.;
  mat2 R=rot2();
  vec3 an=abs(vLn);
  vec2 uv=an.y>.5?vLp.xz:(an.x>.5?vLp.zy:vLp.xy);
  if(m==0||m==2){
    vec3 T=an.x>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),B=an.y>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
    /* a smooth plaster, barely trowelled; board-marked concrete a little rougher */
    float s1=m==0?7.:6.,s2=m==0?37.:29.,a1=m==0?.016:.034,a2=m==0?.006:.018,e=.012;
    float h0=noise(uv*s1),g0=noise(uv*s2+3.);
    vec2 gr=(vec2(noise((uv+vec2(e,0.))*s1),noise((uv+vec2(0.,e))*s1))-h0)/e*(a1/s1)
           +(vec2(noise((uv+vec2(e*.3,0.))*s2+3.),noise((uv+vec2(0.,e*.3))*s2+3.))-g0)/(e*.3)*(a2/s2);
    N=normalize(N-gr.x*T-gr.y*B);
  }
  float ndl=max(dot(N,uSun),0.);
  float sh=dot(Ng,uSun)>0.?sunSh(vPos,Ng,R):0.;
  float vis=skyVis(vPos,Ng,R);
  if(m==6){float k=(.45*vis+.55*sh*smoothstep(0.,.2,ndl))*mix(1.,ao,.85);vec3 c=PG*mix(.7,1.,k);c=mix(c,PG,smoothstep(uFog.x,uFog.y,length(vPos.xz)));o=vec4(c,1.);return;}
  vec3 base=pow(vCol,vec3(2.2));
  if(m==1||m==8){
    /* oak: the painted board spans 0.8 m across the grain and 2.4 m along it. Each floor board is cut from its own
       part of it, in lengths that end at staggered joints, and fine fibres are drawn here for the close-ups, where
       the board alone would go soft. */
    vec2 wo=vec2(0.);float pl=0.,ej=1.,sg=0.;
    if(m==1){pl=floor(uv.x/.14);float q=uv.y/1.9+hash(vec2(pl,5.));sg=floor(q);ej=(.5-abs(fract(q)-.5))*1.9;
      wo=vec2(hash(vec2(pl,3.)+sg*.37)*.8,hash(vec2(pl,9.)+sg*.61)*2.4);}
    vec3 t=texture(uWood,(uv+wo)*vec2(1.25,.42)).rgb;t=mix(vec3(dot(t,vec3(.33))),t,.84);
    float fw=clamp(1.-fwidth(uv.x)*260.,0.,1.);
    t*=1.-.08*(noise(vec2(mod(uv.x+wo.x,1.97)*520.,uv.y*7.))-.5)*fw;
    base*=pow(t,vec3(2.2))*1.45;
    if(m==1){float dj=(.5-abs(fract(uv.x/.14)-.5))*.14;float w=fwidth(uv.x),w2=fwidth(uv.y);
      float ln=(1.-smoothstep(.0012,.004+w,dj))*clamp(.03/(w+1e-4),0.,1.);
      float le=(1.-smoothstep(.001,.0035+w2,ej))*clamp(.03/(w2+1e-4),0.,1.);
      base*=(.9+.2*hash(vec2(pl,7.)+sg*.13))*mix(vec3(1.),vec3(1.05,.98,.9),hash(vec2(pl,11.)+sg*.29))*(1.-.55*max(ln,le));}
  }else if(m==2){
    base*=.86+.28*fbm(uv*1.7);
    if(an.y>.5){vec2 f=.5-abs(fract(vLp.xz/1.2)-.5);float dj=min(f.x,f.y)*1.2;float w=fwidth(vLp.x)+fwidth(vLp.z);
      float ln=(1.-smoothstep(.002,.006+w,dj))*clamp(.04/(w+1e-4),0.,1.);base*=1.-.4*ln;}
  }else if(m==4){
    vec2 g=vLp.xz;
    vec3 t=pow(texture(uGrass,g*.23).rgb,vec3(2.2));vec3 t2=pow(texture(uGrass,g*.049+.31).rgb,vec3(2.2));
    vec3 gc=mix(t,t2,.5);float l=dot(gc,vec3(.3,.6,.1));gc=mix(vec3(l),gc,.42);
    float mac=fbm(g*.06),m2=fbm(g*.33+9.);
    gc*=vec3(1.16,.98,.74)*(.6+.62*m2);
    gc=mix(gc,gc*vec3(1.55,1.3,.86),smoothstep(.4,.72,mac)*smoothstep(9.,20.,length(g)));
    base=gc*.62;
  }else if(m==5){
    vec2 q=vLp.xz*24.;base*=.66+.3*noise(q)+.2*noise(q*2.6+7.)-.1*fbm(vLp.xz*1.4);
  }else if(m==11){
    float f=.5+.5*sin(uv.x*36.+2.4*sin(uv.x*5.3));base*=.8+.2*f;
  }else if(m==13){
    /* Gargoyle addition: woven cloth (upholstery, bedding, rugs): a fine linen weave, which fades out before it
       could shimmer, over a soft slub */
    float fw=clamp(1.-max(fwidth(uv.x),fwidth(uv.y))*240.,0.,1.);
    float wv=(.55*sin(uv.x*1700.)*sin(uv.y*1700.)+noise(mod(uv,3.)*vec2(310.,290.))-.5)*fw;
    base*=.95+.12*(noise(uv*6.+4.)-.5)+.11*wv;
  }else if(m==14){
    /* Gargoyle addition: honed stone (worktops, table tops, pots): soft clouding, no joints */
    base*=.9+.16*fbm(uv*2.3+3.);
  }else if(m==0){
    base*=.955+.09*fbm(uv*2.1);
    if(an.y<.5)base*=mix(.8,1.,smoothstep(.14,.85,vPos.y));
  }
  /* Gargoyle addition: the white model. uClay turns every built surface to one matt clay, so only light and the
     devices carry colour. */
  if(uClay>0.&&m!=4)base=mix(base,vec3(.58,.575,.56),uClay);
  vec3 hemi=mix(uGndCol,uSkyCol,N.y*.5+.5);
  /* indoors, out of the sky's sight: light that has come in through the glass and off the oak floors, warm, more
     of it by day than by night */
  float day=clamp(dot(uSunCol,vec3(.3,.5,.2))/1.6,0.,1.);
  vec3 amb=(hemi*(.16+.84*vis)+vec3(1.,.9,.77)*(.11+.08*day)*(1.-vis)+uGndCol*max(-N.y,0.)*.35)*ao;
  vec3 c=base*(amb*(m==11?1.35:m==13?1.14:1.)+uSunCol*ndl*sh*mix(1.,ao,.3));
  vec3 Hh=normalize(V+uSun);float nh=max(dot(N,Hh),0.);
  if(m==3)c+=uSunCol*pow(nh,40.)*.1*sh+.012*uSkyCol;
  else if(m==0)c+=uSunCol*pow(nh,10.)*.018*sh;
  else if(m==1||m==8)c+=uSunCol*pow(nh,24.)*.035*sh;
  else if(m==2)c+=uSunCol*pow(nh,16.)*.02*sh;
  else if(m==14)c+=uSunCol*pow(nh,32.)*.06*sh;
  /* Gargoyle addition: lamps. Up to four warm point lights, each kept inside its room's box so no light leaks
     through a wall; and uBack, light through fabric from behind (a drawn shade with the lamp on in the room), seen
     in full from outside and as a soft wash from the room side. */
  /* Eight lamps now, and each one also lights the room it is in: what comes back off its walls and ceiling reaches
     every corner, faintly, so a lit room glows as a whole. A glossy finish (oiled boards, honed stone, metal) shows
     each lamp as a warm glint. */
  vec3 lp=vec3(0.),ls=vec3(0.);
  float ks=m==1?.2:m==14?.26:m==3?.24:m==8?.07:m==12?.05:m==2?.03:m==0?.02:0.,gl=m==1?46.:m==14?64.:m==3?48.:m==8?26.:14.;
  for(int i=0;i<8;i++){
    if(uLC[i].r<.001)continue;
    if(any(lessThan(vPos,uLB0[i]))||any(greaterThan(vPos,uLB1[i])))continue;
    vec3 dl=uLP[i].xyz-vPos;float l=length(dl),f=clamp(1.-l/uLP[i].w,0.,1.);vec3 L=dl/max(l,1e-3);
    lp+=uLC[i]*(f*f*(.26+.74*max(dot(N,L),0.))+.06*f+.03);
    if(ks>0.)ls+=uLC[i]*f*f*pow(max(dot(N,normalize(L+V)),0.),gl)*ks*step(0.,dot(Ng,L));
  }
  c+=base*lp*mix(1.,ao,.6)+ls*mix(1.,ao,.5)+base*uEmitCol*uBack*(dot(Ng,V)>0.?1.:.35);
  /* cloth has a soft sheen at the edges it turns away on, which is most of why a cushion reads as soft */
  if(m==13||m==11)c+=base*amb*.5*pow(1.-max(dot(N,V),0.),3.);
  o=vec4(mix(tone(c),PG,fg),1.);
  /* Gargoyle addition: the environment dissolves. With uEnv below 1 the lawn gives way to the page colour, keeping
     only the shadows, so the house stands on a studio floor (trees and hills fade in their own shaders). */
  if(m==4&&uEnv<1.){float k=(.45*vis+.55*sh*smoothstep(0.,.2,ndl))*mix(1.,ao,.85);
    vec3 cat=mix(PG*mix(.74,1.,k),PG,smoothstep(12.,34.,length(vPos.xz)));o.rgb=mix(cat,o.rgb,uEnv);}
  /* Gargoyle addition: the drawing. With uDraw the light and colour give way to the page itself; the lines come
     from the post pass (FS_POST), the cut walls from the poche. */
  o.rgb=mix(o.rgb,PG,uDraw);
}`,tg=`precision highp float;in vec3 vPos;
uniform vec3 uCam,uPage,uPage2,uFog,uDrawCol;uniform float uGrade,uResY,uClipY,uDraw;
${gi}
out vec4 o;
${_i}
${wr}
void main(){
  if(uCut.w<.5||vPos.y<uClipY||cutAway(vPos)||!inFoot(vPos))discard;
  float d=length(vPos-uCam);float fg=max(1.-exp(-d*uFog.z),smoothstep(uFog.x,uFog.y,length(vPos.xz)));
  o=vec4(mix(mix(vec3(.17,.17,.165),uDrawCol*.92,uDraw),pageCol(),fg),1.);
}`,$l=`precision highp float;
in vec3 vPos;in vec3 vN;in vec3 vCol;in float vMat;
uniform vec3 uCam,uSun,uPage,uPage2,uSkyRef,uGR;uniform sampler2D uPano;uniform vec4 uRing;uniform float uDraw;
${gi}
out vec4 o;
${_i}
vec3 env(vec3 R){
  float el=R.y/(length(R.xz)+1e-4);
  if(el<0.)return mix(uGR,uGR*.7,clamp(-el*3.,0.,1.));
  float v=1.-(el*uRing.x-uRing.y)/uRing.z;
  /* the sky a pane mirrors: the horizon's colour low down, the colour overhead higher up */
  vec3 pg=mix(uPage2,uPage,smoothstep(0.,.5,el));
  vec3 sky=mix(pg*1.03,pg*vec3(.8,.86,.96),smoothstep(.04,.9,el));
  if(uRing.w<.5||v<0.)return sky;
  vec3 t=texture(uPano,vec2(atan(R.z,R.x)/6.28318*uRing.w,clamp(v,0.,1.))).rgb*pg/uSkyRef;
  return mix(sky,t,smoothstep(.42,.56,v));
}
void main(){
  if(cutAway(vPos))discard;
  vec3 N=normalize(vN),V=normalize(uCam-vPos);if(dot(N,V)<0.)N=-N;
  float F=.09+.91*pow(1.-max(dot(N,V),0.),5.);
  vec3 R=reflect(-V,N);
  float sp=pow(max(dot(R,uSun),0.),900.)*3.;
  float a=vMat;
  o=vec4(env(R)*F+vCol*a*(1.-F)+vec3(sp),clamp(F+a*(1.-F)+sp,0.,1.))*(1.-uDraw);
}`,eg=`precision highp float;
in vec3 vPos;
uniform vec3 uCam,uPage,uPage2;uniform sampler2D uRefl;uniform vec2 uRes;uniform float uT,uDraw;
out vec4 o;
void main(){
  vec3 V=normalize(uCam-vPos);
  vec2 r=vec2(sin(vPos.x*2.3+uT*.7)+sin(vPos.z*3.7-uT*.5)+.5*sin((vPos.x+vPos.z)*6.1+uT*.9),sin(vPos.z*2.9+uT*.6)+sin(vPos.x*4.1+uT*.4))*.0016;
  vec4 t=texture(uRefl,gl_FragCoord.xy/uRes+r);
  vec3 rc=t.rgb+mix(uPage,uPage2,.6)*(1.-t.a);
  float F=.03+.97*pow(1.-max(V.y,0.),5.);
  o=vec4(mix(mix(vec3(.10,.125,.115),rc,clamp(F*1.1+.3,0.,1.)),uPage,uDraw),1.);
}`,Jl=`in vec3 position;in vec3 aBase;in vec4 aUV;in vec4 aST;in float aFade;
uniform mat4 uVP;uniform vec3 uRight;uniform float uFadeOn,uTreeGain;
out vec2 vUV;out vec3 vPos;out vec3 vTF;
void main(){vec2 aQ=position.xy;vec3 p=aBase+uRight*(aQ.x*aST.x)+vec3(0.,aQ.y*aST.y,0.);vPos=p;vUV=vec2(mix(aUV.x,aUV.z,aQ.x+.5),mix(aUV.w,aUV.y,aQ.y));
  /* a negative gain marks a plant indoors: the rooms are lit, so it does not go dark with the garden */
  vTF=vec3(aST.z,aST.w<0.?-aST.w*max(uTreeGain,.6):aST.w*uTreeGain,mix(1.,aFade,uFadeOn));gl_Position=uVP*vec4(p,1.);}`,Ql=`precision highp float;
in vec2 vUV;in vec3 vPos;in vec3 vTF;
uniform sampler2D uTex;uniform vec3 uCam,uPage,uPage2,uWB;uniform float uClipY,uAlphaCut,uK,uGrade,uResY,uEnv;
${gi}
out vec4 o;
${wr}
${_i}
void main(){
  if(vPos.y<uClipY||cutAway(vPos))discard;
  vec4 t=texture(uTex,vUV);if(t.a<uAlphaCut)discard;
  /* the planting takes the same warm white balance as the house (in display terms) */
  vec3 c=t.rgb/t.a;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,vTF.x)*vTF.y*pow(uWB,vec3(.4545));
  c=mix(c,pageCol(),1.-exp(-length(vPos-uCam)*uK));
  float a=smoothstep(uAlphaCut,.8,t.a)*vTF.z*uEnv;if(a<.02)discard;
  o=vec4(c*a,a);
}`,ng=`in vec3 position;in vec2 uv;uniform mat4 uVP;out vec2 vUV;
void main(){vUV=uv;gl_Position=uVP*vec4(position,1.);}`,ig=`precision highp float;
in vec2 vUV;uniform sampler2D uPano;uniform vec3 uPage,uPage2,uSkyRef;uniform float uGrade,uResY,uEnv;out vec4 o;
${wr}
void main(){
  vec3 PG=pageCol();
  vec3 t=texture(uPano,vUV).rgb*PG/uSkyRef;
  float a=smoothstep(.4,.54,vUV.y)*uEnv;
  vec3 c=mix(t,PG,.3+.7*smoothstep(.82,1.,vUV.y));
  o=vec4(c*a,a);
}`,as="in vec3 position;out vec2 vUV;void main(){vUV=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",sg="vec3 vp(vec2 uv){float d=texture(uDepth,uv).r;vec4 p=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}",rg=`precision highp float;
in vec2 vUV;uniform sampler2D uDepth;uniform mat4 uInvP;uniform vec2 uTexel;uniform float uRad,uInt,uPS;out vec4 o;
${sg}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  if(texture(uDepth,vUV).r>=.99999){o=vec4(1.);return;}
  vec3 P=vp(vUV),Pr=vp(vUV+vec2(uTexel.x,0.)),Pl=vp(vUV-vec2(uTexel.x,0.)),Pu=vp(vUV+vec2(0.,uTexel.y)),Pd=vp(vUV-vec2(0.,uTexel.y));
  vec3 dx=abs(Pr.z-P.z)<abs(P.z-Pl.z)?Pr-P:P-Pl,dy=abs(Pu.z-P.z)<abs(P.z-Pd.z)?Pu-P:P-Pd;
  vec3 N=normalize(cross(dx,dy));
  float rpx=clamp(uRad*uPS/-P.z,2.,64.),a0=(mod(dot(mod(floor(gl_FragCoord.xy),4.),vec2(4.,1.))*9.,16.)+.5)*.3927,sum=0.,r2=uRad*uRad;
  for(int i=0;i<14;i++){
    float t=(float(i)+.5)/14.,th=t*18.85+a0;
    vec2 su=(floor((vUV+vec2(cos(th),sin(th))*t*rpx*uTexel)/uTexel)+.5)*uTexel;
    vec3 v=vp(su)-P;float vv=dot(v,v),c=dot(v,N)*inversesqrt(vv+1e-5);
    sum+=max(c-.12,0.)*max(1.-vv/r2,0.);
  }
  float A=max(0.,1.-sum*uInt*(2.2/14.));
  A=mix(A*A,1.,smoothstep(30.,60.,-P.z));
  o=vec4(vec3(A),1.);
}`,ag=`precision highp float;
in vec2 vUV;uniform sampler2D uDepth,uAOT;uniform vec2 uTexel,uZ;out vec4 o;
float lz(vec2 uv){return -uZ.y/(texture(uDepth,uv).r*2.-1.+uZ.x);}
void main(){float z0=lz(vUV),s=0.,w=0.;
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 uv=vUV+(vec2(i,j)-1.5)*uTexel;float wt=exp(-abs(lz(uv)-z0)*6./max(.4,-z0*.04));s+=texture(uAOT,uv).r*wt;w+=wt;}
  float a=s/max(w,1e-4);o=vec4(a,a,a,1.);}`,og=`precision highp float;
in vec2 vUV;uniform sampler2D uCol,uDepth,uBl1,uBl2;uniform vec2 uTexel,uZ;uniform float uFocus,uAmt,uMax,uVig,uDraw,uLW,uMask,uBloom;uniform vec3 uLine;out vec4 o;
float lz(vec2 uv){float d=texture(uDepth,uv).r;return d>=.99999?1e4:uZ.y/(d*2.-1.+uZ.x);}
float coc(float z){return clamp(abs(z-uFocus)/max(z,1e-3)*1.6,0.,1.)*uMax*uAmt;}
void main(){
  float z0=lz(vUV),c0=coc(z0),R=uMax*uAmt;
  vec4 acc=texture(uCol,vUV);float w=1.;
  if(R>.5){
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
    /* a small disc needs fewer taps than a wide one; each tap turns the last by the golden angle */
    int n=int(clamp(R*2.2,12.,32.));float fn=float(n);vec2 dir=vec2(cos(j),sin(j));const mat2 G=mat2(-.7373688,.6754903,-.6754903,-.7373688);
    for(int i=0;i<n;i++){
      float r=sqrt((float(i)+.5)/fn)*R;vec2 uv=vUV+dir*r*uTexel;dir=G*dir;
      float zs=lz(uv),cs=coc(zs),e=zs>z0?min(cs,c0):cs,wt=clamp(e-r+1.,0.,1.);
      acc+=texture(uCol,uv)*wt;w+=wt;
    }
  }
  o=acc/w;vec2 q=vUV-.5;o.rgb*=1.-uVig*smoothstep(.1,.5,dot(q,q));
  if(uBloom>0.){vec3 av=textureLod(uBl2,vec2(.5),16.).rgb;float lim=1./(1.+max(av.r,max(av.g,av.b))*16.);
    vec3 bl=min((texture(uBl1,vUV).rgb*.5+texture(uBl2,vUV).rgb*.8)*uBloom*lim,vec3(.92));o.rgb=1.-(1.-o.rgb)*(1.-bl);}
  if(uDraw>0.){vec2 t=uTexel*uLW;
    float n=max(max(lz(vUV+vec2(t.x,0.)),lz(vUV-vec2(t.x,0.))),max(lz(vUV+vec2(0.,t.y)),lz(vUV-vec2(0.,t.y))));
    float mk=uMask>0.?smoothstep(uMask,uMask+.035,vUV.y):1.;
    o.rgb=mix(o.rgb,uLine,smoothstep(.025,.06,n-z0)*uDraw*.85*mk);}
}`,lg=`precision highp float;
in vec2 vUV;uniform sampler2D uCol;uniform vec2 uDir;uniform float uTh;out vec4 o;
void main(){vec3 s=vec3(0.);
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec3 c=texture(uCol,vUV+(vec2(float(i),float(j))-.5)*2.*uDir).rgb;
    float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(uTh,uTh+.3,l);}
  o=vec4(s*.25,1.);}`,cg=`precision highp float;
in vec2 vUV;uniform sampler2D uCol;uniform vec2 uDir;out vec4 o;
void main(){vec3 c=texture(uCol,vUV).rgb*.227027;
  c+=(texture(uCol,vUV+uDir*1.3846).rgb+texture(uCol,vUV-uDir*1.3846).rgb)*.316216;
  c+=(texture(uCol,vUV+uDir*3.2308).rgb+texture(uCol,vUV-uDir*3.2308).rgb)*.07027;
  o=vec4(c,1.);}`,ug=`in vec3 position;in vec3 color;uniform mat4 uVP;uniform vec3 uCam;uniform float uT,uPx;out float vA;
void main(){gl_Position=uVP*vec4(uCam+position*420.,1.);
  float tw=.7+.3*sin(uT*(.6+color.y*1.9)+color.z*50.);
  vA=color.x*tw*smoothstep(.03,.24,position.y);gl_PointSize=uPx*(1.4+color.x*2.);}`,hg=`precision highp float;in float vA;uniform float uStar;out vec4 o;
void main(){float d=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,d))*vA*uStar;o=vec4(vec3(.9,.94,1.)*a,a);}`,Yc=`precision highp float;
in vec3 vPos;in vec3 vCol;
uniform vec3 uC,uS,uEmitCol,uFog,uCam;uniform float uEmit,uGain,uFlow,uT,uRim,uDraw;uniform vec4 uSide;
${gi}
out vec4 o;
${_i}
void main(){if(cutAway(vPos))discard;if(uSide.w>.5&&dot(uSide.xyz,uCam-vPos)<0.)discard;float r=vCol.r,f=r*(1.-smoothstep(0.,1.,length((vPos-uC)*uS)));f*=f;
  f*=1.-uFlow*(.5+.5*sin(r*19.+uT*3.2));
  if(uRim>0.){float c=abs(dot(normalize(cross(dFdx(vPos),dFdy(vPos))),normalize(uCam-vPos)));f*=mix(1.,c*c,uRim);}
  float fg=smoothstep(uFog.x,uFog.y,length(vPos.xz));vec3 c=uEmitCol*f*uEmit*uGain*(1.-fg)*(1.-uDraw);o=vec4(c,max(c.r,max(c.g,c.b)));}`,jc=`precision highp float;
in vec3 vPos;
uniform vec3 uEmitCol;uniform float uEmit,uGain,uDraw;uniform vec4 uFan,uGrid,uTgt,uZone;
${gi}
out vec4 o;
${_i}
float ln(float d,float w){return 1.-smoothstep(w,w+fwidth(d)*1.5,abs(d));}
void main(){if(cutAway(vPos))discard;
  vec2 p=vPos.xz,d=p-uFan.xy;float r=length(d),a=atan(d.y,d.x)-uFan.z;a=mod(a+3.1415927,6.2831853)-3.1415927;
  float R=uGrid.x,rev=uGrid.z*R*1.08,fan=(1.-smoothstep(uFan.w-.02,uFan.w,abs(a)))*(1.-smoothstep(R-.03,R,r));
  float shown=fan*(1.-smoothstep(rev-.3,rev,r));if(shown<.001)discard;
  vec2 f=abs(fract(p/uGrid.y+.5)-.5)*uGrid.y;float grid=max(ln(f.x,.006),ln(f.y,.006))*(1.-.6*r/R);
  float edge=max(ln(r*sin(max(uFan.w-abs(a),0.)),.01),ln(R-r-.03,.01)),ring=1.-smoothstep(0.,.22,abs(r-rev));
  vec2 c0=floor(p/uGrid.y),ct=floor(uTgt.xy/uGrid.y);float cell=step(abs(c0.x-ct.x)+abs(c0.y-ct.y),.5),halo=1.-smoothstep(0.,.7,length(p-uTgt.xy));
  vec2 zq=max(uZone.xy-p,p-uZone.zw);float zd=max(zq.x,zq.y),zone=ln(zd,.012),zin=step(zd,0.);
  const vec3 LAMP=vec3(1.,.74,.32);
  vec3 c=uEmitCol*(grid*.42+edge*.8+ring*.9)*shown+LAMP*((cell*.55+halo*halo*.6)*uTgt.z+zone*.7+zin*uGrid.w*.22)*shown;
  c*=uEmit*uGain*(1.-uDraw);o=vec4(c,max(c.r,max(c.g,c.b)));}`,tc={birch:{sat:.88,gain:1.02},broad:{sat:.86,gain:1},spruce:{sat:.8,gain:.96},clump:{sat:.86,gain:1.04},bush:{sat:.86,gain:.96}};let tr=null;function Za(){return tr||(tr=new Promise((i,t)=>{let e=!1;const n=()=>{e||(e=!0,lc(()=>import("./paint-D62g6B2W.js"),[]).then(s=>i(s.paintAll())).catch(t))};try{if(typeof OffscreenCanvas>"u"||typeof Worker>"u")throw 0;const s=new Worker(new URL("/gargoyle/assets/paint-worker-D3_SB7tv.js",import.meta.url),{type:"module"}),r=setTimeout(()=>{s.terminate(),n()},6e3);s.onmessage=o=>{clearTimeout(r),s.terminate(),e||(e=!0,i(o.data))},s.onerror=()=>{clearTimeout(r),s.terminate(),n()},s.postMessage(0)}catch{n()}}),tr)}Za();function di(i){let t=typeof i=="string"?i:null;if(!t){let n=i;for(;n&&n.nodeType===1;){const s=getComputedStyle(n).backgroundColor;if(s&&s!=="transparent"&&!/rgba\([^)]*,\s*0\)$/.test(s)){t=s;break}n=n.parentElement}t||(t=getComputedStyle(document.body).backgroundColor)}if(!/^rgb/.test(t)){const n=document.createElement("i");n.style.color=t,document.body.appendChild(n),t=getComputedStyle(n).color,n.remove()}const e=t.match(/[\d.]+/g).map(Number);return[e[0]/255,e[1]/255,e[2]/255]}const Ar=()=>document.documentElement.getAttribute("data-theme")==="dark";function ec(i){const t=new Sr(i,i);return t.type=vn,t.format=Un,t.minFilter=t.magFilter=Me,t.compareFunction=Ga,new De(i,i,{depthTexture:t,depthBuffer:!0})}const er=[{k:0,dir:[-.5,.6,.6],sun:[1.8,1.62,1.36],sky:[.73,.76,.81],gnd:[.46,.42,.35],gr:[.4,.44,.34],tree:1,glow:1},{k:.38,dir:[-.8,.3,.5],sun:[1.9,1.36,.84],sky:[.66,.64,.7],gnd:[.4,.36,.31],gr:[.38,.36,.3],tree:.92,glow:1.12},{k:.62,dir:[-.86,.13,.42],sun:[.52,.31,.27],sky:[.3,.3,.4],gnd:[.13,.12,.12],gr:[.14,.14,.14],tree:.5,glow:1.45},{k:.86,dir:[.42,.72,.45],sun:[.21,.26,.41],sky:[.14,.17,.26],gnd:[.06,.06,.06],gr:[.07,.08,.07],tree:.36,glow:1.65},{k:1,dir:[.42,.72,.45],sun:[.075,.095,.155],sky:[.055,.07,.11],gnd:[.05,.05,.05],gr:[.06,.07,.06],tree:.32,glow:1.7}],nr={blending:Oa,blendSrc:sr,blendDst:rr,blendEquation:Cn},Ma={blending:Oa,blendSrc:sr,blendDst:sr,blendEquation:Cn,depthWrite:!1},dg=[1,.831,.604],fg=[1,.78,.5];class Kc{constructor(t,e={},n){this.cv=t,this.o=e,this.fixed=e.size||null,this.q=1;const s=this.r=new Bc({canvas:t,alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!!e.keep,powerPreference:"high-performance"});if(!s.capabilities.isWebGL2)throw new Error("webgl2 unavailable");s.setClearColor(0,0),s.sortObjects=!1,s.setPixelRatio(1);const r=s.getContext(),o=r.getExtension("WEBGL_debug_renderer_info");this.soft=/swiftshader|llvmpipe|software/i.test(o?r.getParameter(o.UNMASKED_RENDERER_WEBGL):""),this.cam3=new Ha,this.ext=e.ext||30,this.center=e.center||[0,0,0],this.sun=ms(e.sun||[-.5,.6,.6]);const a=Math.min(8,s.capabilities.getMaxAnisotropy()),c=(h,d={})=>{const g=new kc(h.data,h.w,h.h,tn,Dn);g.flipY=!1,g.generateMipmaps=!0,g.minFilter=pi,g.magFilter=Me,g.anisotropy=a;const _=m=>m==="mirror"?lr:m==="clamp"?sn:or;return g.wrapS=_(d.wrap),g.wrapT=_(d.wrapT||d.wrap),g.needsUpdate=!0,g};this.tx={grass:c(n.grass),wood:c(n.wood),pano:c(n.pano,{wrap:"mirror",wrapT:"clamp"})},this.tx.sheet=c(n.sheet,{wrap:"clamp"}),this.sprites={};for(const h in tc)this.sprites[h]=Object.assign({},n.sprites[h].box,tc[h]);this.ao=e.ao!=null?e.ao:!this.soft,this.aoRT=null,this.occRT=ec(1024),this.shRT=ec(e.shadow||2048),this.reflRT=null;const l=h=>({value:h});this.U={uVP:l(K.ident()),uCam:l([0,0,0]),uSun:l(this.sun),uSunCol:l([1.75,1.66,1.5]),uSkyCol:l([.75,.79,.85]),uGndCol:l([.42,.42,.38]),uPage:l([.91,.9,.87]),uPage2:l([.91,.9,.87]),uGrade:l(0),uResY:l(1),uFog:l(e.fog||[40,120,.0015]),uLVP:l(K.ident()),uSVP:l(K.ident()),uShadow:l(this.shRT.depthTexture),uOcc:l(this.occRT.depthTexture),uGrass:l(this.tx.grass),uWood:l(this.tx.wood),uClipY:l(-1e4),uExp:l(e.exp||1.72),uShR:l(.035/(2*this.ext)),uOccR:l(Math.min(.9,this.ext*.035)/(2*this.ext)),uSkyRef:l(n.skyRef),uGR:l([.4,.44,.34]),uPano:l(this.tx.pano),uRing:l([0,0,1,0]),uRefl:l(null),uRes:l([1,1]),uT:l(0),uRight:l([1,0,0]),uK:l(e.treeK||.005),uTreeGain:l(1),uAO:l(null),uAOOn:l(0),uCurve:l(e.curve!=null?e.curve:.18),uBack:l(0),uTwo:l(0),uEnv:l(1),uClay:l(0),uDraw:l(0),uDrawCol:l([.8,.79,.75]),uFlow:l(0),uCut:l([0,-9.75,8.1,0]),uCutZ:l([-4.6,5.7,3.02,.8]),uLP:l(new Float32Array(32)),uLC:l(new Float32Array(24)),uLB0:l(new Float32Array(24)),uLB1:l(new Float32Array(24)),uWB:l(e.wb||[1.045,1,.93]),uSat:l(e.sat!=null?e.sat:1.06)},this.night=!1,this.time=0,this.trees=[],this.water=null,this.glows=[],this.fog0=this.U.uFog.value.slice(),this.sMain=new Ii,this.sRefl=new Ii,this.sOcc=new Ii,this.sShadow=new Ii;const u=h=>{const d=new os;return h.add(d),d};this.g={stars:u(this.sMain),ring:u(this.sMain),world:u(this.sMain),water:u(this.sMain),trees:u(this.sMain),glow:u(this.sMain),glass:u(this.sMain),ringR:u(this.sRefl),worldR:u(this.sRefl),treesR:u(this.sRefl),occ:u(this.sOcc),worldD:u(this.sShadow),treesD:u(this.sShadow),poche:u(this.sMain)},this.g.poche.visible=!1,this.mPoche=this.pocheMat({value:K.ident()}),this.mDepth=this.mat(jl,Kl,{uVP:this.U.uVP,uM:l(K.ident()),uCut:this.U.uCut,uCutZ:this.U.uCutZ},this.depthOpts()),this.sQuad=new Ii;const p=new ze;p.setAttribute("position",new Le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quadMesh=new Ke(p),this.quadMesh.frustumCulled=!1,this.sQuad.add(this.quadMesh),this.AOU={uDepth:l(null),uAOT:l(null),uInvP:l(K.ident()),uZ:l([0,1]),uTexel:l([1,1]),uRad:l(.6),uInt:l(.9),uPS:l(1)},this.mSAO=this.mat(as,rg,this.AOU,{depthTest:!1,depthWrite:!1}),this.mBlur=this.mat(as,ag,this.AOU,{depthTest:!1,depthWrite:!1}),this.PU={uCol:l(null),uDepth:l(null),uZ:l([0,1]),uTexel:l([1,1]),uFocus:l(10),uAmt:l(0),uMax:l(10),uVig:l(0),uDraw:this.U.uDraw,uLine:this.U.uDrawCol,uLW:l(1),uMask:l(0),uBl1:l(null),uBl2:l(null),uBloom:l(0)},this.BU={uCol:l(null),uDir:l([0,0]),uTh:l(.66)},this.mBright=this.mat(as,lg,this.BU,{depthTest:!1,depthWrite:!1,blending:fn}),this.mBBlur=this.mat(as,cg,this.BU,{depthTest:!1,depthWrite:!1,blending:fn}),this.bl=null,this.mPost=this.mat(as,og,this.PU,{depthTest:!1,depthWrite:!1,blending:fn}),this.postRT=null,this.shadowDirty=this.occDirty=!0,this.resize()}mat(t,e,n,s){return new R0(Object.assign({vertexShader:t,fragmentShader:e,uniforms:n,glslVersion:Aa,side:gn},s||{}))}pocheMat(t){const e=this.U;return this.mat(Rn,tg,{uVP:e.uVP,uM:t,uCam:e.uCam,uPage:e.uPage,uPage2:e.uPage2,uFog:e.uFog,uGrade:e.uGrade,uResY:e.uResY,uClipY:e.uClipY,uCut:e.uCut,uCutZ:e.uCutZ,uDraw:e.uDraw,uDrawCol:e.uDrawCol},{side:qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4})}addPoche(t,e){this.add(this.g.poche,t,e).renderOrder=1}depthOpts(){return{colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}}mainU(t){return Object.assign({},this.U,{uM:{value:K.ident()},uEmit:{value:0},uEmitCol:{value:dg}},t||{})}add(t,e,n){const s=new Ke(e,n);return s.frustumCulled=!1,s.matrixAutoUpdate=!1,t.add(s),s}addStatic(t){if(!t.a.length)return;const e=ai(t);this.mMain||(this.mMain=this.mat(Rn,Zl,this.mainU())),this.add(this.g.world,e,this.mMain),this.add(this.g.worldR,e,this.mMain),this.add(this.g.occ,e,this.mDepth),this.add(this.g.worldD,e,this.mDepth),this.addPoche(e,this.mPoche)}addGlass(t){t.a.length&&this.add(this.g.glass,ai(t),this.mat(Rn,$l,this.mainU(),Object.assign({depthWrite:!1},nr)))}addDyn(t,e,n){const s={value:K.ident()},r=this.mainU(Object.assign({uM:s},n||{}));if(t&&t.a.length){const a=ai(t),c=this.mat(Rn,Zl,r);this.add(this.g.world,a,c),this.add(this.g.worldR,a,c),this.add(this.g.worldD,a,this.mat(jl,Kl,{uVP:this.U.uVP,uM:s,uCut:this.U.uCut,uCutZ:this.U.uCutZ},this.depthOpts())),this.addPoche(a,this.pocheMat(s))}e&&e.a.length&&this.add(this.g.glass,ai(e),this.mat(Rn,$l,r,Object.assign({depthWrite:!1},nr)));const o=this;return{uM:s,set model(a){s.value=a,o.shadowDirty=!0}}}addGlow(t,e){const n={uVP:this.U.uVP,uM:{value:K.ident()},uFog:this.U.uFog,uC:{value:e.c||[0,0,0]},uS:{value:e.s||[0,0,0]},uEmit:{value:0},uEmitCol:{value:e.col||fg},uGain:{value:e.gain||1},uFlow:{value:e.flow||0},uRim:{value:e.rim||0},uSide:{value:e.side?[...e.side,1]:[0,0,0,0]},uCam:this.U.uCam,uT:this.U.uT,uCut:this.U.uCut,uCutZ:this.U.uCutZ,uDraw:this.U.uDraw};return this.add(this.g.glow,ai(t),this.mat(Rn,Yc,n,Ma)),this.glows.push({u:n,gain:e.gain||1,live:e.live}),n}addGrid(t,e){const n={uVP:this.U.uVP,uM:{value:K.ident()},uEmit:{value:0},uEmitCol:{value:e.col},uGain:{value:e.gain||1},uFan:{value:e.fan},uGrid:{value:[e.range,e.cell,0,0]},uTgt:{value:[0,0,0,0]},uZone:{value:e.zone},uCut:this.U.uCut,uCutZ:this.U.uCutZ,uDraw:this.U.uDraw};return this.add(this.g.glow,ai(t),this.mat(Rn,jc,n,Ma)),this.glows.push({u:n,gain:e.gain||1,live:e.live}),n}setWater(t,e){this.add(this.g.water,ai(t),this.mat(Rn,eg,this.mainU()));let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a=0;a<t.a.length;a+=10)n=Math.min(n,t.a[a]),s=Math.max(s,t.a[a]),r=Math.min(r,t.a[a+2]),o=Math.max(o,t.a[a+2]);this.water={y:e,box:[[n,e,r],[s,e,r],[s,e,o],[n,e,o]]},this.mkRefl()}poolSeen(){const t=this.water&&this.water.box;if(!t||!this.vp)return!!this.water;let e=0,n=0,s=0,r=0,o=0;for(const a of t){const c=K.tp(this.vp,a);if(c[3]<=0){e++;continue}const l=c[0]/c[3],u=c[1]/c[3];l<-1&&n++,l>1&&s++,u<-1&&r++,u>1&&o++}return e===4?!1:e?!0:!(n===4||s===4||r===4||o===4)}addTree(t){this.trees.push(t),this.treeDirty=!0}buildTrees(){this.treeDirty=!1;const t=this.U,e=this.trees,n=e.length;for(const f of["trees","treesR","treesD"])this.g[f].children.length=0;if(this.treeGeo&&(this.treeGeo.dispose(),this.treeGeoD.dispose(),this.treeGeo=this.treeGeoD=null),!n)return;if(!this.mTree){const f={uVP:t.uVP,uRight:t.uRight,uCam:t.uCam,uPage:t.uPage,uPage2:t.uPage2,uGrade:t.uGrade,uResY:t.uResY,uClipY:t.uClipY,uK:t.uK,uEnv:t.uEnv,uCut:t.uCut,uCutZ:t.uCutZ,uTreeGain:t.uTreeGain,uWB:t.uWB,uTex:{value:this.tx.sheet}};this.mTree=this.mat(Jl,Ql,Object.assign({uAlphaCut:{value:.3},uFadeOn:{value:1}},f),nr),this.mTreeD=this.mat(Jl,Ql,Object.assign({uAlphaCut:{value:.5},uFadeOn:{value:0}},f),this.depthOpts())}const s=[-.5,0,.5,0,.5,1,-.5,1],r=new Float32Array(n*12),o=new Float32Array(n*12),a=new Float32Array(n*16),c=new Float32Array(n*16),l=[];e.forEach((f,M)=>{f.i=M,f.cast&&l.push(M);for(let v=0;v<4;v++){const E=M*4+v;r[E*3]=s[v*2],r[E*3+1]=s[v*2+1],o.set([f.x,f.y,f.z],E*3),a.set(f.uv,E*4),c.set([f.w,f.h,f.sat,f.indoor?-f.gain:f.gain],E*4)}});const u=(f,M)=>new Le(f,M),p={position:u(r,3),aBase:u(o,3),aUV:u(a,4),aST:u(c,4),aFade:u(new Float32Array(n*4).fill(1),1)};p.aFade.setUsage(Go);const h=f=>{const M=new ze;for(const v in p)M.setAttribute(v,p[v]);return M.setIndex(f),M},d=(f,M,v)=>{const E=v*4;f[M]=E,f[M+1]=E+1,f[M+2]=E+2,f[M+3]=E,f[M+4]=E+2,f[M+5]=E+3},g=n*4>65535?Uint32Array:Uint16Array,_=new g(n*6),m=new g(l.length*6);e.forEach((f,M)=>d(_,M*6,M)),l.forEach((f,M)=>d(m,M*6,f)),this.treeGeo=h(u(_,1)),this.treeGeo.index.setUsage(Go),this.treeGeoD=h(u(m,1)),this.treeOrder=e.slice(),this.treeQuad=d,this.treeEye=null,this.add(this.g.trees,this.treeGeo,this.mTree),this.add(this.g.treesR,this.treeGeo,this.mTree),l.length&&this.add(this.g.treesD,this.treeGeoD,this.mTreeD)}setRing(t,e,n,s){const r=[],o=[];for(let p=0;p<96;p++){const h=p/96*6.28318,d=(p+1)/96*6.28318,g=p/96*s,_=(p+1)/96*s,m=(f,M,v,E)=>{r.push(t*Math.cos(f),M,t*Math.sin(f)),o.push(v,E)};m(h,e,g,1),m(d,e,_,1),m(d,e+n,_,0),m(h,e,g,1),m(d,e+n,_,0),m(h,e+n,g,0)}const c=new ze;c.setAttribute("position",new Le(new Float32Array(r),3)),c.setAttribute("uv",new Le(new Float32Array(o),2));const l=this.U,u=this.mat(ng,ig,{uVP:l.uVP,uPano:l.uPano,uPage:l.uPage,uPage2:l.uPage2,uGrade:l.uGrade,uResY:l.uResY,uSkyRef:l.uSkyRef,uEnv:l.uEnv},Object.assign({depthTest:!1,depthWrite:!1},nr));this.add(this.g.ring,c,u),this.add(this.g.ringR,c,u),l.uRing.value=[t,e,n,s]}addStars(t=1500){const e=mi(77),n=[],s=[];for(let a=0;a<t;a++){const c=e()*2*Dt,l=e(),u=Math.sqrt(1-l*l),p=Math.pow(e(),3.2);n.push(u*Math.cos(c),l,u*Math.sin(c)),s.push(.22+.78*p,e(),e())}const r=new ze;r.setAttribute("position",new Le(new Float32Array(n),3)),r.setAttribute("color",new Le(new Float32Array(s),3)),this.starU={uVP:this.U.uVP,uCam:this.U.uCam,uT:this.U.uT,uStar:{value:0},uPx:{value:1}};const o=new A0(r,this.mat(ug,hg,this.starU,Object.assign({depthTest:!1},Ma)));o.frustumCulled=!1,o.matrixAutoUpdate=!1,this.g.stars.add(o),this.g.stars.visible=!1}setStars(t){this.starU&&(this.starU.uStar.value=t,this.g.stars.visible=t>.004)}bloom(t,e,n){const s=this.r,r=Math.max(2,t>>2),o=Math.max(2,e>>2),a=Math.max(2,t>>3),c=Math.max(2,e>>3);if(!this.bl||this.bl[0].width!==r||this.bl[0].height!==o){this.bl&&this.bl.forEach(M=>M.dispose());const m={minFilter:Me,magFilter:Me,depthBuffer:!1},f=Object.assign({},m,{minFilter:pi,generateMipmaps:!0});this.bl=[new De(r,o,m),new De(r,o,m),new De(a,c,m),new De(a,c,f)]}const l=this.BU,[u,p,h,d]=this.bl,g=(m,f,M,v)=>{l.uCol.value=f.texture,l.uDir.value=v,this.quadMesh.material=m,s.setRenderTarget(M),s.render(this.sQuad,this.cam3)};g(this.mBright,this.postRT,u,[1/t,1/e]),g(this.mBBlur,u,p,[1/r,0]),g(this.mBBlur,p,u,[0,1/o]),g(this.mBBlur,u,h,[1/a,0]),g(this.mBBlur,h,d,[0,1/c]),g(this.mBBlur,d,h,[2/a,0]),g(this.mBBlur,h,d,[0,2/c]);const _=this.PU;_.uBl1.value=u.texture,_.uBl2.value=d.texture,_.uBloom.value=n}reset(){for(const t of["world","water","trees","glow","glass","worldR","treesR","occ","worldD","treesD","poche"]){const e=this.g[t];for(;e.children.length;){const n=e.children.pop();n.geometry.dispose(),n.material!==this.mDepth&&n.material!==this.mMain&&n.material!==this.mPoche&&n.material!==this.mTree&&n.material!==this.mTreeD&&n.material.dispose()}}this.treeGeo=this.treeGeoD=null,this.treeDirty=!0,this.trees=[],this.glows=[],this.water=null,this.shadowDirty=this.occDirty=!0}setPage(t,e){this.U.uPage.value=t,this.U.uPage2.value=e||t,this.U.uGrade.value=e?1:0}setNight(t){this.night=t;const e=this.U;e.uSunCol.value=t?[.16,.19,.3]:[1.8,1.62,1.36],e.uSkyCol.value=t?[.12,.15,.23]:[.73,.76,.81],e.uGndCol.value=t?[.05,.05,.05]:[.46,.42,.35],e.uGR.value=t?[.06,.07,.06]:[.4,.44,.34],e.uTreeGain.value=t?.3:1;for(const n of this.glows)n.u.uGain.value=n.gain*(t?1.7:1)}setSky(t){if(t=We(t,0,1),t===this.skyK)return;this.skyK=t;let e=0;for(;e<er.length-2&&t>er[e+1].k;)e++;const n=er[e],s=er[e+1],r=We((t-n.k)/(s.k-n.k),0,1),o=(u,p)=>u.map((h,d)=>h+(p[d]-h)*r),a=this.U;a.uSunCol.value=o(n.sun,s.sun),a.uSkyCol.value=o(n.sky,s.sky),a.uGndCol.value=o(n.gnd,s.gnd),a.uGR.value=o(n.gr,s.gr);const c=n.tree+(s.tree-n.tree)*r,l=n.glow+(s.glow-n.glow)*r;this.sun=ms(o(n.dir,s.dir)),a.uSun.value=this.sun,this.night=t>.5,a.uTreeGain.value=c;for(const u of this.glows)u.u.uGain.value=u.gain*l;this.shadowDirty=!0}setCut(t,e=3.02){const n=Math.min(1,Math.max(0,(7.2-t)/(7.2-e))),s=n>0,r=this.U;n===r.uCut.value[0]&&e===r.uCutZ.value[2]||(r.uCut.value=[n,-9.75,8.1,s?1:0],r.uCutZ.value=[-4.6,5.7,e,.8],this.g.poche.visible=s,this.shadowDirty=this.occDirty=!0)}setEnv(t,e){const n=this.U;t!==n.uEnv.value&&(n.uEnv.value=t,this.shadowDirty=!0),n.uClay.value=e||0}setLamp(t,e,n,s,r){const o=this.U;o.uLP.value.set(e,t*4),o.uLC.value.set(n,t*3),o.uLB0.value.set(s,t*3),o.uLB1.value.set(r,t*3)}mkAO(){for(const r of["aoD","ao1","ao2"])this[r]&&this[r].dispose();if(!this.ao)return;const t=Math.max(2,this.cv.width>>1),e=Math.max(2,this.cv.height>>1),n=new Sr(t,e);n.type=vn,n.format=Un,n.minFilter=n.magFilter=Pe,this.aoD=new De(t,e,{depthTexture:n,depthBuffer:!0});const s={minFilter:Me,magFilter:Me,depthBuffer:!1};this.ao1=new De(t,e,s),this.ao2=new De(t,e,s),this.AOU.uDepth.value=n,this.AOU.uTexel.value=[1/t,1/e],this.U.uAO.value=this.ao2.texture}cost(t=2){if(!this.lastView)return 0;const e=this.r.getContext(),n=this.px1||(this.px1=new Uint8Array(4)),s=()=>{this.r.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n)};this.render(this.lastView),s();const r=performance.now();for(let o=0;o<t;o++)this.render(this.lastView);return s(),(performance.now()-r)/t}warm(){if(this.warmed)return;this.warmed=!0;const t=new Ii;for(const n of[this.mSAO,this.mBlur,this.mPost,this.mBright,this.mBBlur])n&&t.add(new Ke(this.quadMesh.geometry,n));const e=()=>{this.primeReady=!0};try{Promise.all([this.sMain,this.sRefl,this.sOcc,this.sShadow,t].map(n=>this.r.compileAsync(n,this.cam3))).then(e,e)}catch{e()}}prime(t){this.primeReady=!1,this.primed=!0;const e=this.lastView;if(e&&!this.soft&&this.ao&&this.aoD){const n=this.g,s=this.U,r=n.poche.visible,o=n.stars.visible,a=s.uCut.value;n.poche.visible=n.stars.visible=!0,s.uCut.value=[.5,a[1],a[2],1],this.render(Object.assign({},e,{dof:.4,bloom:.4,draw:.5})),n.poche.visible=r,n.stars.visible=o,s.uCut.value=a,this.render(e)}return this.tAt=t,this.fn=0,this.tune()}tune(){if(this.fixed||this.soft||!this.lastView||this.covered)return!1;const t=2,e=this.cost(3),n=Math.max(.5,e-t)/(this.q*this.q),s=a=>Math.sqrt(Math.max(.05,a-t)/n),r=this.rf||16.7;let o=s(13);if(r<14){const a=s(r*.86);a>=.8&&(o=a)}return o=We(o,.55,1),o>.96&&(o=1),(o<this.q?this.q-o<.05:o-this.q<.12)?!1:(this.q=We(o,this.q*.75,this.q*1.3),this.resize())}pace(t,e){t>120||(this.pa=this.pa==null?t:this.pa*.85+t*.15,this.pn=(this.pn||0)+1,this.pn>12&&(this.rf=Math.min(this.rf||99,this.pa)),e&&(this.fn=(this.fn||0)+1))}settle(t){return!(this.fn>30)||t-(this.tAt||0)<3e3?!1:(this.fn=0,this.tAt=t,this.tune())}mkRefl(){const t=Math.max(2,this.cv.width>>2),e=Math.max(2,this.cv.height>>2);this.reflRT&&this.reflRT.dispose(),this.reflRT=new De(t,e,{minFilter:Me,magFilter:Me,depthBuffer:!0}),this.U.uRefl.value=this.reflRT.texture}resize(){let t,e;if(this.fixed)t=this.fixed[0],e=this.fixed[1];else{const n=this.cv.clientWidth,s=this.cv.clientHeight;let r=Math.min(window.devicePixelRatio||1,this.soft?1:2);r=Math.min(r,Math.sqrt(44e5/Math.max(1,n*s)))*this.q,t=Math.max(2,Math.round(n*r)),e=Math.max(2,Math.round(s*r))}return t!==this.cv.width||e!==this.cv.height||this.ao&&!this.aoD?(this.r.setSize(t,e,!1),this.water&&this.mkRefl(),this.mkAO(),!0):!1}render(t){this.lastView=t;const e=this.r,n=this.U,s=this.cv.width,r=this.cv.height,o=this.ext,a=this.center,c=this.sun;if(n.uDraw.value=t.draw||0,n.uFog.value=[this.fog0[0],this.fog0[1],this.fog0[2]*(t.fogK!=null?t.fogK:1)],n.uLVP.value=K.mul(K.ortho(-o,o,-o,o,20,170),K.look([a[0]+c[0]*90,a[1]+c[1]*90,a[2]+c[2]*90],a,[0,1,0])),n.uSVP.value=K.mul(K.ortho(-o,o,-o,o,1,80),K.look([a[0],70,a[2]],[a[0],0,a[2]],[0,0,-1])),this.occDirty&&(n.uVP.value=n.uSVP.value,e.setRenderTarget(this.occRT),e.render(this.sOcc,this.cam3),this.occDirty=!1),this.shadowDirty){const y=Math.hypot(c[0],c[2])||1;n.uVP.value=n.uLVP.value,n.uRight.value=[c[2]/y,0,-c[0]/y],n.uCam.value=[0,0,0],n.uClipY.value=-1e4,e.setRenderTarget(this.shRT),e.render(this.sShadow,this.cam3),this.shadowDirty=!1}const{view:l,proj:u}=this.look(t),p=t.tgt[0]-t.eye[0],h=t.tgt[2]-t.eye[2],d=Math.hypot(p,h)||1,g=[p/d,h/d],_=d,m=Math.hypot(l[0],l[8])||1;n.uRight.value=[l[0]/m,0,l[8]/m],this.treeDirty&&this.buildTrees();const f=this.treeEye;if(this.treeGeo&&!(f&&f[0]===t.eye[0]&&f[1]===t.eye[2]&&f[2]===t.tgt[0]&&f[3]===t.tgt[2])){this.treeEye=[t.eye[0],t.eye[2],t.tgt[0],t.tgt[2]];const y=this.treeGeo.attributes.aFade,U=y.array,x=this.treeGeo.index,S=this.treeOrder;let L=0;for(const D of this.trees){let G=1;if(D.h>2.5){const F=D.x-t.eye[0],q=D.z-t.eye[2],Y=F*g[0]+q*g[1];if(Y>0&&Y<_*.9){const Z=Math.hypot(F,q)||1,I=Math.abs(F*g[1]-q*g[0]);G=1-kt(.9,.7,Y/_)*(1-kt(.22,.36,(I-D.w*.45)/Z))*kt(2.5,5,D.h)}}D.f=G,D.d2=(D.x-t.eye[0])**2+(D.z-t.eye[2])**2;const P=D.i*4;U[P]=U[P+1]=U[P+2]=U[P+3]=G}S.sort((D,G)=>G.d2-D.d2);for(const D of S)D.f>=.02&&this.treeQuad(x.array,L++*6,D.i);this.treeGeo.setDrawRange(0,L*6),y.needsUpdate=!0,x.needsUpdate=!0}if(this.ao&&this.aoD){n.uVP.value=this.vp,this.g.treesD.visible=!1,e.setRenderTarget(this.aoD),e.clear(),e.render(this.sShadow,this.cam3),this.g.treesD.visible=!0;const y=this.AOU;y.uInvP.value=K.inv(u),y.uZ.value=[u[10],u[14]],y.uPS.value=this.aoD.height/(2*Math.tan(t.fov/2)),this.quadMesh.material=this.mSAO,e.setRenderTarget(this.ao1),e.render(this.sQuad,this.cam3),y.uAOT.value=this.ao1.texture,this.quadMesh.material=this.mBlur,e.setRenderTarget(this.ao2),e.render(this.sQuad,this.cam3)}if(n.uAOOn.value=0,this.poolOn=!!(this.water&&this.reflRT)&&this.poolSeen(),this.poolOn){const y=this.water.y,U=K.mul(K.trans(0,y,0),K.mul(K.scale(1,-1,1),K.trans(0,-y,0)));n.uVP.value=K.mul(u,K.mul(l,U)),n.uCam.value=[t.eye[0],2*y-t.eye[1],t.eye[2]],n.uClipY.value=y+.01,n.uResY.value=this.reflRT.height,e.setRenderTarget(this.reflRT),e.render(this.sRefl,this.cam3)}n.uVP.value=this.vp,n.uCam.value=t.eye,n.uClipY.value=-1e4,n.uRes.value=[s,r],n.uResY.value=r,n.uT.value=this.time,n.uAOOn.value=this.ao&&this.aoD?1:0,this.starU&&(this.starU.uPx.value=Math.max(1,s/Math.max(1,this.cv.clientWidth)));const M=this.ao&&this.aoD,v=M&&((t.dof||0)>.002||(t.draw||0)>.002),E=M&&t.bloom||0,R=y=>{e.setRenderTarget(y),this.pre!==!1?(this.g.treesD.visible=!1,e.render(this.sShadow,this.cam3),this.g.treesD.visible=!0,e.autoClear=!1,e.render(this.sMain,this.cam3),e.autoClear=!0):e.render(this.sMain,this.cam3)};if(!v&&E<.01){R(null);return}(!this.postRT||this.postRT.width!==s||this.postRT.height!==r)&&(this.postRT&&this.postRT.dispose(),this.postRT=new De(s,r,{samples:Math.min(4,e.capabilities.maxSamples||0),minFilter:Me,magFilter:Me})),R(this.postRT);const T=this.PU;T.uCol.value=this.postRT.texture,T.uDepth.value=this.aoD.depthTexture,T.uZ.value=this.AOU.uZ.value,T.uTexel.value=[1/s,1/r],T.uBloom.value=0,E>=.01&&this.bloom(s,r,E),T.uFocus.value=t.focus||10,T.uAmt.value=Math.min(1,t.dof||0),T.uMax.value=r*.011,T.uVig.value=.2*Math.min(1,t.dof||0),T.uLW.value=Math.max(1.5,1.25*s/Math.max(1,this.cv.clientWidth)),T.uMask.value=t.mask||0,this.quadMesh.material=this.mPost,e.setRenderTarget(null),e.render(this.sQuad,this.cam3)}look(t){const e=this.cv.width,n=this.cv.height,s=K.look(t.eye,t.tgt,[0,1,0]);let r=K.persp(t.fov,e/n,t.near||.4,Math.max(700,t.far||0));const o=K.ident();return o[12]=t.sx||0,o[13]=t.sy||0,r=K.mul(o,r),this.vp=K.mul(r,s),this.eye=t.eye,this.W=this.cv.clientWidth||e,this.H=this.cv.clientHeight||n,{view:s,proj:r}}project(t){const e=K.tp(this.vp,t);return e[3]<=0?null:{x:(e[0]/e[3]*.5+.5)*this.W,y:(1-(e[1]/e[3]*.5+.5))*this.H}}dispose(){this.reset(),this.r.dispose()}}function Ue(i,t){i.m=K.mul(K.trans(t.x,t.y,t.z),K.rotY(t.yaw||0));const e=(t.open||[]).slice().sort((s,r)=>s.u0-r.u0);let n=0;for(const s of e)s.u0>n+1e-4&&i.box(n,0,-t.t,s.u0,t.h,0,t.col,t.mat),s.v0>1e-4&&i.box(s.u0,0,-t.t,s.u1,s.v0,0,t.col,t.mat),s.v1<t.h-1e-4&&i.box(s.u0,s.v1,-t.t,s.u1,t.h,0,t.col,t.mat),n=s.u1;n<t.len-1e-4&&i.box(n,0,-t.t,t.len,t.h,0,t.col,t.mat),i.m=null}function $a(i,t,e,n){const o=n.sb==null?.16:n.sb,a=n.w,c=n.h,l=n.frame;let u=K.mul(K.trans(n.x,n.y,n.z),K.rotY(n.yaw||0)),p=n.jl!==!1,h=n.jr!==!1;if(n.hand===-1){u=K.mul(u,K.mul(K.trans(a,0,0),K.scale(-1,1,1)));const x=p;p=h,h=x}const d=-o-.12/2,g=-o+.12/2;t.m=u,e.m=u,p&&t.box(0,0,d,.055,c,g,l,3),h&&t.box(a-.055,0,d,a,c,g,l,3),t.box(0,c-.055,d,a,c,g,l,3),t.box(0,0,d,a,.025,g,l,3);const _=p?.055:0,m=h?a-.055:a,f=m-_,M=.025,v=c-.055-M,E=[],R=(x,S,L,D,G,P,F)=>{x.box(L,D,G-.028,L+.05,D+F,G+.028,l,3),x.box(L+P-.05,D,G-.028,L+P,D+F,G+.028,l,3),x.box(L+.05,D,G-.028,L+P-.05,D+.05,G+.028,l,3),x.box(L+.05,D+F-.05,G-.028,L+P-.05,D+F,G+.028,l,3),S.quad([[L+.05,D+.05,G],[L+P-.05,D+.05,G],[L+P-.05,D+F-.05,G],[L+.05,D+F-.05,G]],[0,0,1],n.glass,n.ga)},T=(x,S,L)=>{const D=new Ct,G=new Ct;return R(D,G,L,0,0,x,S),i.addDyn(D,G)},y=(x,S)=>E.push({m:x,f:S});switch(n.type){case"slide":{const x=f/2+.03;R(t,e,_,M,-o+.03,x,v);const S=T(x,v,0),L=m-x,D=x-.1;y(S,G=>K.trans(L-D*G,M,-o-.03));break}case"pivot":{const x=f-.012,S=v-.008,L=x*.2,D=new Ct;D.box(-L,0,-.036,x-L,S,.036,[1,1,1],8);const G=x-L-.2;D.box(G,S*.34,.036,G+.03,S*.34+.95,.09,l,3),D.box(G,S*.34,-.09,G+.03,S*.34+.95,-.036,l,3);const P=Y=>K.mul(K.trans(_+.006+L,M,-o),K.rotY(Y*1.42)),F=n.fit?n.fit(D,{lw:x,lh:S,po:L,hx:G}):null,q=i.addDyn(D,null);y(q,P),F&&F(Y=>y(Y,P),q);break}case"fold":{const x=n.n||4,S=f/x;for(let L=0;L<x;L++){const D=T(S-.006,v,.003);y(D,G=>{const P=G*1.4,F=Math.cos(P),q=Math.sin(P);return K.mul(K.trans(_+S*F*L,M,-o+(L%2?S*q:0)),K.rotY(L%2?P:-P))})}break}case"tilt":{const x=n.n||1,S=f/x;for(let L=0;L<x;L++){L>0&&t.box(_+S*L-.022,M,d,_+S*L+.022,c-.055,g,l,3);const D=_+S*L+(L>0?.022:0),G=S-(L>0?.022:0)-(L<x-1?.022:0),P=n.modes?n.modes[L]:n.mode||"turn";P==="turnR"?y(T(G,v,-G),F=>K.mul(K.trans(D+G,M,-o),K.rotY(-F*1.15))):P==="tilt"?y(T(G,v,0),F=>K.mul(K.trans(D,M,-o),K.rotX(-F*.21))):y(T(G,v,0),F=>K.mul(K.trans(D,M,-o),K.rotY(F*1.15)))}break}default:e.quad([[_,M,-o],[m,M,-o],[m,c-.055,-o],[_,c-.055,-o]],[0,0,1],n.glass,n.ga)}t.m=null,e.m=null;const U={parts:E,t:-1,set(x){if(x!==this.t){this.t=x;for(const S of E)S.m.model=K.mul(u,S.f(x))}}};return U.set(0),U}function Qt(i,t,e,n,s,r,o){const a=i.sprites[t];i.addTree({s:a,x:e,y:o&&o.y||0,z:n,h:s,w:s*a.asp,uv:r?[a.uv[2],a.uv[1],a.uv[0],a.uv[3]]:a.uv,sat:a.sat,gain:o&&o.gain||a.gain,cast:!(o&&o.cast===!1),indoor:!!(o&&o.indoor)})}function Rr(i,t,e){for(let n=0;n<(e||70);n++){const s=t()*6.283,r=58+t()*74,o=t();Qt(i,o<.72?"spruce":o<.88?"birch":"broad",r*Math.sin(s),r*Math.cos(s),o<.72?15+t()*10:10+t()*5,t()>.5,{cast:!1})}}function Cr(i){i.quad([[-300,0,300],[300,0,300],[300,0,-300],[-300,0,-300]],[0,1,0],[1,1,1],4)}function pg(i,t){const e=vt("#46484A"),n=vt("#D4D0C7"),s=vt("#EEEBE4"),r=vt("#DED9CE"),o=vt("#C2C0B9"),a=[1,1,1],c=vt("#3A3936"),l=(h,d,g,_,m,f,M,v)=>t.box(h,d,g,_,m,f,M,v),u=(h,d,g,_,m)=>{t.m=K.mul(K.trans(h,d,g),K.rotX(_)),m(),t.m=null};l(-9.6-.03,6.6,-3.6-.03,2.4+.03,6.6+.045,-3.6+.36,e,3),l(-9.6-.03,6.6,5.6-.36,2.4+.03,6.6+.045,5.6+.03,e,3),l(-9.6-.03,6.6,-3.6+.36,-9.6+.36,6.6+.045,5.6-.36,e,3),l(2.4-.36,6.6,-3.6+.36,2.4+.03,6.6+.045,5.6-.36,e,3),l(-8.03,3.35,-4.53,2.4,3.395,-4.2,e,3),l(-8.03,3.35,-4.2,-7.7,3.395,-3.6,e,3),l(2.4,3.6,4.4,8.02,3.69,4.52,e,3),l(7.9,3.6,-4.52,8.02,3.69,4.4,e,3),l(2.4,3.6,-4.52,7.9,3.69,-4.4,e,3),l(-8.04,4.565,5.6,-1.96,4.6,5.67,e,3),l(-6.64,4.565,-3.67,-.56,4.6,-3.6,e,3),l(8,1.665,-2.74,8.07,1.7,1.34,e,3),l(-9.67,4.015,1.76,-9.6,4.05,4.44,e,3),l(-8.07,1.115,-3.04,-8,1.15,-.96,e,3),l(8.01,.15,-4.42,8.09,3.34,-4.34,e,3),l(7.99,3.3,-4.45,8.13,3.46,-4.31,e,3),l(-8.45,0,-4.95,8.45,.025,-4.5,n,5),l(8,0,-4.5,8.45,.025,6.3,n,5),l(-8.45,0,-4.5,-8,.025,.8,n,5);const p=(h,d,g,_,m,f)=>l(h,m,d,g,f,_,s,11);p(-3.12,4.06,-2.42,4.12,.17,2.95),p(1.42,4.06,2.12,4.12,.17,2.95),p(-5.3,4.06,-4.72,4.12,.17,2.95),p(-7.62,1.55,-7.56,2.1,.17,2.95),p(1.94,.45,2,1,3.67,6.05),p(1.94,3.4,2,3.95,3.67,6.05),l(-7.68,1.2,-.75,-7.645,2.25,.95,c,3),l(-7.646,1.24,-.71,-7.636,2.21,.91,vt("#EDE9E0"),12),l(-7.637,1.52,-.52,-7.632,2.02,.22,vt("#C39A5E"),12),l(-7.637,1.36,.34,-7.632,1.78,.72,vt("#3C3B38"),12);{l(-6.5,.13+.71,6.3,-4.3,.13+.75,7.2,a,8);for(const f of[-6.5+.08,-4.3-.13])for(const M of[6.3+.08,7.2-.13])l(f,.13,M,f+.05,.13+.71,M+.05,e,3);for(let f=0;f<3;f++)for(const M of[-1,1]){const v=-6.13+f*.73,E=M<0?6.3-.32:7.2+.32,R=M<0?E-.22:E+.19;l(v-.21,.13+.42,E-.21,v+.21,.13+.46,E+.21,r,11);for(const T of[-.19,.16])for(const y of[-.19,.16])l(v+T,.13,E+y,v+T+.03,.13+.42,E+y+.03,e,3);l(v-.21,.13+.46,R,v+.21,.13+.86,R+.03,e,3)}}for(const h of[-11.05,-10.05])l(h,.13,5.7,h+.7,.13+.3,7.75,a,8),l(h+.03,.13+.3,5.7+.5,h+.67,.13+.38,7.75-.03,r,11),u(h+.35,.13+.3,5.7+.52,-40*ge,()=>l(-.32,0,-.06,.32,.78,.02,r,11));for(const h of[4.3,5.75])l(h,3.62,2.3,h+.8,3.62+.34,3.1,a,8),l(h+.05,3.62+.34,2.3+.14,h+.75,3.62+.44,3.1-.04,r,11),u(h+.4,3.62+.36,2.3+.1,-16*ge,()=>l(-.35,0,-.07,.35,.5,.05,r,11));l(5.2,3.62,3.45,5.75,3.98,3.95,a,8),l(6.55,3.62,3.72,7.82,4.12,4.32,o,2),Qt(i,"bush",7.18,4.02,.7,!1,{y:4.08,cast:!1})}function mg(i,t){const e=[1,1,1],n=[.66,.54,.45],s=vt("#2A2B29"),r=vt("#3A3936"),o=vt("#1C1D1E"),a=vt("#DDD7CA"),c=vt("#E6E1D6"),l=vt("#8F9C8B"),u=vt("#B9714C"),p=vt("#AF7347"),h=vt("#CFC7B6"),d=vt("#DAD5CA"),g=vt("#C8C1B2"),_=vt("#DDD8CE"),m=vt("#CDBFA9"),f=vt("#F3F1EB"),M=vt("#E5DFD2"),v=vt("#B8935A"),E=vt("#F1EBDD"),R=[1,.93,.78],T=[vt("#C7BBA4"),l,u,r,vt("#E8E4DA"),vt("#6F7D8C"),vt("#A58E6F")],y=(I,z,$,Q,k,J,et,ft)=>t.box(I,z,$,Q,k,J,et,ft),U=(I,z,$,Q,k,J,et,ft=14)=>Xn(t,[I,z,$],He,Q,k,J,et,ft),x=(I,z,$,Q,k)=>{t.m=K.mul(K.trans(I,z,$),K.rotY(Q||0)),k(),t.m=null},S=(I,z,$,Q,k,J,et,ft,_t)=>{for(const Mt of[I,$-et])for(const Et of[z,Q-et])y(Mt,k,Et,Mt+et,J,Et+et,ft,_t)},L=(I,z,$,Q,k)=>{y(I,k,z,$,k+.008,Q,g,13),y(I+.14,k,z+.14,$-.14,k+.013,Q-.14,d,13)},D=(I,z,$,Q,k,J=1)=>{const et=mi(k);let ft=I;for(let _t=0;_t<Q;_t++){const Mt=.025+et()*.03,Et=.19+et()*.09;y(Math.min(ft,ft+Mt*J),z,$-.17,Math.max(ft,ft+Mt*J),z+Et,$,T[Math.floor(et()*T.length)],12),ft+=(Mt+.002)*J}},G=(I,z,$,Q,k)=>x(I,z,$,Q,()=>{S(-.2,-.19,.2,.19,0,.43,.03,e,8),y(-.22,.43,-.21,.22,.475,.21,k,13),y(-.22,.475,-.21,-.19,.84,-.18,e,8),y(.19,.475,-.21,.22,.84,-.18,e,8),y(-.19,.6,-.205,.19,.84,-.175,k,13)}),P=(I,z,$,Q,k,J)=>x(I,z,$,Q,()=>{S(-.36,-.36,.36,.36,0,.14,.035,n,8),y(-.4,.14,-.4,.4,.3,.4,k,J),y(-.33,.3,-.28,.33,.42,.38,k,J),y(-.4,.3,-.4,.4,.8,-.26,k,J),y(-.4,.3,-.26,-.31,.56,.4,k,J),y(.31,.3,-.26,.4,.56,.4,k,J)}),F=(I,z,$)=>{U(I,z,$,.14,.018,s,3),U(I,z+.018,$,.011,1.36,s,3,8),U(I,z+1.3,$,.17,.27,E,12,18)},q=(I,z,$,Q,k)=>{U(I,z,$,Q,k,m,14,16),U(I,z+k-.012,$,Q-.025,.014,vt("#4A4338"),12,16)},Y=.165,Z=3.665;L(-7.25,-1.25,-3.15,2.45,Y),S(-6.84,-.84,-4.16,.14,Y,Y+.09,.05,s,3),y(-6.9,Y+.09,-.9,-4.1,.42,.2,a,13),y(-6.9,.42,-.9,-4.1,.8,-.68,a,13),y(-6.9,.42,-.68,-6.72,.68,.2,a,13),y(-4.28,.42,-.68,-4.1,.68,.2,a,13);for(let I=0;I<3;I++){const z=-6.71+I*.81;y(z,.42,-.66,z+.79,.575,.21,c,13),y(z+.01,.575,-.68,z+.78,.9,-.5,c,13)}x(-6.42,.575,-.34,.32,()=>y(-.2,0,-.055,.2,.36,.055,l,13)),x(-4.58,.575,-.32,-.38,()=>y(-.19,0,-.05,.19,.34,.05,u,13)),y(-4.3,.68,-.55,-4.08,.695,.1,h,13),y(-4.105,.4,-.55,-4.09,.69,.1,h,13),y(-6.16,.41,.86,-4.84,.46,1.64,_,14),y(-5.98,Y,1,-5.76,.41,1.5,n,8),y(-5.24,Y,1,-5.02,.41,1.5,n,8),y(-5.72,.46,1.02,-5.28,.472,1.34,r,12),U(-5.6,.472,1.14,.055,.17,m,14),U(-5.4,.472,1.24,.035,.05,v,3,10),x(-5.02,.46,1.36,.22,()=>{y(-.14,0,-.1,.14,.03,.1,T[0],12),y(-.12,.03,-.09,.12,.055,.09,T[5],12)}),P(-3,Y,.9,-Dt/2,p,12),F(-3.72,Y,-.72),U(-7.3,Y,-.55,.15,.015,s,3),U(-7.3,Y+.015,-.55,.013,.43,s,3,8),U(-7.3,.61,-.55,.21,.028,_,14,18),U(-7.3,.638,-.55,.06,.2,m,14),q(-7.15,Y,3.5,.22,.4),Qt(i,"broad",-7.15,3.5,1.95,!1,{y:Y+.34,cast:!1,indoor:!0}),y(-.95,.885,.55,1.95,.93,1.65,e,8),y(-.62,Y,.74,-.54,.885,1.46,e,8),y(1.54,Y,.74,1.62,.885,1.46,e,8);for(let I=0;I<3;I++){const z=-.42+I*.92;G(z,Y,.3,0,h),G(z,Y,1.9,Dt,h)}y(-.7,2.085,1.06,1.7,2.12,1.14,s,3),y(-.68,2.075,1.07,1.68,2.086,1.13,R,7);for(const I of[-.4,1.4])y(I-.004,2.12,1.096,I+.004,3.05,1.104,s,3);U(.5,.93,1.1,.17,.05,_,14,18),U(1.2,.93,1.02,.05,.24,r,12),y(-.3,Y,-1.52,2.3,.26,-.88,r,12),y(-.36,.26,-1.57,2.36,1.01,-.83,vt("#E9E6DF"),12),y(-.44,1.01,-1.64,2.44,1.05,-.76,_,14),y(.18,1.05,-1.44,.76,1.053,-1,vt("#4F5254"),3),U(.47,1.05,-1.52,.012,.27,v,3,8),y(.461,1.31,-1.52,.479,1.326,-1.3,v,3),y(1.28,1.05,-1.46,1.96,1.054,-.96,o,3);for(const I of[.1,1,1.9])U(I,Y,-.56,.15,.016,s,3),U(I,Y+.016,-.56,.014,.5,s,3,8),U(I,.68,-.56,.17,.05,p,12,18),U(I,2.2,-1.2,.09,.17,s,3),U(I,2.19,-1.2,.075,.012,R,7),y(I-.003,2.37,-1.203,I+.003,3.05,-1.197,s,3);for(const I of[.3,1.2,2.1])y(I-.003,.22,-2.2,I+.003,3.03,-2.197,r,12);y(-.45,1,-2.2,.18,1.62,-2.194,o,3),y(-.42,1.65,-2.2,.15,1.664,-2.175,v,3);for(const I of[.74,1.65])y(I-.006,1,-2.2,I+.006,1.5,-2.178,v,3);L(3.9,-2.6,6.9,3.2,Y),y(7.2,Y,1.2,7.68,.56,3.6,e,8),y(7.22,.56,1.24,7.66,.63,3.56,h,13),x(7.46,.63,1.52,Dt/2+.2,()=>y(-.18,0,-.05,.18,.32,.05,l,13)),y(7.64,1.74,1.7,7.68,1.78,3.3,e,8);for(const I of[1.9,2.5,3.1])y(7.58,1.745,I-.012,7.64,1.775,I+.012,e,8);y(7.52,1,2.34,7.63,1.74,2.68,vt("#6F7D8C"),13),y(7.54,1.28,2.98,7.62,1.74,3.22,m,13),q(7.25,Y,-3.7,.2,.36),Qt(i,"broad",7.25,-3.7,1.55,!0,{y:Y+.3,cast:!1,indoor:!0}),L(-7.9,-1.45,-4,1.7,Z),y(-8,3.65,-1.9,-4.05,4.75,-1.7,e,8),y(-6.72,Z,-1.7,-4.78,3.9,.56,e,8),y(-6.65,3.9,-1.68,-4.85,4.1,.5,f,13),y(-6.69,3.98,-.95,-4.81,4.15,.53,M,13),y(-6.69,4.15,-.95,-4.81,4.18,-.68,f,13),y(-6.56,4.1,-1.64,-5.82,4.25,-1.2,f,13),y(-5.68,4.1,-1.64,-4.94,4.25,-1.2,f,13),y(-6.28,4.1,-1.19,-5.86,4.4,-1.09,l,13),y(-5.64,4.1,-1.19,-5.22,4.4,-1.09,h,13),y(-6.72,4.15,.02,-4.78,4.176,.44,u,13),y(-6.4,4.06,.78,-5.1,4.11,1.16,e,8),S(-6.34,.82,-5.16,1.12,Z,4.06,.04,s,3),y(-4.62,Z,-1.62,-4.12,4.12,-1.14,e,8),U(-4.36,4.12,-1.4,.05,.17,m,14),U(-4.36,4.29,-1.4,.115,.16,E,12,16),x(-4.5,4.12,-1.22,.15,()=>y(-.1,0,-.07,.1,.028,.07,T[2],12)),P(-8.55,Z,3.1,Dt/2+.35,h,13),U(-8.5,Z,2.2,.16,.02,s,3),U(-8.5,Z+.02,2.2,.012,.46,s,3,8),U(-8.5,4.145,2.2,.19,.026,e,8,18);for(const I of[-8.67,-8.13])y(I-.003,3.72,-2.5,I+.003,5.97,-2.497,r,12);U(-5.75,5.62,-.2,.3,.3,E,12,20),y(-5.753,5.92,-.203,-5.747,6.3,-.197,s,3),q(-4.15,Z,4.6,.17,.32),Qt(i,"broad",-4.15,4.6,1.3,!1,{y:Z+.27,cast:!1,indoor:!0}),L(-2.3,.2,.7,2.3,Z),y(-2.9,4.36,-3.22,-.9,4.4,-2.5,e,8),y(-2.84,Z,-3.2,-2.8,4.36,-2.54,s,3),y(-1,Z,-3.2,-.96,4.36,-2.54,s,3),y(-2.05,4.4,-3,-1.71,4.412,-2.77,vt("#B9BBBD"),3),y(-2.05,4.412,-3.01,-1.71,4.63,-3,o,3),U(-1.2,4.4,-2.95,.06,.012,s,3),U(-1.2,4.412,-2.95,.008,.3,s,3,8),U(-1.2,4.7,-2.95,.075,.09,s,3),G(-1.9,Z,-2.2,Dt,l);for(let I=0;I<5;I++){const z=Z+.06+I*.38;y(-3.45,z,-2.3,-3.13,z+.025,-.3,e,8)}y(-3.45,Z,-2.33,-3.13,5.61,-2.3,e,8),y(-3.45,Z,-.3,-3.13,5.61,-.27,e,8),t.m=K.mul(K.trans(-3.13,0,0),K.rotY(Dt/2));for(let I=0;I<4;I++){const z=Z+.085+I*.38;D(.36+I%2*.5,z,0,9+I*3%5,11+I),I%2===0&&y(1.72,z,-.2,1.98,z+.16,-.04,m,14)}t.m=null,P(-1.15,Z,1.3,-Dt*.62,l,13),F(-.35,Z,.55)}function Pr(i){const t=new Ct,e=new Ct,n=vt("#F1F0EB"),s=vt("#ECEAE3"),r=vt("#C2C0B9"),o=vt("#D5CEC1"),a=vt("#B3B1AA"),c=vt("#2A2B29"),l=[1,1,1],u=[.93,.91,.87],p=vt("#3A3936"),h=[.62,.7,.68],d=.1,g=x=>$a(i,t,e,Object.assign({frame:c,glass:h,ga:d},x)),_={};Cr(t),t.box(-8,0,-4.5,8,.15,4.5,r,2),t.box(-7.68,.15,-4.18,7.68,.165,4.18,u,1),t.box(-11.4,0,4.5,3.4,.13,8.4,o,2),t.box(-11.4,0,.8,-8,.13,4.5,o,2),t.box(3.4,0,4.5,8,.13,6.3,o,2);for(let x=0;x<7;x++)t.box(4.5,0,7+x*1.25,6.1,.06,7.85+x*1.25,o,2);const m=.32,f=2.9;Ue(t,{x:-8,y:.15,z:4.5,yaw:0,len:11.4,h:f,t:m,col:n,mat:0,open:[{u0:0,u1:3.4,v0:0,v1:2.7},{u0:4.8,u1:10.2,v0:0,v1:2.7}]}),Ue(t,{x:3.4,y:.15,z:4.5,yaw:0,len:4.6,h:f,t:m,col:l,mat:1,open:[{u0:1.2,u1:2.6,v0:0,v1:2.7}]}),Ue(t,{x:8,y:.15,z:4.18,yaw:Dt/2,len:8.68,h:f,t:m,col:n,mat:0,open:[{u0:2.88,u1:6.88,v0:1.55,v1:2.45}]}),Ue(t,{x:8,y:.15,z:-4.5,yaw:Dt,len:16,h:f,t:m,col:n,mat:0,open:[{u0:5,u1:6.1,v0:0,v1:2.4},{u0:9,u1:14.4,v0:0,v1:2.7}]}),Ue(t,{x:-8,y:.15,z:-4.5,yaw:-Dt/2,len:9,h:f,t:m,col:n,mat:0,open:[{u0:1.5,u1:3.5,v0:1,v1:2.4},{u0:6,u1:9,v0:0,v1:2.7}]}),t.box(-8,3.05,-4.5,8,3.35,4.5,n,0);const M=3.65,v=2.65;t.box(-9.6,3.35,-3.6,2.4,M,5.6,n,0),t.box(-9.28,M,-3.28,2.08,M+.015,5.28,u,1),Ue(t,{x:-9.6,y:M,z:5.6,yaw:0,len:12,h:v,t:m,col:n,mat:0,open:[{u0:1.6,u1:7.6,v0:.95,v1:2.35}]}),Ue(t,{x:2.4,y:M,z:5.6,yaw:Dt/2,len:9.2,h:v,t:m,col:n,mat:0,open:[{u0:1.6,u1:5.2,v0:0,v1:2.4}]}),Ue(t,{x:2.4,y:M,z:-3.6,yaw:Dt,len:12,h:v,t:m,col:n,mat:0,open:[{u0:3,u1:9,v0:.95,v1:2.35}]}),Ue(t,{x:-9.6,y:M,z:-3.6,yaw:-Dt/2,len:9.2,h:v,t:m,col:n,mat:0,open:[{u0:5.4,u1:8,v0:.4,v1:2.35}]}),t.box(-9.6,6.3,-3.6,2.4,6.6,5.6,n,0),t.box(2.4,3.35,-4.5,8,3.6,4.5,n,0),t.box(2.45,3.6,-4.45,7.95,3.62,4.45,o,2),e.quad([[2.4,3.6,4.46],[7.96,3.6,4.46],[7.96,4.65,4.46],[2.4,4.65,4.46]],[0,0,1],h,.17),e.quad([[7.96,3.6,4.46],[7.96,3.6,-4.46],[7.96,4.65,-4.46],[7.96,4.65,4.46]],[1,0,0],h,.17),e.quad([[7.96,3.6,-4.46],[2.4,3.6,-4.46],[2.4,4.65,-4.46],[7.96,4.65,-4.46]],[0,0,-1],h,.17),t.box(2.4,4.65,4.44,7.98,4.68,4.48,c,3),t.box(7.94,4.65,-4.48,7.98,4.68,4.48,c,3),t.box(2.4,4.65,-4.48,7.98,4.68,-4.44,c,3),t.box(4,2.88,4.5,6.6,2.95,6,c,3);const E={cg:[g({type:"slide",x:-8,y:.15,z:4.5,yaw:0,w:3.4,h:2.7,jl:!1,hand:-1}),g({type:"slide",x:-8,y:.15,z:1.5,yaw:-Dt/2,w:3,h:2.7,jr:!1,hand:1})],sd:[g({type:"slide",x:-3.2,y:.15,z:4.5,yaw:0,w:5.4,h:2.7,hand:1})],pd:[g({type:"pivot",x:4.6,y:.15,z:4.5,yaw:0,w:1.4,h:2.7,fit:(x,S)=>gg(i,x,S,_)})],tw:[g({type:"tilt",x:-8,y:M+.95,z:5.6,yaw:0,w:6,h:1.4,n:4,modes:["tilt","turn","turnR","tilt"]})],fd:[g({type:"fold",x:2.4,y:M,z:4,yaw:Dt/2,w:3.6,h:2.4,n:4})]};g({type:"fixed",x:8,y:1.7,z:1.3,yaw:Dt/2,w:4,h:.9}),g({type:"fixed",x:3,y:.15,z:-4.5,yaw:Dt,w:1.1,h:2.4}),g({type:"fixed",x:-1,y:.15,z:-4.5,yaw:Dt,w:5.4,h:2.7}),g({type:"fixed",x:-8,y:1.15,z:-3,yaw:-Dt/2,w:2,h:1.4}),g({type:"fixed",x:-.6,y:M+.95,z:-3.6,yaw:Dt,w:6,h:1.4}),g({type:"fixed",x:-9.6,y:M+.4,z:1.8,yaw:-Dt/2,w:2.6,h:1.95}),t.box(3.25,.15,-4.18,3.4,3.05,1.6,s,0),t.box(-.6,.15,-4.18,2.9,3.05,-2.2,l,1),t.bv=.012,t.box(4.55,.165,-4.18,6.75,.9,-3.76,l,8),t.box(4.6,.9,-4.16,6.7,.93,-3.78,p,0),t.box(4.65,1.25,-4.18,6.65,2.6,-4.13,p,0),t.box(4.72,1.32,-4.13,6.58,2.53,-4.12,vt("#D9CFC0"),0),t.box(4.72,1.32,-4.122,5.6,2.53,-4.115,vt("#B9A58B"),0),t.box(5.6,1.85,-4.122,6.58,2.53,-4.115,vt("#8E8576"),0),t.box(5.05,.93,-4.05,5.2,1.22,-3.9,vt("#C9C3B8"),0),t.box(6.2,.93,-4.02,6.45,1,-3.86,p,0),t.bv=0,t.box(-3.6,M,-3.28,-3.45,6.3,3,s,0),t.box(-9.2,M,-3.2,-7.6,6,-2.5,l,8);for(let x=-1.72;x<2.2;x+=.2)t.box(x,3.72,5.6,x+.045,6.24,5.69,l,8);t.bv=.012,mg(i,t),t.bv=0,t.box(-11.2,0,10.2,-1.4,.16,10.45,a,2),t.box(-11.2,0,13.35,-1.4,.16,13.6,a,2),t.box(-11.2,0,10.45,-10.95,.16,13.35,a,2),t.box(-1.65,0,10.45,-1.4,.16,13.35,a,2),t.bv=.012,pg(i,t),t.bv=0,i.addStatic(t),i.addGlass(e);const R=new Ct;R.quad([[-10.95,.1,13.35],[-1.65,.1,13.35],[-1.65,.1,10.45],[-10.95,.1,10.45]],[0,1,0],[1,1,1],0),i.setWater(R,.1);const T=mi(7);Qt(i,"birch",12.6,2.6,9.2),Qt(i,"birch",15.4,6.2,7.6,!0),Qt(i,"birch",13.2,-3.4,10.2),Qt(i,"birch",-14.2,1.2,9.6,!0),Qt(i,"birch",-17,-4,8.4),Qt(i,"birch",-12.6,-8.2,10.4),Qt(i,"birch",5.6,-10.4,11,!0),Qt(i,"birch",-4,-12.6,10),Qt(i,"birch",-15.6,11.8,7.2),Qt(i,"broad",1,-16,12.5),Qt(i,"broad",-21,5,10.5,!0),Qt(i,"broad",20,-9,11.5),Qt(i,"broad",22,10,9.5,!0),Rr(i,T,70);for(let x=-10.8;x<3;x+=1.1+T()*.5)Qt(i,"clump",x,8.9+T()*.5,1.25+T()*.5,T()>.5);for(let x=1.2;x<8.4;x+=1.2+T()*.5)Qt(i,"clump",-11.9-T()*.4,x,1.2+T()*.5,T()>.5);for(let x=7.2;x<15;x+=1.7)for(const S of[3.7,6.9])Qt(i,"clump",S+T()*.3,x+T()*.6,1.1+T()*.45,T()>.5);for(let x=0;x<26;x++){const S=T()*6.283,L=13+T()*11,D=L*Math.sin(S),G=L*Math.cos(S);G>4&&Math.abs(D)<9||Qt(i,"clump",D,G,1+T()*.7,T()>.5)}const y=mi(19),U=(x,S)=>Qt(i,y()<.72?"bush":"clump",x,S,.72+y()*.45,y()>.5);for(let x=-4.1;x<5.9;x+=.8+y()*.35)U(9.05+y()*.5,x);for(let x=-7.8;x<8.4;x+=.85+y()*.4)U(x,-5.25-y()*.45);for(let x=-4.2;x<-.9;x+=.85+y()*.3)U(-8.95-y()*.35,x);return{open:E,lock:_,view:{az:28,r:33,h:3.6,tgt:[-1.6,2.7,2.2],fov:30*ge,sy:-.16,k:.75}}}function gg(i,t,e,n){const s=e.lw-e.po-.07,r=1.08,o=t.m,a=o||K.ident();return t.m=K.mul(a,K.trans(s,r,.036)),_g(t),t.m=K.mul(a,K.mul(K.trans(s,r,-.036),K.rotY(Dt))),xg(t),t.m=o,(c,l)=>{const u=new Ct;u.m=K.mul(a,K.trans(s,r,.036)),vg(u),n.key={value:0},c(i.addDyn(u,null,{uEmit:n.key,uEmitCol:{value:[.72,.88,1]}})),n.anchor=()=>{const p=l.uM.value,h=K.tp(p,[s,r-.17,.07]),d=K.tp(p,[s,r-.17,.036]);return{p:[h[0],h[1],h[2]],n:ms([h[0]-d[0],h[1]-d[1],h[2]-d[2]])}}}}const je=[1,0,0],He=[0,1,0],ls=[0,0,1],ne={W:vt("#F3F2EE"),W2:vt("#E4E3DE"),K:vt("#18191A"),G:vt("#3B3C3E"),S:vt("#A9ABAD"),LED:[.62,.64,.66]};function Xe(i,t,e,n,s,r,o,a=16){const c=[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],l=u=>{const p=Math.cos(u)*s,h=Math.sin(u)*s;return[t[0]+p*e[0]+h*n[0],t[1]+p*e[1]+h*n[1],t[2]+p*e[2]+h*n[2]]};for(let u=0;u<a;u++){const p=l(u/a*6.2832),h=l((u+1)/a*6.2832);for(const d of[t,p,h])i.v(d[0],d[1],d[2],c[0],c[1],c[2],r,o)}}function Xn(i,t,e,n,s,r,o,a=16){const c=ms(Math.abs(e[1])<.9?[e[2],0,-e[0]]:[0,-e[2],e[1]]),l=[e[1]*c[2]-e[2]*c[1],e[2]*c[0]-e[0]*c[2],e[0]*c[1]-e[1]*c[0]],u=h=>[Math.cos(h)*c[0]+Math.sin(h)*l[0],Math.cos(h)*c[1]+Math.sin(h)*l[1],Math.cos(h)*c[2]+Math.sin(h)*l[2]],p=(h,d)=>[t[0]+h[0]*n+e[0]*d,t[1]+h[1]*n+e[1]*d,t[2]+h[2]*n+e[2]*d];for(let h=0;h<a;h++){const d=u(h/a*6.2832),g=u((h+1)/a*6.2832),_=u((h+.5)/a*6.2832);i.quad([p(d,0),p(g,0),p(g,s),p(d,s)],_,r,o)}Xe(i,[t[0]+e[0]*s,t[1]+e[1]*s,t[2]+e[2]*s],c,l,n,r,o,a),Xe(i,t,l,c,n,r,o,a)}function _g(i){i.box(-.033,-.084,0,.033,.084,.024,ne.G,3),i.box(-.028,-.004,.024,.028,.074,.026,ne.K,3),Xe(i,[0,-.046,.0242],je,He,.0125,ne.S,3),Xe(i,[0,-.046,.0246],je,He,.0095,ne.K,3)}function vg(i){for(let t=0;t<3;t++)for(let e=0;e<4;e++){const n=(t-1)*.015,s=.006+e*.0185;i.box(n-.0035,s-.0035,.026,n+.0035,s+.0035,.0265,ne.LED,9)}}function xg(i){i.box(-.036,-.1,0,.036,.1,.042,ne.S,3),i.box(-.009,-.03,.042,.009,.03,.062,ne.G,3)}function Mg(i){i.box(-.023,-.068,0,.023,.068,.022,ne.G,3),i.box(-.0205,-.0655,.022,.0205,.0655,.0235,ne.K,3),Xe(i,[0,.038,.0237],je,He,.011,ne.G,3),Xe(i,[0,.038,.0241],je,He,.0065,ne.K,3),Xe(i,[0,-.034,.0245],je,He,.0105,ne.K,3)}function yg(i){Xe(i,[0,-.034,.0239],je,He,.0145,ne.LED,9,20)}function Sg(i){i.box(-.037,-.036,-.14,.037,.036,.02,ne.W,0),i.box(-.041,.036,-.15,.041,.044,.045,ne.W,0),i.box(-.032,-.031,.02,.032,.031,.024,ne.K,3),Xe(i,[0,.004,.0242],je,He,.0145,ne.G,3),Xe(i,[0,.004,.0248],je,He,.0075,ne.K,3)}function bg(i){Xe(i,[0,.004,.0245],je,He,.0115,ne.LED,9),i.box(.019,-.024,.024,.025,-.018,.0245,ne.LED,9)}function nc(i,t,e){i.box(-.043,-.043,0,.043,.043,.011,ne.W,0);for(let n=1;n<t;n++){const s=-.043+.086*n/t;i.box(s-6e-4,-.039,.011,s+6e-4,.039,.0115,ne.W2,0)}for(let n=0;n<t;n++){const s=-.043+.086*(n+.5)/t;e.box(s-.004,-.035,.011,s+.004,-.033,.0115,ne.LED,9)}}function Eg(i){i.box(-.015,-.015,0,.015,.015,.008,ne.W,0),Xn(i,[0,0,.008],ls,.006,.016,ne.W2,0);const t=i.m;i.m=K.mul(t||K.ident(),K.mul(K.trans(0,0,.024),K.rotX(.42))),i.box(-.0375,-.0375,0,.0375,.0375,.03,ne.W,0),i.box(-.033,-.033,.03,.033,.033,.032,ne.W2,0),i.m=t}function Tg(i){i.box(-.018,-.018,0,.018,.018,.0093,ne.W,0)}const gs={lights:{anchor:[-.5,1.7,4.5],n:[0,0,1],pref:6},shades:{anchor:[-5,5.35,5.6],n:[0,0,1],pref:350},door:{anchor:[5.3,1.7,4.5],n:[0,0,1],pref:16},cams:{anchor:[-9.7,6.06,5.7],n:[-.7,0,.7],pref:326},garden:{anchor:[5.3,.9,11],n:[0,.45,.89],pref:20}};function ya(i,t,e){for(let s=0;s<12;s++){const r=s/12*6.283,o=(s+1)/12*6.283;i.v(0,0,.08,0,1,0,[1,1,1],0),i.v(Math.cos(r)*e,Math.sin(r)*e,t,0,1,0,[0,0,0],0),i.v(Math.cos(o)*e,Math.sin(o)*e,t,0,1,0,[0,0,0],0)}}const Hn={living:[[-7.7,0,-4.2],[3.25,3.06,4.2]],hall:[[3.25,0,-4.2],[7.7,3.06,4.2]],bed:[[-9.3,3.6,-3.3],[-3.45,6.3,5.3]],landing:[[-3.45,3.6,-3.3],[2.1,6.3,5.3]]};function Wn(i,t,e,n,s){return r=>i.setLamp(t,e,[n[0]*r,n[1]*r,n[2]*r],s[0],s[1])}function wg(i,t){Da=.012;try{return Ag(i,t)}finally{Da=0}}function Ag(i,t){const e=vt("#2A2B29"),n=[.2,.2,.19],s=vt("#E8E5DD"),r={};Object.defineProperty(r,"live",{value:{},enumerable:!1});const o={living:1,dining:1,hall:1,porch:1,deck:1,bed:1},a=(u,p,h,d,g,_)=>{const m=new Ct;return Xn(m,[u,p,h],He,d+.004,g+.004,[1,1,1],0,18),i.addGlow(m,{gain:_})};{const u=new Ct;u.quad([[-7.7,.2,4.1],[2.1,.2,4.1],[2.1,2.98,4.1],[-7.7,2.98,4.1]],[0,0,1],[1,1,1],0);const p=i.addGlow(u,{c:[-2.8,2.3,4.1],s:[1/5.6,1/2.6,0],gain:.55,side:[0,0,1]}),h=new Ct;h.quad([[-7.62,.2,1.4],[-7.62,.2,4.1],[-7.62,2.98,4.1],[-7.62,2.98,1.4]],[1,0,0],[1,1,1],0);const d=i.addGlow(h,{c:[-7.62,2.3,2.8],s:[0,1/2.6,1/2.2],gain:.45}),g=new Ct,_=new Ct,m=[];for(const I of[-6.5,-5.5,-4.5])for(const z of[.45,2.65]){Xe(g,[I,3.0485,z],je,ls,.043,ne.W,0),Xe(_,[I,3.0475,z],je,ls,.029,n,9);const $=new Ct;$.quad([[I-.5,3.046,z-.5],[I+.5,3.046,z-.5],[I+.5,3.046,z+.5],[I-.5,3.046,z+.5]],[0,-1,0],[1,1,1],0),m.push(i.addGlow($,{c:[I,3.046,z],s:[1/.5,0,1/.5],gain:.5}));const Q=new Ct;Q.m=K.mul(K.trans(I,3.04,z),K.rotX(Dt/2)),ya(Q,2.9,.75),m.push(i.addGlow(Q,{gain:.014,rim:1}))}i.addStatic(g);const f={value:0};i.addDyn(_,null,{uEmit:f});const M=new Ct,v=new Ct;M.m=v.m=K.mul(K.trans(-7.68,1.2,1.3),K.rotY(Dt/2)),nc(M,2,v),M.m=K.mul(K.trans(-7.68,2.62,-3.86),K.rotY(Dt/2)),Eg(M),M.m=v.m=null,i.addStatic(M);const E={value:0};i.addDyn(v,null,{uEmit:E,uEmitCol:{value:[1,.97,.9]}});const R=new Ct;R.m=K.mul(K.trans(-7.6,2.58,-3.86),K.mul(K.rotY(Dt/2-.42),K.rotX(.46))),ya(R,5.4,2.9),R.m=null;const T=i.addGlow(R,{gain:.05,rim:1,col:[.62,.82,1],live:1}),y=[-7.62,-3.86,.42,1.05],U=6.2,x=new Ct;x.quad([[-7.66,.19,-4.16],[-1.3,.19,-4.16],[-1.3,.19,2.5],[-7.66,.19,2.5]],[0,1,0],[1,1,1],0);const S=i.addGrid(x,{col:[.55,.8,1],gain:.9,fan:y,range:U,cell:.5,zone:[-7.05,-1.05,-3.95,.45],live:1}),L=new Ct;Xn(L,[0,0,0],He,.19,1,[1,1,1],0,20);const D=i.addGlow(L,{gain:.26,rim:1,col:[1,.76,.4],live:1}),G=[[-1.6,0,-.5],[-2.6,0,-.12],[-3.6,0,.32],[-4.5,0,.5],[-5.25,0,-.25]];r.presence={set(I){const z=We(I,0,1),$=1-We(I-1,0,1),Q=kt(.36,.92,z),k=kt(.84,1,Q),J=Ia(G,Q),et=J[0]-y[0],ft=J[2]-y[1],_t=Math.hypot(et,ft),Mt=Math.atan2(ft,et)-y[2],Et=kt(.3,.4,z)*(1-kt(U-.35,U,_t))*(1-kt(y[3]-.05,y[3],Math.abs(Mt)));T.uEmit.value=z*$,S.uEmit.value=kt(0,.06,z)*$,S.uGrid.value=[U,.5,kt(0,.42,z),kt(.78,.96,Q)],S.uTgt.value=[J[0],J[2],Et,0],D.uM.value=K.mul(K.trans(J[0],.175,J[2]),K.scale(1,1.72-.55*k,1)),D.uEmitCol.value=[.7+.3*Et,.74+.02*Et,.78-.38*Et],D.uEmit.value=(.3+.7*Et)*kt(.32,.38,z)*$}};const P=Wn(i,0,[-5.4,2.5,.9,7.5],[1.5,1.05,.63],Hn.living),F=Wn(i,1,[.5,1.95,1.1,5.5],[1.15,.83,.52],Hn.living),q=Wn(i,4,[-3.72,1.55,-.72,4.2],[.78,.53,.31],Hn.living),Y=Wn(i,5,[1,1.85,-1.2,4.4],[.95,.7,.44],Hn.living),Z=a(-3.72,1.465,-.72,.17,.27,.55);r.lights={v:0,set(I){this.v=I;const z=I*o.living,$=I*o.dining;p.uEmit.value=z*.62+$*.38,d.uEmit.value=f.value=z,m.forEach(Q=>Q.uEmit.value=z),E.value=.25+.5*z,P(z),F($),q(z),Y($),Z.uEmit.value=z}}}const c={value:0};r.live.back=c;{const u=new Ct;u.box(-7.86,3.665,-1.62,-7.36,4.12,-1.14,[1,1,1],8),u.box(-7.64,4.12,-1.42,-7.58,4.28,-1.36,e,3),i.addStatic(u);const p=new Ct;p.box(-7.76,4.28,-1.54,-7.46,4.5,-1.24,n,9);const h={value:0};i.addDyn(p,null,{uEmit:h});const d=new Ct,g=new Ct;d.m=g.m=K.trans(-6.92,4.25,-1.7),nc(d,4,g),d.m=g.m=null,i.addStatic(d),i.addDyn(g,null,{uEmit:{value:.4},uEmitCol:{value:[1,.97,.9]}});const _=new Ct;_.quad([[-7.9,4.62,5.1],[-2.1,4.62,5.1],[-2.1,5.95,5.1],[-7.9,5.95,5.1]],[0,0,1],[1,1,1],0);const m=i.addGlow(_,{c:[-5,5.25,5.1],s:[1/3.4,1/1.1,0],gain:.5,side:[0,0,1]}),f=Wn(i,3,[-7.3,4.65,-1.1,7],[1.4,.92,.53],Hn.bed),M=Wn(i,7,[-5.75,5.6,-.2,5],[.85,.62,.4],Hn.bed),v=Wn(i,6,[-.35,4.95,.55,5.2],[1,.7,.42],Hn.landing),E=[a(-5.75,5.62,-.2,.3,.3,.4),a(-4.36,4.29,-1.4,.115,.16,.5),a(-.35,4.965,.55,.17,.27,.55)];r.bed={v:0,set(R){this.v=R;const T=R*o.bed;h.value=m.uEmit.value=T,c.value=T*.5,f(T),M(T),v(T),E.forEach(y=>y.uEmit.value=T)}}}{const h=3.0500000000000003,d=5.14,g=3.7,_=5.9,m=5.93,f=.045,M=22,v=new Ct;Xn(v,[-8.05-.12,m,d],je,.011,-1.95- -8.05+.24,e,3);for(const S of[-8.05-.07,(-8.05+-1.95)/2,-1.95+.07])v.box(S-.008,m-.006,d,S+.008,m+.006,5.28,e,3);i.addStatic(v);const E=()=>{const S=new Ct;for(let L=0;L<M;L++){const D=L/M,G=(L+1)/M,P=L%2?1:-1,F=d+P*f/2,q=d-P*f/2;S.quad([[D,g,F],[G,g,q],[G,_,q],[D,_,F]],ms([P*.35,0,1]),s,0)}return i.addDyn(S,null,{uBack:c,uTwo:{value:1}})},R=()=>{const S=new Ct;return Xn(S,[0,m-.011-.023,d],je,.023,.15,ne.W,0),Xe(S,[.1502,m-.034,d],He,ls,.012,ne.W2,0),S.box(.06,m-.013,d-.008,.09,m,d+.008,ne.W2,0),i.addDyn(S,null)},T=E(),y=E(),U=R(),x=R();r.shades={geo:1,set(S){const L=.5+(h-.5)*S;T.model=K.mul(K.trans(-8.05,0,0),K.scale(L,1,1)),y.model=K.mul(K.trans(-1.95-L,0,0),K.scale(L,1,1)),U.model=K.trans(-8.05+L-.16,0,0),x.model=K.trans(-1.95-L+.01,0,0),qn.e1.p[0]=-8.05+L-.085}}}{const u=new Ct;u.box(4.9,2.84,5.1,5.7,2.88,5.3,n,9);const p={value:0};i.addDyn(u,null,{uEmit:p});const h=new Ct;h.quad([[3.4,.15,4.55],[7.2,.15,4.55],[7.2,.15,7.6],[3.4,.15,7.6]],[0,1,0],[1,1,1],0);const d=i.addGlow(h,{c:[5.3,.15,5.4],s:[1/2,0,1/2],gain:.36}),g=Wn(i,2,[5.6,2.7,1,6.5],[1.2,.89,.58],Hn.hall),_=new Ct,m=new Ct;_.m=m.m=K.trans(6.34,1.36,4.5),Mg(_),yg(m),_.m=m.m=null,i.addStatic(_);const f={value:0};i.addDyn(m,null,{uEmit:f,uEmitCol:{value:[.72,.88,1]}}),r.live.porch=p;const M=t.lock||{},v={lit:0,keys:0,arr:0};r.door={t:0,held:null,geo:1,apply(){const E=this.t,R=v.arr,T=Math.max(E,v.lit),y=Math.max(T,kt(0,.28,R));t.open.pd.forEach(U=>U.set(this.held!=null?this.held:Math.max(E,kt(.24,.8,R)))),p.value=d.uEmit.value=y*o.porch,g(Math.max(T,kt(.5,.92,R))*o.hall),f.value=.35+.65*y,M.key&&(M.key.value=Math.max(E,v.keys,kt(.1,.24,R)))},set(E){this.t=E,this.apply()},hold(E){this.held=E,this.apply()}},r.porch={set(E){v.lit=E,r.door.apply()}},r.keys={set(E){v.keys=E,r.door.apply()}},r.arrive={geo:1,set(E){v.arr=E,r.door.apply()}}}r.slide={geo:1,set(u){t.open.sd.forEach(p=>p.set(u))}};{const u=new Ct,p=vt("#F4F3EF"),h=vt("#E6E5E0");u.box(-7.68,2.42,-.62,-7.47,2.74,.82,p,0),u.box(-7.475,2.435,-.55,-7.462,2.47,.75,e,3),u.box(-8.62,.03,-.42,-8.02,.72,.42,h,0),u.box(-8.632,.12,-.3,-8.62,.66,.24,e,3),u.m=K.mul(K.trans(-7.68,1.6,1.3),K.rotY(Dt/2)),Tg(u),u.m=null;for(const D of[-.36,.36])u.box(-8.6,0,D-.03,-8.04,.03,D+.03,e,3);i.addStatic(u);const d=new Ct;d.box(-7.466,2.62,.52,-7.459,2.66,.68,n,9);const g={value:0};i.addDyn(d,null,{uEmit:g,uEmitCol:{value:[.55,.85,1]}});const _=new Ct,m=(D,G)=>_.v(D[0],D[1],D[2],1,0,0,[G,G,G],0),f=[-7.44,2.45,-.5],M=[-7.44,2.45,.7],v=[-4.9,1.05,1.6],E=[-4.9,1.05,-1.4];m(f,1),m(M,1),m(v,0),m(f,1),m(v,0),m(E,0);const R=i.addGlow(_,{col:[.5,.76,1],gain:.32,flow:.6,live:1}),T=new Ct;for(let D=0;D<3;D++)T.m=K.rotX(D*2.0944),T.box(-.006,-.025,.02,.006,.025,.21,n,3);T.m=null;const y=i.addDyn(T,null),U=[-8.645,.39,-.03];let x=0,S=0;const L=()=>{y.uM.value=K.mul(K.trans(U[0],U[1],U[2]),K.rotX(x))};L(),r.climate={set(D){S=D,g.value=R.uEmit.value=D},spin(D){return S<.01?!1:(x+=D*13*S,L(),!0)}}}let l=0;{const u=[],p=[],h=(d,g,_,m,f,M)=>{const v=K.mul(K.trans(d[0],d[1],d[2]),K.mul(K.rotY(g),K.rotX(_))),E=new Ct;if(E.m=v,Sg(E),E.m=null,M){const U=K.tp(v,[0,.044,-.07]);E.box(U[0]-.011,U[1]-.01,U[2]-.011,U[0]+.011,M,U[2]+.011,ne.W,0),Xe(E,[U[0],M-.002,U[2]],je,ls,.038,ne.W,0)}i.addStatic(E);const R=new Ct;R.m=v,bg(R);const T={value:0};i.addDyn(R,null,{uEmit:T,uEmitCol:{value:[.72,.88,1]}}),u.push(T);const y=new Ct;y.m=v,ya(y,m,f),p.push(i.addGlow(y,{gain:.045,rim:1,live:1}))};h([-9.7,6.06,5.7],-Dt/4,22*ge,7,2.8),h([6.5,2.79,5.92],17*ge,26*ge,6,2.4,2.88),r.cams={v:0,set(d){this.v=d,u.forEach(g=>g.value=d),p.forEach((g,_)=>g.uEmit.value=d*(_===1?1+2.4*l:1))}}}{const u=new Ct,p=new Ct,h=[],d=[];for(const m of[7.9,10.4,12.9,15.4])for(const f of[4.15,6.45]){u.box(f-.055,.06,m-.055,f+.055,.62,m+.055,e,3);const M=new Ct;M.box(f-.065,.62,m-.065,f+.065,.72,m+.065,n,9);const v={value:0};i.addDyn(M,null,{uEmit:v});const E=new Ct;E.quad([[f-1.6,.07,m-1.6],[f+1.6,.07,m-1.6],[f+1.6,.07,m+1.6],[f-1.6,.07,m+1.6]],[0,1,0],[1,1,1],0),d.push({d:(m-7.9)/7.5,u:v,x:f,z:m,pool:i.addGlow(E,{c:[f,.07,m],s:[1/1.6,0,1/1.6],gain:.3})})}const g=[];for(let m=-8.9;m<2.2;m+=1.85)g.push([m,5.05]);for(let m=3.2;m>1;m-=1.9)g.push([-8.8,m]);for(const[m,f]of g){p.box(m-.07,3.335,f-.07,m+.07,3.348,f+.07,n,9);const M=new Ct;M.quad([[m-1.4,.145,f-1.4],[m+1.4,.145,f-1.4],[m+1.4,.145,f+1.4],[m-1.4,.145,f+1.4]],[0,1,0],[1,1,1],0),h.push(i.addGlow(M,{c:[m,.145,f],s:[1/1.4,0,1/1.4],gain:.22}))}i.addStatic(u);const _={value:0};i.addDyn(p,null,{uEmit:_}),Object.assign(r.live,{posts:d.map(m=>({u:m.u,at:[m.x,m.z]})),soffit:{u:_,at:g}}),r.garden={v:0,set(m){this.v=m;const f=m*o.deck;_.value=f,h.forEach(M=>M.uEmit.value=f),d.forEach(M=>{const v=We((m-M.d*.55)/.45,0,1);M.u.value=M.pool.uEmit.value=v*v*(3-2*v)})}}}r.night={set(u){o.dining=1-kt(0,.2,u),o.living=1-kt(.12,.38,u),o.hall=1-kt(.3,.52,u),o.porch=1-kt(.42,.62,u),o.deck=1-kt(.52,.76,u),o.bed=1-kt(.72,1,u),r.lights.set(r.lights.v),r.door.apply(),r.garden.set(r.garden.v),r.bed.set(r.bed.v)}};{const u=new Ct;Xn(u,[0,0,0],He,.2,.83,[1,1,1],0,20),Xn(u,[0,.86,0],He,.105,.14,[1,1,1],0,16);const p=i.addGlow(u,{gain:.26,rim:1,col:[1,.76,.4],live:1});r.visitor={seen:0,set(h){const d=16.2-7.1*kt(.03,.88,h),g=kt(0,.05,h),_=(1-kt(10.5,11.6,d))*g;p.uM.value=K.mul(K.trans(5.3,.06,d),K.scale(1,1.74,1)),p.uEmitCol.value=[.7+.3*_,.74+.02*_,.78-.38*_],p.uEmit.value=g*(.32+.68*_),this.seen=_,qn.visitor.p[2]=d,l=_,r.cams.set(r.cams.v)}}}for(const u in r)Object.assign(r[u],gs[u]);return r}function Rg(i){const t=new Ct,e=new Ct,n=vt("#F1F0EB"),s=vt("#C2C0B9"),r=vt("#D2D0C9"),o=vt("#2A2B29"),a=[1,1,1],c=vt("#3A3936"),l=vt("#B4AEA2"),u=_=>$a(i,t,e,Object.assign({frame:o,glass:[.62,.7,.68],ga:.1},_));Cr(t),t.box(-11,0,-4.5,11,.45,6.8,s,2),t.box(-10.8,.45,3.6,10.8,.46,6.6,a,1);for(let _=0;_<3;_++)t.box(-1.6,0,6.8+_*.4,1.6,.45-(_+1)*.15,7.2+_*.4,r,2);const p=.46,h=3,d=.3;Ue(t,{x:-10,y:p,z:3.6,yaw:0,len:20,h,t:d,col:n,mat:0,open:[{u0:2,u1:6.4,v0:0,v1:2.6},{u0:8,u1:12,v0:0,v1:2.6},{u0:13.6,u1:18,v0:0,v1:2.6}]}),Ue(t,{x:10,y:p,z:3.3,yaw:Dt/2,len:7.5,h,t:d,col:n,mat:0,open:[{u0:2,u1:5,v0:.9,v1:2.4}]}),Ue(t,{x:10,y:p,z:-4.2,yaw:Dt,len:20,h,t:d,col:n,mat:0}),Ue(t,{x:-10,y:p,z:-4.2,yaw:-Dt/2,len:7.8,h,t:d,col:n,mat:0,open:[{u0:2.5,u1:5,v0:.9,v1:2.4}]}),t.box(-11.6,p+h,-5,11.6,p+h+.32,7.2,n,0),t.box(-11.6,p+h+.32,-5,11.6,p+h+.34,7.2,r,2);for(const _ of[-10.7,-6.4,-2.1,2.1,6.4,10.7])t.box(_-.09,p,6.5,_+.09,p+h,6.68,a,8);u({type:"slide",x:-8,y:p,z:3.6,w:4.4,h:2.6,hand:1}),u({type:"slide",x:-2,y:p,z:3.6,w:4,h:2.6}),u({type:"slide",x:3.6,y:p,z:3.6,w:4.4,h:2.6,hand:-1}),u({type:"fixed",x:10,y:p+.9,z:1.3,yaw:Dt/2,w:3,h:1.5}),u({type:"fixed",x:-10,y:p+.9,z:-1.7,yaw:-Dt/2,w:2.5,h:1.5}),t.box(-7,p,0,-3.5,p+.42,1,l,0),t.box(-7,p+.42,0,-3.5,p+.75,.25,l,0),t.box(1,p+.72,.2,4,p+.77,1.4,a,8),t.box(-1.2,p,-2,1.2,p+2.2,-1.8,c,0),t.box(-1.5,p+2.4,.7,1.5,p+2.44,.76,[1,.93,.78],7),i.addStatic(t),i.addGlass(e);const g=mi(19);for(let _=0;_<7;_++)for(let m=-18;m<18;m+=1.5+g()*.3){const f=12+_*1.7+Math.sin(m*.2)*.6;Qt(i,"bush",m,f,.8+g()*.2,g()>.5,{cast:_<2})}for(let _=0;_<9;_++)Qt(i,"spruce",-18+_*4.5+g()*2,-14-g()*6,10+g()*4,g()>.5);Qt(i,"broad",-15,3,10,!0),Qt(i,"broad",16,1,11);for(let _=-10.4;_<10.5;_+=1.3+g()*.5)Math.abs(_)>2.2&&Qt(i,"clump",_,7.4+g()*.3,1+g()*.4,g()>.5);return Rr(i,g,60),{view:{az:38,r:27,h:2.6,tgt:[1.5,2.1,3],fov:30*ge,sy:-.14,k:.75}}}function Cg(i){const t=new Ct,e=new Ct,n=vt("#F1F0EB"),s=vt("#D2D0C9"),r=vt("#C2C0B9"),o=vt("#2A2B29"),a=[.62,.7,.68],c=f=>$a(i,t,e,Object.assign({frame:o,glass:a,ga:.1},f));Cr(t),t.box(-16,0,-10,16,.12,13,s,2);const l=-7,u=7,p=-5,h=5,d=3.2,g=5;for(let f=0;f<g;f++){const M=.12+f*d;t.box(l-.1,M+d-.3,p-.1,u+.1,M+d,h+.1,n,0),Ue(t,{x:l,y:M,z:h,yaw:0,len:14,h:d-.3,t:.3,col:n,mat:0,open:[{u0:1,u1:6.5,v0:0,v1:2.5},{u0:7.5,u1:13,v0:0,v1:2.5}]}),Ue(t,{x:u,y:M,z:h-.3,yaw:Dt/2,len:9.4,h:d-.3,t:.3,col:n,mat:0,open:[{u0:2,u1:4,v0:.9,v1:2.3},{u0:5.6,u1:7.6,v0:.9,v1:2.3}]}),Ue(t,{x:u,y:M,z:p,yaw:Dt,len:14,h:d-.3,t:.3,col:n,mat:0}),Ue(t,{x:l,y:M,z:p,yaw:-Dt/2,len:10,h:d-.3,t:.3,col:n,mat:0,open:[{u0:3,u1:5,v0:.9,v1:2.3}]}),c({type:f?"slide":"fixed",x:l+1,y:M,z:h,w:5.5,h:2.5,hand:1}),c({type:"fixed",x:l+7.5,y:M,z:h,w:5.5,h:2.5}),c({type:"fixed",x:u,y:M+.9,z:h-2.3,yaw:Dt/2,w:2,h:1.4}),c({type:"fixed",x:u,y:M+.9,z:h-5.9,yaw:Dt/2,w:2,h:1.4}),f&&(t.box(l+.5,M-.26,h,u-.5,M,h+1.7,n,0),e.quad([[l+.5,M,h+1.68],[u-.5,M,h+1.68],[u-.5,M+1.05,h+1.68],[l+.5,M+1.05,h+1.68]],[0,0,1],a,.14),t.box(l+.5,M+1.05,h+1.66,u-.5,M+1.08,h+1.7,o,3))}const _=.12+g*d;t.box(l-.1,_,p-.1,u+.1,_+.9,p+.1,n,0),t.box(l-.1,_,h-.1,u+.1,_+.9,h+.1,n,0),t.box(l-.1,_,p,l+.1,_+.9,h,n,0),t.box(u-.1,_,p,u+.1,_+.9,h,n,0),t.box(-11,.12,7,-9,.6,11,r,2),t.box(9,.12,7,11,.6,11,r,2),i.addStatic(t),i.addGlass(e);const m=mi(29);Qt(i,"broad",-10,9,8.5),Qt(i,"broad",10,9,9,!0),Qt(i,"birch",-13,-2,10),Qt(i,"birch",13.5,-1,11,!0),Qt(i,"birch",4,-12,12);for(let f=0;f<6;f++)Qt(i,"clump",-10.6+m()*1.2,7.4+f*.65,1+m()*.3,m()>.5),Qt(i,"clump",9.4+m()*1.2,7.4+f*.65,1+m()*.3,m()>.5);return Rr(i,m,60),{view:{az:32,r:54,h:5,tgt:[0,8.6,1],fov:30*ge,sy:-.08,k:.8}}}function Pg(i){const t=new Ct;Cr(t),i.addStatic(t);const e=mi(37);for(let n=0;n<34;n++){const s=e()*6.283,r=30+e()*30,o=e();Qt(i,o<.5?"birch":o<.82?"broad":"spruce",r*Math.sin(s),r*Math.cos(s),o<.82?8+e()*5:12+e()*6,e()>.5)}for(let n=0;n<40;n++){const s=e()*6.283,r=5+e()*16;Qt(i,"clump",r*Math.sin(s),r*Math.cos(s),1+e()*.7,e()>.5)}Rr(i,e,80)}const Ja={villa:Pr,bungalow:Rg,apartment:Cg,meadow:Pg},Qa={az:24,r:38,h:4.3,tgt:[-2.9,3.1,1.5],fov:30*ge,sy:-.17,k:1.45},cs=[{name:"Entrance",az:14,r:12,h:2.2,tgt:[5.1,1.6,4.6],fov:30*ge,sy:-.04,k:1.2,on:{door:1,lights:1}},{name:"Living room",az:356,r:14,h:2.3,tgt:[-2.6,1.5,3.6],fov:30*ge,sy:-.04,k:1.2,on:{lights:1}},{name:"Bedroom suite",az:338,r:14,h:5.4,tgt:[-5,5.1,5.2],fov:30*ge,sy:-.06,k:1.2,on:{shades:1,lights:1}},{name:"Garden",az:64,r:19,h:3.6,tgt:[-4.5,.8,10.5],fov:30*ge,sy:-.06,k:1.2,on:{garden:1,cams:1}}];function Lr(i,t){const e=i.az*ge,n=i.r*Math.max(1,(i.k||1.45)/t);return{eye:[i.tgt[0]+n*Math.sin(e),i.h,i.tgt[2]+n*Math.cos(e)],tgt:i.tgt,fov:i.fov,sx:0,sy:i.sy}}function ic(i,t,e){const n=(t.az-i.az+540)%360-180,s=(r,o)=>r+(o-r)*e;return{az:(i.az+n*e+360)%360,r:s(i.r,t.r),h:s(i.h,t.h),tgt:[s(i.tgt[0],t.tgt[0]),s(i.tgt[1],t.tgt[1]),s(i.tgt[2],t.tgt[2])],fov:s(i.fov,t.fov),sy:s(i.sy,t.sy),k:s(i.k,t.k)}}const sc=(i,t)=>{const e=i.anchor,n=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2];return(n*i.n[0]+s*i.n[1]+r*i.n[2])/Math.hypot(n,s,r)},_s=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ys(i,t,e){const n=wg(i,t),s={},r={},o={},a={},c={};for(const h in n){const d=e[h]?1:0;s[h]={t:d,to:d},n[h].set(c[h]=dn(d))}const l=(h,d,g)=>h+(d-h)*g,u=h=>{const d=o[h];return d?l(d.from,d.to,d.lin?d.w:dn(d.w)):r[h]!=null?r[h]:dn(s[h].t)},p=h=>{let d=u(h);const g=a[h];return g&&(d=l(d,g.from,dn(g.w))),d===c[h]?!1:(c[h]=d,n[h].set(d),n[h].geo&&(i.shadowDirty=!0),!0)};return{D:n,st:s,set(h){for(const d in h)s[d]&&(s[d].to=h[d]?1:0)},value:h=>c[h],hold(h,d){return!n[h]||r[h]===d?!1:(r[h]=d,p(h))},user(h,d,g,_){if(n[h]){if(d==null){o[h]&&(delete o[h],Math.abs(u(h)-c[h])>.03&&(a[h]={from:c[h],w:1}));return}delete a[h],g=g||.6,_s()&&(g=Math.min(g,.3)),o[h]={from:_&&_.from!=null?_.from:c[h],to:d,w:0,sp:1/g,lin:!!(_&&_.lin)}}},step(h){let d=!1;const g=_s()?1/.3:1/1.5;for(const _ in s){const m=s[_];m.t!==m.to&&(m.t=m.to>m.t?Math.min(m.to,m.t+h*g):Math.max(m.to,m.t-h*g),d=!0)}for(const _ in o){const m=o[_];m.w<1&&(m.w=Math.min(1,m.w+h*m.sp),d=!0)}for(const _ in a){const m=a[_];m.w-=h/.5,m.w<=0&&delete a[_],d=!0}for(const _ in n)p(_)&&(d=!0);return d}}}function Dr(i,t){const e=new MutationObserver(i);return e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),t&&t.add(()=>e.disconnect()),e}function Ss(i){const t=[],e={dead:!1,add(n){if(e.dead)try{n()}catch{}else t.push(n);return n},on(n,s,r,o){n.addEventListener(s,r,o),e.add(()=>n.removeEventListener(s,r,o))},kill(){if(!e.dead)for(e.dead=!0;t.length;)try{t.pop()()}catch{}}};return i&&(i.aborted?e.kill():i.addEventListener("abort",()=>e.kill(),{once:!0})),e}function Lg(i){try{i.r.dispose(),i.r.forceContextLoss()}catch{}}async function bs(i,t,e){try{const n=await Za();if(e&&e.dead)return null;const s=new Kc(i,t||{},n);return e&&e.add(()=>Lg(s)),/[?&]gdebug\b/.test(location.search)&&(window.__g=window.__g||[]).push(s),s}catch(n){return console.warn("[house-scene]",n),null}}function to(i,t,e,n){if(!("IntersectionObserver"in window))return t();const s=new IntersectionObserver(r=>{r.some(o=>o.isIntersecting)&&(s.disconnect(),n&&n.dead||t())},{rootMargin:"400px 0px"});s.observe(i),n&&n.add(()=>s.disconnect())}function Ur(i,t,e){if("IntersectionObserver"in window){const n=new IntersectionObserver(s=>t(s[0].isIntersecting));n.observe(i),e&&e.add(()=>n.disconnect())}}function Ir(i,t,e,n={},s){let r=0,o=0,a=0,c=0;s&&s.add(()=>cancelAnimationFrame(a));const l=u=>{if(s&&s.dead)return;const p=r?u-r:16;r=u;const h=t(Math.min(p/1e3,i.soft?.5:.05),u);i.pace(p,h),i.resize()&&(n.dirty=!0);const d=n.ripple&&!i.soft&&(i.poolOn?u-o>32:i.g.stars.visible&&u-o>100);n.vis!==!1&&(h||n.dirty||d)?(i.time=u/1e3,e(),n.dirty=!1,o=u,++c===2&&i.warm()):n.vis!==!1&&!h&&(i.primeReady?i.prime(u):i.settle(u))&&(n.dirty=!0),a=requestAnimationFrame(l)};return a=requestAnimationFrame(l),n}async function Dg(i,t){const e=Ss(t),n=i.querySelector("canvas"),s=await bs(n,{},e);if(!s)return e.dead||document.documentElement.classList.add("no3d"),null;s.setRing(280,-10,98,6);const r=Pr(s),o={};for(const y in gs)o[y]=!!i.querySelector('[data-k="'+y+'"].on');const a=ys(s,r,o),c=Object.assign({},Qa,isFinite(parseFloat(i.dataset.sy))?{sy:parseFloat(i.dataset.sy)}:{}),l=i.querySelector('[data-g="orbit"]');let u=l?+(l.dataset.az||24):24,p=!s.soft&&!_s(),h=null,d=null,g=!1,_=!0;const m={dirty:!0,ripple:!0,vis:!0},f=()=>{s.setPage(di(i)),s.setNight(Ar()),m.dirty=!0};c.az=p?58:u,f(),Dr(f,e);const M=(y,U)=>{l?l.dispatchEvent(new CustomEvent("g:orbit-set",{detail:{az:y,hold:U}})):u=y};e.on(i,"g:orbit",y=>{u=y.detail.az,!p&&!d&&h==null&&(c.az=u,g=!0)}),e.on(i,"g:devices",y=>{const U=y.detail;for(const x in U){if(!a.st[x])continue;const S=U[x]?1:0;a.st[x].to!==S&&sc(a.D[x],R().eye)<.3&&(h=a.D[x].pref)}a.set(U),m.dirty=!0}),i.querySelectorAll("[data-k]").forEach(y=>e.on(y,"pointerenter",()=>M(c.az,5e3))),e.on(n,"pointerdown",y=>{d={x:y.clientX,az:c.az},n.setPointerCapture(y.pointerId),n.classList.add("grabbing"),h=null,p=!1}),e.on(n,"pointermove",y=>{d&&(c.az=((d.az-(y.clientX-d.x)*.2)%360+360)%360,M(c.az,3500),g=!0)});const v=()=>{d&&(d=null,n.classList.remove("grabbing"),M(c.az,3500))};e.on(n,"pointerup",v),e.on(n,"pointercancel",v),Ur(i,y=>{m.vis=y,y&&(m.dirty=!0)},e);const E={};for(const y in gs){const U=i.querySelector('.g-hs[data-k="'+y+'"]');U&&(E[y]=U.closest(".g-hs-anchor"))}function R(){return Lr(c,s.cv.clientWidth/Math.max(1,s.cv.clientHeight))}function T(y){const U=n.clientWidth,x=n.clientHeight;for(const S in E){const L=a.D[S],D=s.project(L.anchor),G=E[S],P=!!D&&sc(L,y.eye)>.14&&D.x>24&&D.x<U-24&&D.y>96&&D.y<x-130;G.classList.toggle("off",!P),D&&(G.style.transform="translate("+D.x.toFixed(1)+"px,"+D.y.toFixed(1)+"px)")}}return Ir(s,y=>{let U=a.step(y)||g||!!d;if(g=!1,h!=null){const x=(h-c.az+540)%360-180;Math.abs(x)<.3?(c.az=(h+360)%360,h=null):c.az=(c.az+x*Math.min(1,y*3)+360)%360,M(c.az,3500),U=!0}else if(p){const x=(u-c.az+540)%360-180;Math.abs(x)<.3?(p=!1,c.az=u):c.az=(c.az+x*Math.min(1,y*3)+360)%360,U=!0}return U},()=>{const y=R();s.render(y),T(y),_&&(_=!1,i.classList.add("ready"),i.dispatchEvent(new CustomEvent("hillhouse:ready")))},m,e),{engine:s,rig:a,dispose:()=>e.kill()}}function Ug(i,t,e){const n=Ss(e);return new Promise(s=>{n.add(()=>s(null)),to(i,async()=>{const r=await bs(i,{},n);if(!r)return s(null);r.setRing(280,-10,98,6);const o=Pr(r),a=[...t.querySelectorAll(":scope > li")];let c=Math.max(0,a.findIndex(m=>m.classList.contains("on"))),l=cs[c],u=l,p=1;const h=ys(r,o,cs[c].on),d={dirty:!0,ripple:!0,vis:!0},g=()=>{r.setPage(di(i.parentElement)),r.setNight(Ar()),d.dirty=!0};g(),Dr(g,n);const _=new MutationObserver(()=>{const m=a.findIndex(M=>M.classList.contains("on"));if(m<0||m===c)return;l=ic(l,u,dn(p)),u=cs[m],p=_s()?1:0,c=m;const f={};for(const M in gs)f[M]=!!cs[m].on[M];h.set(f),d.dirty=!0});_.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class"]}),n.add(()=>_.disconnect()),Ur(i,m=>{d.vis=m,m&&(d.dirty=!0)},n),Ir(r,m=>{let f=h.step(m);return p<1&&(p=Math.min(1,p+m/1.6),f=!0),f},()=>{r.render(Lr(ic(l,u,dn(p)),r.cv.clientWidth/Math.max(1,r.cv.clientHeight))),i.classList.add("ready")},d,n),s({engine:r,dispose:()=>n.kill()})},null,n)})}function Ig(i,t){if(!i.length)return Promise.resolve(null);const e=Ss(t);return new Promise(n=>{e.add(()=>n(null)),to(i[0].canvas.closest("section")||i[0].canvas,async()=>{const s=document.createElement("canvas"),r=await bs(s,{size:[2,2],keep:!0},e);if(!r)return n(null);r.setRing(280,-10,98,6);const o=Math.min(window.devicePixelRatio||1,2),a=()=>{for(const c of i){const l=c.canvas,u=Math.max(2,Math.round(l.clientWidth*o)),p=Math.max(2,Math.round(l.clientHeight*o));r.reset();const h=Ja[c.model||"villa"](r)||{};(c.model||"villa")==="villa"&&ys(r,h,c.on||{lights:1,cams:1}),r.setPage(di(l.parentElement)),r.setNight(c.night!=null?c.night:Ar()),r.fixed=[u,p],r.resize(),r.time=0,r.render(Lr(Object.assign({},c.view||h.view||Qa),u/p)),l.width=u,l.height=p,l.getContext("2d").drawImage(s,0,0),l.classList.add("ready")}};a(),Dr(a,e),n({engine:r,redraw:a,dispose:()=>e.kill()})},null,e)})}function Ng(i,t={}){const e=Ss(t.signal);return new Promise(n=>{e.add(()=>n(null)),to(i,async()=>{const s=t.model||"meadow",r=await bs(i,{ao:s!=="meadow"&&void 0},e);if(!r)return n(null);r.setRing(280,-10,98,6);const o=Ja[s](r)||{};s==="villa"&&ys(r,o,t.on||{lights:1,shades:0,door:0,cams:1,garden:1});const a=i.parentElement,c=g=>getComputedStyle(a).getPropertyValue(g).trim(),l={dirty:!0,vis:!0},u=()=>{const g=t.top||c("--band-top"),_=t.bottom||c("--band-bottom");r.setPage(di(g||a),_?di(_):null),r.setNight(t.night!=null?t.night:Ar()),l.dirty=!0};u(),Dr(u,e);const p=t.view||{az:200,r:0,h:1.7,fov:14*ge,sy:-.2},h=t.scroll==null?.05:t.scroll;e.on(window,"scroll",()=>{l.dirty=!0},{passive:!0}),Ur(i,g=>{l.vis=g,g&&(l.dirty=!0)},e);const d=()=>{const g=(p.az+scrollY*h)%360;if(!p.r){const _=g*ge;return{eye:[0,p.h,0],tgt:[-Math.sin(_)*100,p.h,-Math.cos(_)*100],fov:p.fov,sx:0,sy:p.sy}}return Lr(Object.assign({},p,{az:g}),r.cv.clientWidth/Math.max(1,r.cv.clientHeight))};Ir(r,()=>!1,()=>{r.render(d()),i.classList.add("ready")},l,e),n({engine:r,dispose:()=>e.kill()})},null,e)})}const qn={lights:{p:[-.5,1.7,4.5],n:[0,0,1]},shades:{p:[-5,5.35,5.6],n:[0,0,1]},climate:{p:[-8.64,.6,0],n:[-1,0,0]},door:{p:[5.3,1.7,4.5],n:[0,0,1]},cams:{p:[-9.7,5.93,5.7],n:[-.7,0,.7]},garden:{p:[5.3,.9,11],n:[0,.45,.89]},lock:{p:[5.86,1.09,4.6],n:[0,0,1]},bell:{p:[6.34,1.255,4.53],n:[0,0,1]},strip:{p:[-5.5,3.02,1.55],n:[0,-1,0]},ac:{p:[-7.44,2.3,.1],n:[1,0,0]},path:{p:[6.45,.48,12.97],n:[0,.3,.95]},cam2:{p:[6.5,2.69,5.97],n:[.3,0,.95]},e1:{p:[-5,5.7,5.12],n:[0,0,1],two:1},switch:{p:[-7.655,1.115,1.3],n:[1,0,0]},t1:{p:[-7.655,1.6,1.21],n:[1,0,0]},fp2:{p:[-7.6,2.47,-3.86],n:[1,0,0]},bsw:{p:[-6.92,4.185,-1.68],n:[0,0,1]},rLiving:{p:[-5.2,.3,1.7],n:[0,1,0]},rDining:{p:[.5,.3,2.5],n:[0,1,0]},rKitchen:{p:[1,1.1,-1.2],n:[0,1,0]},rHall:{p:[5.6,.3,.4],n:[0,1,0]},nLights:{p:[-4.4,1.7,4.5],n:[0,0,1]},nDoor:{p:[5.3,1.55,4.5],n:[0,0,1]},nCams:{p:[-9.6,5.93,5.7],n:[0,0,1]},nPath:{p:[6.45,.62,10.4],n:[0,.3,.95]},visitor:{p:[5.3,2.02,16.2],n:[0,0,1]}},Ua={hero:{tgt:[-2.9,3.1,1.5],az:24,r:38,h:4.3,fov:30,sx:-.08,sy:-.38,syN:-.22,kAsp:1.2,drift:8,on:{cams:1}},systems:{tgt:[-1.6,2.4,1.2],az:334,r:47,h:17.5,fov:30,sx:.34,sy:-.02,syN:.3,kAsp:1.1,drift:10,env:0,clay:.6,lean:.32,cycle:["lights","shades","climate","door","cams"],on:{}},entrance:{tgt:[5.8,1.75,4.6],az:22,r:7.8,h:1.75,fov:30,sx:.3,syN:.32,kAsp:.9,drift:5,on:{cams:1,keys:1},beats:[{k:"cam2",tgt:[6.5,2.76,5.93],push:.72,size:.5},{k:"bell",tgt:[6.34,1.33,4.53],push:.8,size:.42},{k:"lock",tgt:[5.895,1.25,4.56],push:.8,size:.5,tap:"arrive"},{k:"lock",eye:[5.75,1.62,9.4],tgt:[5.35,1.45,4.2],fov:34,scrub:["arrive",-1,.62],tap:"arrive"}]},living:{tgt:[-6.4,1.45,.2],az:64.8,r:7.5,h:1.62,fov:52,push:0,sx:.22,syN:.18,kAsp:1.5,drift:4,scrub:"slide",walk:1,via:[[5.5,1.62,6.8],[5.5,1.62,4.3],[5.2,1.62,2.75],[3.5,1.62,2.85]],on:{lights:1,climate:1,cams:1},beats:[{k:"strip",eye:[-2.75,1.55,3.35],tgt:[-5.5,2.3,1.2],size:2.5,scrub:["lights",-.2,.65],tap:"lights"},{k:"switch",eye:[-6.15,1.32,1.62],tgt:[-7.68,1.2,1.3],size:.36,tap:"lights"},{k:"ac",also:["t1"],eye:[-4.5,1.8,1.7],tgt:[-7.6,2,.55],size:1.9,tap:"climate"},{k:"fp2",eye:[-.2,7.4,5.4],tgt:[-5.5,.9,-1.4],size:8.4,sizeN:14,cut:3.02,dof:.2,scrub:["presence",-.4,.95,1]}]},garden:{tgt:[-3.5,1,9.6],az:62,r:21,h:3.4,fov:32,sx:.26,syN:.3,kAsp:1.1,drift:6,on:{garden:1,cams:1,lights:1,climate:1,porch:1},beats:[{k:"path",eye:[5.3,1.05,14.9],tgt:[6.45,.55,12.9],size:1,scrub:["garden",-.3,.7],tap:"garden"},{k:"cams",eye:[-11.3,5.2,7.6],tgt:[-9.7,6.02,5.72],size:.55}]},bedroom:{tgt:[-5,5.05,5.4],az:350,r:14,h:3.9,fov:30,sx:.28,syN:.32,kAsp:.95,drift:5,on:{shades:1,bed:1,cams:1,lights:1,garden:1,porch:1},beats:[{k:"bsw",eye:[-6.6,4.62,0],tgt:[-6.92,4.27,-1.68],size:.5,via:[[-5.75,5.3,7.4],[-5.75,5.2,4.7]],tap:"bed"},{k:"e1",eye:[-5.4,5.1,.2],tgt:[-6.35,5.2,5.14],size:3.5,sizeN:6.4,turn:1,scrub:["shades",.05,.85],tap:"shades"}]},night:{tgt:[-2.2,2.9,1.5],az:27,r:40,h:4.7,fov:30,sx:.25,sy:-.04,syN:.3,kAsp:1.25,drift:6,walk:[.22,.54],via:[[-3.2,5.1,4.35],[1.4,5.1,2.4],[4.6,5.4,2.2]],night:[.16,.8],on:{lights:1,bed:1,shades:1,garden:1,cams:1,porch:1}},plan:{tgt:[-.9,.4,.6],az:16,r:26.5,h:31,fov:30,sx:.36,syN:.42,kAsp:1.2,drift:6,env:0,clay:.1,cut:3.02,flat:{at:[.06,.6],az:0,tgt:[-1.9,.4,3.5],size:17,w:42,fov:3,cut:1.25,tgtN:[-1.2,.4,2.4],wN:24,syN:.55},on:{lights:1,door:1,climate:1,garden:1}},process:{tgt:[-.9,.4,.3],az:310,r:25,h:29,fov:30,sx:.36,syN:.3,kAsp:1.2,drift:14,env:0,clay:.1,cut:3.02,on:{lights:1,door:1,climate:1,garden:1,cams:1}},proof:{tgt:[-1.2,3,0],az:206,r:50,h:7.5,fov:30,sx:.42,sy:-.04,syN:.4,kAsp:1.2,drift:12,on:{lights:1,shades:1,bed:1,cams:1,garden:1,porch:1}},journal:{tgt:[-1,2,1],az:128,r:52,h:22,fov:28,sx:.36,syN:.42,kAsp:1.2,drift:16,fade:1,on:{lights:1,shades:1,bed:1,garden:1,cams:1}}},ye=(i,t,e)=>i+(t-i)*e,In=(i,t,e)=>[ye(i[0],t[0],e),ye(i[1],t[1],e),ye(i[2],t[2],e)];function Sa(i,t,e){const n=(i.az+(i.drift||0)*(t-.5))*ge,s=Math.max(1,(i.kAsp||1.45)/e),r=i.push!=null?i.push:1,o=i.r*Math.pow(s,r),a=Math.pow(s,1-r),c=kt(.8,1.2,e);let l=i.fov*ge;a>1&&(l=Math.min(80*ge,2*Math.atan(Math.tan(l/2)*a)));const u={eye:[i.tgt[0]+o*Math.sin(n),i.h,i.tgt[2]+o*Math.cos(n)],tgt:i.tgt,fov:l,sx:(i.sx||0)*c,sy:ye(i.syN!=null?i.syN:i.sy||0,i.sy||0,c),cut:Math.min(i.cut||99,7.2),env:(i.env!=null?i.env:1)*(1-(i.fade||0)*kt(.3,1,t)),clay:i.clay||0,nw:1-c};return i.flat?Fg(u,i.flat,t,e):u}function Fg(i,t,e,n){const s=dn(kt(t.at[0],t.at[1],e));if(s<=0)return i;const r=[i.eye[0]-i.tgt[0],i.eye[1]-i.tgt[1],i.eye[2]-i.tgt[2]],o=Math.hypot(r[0],r[1],r[2]),a=Math.atan2(r[0],r[2]),c=Math.asin(r[1]/o);let l=t.az*ge-a;for(;l>Dt;)l-=2*Dt;for(;l<-Dt;)l+=2*Dt;const u=Math.tan(i.fov/2),p=Math.tan(t.fov*ge/2),h=2*o*u,d=Math.max(t.size,ye(t.w,t.wN||t.w,i.nw)/n),g=u*Math.pow(p/u,s),_=h*Math.pow(d/h,s)/2/g,m=a+l*s,f=ye(c,Dt/2-.002,s),M=t.tgtN?In(t.tgt,t.tgtN,i.nw):t.tgt,v=M?In(i.tgt,M,s):i.tgt,E=[v[0]+_*Math.cos(f)*Math.sin(m),v[1]+_*Math.sin(f),v[2]+_*Math.cos(f)*Math.cos(m)];return Object.assign({},i,{eye:E,tgt:v,sy:t.syN!=null?ye(i.sy,t.syN,s*i.nw):i.sy,fov:2*Math.atan(g),near:Math.max(.4,_*.75-25),far:_+160,fogK:o/_,cut:ye(i.cut,t.cut,kt(.25,.75,s)),draw:kt(.5,1,s)})}function Ia(i,t){if(i.length<3)return In(i[0],i[i.length-1],t);const e=[];let n=0;for(let d=0;d<i.length-1;d++){const g=Math.hypot(i[d+1][0]-i[d][0],i[d+1][1]-i[d][1],i[d+1][2]-i[d][2]);e.push(g),n+=g}let s=We(t,0,1)*n,r=0;for(;r<e.length-1&&s>e[r];)s-=e[r],r++;const o=e[r]?s/e[r]:0,a=i[Math.max(0,r-1)],c=i[r],l=i[r+1],u=i[Math.min(i.length-1,r+2)],p=o*o,h=p*o;return[0,1,2].map(d=>.5*(2*c[d]+(l[d]-a[d])*o+(2*a[d]-5*c[d]+4*l[d]-u[d])*p+(3*c[d]-a[d]-3*l[d]+u[d])*h))}function rc(i,t,e,n){const s=[t[0]-i[0],t[1]-i[1],t[2]-i[2]],r=[e[0]-i[0],e[1]-i[1],e[2]-i[2]],o=Math.hypot(...s)||1,a=Math.hypot(...r)||1,c=Math.atan2(s[0],s[2]);let l=Math.atan2(r[0],r[2])-c;for(;l>Dt;)l-=2*Dt;for(;l<-Dt;)l+=2*Dt;const u=c+l*n,p=ye(Math.asin(We(s[1]/o,-1,1)),Math.asin(We(r[1]/a,-1,1)),n),h=ye(o,a,n);return[i[0]+Math.sin(u)*Math.cos(p)*h,i[1]+Math.sin(p)*h,i[2]+Math.cos(u)*Math.cos(p)*h]}function Zc(i,t,e,n,s,r){const o=n?[i.eye,...n,t.eye]:[i.eye,t.eye],a=Ia(o,e);let c=r?rc(a,i.tgt,t.tgt,dn(e)):In(i.tgt,t.tgt,e);if(s){const p=Ia(o,Math.min(1,e+.08)),h=p[0]-a[0],d=p[2]-a[2],g=Math.hypot(h,d),[_,m]=Array.isArray(s)?s:[.7,.94],f=kt(.04,.26,e)*(1-kt(_,m,e));g>.001&&f>0&&(c=rc(a,c,[a[0]+h/g*4,a[1]-.12,a[2]+d/g*4],f))}const l=Math.tan(i.fov/2),u=Math.tan(t.fov/2);return{eye:a,tgt:c,fov:2*Math.atan(l*Math.pow(u/l,e)),sx:ye(i.sx,t.sx,e),sy:ye(i.sy,t.sy,e),cut:ye(i.cut,t.cut,e),env:ye(i.env,t.env,e),clay:ye(i.clay,t.clay,e),draw:ye(i.draw||0,t.draw||0,e),fogK:ye(i.fogK||1,t.fogK||1,e),near:Math.min(i.near||.4,t.near||.4),focus:ye(i.focus||10,t.focus||10,e),dof:ye(i.dof||0,t.dof||0,e)}}const fi=.8,Nn=1,hn=1.1;function Og(i,t,e){const n=i.eye||In(t.eye,i.tgt,i.push||.75),s=In(n,i.tgt,.045*e),r=Math.hypot(s[0]-i.tgt[0],s[1]-i.tgt[1],s[2]-i.tgt[2]),o=i.sizeN?ye(i.size,i.sizeN,t.nw||0):i.size,a=i.fov?i.fov*ge:2*Math.atan(o/2/Math.hypot(n[0]-i.tgt[0],n[1]-i.tgt[1],n[2]-i.tgt[2]));return Object.assign({},t,{eye:s,tgt:i.tgt,fov:a,near:Math.min(.4,r*.25),focus:r,dof:i.dof!=null?i.dof:i.fov?.35:1,cut:i.cut!=null?i.cut:t.cut,sy:t.sy+.16*(t.nw||0)})}function Na(i){return i.beats?fi+i.beats.length*(hn+Nn):1}function $c(i,t){return i.beats?t<=0?fi*.5/Na(i):(fi+(t-1)*(hn+Nn)+hn+Nn*.5)/Na(i):.5}function ac(i,t,e){if(!i.beats)return Object.assign(Sa(i,t,e),{beat:0,bw:1,x:t});const n=i.beats.length,s=Na(i),r=We(t,0,1)*s,o=Sa(i,1,e),a=(m,f)=>m===0?Object.assign(Sa(i,f,e),{focus:10,dof:0}):Og(i.beats[m-1],o,f);if(r<=fi)return Object.assign(a(0,r/fi),{beat:0,bw:1,x:r});const c=r-fi,l=Math.min(n-1,Math.floor(c/(hn+Nn))),u=c-l*(hn+Nn);if(u>=hn)return Object.assign(a(l+1,(u-hn)/Nn),{beat:l+1,bw:1,x:r});const p=dn(u/hn),h=a(l,1),d=a(l+1,0),g=Zc(h,d,p,i.beats[l].via,0,i.beats[l].turn),_=Math.abs(p*2-1);return h.cut!==d.cut&&(g.cut=d.cut<h.cut?ye(h.cut,d.cut,kt(0,.2,p)):ye(h.cut,d.cut,kt(.8,1,p))),g.focus=Jc(g.eye,g.tgt),g.dof*=_*_,Object.assign(o,g,{beat:p<.5?l:l+1,bw:_,x:r})}function Bg(i,t,e){const n=i.beats[t],s=fi+t*(hn+Nn),r=o=>s+hn+o*Nn+(o<0?o*(hn-Nn):0);return kt(r(n.scrub[1]),r(n.scrub[2]),e)}const Jc=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]);function oc(i,t,e){const n=Math.sin(e),s=Math.cos(e),r=i[0]-t[0],o=i[2]-t[2];return[t[0]+r*s+o*n,i[1],t[2]-r*n+o*s]}async function zg(i,t,e){const n=Ss(e),s=document.createElement("canvas");s.className="hm-stage__scene",s.style.opacity="0",s.style.transition="none",i.prepend(s),n.add(()=>{s.remove(),i.classList.remove("ready")}),n.on(s,"webglcontextlost",C=>{n.dead||(C.preventDefault(),document.documentElement.classList.add("no3d"))});const r=await bs(s,{},n);if(!r)return n.dead||document.documentElement.classList.add("no3d"),null;r.setRing(280,-10,98,6),r.addStars();const o={dyn:[],stat:[],glow:[]},a={addDyn:r.addDyn,addStatic:r.addStatic};let c=!1;r.addDyn=function(C,rt,tt){const mt=a.addDyn.call(this,C,rt,tt);return o.dyn.push({g:C&&C.a.length?C.a:null,gg:rt&&rt.a.length?rt.a:null,uM:mt.uM,x:tt||{}}),mt},r.addStatic=function(C){return c&&C.a.length&&o.stat.push(C.a),a.addStatic.call(this,C)};const l=Pr(r);c=!0;const u=ys(r,l,{}),p=u.D;delete r.addDyn,delete r.addStatic;for(const C of r.g.glow.children){const rt=r.glows.find(tt=>tt.u===C.material.uniforms);rt&&rt.live&&o.glow.push({geo:C.geometry,u:rt.u,grid:!!rt.u.uFan})}Object.assign(o,{live:p.live,U:r.U,shaders:{VS:Rn,FS_GLOW:Yc,FS_GRID:jc}}),/[?&]gdebug\b/.test(location.search)&&(window.__rig=u);const h=t.shots,d=h.map(C=>Ua[C]||Ua.hero),g=C=>h.indexOf(C),_=g("plan"),m=new URLSearchParams(location.search).get("live"),f=navigator,M=Math.min(screen.width,screen.height)>=600,v=h.length>1&&!r.soft&&m!=="0"&&(m==="1"||M&&!(f.connection&&f.connection.saveData)&&!((f.deviceMemory||8)<4)),E=C=>{if(_<0)return 1;const rt=C.s-_;return rt<=-1?1:rt>=0?0:1-kt(.5,.92,1+rt)};let R=null,T=null,y=0,U=0,x=document.readyState==="complete",S=!1,L=0,D=0,G=-1,P=!1;const F=()=>v&&!S&&!(T&&T.slow),q=C=>F()?Math.max(1-E(C),D):1,Y=i.querySelector(".hm-marks");x||n.on(window,"load",()=>{x=!0},{once:!0});const Z=()=>new Promise(C=>{const rt=()=>n.dead||performance.now()-U>400?C():setTimeout(rt,100);rt()}),I=[...i.querySelectorAll("[data-mark]")].map(C=>({el:C,ch:g(C.dataset.ch),k:C.dataset.mark,a:qn[C.dataset.mark],shown:null,n:C.classList.contains("hm-mark--n"),fixL:C.classList.contains("hm-mark--l"),left:C.classList.contains("hm-mark--l"),also:C.hasAttribute("data-also"),pw:0,at:C.dataset.at!=null?+C.dataset.at:null,sc:C.dataset.sc||"",next:9}));I.filter(C=>C.at!=null).sort((C,rt)=>C.at-rt.at).forEach((C,rt,tt)=>{tt[rt+1]&&(C.next=tt[rt+1].at)});const z=t.chapters.map(C=>[...C.querySelectorAll("[data-beat]")]);let $="";z.forEach((C,rt)=>C.forEach(tt=>n.on(tt,"click",()=>{const mt=d[rt],Ft=mt&&mt.beats?mt.beats.findIndex(Yt=>Yt.k===tt.dataset.beat):-1;if(Ft<0||!t.hold)return;const[ot,te]=t.hold(rt);window.scrollTo({top:ot+(te-ot)*$c(mt,Ft+1),behavior:k?"auto":"smooth"})})));const Q={dirty:!0,ripple:!0,vis:!0},k=_s();let J=k||r.soft||scrollY>8?1:0,et=-1,ft="",_t=!0,Mt=null,Et=!1,wt=0,Kt=-1,H=0,ve=[0,0,0],At=-1;const Rt=i.parentElement||i,yt={shades:2.2,arrive:2.4,garden:1.4,lights:.5,bed:.5},he=new Set,Gt=C=>t.chapters.findIndex(rt=>rt.contains(C)),A=[...Rt.querySelectorAll("[data-tap]")].map(C=>({el:C,k:C.dataset.tap,ch:Gt(C),on:null})),b=[...Rt.querySelectorAll("[data-scene]")],W=Rt.querySelector("[data-scene-says]");let at=null,st="",nt=null,St=null;const ct=(C,rt,tt,mt)=>{u.user(C,rt,tt||yt[C]||.6,mt),he.add(C),Q.dirty=!0},xt=C=>ct(C,u.value(C)>.5?0:1),Pt=()=>{he.forEach(C=>u.user(C,null)),he.clear(),at=nt=null},Vt=C=>{if(at=C,nt=null,C==="away"){ct("night",1,1.6),ct("visitor",1,9,{from:0,lin:1});return}ct("visitor",0,.4),C==="evening"?ct("night",0,1.2):u.value("night")>.1?(ct("night",0,.5),nt={t:.7,fn:()=>ct("night",1,4.6)}):ct("night",1,4.6)};A.forEach(C=>n.on(C.el,"click",()=>{C.ch===et&&xt(C.k)})),b.forEach(C=>n.on(C,"click",()=>{(d[et]||{}).night&&Vt(C.dataset.scene)}));const it=(C,rt)=>{const tt=t.read(),mt=d[tt.i],Ft=St;if(!Ft||!mt||!mt.beats||tt.u>0||Ft.beat<1||Ft.bw<.6)return null;const ot=mt.beats[Ft.beat-1],te=ot.tap&&r.project(ot.tgt);if(!te)return null;const Yt=s.getBoundingClientRect();return Math.hypot(C-Yt.left-te.x,rt-Yt.top-te.y)<Math.min(Yt.width,Yt.height)*.2?ot.tap:null},ae="a,button,input,select,textarea,label,summary";if(n.on(Rt,"click",C=>{if(C.target.closest(ae))return;const rt=it(C.clientX,C.clientY);rt&&xt(rt)}),window.matchMedia("(hover: hover) and (pointer: fine)").matches){let C="";n.on(Rt,"pointermove",rt=>{const tt=rt.pointerType==="mouse"&&!rt.target.closest(ae)&&it(rt.clientX,rt.clientY)?"pointer":"";tt!==C&&(Rt.style.cursor=C=tt)},{passive:!0}),n.add(()=>{Rt.style.cursor=""})}let Ht=0,Nt=0,bt=0,pt=0;!k&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&n.on(window,"pointermove",C=>{C.pointerType==="mouse"&&(Ht=We(C.clientX/innerWidth*2-1,-1,1),Nt=We(C.clientY/innerHeight*2-1,-1,1))},{passive:!0});const Bt={};for(const C in u.st)Bt[C]=0;const re=()=>{const C=d[et]||{};u.set(Object.assign({},Bt,C.on,Mt?{[Mt]:1}:null)),Q.dirty=!0},pe=C=>{if(C===Mt)return;Mt=C,re();const rt=t.chapters[et];rt&&rt.querySelectorAll("[data-k]").forEach(tt=>tt.classList.toggle("on",tt.dataset.k===C));for(const tt of I)tt.el.classList.toggle("on",tt.ch===et&&tt.k===C)};t.chapters.forEach((C,rt)=>{!d[rt]||!d[rt].cycle||C.querySelectorAll("[data-k]").forEach(tt=>{const mt=()=>{et===rt&&(Et=!0,pe(tt.dataset.k))},Ft=()=>{Et=!1,wt=0};n.on(tt,"pointerenter",mt),n.on(tt,"focusin",mt),n.on(tt,"pointerleave",Ft),n.on(tt,"focusout",Ft)})});function Wt(C,rt){const tt=d[C.i],mt=d[Math.min(C.i+1,d.length-1)],Ft=ac(tt,C.u>0?1:C.p,rt);let ot=Ft;if(C.u>0){const de=ac(mt,0,rt);ot=Object.assign(Zc(Ft,de,C.u,mt.via,mt.walk),{beat:-1,bw:0,x:0}),ot.focus=Jc(ot.eye,ot.tgt),ot.dof*=(1-C.u)*(1-C.u)}J<1&&C.i===0&&(ot=Object.assign({},ot,{eye:oc(ot.eye,ot.tgt,(1-dn(J))*34*ge)}));const te=Math.max(0,1-Math.abs(C.s-et)/.5),Yt=((d[et]||{}).lean||0)*H*te;Yt>0&&(ot=Object.assign({},ot,{tgt:In(ot.tgt,ve,Yt),eye:In(ot.eye,ve,Yt*.42)}));const oe=(1-Math.min(1,(ot.dof||0)*1.5))*(1-(ot.draw||0));if(oe>0&&(bt||pt)){const de=oc(ot.eye,ot.tgt,bt*2.2*ge*oe);de[1]-=pt*Math.hypot(ot.eye[0]-ot.tgt[0],ot.eye[2]-ot.tgt[2])*.013*oe,ot=Object.assign({},ot,{eye:de})}return ot}const lt=C=>C?[C.k,...C.also||[]]:[],N=window.matchMedia("(max-width: 980px)");function dt(C,rt,tt){const mt=d[C.ch];if(C.sc==="away")return rt.i===C.ch&&rt.u===0&&p.visitor.seen>.5;if(C.at!=null){const Ft=u.value("night");return rt.i===C.ch&&rt.u<.2&&Ft>=C.at&&!(N.matches&&Ft>=C.next)}return N.matches&&mt&&mt.beats&&rt.i===C.ch&&rt.u===0&&tt.beat>0?!1:!mt||!mt.beats?Math.abs(rt.s-C.ch)<.34:rt.i===C.ch-1?rt.u>.8:rt.i!==C.ch?!1:rt.u>0?rt.u<.2&&lt(mt.beats[mt.beats.length-1]).includes(C.k):tt.beat===0?!C.also:tt.bw>.55&&lt(mt.beats[tt.beat-1]).includes(C.k)}let ht=0;function Ut(C,rt){const tt=s.clientWidth,mt=s.clientHeight,Ft=[];if(tt!==ht){ht=tt;for(const ot of I)ot.pw=ot.ph=0}for(const ot of I){let te=!1;if(ot.a&&dt(ot,C,rt)){const Yt=ot.k==="lock"&&l.lock&&l.lock.anchor?l.lock.anchor():ot.a,oe=r.project(Yt.p),de=Yt.p,Lt=rt.eye,se=Lt[0]-de[0],Ee=Lt[1]-de[1],Qn=Lt[2]-de[2];let an=(se*Yt.n[0]+Ee*Yt.n[1]+Qn*Yt.n[2])/Math.hypot(se,Ee,Qn);if(Yt.two&&(an=Math.abs(an)),te=!!oe&&an>.12&&oe.x>16&&oe.x<tt-16&&oe.y>84&&oe.y<mt-24,oe&&(ot.el.style.transform="translate("+oe.x.toFixed(1)+"px,"+oe.y.toFixed(1)+"px)"),te&&!ot.n){const Es=ot.el.firstElementChild,$i=ot.pw||(ot.pw=Es.offsetWidth),Ts=ot.ph||(ot.ph=Es.offsetHeight||30);if(!ot.fixL){const V=oe.x+$i-15>tt-12;V!==ot.left&&(ot.left=V,ot.el.classList.toggle("hm-mark--l",V))}const w=ot.left?oe.x+15-$i:oe.x-15,B=[w+6,oe.y-Ts/2+2,w+$i-6,oe.y+Ts/2-2];Ft.some(V=>B[0]<V[2]&&B[2]>V[0]&&B[1]<V[3]&&B[3]>V[1])?te=!1:Ft.push(B)}}te!==ot.shown&&(ot.shown=te,ot.el.classList.toggle("off",!te))}}return Ur(i,C=>{Q.vis=C,C&&(Q.dirty=!0)},n),Ir(r,(C,rt)=>{t.tick&&t.tick(rt);const tt=t.read();let mt=u.step(C);if(v&&!R&&x&&E(tt)>0){const de=s.clientWidth/Math.max(1,s.clientHeight);R=lc(()=>import("./live-Dzdr3QRS.js"),__vite__mapDeps([0,1,2])).then(Lt=>{const se=t.read();return Lt.live(s,{cam:Wt(se,de),signal:e,quiet:Z,cap:o,sky:se.sky,state:{k:se.k,sky2:se.sky2,sun:r.sun,t:r.time}})}).then(Lt=>{if(!Lt){S=!0,L=0,Q.dirty=!0;return}if(n.dead){Lt.dispose();return}T=Lt,n.add(()=>Lt.dispose()),Q.dirty=!0,/[?&]gdebug\b/.test(location.search)&&(window.__live=Lt)}).catch(Lt=>{S=!0,L=0,Q.dirty=!0,console.warn("[house-scene] live",Lt)})}const Ft=Rt.classList.contains("cut");if(Ft&&(L=0,D=0),T&&(Ft&&(y=0),y<1&&!T.slow&&(y=Math.min(1,y+C/.8),E(tt)>0&&(mt=!0))),!_t&&L<1&&(L=Math.min(1,L+C/.7),q(tt)>0&&(mt=!0)),T&&y>=1&&D<1&&(D=Math.min(1,D+C/.8),E(tt)<1&&(mt=!0)),J<1&&P&&(J=Math.min(1,J+C/1.8),mt=!0),nt&&(mt=!0,(nt.t-=C)<=0)){const de=nt.fn;nt=null,de()}tt.active!==et&&(et=tt.active,Mt=null,Kt=-1,wt=1e9,Et=!1,Pt(),re(),t.chapters.forEach(de=>de.querySelectorAll("[data-k].on").forEach(Lt=>Lt.classList.remove("on"))),I.forEach(de=>de.el.classList.remove("on")));const ot=d[et]||{},te=Math.abs(tt.s-et)<.25;ot.cycle&&te&&!Et&&!k&&(wt+=C,wt>2.8&&(wt=0,Kt=(Kt+1)%ot.cycle.length,pe(ot.cycle[Kt]))),!ot.cycle&&Mt&&pe(null);const Yt=ot.lean&&Mt&&qn[Mt]?1:0;if(Yt){const de=qn[Mt].p,Lt=Math.min(1,C*2.4);ve=H<.01?de.slice():In(ve,de,Lt)}if(Math.abs(Yt-H)>.001?(H+=(Yt-H)*Math.min(1,C*2.4),mt=!0):Yt&&Math.hypot(ve[0]-qn[Mt].p[0],ve[2]-qn[Mt].p[2])>.01&&(mt=!0),p.climate.spin(C)&&(mt=!0),Math.abs(Ht-bt)>4e-4||Math.abs(Nt-pt)>4e-4){const de=1-Math.exp(-C/.32);bt+=(Ht-bt)*de,pt+=(Nt-pt)*de,mt=!0}const oe=tt.s.toFixed(5)+tt.p.toFixed(4)+tt.k.toFixed(4)+s.clientWidth+"x"+s.clientHeight;return oe!==ft&&(ft=oe,mt=!0,U=performance.now()),mt},()=>{const C=t.read(),rt=s.clientWidth/Math.max(1,s.clientHeight),tt=Wt(C,rt);r.setSky(C.k),r.setPage(C.sky,C.sky2),r.setCut(tt.cut,Math.min(3.02,tt.cut)),r.setEnv(tt.env,tt.clay),r.setStars(kt(.62,.9,C.k)*tt.env),tt.bloom=kt(.44,.66,C.k)*(1-(tt.draw||0));let mt=0;d.forEach((Lt,se)=>{Lt.scrub==="slide"&&(mt=Math.max(mt,kt(.25,.85,1-Math.min(1,Math.abs(C.s-se)))))}),mt!==At&&(At=mt,p.slide.set(dn(mt)),r.shadowDirty=!0);const Ft={};d.forEach((Lt,se)=>{Lt.beats&&Lt.beats.forEach((Ee,Qn)=>{if(!Ee.scrub)return;const an=Ee.scrub[0];C.i===se?Ft[an]=C.u>0?Ee.scrub[3]?1+kt(0,.3,C.u):1:Bg(Lt,Qn,tt.x):C.i===se-1&&C.u>0?Ft[an]=0:an in Ft||(Ft[an]=null)})}),d.forEach((Lt,se)=>{Lt.night&&(Ft.night=C.i===se?C.u>0?1-kt(.45,.95,C.u):kt(Lt.night[0],Lt.night[1],C.p):C.i===se-1&&C.u>0?0:null)});for(const Lt in Ft)u.hold(Lt,Ft[Lt]);const ot=d[C.i],te=C.u===0&&ot&&ot.beats&&tt.beat>0?C.i+":"+ot.beats[tt.beat-1].k:"";if(te!==$&&($=te,z.forEach((Lt,se)=>Lt.forEach(Ee=>Ee.classList.toggle("on",te===se+":"+Ee.dataset.beat)))),tt.draw>0&&N.matches){const Lt=t.chapters[C.active]&&t.chapters[C.active].querySelector(".hm-ch__body");if(Lt){const se=s.getBoundingClientRect(),Ee=Lt.getBoundingClientRect();tt.mask=We(1-(Ee.top-se.top-20)/Math.max(1,se.height),0,1)}}T&&T.slow&&y>0&&(y=0,Q.dirty=!0);const Yt=T&&!T.slow?E(C)*y:0;T&&(Yt>0&&T.render(tt,C.sky,{k:C.k,sky2:C.sky2,sun:r.sun,t:r.time}),T.show(Yt));const oe=Math.round(L*q(C)*1e3)/1e3;oe!==G&&(G=oe,s.style.opacity=String(oe));const de=1-(1-Yt)*(1-oe);P=de>.01,Y&&(Y.style.opacity=String(Math.round(de*1e3)/1e3)),r.covered=Yt>=1||oe<=0,Yt<1&&(oe>0||!r.primed)?r.render(tt):r.look(tt),St=tt,Ut(C,tt);for(const Lt of A){const se=u.value(Lt.k)>.5;se!==Lt.on&&(Lt.on=se,Lt.el.setAttribute("aria-checked",se?"true":"false"))}if(b.length){const Lt=at||(u.value("night")>.3?"night":"evening");Lt!==st&&(st=Lt,b.forEach(se=>{const Ee=se.dataset.scene===Lt;se.classList.toggle("on",Ee),se.setAttribute("aria-pressed",Ee?"true":"false"),Ee&&W&&se.dataset.says&&(W.textContent=se.dataset.says)}))}_t&&(_t=!1,i.classList.add("ready"))},Q,n),{engine:r,rig:u,dispose:()=>n.kill()}}const l_=Object.freeze(Object.defineProperty({__proto__:null,ANCHORS:qn,DEVICES:gs,Engine:Kc,Geo:Ct,HERO_VIEW:Qa,M4:K,MODELS:Ja,ROOM_VIEWS:cs,SHOTS:Ua,band:Ng,beatP:$c,cssColor:di,hero:Dg,rooms:Ug,stills:Ig,story:zg,textures:Za},Symbol.toStringTag,{value:"Module"}));export{rr as $,Cn as A,ze as B,o_ as C,kc as D,t_ as E,Ye as F,ke as G,fs as H,a_ as I,Fn as J,Ie as K,wu as L,Ke as M,fn as N,Dc as O,rn as P,Kg as Q,or as R,Zn as S,Gg as T,Lh as U,ee as V,De as W,Zg as X,gn as Y,ru as Z,sr as _,ie as a,C0 as a0,Jn as a1,Yi as a2,Hc as a3,Wc as a4,yr as a5,Ms as a6,r_ as a7,Qg as a8,n_ as a9,sn as aA,lr as aB,cr as aC,Kn as aD,Bi as aE,_r as aF,gr as aG,xs as aH,$n as aI,On as aJ,Er as aK,qe as aL,e_ as aM,Xa as aN,qt as aO,zu as aP,Aa as aQ,Bc as aR,cc as aS,Ii as aT,zc as aU,oi as aV,ll as aW,Ha as aX,jn as aY,l_ as aZ,i_ as aa,s_ as ab,qg as ac,Ul as ad,Se as ae,M0 as af,Me as ag,pi as ah,w0 as ai,T0 as aj,ue as ak,Xg as al,Yg as am,Vc as an,jg as ao,A0 as ap,os as aq,Qe as ar,Wg as as,Gc as at,Jg as au,S0 as av,ur as aw,uo as ax,Uu as ay,zr as az,O as b,$g as c,uu as d,lu as e,Oa as f,Jt as g,Sr as h,Hi as i,ui as j,Pe as k,tn as l,Dn as m,so as n,wc as o,R0 as p,le as q,me as r,Au as s,Ru as t,Cu as u,Lu as v,vs as w,Le as x,Hg as y,Vg as z};
