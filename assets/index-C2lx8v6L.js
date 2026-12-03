(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="187",Gc=0,Po=1,Vc=2,us=1,Wc=2,hs=3,un=0,qt=1,Dt=2,zn=0,Bn=1,Mt=2,Do=3,Io=4,Xc=5,Un=100,qc=101,Yc=102,Kc=103,$c=104,Zc=200,Jc=201,Qc=202,jc=203,Gl=204,Vl=205,eh=206,th=207,ih=208,nh=209,sh=210,rh=211,ah=212,oh=213,lh=214,na=0,sa=1,ra=2,fs=3,aa=4,oa=5,la=6,ca=7,Wl=0,ch=1,hh=2,Ii=0,Xl=1,ql=2,Yl=3,Za=4,Kl=5,$l=6,Zl=7,Jl=300,Gn=301,ps=302,Sr=303,yr=304,ha=1e3,Di=1001,da=1002,It=1003,dh=1004,ys=1005,Zt=1006,br=1007,Ki=1008,jt=1009,Ql=1010,jl=1011,ms=1012,Ja=1013,bi=1014,pi=1015,Ei=1016,Qa=1017,ja=1018,Vn=1020,ec=35902,tc=35899,ic=1021,nc=1022,Si=1023,Qi=1026,$i=1027,eo=1028,to=1029,fn=1030,io=1031,no=1033,Qs=33776,js=33777,er=33778,tr=33779,ua=35840,fa=35841,pa=35842,ma=35843,ga=36196,xa=37492,_a=37496,va=37488,Ma=37489,nr=37490,Sa=37491,ya=37808,ba=37809,Ea=37810,wa=37811,Ta=37812,Aa=37813,Ra=37814,Ca=37815,La=37816,Pa=37817,Da=37818,Ia=37819,Na=37820,Ua=37821,Fa=36492,Oa=36494,za=36495,Ba=36283,ka=36284,sr=36285,Ha=36286,uh=3200,Ga=0,fh=1,Yi="",$t="srgb",rr="srgb-linear",ar="linear",it="srgb",Er=7680,ph=519,mh=512,gh=513,xh=514,sc=515,_h=516,vh=517,rc=518,ac=519,oc=35044,No="300 es",mi=2e3,gs=2001;function Mh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sh(){const s=or("canvas");return s.style.display="block",s}const Uo={};function lr(...s){const e="THREE."+s.shift();console.log(e,...s)}function lc(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=lc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Qe(...s){s=lc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function kn(...s){const e=s.join(" ");e in Uo||(Uo[e]=!0,Ie(...s))}function yh(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const bh={[na]:na,[ra]:la,[aa]:aa,[fs]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:fs};class pn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wr=Math.PI/180,Va=180/Math.PI;function mn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Eh(s,e){return(s%e+e)%e}function Tr(s,e,t){return(1-t)*s+t*e}function wh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cc(s,e){if(e.constructor===Float32Array)return s;const t=mr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function hc(s,e){if(e.constructor===Float32Array)return s;const t=mr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const go=class go{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};go.prototype.isVector2=!0;let Fe=go;class Xt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==m||h!==g){let f=c*u+l*m+h*g+d*_;f<0&&(u=-u,m=-m,g=-g,_=-_,f=-f);let p=1-o;if(f<.9995){const b=Math.acos(f),R=Math.sin(b);p=Math.sin(p*b)/R,o=Math.sin(o*b)/R,c=c*p+u*o,l=l*p+m*o,h=h*p+g*o,d=d*p+_*o}else{c=c*p+u*o,l=l*p+m*o,h=h*p+g*o,d=d*p+_*o;const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*m-l*u,e[t+1]=c*g+h*u+l*d-o*m,e[t+2]=l*g+h*m+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),u=c(i/2),m=c(n/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"YZX":this._x=u*h*d+l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d-u*m*g;break;case"XZY":this._x=u*h*d-l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d+u*m*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-n)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+l)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-n)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xo=class xo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ar.copy(this).projectOnVector(e),this.sub(Ar)}reflect(e){return this.sub(Ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xo.prototype.isVector3=!0;let w=xo;const Ar=new w,Fo=new Xt,_o=class _o{constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],m=i[5],g=i[8],_=n[0],f=n[3],p=n[6],b=n[1],R=n[4],E=n[7],A=n[2],T=n[5],x=n[8];return r[0]=a*_+o*b+c*A,r[3]=a*f+o*R+c*T,r[6]=a*p+o*E+c*x,r[1]=l*_+h*b+d*A,r[4]=l*f+h*R+d*T,r[7]=l*p+h*E+d*x,r[2]=u*_+m*b+g*A,r[5]=u*f+m*R+g*T,r[8]=u*p+m*E+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,m=l*r-a*c,g=t*d+i*u+n*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(n*l-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=u*_,e[4]=(h*t-n*c)*_,e[5]=(n*r-o*t)*_,e[6]=m*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rr.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rr.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_o.prototype.isMatrix3=!0;let Ue=_o;const Rr=new Ue,Oo=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zo=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Th(){const s={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[rr]:{primaries:e,whitePoint:i,transfer:ar,toXYZ:Oo,fromXYZ:zo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Oo,fromXYZ:zo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}const Ze=Th();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xn;class Ah{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xn===void 0&&(xn=or("canvas")),xn.width=e.width,xn.height=e.height;const n=xn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rh=0;class so{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Cr(n[a].image)):r.push(Cr(n[a]))}else r=Cr(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function Cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ah.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Ch=0;const Lr=new w;class Bt extends pn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=Di,n=Di,r=Zt,a=Ki,o=Si,c=jt,l=Bt.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=mn(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Jl;Bt.DEFAULT_ANISOTROPY=1;const vo=class vo{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],g=c[9],_=c[2],f=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(l+1)/2,E=(m+1)/2,A=(p+1)/2,T=(h+u)/4,x=(d+_)/4,S=(g+f)/4;return R>E&&R>A?R<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(R),n=T/i,r=x/i):E>A?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=T/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=x/r,n=S/r),this.set(i,n,r,t),this}let b=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vo.prototype.isVector4=!0;let pt=vo;class Lh extends pn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Bt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new so(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class dc extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ph extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pr=class pr{constructor(e,t,i,n,r,a,o,c,l,h,d,u,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,d,u,m,g,_,f)}set(e,t,i,n,r,a,o,c,l,h,d,u,m,g,_,f){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/_n.setFromMatrixColumn(e,0).length(),r=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,m=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,m=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,m=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,m=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-m,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,m=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*c,m=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dh,e,Ih)}lookAt(e,t,i){const n=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Bi.crossVectors(i,Jt),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Bi.crossVectors(i,Jt)),Bi.normalize(),bs.crossVectors(Jt,Bi),n[0]=Bi.x,n[4]=bs.x,n[8]=Jt.x,n[1]=Bi.y,n[5]=bs.y,n[9]=Jt.y,n[2]=Bi.z,n[6]=bs.z,n[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],m=i[13],g=i[2],_=i[6],f=i[10],p=i[14],b=i[3],R=i[7],E=i[11],A=i[15],T=n[0],x=n[4],S=n[8],D=n[12],L=n[1],I=n[5],F=n[9],V=n[13],N=n[2],z=n[6],W=n[10],B=n[14],te=n[3],q=n[7],Q=n[11],j=n[15];return r[0]=a*T+o*L+c*N+l*te,r[4]=a*x+o*I+c*z+l*q,r[8]=a*S+o*F+c*W+l*Q,r[12]=a*D+o*V+c*B+l*j,r[1]=h*T+d*L+u*N+m*te,r[5]=h*x+d*I+u*z+m*q,r[9]=h*S+d*F+u*W+m*Q,r[13]=h*D+d*V+u*B+m*j,r[2]=g*T+_*L+f*N+p*te,r[6]=g*x+_*I+f*z+p*q,r[10]=g*S+_*F+f*W+p*Q,r[14]=g*D+_*V+f*B+p*j,r[3]=b*T+R*L+E*N+A*te,r[7]=b*x+R*I+E*z+A*q,r[11]=b*S+R*F+E*W+A*Q,r[15]=b*D+R*V+E*B+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],m=e[14],g=e[3],_=e[7],f=e[11],p=e[15],b=c*m-l*u,R=o*m-l*d,E=o*u-c*d,A=a*m-l*h,T=a*u-c*h,x=a*d-o*h;return t*(_*b-f*R+p*E)-i*(g*b-f*A+p*T)+n*(g*R-_*A+p*x)-r*(g*E-_*T+f*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],m=e[11],g=e[12],_=e[13],f=e[14],p=e[15],b=t*o-i*a,R=t*c-n*a,E=t*l-r*a,A=i*c-n*o,T=i*l-r*o,x=n*l-r*c,S=h*_-d*g,D=h*f-u*g,L=h*p-m*g,I=d*f-u*_,F=d*p-m*_,V=u*p-m*f,N=b*V-R*F+E*I+A*L-T*D+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return e[0]=(o*V-c*F+l*I)*z,e[1]=(n*F-i*V-r*I)*z,e[2]=(_*x-f*T+p*A)*z,e[3]=(u*T-d*x-m*A)*z,e[4]=(c*L-a*V-l*D)*z,e[5]=(t*V-n*L+r*D)*z,e[6]=(f*E-g*x-p*R)*z,e[7]=(h*x-u*E+m*R)*z,e[8]=(a*F-o*L+l*S)*z,e[9]=(i*L-t*F-r*S)*z,e[10]=(g*T-_*E+p*b)*z,e[11]=(d*E-h*T-m*b)*z,e[12]=(o*D-a*I-c*S)*z,e[13]=(t*I-i*D+n*S)*z,e[14]=(_*R-g*A-f*b)*z,e[15]=(h*A-d*R+u*b)*z,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,m=r*h,g=r*d,_=a*h,f=a*d,p=o*d,b=c*l,R=c*h,E=c*d,A=i.x,T=i.y,x=i.z;return n[0]=(1-(_+p))*A,n[1]=(m+E)*A,n[2]=(g-R)*A,n[3]=0,n[4]=(m-E)*T,n[5]=(1-(u+p))*T,n[6]=(f+b)*T,n[7]=0,n[8]=(g+R)*x,n[9]=(f-b)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_n.set(n[0],n[1],n[2]).length();const o=_n.set(n[4],n[5],n[6]).length(),c=_n.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ci.copy(this);const l=1/a,h=1/o,d=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,n,r,a,o=mi,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),m=(i+n)/(i-n);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===mi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===gs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=mi,c=!1){const l=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),m=-(i+n)/(i-n);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===mi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===gs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pr.prototype.isMatrix4=!0;let ke=pr;const _n=new w,ci=new ke,Dh=new w(0,0,0),Ih=new w(1,1,1),Bi=new w,bs=new w,Jt=new w,Bo=new ke,ko=new Xt;class Yt{constructor(e=0,t=0,i=0,n=Yt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],m=n[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ko.setFromEuler(this),this.setFromQuaternion(ko,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yt.DEFAULT_ORDER="XYZ";class ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nh=0;const Ho=new w,vn=new Xt,Ti=new ke,Es=new w,Jn=new w,Uh=new w,Fh=new Xt,Go=new w(1,0,0),Vo=new w(0,1,0),Wo=new w(0,0,1),Xo={type:"added"},Oh={type:"removed"},Mn={type:"childadded",child:null},Pr={type:"childremoved",child:null};class St extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new w,t=new Yt,i=new Xt,n=new w(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ue}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(Go,e)}rotateY(e){return this.rotateOnAxis(Vo,e)}rotateZ(e){return this.rotateOnAxis(Wo,e)}translateOnAxis(e,t){return Ho.copy(e).applyQuaternion(this.quaternion),this.position.add(Ho.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Go,e)}translateY(e){return this.translateOnAxis(Vo,e)}translateZ(e){return this.translateOnAxis(Wo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Es.copy(e):Es.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Jn,Es,this.up):Ti.lookAt(Es,Jn,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),vn.setFromRotationMatrix(Ti),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xo),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oh),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xo),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,e,Uh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,Fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}St.DEFAULT_UP=new w(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zh={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,i),p=this._getHandJoint(l,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ir(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ie{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=Eh(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ir(a,r,e+1/3),this.g=Ir(a,r,e),this.b=Ir(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=uc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Ze.workingToColorSpace(Ot.copy(this),e),Math.round($e(Ot.r*255,0,255))*65536+Math.round($e(Ot.g*255,0,255))*256+Math.round($e(Ot.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ot.copy(this),t);const i=Ot.r,n=Ot.g,r=Ot.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=$t){Ze.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,n=Ot.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(ws);const i=Tr(ki.h,ws.h,t),n=Tr(ki.s,ws.s,t),r=Tr(ki.l,ws.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new ie;ie.NAMES=uc;class ao{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(e),this.density=t}clone(){return new ao(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bh extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hi=new w,Ai=new w,Nr=new w,Ri=new w,Sn=new w,yn=new w,qo=new w,Ur=new w,Fr=new w,Or=new w,zr=new pt,Br=new pt,kr=new pt;class oi{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){hi.subVectors(n,t),Ai.subVectors(i,t),Nr.subVectors(e,t);const a=hi.dot(hi),o=hi.dot(Ai),c=hi.dot(Nr),l=Ai.dot(Ai),h=Ai.dot(Nr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(e,t,i,n,r,a){return zr.setScalar(0),Br.setScalar(0),kr.setScalar(0),zr.fromBufferAttribute(e,t),Br.fromBufferAttribute(e,i),kr.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(zr,r.x),a.addScaledVector(Br,r.y),a.addScaledVector(kr,r.z),a}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Ai.subVectors(e,t),hi.cross(Ai).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),hi.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;Sn.subVectors(n,i),yn.subVectors(r,i),Ur.subVectors(e,i);const c=Sn.dot(Ur),l=yn.dot(Ur);if(c<=0&&l<=0)return t.copy(i);Fr.subVectors(e,n);const h=Sn.dot(Fr),d=yn.dot(Fr);if(h>=0&&d<=h)return t.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(Sn,a);Or.subVectors(e,r);const m=Sn.dot(Or),g=yn.dot(Or);if(g>=0&&m<=g)return t.copy(r);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(yn,o);const f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return qo.subVectors(r,n),o=(d-h)/(d-h+(m-g)),t.copy(n).addScaledVector(qo,o);const p=1/(f+_+u);return a=_*p,o=u*p,t.copy(i).addScaledVector(Sn,a).addScaledVector(yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gi{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ts.copy(i.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qn),As.subVectors(this.max,Qn),bn.subVectors(e.a,Qn),En.subVectors(e.b,Qn),wn.subVectors(e.c,Qn),Hi.subVectors(En,bn),Gi.subVectors(wn,En),rn.subVectors(bn,wn);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-rn.z,rn.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,rn.z,0,-rn.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-rn.y,rn.x,0];return!Hr(t,bn,En,wn,As)||(t=[1,0,0,0,1,0,0,0,1],!Hr(t,bn,En,wn,As))?!1:(Rs.crossVectors(Hi,Gi),t=[Rs.x,Rs.y,Rs.z],Hr(t,bn,En,wn,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new w,new w,new w,new w,new w,new w,new w,new w],di=new w,Ts=new gi,bn=new w,En=new w,wn=new w,Hi=new w,Gi=new w,rn=new w,Qn=new w,As=new w,Rs=new w,an=new w;function Hr(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){an.fromArray(s,r);const o=n.x*Math.abs(an.x)+n.y*Math.abs(an.y)+n.z*Math.abs(an.z),c=e.dot(an),l=t.dot(an),h=i.dot(an);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const vt=new w,Cs=new Fe;let kh=0;class Ui extends pn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?mr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):hc(e,this.array)}}class fc extends Ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class pc extends Ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends Ui{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Hh=new gi,jn=new w,Gr=new w;class Kn{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hh.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jn.subVectors(e,this.center);const t=jn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(jn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jn.copy(e.center).add(Gr)),this.expandByPoint(jn.copy(e.center).sub(Gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gh=0;const si=new ke,Vr=new St,Tn=new w,Qt=new gi,es=new gi,Ct=new w;class kt extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?pc:fc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Qt.min,es.min),Qt.expandByPoint(Ct),Ct.addVectors(Qt.max,es.max),Qt.expandByPoint(Ct)):(Qt.expandByPoint(es.min),Qt.expandByPoint(es.max))}Qt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Tn.fromBufferAttribute(e,l),Ct.add(Tn)),n=Math.max(n,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new w,c[D]=new w;const h=new w,d=new w,u=new w,m=new Fe,g=new Fe,_=new Fe,f=new w,p=new w;function b(D,L,I){l[D]=l[L]=l[I]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,I),m.fromBufferAttribute(r,D),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(m),_.sub(m);const F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[D].add(f),o[L].add(f),o[I].add(f),c[D].add(p),c[L].add(p),c[I].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,L=R.length;D<L;++D){const I=R[D],F=I.start,V=I.count;for(let N=F,z=F+V;N<z;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new w,A=new w,T=new w,x=new w;function S(D){T.fromBufferAttribute(n,D),x.copy(T);const L=o[D];E.copy(L),E.sub(T.multiplyScalar(T.dot(L))).normalize(),A.crossVectors(x,L);const F=A.dot(c[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,F)}for(let D=0,L=i.count;D<L;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const n=new w,r=new w,a=new w,o=new w,c=new w,l=new w,h=new w,d=new w;if(e)for(let u=0,m=e.count;u<m;u+=3){const g=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let m=0,g=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[m++]}return new Ui(u,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],m=e(u,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yo(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=mn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Gt=new w;class cr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?mr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Ui(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):hc(e,this.data.array)}}const Wr=new w,Wh=new w,Xh=new Ue;class qi{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Wr.subVectors(i,t).cross(Wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Wr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xh.getNormalMatrix(e),n=this.coplanarPoint(Wr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qh=0;class gn extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Bn,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fi extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let An;const ts=new w,Rn=new w,Cn=new w,Ln=new Fe,is=new Fe,mc=new ke,Ls=new w,ns=new w,Ps=new w,Ko=new Fe,Xr=new Fe,$o=new Fe;class Zi extends St{constructor(e=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",An===void 0){An=new kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vh(t,5);An.setIndex([0,1,2,0,2,3]),An.setAttribute("position",new cr(i,3,0,!1)),An.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=An,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),mc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Cn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Ds(Ls.set(-.5,-.5,0),Cn,a,Rn,n,r),Ds(ns.set(.5,-.5,0),Cn,a,Rn,n,r),Ds(Ps.set(.5,.5,0),Cn,a,Rn,n,r),Ko.set(0,0),Xr.set(1,0),$o.set(1,1);let o=e.ray.intersectTriangle(Ls,ns,Ps,!1,ts);if(o===null&&(Ds(ns.set(-.5,.5,0),Cn,a,Rn,n,r),Xr.set(0,1),o=e.ray.intersectTriangle(Ls,Ps,ns,!1,ts),o===null))return;const c=e.ray.origin.distanceTo(ts);c<e.near||c>e.far||t.push({distance:c,point:ts.clone(),uv:oi.getInterpolation(ts,Ls,ns,Ps,Ko,Xr,$o,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ds(s,e,t,i,n,r){Ln.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(is.x=r*Ln.x-n*Ln.y,is.y=n*Ln.x+r*Ln.y):is.copy(Ln),s.copy(e),s.x+=is.x,s.y+=is.y,s.applyMatrix4(mc)}const Li=new w,qr=new w,Is=new w,Ns=new w;class oo{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){qr.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(qr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=Ns.dot(this.direction),c=-Ns.dot(Is),l=Ns.lengthSq(),h=Math.abs(1-a*a);let d,u,m,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(qr).addScaledVector(Is,u),m}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);const i=Li.dot(this.direction),n=Li.dot(Li)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,n,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,p=i.x-a.x,b=i.y-a.y,R=i.z-a.z,E=Math.abs(c),A=Math.abs(l),T=Math.abs(h);let x,S,D,L,I,F,V,N,z,W,B,te;if(E>=A&&E>=T?(D=c,F=d,z=g,te=p,c>=0?(x=l,S=h,L=u,I=m,V=_,N=f,W=b,B=R):(x=h,S=l,L=m,I=u,V=f,N=_,W=R,B=b)):A>=T?(D=l,F=u,z=_,te=b,l>=0?(x=h,S=c,L=m,I=d,V=f,N=g,W=R,B=p):(x=c,S=h,L=d,I=m,V=g,N=f,W=p,B=R)):(D=h,F=m,z=f,te=R,h>=0?(x=c,S=l,L=d,I=u,V=g,N=_,W=p,B=b):(x=l,S=c,L=u,I=d,V=_,N=g,W=b,B=p)),D===0)return null;const q=x/D,Q=S/D,j=1/D,me=L-q*F,Te=I-Q*F,Y=V-q*z,fe=N-Q*z,Se=W-q*te,Ce=B-Q*te,_e=Se*fe-Ce*Y,ze=me*Ce-Te*Se,xt=Y*Te-fe*me;if(n){if(_e<0||ze<0||xt<0)return null}else if((_e<0||ze<0||xt<0)&&(_e>0||ze>0||xt>0))return null;const Pe=_e+ze+xt;if(Pe===0)return null;const et=j*(_e*F+ze*z+xt*te);return(Pe>0?et<0:et>0)?null:this.at(et/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zo=new ke,on=new oo,Us=new Kn,Jo=new w,Fs=new w,Os=new w,zs=new w,Yr=new w,Bs=new w,Qo=new w,ks=new w;class Be extends St{constructor(e=new kt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Yr.fromBufferAttribute(d,e),a?Bs.addScaledVector(Yr,h):Bs.addScaledVector(Yr.sub(t),h))}t.add(Bs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(r),on.copy(e.ray).recast(e.near),!(Us.containsPoint(on.origin)===!1&&(on.intersectSphere(Us,Jo)===null||on.origin.distanceToSquared(Jo)>(e.far-e.near)**2))&&(Zo.copy(r).invert(),on.copy(e.ray).applyMatrix4(Zo),!(i.boundingBox!==null&&on.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,on)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=a[f.materialIndex],b=Math.max(f.start,m.start),R=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let E=b,A=R;E<A;E+=3){const T=o.getX(E),x=o.getX(E+1),S=o.getX(E+2);n=Hs(this,p,e,i,l,h,d,T,x,S),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const b=o.getX(f),R=o.getX(f+1),E=o.getX(f+2);n=Hs(this,a,e,i,l,h,d,b,R,E),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=a[f.materialIndex],b=Math.max(f.start,m.start),R=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let E=b,A=R;E<A;E+=3){const T=E,x=E+1,S=E+2;n=Hs(this,p,e,i,l,h,d,T,x,S),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const b=f,R=f+1,E=f+2;n=Hs(this,a,e,i,l,h,d,b,R,E),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}}function Yh(s,e,t,i,n,r,a,o){let c;if(e.side===qt?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,e.side===un,o),c===null)return null;ks.copy(o),ks.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ks);return l<t.near||l>t.far?null:{distance:l,point:ks.clone(),object:s}}function Hs(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,Fs),s.getVertexPosition(c,Os),s.getVertexPosition(l,zs);const h=Yh(s,e,t,i,Fs,Os,zs,Qo);if(h){const d=new w;oi.getBarycoord(Qo,Fs,Os,zs,d),n&&(h.uv=oi.getInterpolatedAttribute(n,o,c,l,d,new Fe)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,c,l,d,new Fe)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,c,l,d,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new w,materialIndex:0};oi.getNormal(Fs,Os,zs,u.normal),h.face=u,h.barycoord=d}return h}class gc extends Bt{constructor(e=null,t=1,i=1,n,r,a,o,c,l=It,h=It,d,u){super(null,a,o,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jo extends Ui{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pn=new ke,el=new ke,Gs=[],tl=new gi,Kh=new ke,ss=new Be,rs=new Kn;class fi extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Kh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pn),tl.copy(e.boundingBox).applyMatrix4(Pn),this.boundingBox.union(tl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pn),rs.copy(e.boundingSphere).applyMatrix4(Pn),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(i),e.ray.intersectsSphere(rs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Pn),el.multiplyMatrices(i,Pn),ss.matrixWorld=el,ss.raycast(e,Gs);for(let a=0,o=Gs.length;a<o;a++){const c=Gs[a];c.instanceId=r,c.object=this,t.push(c)}Gs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(n*this.count),n,this.count,eo,pi));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ln=new Kn,$h=new Fe(.5,.5),Vs=new w;class xs{constructor(e=new qi,t=new qi,i=new qi,n=new qi,r=new qi,a=new qi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){const n=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],_=r[9],f=r[10],p=r[11],b=r[12],R=r[13],E=r[14],A=r[15];if(n[0].setComponents(l-a,m-h,p-g,A-b).normalize(),n[1].setComponents(l+a,m+h,p+g,A+b).normalize(),n[2].setComponents(l+o,m+d,p+_,A+R).normalize(),n[3].setComponents(l-o,m-d,p-_,A-R).normalize(),i)n[4].setComponents(c,u,f,E).normalize(),n[5].setComponents(l-c,m-u,p-f,A-E).normalize();else if(n[4].setComponents(l-c,m-u,p-f,A-E).normalize(),t===mi)n[5].setComponents(l+c,m+u,p+f,A+E).normalize();else if(t===gs)n[5].setComponents(c,u,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ln.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ln.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ln)}intersectsSprite(e){ln.center.set(0,0,0);const t=$h.distanceTo(e.center);return ln.radius=.7071067811865476+t,ln.applyMatrix4(e.matrixWorld),this.intersectsSphere(ln)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Vs.x=n.normal.x>0?e.max.x:e.min.x,Vs.y=n.normal.y>0?e.max.y:e.min.y,Vs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const il=new ke;class lo{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const r=t[n];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new xs),i[n].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new xs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new lo().copy(this)}}class Wa extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hr=new w,dr=new w,nl=new ke,as=new oo,Ws=new Kn,Kr=new w,sl=new w;class rl extends St{constructor(e=new kt,t=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)hr.fromBufferAttribute(t,n-1),dr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=hr.distanceTo(dr);e.setAttribute("lineDistance",new rt(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(n),Ws.radius+=r,e.ray.intersectsSphere(Ws)===!1)return;nl.copy(n).invert(),as.copy(e.ray).applyMatrix4(nl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=l){const p=h.getX(_),b=h.getX(_+1),R=Xs(this,e,as,c,p,b,_);R&&t.push(R)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(m),p=Xs(this,e,as,c,_,f,g-1);p&&t.push(p)}}else{const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=l){const p=Xs(this,e,as,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Xs(this,e,as,c,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xs(s,e,t,i,n,r,a){const o=s.geometry.attributes.position;if(hr.fromBufferAttribute(o,n),dr.fromBufferAttribute(o,r),t.distanceSqToSegment(hr,dr,Kr,sl)>i)return;Kr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Kr);if(!(l<e.near||l>e.far))return{distance:l,point:sl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}class xc extends Bt{constructor(e=[],t=Gn,i,n,r,a,o,c,l,h){super(e,t,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zh extends Bt{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn extends Bt{constructor(e,t,i=bi,n,r,a,o=It,c=It,l,h=Qi,d=1){if(h!==Qi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _c extends Wn{constructor(e,t=bi,i=Gn,n,r,a=It,o=It,c,l=Qi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vc extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nt extends kt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(_,f,p,b,R,E,A,T,x,S,D){const L=E/x,I=A/S,F=E/2,V=A/2,N=T/2,z=x+1,W=S+1;let B=0,te=0;const q=new w;for(let Q=0;Q<W;Q++){const j=Q*I-V;for(let me=0;me<z;me++){const Te=me*L-F;q[_]=Te*b,q[f]=j*R,q[p]=N,l.push(q.x,q.y,q.z),q[_]=0,q[f]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(me/x),d.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<x;j++){const me=u+j+z*Q,Te=u+j+z*(Q+1),Y=u+(j+1)+z*(Q+1),fe=u+(j+1)+z*Q;c.push(me,Te,fe),c.push(Te,Y,fe),te+=6}o.addGroup(m,te,D),m+=te,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class co extends kt{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,m=2*d+u,g=i*2+r,_=n+1,f=new w,p=new w;for(let b=0;b<=g;b++){let R=0,E=0,A=0,T=0;if(b<=i){const D=b/i,L=D*Math.PI/2;E=-h-e*Math.cos(L),A=e*Math.sin(L),T=-e*Math.cos(L),R=D*d}else if(b<=i+r){const D=(b-i)/r;E=-h+D*t,A=e,T=0,R=d+D*u}else{const D=(b-i-r)/i,L=D*Math.PI/2;E=h+e*Math.sin(L),A=e*Math.cos(L),T=e*Math.sin(L),R=d+u+D*d}const x=Math.max(0,Math.min(1,R/m));let S=0;b===0?S=.5/n:b===g&&(S=-.5/n);for(let D=0;D<=n;D++){const L=D/n,I=L*Math.PI*2,F=Math.sin(I),V=Math.cos(I);p.x=-A*V,p.y=E,p.z=A*F,o.push(p.x,p.y,p.z),f.set(-A*V,T,A*F),f.normalize(),c.push(f.x,f.y,f.z),l.push(L+S,x)}if(b>0){const D=(b-1)*_;for(let L=0;L<n;L++){const I=D+L,F=D+L+1,V=b*_+L,N=b*_+L+1;a.push(I,F,V),a.push(F,N,V)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class On extends kt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new w,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const m=i+d/t*n;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ji extends kt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),r=Math.floor(r);const h=[],d=[],u=[],m=[];let g=0;const _=[],f=i/2;let p=0;b(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(m,2));function b(){const E=new w,A=new w;let T=0;const x=(t-e)/i;for(let S=0;S<=r;S++){const D=[],L=S/r,I=L*(t-e)+e;for(let F=0;F<=n;F++){const V=F/n,N=V*c+o,z=Math.sin(N),W=Math.cos(N);A.x=I*z,A.y=-L*i+f,A.z=I*W,d.push(A.x,A.y,A.z),E.set(z,x,W).normalize(),u.push(E.x,E.y,E.z),m.push(V,1-L),D.push(g++)}_.push(D)}for(let S=0;S<n;S++)for(let D=0;D<r;D++){const L=_[D][S],I=_[D+1][S],F=_[D+1][S+1],V=_[D][S+1];(e>0||D!==0)&&(h.push(L,I,V),T+=3),(t>0||D!==r-1)&&(h.push(I,F,V),T+=3)}l.addGroup(p,T,0),p+=T}function R(E){const A=g,T=new Fe,x=new w;let S=0;const D=E===!0?e:t,L=E===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,f*L,0),u.push(0,L,0),m.push(.5,.5),g++;const I=g;for(let F=0;F<=n;F++){const N=F/n*c+o,z=Math.cos(N),W=Math.sin(N);x.x=D*W,x.y=f*L,x.z=D*z,d.push(x.x,x.y,x.z),u.push(0,L,0),T.x=z*.5+.5,T.y=W*.5*L+.5,m.push(T.x,T.y),g++}for(let F=0;F<n;F++){const V=A+F,N=I+F;E===!0?h.push(N,N+1,V):h.push(N+1,N,V),S+=3}l.addGroup(p,S,E===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gr extends Ji{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new gr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends kt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){const b=p*u-a;for(let R=0;R<l;R++){const E=R*d-r;g.push(E,-b,0),_.push(0,0,1),f.push(R/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){const R=b+l*p,E=b+l*(p+1),A=b+1+l*(p+1),T=b+1+l*p;m.push(R,E,T),m.push(E,A,T)}this.setIndex(m),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xn extends kt{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],c=[],l=[],h=[];let d=e;const u=(t-e)/n,m=new w,g=new Fe;for(let _=0;_<=n;_++){for(let f=0;f<=i;f++){const p=r+f/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){const f=_*(i+1);for(let p=0;p<i;p++){const b=p+f,R=b,E=b+i+1,A=b+i+2,T=b+1;o.push(R,E,T),o.push(E,A,T)}}this.setIndex(o),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ji extends kt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new w,u=new w,m=[],g=[],_=[],f=[];for(let p=0;p<=i;p++){const b=[],R=p/i,E=a+R*o,A=e*Math.cos(E),T=Math.sqrt(e*e-A*A);let x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const D=S/t,L=n+D*r;d.x=-T*Math.cos(L),d.y=A,d.z=T*Math.sin(L),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(D+x,1-R),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const R=h[p][b+1],E=h[p][b],A=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&m.push(R,E,T),(p!==i-1||c<Math.PI)&&m.push(E,A,T)}this.setIndex(m),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ho extends kt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const c=[],l=[],h=[],d=[],u=new w,m=new w,g=new w;for(let _=0;_<=i;_++){const f=a+_/i*o;for(let p=0;p<=n;p++){const b=p/n*r;m.x=(e+t*Math.cos(f))*Math.cos(b),m.y=(e+t*Math.cos(f))*Math.sin(b),m.z=t*Math.sin(f),l.push(m.x,m.y,m.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(m,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=n;f++){const p=(n+1)*_+f-1,b=(n+1)*(_-1)+f-1,R=(n+1)*(_-1)+f,E=(n+1)*_+f;c.push(p,b,E),c.push(b,R,E)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function qn(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(al(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(al(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Wt(s){const e={};for(let t=0;t<s.length;t++){const i=qn(s[t]);for(const n in i)e[n]=i[n]}return e}function al(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jh(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Mc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Qh={clone:qn,merge:Wt};var jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qn(e.uniforms),this.uniformsGroups=Jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new ie().setHex(n.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(n.value);break;case"v3":this.uniforms[i].value=new w().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class td extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class id extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nd extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sd extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uo extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class rd extends uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $r=new ke,ol=new w,ll=new w;class Sc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ol.setFromMatrixPosition(e.matrixWorld),t.position.copy(ol),ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ll),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){$r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($r,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply($r)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qs=new w,Ys=new Xt,_i=new w;class yc extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qs,Ys,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(qs,Ys,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new w,cl=new Fe,hl=new Fe;class ai extends yc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,cl,hl),t.subVectors(hl,cl)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ad extends Sc{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class Zr extends uo{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bc extends yc{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class od extends Sc{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dl extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Dn=-90,In=1;class Xa extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ai(Dn,In,e,t);n.layers=this.layers,this.add(n);const r=new ai(Dn,In,e,t);r.layers=this.layers,this.add(r);const a=new ai(Dn,In,e,t);a.layers=this.layers,this.add(a);const o=new ai(Dn,In,e,t);o.layers=this.layers,this.add(o);const c=new ai(Dn,In,e,t);c.layers=this.layers,this.add(c);const l=new ai(Dn,In,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ld extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ul=new ke;class fo{constructor(e,t,i=0,n=1/0){this.ray=new oo(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ul.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ul),this}intersectObject(e,t=!0,i=[]){return qa(e,this,i,t),i.sort(fl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)qa(e[n],this,i,t);return i.sort(fl),i}}function fl(s,e){return s.distance-e.distance}function qa(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)qa(r[a],e,t,!0)}}function pl(s,e,t,i){const n=cd(i);switch(t){case ic:return s*e;case eo:return s*e/n.components*n.byteLength;case to:return s*e/n.components*n.byteLength;case fn:return s*e*2/n.components*n.byteLength;case io:return s*e*2/n.components*n.byteLength;case nc:return s*e*3/n.components*n.byteLength;case Si:return s*e*4/n.components*n.byteLength;case no:return s*e*4/n.components*n.byteLength;case Qs:case js:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(s,16)*Math.max(e,8)/4;case ua:case pa:return Math.max(s,8)*Math.max(e,8)/2;case ga:case xa:case va:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _a:case nr:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Oa:case za:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ba:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sr:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cd(s){switch(s){case jt:case Ql:return{byteLength:1,components:1};case ms:case jl:case Ei:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case bi:case Ja:case pi:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ec(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function hd(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iu=`#ifdef USE_ENVMAP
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
#endif`,nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ou=`PhysicalMaterial material;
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
#endif`,lu=`uniform sampler2D dfgLUT;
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
}`,cu=`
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eu=`#if defined( USE_MORPHCOLORS )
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
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,Au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iu=`#ifdef USE_NORMALMAP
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
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ku=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
}`,Zu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rf=`#ifdef USE_TRANSMISSION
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
#endif`,af=`#ifdef USE_TRANSMISSION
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uf=`uniform sampler2D t2D;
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
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pf=`uniform float backgroundBlurriness;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`#include <common>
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
}`,_f=`#if DEPTH_PACKING == 3200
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
}`,vf=`#define DISTANCE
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
}`,Mf=`#define DISTANCE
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Af=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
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
}`,Cf=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Pf=`#define NORMAL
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
}`,Df=`#define NORMAL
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
}`,If=`#define PHONG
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
}`,Nf=`#define PHONG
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
}`,Uf=`#define STANDARD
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
}`,Ff=`#define STANDARD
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
}`,Of=`#define TOON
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
}`,zf=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Gf=`uniform vec3 color;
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
}`,Vf=`uniform float rotation;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:dd,alphahash_pars_fragment:ud,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:xd,aomap_pars_fragment:_d,batching_pars_vertex:vd,batching_vertex:Md,begin_vertex:Sd,beginnormal_vertex:yd,bsdfs:bd,iridescence_fragment:Ed,bumpmap_pars_fragment:wd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Ld,color_pars_fragment:Pd,color_pars_vertex:Dd,color_vertex:Id,common:Nd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:zd,emissivemap_pars_fragment:Bd,colorspace_fragment:kd,colorspace_pars_fragment:Hd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:iu,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:Kd,fog_fragment:$d,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:eu,lights_pars_begin:tu,lights_toon_fragment:nu,lights_toon_pars_fragment:su,lights_phong_fragment:ru,lights_phong_pars_fragment:au,lights_physical_fragment:ou,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:hu,lights_fragment_end:du,lightprobes_pars_fragment:uu,logdepthbuf_fragment:fu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:gu,map_fragment:xu,map_pars_fragment:_u,map_particle_fragment:vu,map_particle_pars_fragment:Mu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:yu,morphinstance_vertex:bu,morphcolor_vertex:Eu,morphnormal_vertex:wu,morphtarget_pars_vertex:Tu,morphtarget_vertex:Au,normal_fragment_begin:Ru,normal_fragment_maps:Cu,normal_pars_fragment:Lu,normal_pars_vertex:Pu,normal_vertex:Du,normalmap_pars_fragment:Iu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:Uu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Ou,opaque_fragment:zu,packing:Bu,premultiplied_alpha_fragment:ku,project_vertex:Hu,dithering_fragment:Gu,dithering_pars_fragment:Vu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:qu,shadowmap_pars_vertex:Yu,shadowmap_vertex:Ku,shadowmask_pars_fragment:$u,skinbase_vertex:Zu,skinning_pars_vertex:Ju,skinning_vertex:Qu,skinnormal_vertex:ju,specularmap_fragment:ef,specularmap_pars_fragment:tf,tonemapping_fragment:nf,tonemapping_pars_fragment:sf,transmission_fragment:rf,transmission_pars_fragment:af,uv_pars_fragment:of,uv_pars_vertex:lf,uv_vertex:cf,worldpos_vertex:hf,background_vert:df,background_frag:uf,backgroundCube_vert:ff,backgroundCube_frag:pf,cube_vert:mf,cube_frag:gf,depth_vert:xf,depth_frag:_f,distance_vert:vf,distance_frag:Mf,equirect_vert:Sf,equirect_frag:yf,linedashed_vert:bf,linedashed_frag:Ef,meshbasic_vert:wf,meshbasic_frag:Tf,meshlambert_vert:Af,meshlambert_frag:Rf,meshmatcap_vert:Cf,meshmatcap_frag:Lf,meshnormal_vert:Pf,meshnormal_frag:Df,meshphong_vert:If,meshphong_frag:Nf,meshphysical_vert:Uf,meshphysical_frag:Ff,meshtoon_vert:Of,meshtoon_frag:zf,points_vert:Bf,points_frag:kf,shadow_vert:Hf,shadow_frag:Gf,sprite_vert:Vf,sprite_frag:Wf},xe={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Mi={basic:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Wt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Wt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Wt([xe.points,xe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Wt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Wt([xe.common,xe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Wt([xe.sprite,xe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Wt([xe.common,xe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Wt([xe.lights,xe.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Mi.physical={uniforms:Wt([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Ks={r:0,b:0,g:0},Xf=new ke,wc=new Ue;wc.set(-1,0,0,0,1,0,0,0,1);function qf(s,e,t,i,n,r){const a=new ie(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function m(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){const E=b.backgroundBlurriness>0;R=e.get(R,E)}return R}function g(b){let R=!1;const E=m(b);E===null?f(a,o):E&&E.isColor&&(f(E,1),R=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(b,R){const E=m(R);E&&E.isCubeTexture?(l===void 0&&(l=new Be(new nt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:qn(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xf.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wc),l.material.toneMapped=Ze.getTransfer(E.colorSpace)!==it,(h!==E||d!==E.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Be(new _s(2,2),new en({name:"BackgroundMaterial",uniforms:qn(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(E.colorSpace)!==it,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,R){b.getRGB(Ks,Mc(s)),t.buffers.color.setClear(Ks.r,Ks.g,Ks.b,R,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,R=1){a.set(b),o=R,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:g,addToRenderList:_,dispose:p}}function Yf(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(I,F,V,N,z){let W=!1;const B=d(I,N,V,F);r!==B&&(r=B,l(r.object)),W=m(I,N,V,z),W&&g(I,N,V,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,E(I,F,V,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,F,V,N){const z=N.wireframe===!0;let W=i[F.id];W===void 0&&(W={},i[F.id]=W);const B=I.isInstancedMesh===!0?I.id:0;let te=W[B];te===void 0&&(te={},W[B]=te);let q=te[V.id];q===void 0&&(q={},te[V.id]=q);let Q=q[z];return Q===void 0&&(Q=u(c()),q[z]=Q),Q}function u(I){const F=[],V=[],N=[];for(let z=0;z<t;z++)F[z]=0,V[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,F,V,N){const z=r.attributes,W=F.attributes;let B=0;const te=V.getAttributes();for(const q in te)if(te[q].location>=0){const j=z[q];let me=W[q];if(me===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(me=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(me=I.instanceColor)),j===void 0||j.attribute!==me||me&&j.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(I,F,V,N){const z={},W=F.attributes;let B=0;const te=V.getAttributes();for(const q in te)if(te[q].location>=0){let j=W[q];j===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));const me={};me.attribute=j,j&&j.data&&(me.data=j.data),z[q]=me,B++}r.attributes=z,r.attributesNum=B,r.index=N}function _(){const I=r.newAttributes;for(let F=0,V=I.length;F<V;F++)I[F]=0}function f(I){p(I,0)}function p(I,F){const V=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;V[I]=1,N[I]===0&&(s.enableVertexAttribArray(I),N[I]=1),z[I]!==F&&(s.vertexAttribDivisor(I,F),z[I]=F)}function b(){const I=r.newAttributes,F=r.enabledAttributes;for(let V=0,N=F.length;V<N;V++)F[V]!==I[V]&&(s.disableVertexAttribArray(V),F[V]=0)}function R(I,F,V,N,z,W,B){B===!0?s.vertexAttribIPointer(I,F,V,z,W):s.vertexAttribPointer(I,F,V,N,z,W)}function E(I,F,V,N){_();const z=N.attributes,W=V.getAttributes(),B=F.defaultAttributeValues;for(const te in W){const q=W[te];if(q.location>=0){let Q=z[te];if(Q===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){const j=Q.normalized,me=Q.itemSize,Te=e.get(Q);if(Te===void 0)continue;const Y=Te.buffer,fe=Te.type,Se=Te.bytesPerElement,Ce=fe===s.INT||fe===s.UNSIGNED_INT||Q.gpuType===Ja;if(Q.isInterleavedBufferAttribute){const _e=Q.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,xt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Pe=0;Pe<q.locationSize;Pe++)p(q.location+Pe,_e.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Pe=0;Pe<q.locationSize;Pe++)f(q.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Pe=0;Pe<q.locationSize;Pe++)R(q.location+Pe,me/q.locationSize,fe,j,ze*Se,(xt+me/q.locationSize*Pe)*Se,Ce)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<q.locationSize;_e++)p(q.location+_e,Q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<q.locationSize;_e++)f(q.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let _e=0;_e<q.locationSize;_e++)R(q.location+_e,me/q.locationSize,fe,j,me*Se,me/q.locationSize*_e*Se,Ce)}}else if(B!==void 0){const j=B[te];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(q.location,j);break;case 3:s.vertexAttrib3fv(q.location,j);break;case 4:s.vertexAttrib4fv(q.location,j);break;default:s.vertexAttrib1fv(q.location,j)}}}}b()}function A(){D();for(const I in i){const F=i[I];for(const V in F){const N=F[V];for(const z in N){const W=N[z];for(const B in W)h(W[B].object),delete W[B];delete N[z]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const V in F){const N=F[V];for(const z in N){const W=N[z];for(const B in W)h(W[B].object),delete W[B];delete N[z]}}delete i[I.id]}function x(I){for(const F in i){const V=i[F];for(const N in V){const z=V[N];if(z[I.id]===void 0)continue;const W=z[I.id];for(const B in W)h(W[B].object),delete W[B];delete z[I.id]}}}function S(I){for(const F in i){const V=i[F],N=I.isInstancedMesh===!0?I.id:0,z=V[N];if(z!==void 0){for(const W in z){const B=z[W];for(const te in B)h(B[te].object),delete B[te];delete z[W]}delete V[N],Object.keys(V).length===0&&delete i[F]}}}function D(){L(),a=!0,r!==n&&(r=n,l(r.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:b}}function Kf(s,e,t){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $f(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Si&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jt&&x!==pi&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:E,maxSamples:A,samples:T}}function Zf(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new qi,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||n;return n=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!f)r?h(null):l();else{const b=r?0:i,R=b*4;let E=p.clippingState||null;c.value=E,E=h(g,u,R,m);for(let A=0;A!==R;++A)E[A]=t[A];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,m,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=c.value,g!==!0||f===null){const p=m+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let R=0,E=m;R!==_;++R,E+=4)a.copy(d[R]).applyMatrix4(b,o),a.normal.toArray(f,E),f[E+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}class po extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new xc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new nt(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:zn});r.uniforms.tEquirect.value=t;const a=new Be(n,r),o=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Zt),new Xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}const ml=256,Jf=3,Qf=20,Tc=256,Ac=16,jf=3,ep=new w,tp=new ie;class ur{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new Be(new nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){const{size:a=256,position:o=ep}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(tp));const f=new Xa(i,n,h);return f.position.copy(o),f.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ml,wh(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===ps?this._setSize(e.image.length===0?ml:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=gl(e,!1,!1),i=Math.log2(e)-Jf;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gn||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ip(),this._integrationMaterial=np());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ac);for(let a=0;a<=i;a++){const o=ur.lodToRoughness(a,i);if(a>i-jf)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Tc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sp());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}}function gl(s,e,t){return new po(s,{minFilter:Ki,generateMipmaps:e,type:Ei,colorSpace:rr,depthBuffer:t})}function vs(s,e,t){return new en({name:s,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:qt,blending:zn,depthTest:!1,depthWrite:!1})}function ip(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tc}u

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
	`)}function np(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ac}},`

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
	`)}function sp(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qf}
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
	`)}function xl(){return vs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _l(){return vs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rp(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){const m=u.mapping;if(m===Sr||m===yr)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new po(g.height);return _.fromEquirectangularTexture(s,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,g=m===Sr||m===yr,_=m===Gn||m===ps;if(g||_){let f=t.get(u);const p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ur(s)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&c(b)?(i===null&&(i=new ur(s)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===Sr?u.mapping=Gn:m===yr&&(u.mapping=ps),u}function c(u){let m=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&m++;return m===g}function l(u){const m=u.target;m.removeEventListener("dispose",l);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function ap(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&kn("WebGLRenderer: "+i+" extension not supported."),n}}}function op(s,e,t,i){const n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){const _=g.attributes;for(const f in _)e.update(_[f],s.ARRAY_BUFFER)}function d(g){const _=g.index,f=g.attributes.position;let p=0;if(f===void 0)return;const b=_!==null?_.array.length:f.array.length/3-1,R=f.count>=65535?pc:fc,E=new R(Math.ceil(b/3)*6,1),A=E.array;if(_!==null){const x=_.array;p=_.version;for(let S=0,D=0;S<b;S+=3){const L=x[S+0],I=x[S+1],F=x[S+2];A[D++]=L,A[D++]=I,A[D++]=I,A[D++]=F,A[D++]=F,A[D++]=L}}else{p=f.version;for(let x=0,S=0;x<b;x+=3){const D=x+0,L=x+1,I=x+2;A[S++]=D,A[S++]=L,A[S++]=L,A[S++]=I,A[S++]=I,A[S++]=D}}E.version=p;const T=r.get(g);T&&e.remove(T),r.set(g,E)}function u(g){const _=r.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(const g in n){const _=n[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function lp(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){s.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,m){m!==0&&(s.drawElementsInstanced(i,u,r,d*a,m),t.update(u,i,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let _=0;for(let f=0;f<m;f++)_+=u[f];t.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function cp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function hp(s,e,t){const i=new WeakMap,n=new pt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let L=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",L)};var m=L;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),_===!0&&(E=2),f===!0&&(E=3);let A=o.attributes.position.count*E,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*T*4*d),S=new dc(x,A,T,d);S.type=pi,S.needsUpdate=!0;const D=E*4;for(let I=0;I<d;I++){const F=p[I],V=b[I],N=R[I],z=A*T*4*I;for(let W=0;W<F.count;W++){const B=W*D;g===!0&&(n.fromBufferAttribute(F,W),x[z+B+0]=n.x,x[z+B+1]=n.y,x[z+B+2]=n.z,x[z+B+3]=0),_===!0&&(n.fromBufferAttribute(V,W),x[z+B+4]=n.x,x[z+B+5]=n.y,x[z+B+6]=n.z,x[z+B+7]=0),f===!0&&(n.fromBufferAttribute(N,W),x[z+B+8]=n.x,x[z+B+9]=n.y,x[z+B+10]=n.z,x[z+B+11]=N.itemSize===4?n.w:1)}}u={count:d,texture:S,size:new Fe(A,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dp(s,e,t,i,n){let r=new WeakMap;function a(l){const h=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const up={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function fp(s,e,t,i,n,r){const a=new yi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new kt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));const d=new td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,d),m=new bc(-1,1,1,-1,0,1);let g=null,_=null,f=!1,p,b=null,R=[],E=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<R.length;x++){const S=R[x];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){R=A,E=R.length>0&&R[0].isRenderPass===!0;const T=a.width,x=a.height;R.length>0&&o===null&&(o=new yi(T,x,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),c=new yi(T,x,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));const S=n===!0&&R.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Wn(T,x),r===!0&&(l.format=$i,l.type=Vn)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<R.length;D++){const L=R[D];L.setSize&&L.setSize(T,x),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,T){if(f||A.toneMapping===Ii&&R.length===0)return!1;if(b=T,T!==null){const x=T.width,S=T.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return E===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Ii,!0},this.hasRenderPass=function(){return E},this.end=function(A,T){A.toneMapping=p,f=!0;let x=a,S=o;for(let D=0;D<R.length;D++){const L=R[D];L.enabled!==!1&&(L.render(A,S,x,T),L.needsSwap!==!1&&(x=S,S=S===o?c:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,d.defines={},Ze.getTransfer(g)===it&&(d.defines.SRGB_TRANSFER="");const D=up[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(b),A.render(u,m),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Rc=new Bt,Cc=new Wn(1,1),Lc=new _c(1),Pc=new dc,Dc=new Ph,Ic=new xc,vl=[],Ml=[],Sl=new Float32Array(16),yl=new Float32Array(9),bl=new Float32Array(4);function $n(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=vl[n];if(r===void 0&&(r=new Float32Array(n),vl[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function xr(s,e){let t=Ml[e];t===void 0&&(t=new Int32Array(e),Ml[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function pp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function mp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function gp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function xp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function _p(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;bl.set(i),s.uniformMatrix2fv(this.addr,!1,bl),wt(t,i)}}function vp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;yl.set(i),s.uniformMatrix3fv(this.addr,!1,yl),wt(t,i)}}function Mp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Sl.set(i),s.uniformMatrix4fv(this.addr,!1,Sl),wt(t,i)}}function Sp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function Ep(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function wp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function Ap(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function Rp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function _r(s){return s.version===0&&(s.compareFunction=ac,s.needsUpdate=!0),s}function Cp(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=_r(Cc):r=Rc,t.setTexture2D(e||r,n)}function Lp(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Dc,n)}function Pp(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_r(Lc):r=Ic,t.setTextureCube(e||r,n)}function Dp(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Pc,n)}function Ip(s){switch(s){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return xp;case 35674:return _p;case 35675:return vp;case 35676:return Mp;case 5124:case 35670:return Sp;case 35667:case 35671:return yp;case 35668:case 35672:return bp;case 35669:case 35673:return Ep;case 5125:return wp;case 36294:return Tp;case 36295:return Ap;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Dp}}function Np(s,e){s.uniform1fv(this.addr,e)}function Up(s,e){const t=$n(e,this.size,2);s.uniform2fv(this.addr,t)}function Fp(s,e){const t=$n(e,this.size,3);s.uniform3fv(this.addr,t)}function Op(s,e){const t=$n(e,this.size,4);s.uniform4fv(this.addr,t)}function zp(s,e){const t=$n(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Bp(s,e){const t=$n(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function kp(s,e){const t=$n(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hp(s,e){s.uniform1iv(this.addr,e)}function Gp(s,e){s.uniform2iv(this.addr,e)}function Vp(s,e){s.uniform3iv(this.addr,e)}function Wp(s,e){s.uniform4iv(this.addr,e)}function Xp(s,e){s.uniform1uiv(this.addr,e)}function qp(s,e){s.uniform2uiv(this.addr,e)}function Yp(s,e){s.uniform3uiv(this.addr,e)}function Kp(s,e){s.uniform4uiv(this.addr,e)}function $p(s,e,t){const i=this.cache,n=e.length,r=xr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),wt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_r(Cc):a=Rc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Zp(s,e,t){const i=this.cache,n=e.length,r=xr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Dc,r[a])}function Jp(s,e,t){const i=this.cache,n=e.length,r=xr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),wt(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_r(Lc):a=Ic;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function Qp(s,e,t){const i=this.cache,n=e.length,r=xr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Pc,r[a])}function jp(s){switch(s){case 5126:return Np;case 35664:return Up;case 35665:return Fp;case 35666:return Op;case 35674:return zp;case 35675:return Bp;case 35676:return kp;case 5124:case 35670:return Hp;case 35667:case 35671:return Gp;case 35668:case 35672:return Vp;case 35669:case 35673:return Wp;case 5125:return Xp;case 36294:return qp;case 36295:return Yp;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Qp}}class em{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ip(t.type)}}class tm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jp(t.type)}}class im{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function El(s,e){s.seq.push(e),s.map[e.id]=e}function nm(s,e,t){const i=s.name,n=i.length;for(Jr.lastIndex=0;;){const r=Jr.exec(i),a=Jr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){El(t,l===void 0?new em(o,s,e):new tm(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new im(o),El(t,d)),t=d}}}class ir{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);nm(o,c,this)}const n=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function wl(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const sm=37297;let rm=0;function am(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Tl=new Ue;function om(s){Ze._getMatrix(Tl,Ze.workingColorSpace,s);const e=`mat3( ${Tl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case ar:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Al(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+am(s.getShaderSource(e),o)}else return r}function lm(s,e){const t=om(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cm={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Za]:"ACESFilmic",[$l]:"AgX",[Zl]:"Neutral",[Kl]:"Custom"};function hm(s,e){const t=cm[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new w;function dm(){Ze.getLuminanceCoefficients($s);const s=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function um(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function fm(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ds(s){return s!==""}function Rl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(s){return s.replace(mm,gm)}function gm(s,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ya(t)}const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(s){return s.replace(xm,_m)}function _m(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const vm={[us]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Mm(s){return vm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sm={[ps]:"ENVMAP_MODE_REFRACTION"};function ym(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sm[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bm={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[ch]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function Em(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":bm[s.combine]||"ENVMAP_BLENDING_NONE"}function wm(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Mm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ym(t),d=Em(t),u=um(t),m=fm(r),g=n.createProgram();let _,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ds).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ds).join(`
`),f.length>0&&(f+=`
`)):(_=[Pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),f=[Pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Ii?hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,lm("linearToOutputTexel",t.outputColorSpace),dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),a=Ya(a),a=Rl(a,t),a=Cl(a,t),o=Ya(o),o=Rl(o,t),o=Cl(o,t),a=Ll(a),o=Ll(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=p+_+a,R=p+f+o,E=wl(n,n.VERTEX_SHADER,b),A=wl(n,n.FRAGMENT_SHADER,R);n.attachShader(g,E),n.attachShader(g,A),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(L){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(E)||"",V=n.getShaderInfoLog(A)||"",N=I.trim(),z=F.trim(),W=V.trim();let B=!0,te=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,E,A);else{const q=Al(n,E,"vertex"),Q=Al(n,A,"fragment");Qe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+q+`
`+Q)}else N!==""?Ie("WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(te=!1);te&&(L.diagnostics={runnable:B,programLog:N,vertexShader:{log:z,prefix:_},fragmentShader:{log:W,prefix:f}})}n.deleteShader(E),n.deleteShader(A),x=new ir(n,g),S=pm(n,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(g,sm)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}let Tm=0;class Am{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Rm(e),t.set(e,i)),i}}class Rm{constructor(e){this.id=Tm++,this.code=e,this.usedTimes=0}}function Cm(s){return s===fn||s===nr||s===sr}function Lm(s,e,t,i,n,r){const a=new ro,o=new Am,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,D,L,I,F){const V=L.fog,N=I.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||z,W),te=u[x.type];let q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Q!==void 0?Q.length:0;let me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Te,Y,fe,Se;if(te){const ge=Mi[te];Te=ge.vertexShader,Y=ge.fragmentShader}else{Te=x.vertexShader,Y=x.fragmentShader;const ge=o.getVertexShaderStage(x),tt=o.getFragmentShaderStage(x);o.update(x,ge,tt),fe=ge.id,Se=tt.id}const Ce=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ze=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,Pe=!!x.map,et=!!x.matcap,at=!!B,Xe=at&&B.isPMREMTexture===!0,Lt=!!x.aoMap,yt=!!x.lightMap,Kt=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,xi=!!x.displacementMap,Tt=!!x.emissiveMap,ei=!!x.metalnessMap,ti=!!x.roughnessMap,ii=x.anisotropy>0,O=x.clearcoat>0,ni=x.diffuseRoughness>0,ct=x.dispersion>0,ht=x.retroreflectivity>0,pe=x.iridescence>0,bt=x.sheen>0,Le=x.transmission>0,Ne=ii&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,ne=ni&&!!x.diffuseRoughnessMap,ee=pe&&!!x.iridescenceMap,ae=pe&&!!x.iridescenceThicknessMap,de=bt&&!!x.sheenColorMap,$=bt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,le=!!x.specularColorMap,P=!!x.specularIntensityMap,J=Le&&!!x.transmissionMap,K=Le&&!!x.thicknessMap,ce=!!x.gradientMap,re=!!x.alphaMap,oe=x.alphaTest>0,Ae=!!x.alphaHash,Ge=!!x.extensions;let se=Ii;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(se=s.toneMapping);const Re=Xe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,He={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:Y,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:ze,instancingColor:ze&&I.instanceColor!==null,instancingMorph:ze&&I.morphTexture!==null,outputColorSpace:Ce===null?s.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:et,envMap:at,envMapMode:at&&B.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Re.length-1:null,envMapSize:Xe?Re[0].width:null,aoMap:Lt,lightMap:yt,bumpMap:Kt,normalMap:ut,displacementMap:xi,emissiveMap:Tt,normalMapObjectSpace:ut&&x.normalMapType===fh,normalMapTangentSpace:ut&&x.normalMapType===Ga,packedNormalMap:ut&&x.normalMapType===Ga&&Cm(x.normalMap.format),metalnessMap:ei,roughnessMap:ti,anisotropy:ii,anisotropyMap:Ne,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:ni,diffuseRoughnessMap:ne,dispersion:ct,retroreflection:ht,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:bt,sheenColorMap:de,sheenRoughnessMap:$,specularMap:Z,specularColorMap:le,specularIntensityMap:P,transmission:Le,transmissionMap:J,thicknessMap:K,gradientMap:ce,opaque:x.transparent===!1&&x.blending===Bn&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Ae,combine:x.combine,mapUv:Pe&&m(x.map.channel),aoMapUv:Lt&&m(x.aoMap.channel),lightMapUv:yt&&m(x.lightMap.channel),bumpMapUv:Kt&&m(x.bumpMap.channel),normalMapUv:ut&&m(x.normalMap.channel),displacementMapUv:xi&&m(x.displacementMap.channel),emissiveMapUv:Tt&&m(x.emissiveMap.channel),metalnessMapUv:ei&&m(x.metalnessMap.channel),roughnessMapUv:ti&&m(x.roughnessMap.channel),anisotropyMapUv:Ne&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(x.sheenRoughnessMap.channel),specularMapUv:Z&&m(x.specularMap.channel),specularColorMapUv:le&&m(x.specularColorMap.channel),specularIntensityMapUv:P&&m(x.specularIntensityMap.channel),transmissionMapUv:J&&m(x.transmissionMap.channel),thicknessMapUv:K&&m(x.thicknessMap.channel),alphaMapUv:re&&m(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ut||ii),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Pe||re),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===it,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===it,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dt,flipSided:x.side===qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(f(S,x),p(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){const S=u[x.type];let D;if(S){const L=Mi[S];D=Qh.clone(L.uniforms)}else D=x.uniforms;return D}function R(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new wm(s,S,x,n),l.push(D),h.set(S,D)),D}function E(x){if(--x.usedTimes===0){const S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:l,dispose:T}}function Pm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Dl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Il(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,_,f,p){let b=s[e];return b===void 0?(b={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:p},s[e]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=g,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=f,b.group=p),e++,b}function c(u,m,g,_,f,p,b){b.reversedDepth===!0&&(f=-f);const R=o(u,m,g,_,f,p);g.transmission>0?i.push(R):g.transparent===!0?n.push(R):t.push(R)}function l(u,m,g,_,f,p){const b=o(u,m,g,_,f,p);g.transmission>0?i.unshift(b):g.transparent===!0?n.unshift(b):t.unshift(b)}function h(u,m){t.length>1&&t.sort(u||Dm),i.length>1&&i.sort(m||Dl),n.length>1&&n.sort(m||Dl)}function d(){for(let u=e,m=s.length;u<m;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:d,sort:h}}function Im(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Il,s.set(i,[a])):n>=r.length?(a=new Il,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Nm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new ie};break;case"SpotLight":t={position:new w,direction:new w,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function Um(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Fm=0;function Om(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function zm(s){const e=new Nm,t=Um(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new w);const n=new w,r=new ke,a=new ke;function o(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,b=0,R=0,E=0,A=0,T=0,x=0,S=0,D=0,L=0;l.sort(Om);for(let F=0,V=l.length;F<V;F++){const N=l[F],z=N.color,W=N.intensity,B=N.distance;let te=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===fn?te=N.shadow.map.texture:te=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(N.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(N.sh.coefficients[q],W);L++}else if(N.isSunLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,j=t.get(N);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=te;const me=Q.getViewportCount();for(let Te=0;Te<me;Te++)i.sunShadowMatrix[_+Te]=Q.getMatrix(Te),i.sunShadowCascade[_+Te]=Q._cascadeData[Te];_+=me,g++}i.sun[m]=q,m++}else if(N.isDirectionalLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,j=t.get(N);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=N.shadow.matrix,A++}i.directional[f]=q,f++}else if(N.isSpotLight){const q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(z).multiplyScalar(W),q.distance=B,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,i.spot[b]=q;const Q=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,Q.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[b]=Q.matrix,N.castShadow){const j=t.get(N);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=te,x++}b++}else if(N.isRectAreaLight){const q=e.get(N);q.color.copy(z).multiplyScalar(W),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=q,R++}else if(N.isPointLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){const Q=N.shadow,j=t.get(N);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=q,p++}else if(N.isHemisphereLight){const q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(W),q.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[E]=q,E++}}R>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.sunLength!==m||I.directionalLength!==f||I.pointLength!==p||I.spotLength!==b||I.rectAreaLength!==R||I.hemiLength!==E||I.numSunShadows!==g||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==L)&&(i.sun.length=m,i.directional.length=f,i.spot.length=b,i.rectArea.length=R,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=L,I.sunLength=m,I.directionalLength=f,I.pointLength=p,I.spotLength=b,I.rectAreaLength=R,I.hemiLength=E,I.numSunShadows=g,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=L,i.version=Fm++)}function c(l,h){let d=0,u=0,m=0,g=0,_=0,f=0;const p=h.matrixWorldInverse;for(let b=0,R=l.length;b<R;b++){const E=l[b];if(E.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),d++}else if(E.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),u++}else if(E.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const A=i.point[m];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),m++}else if(E.isHemisphereLight){const A=i.hemi[f];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),f++}}}return{setup:o,setupView:c,state:i}}function Nl(s){const e=new zm(s),t=[],i=[],n=[];function r(d){h.camera=d,t.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Bm(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new Nl(s),e.set(n,[o])):r>=a.length?(o=new Nl(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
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
}`,Gm=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],Vm=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Ul=new ke,os=new w,Qr=new w;function Wm(s,e,t){let i=new xs;const n=new Fe,r=new Fe,a=new pt,o=new nd,c=new sd,l={},h=t.maxTextureSize,d={[un]:qt,[qt]:un,[Dt]:Dt},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:km,fragmentShader:Hm}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Be(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let p=this.type;this.render=function(T,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Wc&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);const D=s.getRenderTarget(),L=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=p!==this.type;V&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=T.length;N<z;N++){const W=T[N],B=W.shadow;if(B===void 0){Ie("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const te=B.getFrameExtents();n.multiply(te),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/te.x),n.x=r.x*te.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/te.y),n.y=r.y*te.y,B.mapSize.y=r.y));const q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hs){if(W.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yi(n.x,n.y,{format:fn,type:Ei,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Wn(n.x,n.y,pi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Qi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It}else W.isPointLight?(B.map=new po(n.x),B.map.depthTexture=new _c(n.x,bi)):(B.map=new yi(n.x,n.y),B.map.depthTexture=new Wn(n.x,n.y,bi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Qi,this.type===us?(B.map.depthTexture.compareFunction=q?rc:sc,B.map.depthTexture.minFilter=Zt,B.map.depthTexture.magFilter=Zt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);const j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let me=0;me<Q;me++){const Te=B.getCamera(me);if(W.isPointLight){const Y=B.camera,fe=B.matrix,Se=W.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),os.setFromMatrixPosition(W.matrixWorld),Y.position.copy(os),Qr.copy(Y.position),Qr.add(Gm[me]),Y.up.copy(Vm[me]),Y.lookAt(Qr),Y.updateMatrixWorld(),fe.makeTranslation(-os.x,-os.y,-os.z),Ul.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ul,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,me),s.clear();else{me===0&&(s.setRenderTarget(B.map),s.clear());const Y=B.getViewport(me);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}i=B.getFrustum(me),E(x,S,Te,W,j,this.type)}B.isPointLightShadow!==!0&&this.type===hs&&b(B,S),B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,s.setRenderTarget(D,L,I)};function b(T,x){const S=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new yi(n.x,n.y,{format:fn,type:Ei}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,S,m,_,null)}function R(T,x,S,D){let L=null;const I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)L=I;else if(L=S.isPointLight===!0?c:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=L.uuid,V=x.uuid;let N=l[F];N===void 0&&(N={},l[F]=N);let z=N[V];z===void 0&&(z=L.clone(),N[V]=z,x.addEventListener("dispose",A)),L=z}if(L.visible=x.visible,L.wireframe=x.wireframe,D===hs?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const F=s.properties.get(L);F.light=S}return L}function E(T,x,S,D,L,I){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===hs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const N=e.update(T),z=T.material;if(Array.isArray(z)){const W=N.groups;for(let B=0,te=W.length;B<te;B++){const q=W[B],Q=z[q.materialIndex];if(Q&&Q.visible){const j=R(T,Q,D,I);T.onBeforeShadow(s,T,x,S,N,j,q),s.renderBufferDirect(S,null,N,j,T,q),T.onAfterShadow(s,T,x,S,N,j,q)}}}else if(z.visible){const W=R(T,z,D,I);T.onBeforeShadow(s,T,x,S,N,W,null),s.renderBufferDirect(S,null,N,W,T,null),T.onAfterShadow(s,T,x,S,N,W,null)}}const V=T.children;for(let N=0,z=V.length;N<z;N++)E(V[N],x,S,D,L,I)}function A(T){T.target.removeEventListener("dispose",A);for(const S in l){const D=l[S],L=T.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function Xm(s,e){function t(){let P=!1;const J=new pt;let K=null;const ce=new pt(0,0,0,0);return{setMask:function(re){K!==re&&!P&&(s.colorMask(re,re,re,re),K=re)},setLocked:function(re){P=re},setClear:function(re,oe,Ae,Ge,se){se===!0&&(re*=Ge,oe*=Ge,Ae*=Ge),J.set(re,oe,Ae,Ge),ce.equals(J)===!1&&(s.clearColor(re,oe,Ae,Ge),ce.copy(J))},reset:function(){P=!1,K=null,ce.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,K=null,ce=null,re=null;return{setReversed:function(oe){if(J!==oe){const Ae=e.get("EXT_clip_control");oe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),J=oe;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return J},setTest:function(oe){oe?_e(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(oe){K!==oe&&!P&&(s.depthMask(oe),K=oe)},setFunc:function(oe){if(J&&(oe=bh[oe]),ce!==oe){switch(oe){case na:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ce=oe}},setLocked:function(oe){P=oe},setClear:function(oe){re!==oe&&(re=oe,J&&(oe=1-oe),s.clearDepth(oe))},reset:function(){P=!1,K=null,ce=null,re=null,J=!1}}}function n(){let P=!1,J=null,K=null,ce=null,re=null,oe=null,Ae=null,Ge=null,se=null;return{setTest:function(Re){P||(Re?_e(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Re){J!==Re&&!P&&(s.stencilMask(Re),J=Re)},setFunc:function(Re,He,ge){(K!==Re||ce!==He||re!==ge)&&(s.stencilFunc(Re,He,ge),K=Re,ce=He,re=ge)},setOp:function(Re,He,ge){(oe!==Re||Ae!==He||Ge!==ge)&&(s.stencilOp(Re,He,ge),oe=Re,Ae=He,Ge=ge)},setLocked:function(Re){P=Re},setClear:function(Re){se!==Re&&(s.clearStencil(Re),se=Re)},reset:function(){P=!1,J=null,K=null,ce=null,re=null,oe=null,Ae=null,Ge=null,se=null}}}const r=new t,a=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},m=new WeakMap,g=[],_=null,f=!1,p=null,b=null,R=null,E=null,A=null,T=null,x=null,S=new ie(0,0,0),D=0,L=!1,I=null,F=null,V=null,N=null,z=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,te=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=te>=2);let Q=null,j={};const me=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),Y=new pt().fromArray(me),fe=new pt().fromArray(Te);function Se(P,J,K,ce){const re=new Uint8Array(4),oe=s.createTexture();s.bindTexture(P,oe),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<K;Ae++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ce,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(J+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return oe}const Ce={};Ce[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(s.DEPTH_TEST),a.setFunc(fs),Kt(!1),ut(Po),_e(s.CULL_FACE),Lt(zn);function _e(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function ze(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function xt(P,J){return u[P]!==J?(s.bindFramebuffer(P,J),u[P]=J,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=J),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=J),!0):!1}function Pe(P,J){let K=g,ce=!1;if(P){K=m.get(J),K===void 0&&(K=[],m.set(J,K));const re=P.textures;if(K.length!==re.length||K[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Ae=re.length;oe<Ae;oe++)K[oe]=s.COLOR_ATTACHMENT0+oe;K.length=re.length,ce=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ce=!0);ce&&s.drawBuffers(K)}function et(P){return _!==P?(s.useProgram(P),_=P,!0):!1}const at={[Un]:s.FUNC_ADD,[qc]:s.FUNC_SUBTRACT,[Yc]:s.FUNC_REVERSE_SUBTRACT};at[Kc]=s.MIN,at[$c]=s.MAX;const Xe={[Zc]:s.ZERO,[Jc]:s.ONE,[Qc]:s.SRC_COLOR,[Gl]:s.SRC_ALPHA,[sh]:s.SRC_ALPHA_SATURATE,[ih]:s.DST_COLOR,[eh]:s.DST_ALPHA,[jc]:s.ONE_MINUS_SRC_COLOR,[Vl]:s.ONE_MINUS_SRC_ALPHA,[nh]:s.ONE_MINUS_DST_COLOR,[th]:s.ONE_MINUS_DST_ALPHA,[rh]:s.CONSTANT_COLOR,[ah]:s.ONE_MINUS_CONSTANT_COLOR,[oh]:s.CONSTANT_ALPHA,[lh]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(P,J,K,ce,re,oe,Ae,Ge,se,Re){if(P===zn){f===!0&&(ze(s.BLEND),f=!1);return}if(f===!1&&(_e(s.BLEND),f=!0),P!==Xc){if(P!==p||Re!==L){if((b!==Un||A!==Un)&&(s.blendEquation(s.FUNC_ADD),b=Un,A=Un),Re)switch(P){case Bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mt:s.blendFunc(s.ONE,s.ONE);break;case Do:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Io:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qe("WebGLState: Invalid blending: ",P);break}else switch(P){case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Do:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Io:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",P);break}R=null,E=null,T=null,x=null,S.set(0,0,0),D=0,p=P,L=Re}return}re=re||J,oe=oe||K,Ae=Ae||ce,(J!==b||re!==A)&&(s.blendEquationSeparate(at[J],at[re]),b=J,A=re),(K!==R||ce!==E||oe!==T||Ae!==x)&&(s.blendFuncSeparate(Xe[K],Xe[ce],Xe[oe],Xe[Ae]),R=K,E=ce,T=oe,x=Ae),(Ge.equals(S)===!1||se!==D)&&(s.blendColor(Ge.r,Ge.g,Ge.b,se),S.copy(Ge),D=se),p=P,L=!1}function yt(P,J){P.side===Dt?ze(s.CULL_FACE):_e(s.CULL_FACE);let K=P.side===qt;J&&(K=!K),Kt(K),P.blending===Bn&&P.transparent===!1?Lt(zn):Lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ce=P.stencilWrite;o.setTest(ce),ce&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Tt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function ut(P){P!==Gc?(_e(s.CULL_FACE),P!==F&&(P===Po?s.cullFace(s.BACK):P===Vc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),F=P}function xi(P){P!==V&&(B&&s.lineWidth(P),V=P)}function Tt(P,J,K){P?(_e(s.POLYGON_OFFSET_FILL),(N!==J||z!==K)&&(N=J,z=K,a.getReversed()&&(J=-J,K=-K),s.polygonOffset(J,K))):ze(s.POLYGON_OFFSET_FILL)}function ei(P){P?_e(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function ti(P){P===void 0&&(P=s.TEXTURE0+W-1),Q!==P&&(s.activeTexture(P),Q=P)}function ii(P,J,K){K===void 0&&(Q===null?K=s.TEXTURE0+W-1:K=Q);let ce=j[K];ce===void 0&&(ce={type:void 0,texture:void 0},j[K]=ce),(ce.type!==P||ce.texture!==J)&&(Q!==K&&(s.activeTexture(K),Q=K),s.bindTexture(P,J||Ce[P]),ce.type=P,ce.texture=J)}function O(){const P=j[Q];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ni(){try{s.compressedTexImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function ht(){try{s.texSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function pe(){try{s.texSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function bt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Ne(){try{s.texStorage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function C(){try{s.texStorage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function H(){try{s.texImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function ne(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function ee(P,J){d[P]!==J&&(s.pixelStorei(P,J),d[P]=J)}function ae(P){Y.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function de(P){fe.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function $(P,J){let K=l.get(J);K===void 0&&(K=new WeakMap,l.set(J,K));let ce=K.get(P);ce===void 0&&(ce=s.getUniformBlockIndex(J,P.name),s.uniformBlockBinding(J,ce,ce),K.set(P,ce))}function Z(P,J,K){const re=l.get(J).get(P);c[re]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,re,K),c[re]=K)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,j={},u={},c={},m=new WeakMap,g=[],_=null,f=!1,p=null,b=null,R=null,E=null,A=null,T=null,x=null,S=new ie(0,0,0),D=0,L=!1,I=null,F=null,V=null,N=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ze,bindFramebuffer:xt,drawBuffers:Pe,useProgram:et,setBlending:Lt,setMaterial:yt,setFlipSided:Kt,setCullFace:ut,setLineWidth:xi,setPolygonOffset:Tt,setScissorTest:ei,activeTexture:ti,bindTexture:ii,unbindTexture:O,compressedTexImage2D:ni,compressedTexImage3D:ct,texImage2D:M,texImage3D:H,pixelStorei:ee,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:Ne,texStorage3D:C,texSubImage2D:ht,texSubImage3D:pe,compressedTexSubImage2D:bt,compressedTexSubImage3D:Le,scissor:ae,viewport:de,reset:le}}function qm(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,d=new Set;let u;const m=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return f?new OffscreenCanvas(C,M):or("canvas")}function b(C,M,H){let ne=1;const ee=Ne(C);if((ee.width>H||ee.height>H)&&(ne=H/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ae=Math.floor(ne*ee.width),de=Math.floor(ne*ee.height);u===void 0&&(u=p(ae,de));const $=M?p(ae,de):u;return $.width=ae,$.height=de,$.getContext("2d").drawImage(C,0,0,ae,de),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+de+")."),$}else return"data"in C&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function R(C){return C.generateMipmaps}function E(C){s.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,M,H,ne,ee,ae=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8),H===s.UNSIGNED_SHORT&&de&&($=de.R16_EXT),H===s.SHORT&&de&&($=de.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),M===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8),H===s.UNSIGNED_SHORT&&de&&($=de.RG16_EXT),H===s.SHORT&&de&&($=de.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&de&&($=de.RGB16_EXT),H===s.SHORT&&de&&($=de.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){const Z=ae?ar:Ze.getTransfer(ee);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=Z===it?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&de&&($=de.RGBA16_EXT),H===s.SHORT&&de&&($=de.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(C,M){let H;return C?M===null||M===bi||M===Vn?H=s.DEPTH24_STENCIL8:M===pi?H=s.DEPTH32F_STENCIL8:M===ms&&(H=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===Vn?H=s.DEPTH_COMPONENT24:M===pi?H=s.DEPTH_COMPONENT32F:M===ms&&(H=s.DEPTH_COMPONENT16),H}function S(C,M){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function D(C){const M=new WeakRef(C);i.get(C).__ref=M,g.add(M),_.register(C,M,M)}function L(C){const M=i.get(C).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function I(C){V(C.target)}function F(C){N(C.target)}function V(C){C.removeEventListener("dispose",I),L(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",F),L(C),te(C)}function z(){for(const C of g){const M=C.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):V(M))}g.clear(),d.clear()}function W(C){const M=i.get(C);if(M.__webglInit===void 0)return;const H=C.source,ne=m.get(H);if(ne){const ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(C),Object.keys(ne).length===0&&m.delete(H)}i.remove(C)}function B(C){const M=i.get(C);s.deleteTexture(M.__webglTexture);const H=C.source,ne=m.get(H);delete ne[M.__cacheKey],a.memory.textures--}function te(C){const M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=C.depthTexture;if(H&&H.renderTarget===C&&V(H),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ae=0;ae<M.__webglFramebuffer[ee].length;ae++)s.deleteFramebuffer(M.__webglFramebuffer[ee][ae]);else s.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)s.deleteFramebuffer(M.__webglFramebuffer[ee]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ne=C.textures;for(let ee=0,ae=ne.length;ee<ae;ee++){const de=i.get(ne[ee]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(ne[ee])}i.remove(C)}let q=0;function Q(){q=0}function j(){return q}function me(C){q=C}function Te(){const C=q;return C>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,C}function Y(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function fe(C,M){const H=i.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const ne=C.image;if(ne===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function Se(C,M){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){yt(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Ce(C,M){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){yt(H,C,M);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function _e(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){Kt(H,C,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}const ze={[ha]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},xt={[It]:s.NEAREST,[dh]:s.NEAREST_MIPMAP_NEAREST,[ys]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[br]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},Pe={[mh]:s.NEVER,[ac]:s.ALWAYS,[gh]:s.LESS,[sc]:s.LEQUAL,[xh]:s.EQUAL,[rc]:s.GEQUAL,[_h]:s.GREATER,[vh]:s.NOTEQUAL};function et(C,M){if(M.type===pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zt||M.magFilter===br||M.magFilter===ys||M.magFilter===Ki||M.minFilter===Zt||M.minFilter===br||M.minFilter===ys||M.minFilter===Ki)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ze[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ze[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ze[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,xt[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,xt[M.minFilter]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===It||M.minFilter!==ys&&M.minFilter!==Ki||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function at(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",I),D(M));const ne=M.source;let ee=m.get(ne);ee===void 0&&(ee={},m.set(ne,ee));const ae=Y(M);if(ae!==C.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[ae].usedTimes++;const de=ee[C.__cacheKey];de!==void 0&&(ee[C.__cacheKey].usedTimes--,de.usedTimes===0&&B(M)),C.__cacheKey=ae,C.__webglTexture=ee[ae].texture}return H}function Xe(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Lt(C,M,H,ne){const ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,ne,M.data);else{ae.sort((P,J)=>P.start-J.start);let de=0;for(let P=1;P<ae.length;P++){const J=ae[de],K=ae[P],ce=J.start+J.count,re=Xe(K.start,M.width,4),oe=Xe(J.start,M.width,4);K.start<=ce+1&&re===oe&&Xe(K.start+K.count-1,M.width,4)===re?J.count=Math.max(J.count,K.start+K.count-J.start):(++de,ae[de]=K)}ae.length=de+1;const $=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,J=ae.length;P<J;P++){const K=ae[P],ce=Math.floor(K.start/4),re=Math.ceil(K.count/4),oe=ce%M.width,Ae=Math.floor(ce/M.width),Ge=re,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(s.TEXTURE_2D,0,oe,Ae,Ge,se,H,ne,M.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function yt(C,M,H){let ne=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=s.TEXTURE_3D);const ee=at(C,M),ae=M.source;t.bindTexture(ne,C.__webglTexture,s.TEXTURE0+H);const de=i.get(ae);if(ae.version!==de.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const se=Ze.getPrimaries(Ze.workingColorSpace),Re=M.colorSpace===Yi?null:Ze.getPrimaries(M.colorSpace),He=M.colorSpace===Yi||se===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=b(M.image,!1,n.maxTextureSize);Z=Le(M,Z);const le=r.convert(M.format,M.colorSpace),P=r.convert(M.type);let J=T(M.internalFormat,le,P,M.normalized,M.colorSpace,M.isVideoTexture);et(ne,M);let K;const ce=M.mipmaps,re=M.isVideoTexture!==!0,oe=de.__version===void 0||ee===!0,Ae=ae.dataReady,Ge=S(M,Z);if(M.isDepthTexture)J=x(M.format===$i,M.type),oe&&(re?t.texStorage2D(s.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,J,Z.width,Z.height,0,le,P,null));else if(M.isDataTexture)if(ce.length>0){re&&oe&&t.texStorage2D(s.TEXTURE_2D,Ge,J,ce[0].width,ce[0].height);for(let se=0,Re=ce.length;se<Re;se++)K=ce[se],re?Ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,P,K.data):t.texImage2D(s.TEXTURE_2D,se,J,K.width,K.height,0,le,P,K.data);M.generateMipmaps=!1}else re?(oe&&t.texStorage2D(s.TEXTURE_2D,Ge,J,Z.width,Z.height),Ae&&Lt(M,Z,le,P)):t.texImage2D(s.TEXTURE_2D,0,J,Z.width,Z.height,0,le,P,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,J,ce[0].width,ce[0].height,Z.depth);for(let se=0,Re=ce.length;se<Re;se++)if(K=ce[se],M.format!==Si)if(le!==null)if(re){if(Ae)if(M.layerUpdates.size>0){const He=pl(K.width,K.height,M.format,M.type);for(const ge of M.layerUpdates){const tt=K.data.subarray(ge*He/K.data.BYTES_PER_ELEMENT,(ge+1)*He/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,ge,K.width,K.height,1,le,tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,le,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,J,K.width,K.height,Z.depth,0,K.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,le,P,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,J,K.width,K.height,Z.depth,0,le,P,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(s.TEXTURE_2D,Ge,J,ce[0].width,ce[0].height);for(let se=0,Re=ce.length;se<Re;se++)K=ce[se],M.format!==Si?le!==null?re?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,K.data):t.compressedTexImage2D(s.TEXTURE_2D,se,J,K.width,K.height,0,K.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,P,K.data):t.texImage2D(s.TEXTURE_2D,se,J,K.width,K.height,0,le,P,K.data)}else if(M.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,J,Z.width,Z.height,Z.depth),Ae)if(M.layerUpdates.size>0){const se=pl(Z.width,Z.height,M.format,M.type);for(const Re of M.layerUpdates){const He=Z.data.subarray(Re*se/Z.data.BYTES_PER_ELEMENT,(Re+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,Z.width,Z.height,1,le,P,He)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,P,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,le,P,Z.data);else if(M.isData3DTexture)re?(oe&&t.texStorage3D(s.TEXTURE_3D,Ge,J,Z.width,Z.height,Z.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,P,Z.data)):t.texImage3D(s.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,le,P,Z.data);else if(M.isFramebufferTexture){if(oe)if(re)t.texStorage2D(s.TEXTURE_2D,Ge,J,Z.width,Z.height);else{let se=Z.width,Re=Z.height;for(let He=0;He<Ge;He++)t.texImage2D(s.TEXTURE_2D,He,J,se,Re,0,le,P,null),se>>=1,Re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Z.parentNode!==se){se.appendChild(Z),d.add(M),se.onpaint=Re=>{const He=Re.changedElements;for(const ge of d)He.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{const He=s.RGBA,ge=s.RGBA,tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,He,ge,tt,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&oe){const se=Ne(ce[0]);t.texStorage2D(s.TEXTURE_2D,Ge,J,se.width,se.height)}for(let se=0,Re=ce.length;se<Re;se++)K=ce[se],re?Ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,le,P,K):t.texImage2D(s.TEXTURE_2D,se,J,le,P,K);M.generateMipmaps=!1}else if(re){if(oe){const se=Ne(Z);t.texStorage2D(s.TEXTURE_2D,Ge,J,se.width,se.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,P,Z)}else t.texImage2D(s.TEXTURE_2D,0,J,le,P,Z);R(M)&&M.mipmapsAutoUpdate===!0&&E(ne),de.__version=ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Kt(C,M,H){if(M.image.length!==6)return;const ne=at(C,M),ee=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);const ae=i.get(ee);if(ee.version!==ae.__version||ne===!0){t.activeTexture(s.TEXTURE0+H);const de=Ze.getPrimaries(Ze.workingColorSpace),$=M.colorSpace===Yi?null:Ze.getPrimaries(M.colorSpace),Z=M.colorSpace===Yi||de===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,J=[];for(let ge=0;ge<6;ge++)!le&&!P?J[ge]=b(M.image[ge],!0,n.maxCubemapSize):J[ge]=P?M.image[ge].image:M.image[ge],J[ge]=Le(M,J[ge]);const K=J[0],ce=r.convert(M.format,M.colorSpace),re=r.convert(M.type);let oe=T(M.internalFormat,ce,re,M.normalized,M.colorSpace);const Ae=M.isVideoTexture!==!0,Ge=ae.__version===void 0||ne===!0,se=ee.dataReady;let Re=S(M,K);et(s.TEXTURE_CUBE_MAP,M);let He;if(M.isDepthTexture){if(oe=x(M.format===$i,M.type),Ge)if(Ae)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,oe,K.width,K.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,K.width,K.height,0,ce,re,null)}else if(le){Ae&&Ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,oe,K.width,K.height);for(let ge=0;ge<6;ge++){He=J[ge].mipmaps;for(let tt=0;tt<He.length;tt++){const At=He[tt];M.format!==Si?ce!==null?Ae?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,At.width,At.height,ce,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,oe,At.width,At.height,0,At.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,At.width,At.height,ce,re,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,oe,At.width,At.height,0,ce,re,At.data)}}}else{if(He=M.mipmaps,Ae&&Ge){He.length>0&&Re++;const ge=Ne(J[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(P){Ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,J[ge].width,J[ge].height,ce,re,J[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,J[ge].width,J[ge].height,0,ce,re,J[ge].data);for(let tt=0;tt<He.length;tt++){const Oi=He[tt].image[ge].image;Ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,Oi.width,Oi.height,ce,re,Oi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,oe,Oi.width,Oi.height,0,ce,re,Oi.data)}}else{Ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ce,re,J[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,ce,re,J[ge]);for(let tt=0;tt<He.length;tt++){const At=He[tt];Ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,ce,re,At.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,oe,ce,re,At.image[ge])}}}R(M)&&M.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),ae.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ut(C,M,H,ne,ee,ae){const de=r.convert(H.format,H.colorSpace),$=r.convert(H.type),Z=T(H.internalFormat,de,$,H.normalized,H.colorSpace),le=i.get(M),P=i.get(H);if(P.__renderTarget=M,!le.__hasExternalTextures){const J=Math.max(1,M.width>>ae),K=Math.max(1,M.height>>ae);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Z,J,K,M.depth,0,de,$,null):t.texImage2D(ee,ae,Z,J,K,0,de,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),pe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ee,P.__webglTexture,0,ht(M)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,ee,P.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xi(C,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){const ne=M.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ae=x(M.stencilBuffer,ee),de=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(M),ae,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(M),ae,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ae,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,C)}else{const ne=M.textures;for(let ee=0;ee<ne.length;ee++){const ae=ne[ee],de=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),Z=T(ae.internalFormat,de,$,ae.normalized,ae.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(M),Z,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(M),Z,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Z,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(C,M,H){const ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(M.depthTexture);ee.__renderTarget=M;const ae=ne?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||ae.width!==M.width||ae.height!==M.height)&&(ae.width=M.width,ae.height=M.height,M.depthTexture.needsUpdate=!0),ne?_e(M.depthTexture,0):fe(M.depthTexture,0);const de=ee.__webglTexture,$=ht(M),Z=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,le=M.depthTexture.format===$i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)pe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Z,de,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,le,Z,de,0);else if(M.depthTexture.format===$i)pe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Z,de,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,le,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ei(C){const M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ne}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)Tt(M.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?Tt(M.__webglFramebuffer[0],C,0):Tt(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=s.createRenderbuffer(),xi(M.__webglDepthbuffer[ne],C,!1);else{const ee=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),xi(M.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(C,M,H){const ne=i.get(C);M!==void 0&&ut(ne.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ei(C)}function ii(C){const M=C.texture,H=i.get(C),ne=i.get(M);C.addEventListener("dispose",F),D(C);const ee=C.textures,ae=C.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=M.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[$][Z]=s.createFramebuffer()}else H.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)H.__webglFramebuffer[$]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(de)for(let $=0,Z=ee.length;$<Z;$++){const le=i.get(ee[$]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&pe(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){const Z=ee[$];H.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[$]);const le=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),J=T(Z.internalFormat,le,P,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),K=ht(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,J,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,H.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),xi(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),et(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ut(H.__webglFramebuffer[$][Z],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else ut(H.__webglFramebuffer[$],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);R(M)?E(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let $=0,Z=ee.length;$<Z;$++){const le=ee[$],P=i.get(le);let J=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,P.__webglTexture),et(J,le),ut(H.__webglFramebuffer,C,le,s.COLOR_ATTACHMENT0+$,J,0),R(le)&&E(J)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),et($,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ut(H.__webglFramebuffer[Z],C,M,s.COLOR_ATTACHMENT0,$,Z);else ut(H.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,$,0);R(M)?E($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ei(C)}function O(C){const M=C.textures;for(let H=0,ne=M.length;H<ne;H++){const ee=M[H];if(R(ee)&&ee.mipmapsAutoUpdate===!0){const ae=A(C),de=i.get(ee).__webglTexture;t.bindTexture(ae,de),E(ae),t.unbindTexture()}}}const ni=[];function ct(C){if(C.samples>0){if(pe(C)===!1){const M=C.textures,H=C.width,ne=C.height;let ee=s.COLOR_BUFFER_BIT;const ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=i.get(C),$=M.length>1;if($)for(let le=0;le<M.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<M.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const P=i.get(M[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,H,ne,0,0,H,ne,ee,s.NEAREST),c===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ni.push(ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let le=0;le<M.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const P=i.get(M[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ht(C){return Math.min(n.maxSamples,C.samples)}function pe(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Le(C,M){const H=C.colorSpace,ne=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==rr&&H!==Yi&&(Ze.getTransfer(H)===it?(ne!==Si||ee!==jt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",H)),M}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=me,this.setTexture2D=fe,this.setTexture2DArray=Se,this.setTexture3D=Ce,this.setTextureCube=_e,this.rebindTextures=ti,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ei,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=pe,this.dispose=z}function Ym(s,e){function t(i,n=Yi){let r;const a=Ze.getTransfer(n);if(i===jt)return s.UNSIGNED_BYTE;if(i===Qa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===tc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ql)return s.BYTE;if(i===jl)return s.SHORT;if(i===ms)return s.UNSIGNED_SHORT;if(i===Ja)return s.INT;if(i===bi)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===Ei)return s.HALF_FLOAT;if(i===ic)return s.ALPHA;if(i===nc)return s.RGB;if(i===Si)return s.RGBA;if(i===Qi)return s.DEPTH_COMPONENT;if(i===$i)return s.DEPTH_STENCIL;if(i===eo)return s.RED;if(i===to)return s.RED_INTEGER;if(i===fn)return s.RG;if(i===io)return s.RG_INTEGER;if(i===no)return s.RGBA_INTEGER;if(i===Qs||i===js||i===er||i===tr)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ua||i===fa||i===pa||i===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ga||i===xa||i===_a||i===va||i===Ma||i===nr||i===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ga||i===xa)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_a)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===va)return r.COMPRESSED_R11_EAC;if(i===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nr)return r.COMPRESSED_RG11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ya||i===ba||i===Ea||i===wa||i===Ta||i===Aa||i===Ra||i===Ca||i===La||i===Pa||i===Da||i===Ia||i===Na||i===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ya)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ba)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ea)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ta)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Aa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ra)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ca)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===La)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Da)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ia)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Na)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ua)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===Oa||i===za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ba||i===ka||i===sr||i===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class Zm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new en({vertexShader:Km,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new _s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jm extends pn{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",f=new Zm,p={},b=t.getContextAttributes();let R=null,E=null;const A=[],T=[],x=new Fe;let S=null,D=null;const L=new ai;L.viewport=new pt;const I=new ai;I.viewport=new pt;const F=[L,I],V=new ld;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let fe=A[Y];return fe===void 0&&(fe=new Dr,A[Y]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Y){let fe=A[Y];return fe===void 0&&(fe=new Dr,A[Y]=fe),fe.getGripSpace()},this.getHand=function(Y){let fe=A[Y];return fe===void 0&&(fe=new Dr,A[Y]=fe),fe.getHandSpace()};function W(Y){const fe=T.indexOf(Y.inputSource);if(fe===-1)return;const Se=A[fe];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,l||a),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",te);for(let Y=0;Y<A.length;Y++){const fe=T[Y];fe!==null&&(T[Y]=null,A[Y].disconnect(fe))}N=null,z=null,f.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(R),m=null,u=null,d=null,n=null,E=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(R=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",B),n.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ce=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?$i:Qi,Ce=b.stencil?Vn:bi);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ze),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new yi(u.textureWidth,u.textureHeight,{format:Si,type:jt,depthTexture:new Wn(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,t,Se),n.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new yi(m.framebufferWidth,m.framebufferHeight,{format:Si,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Te.setContext(n),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te(Y){for(let fe=0;fe<Y.removed.length;fe++){const Se=Y.removed[fe],Ce=T.indexOf(Se);Ce>=0&&(T[Ce]=null,A[Ce].disconnect(Se))}for(let fe=0;fe<Y.added.length;fe++){const Se=Y.added[fe];let Ce=T.indexOf(Se);if(Ce===-1){for(let ze=0;ze<A.length;ze++)if(ze>=T.length){T.push(Se),Ce=ze;break}else if(T[ze]===null){T[ze]=Se,Ce=ze;break}if(Ce===-1)break}const _e=A[Ce];_e&&_e.connect(Se)}}function q(Y,fe){fe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(fe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let fe=Y.near,Se=Y.far;f.texture!==null&&(f.depthNear>0&&(fe=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),V.near=I.near=L.near=fe,V.far=I.far=L.far=Se,(N!==V.near||z!==V.far)&&(n.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,z=V.far),V.layers.mask=Y.layers.mask|6,L.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;const Ce=Y.parent,_e=V.cameras;q(V,Ce);for(let ze=0;ze<_e.length;ze++)q(_e[ze],Ce);V.projectionMatrix.copy(L.projectionMatrix),V.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,V,Ce)};function Q(Y,fe,Se){Se===null?Y.matrix.copy(fe.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(fe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Va*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(Y){return p[Y]};let j=null;function me(Y,fe){if(h=fe.getViewerPose(l||a),g=fe,h!==null){const Se=h.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ce=!1;Se.length!==V.cameras.length&&(V.cameras.length=0,Ce=!0);for(let Pe=0;Pe<Se.length;Pe++){const et=Se[Pe];let at=null;if(m!==null)at=m.getViewport(et);else{const Lt=d.getViewSubImage(u,et);at=Lt.viewport,Pe===0&&(e.setRenderTargetTextures(E,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(E))}let Xe=F[Pe];Xe===void 0&&(Xe=new ai,Xe.layers.enable(Pe),Xe.viewport=new pt,F[Pe]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(at.x,at.y,at.width,at.height),Pe===0&&(V.matrix.copy(Xe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ce===!0&&V.cameras.push(Xe)}const _e=n.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const Pe=d.getDepthInformation(Se[0]);Pe&&Pe.isValid&&Pe.texture&&f.init(Pe,n.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<Se.length;Pe++){const et=Se[Pe].camera;if(et){let at=p[et];at||(at=new vc,p[et]=at);const Xe=d.getCameraImage(et);at.sourceTexture=Xe}}}}for(let Se=0;Se<A.length;Se++){const Ce=T[Se],_e=A[Se];Ce!==null&&_e!==void 0&&_e.update(Ce,fe,l||a)}j&&j(Y,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),g=null}const Te=new Ec;Te.setAnimationLoop(me),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}}const Qm=new ke,Nc=new Ue;Nc.set(-1,0,0,0,1,0,0,0,1);function jm(s,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Mc(s)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function n(f,p,b,R,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,E)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,b,R):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===qt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===qt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const b=e.get(p),R=b.envMap,E=b.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Nc),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,b,R){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=R*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,b){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){const b=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function e0(s,e,t,i){let n={},r={};function a(b,R){const E=R.program;i.uniformBlockBinding(b,E,n[b.id])}function o(b,R){let E=n[b.id];E===void 0&&(g(b),E=c(b),n[b.id]=E,b.addEventListener("dispose",f));const A=R.program;i.updateUBOMapping(b,A);const T=e.render.frame;r[b.id]!==T&&(l(b),r[b.id]=T)}function c(b){const R=s.createBuffer(),E=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function l(b){const R=n[b.id],E=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let T=0,x=E.length;T<x;T++){const S=E[T];if(Array.isArray(S))for(let D=0,L=S.length;D<L;D++)h(S[D],T,D,A);else h(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,R,E,A){if(u(b,R,E,A)===!0){const T=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){const L=x[D],I=_(L,!0);d(L,b.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function d(b,R,E){typeof b=="number"||typeof b=="boolean"?R[E]=b:b.isMatrix3?(R[E]=b.elements[0],R[E+1]=b.elements[1],R[E+2]=b.elements[2],R[E+3]=0,R[E+4]=b.elements[3],R[E+5]=b.elements[4],R[E+6]=b.elements[5],R[E+7]=0,R[E+8]=b.elements[6],R[E+9]=b.elements[7],R[E+10]=b.elements[8],R[E+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-E),E):b.toArray(R,E)}function u(b,R,E,A){const T=b.value,x=R+"_"+E;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);const S=A[x];let D=!1;for(let L=0;L<T.length;L++)m(T[L],S,L)===!0&&(D=!0);return D}return m(T,A,x)}function m(b,R,E){if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:ArrayBuffer.isView(b)?R[E]=b.slice():R[E]=b.clone(),!0;{const A=R[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return R[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function g(b){const R=b.uniforms;let E=0;const A=16;for(let x=0,S=R.length;x<S;x++){const D=Array.isArray(R[x])?R[x]:[R[x]];for(let L=0,I=D.length;L<I;L++){const F=D[L],V=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(R[x])||Array.isArray(F.value);let z=E;for(let B=0,te=V.length;B<te;B++){const q=V[B],Q=_(q,N),j=E%A,me=j%Q.boundary,Te=j+me;E+=me,Te!==0&&A-Te<Q.storage&&(E+=A-Te),B===0&&(z=E),E+=Q.storage}const W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((E-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const T=E%A;return T>0&&(E+=A-T),b.__size=E,b.__cache={},this}function _(b,R){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(b){const R=b.target;R.removeEventListener("dispose",f),s.deleteBuffer(n[R.id]),delete n[R.id],delete r[R.id]}function p(){for(const b in n)s.deleteBuffer(n[b]);n={},r={}}return{bind:a,update:o,dispose:p}}const t0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function i0(){return vi===null&&(vi=new gc(t0,16,16,fn,Ei),vi.name="DFG_LUT",vi.minFilter=Zt,vi.magFilter=Zt,vi.wrapS=Di,vi.wrapT=Di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class n0{constructor(e={}){const{canvas:t=Sh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=jt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=m,f=new Set([no,io,to]),p=new Set([jt,bi,ms,Vn,Qa,ja]),b=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const x=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,F=null,V=null,N=null,z=null;this._outputColorSpace=$t;let W=0,B=0,te=null,q=-1,Q=null;const j=new pt,me=new pt;let Te=null;const Y=new ie(0);let fe=0,Se=t.width,Ce=t.height,_e=1,ze=null,xt=null;const Pe=new pt(0,0,Se,Ce),et=new pt(0,0,Se,Ce);let at=!1;const Xe=new xs,Lt=new lo;let yt=!1,Kt=!1;const ut=new ke,xi=new w,Tt=new pt,ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function ii(){return te===null?_e:1}let O=i;function ni(y,U){return t.getContext(y,U)}let ct,ht,pe,bt,Le,Ne,C,M,H,ne,ee,ae,de,$,Z,le,P,J,K,ce,re,oe,Ae;try{const y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$a}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){const U="webgl2";if(O=ni(U,y),O===null)throw ni(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(y){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Qe("WebGLRenderer: "+y.message),y}function Ge(){ct=new ap(O),ct.init(),re=new Ym(O,ct),ht=new $f(O,ct,e,re),pe=new Xm(O,ct),ht.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),V=O.createFramebuffer(),N=O.createFramebuffer(),z=O.createFramebuffer(),bt=new cp(O),Le=new Pm,Ne=new qm(O,ct,pe,Le,ht,re,bt),C=new rp(L),M=new hd(O),oe=new Yf(O,M),H=new op(O,M,bt,oe),ne=new dp(O,H,M,oe,bt),J=new hp(O,ht,Ne),Z=new Zf(Le),ee=new Lm(L,C,ct,ht,oe,Z),ae=new jm(L,Le),de=new Im,$=new Bm(ct),P=new qf(L,C,pe,ne,g,c),le=new Wm(L,ne,ht),Ae=new e0(O,bt,ht,pe),K=new Kf(O,ct,bt),ce=new lp(O,ct,bt),bt.programs=ee.programs,L.capabilities=ht,L.extensions=ct,L.properties=Le,L.renderLists=de,L.shadowMap=le,L.state=pe,L.info=bt}_!==jt&&(D=new fp(_,t.width,t.height,o,n,r));const se=new Jm(L,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=ct.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ct.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y!==void 0&&(_e=y,this.setSize(Se,Ce,!1))},this.getSize=function(y){return y.set(Se,Ce)},this.setSize=function(y,U,X=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,Ce=U,t.width=Math.floor(y*_e),t.height=Math.floor(U*_e),X===!0&&(t.style.width=y+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Se*_e,Ce*_e).floor()},this.setDrawingBufferSize=function(y,U,X){Se=y,Ce=U,_e=X,t.width=Math.floor(y*X),t.height=Math.floor(U*X),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===jt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(j)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,U,X,k){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,U,X,k),pe.viewport(j.copy(Pe).multiplyScalar(ii()).round())},this.getScissor=function(y){return y.copy(et)},this.setScissor=function(y,U,X,k){y.isVector4?et.set(y.x,y.y,y.z,y.w):et.set(y,U,X,k),pe.scissor(me.copy(et).multiplyScalar(ii()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(y){pe.setScissorTest(at=y)},this.setOpaqueSort=function(y){ze=y},this.setTransparentSort=function(y){xt=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,X=!0){let k=0;if(y){let G=!1;if(te!==null){const ue=te.texture.format;G=f.has(ue)}if(G){const ue=te.texture.type,Me=p.has(ue),he=P.getClearColor(),ve=P.getClearAlpha(),we=he.r,Oe=he.g,qe=he.b;Me?(b[0]=we,b[1]=Oe,b[2]=qe,b[3]=ve,O.clearBufferuiv(O.COLOR,0,b)):(R[0]=we,R[1]=Oe,R[2]=qe,R[3]=ve,O.clearBufferiv(O.COLOR,0,R))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),P.dispose(),de.dispose(),$.dispose(),Ne.dispose(),Le.dispose(),C.dispose(),ne.dispose(),H.dispose(),oe.dispose(),Ae.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",So),se.removeEventListener("sessionend",yo),tn.stop()};function Re(y){y.preventDefault(),lr("WebGLRenderer: Context Lost."),I=!0}function He(){lr("WebGLRenderer: Context Restored."),I=!1;const y=bt.autoReset,U=le.enabled,X=le.autoUpdate,k=le.needsUpdate,G=le.type;Ge(),bt.autoReset=y,le.enabled=U,le.autoUpdate=X,le.needsUpdate=k,le.type=G}function ge(y){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function tt(y){const U=y.target;U.removeEventListener("dispose",tt),At(U)}function At(y){Oi(y),Le.remove(y)}function Oi(y){const U=Le.get(y).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),y.isShaderMaterial&&ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,X,k,G,ue){U===null&&(U=ei);const Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=Bc(y,U,X,k,G);pe.setMaterial(k,Me);let ve=X.index,we=1;if(k.wireframe===!0){if(ve=H.getWireframeAttribute(X),ve===void 0)return;we=2}const Oe=X.drawRange,qe=X.attributes.position;let ye=Oe.start*we,Ye=(Oe.start+Oe.count)*we;ue!==null&&(ye=Math.max(ye,ue.start*we),Ye=Math.min(Ye,(ue.start+ue.count)*we)),ve!==null?(ye=Math.max(ye,0),Ye=Math.min(Ye,ve.count)):qe!=null&&(ye=Math.max(ye,0),Ye=Math.min(Ye,qe.count));const _t=Ye-ye;if(_t<0||_t===1/0)return;oe.setup(G,k,he,X,ve);let lt,ot=K;if(ve!==null&&(lt=M.get(ve),ot=ce,ot.setIndex(lt)),G.isMesh)k.wireframe===!0?(pe.setLineWidth(k.wireframeLinewidth*ii()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if(G.isLine){let Nt=k.linewidth;Nt===void 0&&(Nt=1),pe.setLineWidth(Nt*ii()),G.isLineSegments?ot.setMode(O.LINES):G.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else G.isPoints?ot.setMode(O.POINTS):G.isSprite&&ot.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Nt=G._multiDrawStarts,be=G._multiDrawCounts,Ht=G._multiDrawCount,je=ve?M.get(ve).bytesPerElement:1,nn=Le.get(k).currentProgram.getUniforms();for(let Ut=0;Ut<Ht;Ut++)nn.setValue(O,"_gl_DrawID",Ut),ot.render(Nt[Ut]/je,be[Ut])}else if(G.isInstancedMesh)ot.renderInstances(ye,_t,G.count);else if(X.isInstancedBufferGeometry){const Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,Nt);ot.renderInstances(ye,_t,be)}else ot.render(ye,_t)};function Mo(y,U,X,k){F!==null&&y.isNodeMaterial&&F.setObject(k,y),yt===!0&&Z.setState(y,X,!1),y.transparent===!0&&y.side===Dt&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,Zn(y,U,k),y.side=un,y.needsUpdate=!0,Zn(y,U,k),y.side=Dt):Zn(y,U,k)}this.compile=function(y,U,X=null){X===null&&(X=y),F!==null&&F.renderStart(y,U,X),T=$.get(X),T.init(U),S.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Kt=this.localClippingEnabled,yt=Z.init(this.clippingPlanes,Kt),yt===!0&&Z.setGlobalState(this.clippingPlanes,U),F!==null&&le.render(T.state.shadowsArray,X,U);const k=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){const he=ue[Me];Mo(he,X,U,G),k.add(he)}else Mo(ue,X,U,G),k.add(ue)}),T=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(y,U,X=null){const k=this.compile(y,U,X);return new Promise(G=>{function ue(){if(k.forEach(function(Me){const ve=Le.get(Me).currentProgram;(ve===void 0||ve.isReady())&&k.delete(Me)}),k.size===0){G(y);return}setTimeout(ue,10)}ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let vr=null;function Oc(y){vr&&vr(y)}function So(){tn.stop()}function yo(){tn.start()}const tn=new Ec;tn.setAnimationLoop(Oc),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(y){vr=y,se.setAnimationLoop(y),y===null?tn.stop():tn.start()},se.addEventListener("sessionstart",So),se.addEventListener("sessionend",yo),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(y,U);const X=se.enabled===!0&&se.isPresenting===!0,k=D!==null&&(te===null||X)&&D.begin(L,te);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,U,te),T=$.get(y,S.length),T.init(U),T.state.textureUnits=Ne.getTextureUnits(),S.push(T),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Lt.setFromArrayCamera(U):Xe.setFromProjectionMatrix(ut,mi,U.reversedDepth),Kt=this.localClippingEnabled,yt=Z.init(this.clippingPlanes,Kt),A=de.get(y,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Me=L.xr.getDepthSensingMesh();Me!==null&&Mr(Me,U,-1/0,L.sortObjects)}Mr(y,U,0,L.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),L.sortObjects===!0&&A.sort(ze,xt),ti=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ti&&P.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),yt===!0&&Z.beginShadows();const G=T.state.shadowsArray;if(le.render(G,y,U),yt===!0&&Z.endShadows(),(k&&D.hasRenderPass())===!1){const Me=A.opaque,he=A.transmissive;if(T.setupLights(),U.isArrayCamera){const ve=U.cameras;if(he.length>0)for(let we=0,Oe=ve.length;we<Oe;we++){const qe=ve[we];Eo(Me,he,y,qe)}ti&&P.render(y);for(let we=0,Oe=ve.length;we<Oe;we++){const qe=ve[we];bo(A,y,qe,qe.viewport)}}else he.length>0&&Eo(Me,he,y,U),ti&&P.render(y),bo(A,y,U)}te!==null&&B===0&&(Ne.updateMultisampleRenderTarget(te),Ne.updateRenderTargetMipmap(te)),k&&D.end(L),y.isScene===!0&&y.onAfterRender(L,y,U),oe.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Ne.setTextureUnits(T.state.textureUnits),yt===!0&&Z.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function Mr(y,U,X,k){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){const Me=U.isArrayCamera?Lt:Xe;if(!y.frustumCulled||y.intersectsFrustum(Me)){k&&Tt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ut);const he=ne.update(y),ve=y.material;ve.visible&&A.push(y,he,ve,X,Tt.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){const Me=U.isArrayCamera?Lt:Xe;if(!y.frustumCulled||y.intersectsFrustum(Me)){const he=ne.update(y),ve=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Tt.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Tt.copy(he.boundingSphere.center)),Tt.applyMatrix4(y.matrixWorld).applyMatrix4(ut)),Array.isArray(ve)){const we=he.groups;for(let Oe=0,qe=we.length;Oe<qe;Oe++){const ye=we[Oe],Ye=ve[ye.materialIndex];Ye&&Ye.visible&&A.push(y,he,Ye,X,Tt.z,ye,U)}}else ve.visible&&A.push(y,he,ve,X,Tt.z,null,U)}}}const ue=y.children;for(let Me=0,he=ue.length;Me<he;Me++)Mr(ue[Me],U,X,k)}function bo(y,U,X,k){const{opaque:G,transmissive:ue,transparent:Me}=y;T.setupLightsView(X),yt===!0&&Z.setGlobalState(L.clippingPlanes,X),k&&pe.viewport(j.copy(k)),G.length>0&&Ms(G,U,X),ue.length>0&&Ms(ue,U,X),Me.length>0&&Ms(Me,U,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Eo(y,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){const ye=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new yi(1,1,{generateMipmaps:!0,type:ye?Ei:jt,minFilter:Ki,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ue=T.state.transmissionRenderTarget[k.id],Me=k.viewport||j;ue.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);const he=L.getRenderTarget(),ve=L.getActiveCubeFace(),we=L.getActiveMipmapLevel();L.setRenderTarget(ue),L.getClearColor(Y),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),ti&&P.render(X);const Oe=L.toneMapping;L.toneMapping=Ii;const qe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),yt===!0&&Z.setGlobalState(L.clippingPlanes,k),Ms(y,X,k),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ye=0,_t=U.length;Ye<_t;Ye++){const lt=U[Ye],{object:ot,geometry:Nt,material:be,group:Ht}=lt;if(be.side===Dt&&ot.layers.test(k.layers)){const je=be.side;be.side=qt,be.needsUpdate=!0,wo(ot,X,k,Nt,be,Ht),be.side=je,be.needsUpdate=!0,ye=!0}}ye===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}L.setRenderTarget(he,ve,we),L.setClearColor(Y,fe),qe!==void 0&&(k.viewport=qe),L.toneMapping=Oe}function Ms(y,U,X){const k=U.isScene===!0?U.overrideMaterial:null;for(let G=0,ue=y.length;G<ue;G++){const Me=y[G],{object:he,geometry:ve,group:we}=Me;let Oe=Me.material;Oe.allowOverride===!0&&k!==null&&(Oe=k),he.layers.test(X.layers)&&wo(he,U,X,ve,Oe,we)}}function wo(y,U,X,k,G,ue){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(L,U,X,k,G,ue),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(L,U,X,k,y,ue),G.transparent===!0&&G.side===Dt&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,L.renderBufferDirect(X,U,k,G,y,ue),G.side=un,G.needsUpdate=!0,L.renderBufferDirect(X,U,k,G,y,ue),G.side=Dt):L.renderBufferDirect(X,U,k,G,y,ue),y.onAfterRender(L,U,X,k,G,ue)}function To(y){let U=0;for(const X of y)X.texture!==null&&U++;return U}function Zn(y,U,X){U.isScene!==!0&&(U=ei);const k=Le.get(y),G=T.state.lights,ue=T.state.shadowsArray,Me=G.state.version,he=ee.getParameters(y,G.state,ue,U,X,T.state.lightProbeGridArray),ve=ee.getProgramCacheKey(he);let we=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;const Oe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=C.get(y.envMap||k.environment,Oe),k.envMapRotation=k.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,we===void 0&&(y.addEventListener("dispose",tt),we=new Map,k.programs=we,k.programVariants=new Map);let qe=we.get(ve);if(qe!==void 0){if(k.currentProgram===qe&&k.lightsStateVersion===Me)return Ro(y,he),qe}else he.uniforms=ee.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,X,he),y.onBeforeCompile(he,L),qe=ee.acquireProgram(he,ve),we.set(ve,qe),k.uniforms=he.uniforms;const ye=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ye.clippingPlanes=Z.uniform),Ro(y,he),k.needsLights=Hc(y),k.lightsStateVersion=Me,k.needsLights&&(ye.ambientLightColor.value=G.state.ambient,ye.lightProbe.value=G.state.probe,ye.sunLights.value=G.state.sun,ye.sunLightShadows.value=G.state.sunShadow,ye.directionalLights.value=G.state.directional,ye.directionalLightShadows.value=G.state.directionalShadow,ye.spotLights.value=G.state.spot,ye.spotLightShadows.value=G.state.spotShadow,ye.rectAreaLights.value=G.state.rectArea,ye.ltc_1.value=G.state.rectAreaLTC1,ye.ltc_2.value=G.state.rectAreaLTC2,ye.pointLights.value=G.state.point,ye.pointLightShadows.value=G.state.pointShadow,ye.hemisphereLights.value=G.state.hemi,ye.sunShadowMatrix.value=G.state.sunShadowMatrix,ye.sunShadowCascade.value=G.state.sunShadowCascade,ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ye.spotLightMatrix.value=G.state.spotLightMatrix,ye.spotLightMap.value=G.state.spotLightMap,ye.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=To(T.state.lightProbeGridArray),k.currentProgram=qe,k.uniformsList=null,qe}function zc(y,U,X,k,G){const ue=Le.get(y),Me=ue.currentProgram.id+","+k+","+G;let he=ue.programVariants.get(Me);return he===void 0?(he=Zn(y,U,X),ue.programVariants.set(Me,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=k,ue.toneMapping=G),he}function Ao(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=ir.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Ro(y,U){const X=Le.get(y);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Bc(y,U,X,k,G){U.isScene!==!0&&(U=ei),Ne.resetTextureUnits();const ue=U.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,he=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ze.workingColorSpace,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,we=C.get(k.envMap||Me,ve),Oe=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!X.morphAttributes.position,Ye=!!X.morphAttributes.normal,_t=!!X.morphAttributes.color;let lt=Ii;k.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(lt=L.toneMapping);const ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=ot!==void 0?ot.length:0,be=Le.get(k),Ht=T.state.lights;if(yt===!0&&(Kt===!0||y!==Q)){const ft=y===Q&&k.id===q;Z.setState(k,y,ft)}let je=!1,nn=!1;k.version===be.__version?be.needsLights&&be.lightsStateVersion!==Ht.state.version||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==we||k.fog===!0&&be.fog!==ue||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Z.numPlanes||be.numIntersection!==Z.numIntersection)||be.vertexAlphas!==Oe||be.vertexTangents!==qe||be.morphTargets!==ye||be.morphNormals!==Ye||be.morphColors!==_t||be.morphTargetsCount!==Nt||be.numLightProbeGrids!==To(T.state.lightProbeGridArray)?je=!0:(be.outputColorSpace!==he||be.toneMapping!==lt)&&(nn=!0):(je=!0,be.__version=k.version);let Ut=be.currentProgram;(je===!0||nn===!0)&&(Ut=nn===!0?zc(k,U,G,he,lt):Zn(k,U,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Ut,be));let Ss=!1,zi=!1,sn=!1;const Je=Ut.getUniforms(),Pt=be.uniforms;if(pe.useProgram(Ut.program)&&(Ss=!0,zi=!0,sn=!0),k.id!==q&&(q=k.id,zi=!0),Ss||Q!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Je.setValue(O,"projectionMatrix",y.projectionMatrix),Je.setValue(O,"viewMatrix",y.matrixWorldInverse);const Rt=Je.map.cameraPosition;Rt!==void 0&&Rt.setValue(O,xi.setFromMatrixPosition(y.matrixWorld)),ht.logarithmicDepthBuffer&&Je.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Je.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,zi=!0,sn=!0)}if(be.needsLights&&(Ht.state.sunShadowMap.length>0&&Je.setValue(O,"sunShadowMap",Ht.state.sunShadowMap,Ne),Ht.state.directionalShadowMap.length>0&&Je.setValue(O,"directionalShadowMap",Ht.state.directionalShadowMap,Ne),Ht.state.spotShadowMap.length>0&&Je.setValue(O,"spotShadowMap",Ht.state.spotShadowMap,Ne),Ht.state.pointShadowMap.length>0&&Je.setValue(O,"pointShadowMap",Ht.state.pointShadowMap,Ne)),G.isSkinnedMesh){Je.setOptional(O,G,"bindMatrix"),Je.setOptional(O,G,"bindMatrixInverse");const ft=G.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Je.setValue(O,"boneTexture",ft.boneTexture,Ne))}G.isBatchedMesh&&(Je.setOptional(O,G,"batchingTexture"),Je.setValue(O,"batchingTexture",G._matricesTexture,Ne),Je.setOptional(O,G,"batchingIdTexture"),Je.setValue(O,"batchingIdTexture",G._indirectTexture,Ne),Je.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&Je.setValue(O,"batchingColorTexture",G._colorsTexture,Ne));const li=X.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&J.update(G,X,Ut),(zi||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,Je.setValue(O,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Pt.envMapIntensity.value=U.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=i0()),zi){if(Je.setValue(O,"toneMappingExposure",L.toneMappingExposure),be.needsLights&&kc(Pt,sn),ue&&k.fog===!0&&ae.refreshFogUniforms(Pt,ue),ae.refreshMaterialUniforms(Pt,k,_e,Ce,T.state.transmissionRenderTarget[y.id]),be.needsLights&&be.numLightProbeGrids>0){const ft=E;let Rt=0;for(const wi of T.state.lightProbeGridArray)wi.texture!==null&&(ft.textures[Rt]=wi.texture,ft.min[Rt]=wi.boundingBox.min,ft.max[Rt]=wi.boundingBox.max,ft.resolution[Rt]=wi.resolution,Rt++);for(const wi in ft)ft[wi].length=Rt;Pt.probesSH.value=ft.textures,Pt.probesMin.value=ft.min,Pt.probesMax.value=ft.max,Pt.probesResolution.value=ft.resolution}ir.upload(O,Ao(be),Pt,Ne)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ir.upload(O,Ao(be),Pt,Ne),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Je.setValue(O,"center",G.center),Je.setValue(O,"modelViewMatrix",G.modelViewMatrix),Je.setValue(O,"normalMatrix",G.normalMatrix),Je.setValue(O,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){const ft=k.uniformsGroups;for(let Rt=0,wi=ft.length;Rt<wi;Rt++){const Lo=ft[Rt];Ae.update(Lo,Ut),Ae.bind(Lo,Ut)}}return Ut}function kc(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Hc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(y,U,X){const k=Le.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Le.get(y.texture).__webglTexture=U,Le.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const X=Le.get(y);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,X=0){te=y,W=U,B=X;let k=null,G=!1,ue=!1;if(y){const he=Le.get(y);if(he.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),j.copy(y.viewport),me.copy(y.scissor),Te=y.scissorTest,pe.viewport(j),pe.scissor(me),pe.setScissorTest(Te),q=-1;return}else if(he.__webglFramebuffer===void 0)Ne.setupRenderTarget(y);else if(he.__hasExternalTextures)Ne.rebindTextures(y,Le.get(y.texture).__webglTexture,Le.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Oe=y.depthTexture;if(he.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(y.width!==Oe.image.width||y.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(y)}}const ve=y.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ue=!0);const we=Le.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(we[U])?k=we[U][X]:k=we[U],G=!0):y.samples>0&&Ne.useMultisampledRTT(y)===!1?k=Le.get(y).__webglMultisampledFramebuffer:Array.isArray(we)?k=we[X]:k=we,j.copy(y.viewport),me.copy(y.scissor),Te=y.scissorTest}else j.copy(Pe).multiplyScalar(_e).floor(),me.copy(et).multiplyScalar(_e).floor(),Te=at;if(X!==0&&(k=V),pe.bindFramebuffer(O.FRAMEBUFFER,k)&&pe.drawBuffers(y,k),pe.viewport(j),pe.scissor(me),pe.setScissorTest(Te),G){const he=Le.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,X)}else if(ue){const he=U;for(let ve=0;ve<y.textures.length;ve++){const we=Le.get(y.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,we.__webglTexture,X,he)}}else if(y!==null&&X!==0){const he=Le.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,X)}q=-1};function Co(y){const U=Le.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=ht.textureFormatReadable(y.format),U.__typeReadable=ht.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,X,k,G,ue,Me,he=0){if(!(y&&y.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Le.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve){pe.bindFramebuffer(O.FRAMEBUFFER,ve);try{const we=y.textures[he],Oe=we.format,qe=we.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);const ye=Co(we);if(ye.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-k&&X>=0&&X<=y.height-G&&O.readPixels(U,X,k,G,re.convert(Oe),re.convert(qe),ue)}finally{const we=te!==null?Le.get(te).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(y,U,X,k,G,ue,Me,he=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Le.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve)if(U>=0&&U<=y.width-k&&X>=0&&X<=y.height-G){pe.bindFramebuffer(O.FRAMEBUFFER,ve);const we=y.textures[he],Oe=we.format,qe=we.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);const ye=Co(we);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,ue.byteLength,O.STREAM_READ),O.readPixels(U,X,k,G,re.convert(Oe),re.convert(qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const _t=te!==null?Le.get(te).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,_t);const lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await yh(O,lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ue),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ye),O.deleteSync(lt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,X=0){const k=Math.pow(2,-X),G=Math.floor(y.image.width*k),ue=Math.floor(y.image.height*k),Me=U!==null?U.x:0,he=U!==null?U.y:0;Ne.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Me,he,G,ue),pe.unbindTexture()},this.copyTextureToTexture=function(y,U,X=null,k=null,G=0,ue=0){let Me,he,ve,we,Oe,qe,ye,Ye,_t;const lt=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(X!==null)Me=X.max.x-X.min.x,he=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,we=X.min.x,Oe=X.min.y,qe=X.isBox3?X.min.z:0;else{const Je=Math.pow(2,-G);Me=Math.floor(lt.width*Je),he=Math.floor(lt.height*Je),y.isDataArrayTexture?ve=lt.depth:y.isData3DTexture?ve=Math.floor(lt.depth*Je):ve=1,we=0,Oe=0,qe=0}k!==null?(ye=k.x,Ye=k.y,_t=k.z):(ye=0,Ye=0,_t=0);const ot=re.convert(U.format),Nt=re.convert(U.type);let be;U.isData3DTexture?(Ne.setTexture3D(U,0),be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ne.setTexture2DArray(U,0),be=O.TEXTURE_2D_ARRAY):(Ne.setTexture2D(U,0),be=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Ht=pe.getParameter(O.UNPACK_ROW_LENGTH),je=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),nn=pe.getParameter(O.UNPACK_SKIP_PIXELS),Ut=pe.getParameter(O.UNPACK_SKIP_ROWS),Ss=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,lt.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Oe),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,qe);const zi=y.isDataArrayTexture||y.isData3DTexture,sn=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const Je=Le.get(y),Pt=Le.get(U),li=Le.get(Je.__renderTarget),ft=Le.get(Pt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,li.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Rt=0;Rt<ve;Rt++)zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(y).__webglTexture,G,qe+Rt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,ue,_t+Rt)),O.blitFramebuffer(we,Oe,we+Me,Oe+he,ye,Ye,ye+Me,Ye+he,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Le.has(y)){const Je=Le.get(y),Pt=Le.get(U);pe.bindFramebuffer(O.READ_FRAMEBUFFER,N),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let li=0;li<ve;li++)zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,G,qe+li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,G),sn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,ue,_t+li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,ue),G!==0?O.blitFramebuffer(we,Oe,we+Me,Oe+he,ye,Ye,ye+Me,Ye+he,O.COLOR_BUFFER_BIT,O.NEAREST):sn?O.copyTexSubImage3D(be,ue,ye,Ye,_t+li,we,Oe,Me,he):O.copyTexSubImage2D(be,ue,ye,Ye,we,Oe,Me,he);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else sn?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(be,ue,ye,Ye,_t,Me,he,ve,ot,Nt,lt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(be,ue,ye,Ye,_t,Me,he,ve,ot,lt.data):O.texSubImage3D(be,ue,ye,Ye,_t,Me,he,ve,ot,Nt,lt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ue,ye,Ye,Me,he,ot,Nt,lt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ue,ye,Ye,lt.width,lt.height,ot,lt.data):O.texSubImage2D(O.TEXTURE_2D,ue,ye,Ye,Me,he,ot,Nt,lt);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Ht),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,je),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,nn),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ss),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(be),pe.unbindTexture()},this.initRenderTarget=function(y){Le.get(y).__webglFramebuffer===void 0&&Ne.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ne.setTextureCube(y,0):y.isData3DTexture?Ne.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ne.setTexture2DArray(y,0):Ne.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){W=0,B=0,te=null,pe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Ke=(s,e,t)=>Math.max(e,Math.min(t,s)),Pi=(s,e,t)=>s+(e-s)*t,Uc=(s,e,t)=>{const i=Ke((t-s)/(e-s),0,1);return i*i*(3-2*i)},Ee=(s,e,t,i)=>Pi(s,e,1-Math.exp(-t*i)),v=(s=0,e=1)=>s+Math.random()*(e-s),ls=(s,e)=>Math.floor(v(s,e+1)),We=s=>Math.random()<s,dt=s=>s[Math.floor(Math.random()*s.length)];class Fl{constructor(e=1337){this.s=e>>>0}next(){return this.s^=this.s<<13,this.s^=this.s>>>17,this.s^=this.s<<5,(this.s>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}}function mo(s,e){const t=document.createElement("canvas");t.width=t.height=s;const i=t.getContext("2d");e(i,s);const n=new Zh(t);return n.colorSpace=$t,n}function Yn(s="#ffcf99"){return mo(128,(e,t)=>{const i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);i.addColorStop(0,"#ffffff"),i.addColorStop(.13,s),i.addColorStop(.38,s+"99"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)})}function Fc(){return mo(128,(s,e)=>{const t=s.createRadialGradient(e/2,e/2,4,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,.82)"),t.addColorStop(.38,"rgba(255,255,255,.34)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,e,e)})}function s0(){return mo(128,(s,e)=>{s.translate(e/2,e/2);for(let t=0;t<26;t++){const i=Math.random()*Math.PI*2,n=Math.random()*e*.38,r=Math.random()*e*.075+2;s.beginPath(),s.arc(Math.cos(i)*n,Math.sin(i)*n,r,0,Math.PI*2),s.fillStyle=`rgba(${80+Math.random()*70},${3+Math.random()*12},${5+Math.random()*10},${.25+Math.random()*.45})`,s.fill()}s.beginPath(),s.arc(0,0,e*.17,0,Math.PI*2),s.fillStyle="rgba(86,4,6,.75)",s.fill()})}function ui(s,e=.08){const t=new ie(s),i={};return t.getHSL(i),t.setHSL((i.h+v(-.012,.012)+1)%1,Ke(i.s+v(-e*.35,e*.35),0,1),Ke(i.l+v(-e,e),.02,.97)),t}function jr(s){const e=Math.floor(s/60),t=Math.floor(s%60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}const Ol=()=>window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;function Vt(s,e,t,i,n={}){const r=new Be(new nt(s,e,t),new st({color:i,roughness:n.roughness??.82,metalness:n.metalness??.05,...n}));return r.castShadow=n.castShadow??!0,r.receiveShadow=n.receiveShadow??!0,r}const Ka=156,ri=Ka/2,cs=1.5,ea=new fo,r0=new w,a0=new w;function Zs(s,e){const t=[[[0,15],[0,2]],[[0,2],[10,-8]],[[10,-8],[22,-15]],[[0,2],[-13,-4]],[[-13,-4],[-23,-15]],[[0,2],[4,-20]],[[4,-20],[-2,-36]]];let i=1/0;for(const[[n,r],[a,o]]of t){const c=a-n,l=o-r,h=Ke(((s-n)*c+(e-r)*l)/(c*c+l*l),0,1);i=Math.min(i,Math.hypot(s-(n+c*h),e-(r+l*h)))}return i}class o0{constructor(e,t){this.scene=e,this.game=t,this.size=Ka,this.craters=[],this.colliders=[],this.colliderMeshes=[],this.trees=[],this.vehicles=[],this.pickups=[],this.terrainCells=[],this.cellMap=new Map,this.buildings=[],this.ray=new fo,this.ray.far=300,this.safeZone={x:0,z:13,r:7},this.rng=new Fl(7331),this.time=0,this.sky=null,this.sunLight=null,this.initSky(),this.initTerrain(),this.initScenery(),this.initBuildings(),this.initVehicles(),this.initLoot(),this.initExtraction()}baseHeight(e,t){let i=.35;i+=Math.sin(e*.052+1.4)*Math.cos(t*.047-.6)*1.15,i+=Math.sin((e+t)*.031)*.62,i+=Math.cos((e-t)*.071)*.28;const n=Math.exp(-((e-40)**2+(t+25)**2)/460)*5.2,r=Math.exp(-((e+47)**2+(t-29)**2)/620)*4,a=Math.exp(-((e-55)**2)/500)*Math.exp(-((t-20)**2)/1300)*2.8;i+=n+r+a;const o=Math.exp(-((e+32)**2+(t-26)**2)/170);i-=o*3.2;const c=Uc(5,25,Math.hypot(e,t-7));return i=Pi(.72,i,c),i}heightAt(e,t){let i=this.baseHeight(e,t);for(const n of this.craters){const r=Math.hypot(e-n.x,t-n.z);if(r<n.r){const a=1-r/n.r;i-=n.depth*Math.pow(a,1.5)}}return Math.round(i*5)/5}initSky(){const e=new ji(420,32,18),t=new en({side:qt,depthWrite:!1,uniforms:{top:{value:new ie(1583405)},mid:{value:new ie(5402480)},horizon:{value:new ie(13153422)},sunDir:{value:new w(.48,.63,.61).normalize()}},vertexShader:"varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorld = normalize(wp.xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vWorld; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 sunDir;
        void main(){
          float h = clamp(vWorld.y, -0.15, 1.0);
          vec3 c = mix(horizon, mid, smoothstep(-0.03, 0.26, h));
          c = mix(c, top, smoothstep(0.2, 0.78, h));
          float sun = pow(max(dot(normalize(vWorld), sunDir), 0.0), 340.0);
          float halo = pow(max(dot(normalize(vWorld), sunDir), 0.0), 10.0);
          c += vec3(1.0,0.67,0.34) * sun * 1.5 + vec3(0.55,0.32,0.13) * halo * 0.22;
          c += vec3(0.04,0.015,0.0) * (1.0 - h);
          gl_FragColor = vec4(c,1.0);
        }`});this.sky=new Be(e,t),this.sky.frustumCulled=!1,this.scene.add(this.sky);const i=new Zi(new Fi({map:Yn("#ffcf8e"),color:16767136,transparent:!0,blending:Mt,depthWrite:!1,opacity:.78}));i.position.set(170,185,210),i.scale.set(95,95,1),this.scene.add(i),this.sunSprite=i;const n=new rd(12111818,3027234,1.55);this.scene.add(n);const r=new dl(16767406,3.05);r.position.set(34,58,28),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.left=-50,r.shadow.camera.right=50,r.shadow.camera.top=50,r.shadow.camera.bottom=-50,r.shadow.camera.near=1,r.shadow.camera.far=160,r.shadow.bias=-25e-5,r.shadow.normalBias=.035,this.scene.add(r),this.sunLight=r;const a=new dl(7114651,.48);a.position.set(-40,20,-25),this.scene.add(a),this.scene.fog=new ao(9345676,.0075);const o=Fc();this.clouds=new zt;for(let h=0;h<18;h++){const d=new Zi(new Fi({map:o,transparent:!0,opacity:v(.05,.14),depthWrite:!1,color:new ie(13618104),blending:Bn})),u=v(0,Math.PI*2),m=v(55,190);d.position.set(Math.cos(u)*m,v(35,65),Math.sin(u)*m),d.scale.set(v(30,65),v(8,18),1),d.userData.speed=v(.08,.28),this.clouds.add(d)}this.scene.add(this.clouds);const c=new st({color:4478540,roughness:1,flatShading:!0}),l=new st({color:3754819,roughness:1,flatShading:!0});for(let h=0;h<17;h++){const d=h/17*Math.PI*2+v(-.1,.1),u=v(115,175),m=v(14,34),g=new gr(v(14,34),m,v(5,8),1),_=new Be(g,h%2?c:l);_.position.set(Math.cos(d)*u,m*.42-1,Math.sin(d)*u),_.rotation.y=v(0,Math.PI),this.scene.add(_)}}initTerrain(){const e=Math.floor(Ka/cs),t=[],i=new nt(cs*1.02,1.8,cs*1.02),n=new st({roughness:.98,metalness:0});this.terrainMesh=new fi(i,n,e*e),this.terrainMesh.receiveShadow=!0,this.terrainMesh.castShadow=!1,this.terrainMesh.frustumCulled=!1;const r=new ke,a=new ie;let o=0;for(let R=0;R<e;R++)for(let E=0;E<e;E++){const A=(R-e/2+.5)*cs,T=(E-e/2+.5)*cs,x=this.heightAt(A,T),S=Zs(A,T),D=Math.hypot(A+32,T-26),L=Math.abs(this.baseHeight(A+1,T)-this.baseHeight(A-1,T))+Math.abs(this.baseHeight(A,T+1)-this.baseHeight(A,T-1));let I;D<11.8?I=new ie(5590837):S<1.7?I=new ie(8086340):S<2.7?I=new ie(6971454):L>.65?I=new ie(5988675):I=new ie(5466681);const F={};I.getHSL(F),I.setHSL(F.h+v(-.015,.015),F.s+v(-.05,.05),F.l+v(-.055,.065)),D<9.8&&I.multiplyScalar(.68),a.copy(I),r.makeTranslation(A,x-.9,T),this.terrainMesh.setMatrixAt(o,r),this.terrainMesh.setColorAt(o,a);const V={x:A,z:T,h:x,idx:o,hidden:!1,baseColor:a.clone()};t.push(V),this.cellMap.set(`${R},${E}`,V),o++}this.terrainCells=t,this.terrainMesh.count=o,this.terrainMesh.instanceMatrix.needsUpdate=!0,this.terrainMesh.instanceColor.needsUpdate=!0,this.scene.add(this.terrainMesh);const c=this.baseHeight(-32,26)+.35;this.waterY=c;const l=new Be(new On(13,64),new id({color:3365720,roughness:.2,metalness:.08,transparent:!0,opacity:.72,transmission:.1,clearcoat:.8,clearcoatRoughness:.15,side:Dt}));l.rotation.x=-Math.PI/2,l.position.set(-32,c,26),l.receiveShadow=!0,this.scene.add(l),this.water=l;const h=new Be(new On(13.1,64),new gt({color:9422008,transparent:!0,opacity:.07,blending:Mt,depthWrite:!1,side:Dt}));h.rotation.x=-Math.PI/2,h.position.set(-32,c+.02,26),this.scene.add(h);const d=new nt(.055,.34,.055);d.translate(0,.17,0);const u=new st({roughness:1,metalness:0}),m=2600;this.grass=new fi(d,u,m),this.grass.frustumCulled=!1;const g=new ke,_=new Xt,f=new w,p=new w;let b=0;for(let R=0;R<m*2&&b<m;R++){const E=v(-ri+4,ri-4),A=v(-ri+4,ri-4);if(Math.hypot(E,A-8)<9||Zs(E,A)<2.2||Math.hypot(E+32,A-26)<12)continue;const T=this.heightAt(E,A);p.set(E+v(-.35,.35),T,A+v(-.35,.35)),_.setFromAxisAngle(new w(0,1,0),v(0,Math.PI)),f.set(v(.7,1.3),v(.7,1.8),v(.7,1.3)),g.compose(p,_,f),this.grass.setMatrixAt(b,g);const x=new ie().setHSL(v(.17,.26),v(.25,.45),v(.25,.42));this.grass.setColorAt(b,x),b++}this.grass.count=b,this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor.needsUpdate=!0,this.scene.add(this.grass)}initScenery(){const e=[];for(let g=0;g<34;g++){let _,f,p=!1;for(let b=0;b<30&&!p;b++)_=v(-ri+8,ri-8),f=v(-ri+8,ri-8),p=Math.hypot(_,f-8)>17&&Zs(_,f)>3.2&&Math.hypot(_+32,f-26)>14&&!e.some(R=>Math.hypot(R[0]-_,R[1]-f)<4.5);p&&e.push([_,f])}this.treePositions=e;const t=[],i=[];for(const[g,_]of e){const f=this.heightAt(g,_),p=v(3.4,6.8),b=v(.34,.62),R={x:g,z:_,h:f,height:p,trunk:[],leaves:[],alive:!0,collider:null},E=Math.ceil(p/.48);for(let S=0;S<E;S++){const D={x:g+v(-.05,.05),y:f+S*.47,z:_+v(-.05,.05),sx:b*2,sy:.5,sz:b*2,color:new ie(5914923).offsetHSL(0,0,v(-.05,.06)),hidden:!1,idx:t.length};t.push(D),R.trunk.push(D.idx)}const A=f+p*.7,T=v(1.7,2.8),x=18+Math.floor(v(0,16));for(let S=0;S<x;S++){const D=v(0,Math.PI*2),L=v(0,T),I=A+v(-1.2,1.8)*(1-L/(T+.1)),F=v(.7,1.2),V={x:g+Math.cos(D)*L,y:I,z:_+Math.sin(D)*L,sx:F,sy:v(.6,1),sz:F,color:new ie().setHSL(v(.22,.33),v(.3,.48),v(.16,.3)),hidden:!1,idx:i.length};i.push(V),R.leaves.push(V.idx)}this.trees.push(R)}const n=(g,_,f)=>{const p=new nt(1,1,1),b=new fi(p,_,g.length);b.castShadow=f,b.receiveShadow=!0,b.frustumCulled=!1;const R=new ke,E=new w,A=new Xt,T=new w;return g.forEach((x,S)=>{E.set(x.x,x.y,x.z),T.set(x.sx,x.sy,x.sz),R.compose(E,A,T),b.setMatrixAt(S,R),b.setColorAt(S,x.color)}),b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,this.scene.add(b),{mesh:b,cells:g}};this.trunkData=n(t,new st({roughness:.95}),!0),this.leafData=n(i,new st({roughness:.92}),!0);for(const g of this.trees){const _=new gi(new w(g.x-.42,g.h,g.z-.42),new w(g.x+.42,g.h+g.height,g.z+.42));g.collider=_,this.addCollider(_,"wood")}const r=[];for(let g=0;g<70;g++){let _=v(-ri+6,ri-6),f=v(-ri+6,ri-6);if(Math.hypot(_,f-8)<12||Math.hypot(_+32,f-26)<13)continue;const p=this.heightAt(_,f),b=2+Math.floor(v(0,5));for(let R=0;R<b;R++)r.push({x:_+v(-.45,.45),y:p+v(.02,.22),z:f+v(-.45,.45),sx:v(.25,.8),sy:v(.2,.55),sz:v(.25,.75),color:new ie().setHSL(v(.12,.18),v(.03,.12),v(.2,.36)),hidden:!1,idx:0})}const a=new nt(1,1,1),o=new fi(a,new st({roughness:1}),r.length);o.castShadow=!0,o.receiveShadow=!0;const c=new ke,l=new w,h=new Xt,d=new w;r.forEach((g,_)=>{g.idx=_,l.set(g.x,g.y,g.z),d.set(g.sx,g.sy,g.sz),c.compose(l,h,d),o.setMatrixAt(_,c),o.setColorAt(_,g.color)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0,this.scene.add(o),this.rockData={mesh:o,cells:r};const u=[];for(let g=0;g<3;g++){const _=-.5+g*.9;for(let f=0;f<7;f++){const p=Math.cos(_)*(8+f%2*.2)+(f-3)*.55,b=9+Math.sin(_)*8+f%2*.18,R=this.heightAt(p,b);for(let E=0;E<2+f%2;E++)u.push({x:p,y:R+.17+E*.32,z:b,sx:.52,sy:.28,sz:.4,color:new ie().setHSL(.12,.18,v(.3,.4))})}}const m=new fi(new nt(1,1,1),new st({roughness:1}),u.length);m.castShadow=!0,m.receiveShadow=!0,u.forEach((g,_)=>{l.set(g.x,g.y,g.z),d.set(g.sx,g.sy,g.sz),c.compose(l,h,d),m.setMatrixAt(_,c),m.setColorAt(_,g.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,this.scene.add(m)}initBuildings(){const e=[{x:19,z:-17,w:12,d:9,h:5.4,seed:3,label:"FARMHOUSE RUIN"},{x:-20,z:-14,w:9,d:8,h:4.2,seed:8,label:"DEPOT RUIN"},{x:-3,z:-38,w:15,d:10,h:7.2,seed:12,label:"CHAPEL RUIN"}];for(const t of e)this.buildRuin(t)}buildRuin(e){const t=new Fl(e.seed*991),i=.72,n=this.heightAt(e.x,e.z),r=[],a=[7170909,7828322,6184272,8485992,5593163],o=(S,D,L,I,F=i,V=i,N=i)=>{r.push({x:S,y:D,z:L,sx:F*.96,sy:V*.96,sz:N*.96,color:ui(I,.08)})},c=(S,D,L,I,F,V,N)=>{for(let z=L;z<I;z+=i)for(let W=0;W<F;W+=i){const B=S==="x"?z:D,te=S==="x"?D:z;let q=!1;for(const Q of V)z>Q.a&&z<Q.b&&W>Q.c&&W<Q.d&&(q=!0);if(W>F-i*1.4&&t.chance(.35)&&(q=!0),t.chance(.018)&&(q=!0),!q){const Q=t.pick(a),j=t.chance(.12)?t.range(-.1,.1):0;o(B+(S==="z"?j:0),n+W+i/2,te+(S==="x"?j:0),Q)}}},l=e.w/2,h=e.d/2,d={a:-1.2,b:1.2,c:0,d:2.5},u={a:-l*.7,b:-l*.35,c:1.5,d:3},m={a:l*.3,b:l*.65,c:1.4,d:2.9};c("x",e.z+h,e.x-l,e.x+l,e.h,[d,u,m]),c("x",e.z-h,e.x-l,e.x+l,e.h*.88,[{a:e.x-2.4,b:e.x+3.4,c:0,d:3.1}]),c("z",e.x-l,e.z-h,e.z+h,e.h,[{a:e.z-1.8,b:e.z+1,c:1.6,d:3.4}]),c("z",e.x+l,e.z-h,e.z+h,e.h*.94,[{a:e.z+.3,b:e.z+2.6,c:1.2,d:3.1}]);for(let S=0;S<18;S++){const D=e.x+t.range(-l,l),L=e.z+t.range(-h,h);t.chance(.7)&&o(D,n+e.h+t.range(-.3,.4),L,t.pick([4996654,4011048,6377531]),t.range(.8,2.6),t.range(.12,.22),t.range(.16,.28))}for(let S=0;S<55;S++){const D=e.x+t.range(-l-1.5,l+1.5),L=e.z+t.range(-h-1.5,h+1.5),I=this.heightAt(D,L);o(D,I+t.range(.05,.28),L,t.pick(a),t.range(.22,.7),t.range(.15,.5),t.range(.22,.7))}const g=new nt(1,1,1),_=new fi(g,new st({roughness:.96}),r.length);_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1;const f=new ke,p=new w,b=new Xt,R=new w;r.forEach((S,D)=>{S.idx=D,S.hidden=!1,p.set(S.x,S.y,S.z),R.set(S.sx,S.sy,S.sz),f.compose(p,b,R),_.setMatrixAt(D,f),_.setColorAt(D,S.color)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0,this.scene.add(_);const E={...e,cells:r,mesh:_,colliders:[],baseY:n},A=(S,D,L,I)=>{const F=new gi(new w(S-L/2,n,D-I/2),new w(S+L/2,n+e.h,D+I/2));E.colliders.push(F),this.addCollider(F,"stone")};A(e.x-l*.38,e.z+h,l*.76,.75),A(e.x+l*.38,e.z+h,l*.76,.75),A(e.x,e.z-h,e.w*.72,.75),A(e.x-l,e.z,.75,e.d),A(e.x+l,e.z,.75,e.d),this.buildings.push(E);const T=2+Math.floor(t.range(0,2));for(let S=0;S<T;S++){const D=e.x+t.range(-l*.55,l*.55),L=e.z+t.range(-h*.55,h*.55);this.addCrate(D,this.heightAt(D,L),L,t.chance(.45))}const x=new Be(new On(t.range(1.5,3.2),20),new gt({color:1446670,transparent:!0,opacity:.6,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(e.x+t.range(-l,l),n+.02,e.z+t.range(-h,h)),x.scale.y=.65,this.scene.add(x)}addCrate(e,t,i,n){const r=new zt,a=Vt(.78,.55,.55,6179373,{roughness:.95});a.position.y=.28,r.add(a);const o=Vt(.82,.08,.6,7889211);o.position.y=.58,r.add(o);const c=Vt(.84,.07,.61,2828834);return c.position.y=.37,r.add(c),r.position.set(e,t,i),r.rotation.y=v(0,Math.PI),this.scene.add(r),n&&this.game.queueLootAt?.(e,t+.5,i),r}initVehicles(){this.addVehicle(10,5,.4,4082743,"truck"),this.addVehicle(-10,1,-1.1,7028785,"car"),this.addVehicle(24,-11,2.1,4803394,"car")}addVehicle(e,t,i,n,r){const a=new zt,o=this.heightAt(e,t),c=new Ji(.36,.36,.24,8),l=new st({color:1513750,roughness:.95}),h=(u,m)=>{const g=new Be(c,l);g.rotation.z=Math.PI/2,g.position.set(u,.36,m),g.castShadow=!0,a.add(g)},d=new ie(n);if(r==="truck"){const u=Vt(2.05,.5,4.4,n);u.position.y=.66,a.add(u);const m=Vt(1.9,1.25,1.55,n);m.position.set(0,1.42,1.2),a.add(m);const g=Vt(1.78,.5,1.1,d.clone().offsetHSL(0,0,-.04));g.position.set(0,1.04,2.3),a.add(g);const _=Vt(1.92,.65,2.25,5198143);_.position.set(0,1.1,-.85),a.add(_);const f=Vt(1.85,.14,2.2,3159595);f.position.set(0,1.74,-.85),a.add(f),h(-.9,1.45),h(.9,1.45),h(-.9,-1.45),h(.9,-1.45);const p=new gi(new w(e-1.3,o,t-2.6),new w(e+1.3,o+2.1,t+2.6));this.addCollider(p,"metal"),this.vehicles.push({group:a,box:p,kind:r})}else{const u=Vt(1.72,.52,3.5,n);u.position.y=.62,a.add(u);const m=Vt(1.5,.62,1.75,d.clone().offsetHSL(0,0,-.03));m.position.set(0,1.12,-.15),a.add(m);const g=Vt(1.42,.16,1.55,d.clone().offsetHSL(0,0,.06));g.position.set(0,1.45,-.2),a.add(g);const _=Vt(1.38,.42,.08,2504244,{metalness:.3,roughness:.2});_.position.set(0,1.16,.73),a.add(_),h(-.82,1.15),h(.82,1.15),h(-.82,-1.15),h(.82,-1.15);const f=new gi(new w(e-1.05,o,t-2),new w(e+1.05,o+1.6,t+2));this.addCollider(f,"metal"),this.vehicles.push({group:a,box:f,kind:r})}a.position.set(e,o,t),a.rotation.y=i,this.scene.add(a)}addCollider(e,t="stone"){this.colliders.push({box:e,kind:t});const i=e.getSize(new w),n=e.getCenter(new w),r=new nt(i.x,i.y,i.z),a=new gt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),o=new Be(r,a);return o.position.copy(n),o.userData.worldKind=t,this.scene.add(o),this.colliderMeshes.push(o),o}initLoot(){this.addPickup("rifle",4.4,.6,6.8,"WEAPON"),this.addPickup("ammo_rifle",-3.2,.4,7.2,"AMMO"),this.addPickup("shotgun",-20,.4,-13,"WEAPON"),this.addPickup("ammo_shotgun",-18.8,.4,-15.2,"AMMO"),this.addPickup("sniper",19,.4,-17.5,"WEAPON"),this.addPickup("ammo_sniper",21,.4,-16,"AMMO"),this.addPickup("smg",-3.2,.4,-36.5,"WEAPON"),this.addPickup("grenade",2.5,.4,5.8,"FRAG"),this.addPickup("grenade",12.4,.4,3.2,"FRAG"),this.addPickup("medkit",-6,.4,2,"MED"),this.addPickup("rocket",10,.4,2.5,"HEAVY")}addPickup(e,t,i,n,r){const a=new zt,o=this.heightAt(t,n)+.6,c=e.includes("ammo")?13673810:e==="medkit"?14147280:e==="grenade"?10194276:9280138,l=Vt(e.includes("ammo")?.36:.5,e.includes("ammo")?.26:.18,e.includes("ammo")?.24:.75,c,{roughness:.55,metalness:.28});e==="grenade"&&(l.geometry.dispose(),l.geometry=new ji(.16,8,6),l.position.y=.1),a.add(l);const h=new Be(new ho(.4,.018,6,24),new gt({color:14268011,transparent:!0,opacity:.72}));h.rotation.x=Math.PI/2,h.position.y=-.26,a.add(h);const d=new Zi(new Fi({map:Yn(e.includes("ammo")?"#f2c167":"#ff845e"),color:16777215,transparent:!0,opacity:.34,blending:Mt,depthWrite:!1}));return d.scale.set(1.5,1.5,1),a.add(d),a.position.set(t,o,n),a.userData={type:e,label:r,baseY:o,phase:v(0,10),group:a},this.scene.add(a),this.pickups.push(a),a}initExtraction(){const e=new zt,t=this.heightAt(-2,15);e.position.set(-2,t,15);const i=new Be(new Xn(2.6,3,40),new gt({color:8312514,transparent:!0,opacity:.45,side:Dt,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(0,.05,0),e.add(i);for(let n=0;n<12;n++){const r=n/12*Math.PI*2,a=Vt(.08,.55,.08,8312514,{roughness:.3});a.material.emissive=new ie(2780255),a.position.set(Math.cos(r)*2.8,.27,Math.sin(r)*2.8),e.add(a)}this.scene.add(e),this.extraction=e,this.extractionRing=i}addBloodDecal(e,t,i,n=4851464){}scatterLootAt(e,t){if(We(.35)){const i=dt(["ammo_rifle","ammo_shotgun","grenade","medkit"]),n=this.heightAt(e,t);this.addPickup(i,e+v(-.5,.5),n,t+v(-.5,.5),i.includes("ammo")?"AMMO":"SUPPLY")}}destroyAt(e,t,i,n=.55){const r={x:e,z:t,r:i,depth:n};this.craters.push(r);for(const c of this.terrainCells){if(c.hidden)continue;if(Math.hypot(c.x-e,c.z-t)<i){c.hidden=!0;const h=new ke().makeScale(0,0,0);this.terrainMesh.setMatrixAt(c.idx,h)}}this.terrainMesh.instanceMatrix.needsUpdate=!0;const a=this.heightAt(e,t),o=new Be(new On(i*.96,22),new st({color:1841170,roughness:1,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-1}));o.rotation.x=-Math.PI/2,o.position.set(e,a+.025,t),o.scale.y=v(.7,1),this.scene.add(o);for(let c=0;c<10;c++){const l=v(0,Math.PI*2),h=i*v(.7,1.05),d=e+Math.cos(l)*h,u=t+Math.sin(l)*h,m=this.heightAt(d,u),g=Vt(v(.15,.45),v(.12,.34),v(.15,.45),3749676,{castShadow:!1});g.position.set(d,m+.1,u),g.rotation.set(v(0,2),v(0,3),v(0,2)),this.scene.add(g)}for(const c of this.trees)c.alive&&Math.hypot(c.x-e,c.z-t)<i+2.2&&this.destroyTree(c);for(const c of this.buildings){let l=!1;for(const h of c.cells)if(!h.hidden&&Math.hypot(h.x-e,h.z-t)<i*.8&&h.y-c.baseY<i){h.hidden=!0;const d=new ke().makeScale(0,0,0);c.mesh.setMatrixAt(h.idx,d),l=!0}l&&(c.mesh.instanceMatrix.needsUpdate=!0)}for(const c of this.rockData.cells)if(!c.hidden&&Math.hypot(c.x-e,c.z-t)<i*.8){c.hidden=!0;const l=new ke().makeScale(0,0,0);this.rockData.mesh.setMatrixAt(c.idx,l),this.rockData.mesh.instanceMatrix.needsUpdate=!0}}destroyTree(e){if(!e.alive)return;e.alive=!1;const t=new ke().makeScale(0,0,0);for(const i of e.trunk)this.trunkData.mesh.setMatrixAt(i,t);for(const i of e.leaves)this.leafData.mesh.setMatrixAt(i,t);if(this.trunkData.mesh.instanceMatrix.needsUpdate=!0,this.leafData.mesh.instanceMatrix.needsUpdate=!0,e.collider){const i=this.colliders.findIndex(r=>r.box===e.collider);i>=0&&this.colliders.splice(i,1);const n=this.colliderMeshes.find(r=>{const a=r.position;return Math.abs(a.x-e.x)<.6&&Math.abs(a.z-e.z)<.6&&a.y>e.h+.5});if(n){n.parent?.remove(n);const r=this.colliderMeshes.indexOf(n);r>=0&&this.colliderMeshes.splice(r,1)}}}raycast(e,t,i=200,n=!0){ea.set(e,t),ea.far=i;let r=null;const a=ea.intersectObjects(this.colliderMeshes,!1);if(a.length){const o=a[0];r={distance:o.distance,point:o.point.clone(),normal:o.face?.normal?.clone().transformDirection(o.object.matrixWorld)||t.clone().negate(),kind:o.object.userData.worldKind||"world",object:o.object}}if(n){const o=this.rayTerrain(e,t,Math.min(i,r?.distance??i));o&&(!r||o.distance<r.distance)&&(r=o)}return r}rayTerrain(e,t,i){let n=.2;const r=Math.min(i,220);for(;n<r;){const a=r0.copy(e).addScaledVector(t,n),o=this.heightAt(a.x,a.z);if(a.y<=o+.02){let c=Math.max(0,n-.35),l=n;for(let f=0;f<8;f++){const p=(c+l)/2,b=a0.copy(e).addScaledVector(t,p);b.y<=this.heightAt(b.x,b.z)?l=p:c=p}const h=(c+l)/2,d=e.clone().addScaledVector(t,h),u=.3,m=this.heightAt(d.x-u,d.z)-this.heightAt(d.x+u,d.z),g=this.heightAt(d.x,d.z-u)-this.heightAt(d.x,d.z+u),_=new w(m,u*2,g).normalize();return{distance:h,point:d,normal:_,kind:"ground",object:this.terrainMesh}}n+=Math.max(.2,n*.03)}return null}resolveCollision(e,t,i=1.7){let n=!1;for(const{box:r}of this.colliders){if(e.y+i<r.min.y||e.y>r.max.y)continue;const a=Ke(e.x,r.min.x,r.max.x),o=Ke(e.z,r.min.z,r.max.z);let c=e.x-a,l=e.z-o;const h=c*c+l*l;if(h<t*t){const d=Math.sqrt(h);if(d<1e-4){const u=(r.min.x+r.max.x)/2,m=(r.min.z+r.max.z)/2;c=e.x-u,l=e.z-m;const g=Math.hypot(c,l)||1;e.x=(r.min.x+r.max.x)/2+c/g*((r.max.x-r.min.x)/2+t),e.z=(r.min.z+r.max.z)/2+l/g*((r.max.z-r.min.z)/2+t)}else{const u=t-d;e.x+=c/d*u,e.z+=l/d*u}n=!0}}return n}inWater(e,t){return Math.hypot(e+32,t-26)<12.5&&this.heightAt(e,t)<this.waterY+.1}randomFieldPoint(e=14,t=68){for(let i=0;i<50;i++){const n=v(0,Math.PI*2),r=v(e,t),a=Math.cos(n)*r,o=Math.sin(n)*r+5;if(!(Zs(a,o)<2||Math.hypot(a+32,o-26)<14)&&!this.buildings.some(c=>Math.abs(a-c.x)<c.w/2+1&&Math.abs(o-c.z)<c.d/2+1)&&!this.trees.some(c=>c.alive&&Math.hypot(c.x-a,c.z-o)<2))return new w(a,this.heightAt(a,o),o)}return new w(v(-20,20),0,v(-10,20))}update(e,t){this.time+=e,this.water&&(this.water.position.y=this.waterY+Math.sin(t*.7)*.02);for(const i of this.pickups)i.userData.collected||(i.rotation.y+=e*.85,i.position.y=i.userData.baseY+Math.sin(t*1.8+i.userData.phase)*.09);for(const i of this.clouds.children)i.position.x+=e*i.userData.speed,i.position.x>210&&(i.position.x=-210);this.extractionRing&&(this.extractionRing.material.opacity=.3+Math.sin(t*2)*.14)}}const mt=new ke,Wi=new w,cn=new Xt,Xi=new w;new ie;const Nn=new w(0,1,0);class l0{constructor(e,t){this.scene=e,this.game=t,this.world=t.world,this.blood=[],this.sparks=[],this.gibs=[],this.tracers=[],this.smoke=[],this.fire=[],this.flashes=[],this.stains=[],this.fires=[],this.time=0,this.bloodMesh=null,this.sparkMesh=null,this.gibMesh=null,this.stainMesh=null,this.initBlood(),this.initSparks(),this.initGibs(),this.initStains(),this.initSmoke(),this.initTracers(),this.muzzleLight=new Zr(16757086,0,9,2),this.muzzleLight.castShadow=!1,this.scene.add(this.muzzleLight),this.muzzleTimer=0,this.muzzleSprite=new Zi(new Fi({map:Yn("#ffd29a"),color:16777215,transparent:!0,opacity:0,blending:Mt,depthWrite:!1})),this.muzzleSprite.scale.set(1.8,1.8,1),this.scene.add(this.muzzleSprite),this.lightningLight=new Zr(13363199,0,30,1.5),this.scene.add(this.lightningLight)}initBlood(){const t=new nt(1,1,1),i=new st({roughness:.56,metalness:.02});this.bloodMesh=new fi(t,i,3200),this.bloodMesh.frustumCulled=!1,this.bloodMesh.castShadow=!1,this.bloodMesh.receiveShadow=!1,this.scene.add(this.bloodMesh);for(let n=0;n<3200;n++)this.blood.push({active:!1,pos:new w,vel:new w,life:0,maxLife:1,size:.04,rot:new Yt,spin:new w,color:new ie(6031113),trail:0,floor:!0}),mt.makeScale(0,0,0),this.bloodMesh.setMatrixAt(n,mt);this.bloodMesh.instanceMatrix.needsUpdate=!0,this.bloodIdx=0}initSparks(){const t=new nt(1,1,1),i=new gt({color:16761464,transparent:!0,opacity:.95,blending:Mt,depthWrite:!1});this.sparkMesh=new fi(t,i,900),this.sparkMesh.frustumCulled=!1,this.scene.add(this.sparkMesh);for(let n=0;n<900;n++)this.sparks.push({active:!1,pos:new w,vel:new w,life:0,maxLife:1,size:.03}),mt.makeScale(0,0,0),this.sparkMesh.setMatrixAt(n,mt);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkIdx=0}initGibs(){const t=new nt(1,1,1),i=new st({roughness:.72,metalness:.01});this.gibMesh=new fi(t,i,850),this.gibMesh.castShadow=!0,this.gibMesh.receiveShadow=!0,this.gibMesh.frustumCulled=!1,this.scene.add(this.gibMesh);for(let n=0;n<850;n++)this.gibs.push({active:!1,pos:new w,vel:new w,rot:new Yt,spin:new w,size:.12,life:0,color:new ie(8000789),trail:0,floor:!0,bounce:.26,friction:.62,kind:"flesh"}),mt.makeScale(0,0,0),this.gibMesh.setMatrixAt(n,mt);this.gibMesh.instanceMatrix.needsUpdate=!0,this.gibIdx=0}initStains(){const t=s0(),i=new gt({map:t,transparent:!0,opacity:.67,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:Dt});this.stainMesh=new fi(new _s(1,1),i,620),this.stainMesh.frustumCulled=!1,this.stainMesh.receiveShadow=!1,this.stainMesh.renderOrder=2,this.scene.add(this.stainMesh);for(let n=0;n<620;n++)this.stains.push({active:!1,life:0}),mt.makeScale(0,0,0),this.stainMesh.setMatrixAt(n,mt),this.stainMesh.setColorAt(n,new ie(4917e3));this.stainMesh.instanceMatrix.needsUpdate=!0,this.stainMesh.instanceColor.needsUpdate=!0,this.stainIdx=0}initSmoke(){const e=Fc(),t=Yn("#ffb45e");for(let i=0;i<170;i++){const n=new Fi({map:e,color:9275259,transparent:!0,opacity:0,depthWrite:!1}),r=new Zi(n);r.visible=!1,r.scale.set(1,1,1),this.scene.add(r),this.smoke.push({sprite:r,active:!1,vel:new w,life:0,maxLife:1,size:1,grow:1,color:new ie(9275259),fade:1})}for(let i=0;i<100;i++){const n=new Fi({map:t,color:16752197,transparent:!0,opacity:0,blending:Mt,depthWrite:!1}),r=new Zi(n);r.visible=!1,r.scale.set(1,1,1),this.scene.add(r),this.fire.push({sprite:r,active:!1,vel:new w,life:0,maxLife:1,size:1,grow:1,color:new ie(16752197),fade:1})}}initTracers(){const e=new Ji(.008,.008,1,5,1,!0);e.translate(0,.5,0);for(let t=0;t<28;t++){const i=new gt({color:16769459,transparent:!0,opacity:0,blending:Mt,depthWrite:!1}),n=new Be(e,i);n.visible=!1,this.scene.add(n),this.tracers.push({mesh:n,active:!1,life:0,maxLife:.06,color:new ie(16769459)})}this.tracerIdx=0}spawnBlood(e,t,i=12,n=1,r=.8,a=.05,o=6621195){for(let c=0;c<i;c++){const l=this.blood[this.bloodIdx];this.bloodIdx=(this.bloodIdx+1)%this.blood.length,l.active=!0,l.pos.copy(e),l.vel.set(t.x*n*v(.25,1.15)+v(-r,r),t.y*n*v(.2,1)+v(-r*.35,r*1)+v(.1,.8),t.z*n*v(.25,1.15)+v(-r,r)),l.maxLife=l.life=v(.7,2.6),l.size=a*v(.45,1.5),l.rot.set(v(0,3),v(0,3),v(0,3)),l.spin.set(v(-9,9),v(-9,9),v(-9,9)),l.trail=v(0,.14),l.floor=!0,l.color.setHex(o).offsetHSL(v(-.01,.01),v(-.08,.05),v(-.07,.07))}}spawnBloodMist(e,t,i=20,n=1){this.spawnBlood(e,t,i,n,1.3,.024,7146253)}spawnSparks(e,t,i=12,n=16761978){for(let r=0;r<i;r++){const a=this.sparks[this.sparkIdx];this.sparkIdx=(this.sparkIdx+1)%this.sparks.length,a.active=!0,a.pos.copy(e),a.vel.set(v(-1,1),v(-.2,1.2),v(-1,1)).normalize().multiplyScalar(v(1,6)),t&&a.vel.addScaledVector(t,v(.5,3)),a.maxLife=a.life=v(.12,.55),a.size=v(.015,.05)}}spawnDust(e,t,i=8,n=9272158){for(let r=0;r<i;r++)this.spawnSmoke(e.clone().add(new w(v(-.12,.12),v(-.05,.18),v(-.12,.12))),{color:n,size:v(.25,.7),life:v(.45,1.2),grow:v(.6,1.8),vel:new w(v(-.35,.35),v(.1,.5),v(-.35,.35)).addScaledVector(t||Nn,.3),opacity:.34})}spawnGib(e,t,i=8000789,n=.13,r="flesh",a=10){const o=this.gibs[this.gibIdx];this.gibIdx=(this.gibIdx+1)%this.gibs.length,o.active=!0,o.pos.copy(e),o.vel.copy(t),o.rot.set(v(0,3),v(0,3),v(0,3)),o.spin.set(v(-a,a),v(-a,a),v(-a,a)),o.size=n,o.life=0,o.color.setHex(i).offsetHSL(v(-.02,.02),v(-.1,.06),v(-.08,.08)),o.trail=v(0,.2),o.kind=r,o.bounce=r==="bone"?.36:.22,o.friction=r==="bone"?.5:.67,o.floor=!0}spawnChunkCluster(e,t,i=8,n=[7147537,9050908,4657166],r=4){for(let a=0;a<i;a++){const o=t.clone().multiplyScalar(v(.2,1)*r).add(new w(v(-2.8,2.8),v(.6,4),v(-2.8,2.8)));this.spawnGib(e.clone().add(new w(v(-.16,.16),v(-.14,.2),v(-.16,.16))),o,dt(n),v(.055,.19),"flesh",13)}}spawnOrgan(e,t,i="flesh"){const n={brain:{c:13733002,s:.18},heart:{c:8261652,s:.14},lung:{c:10243407,s:.16},intestine:{c:11561816,s:.14},eye:{c:15130320,s:.07},bone:{c:14143413,s:.14},cloth:{c:6247750,s:.11}}[i]||{c:9316648,s:.13};this.spawnGib(e,t.clone().multiplyScalar(v(1,4)).add(new w(v(-1,1),v(1,3),v(-1,1))),n.c,n.s,i,12)}spawnSmoke(e,t={}){let i=this.smoke.find(n=>!n.active);if(!i){i=this.smoke[0];for(let n=0;n<this.smoke.length;n++)this.smoke[n].life<i.life&&(i=this.smoke[n])}i.active=!0,i.sprite.visible=!0,i.sprite.position.copy(e),i.vel.copy(t.vel||new w(v(-.3,.3),v(.2,.8),v(-.3,.3))),i.maxLife=i.life=t.life??v(1.2,2.8),i.size=t.size??v(.6,1.8),i.grow=t.grow??v(.4,1.2),i.opacity=t.opacity??v(.18,.35),i.color.set(t.color??9275259),i.sprite.material.color.copy(i.color),i.sprite.material.opacity=i.opacity,i.sprite.scale.set(i.size,i.size,1),i.sprite.material.rotation=v(0,6.28)}spawnFire(e,t={}){let i=this.fire.find(n=>!n.active);if(!i){i=this.fire[0];for(let n=0;n<this.fire.length;n++)this.fire[n].life<i.life&&(i=this.fire[n])}i.active=!0,i.sprite.visible=!0,i.sprite.position.copy(e),i.vel.copy(t.vel||new w(v(-.4,.4),v(.8,2.2),v(-.4,.4))),i.maxLife=i.life=t.life??v(.25,.7),i.size=t.size??v(.45,1.4),i.grow=t.grow??v(.8,2.2),i.opacity=t.opacity??v(.45,.8),i.color.set(t.color??dt([16742951,16757322,16730911])),i.sprite.material.color.copy(i.color),i.sprite.material.opacity=i.opacity,i.sprite.scale.set(i.size,i.size,1)}tracer(e,t,i=16770229,n=.055){const r=this.tracers[this.tracerIdx];this.tracerIdx=(this.tracerIdx+1)%this.tracers.length;const a=t.clone().sub(e),o=a.length();o<.01||(r.active=!0,r.life=r.maxLife=n,r.color.setHex(i),r.mesh.visible=!0,r.mesh.position.copy(e),r.mesh.scale.set(1,o,1),r.mesh.quaternion.setFromUnitVectors(Nn,a.normalize()),r.mesh.material.color.copy(r.color),r.mesh.material.opacity=.9)}muzzleFlash(e,t,i=1){this.muzzleSprite.position.copy(e),this.muzzleSprite.position.addScaledVector(t,.12),this.muzzleSprite.scale.set(1.8*i,1.8*i,1),this.muzzleSprite.material.opacity=.95,this.muzzleSprite.material.rotation=v(0,6.28),this.muzzleLight.position.copy(e),this.muzzleLight.intensity=8*i,this.muzzleLight.distance=8+i*4,this.muzzleTimer=.055,this.spawnSparks(e,t,6,16756823);for(let n=0;n<3;n++)this.spawnSmoke(e,{size:v(.2,.5),life:v(.3,.8),opacity:.14,color:10194300,vel:t.clone().multiplyScalar(v(.5,1.5)).add(new w(v(-.2,.2),.2,v(-.2,.2)))})}addStain(e,t,i=.6,n=4851464){const r=this.stains[this.stainIdx];this.stainIdx=(this.stainIdx+1)%this.stains.length,r.active=!0;const a=this.world.heightAt(e,t)+.035;Wi.set(e,a,t),cn.setFromEuler(new Yt(-Math.PI/2,0,v(0,6.28))),Xi.set(i,i*v(.6,1.15),1),mt.compose(Wi,cn,Xi),this.stainMesh.setMatrixAt(this.stainIdx,mt),this.stainMesh.setColorAt(this.stainIdx,new ie(n).offsetHSL(0,0,v(-.05,.03))),this.stainMesh.instanceMatrix.needsUpdate=!0,this.stainMesh.instanceColor.needsUpdate=!0}bloodSplat(e,t=1){for(let i=0;i<t;i++)this.addStain(e.x+v(-.4,.4),e.z+v(-.4,.4),v(.25,.9))}addFireField(e,t=6,i=2.2){this.fires.push({pos:e.clone(),duration:t,radius:i,age:0,tick:0})}bloodRain(e,t=12,i=100){for(let n=0;n<i;n++){const r=v(0,Math.PI*2),a=v(0,t),o=e.x+Math.cos(r)*a,c=e.z+Math.sin(r)*a,l=this.world.heightAt(o,c)+v(5,14),h=this.blood[this.bloodIdx];this.bloodIdx=(this.bloodIdx+1)%this.blood.length,h.active=!0,h.pos.set(o,l,c),h.vel.set(v(-.3,.3),v(-1,.4),v(-.3,.3)),h.maxLife=h.life=v(1.5,4),h.size=v(.03,.08),h.color.setHex(6621195),h.rot.set(v(0,3),v(0,3),v(0,3)),h.spin.set(v(-5,5),v(-5,5),v(-5,5)),h.trail=.08,h.floor=!0}}explosion(e,t=5,i=1){const n=new Be(new ji(1,12,8),new gt({color:16766363,transparent:!0,opacity:.95,blending:Mt,depthWrite:!1}));n.position.copy(e),n.scale.setScalar(.4),this.scene.add(n),this.flashes.push({mesh:n,life:.32,maxLife:.32,from:.4,to:t*1.2,baseOpacity:.95});const r=new Be(new ji(1,12,8),new gt({color:16735008,transparent:!0,opacity:.65,blending:Mt,depthWrite:!1}));r.position.copy(e),r.scale.setScalar(.3),this.scene.add(r),this.flashes.push({mesh:r,life:.5,maxLife:.5,from:.5,to:t*.7,baseOpacity:.65});const a=new Be(new Xn(.75,1,48),new gt({color:16757612,transparent:!0,opacity:.85,blending:Mt,depthWrite:!1,side:Dt}));a.rotation.x=-Math.PI/2,a.position.copy(e),a.position.y=this.world.heightAt(e.x,e.z)+.08,a.scale.setScalar(.5),this.scene.add(a),this.flashes.push({mesh:a,life:.55,maxLife:.55,from:.5,to:t*1.55,ring:!0});const o=new Zr(16744246,55*i,t*5,1.7);o.position.copy(e),this.scene.add(o),this.flashes.push({light:o,life:.38,maxLife:.38,isLight:!0});for(let c=0;c<70;c++){const l=new w(v(-1,1),v(-.2,1),v(-1,1)).normalize();this.spawnFire(e.clone().addScaledVector(l,v(0,t*.4)),{vel:l.clone().multiplyScalar(v(2,10)),size:v(.5,2.4),life:v(.3,1.1),grow:v(1,3),opacity:v(.4,.9)})}for(let c=0;c<34;c++){const l=new w(v(-1,1),v(.2,1),v(-1,1)).normalize();this.spawnSmoke(e.clone().addScaledVector(l,v(0,t*.55)),{vel:l.clone().multiplyScalar(v(1,4)).add(new w(0,v(.4,1.6),0)),size:v(1.2,3.4),life:v(1.2,3.8),grow:v(.5,1.8),opacity:v(.2,.42),color:We(.45)?4012852:8089179})}this.spawnSparks(e,Nn,90,16757854),this.spawnDust(e,Nn,22,7167820),this.muzzleLight.position.copy(e),this.muzzleLight.intensity=26,this.muzzleLight.distance=t*5,this.muzzleTimer=.2}lightning(e,t){const i=[];for(let c=0;c<=12;c++){const l=c/12,h=e.clone().lerp(t,l);c>0&&c<12&&(h.x+=v(-1.1,1.1)*(1-Math.abs(l-.5)),h.z+=v(-1.1,1.1)*(1-Math.abs(l-.5))),i.push(h)}const r=new kt().setFromPoints(i),a=new rl(r,new Wa({color:14217215,transparent:!0,opacity:1,blending:Mt,depthWrite:!1}));this.scene.add(a),this.flashes.push({mesh:a,life:.3,maxLife:.3,lightning:!0});const o=new rl(r.clone(),new Wa({color:7055359,transparent:!0,opacity:.38,blending:Mt,depthWrite:!1}));this.scene.add(o),this.flashes.push({mesh:o,life:.4,maxLife:.4,lightning:!0}),this.lightningLight.position.copy(t).add(new w(0,2,0)),this.lightningLight.intensity=35,this.lightningLight.distance=30,this.spawnSparks(t,Nn,40,13427967),this.spawnDust(t,Nn,14,9406070)}update(e,t){this.time=t,this.updateBlood(e),this.updateSparks(e),this.updateGibs(e),this.updateSmoke(e),this.updateTracers(e),this.updateFlashes(e),this.updateFires(e),this.muzzleTimer>0&&(this.muzzleTimer-=e,this.muzzleTimer<=0?(this.muzzleLight.intensity=0,this.muzzleSprite.material.opacity=0):this.muzzleLight.intensity*=Math.max(0,1-e*13)),this.lightningLight.intensity*=Math.max(0,1-e*9)}updateBlood(e){let t=!1;for(let i=0;i<this.blood.length;i++){const n=this.blood[i];if(!n.active)continue;if(n.life-=e,n.life<=0){n.active=!1,mt.makeScale(0,0,0),this.bloodMesh.setMatrixAt(i,mt),t=!0;continue}n.vel.y-=15*e,n.vel.multiplyScalar(1-e*.45),n.pos.addScaledVector(n.vel,e),n.rot.x+=n.spin.x*e,n.rot.y+=n.spin.y*e,n.rot.z+=n.spin.z*e;const r=this.world.heightAt(n.pos.x,n.pos.z);if(n.pos.y<r+n.size*.5){We(.19)&&this.addStain(n.pos.x,n.pos.z,v(.14,.4)*(.7+n.size*5)),n.active=!1,mt.makeScale(0,0,0),this.bloodMesh.setMatrixAt(i,mt),t=!0;continue}const a=Ke(n.life/Math.min(.35,n.maxLife),0,1);Wi.copy(n.pos),cn.setFromEuler(n.rot);const o=n.size*a;Xi.set(o,o,o),mt.compose(Wi,cn,Xi),this.bloodMesh.setMatrixAt(i,mt),this.bloodMesh.setColorAt(i,n.color),t=!0}t&&(this.bloodMesh.instanceMatrix.needsUpdate=!0,this.bloodMesh.instanceColor&&(this.bloodMesh.instanceColor.needsUpdate=!0))}updateSparks(e){let t=!1;for(let i=0;i<this.sparks.length;i++){const n=this.sparks[i];if(!n.active)continue;if(n.life-=e,n.life<=0){n.active=!1,mt.makeScale(0,0,0),this.sparkMesh.setMatrixAt(i,mt),t=!0;continue}n.vel.y-=13*e,n.pos.addScaledVector(n.vel,e);const r=this.world.heightAt(n.pos.x,n.pos.z);n.pos.y<r+.02&&(n.pos.y=r+.02,n.vel.y*=-.35,n.vel.x*=.6,n.vel.z*=.6);const a=n.size*(n.life/n.maxLife);Wi.copy(n.pos),Xi.set(a,a,a),mt.compose(Wi,cn.identity(),Xi),this.sparkMesh.setMatrixAt(i,mt),t=!0}t&&(this.sparkMesh.instanceMatrix.needsUpdate=!0)}updateGibs(e){let t=!1;for(let i=0;i<this.gibs.length;i++){const n=this.gibs[i];if(!n.active)continue;n.life+=e,n.vel.y-=18*e,n.pos.addScaledVector(n.vel,e),n.rot.x+=n.spin.x*e,n.rot.y+=n.spin.y*e,n.rot.z+=n.spin.z*e;const r=this.world.heightAt(n.pos.x,n.pos.z)+n.size*.45;n.pos.y<r&&(n.pos.y=r,n.vel.y<-.4?(n.vel.y*=-n.bounce,n.vel.x*=n.friction,n.vel.z*=n.friction,n.spin.multiplyScalar(.72)):(n.vel.y=0,n.vel.x*=1-e*5,n.vel.z*=1-e*5,n.spin.multiplyScalar(1-e*6)),n.trail-=e,n.trail<=0&&n.kind!=="bone"&&n.kind!=="cloth"&&(n.trail=v(.18,.5),We(.55)&&this.addStain(n.pos.x,n.pos.z,n.size*v(2.2,5))));const a=n.size;Wi.copy(n.pos),cn.setFromEuler(n.rot),Xi.set(a,a*v(.85,1),a),mt.compose(Wi,cn,Xi),this.gibMesh.setMatrixAt(i,mt),this.gibMesh.setColorAt(i,n.color),t=!0}t&&(this.gibMesh.instanceMatrix.needsUpdate=!0,this.gibMesh.instanceColor&&(this.gibMesh.instanceColor.needsUpdate=!0))}updateSmoke(e){for(const t of this.smoke){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.sprite.visible=!1;continue}t.vel.y+=e*.25,t.vel.multiplyScalar(1-e*.7),t.sprite.position.addScaledVector(t.vel,e);const i=t.life/t.maxLife;t.sprite.scale.setScalar(t.size*(1+(1-i)*t.grow)),t.sprite.material.opacity=t.opacity*Math.sin(Math.min(1,(1-i)*1.4)*Math.PI*.5)*i,t.sprite.material.rotation+=e*.2}for(const t of this.fire){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.sprite.visible=!1;continue}t.vel.y+=e*.9,t.vel.x*=1-e*2.2,t.vel.z*=1-e*2.2,t.sprite.position.addScaledVector(t.vel,e);const i=t.life/t.maxLife;t.sprite.scale.setScalar(t.size*(1+(1-i)*t.grow)),t.sprite.material.opacity=t.opacity*i}}updateTracers(e){for(const t of this.tracers)if(t.active){if(t.life-=e,t.life<=0){t.active=!1,t.mesh.visible=!1;continue}t.mesh.material.opacity=t.life/t.maxLife*.9}}updateFlashes(e){for(let t=this.flashes.length-1;t>=0;t--){const i=this.flashes[t];if(i.life-=e,i.life<=0){i.mesh&&(this.scene.remove(i.mesh),i.mesh.geometry?.dispose(),i.mesh.material?.dispose()),i.light&&this.scene.remove(i.light),this.flashes.splice(t,1);continue}const n=1-i.life/i.maxLife;i.isLight&&i.light?i.light.intensity=55*(1-n)*(1-n):i.ring?(i.mesh.scale.setScalar(i.from+(i.to-i.from)*n),i.mesh.material.opacity=.8*(1-n)):i.lightning?i.mesh.material.opacity=1-n:(i.mesh.scale.setScalar(i.from+(i.to-i.from)*n),i.mesh.material.opacity=(i.baseOpacity??.95)*(1-n))}}updateFires(e){for(let t=this.fires.length-1;t>=0;t--){const i=this.fires[t];if(i.age+=e,i.tick-=e,i.age>i.duration){this.fires.splice(t,1);continue}if(i.tick<=0){i.tick=.06;const n=v(0,Math.PI*2),r=v(0,i.radius),a=i.pos.x+Math.cos(n)*r,o=i.pos.z+Math.sin(n)*r,c=this.world.heightAt(a,o);this.spawnFire(new w(a,c+v(.1,.8),o),{vel:new w(v(-.3,.3),v(1,2.8),v(-.3,.3)),size:v(.3,.95),life:v(.3,.85),grow:v(.8,1.7),opacity:v(.4,.8)}),We(.45)&&this.spawnSmoke(new w(a,c+v(.7,1.5),o),{size:v(.4,1.1),life:v(.8,2),grow:v(.5,1.4),opacity:.18,color:4209458})}}}countActive(){let e=0;for(const t of this.blood)t.active&&e++;for(const t of this.gibs)t.active&&e++;return e}}const De=.045,c0=new w(0,1,0),zl=new ke;new ke().makeScale(0,0,0);new ie;const h0=[15251599,14262902,12747868,10380612,7357998,5124129,15779746,12286805],d0=[2365970,3811354,5913376,9200436,13280362,1512722,7154972,14078403,3090986],u0=[4090716,4881052,7309898,8018492,3091755,7179934,10320970],f0=[7156784,3361611,8088130,3882837,5987914,8342325,3095102,9207395,5190973,3952963],p0=[3160394,3487279,4932664,2239282,5786940,3817285,2763306],m0=[7504223,6714975,8290920,6253656,9080178,7695194],ta=[5143942,6122140,7295622,4159086,8084340],g0=["MARA VOSS","ELI KANE","DARA OKONKWO","JUNO REYES","HAL PETERSEN","NIA SOL","TOMAS BRIGHT","IRIS VALE","KAI MORROW","RUTH ADEYEMI","LEO SANTOS","MAYA CHEN","ABEL PRICE","SANA IQBAL","NOAH GRAY","LENA ORTIZ","FINN MERCER","AMARA BOOTHE"],x0=["SGT. HALE","CPL. ROOK","PVT. VEGA","SPC. DUNN","LT. MARS","SGT. OKAFOR","CPL. WARD","PVT. KESSLER"],_0=["INFECTED 07","INFECTED 12","HOST 31","FERAL 08","ROTTER 44","SHAMBLER 19"],v0=["XENO-1","THRALL-9","VISITOR-3","SPIRE-BROOD","NULL-6"],M0={hair:0,cloth:0,skin:1,fat:2,muscle:3,bone:4,organ:3,eye:0};function S0(s,e){const t=e.sex||(We(.5)?"male":"female"),i=e.age??v(18,68),n=dt(h0),r=dt(d0),a=dt(u0),o=dt(f0),c=dt(p0),l=dt([1908251,2826520,3355180,4929576]);return s==="soldier"?{sex:t,age:v(22,44),skin:n,hair:dt([2365970,3811354,5913376]),eye:a,shirt:4608570,shirtAlt:6121287,pants:3752501,shoe:1710872,pattern:"camo",cloth:4608570,vest:2435874,helmet:3818545,metal:3093292}:s==="zombie"?{sex:t,age:v(17,70),skin:dt(m0),hair:dt([2301206,3155227,5061929,1512722]),eye:dt([14210231,10460013,10436663,13157284]),shirt:dt([5259832,4869181,3879984,6182725]),shirtAlt:dt([3945773,2960421]),pants:dt([3158573,3814443,2763816]),shoe:2368285,pattern:"torn",rotten:!0,blood:5179658}:s==="alien"?{sex:"xeno",age:0,skin:dt(ta),hair:1973802,eye:14152678,shirt:dt(ta),shirtAlt:3161418,pants:dt(ta),shoe:2830643,pattern:"alien",alien:!0}:{sex:t,age:i,skin:n,hair:r,eye:a,shirt:o,shirtAlt:new ie(o).offsetHSL(.03,-.06,v(-.08,.06)).getHex(),pants:c,shoe:l,pattern:dt(["plain","plain","stripe","plaid","jacket","dress"])}}function y0(){return new st({roughness:.79,metalness:.02,vertexColors:!1})}function b0(){return new gt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1,side:Dt})}class Bl{constructor(e,t="civilian",i={}){this.game=e,this.scene=e.scene,this.world=e.world,this.type=t,this.isPlayer=t==="player",this.variant=i.variant??ls(0,3),this.spec=S0(t==="player"?"soldier":t,i),i.spec&&Object.assign(this.spec,i.spec),this.name=i.name||this.makeName(t),this.faction=t==="zombie"?"zombie":t==="alien"?"alien":"human",this.alive=!0,this.ragdoll=!1,this.recovering=!1,this.state="idle",this.balance=1,this.balanceVel=0,this.health=this.isPlayer?120:t==="soldier"?115:t==="zombie"?85:t==="alien"?135:90,this.maxHealth=this.health,this.armor=t==="soldier"?18:t==="alien"?12:0,this.age=this.spec.age,this.sex=this.spec.sex,this.heightScale=i.heightScale??(this.spec.alien?v(1.03,1.12):v(.93,1.06)),this.buildScale=i.buildScale??(this.spec.sex==="female"?v(.92,1):v(.98,1.08)),this.speedWalk=t==="zombie"?v(.72,.98):t==="alien"?v(1.1,1.3):v(1.3,1.55),this.speedRun=t==="zombie"?v(1.35,1.8):t==="alien"?v(2.5,3.1):v(2.7,3.5),this.stepPhase=v(0,Math.PI*2),this.gaitSpeed=0,this.aimWeight=0,this.aimPitch=0,this.target=null,this.targetTimer=v(0,1.2),this.attackCd=v(.4,1.8),this.thinkTimer=0,this.wander=null,this.flinch=0,this.flinchDir=new w,this.stagger=0,this.staggerDir=new w,this.recoil=0,this.bleeders=[],this.debris=[],this.removedVoxels=0,this.hitboxes=[],this.parts={},this.partList=[],this.eyes=[],this.eyeEjected=!1,this.deathTimer=0,this.recoverTimer=0,this.ragdollState=null,this.hostileToPlayer=!1,this.lastHitBy=null,this.lastDamageCause="",this.hitFlash=0,this.corpseAge=0,this.voiceTimer=v(4,14),this.grounded=!0,this.moveSpeed=0,this.isAiming=t==="soldier"||this.isPlayer,this.crouch=0,this.inWater=!1,this.deathRegistered=!1,this.spawnTime=performance.now()/1e3,this.root=new zt,this.root.name=`${t}_${this.name}`,this.root.scale.set(1,this.heightScale,1),this.root.userData.character=this,this.scene.add(this.root),this.pelvisBaseY=.9,this.buildSkeleton(),this.buildAllVoxels(),this.buildEyes(),this.buildWeapon(),this.root.position.copy(i.position||new w(0,this.world.heightAt(0,10),0)),this.yaw=i.yaw??v(0,Math.PI*2),this.root.rotation.y=this.yaw,this.baseY=this.root.position.y}makeName(e){return dt(e==="soldier"||e==="player"?x0:e==="zombie"?_0:e==="alien"?v0:g0)+(We(.18)?`-${ls(2,9)}`:"")}buildSkeleton(){const e=this.spec,t=this.buildScale,i=e.sex==="female";this.dims={shoulderW:(this.spec.alien?.45:i?.355:.415)*t,hipW:(i?.315:.295)*t,torsoD:(i?.21:.235)*t,torsoH:(this.spec.alien?.6:i?.51:.55)*this.heightScale,headW:this.spec.alien?.26:i?.22:.235,headH:this.spec.alien?.34:.275,headD:this.spec.alien?.24:.225,armLen:this.spec.alien?.36:.29,foreLen:this.spec.alien?.31:.255,thighLen:this.spec.alien?.45:.42,shinLen:this.spec.alien?.4:.355};const n=this.dims;this.pelvisBaseY=.9*this.heightScale;const r=(A,T,x)=>{const S=new zt;return S.name=A,S.position.set(...x),T.add(S),S},a=r("pelvis",this.root,[0,this.pelvisBaseY,0]),o=r("torso",a,[0,.08,0]),c=r("head",o,[0,n.torsoH+.035,0]),l=r("upperArmR",o,[n.shoulderW/2+.02,n.torsoH-.055,0]),h=r("foreArmR",l,[0,-n.armLen,0]),d=r("handR",h,[0,-n.foreLen,0]),u=r("upperArmL",o,[-n.shoulderW/2-.02,n.torsoH-.055,0]),m=r("foreArmL",u,[0,-n.armLen,0]),g=r("handL",m,[0,-n.foreLen,0]),_=r("thighR",a,[n.hipW*.31,-.06,0]),f=r("shinR",_,[0,-n.thighLen,0]),p=r("footR",f,[0,-n.shinLen,0]),b=r("thighL",a,[-n.hipW*.31,-.06,0]),R=r("shinL",b,[0,-n.thighLen,0]),E=r("footL",R,[0,-n.shinLen,0]);if(this.groups={pelvis:a,torso:o,head:c,upperArmR:l,foreArmR:h,handR:d,upperArmL:u,foreArmL:m,handL:g,thighR:_,shinR:f,footR:p,thighL:b,shinL:R,footL:E},this.spec.alien){const A=r("upperArmR2",o,[n.shoulderW/2+.01,n.torsoH-.18,-.03]),T=r("foreArmR2",A,[0,-n.armLen*.72,0]),x=r("upperArmL2",o,[-n.shoulderW/2-.01,n.torsoH-.18,-.03]),S=r("foreArmL2",x,[0,-n.armLen*.72,0]);Object.assign(this.groups,{upperArmR2:A,foreArmR2:T,upperArmL2:x,foreArmL2:S})}if(this.partDefs=[{name:"pelvis",group:a,shape:"pelvis",w:n.hipW+.045,h:.22,dep:.23,y0:-.13,cloth:"pants",health:130},{name:"torso",group:o,shape:"torso",w:n.shoulderW,h:n.torsoH,dep:n.torsoD,y0:0,cloth:"shirt",health:165},{name:"head",group:c,shape:"head",w:n.headW,h:n.headH,dep:n.headD,y0:0,cloth:"head",health:80},{name:"upperArmR",group:l,shape:"limb",w:.105*t,h:n.armLen,dep:.11*t,y0:-n.armLen,cloth:"sleeve",health:70},{name:"foreArmR",group:h,shape:"limb",w:.086*t,h:n.foreLen,dep:.09*t,y0:-n.foreLen,cloth:"skin",health:55},{name:"handR",group:d,shape:"hand",w:.082*t,h:.095,dep:.065,y0:-.095,cloth:"skin",health:34},{name:"upperArmL",group:u,shape:"limb",w:.105*t,h:n.armLen,dep:.11*t,y0:-n.armLen,cloth:"sleeve",health:70},{name:"foreArmL",group:m,shape:"limb",w:.086*t,h:n.foreLen,dep:.09*t,y0:-n.foreLen,cloth:"skin",health:55},{name:"handL",group:g,shape:"hand",w:.082*t,h:.095,dep:.065,y0:-.095,cloth:"skin",health:34},{name:"thighR",group:_,shape:"limb",w:.14*t,h:n.thighLen,dep:.15*t,y0:-n.thighLen,cloth:"pants",health:90},{name:"shinR",group:f,shape:"limb",w:.115*t,h:n.shinLen,dep:.125*t,y0:-n.shinLen,cloth:"pants",health:75},{name:"footR",group:p,shape:"foot",w:.115*t,h:.085,dep:.23,y0:-.085,cloth:"boot",health:40},{name:"thighL",group:b,shape:"limb",w:.14*t,h:n.thighLen,dep:.15*t,y0:-n.thighLen,cloth:"pants",health:90},{name:"shinL",group:R,shape:"limb",w:.115*t,h:n.shinLen,dep:.125*t,y0:-n.shinLen,cloth:"pants",health:75},{name:"footL",group:E,shape:"foot",w:.115*t,h:.085,dep:.23,y0:-.085,cloth:"boot",health:40}],this.spec.alien){const A=this.dims;this.partDefs.push({name:"upperArmR2",group:this.groups.upperArmR2,shape:"limb",w:.08,h:A.armLen*.72,dep:.085,y0:-A.armLen*.72,cloth:"alien",health:55},{name:"foreArmR2",group:this.groups.foreArmR2,shape:"limb",w:.07,h:A.foreLen*.7,dep:.075,y0:-A.foreLen*.7,cloth:"alien",health:45},{name:"upperArmL2",group:this.groups.upperArmL2,shape:"limb",w:.08,h:A.armLen*.72,dep:.085,y0:-A.armLen*.72,cloth:"alien",health:55},{name:"foreArmL2",group:this.groups.foreArmL2,shape:"limb",w:.07,h:A.foreLen*.7,dep:.075,y0:-A.foreLen*.7,cloth:"alien",health:45})}}buildAllVoxels(){for(const e of this.partDefs){const t={...e,voxels:[],maxHealth:e.health,health:e.health,detached:!1,hidden:!1,group:e.group,mesh:null,hitbox:null,bleed:0,parentName:null,hiddenCount:0};this.parts[t.name]=t,this.partList.push(t),this.generatePartVoxels(t),t.name==="head"&&this.decorateHead(t),t.name==="torso"&&this.decorateTorso(t),this.buildPartMesh(t),this.buildHitbox(t)}this.root.updateMatrixWorld(!0)}generatePartVoxels(e){const t=this.spec,{w:i,h:n,dep:r,y0:a,shape:o}=e,c=Math.ceil(i/De),l=Math.ceil(n/De),h=Math.ceil(r/De),d=i/2,u=r/2,m=0,g=this.type==="zombie",_=e.name==="head",f=e.name==="torso",p=e.name==="pelvis",b=o==="limb",R=o==="foot";for(let E=0;E<l;E++){const A=a+(E+.5)*De,T=Ke((A-a)/n,0,1);for(let x=0;x<c;x++){const S=m-d+(x+.5)*De;for(let D=0;D<h;D++){let L=-u+(D+.5)*De;R&&(L+=.055);let I=d,F=u,V=!1,N=0;if(o==="head"){const j=.83+T*.17,me=S/(d*j),Te=L/(u*(.86+T*.14)),Y=(A-a)/n*2-1,fe=me*me+Te*Te+Y*Y*.92;V=fe<=1,N=(1-Math.sqrt(fe))*Math.min(d,u)/De}else if(f){const j=.78+Math.sin(T*Math.PI)*.27;I=d*j,F=u*(.78+Math.sin(T*Math.PI)*.25);const me=S/I,Te=L/F,Y=me*me+Te*Te;V=Y<=1&&T>.015&&T<.99,N=(1-Math.sqrt(Y))*Math.min(I,F)/De}else if(p){const j=S/(d*(.9+Math.sin(T*Math.PI)*.12)),me=L/(u*(.88+Math.sin(T*Math.PI)*.12)),Te=(T*2-1)*.9,Y=j*j+me*me+Te*Te*.45;V=Y<=1,N=(1-Math.sqrt(Y))*Math.min(d,u)/De}else if(R){const j=Uc(-u,u,L),me=S/(d*(.82+j*.12)),Te=L/(u*1.02),Y=(T*2-1)*1.1,fe=me*me+Te*Te+Y*Y*.28;V=fe<=1,N=(1-Math.sqrt(fe))*Math.min(d,u)/De}else{const j=.76+(1-T)*.24;I=d*j,F=u*j;const me=S/I,Te=L/F,Y=me*me+Te*Te;V=Y<=1,N=(1-Math.sqrt(Y))*Math.min(I,F)/De}if(!V||g&&N<1.6&&We(.13))continue;let z,W;const B=Math.max(0,N),te=Math.hypot(S,L),q=this.organAt(e,S,A,L,B);if(q)z="organ",W=q.color;else if(_)B<1.35?(z="skin",W=new ie(t.skin)):B<2.4?(z="fat",W=new ie(12160867)):B<3.3?(z="muscle",W=new ie(8202536)):(z="bone",W=new ie(13616293)),(A-a>n*.58||L<-u*.15&&A-a>n*.22)&&B<1.7&&(z="hair",W=new ie(t.hair)),g&&We(.05)&&(z="bone",W=new ie(13945261));else{const j=e.cloth!=="skin"&&e.cloth!=="alien";B<1.1&&j?(z="cloth",W=this.clothColor(e,S,A,L,T)):B<(j?2.15:1.15)?(z="skin",W=new ie(t.skin)):B<(j?3.15:2.2)?(z="fat",W=new ie(12094046)):(z="muscle",W=new ie(7808293)),b&&te<Math.max(.025,Math.min(d,u)*.23)&&T>.04&&T<.96&&(z="bone",W=new ie(13550500)),f&&(Math.abs(S)<.032&&L<.025||T>.38&&T<.7&&B>2.4&&Math.abs(S)>.04&&We(.22))&&(z="bone",W=new ie(13879723)),p&&te<.04&&T<.65&&(z="bone",W=new ie(13221793)),g&&B<2.2&&We(.09)&&(z=We(.22)?"bone":"muscle",W=new ie(z==="bone"?13615778:6693670))}if(!W)continue;W=ui(W,.035),g&&We(.03)&&W.multiplyScalar(v(.72,.92));const Q={x:S,y:A,z:L,layer:z,depth:B,color:W,hidden:!1,idx:e.voxels.length};e.voxels.push(Q)}}}this.spec.alien&&this.addAlienDetails(e),(this.type==="soldier"||this.isPlayer)&&this.addSoldierDetails(e),g&&this.addZombieDetails(e)}organAt(e,t,i,n,r){if(e.name==="head"&&r>2.6&&Math.hypot(t*1,(i-.17)*.9,n*1.05)<.085)return{type:"brain",color:new ie(13206146)};if(e.name==="torso"&&r>2){if(Math.hypot((t+.025)/.06,(i-.35)/.07,n/.055)<1)return{type:"heart",color:new ie(8263195)};const o=Math.hypot((t-.09)/.075,(i-.37)/.09,n/.05),c=Math.hypot((t+.09)/.075,(i-.37)/.09,n/.05);if(o<1||c<1)return{type:"lung",color:new ie(10112592)};if(Math.hypot(t/.105,(i-.16)/.115,n/.065)<1)return{type:"intestine",color:new ie(11101264)};if(Math.hypot((t-.055)/.055,(i-.25)/.05,n/.045)<1)return{type:"intestine",color:new ie(10313029)}}return e.name==="pelvis"&&r>2.1&&Math.hypot(t/.07,(i+.02)/.06,n/.05)<1?{type:"intestine",color:new ie(10181449)}:null}clothColor(e,t,i,n,r){const a=this.spec;let o;e.cloth==="pants"?o=a.pants:e.cloth==="boot"?o=a.shoe:e.cloth==="sleeve"?o=a.shirt:e.cloth==="alien"?o=a.skin:o=a.shirt;let c=new ie(o);if(a.pattern==="stripe"&&Math.floor((i+4)/(De*5))%2===0&&(c=new ie(a.shirtAlt)),a.pattern==="plaid"){const l=Math.floor((t+2)/(De*4))%2,h=Math.floor((i+2)/(De*4))%2;l===h&&(c=new ie(a.shirtAlt))}if(a.pattern==="camo"){const l=Math.sin(t*91.7+i*37.1+n*53.3);l>.35&&(c=new ie(a.shirtAlt)),l<-.55&&(c=new ie(3029035))}return a.pattern==="torn"&&(We(.08)&&c.multiplyScalar(v(.55,.82)),We(.035)&&(c=new ie(5063993))),a.pattern==="jacket"&&r>.35&&c.multiplyScalar(.78),e.cloth==="pants"&&r<.22&&c.multiplyScalar(.65),a.alien&&(c=new ie(a.skin)),c}addExtraVoxel(e,t,i,n,r,a,o=De){const c={x:t,y:i,z:n,layer:r,depth:M0[r]??0,color:new ie(a),hidden:!1,idx:e.voxels.length,size:o};e.voxels.push(c)}addSoldierDetails(e){const t=this.spec;if(e.name==="head"){const{w:i,h:n,dep:r}=e,a=Math.ceil((i+.05)/De),o=Math.ceil((n+.03)/De),c=Math.ceil((r+.05)/De);for(let l=0;l<o;l++){const h=(l+.5)*De;for(let d=0;d<a;d++){const u=-(i+.05)/2+(d+.5)*De;for(let m=0;m<c;m++){const g=-(r+.05)/2+(m+.5)*De,_=u/((i+.05)/2),f=g/((r+.05)/2),p=(h-n*.68)/(n*.48);_*_+f*f+p*p<=1&&h>n*.42&&h<n+.02&&this.addExtraVoxel(e,u,h,g,"cloth",ui(t.helmet,.07))}}}for(let l=-3;l<=3;l++)this.addExtraVoxel(e,l*De,n*.48,r/2+.018,"cloth",t.helmet);for(let l=-2;l<=2;l++)this.addExtraVoxel(e,l*De,n*.56,r/2+.005,"cloth",1776922)}if(e.name==="torso"){const{w:i,dep:n,h:r}=e;for(let a=0;a<7;a++)for(let o=-3;o<=3;o++)Math.abs(o)>2&&a>4||this.addExtraVoxel(e,o*De,.18+a*De,n/2+.012,"cloth",ui(t.vest,.04));for(let a=0;a<6;a++)for(let o=-2;o<=2;o++)for(let c=0;c<2;c++)this.addExtraVoxel(e,o*De,.18+a*De,-n/2-.045-c*De,"cloth",ui(3751983,.04));for(let a=-3;a<=3;a++)this.addExtraVoxel(e,a*De,.02,n/2+.006,"cloth",2500895)}if(e.name==="pelvis")for(let i=-3;i<=3;i++)this.addExtraVoxel(e,i*De,.07,.125,"cloth",2500895)}addZombieDetails(e){if(e.name==="head")for(let t=0;t<16;t++){const i=We(.5)?e.voxels[ls(0,e.voxels.length-1)]:null;i&&i.depth<2.6&&(i.layer=We(.35)?"bone":"muscle",i.color.setHex(i.layer==="bone"?13616037:6758692))}if(e.name==="torso")for(let t=0;t<22;t++){const i=e.voxels[ls(0,e.voxels.length-1)];i&&i.depth<3.2&&We(.55)&&(i.layer=We(.3)?"bone":"muscle",i.color.setHex(i.layer==="bone"?13747622:6037025))}}addAlienDetails(e){const t=this.spec;if(e.name==="head"){for(let i=0;i<10;i++)for(let n=-2;n<=2;n++)i>5&&Math.abs(n)>1||this.addExtraVoxel(e,n*De,e.h+i*De*.85,-.02-i*.006,"skin",ui(t.skin,.05));for(let i=-3;i<=3;i+=2)this.addExtraVoxel(e,i*De,e.h*.48,e.dep/2+.006,"bone",10267285)}if(e.name==="torso")for(let i=0;i<9;i++)for(let n=-2;n<=2;n++)(i+n)%3===0&&this.addExtraVoxel(e,n*De,.2+i*De,e.dep/2+.01,"bone",8886409)}decorateHead(e){const t=this.spec;if(t.sex==="female"&&!t.alien){const i=this.variant%3;for(let n=0;n<10;n++)for(let r=-2;r<=2;r++){if(n>6&&Math.abs(r)>1)continue;const a=-e.dep/2-.025-(i===2?Math.abs(r)*.004:0);this.addExtraVoxel(e,r*De,e.h*.3+n*De*.82,a,"hair",ui(t.hair,.04))}}if(t.sex==="male"&&this.variant===3&&!t.alien)for(let i=0;i<3;i++)for(let n=-2;n<=2;n++)Math.abs(n)===2&&i>1||this.addExtraVoxel(e,n*De,e.h*.23+i*De,e.dep/2+.002,"hair",ui(t.hair,.03));for(let i=-1;i<=1;i++)this.addExtraVoxel(e,i*De,e.h*.34,e.dep/2+.003,"skin",t.skin,De*.8)}decorateTorso(e){const t=this.spec,{w:i,dep:n,h:r}=e;for(let a=-3;a<=3;a++){const o=r-De*.5,c=t.alien?t.skin:t.shirtAlt;this.addExtraVoxel(e,a*De,o,n/2+.006,"cloth",ui(c,.035)),!(Math.abs(a)<=1)&&this.addExtraVoxel(e,a*De,o-De*1.1,n/2+.004,"cloth",ui(c,.03))}if(t.pattern!=="torn")for(let a=2;a<8;a++){const o=t.alien?7307124:new ie(t.shirt).offsetHSL(0,0,-.09).getHex();this.addExtraVoxel(e,0,.13+a*De,n/2+.007,"cloth",ui(o,.03))}for(let a=-4;a<=4;a+=2)this.addExtraVoxel(e,a*De,.035,n/2+.005,"cloth",2368799)}buildPartMesh(e){if(!e.voxels.length)return;const t=new nt(1,1,1),i=y0(),n=new fi(t,i,e.voxels.length);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1;const r=new ke,a=new w,o=new Xt,c=new w;e.voxels.forEach((l,h)=>{l.idx=h,a.set(l.x,l.y,l.z);const d=(l.size||De)*1.015;c.set(d,d,d),r.compose(a,o,c),n.setMatrixAt(h,r),n.setColorAt(h,l.color)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0,e.mesh=n,e.group.add(n)}buildHitbox(e){const t=e.shape;let i;e.name==="head"?i=new ji(e.w*.64,7,5):t==="limb"?i=new co(Math.max(.045,e.w*.42),Math.max(.05,e.h-e.w*.5),3,6):i=new nt(e.w*1.02,e.h*1.02,e.dep*1.05);const n=new Be(i,b0());e.name==="head"?n.position.set(0,e.h*.55,0):t==="limb"?n.position.set(0,-e.h/2,0):t==="foot"?n.position.set(0,-e.h/2,.055):e.name==="torso"||e.name==="pelvis"?n.position.set(0,e.h*.5,0):n.position.set(0,e.y0/2,0),n.userData={character:this,part:e},n.castShadow=!1,n.receiveShadow=!1,n.renderOrder=-10,e.group.add(n),e.hitbox=n,this.hitboxes.push(n)}buildEyes(){const e=this.parts.head;if(!e)return;const t=this.spec,i=e.h*.58,n=e.dep/2+.012,r=!!t.alien,a=r?.052:.038,o=r?.028:.022;for(const l of[-1,1]){const h=new zt;if(h.position.set(l*(r?.058:.048),i,n),this.type==="zombie"&&l===1&&We(.45)){const d=new Be(new nt(a,o,.008),new gt({color:2885897}));h.add(d)}else{const d=new st({color:r?1186072:15327953,roughness:.5}),u=new Be(new nt(a,o,.012),d);h.add(u);const m=new st({color:t.eye,roughness:.35,emissive:r?t.eye:0,emissiveIntensity:r?.35:0}),g=new Be(new nt(a*(r?.8:.52),o*(r?.85:.65),.007),m);g.position.z=.009,h.add(g);const _=new gt({color:r?329735:1052686}),f=new Be(new nt(a*.28,o*(r?.75:.5),.004),_);if(f.position.z=.014,h.add(f),!r){const p=new Be(new nt(a*1.2,.009,.009),new st({color:t.hair,roughness:.9}));p.position.set(0,o*.8,.003),p.rotation.z=l*-.08,h.add(p)}}h.userData={character:this,eye:!0,side:l},e.group.add(h),this.eyes.push(h)}if(this.type==="alien"){const l=new zt;l.position.set(0,e.h*.78,n+.002);const h=new Be(new nt(.05,.026,.01),new gt({color:1121049}));l.add(h);const d=new Be(new nt(.012,.018,.004),new gt({color:8319182}));d.position.z=.007,l.add(d),e.group.add(l),this.eyes.push(l)}const c=new Be(new nt(.065,.011,.007),new st({color:4987674,roughness:.8}));if(c.position.set(0,e.h*.33,n+.002),e.group.add(c),!r){const l=new Be(new nt(.025,.036,.024),new st({color:new ie(t.skin).offsetHSL(0,0,-.06),roughness:.7}));l.position.set(0,e.h*.47,n+.006),e.group.add(l)}}buildWeapon(){this.weapons={},this.weaponHolder=new zt,this.weaponHolder.position.set(0,-.04,.02),this.weaponHolder.rotation.x=Math.PI/2,this.parts.handR.group.add(this.weaponHolder);const e=this.isPlayer?"rifle":this.type==="soldier"?dt(["rifle","shotgun","rifle"]):this.type==="zombie"&&We(.25)?"pipe":null;if(!e){this.weaponHolder.visible=!1;return}const t=this.isPlayer?["rifle","pistol","shotgun","sniper","smg","rocket"]:[e];for(const i of t){const n=this.makeWeaponModel(i);this.weaponHolder.add(n),this.weapons[i]=n}this.weaponKind=e,this.setWeapon(e)}makeWeaponModel(e){const t=new zt,i=new st({color:2435621,roughness:.46,metalness:.45}),n=new st({color:1382423,roughness:.6,metalness:.25}),r=new st({color:7299654,roughness:.55,metalness:.25}),a=(l,h,d,u,m,g,_=i)=>{const f=new Be(new nt(l,h,d),_);return f.position.set(u,m,g),f.castShadow=!0,t.add(f),f};let o=.5;if(e==="rifle"||e==="smg"){const l=e==="rifle"?.66:.5;a(.07,.09,l*.66,0,0,.05,i),a(.038,.038,l*.68,0,.02,l*.47,n),a(.06,.13,.12,0,-.08,-.03,n),a(.055,.16,.085,0,-.09,.12,r),a(.07,.06,.22,0,.008,-.28,n),a(.034,.034,.16,0,.062,.12,n),a(.018,.018,.08,0,.07,.25,n),o=l*.81}else e==="pistol"?(a(.06,.08,.28,0,.01,.08,i),a(.05,.13,.08,0,-.08,.02,n),a(.03,.03,.16,0,.02,.27,n),o=.36):e==="shotgun"?(a(.075,.09,.72,0,0,.1,i),a(.035,.035,.78,0,.025,.4,n),a(.08,.08,.18,0,-.015,.28,r),a(.07,.16,.24,0,-.06,-.25,r),o=.79):e==="sniper"?(a(.065,.085,.9,0,0,.16,i),a(.028,.028,1,0,.02,.58,n),a(.09,.07,.28,0,.055,.18,n),a(.035,.04,.32,0,.1,.16,r),a(.07,.14,.18,0,-.06,-.2,r),o=1.08):e==="rocket"?(a(.13,.13,1,0,0,.2,i),a(.17,.17,.2,0,0,.75,n),a(.06,.18,.22,0,-.12,.02,r),a(.04,.06,.28,0,.09,.12,n),o=1.05):(a(.035,.035,.75,0,0,.22,r),o=.58);if(this.isPlayer||this.type==="soldier"){const l=new Be(new nt(.024,.024,.06),new st({color:3873560,emissive:9048589,emissiveIntensity:.5}));l.position.set(.036,.03,o-.14),t.add(l)}const c=new St;return c.position.set(0,.02,o),t.add(c),t.userData={muzzle:c,kind:e},t.visible=!1,t}setWeapon(e){if(this.weapons?.[e]){for(const[t,i]of Object.entries(this.weapons))i.visible=t===e;this.weaponKind=e,this.weaponHolder.visible=!0}}getMuzzleWorld(e=new w){if(!this.weaponHolder?.visible||!this.weapons?.[this.weaponKind])return null;const t=this.weapons[this.weaponKind];return t.updateWorldMatrix(!0,!1),t.userData.muzzle.getWorldPosition(e),e}getAimPoint(e=new w){return this.getMuzzleWorld(e)||e.copy(this.root.position).add(new w(0,1.4,0))}update(e,t){if(!this.removed){if(this.updateDebris(e),this.updateBleed(e),this.ragdoll){this.updateRagdoll(e,t);return}if(this.recovering){this.updateRecovery(e,t);return}if(this.isPlayer||this.think(e,t),this.updateBalance(e,t),this.animate(e,t),!this.isPlayer){const i=this.world.heightAt(this.root.position.x,this.root.position.z);this.root.position.y=Ee(this.root.position.y,i,18,e),this.inWater&&(this.root.position.y-=.1)}}}think(e,t){this.voiceTimer-=e,this.voiceTimer<=0&&(this.voiceTimer=v(7,18),this.type==="zombie"&&Math.hypot(this.root.position.x-this.game.player.root.position.x,this.root.position.z-this.game.player.root.position.z)<22?this.game.audio.zombie():this.type==="civilian"&&We(.28)&&this.game.audio.scream()),this.targetTimer-=e,this.targetTimer<=0&&(this.targetTimer=v(.75,1.5),this.target=this.findTarget());const i=this.target,n=this.root.position;let r=null,a=0,o=!1;if(this.type==="civilian"){const l=this.nearestThreat(17);if(this.game.mode==="evac"){const h=this.game.world.extraction.position;Math.hypot(h.x-n.x,h.z-n.z)>3?(r=new w(h.x-n.x,0,h.z-n.z).normalize(),a=2,this.state="evac"):this.state="safe"}else if(l){const h=n.x-l.root.position.x,d=n.z-l.root.position.z;r=new w(h,0,d).normalize(),r.lengthSq()<.1&&r.set(v(-1,1),0,v(-1,1)).normalize(),a=v(2.4,3.5),this.state="flee"}else this.state="wander",(!this.wander||n.distanceTo(this.wander)<1.3||We(e*.08))&&(this.wander=this.world.randomFieldPoint(6,45)),r=this.wander.clone().sub(n),r.y=0,r.normalize(),a=.85}else if(this.type==="soldier"){const l=this.hostileToPlayer?this.game.player:i;if(l&&l.alive){const h=l.root.position.x-n.x,d=l.root.position.z-n.z,u=Math.hypot(h,d);o=!0,this.state="combat",u>19?(r=new w(h,0,d).normalize(),a=1.55):u<5.5?(r=new w(-h,0,-d).normalize(),a=1.1):(r=new w(h,0,d).normalize(),a=0),this.aimPitch=Math.atan2(l.root.position.y+1.25-(n.y+1.45),Math.max(1.5,u)),u<34&&this.attackCd<=0&&(this.attackCd=v(1.4,2.8),this.game.npcShoot(this,l))}else this.state="patrol",(!this.wander||n.distanceTo(this.wander)<1.6)&&(this.wander=this.world.randomFieldPoint(5,30)),r=this.wander.clone().sub(n),r.y=0,r.lengthSq()>.1&&r.normalize(),a=.72}else if(this.type==="zombie"){const l=i&&i.alive?i:this.game.player,h=l.root.position.x-n.x,d=l.root.position.z-n.z,u=Math.hypot(h,d);u>1.45?(r=new w(h+v(-.18,.18),0,d+v(-.18,.18)).normalize(),a=u>12?this.speedWalk*1.25:this.speedWalk,this.state="stalk"):(this.state="attack",this.attackCd<=0&&(this.attackCd=v(.85,1.45),this.game.npcMelee(this,l))),this.aimPitch=0}else if(this.type==="alien"){const l=i&&i.alive?i:this.game.player,h=l.root.position.x-n.x,d=l.root.position.z-n.z,u=Math.hypot(h,d);u>1.55?(r=new w(h,0,d).normalize(),a=u>16?this.speedRun*.82:this.speedWalk*1.35,this.state="hunt"):(this.state="attack",this.attackCd<=0&&(this.attackCd=v(.55,1),this.game.npcMelee(this,l)))}if(this.attackCd-=e,this.stagger>.35&&(a*=.25),this.isAiming=o||this.isAiming&&this.type==="soldier",r&&a>.01){const l=Math.atan2(r.x,r.z);this.yaw=E0(this.yaw,l,this.type==="zombie"?3.8:7,e),this.root.rotation.y=this.yaw,n.x+=r.x*a*e,n.z+=r.z*a*e,this.world.resolveCollision(n,.29,1.55),this.moveSpeed=Ee(this.moveSpeed,a,7,e)}else this.moveSpeed=Ee(this.moveSpeed,0,7,e);const c=this.world.size/2-4;n.x=Ke(n.x,-c,c),n.z=Ke(n.z,-c,c),this.inWater=this.world.inWater(n.x,n.z),this.inWater&&(this.moveSpeed*=.58)}nearestThreat(e){let t=null,i=e*e;for(const n of this.game.characters){if(n===this||!n.alive||n.removed||n.type!=="zombie"&&n.type!=="alien")continue;const r=this.root.position.distanceToSquared(n.root.position);r<i&&(i=r,t=n)}return t}findTarget(){let e=null,t=1/0;const i=this.root.position;if(this.hostileToPlayer&&this.game.player.alive&&!this.game.player.removed)return this.game.player;for(const n of this.game.characters){if(n===this||!n.alive||n.removed||n.ragdoll)continue;let r=!1;if(this.type==="zombie"?r=n.type!=="zombie":this.type==="soldier"?r=n.type==="zombie"||n.type==="alien":this.type==="alien"?r=n.type==="civilian"||n.type==="soldier"||n.type==="player":r=!1,!r)continue;const a=i.distanceToSquared(n.root.position);a<t&&(t=a,e=n)}return!e&&this.type==="zombie"&&this.game.player.alive&&!this.game.player.removed?this.game.player:e}updateBalance(e,t){if(this.flinch=Math.max(0,this.flinch-e),this.stagger=Math.max(0,this.stagger-e),this.hitFlash=Math.max(0,this.hitFlash-e),this.recoil=Math.max(0,this.recoil-e*5),this.isPlayer){this.balance=1;return}const i=this.missingLimbPenalty(),n=this.health>22?.3:.05;this.balance=Ke(this.balance+n*e-i*e*.45,0,1),this.balanceVel*=Math.exp(-3.4*e),this.balance+=this.balanceVel*e,this.balanceVel*=Math.exp(-4.2*e),this.balance<.06&&this.alive&&!this.ragdoll&&(i>.25||this.health<32?this.die(this.staggerDir.clone(),1.2,"collapsed"):this.knockDown(this.staggerDir.clone(),1.6,"stagger")),this.type==="zombie"&&(this.balance=Math.min(this.balance,.72))}missingLimbPenalty(){let e=0;return(this.parts.thighL?.detached||this.parts.shinL?.detached)&&(e+=.5),(this.parts.thighR?.detached||this.parts.shinR?.detached)&&(e+=.5),this.parts.upperArmL?.detached&&(e+=.1),this.parts.upperArmR?.detached&&(e+=.1),this.parts.head?.detached&&(e+=3),e}animate(e,t){const i=this.groups;if(!i)return;const n=Ke(this.moveSpeed/Math.max(1,this.speedRun),0,1),r=this.moveSpeed>.12,a=this.type==="zombie"?.72:this.spec.alien?1.16:1;r&&(this.stepPhase+=e*(4+this.moveSpeed*2.2)*a);const o=this.stepPhase,c=Ke(this.moveSpeed/2.5,0,1.25),l=r?Math.abs(Math.sin(o))*.026*c:Math.sin(t*1.7+this.spawnTime)*.006,h=this.crouch||0,d=(1-this.balance)*.48,u=Math.sin(t*1.15+this.spawnTime)*(.018+(1-this.balance)*.15),m=this.flinch*.4,g=this.stagger*.32;if(i.pelvis.position.y=this.pelvisBaseY+l-h*.19,i.pelvis.rotation.x=Ee(i.pelvis.rotation.x,this.type==="zombie"?.09+g:d*.35+g*.4,9,e),i.pelvis.rotation.z=Ee(i.pelvis.rotation.z,u+this.staggerDir.x*g*.3,8,e),i.torso.rotation.x=Ee(i.torso.rotation.x,(r?.04+n*.11:0)+d*.32+m*.22-this.recoil*.18+(this.type==="zombie"?.16:0),8,e),i.torso.rotation.z=Ee(i.torso.rotation.z,-u*.8+this.staggerDir.z*g*.35,7,e),i.torso.rotation.y=Ee(i.torso.rotation.y,r?Math.sin(o)*.06*c:0,6,e),i.head.rotation.x=Ee(i.head.rotation.x,-this.aimPitch*(this.isAiming?.35:0)+(this.type==="zombie"?.12:0)+m*.2,7,e),i.head.rotation.z=Ee(i.head.rotation.z,this.type==="zombie"?Math.sin(t*.7+this.spawnTime)*.13+(this.variant%2?.1:-.08):Math.sin(t*.8+this.spawnTime)*.012,5,e),i.head.rotation.y=Ee(i.head.rotation.y,r?Math.sin(t*.4+this.spawnTime)*.06:Math.sin(t*.3+this.spawnTime)*.09,4,e),this.type==="zombie"){const _=Math.sin(o*.55)*.32*(r?1:.35);i.thighR.rotation.x=Ee(i.thighR.rotation.x,-.22+Math.sin(o)*.34*c+_*.2,8,e),i.thighL.rotation.x=Ee(i.thighL.rotation.x,.18+Math.sin(o+.7)*.25*c,8,e),i.shinR.rotation.x=Ee(i.shinR.rotation.x,.28+Math.max(0,Math.sin(o+.4))*.45,8,e),i.shinL.rotation.x=Ee(i.shinL.rotation.x,.35+Math.max(0,Math.sin(o+1.1))*.32,8,e),i.upperArmR.rotation.x=Ee(i.upperArmR.rotation.x,-1.08+Math.sin(t*1.8)*.12,5,e),i.upperArmL.rotation.x=Ee(i.upperArmL.rotation.x,-.95+Math.sin(t*1.6+1)*.15,5,e),i.upperArmR.rotation.z=Ee(i.upperArmR.rotation.z,-.12,4,e),i.upperArmL.rotation.z=Ee(i.upperArmL.rotation.z,.16,4,e),i.foreArmR.rotation.x=Ee(i.foreArmR.rotation.x,-.25+Math.sin(t*2.3)*.1,5,e),i.foreArmL.rotation.x=Ee(i.foreArmL.rotation.x,-.32+Math.sin(t*2+1)*.08,5,e)}else{const _=r?.34+c*.35:0,f=-Math.sin(o)*_,p=Math.sin(o)*_;i.thighR.rotation.x=Ee(i.thighR.rotation.x,f-h*.7,10,e),i.thighL.rotation.x=Ee(i.thighL.rotation.x,p-h*.7,10,e);const b=r?Math.max(0,Math.sin(o+.7))*(.35+c*.55):.02,R=r?Math.max(0,Math.sin(o+Math.PI+.7))*(.35+c*.55):.02;i.shinR.rotation.x=Ee(i.shinR.rotation.x,b+h*1.05,12,e),i.shinL.rotation.x=Ee(i.shinL.rotation.x,R+h*1.05,12,e),i.footR.rotation.x=Ee(i.footR.rotation.x,-b*.35-f*.35+h*.2,10,e),i.footL.rotation.x=Ee(i.footL.rotation.x,-R*.35-p*.35+h*.2,10,e);const E=r?.36+c*.24:0,A=Math.sin(o)*E,T=-Math.sin(o)*E,x=Ee(this.aimWeight,this.isAiming&&this.type!=="zombie"?1:0,7,e);this.aimWeight=x;const S=this.aimPitch||0,D=-Math.PI/2-S*.9,L=-1.34-S*.8;this.spec.alien&&(i.upperArmR2.rotation.x=Ee(i.upperArmR2.rotation.x,-.5+Math.sin(o+1)*E*.8,8,e),i.upperArmL2.rotation.x=Ee(i.upperArmL2.rotation.x,-.4-Math.sin(o+1)*E*.8,8,e),i.foreArmR2.rotation.x=Ee(i.foreArmR2.rotation.x,-.3,7,e),i.foreArmL2.rotation.x=Ee(i.foreArmL2.rotation.x,-.3,7,e)),x>.05?(i.upperArmR.rotation.x=Ee(i.upperArmR.rotation.x,Pi(A,D,x),13,e),i.upperArmR.rotation.z=Ee(i.upperArmR.rotation.z,Pi(0,-.11,x),11,e),i.upperArmR.rotation.y=Ee(i.upperArmR.rotation.y,Pi(0,.06,x),11,e),i.foreArmR.rotation.x=Ee(i.foreArmR.rotation.x,Pi(.04,-.07,x),12,e),i.upperArmL.rotation.x=Ee(i.upperArmL.rotation.x,Pi(T,L,x),11,e),i.upperArmL.rotation.z=Ee(i.upperArmL.rotation.z,Pi(0,.48,x),11,e),i.foreArmL.rotation.x=Ee(i.foreArmL.rotation.x,Pi(.04,-.36,x),10,e)):(i.upperArmR.rotation.x=Ee(i.upperArmR.rotation.x,A,8,e),i.upperArmL.rotation.x=Ee(i.upperArmL.rotation.x,T,8,e),i.upperArmR.rotation.z=Ee(i.upperArmR.rotation.z,-.06,7,e),i.upperArmL.rotation.z=Ee(i.upperArmL.rotation.z,.06,7,e),i.foreArmR.rotation.x=Ee(i.foreArmR.rotation.x,.08,7,e),i.foreArmL.rotation.x=Ee(i.foreArmL.rotation.x,.08,7,e))}if(this.flinch>.01){const _=this.flinch;i.upperArmL.rotation.z+=Math.sin(t*25)*_*.35,i.upperArmR.rotation.z-=Math.sin(t*22)*_*.3,i.torso.rotation.z+=Math.sin(t*18)*_*.13}this.stagger>.01?(i.pelvis.position.x=Math.sin(t*6.5)*this.stagger*.06,i.upperArmL.rotation.z+=Math.sin(t*7.2)*this.stagger*.5,i.upperArmR.rotation.z-=Math.cos(t*6.7)*this.stagger*.45):i.pelvis.position.x=Ee(i.pelvis.position.x,0,8,e);for(const _ of this.partList)_.detached&&_.group.parent===this.root&&(_.group.visible=!1);this.stepPhase-(this.lastStepPhase??0)>Math.PI*.92&&(this.lastStepPhase=this.stepPhase,r&&this.game.camera.position.distanceToSquared(this.root.position)<400&&(this.game.audio.footstep(this.type==="soldier"||this.type==="alien"),this.inWater&&this.game.effects.spawnDust(this.root.position.clone().add(new w(0,.1,0)),c0,2,8229256)))}knockDown(e,t=1,i="impact"){this.ragdoll||!this.alive||this.isPlayer||(this.ragdoll=!0,this.state="ragdoll",this.recovering=!1,this.ragdollState={vel:e.clone().multiplyScalar(t*1.2).add(new w(v(-.4,.4),v(1.1,2.2),v(-.4,.4))),angVel:new w(v(-2.8,2.8),v(-1.8,1.8),v(-2.8,2.8)).add(new w(e.z*2,0,-e.x*2)),time:0,grounded:!1,seed:v(0,20),recoverAt:v(4.2,7.5),toppleDone:!1,joints:this.createRagdollJoints(e,t)},this.balance=0,this.recoil=0,this.game.audio.thud())}createRagdollJoints(e,t=1){const i={pelvis:[.02,0,0],torso:[.06,0,v(-.16,.16)],head:[.18,v(-.35,.35),v(-.3,.3)],upperArmR:[.35,0,-1.12],upperArmL:[.22,0,1.12],foreArmR:[.5,0,-.08],foreArmL:[.42,0,.08],thighR:[.08,0,-.24],thighL:[-.12,0,.24],shinR:[.62,0,0],shinL:[.48,0,0],footR:[-.18,0,0],footL:[-.14,0,0],upperArmR2:[.3,0,-1],upperArmL2:[.2,0,1],foreArmR2:[.42,0,0],foreArmL2:[.32,0,0]},n=Ke(t,.4,6),r={};for(const[a,o]of Object.entries(this.groups)){if(!o||!i[a]||this.parts[a]?.detached)continue;const c=a.endsWith("L")||a.endsWith("L2")?1:-1,[l,h,d]=i[a];r[a]={group:o,rx:l,ry:h,rz:d,x:o.rotation.x,y:o.rotation.y,z:o.rotation.z,vx:v(-2.6,2.6)*n+e.z*2.2,vy:v(-1.4,1.4)*n,vz:v(-2.6,2.6)*n-e.x*2.2+c*n*.8}}return r}impulseRagdollJoints(e=1){const t=this.ragdollState?.joints;if(t)for(const i of Object.values(t))i.vx+=v(-1,1)*e,i.vy+=v(-.6,.6)*e,i.vz+=v(-1,1)*e}updateRagdollJoints(e,t,i){const n=i.grounded,r=n?18:3.5,a=n?9:1.8,o=n?0:Math.max(0,1-i.time/1.6)*9;for(const[c,l]of Object.entries(i.joints||{})){if(!l.group.parent||this.parts[c]?.detached)continue;const h=t*4.4+i.seed+c.length*1.9;o>.05&&(l.vx+=Math.sin(h*1.3)*o*e,l.vz+=Math.cos(h*1.1)*o*e,l.vy+=Math.sin(h*.8)*o*.5*e),l.vx+=(l.rx-l.x)*r*e,l.vy+=(l.ry-l.y)*r*e,l.vz+=(l.rz-l.z)*r*e;const d=Math.exp(-a*e);l.vx=Ke(l.vx*d,-26,26),l.vy=Ke(l.vy*d,-26,26),l.vz=Ke(l.vz*d,-26,26),l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e,l.group.rotation.set(l.x,l.y,l.z)}}updateRagdoll(e,t){const i=this.ragdollState;if(!i)return;if(i.time+=e,this.moveSpeed=0,this.alive&&!this.ragdollState.forced&&i.time>i.recoverAt&&this.health>22&&this.missingLimbPenalty()<.35){this.startRecovery();return}const n=this.root.position;i.vel.y-=16*e,n.addScaledVector(i.vel,e),i.vel.x*=1-e*1.1,i.vel.z*=1-e*1.1;const r=new Xt().setFromEuler(new Yt(i.angVel.x*e,i.angVel.y*e,i.angVel.z*e));this.root.quaternion.multiply(r);const a=new w(0,1,0).applyQuaternion(this.root.quaternion),c=this.world.heightAt(n.x,n.z)+.13+1.62*Math.max(0,-a.y);if(n.y<c){const l=-i.vel.y;n.y=c,l>.6?(i.vel.y=l*.24,i.vel.x*=.66,i.vel.z*=.66,i.angVel.multiplyScalar(.62),this.impulseRagdollJoints(Math.min(1.8,l*.28)),l>2.2&&this.game.audio.thud()):(i.vel.y=0,i.vel.x*=1-e*6,i.vel.z*=1-e*6,i.angVel.multiplyScalar(1-e*5.5),i.grounded=!0)}if(i.grounded&&a.y>.4){let l=a.x,h=a.z;Math.hypot(l,h)<.05&&(l=Math.cos(i.seed),h=Math.sin(i.seed)),i.angVel.z-=l*12*e,i.angVel.x+=h*12*e,i.toppleDone=!0}this.updateRagdollJoints(e,t,i),this.health>0&&this.bleeders.length&&(this.health-=e*.6),this.health<=0&&this.alive&&this.die(i.vel.clone().normalize(),.1,"blood loss"),this.updateCorpsePose(e)}updateCorpsePose(e){this.alive||(this.corpseAge+=e,this.corpseAge>45)}startRecovery(){this.ragdoll=!1,this.recovering=!0,this.recoverTimer=0,this.state="recovering",this.ragdollState=null,this.root.quaternion.setFromEuler(new Yt(0,this.yaw,0))}updateRecovery(e,t){this.recoverTimer+=e;const i=Ke(this.recoverTimer/2.4,0,1),n=this.world.heightAt(this.root.position.x,this.root.position.z);this.root.position.y=Ee(this.root.position.y,n,8,e),this.root.quaternion.slerp(new Xt().setFromEuler(new Yt(0,this.yaw,0)),Math.min(1,e*4));const r=this.groups;r.pelvis.position.y=this.pelvisBaseY-(1-i)*.45,r.torso.rotation.x=(1-i)*.7,r.thighR.rotation.x=(1-i)*1.1,r.thighL.rotation.x=(1-i)*.8,r.shinR.rotation.x=(1-i)*1.2,r.shinL.rotation.x=(1-i)*1,r.upperArmR.rotation.x=(1-i)*1.2,r.upperArmL.rotation.x=(1-i)*1,r.upperArmR.rotation.z=Ee(r.upperArmR.rotation.z,0,8,e),r.upperArmL.rotation.z=Ee(r.upperArmL.rotation.z,0,8,e),r.foreArmR.rotation.x=Ee(r.foreArmR.rotation.x,.08,8,e),r.foreArmL.rotation.x=Ee(r.foreArmL.rotation.x,.08,8,e),r.footR.rotation.x=Ee(r.footR.rotation.x,0,8,e),r.footL.rotation.x=Ee(r.footL.rotation.x,0,8,e),r.head.rotation.x=(1-i)*.4,r.head.rotation.z=Ee(r.head.rotation.z,0,8,e),this.balance=i*.7,i>=1&&(this.recovering=!1,this.state="idle",this.health=Math.max(this.health,18),this.balance=.72,this.game.toast(`${this.name} // BACK ON ITS FEET`,"recover"))}pickPartForHit(e=null){if(e&&this.parts[e]&&!this.parts[e].detached)return this.parts[e];const t=this.partList.filter(a=>!a.detached),i=t.map(a=>a.name==="head"?.55:a.name==="torso"?2.2:a.name==="pelvis"?1.2:1);let n=i.reduce((a,o)=>a+o,0),r=Math.random()*n;for(let a=0;a<t.length;a++)if(r-=i[a],r<=0)return t[a];return t[0]}damageAt(e,t,i,n,r={}){if(!this.alive&&!r.allowDead||!e||e.detached)return;const a=e.name==="head",o=this.isPlayer,c=a?this.armor>0?1.65:1.95:1,l=this.armor>0&&!a?.78:1,h=n*c*l;this.armor>0&&(this.armor=Math.max(0,this.armor-h*.18)),e.health-=h*(a?1.25:1),this.health-=h*(a?1.3:e.name==="torso"?1:.42),this.lastDamageCause=r.cause||"trauma",r.attacker&&(this.lastHitBy=r.attacker,r.attacker===this.game.player&&this.type==="soldier"&&(this.hostileToPlayer=!0)),this.flinch=Math.min(1,this.flinch+.38+h/140),this.stagger=Math.min(1.2,this.stagger+h/90),this.staggerDir.copy(i).setY(0).normalize(),this.balance-=h/(a?110:190),this.balanceVel+=i.x*.1+v(-.08,.08),this.hitFlash=.14,o&&this.game.onPlayerHit(h,a,i);const d=e.group.worldToLocal(t.clone());this.erode(e,d,t,i,h,r);const u=i.clone().multiplyScalar(-.4),m=Math.round(5+h*.55);this.game.effects.spawnBlood(t,u,m,2.6,.9,.045),(a||h>20)&&this.game.effects.spawnBloodMist(t,i,Math.round(8+h*.35),1.2),a?this.game.audio.headshot():this.game.audio.flesh(),this.isPlayer&&(this.game.shake=Math.min(1,this.game.shake+h*.01)),(r.dismember||e.health<=0||a&&h>32||(e.name.startsWith("upperArm")||e.name.startsWith("thigh"))&&d.y>-.07&&h>24)&&!r.noDismember&&(a?(this.detachPart(e,i,4+h*.06,!0),this.health=0):e.name==="torso"||e.name==="pelvis"?(this.erode(e,d,t,i,h*1.8,r),this.health-=h*.7):this.detachPart(e,i,2.6+h*.035)),this.health<=0&&this.alive&&this.die(i,2.2+h*.045,r.cause||"trauma"),o&&this.game.updatePlayerHud()}erode(e,t,i,n,r,a={}){if(!e.mesh)return;const o=Ke(.075+r*.0048,.08,.34),c=Math.min(e.voxels.length,Math.ceil(r*(a.explosive?2.4:.85)+2)),l=[];for(const g of e.voxels){if(g.hidden)continue;const _=Math.hypot(g.x-t.x,g.y-t.y,g.z-t.z);if(_>o*2.1)continue;const f={cloth:0,hair:0,skin:.12,fat:.2,muscle:.3,bone:.42,organ:.35}[g.layer]??.2;l.push({v:g,score:_+f*.035+v(0,.012)})}l.sort((g,_)=>g.score-_.score);const h=[];for(let g=0;g<Math.min(c,l.length);g++){const _=l[g].v;_.hidden||(_.hidden=!0,e.hiddenCount=(e.hiddenCount||0)+1,h.push(_),zl.makeScale(0,0,0),e.mesh.setMatrixAt(_.idx,zl),this.removedVoxels++)}if(!h.length)return;e.mesh.instanceMatrix.needsUpdate=!0;const d=Math.min(30,e.voxels.length);for(let g=0;g<d;g++){const _=e.voxels[ls(0,e.voxels.length-1)];if(!_||_.hidden||_.layer==="bone")continue;Math.hypot(_.x-t.x,_.y-t.y,_.z-t.z)<o*2.6&&(_.color.lerp(new ie(3998983),.55),e.mesh.setColorAt(_.idx,_.color))}e.mesh.instanceColor&&(e.mesh.instanceColor.needsUpdate=!0);const u={};for(const g of h)u[g.layer]=(u[g.layer]||0)+1;const m=e.group.localToWorld(new w(t.x,t.y,t.z));if((u.muscle||0)+(u.fat||0)>0){const g=Math.min(5,Math.ceil(((u.muscle||0)+(u.fat||0))*.32));this.game.effects.spawnChunkCluster(m,n,g,[7279638,9183520,4918542],a.explosive?6:3.3),this.game.audio.flesh()}if(u.bone&&(this.game.effects.spawnGib(m,n.clone().multiplyScalar(2).add(new w(v(-1,1),v(.5,2),v(-1,1))),14076330,v(.05,.11),"bone",9),this.game.audio.bone()),u.organ){const g=We(.45)?"heart":We(.5)?"intestine":"lung";this.game.effects.spawnOrgan(m,n,g),this.game.effects.spawnBlood(m,n,18,3.4,1.2,.05)}if(u.cloth)for(let g=0;g<Math.min(3,u.cloth);g++)this.game.effects.spawnGib(m,n.clone().multiplyScalar(1.2).add(new w(v(-1.4,1.4),v(.4,2),v(-1.4,1.4))),this.spec.shirt,v(.04,.085),"cloth",11);e.name==="head"&&(u.skin||u.muscle)&&!this.eyeEjected&&We(.4)&&this.ejectEye(m,n),(e.name==="head"||e.name==="torso")&&this.game.effects.spawnBlood(m,n.clone().add(new w(0,.9,0)).normalize(),18,5.4,.55,.06,7866893),this.bleeders.length<5&&this.bleeders.push({part:e,time:v(2,5),rate:v(.06,.16),timer:0})}ejectEye(e,t){if(!this.eyeEjected){this.eyeEjected=!0;for(const i of this.eyes){if(!i.parent)continue;this.scene.attach(i);const n=t.clone().multiplyScalar(v(1,3)).add(new w(v(-1.6,1.6),v(1,3),v(-1.6,1.6)));this.debris.push({object:i,vel:n,angVel:new w(v(-8,8),v(-8,8),v(-8,8)),radius:.05,age:0,bloodTimer:0,eye:!0})}this.game.effects.spawnBlood(e,t,12,3,.8,.04)}}detachPart(e,t,i=3,n=!1){if(!e||e.detached)return;e.detached=!0,e.group.updateWorldMatrix(!0,!1);const r=e.group.getWorldPosition(new w);this.scene.attach(e.group);const a={object:e.group,vel:t.clone().multiplyScalar(i*.8).add(new w(v(-1.2,1.2),v(1,2.6),v(-1.2,1.2))),angVel:new w(v(-6,6),v(-6,6),v(-6,6)),radius:n?.16:.22,age:0,bloodTimer:0,partNames:this.subtreeParts(e.name),stump:!0};this.debris.push(a),this.game.debris.push(a),this.hitboxes=this.hitboxes.filter(o=>o.userData.part!==e);for(const o of this.subtreeParts(e.name)){const c=this.parts[o];c&&c!==e&&(c.detached=!0)}this.game.effects.spawnBlood(r,t,n?70:34,5.5,1.2,.07),this.game.effects.spawnBloodMist(r,t,n?35:16,1.8),this.game.effects.spawnChunkCluster(r,t,n?12:7,[7278868,9051677,4917772],5),n&&(this.game.effects.spawnOrgan(r,t,"brain"),this.ejectEye(r,t)),this.bleeders.push({part:this.parts[e.name==="head"?"torso":e.name],time:20,rate:.09,timer:0,stump:!0}),this.game.audio.flesh(),this.game.audio.bone(),this.balance=0,this.balanceVel+=v(-1,1),this.stagger=1,n?(this.health=0,this.die(t,4,"decapitation")):e.name.includes("thigh")||e.name.includes("shin")?this.alive&&this.knockDown(t,3.4,"limb loss"):e.name.includes("Arm")&&(this.balance-=.45),(e.name==="torso"||e.name==="pelvis")&&(this.health=0,this.die(t,5,"bisection")),this.game.updatePlayerHud?.()}subtreeParts(e){return{upperArmR:["upperArmR","foreArmR","handR"],upperArmL:["upperArmL","foreArmL","handL"],foreArmR:["foreArmR","handR"],foreArmL:["foreArmL","handL"],thighR:["thighR","shinR","footR"],thighL:["thighL","shinL","footL"],shinR:["shinR","footR"],shinL:["shinL","footL"],upperArmR2:["upperArmR2","foreArmR2"],upperArmL2:["upperArmL2","foreArmL2"]}[e]||[e]}die(e=new w(0,0,1),t=2,i="trauma"){if(!this.alive)return;this.alive=!1,this.health=0,this.state="dead",this.ragdoll=!0,this.recovering=!1,this.deathTimer=0;const n=this.ragdollState||{};this.ragdollState={vel:(n.vel||new w).add(e.clone().multiplyScalar(t*1.2)).add(new w(v(-.5,.5),v(1.2,2.8),v(-.5,.5))),angVel:new w(v(-4,4),v(-2.5,2.5),v(-4,4)).add(new w(e.z*t,0,-e.x*t)),time:0,grounded:!1,seed:v(0,20),forced:!0,toppleDone:!1,joints:n.joints||this.createRagdollJoints(e,t)},this.game.effects.spawnBlood(this.root.position.clone().add(new w(0,1.2,0)),e,25,2.5,1.1,.06),this.deathRegistered||(this.deathRegistered=!0,this.game.onCharacterKilled(this,this.lastHitBy,i)),this.isPlayer&&this.game.onPlayerDeath()}updateBleed(e){for(let t=this.bleeders.length-1;t>=0;t--){const i=this.bleeders[t];if(i.time-=e,i.timer-=e,i.time<=0){this.bleeders.splice(t,1);continue}if(i.timer<=0&&i.part&&i.part.group.parent){i.timer=i.rate;const n=i.part.group.getWorldPosition(new w);n.y+=i.part.name==="torso"?.3:.1,this.game.effects.spawnBlood(n,new w(v(-.2,.2),-.4,v(-.2,.2)),2,1.1,.3,.035),We(.35)&&this.game.effects.addStain(n.x+v(-.2,.2),n.z+v(-.2,.2),v(.18,.45))}}}updateDebris(e){for(const t of this.debris){if(t.eye){t.vel.y-=13*e,t.object.position.addScaledVector(t.vel,e),t.object.rotation.x+=t.angVel.x*e,t.object.rotation.y+=t.angVel.y*e,t.object.rotation.z+=t.angVel.z*e;const r=this.world.heightAt(t.object.position.x,t.object.position.z)+.03;t.object.position.y<r&&(t.object.position.y=r,t.vel.y*=-.3,t.vel.x*=.7,t.vel.z*=.7,t.angVel.multiplyScalar(.7));continue}t.age+=e,t.vel.y-=15*e,t.object.position.addScaledVector(t.vel,e),t.object.rotation.x+=t.angVel.x*e,t.object.rotation.y+=t.angVel.y*e,t.object.rotation.z+=t.angVel.z*e;const n=this.world.heightAt(t.object.position.x,t.object.position.z)+.16;t.object.position.y<n&&(t.object.position.y=n,t.vel.y<-.5?(t.vel.y*=-.22,t.vel.x*=.55,t.vel.z*=.55,t.angVel.multiplyScalar(.55)):(t.vel.y=0,t.vel.x*=1-e*5,t.vel.z*=1-e*5,t.angVel.multiplyScalar(1-e*4.5)),t.bloodTimer-=e,t.bloodTimer<=0&&(t.bloodTimer=v(.3,.9),We(.55)&&this.game.effects.addStain(t.object.position.x,t.object.position.z,v(.25,.75)))),t.age>30&&(t.vel.set(0,0,0),t.angVel.set(0,0,0))}}applyExplosion(e,t,i=1){if(this.removed)return;const n=this.root.position.clone().add(new w(0,1.1,0)),r=n.distanceTo(e);if(r>t*1.6)return;const a=Ke(1-r/(t*1.6),0,1),o=n.clone().sub(e).normalize();for(const c of[...this.partList]){if(c.detached)continue;const l=c.group.getWorldPosition(new w),h=l.distanceTo(e);if(h>t*1.35)continue;const d=Ke(1-h/(t*1.35),0,1),u=i*(16+d*105)*v(.65,1.2);c.health-=u*1.4;const m=l.clone().lerp(e,.22);this.erode(c,c.group.worldToLocal(m.clone()),m,o.clone().add(new w(v(-.2,.2),.25,v(-.2,.2))),u,{explosive:!0}),(u>42||c.health<=0)&&We(.72)&&this.detachPart(c,o.clone().add(new w(v(-.4,.4),v(.2,.9),v(-.4,.4))).normalize(),5+d*9)}this.health-=i*(38+a*120),this.balance=0,this.stagger=1.2,this.flinch=1,this.health<=0&&this.alive?this.die(o,6+i*2.5,"explosion"):this.ragdoll||this.knockDown(o,4+i*2,"explosion"),this.game.effects.spawnBlood(n,o,55,6,1.5,.07),this.isPlayer&&this.game.onPlayerHit(i*45,!1,o)}raycastParts(e){if(!this.alive&&!this.ragdoll)return[];if(this.removed)return[];this.root.updateMatrixWorld(!0);const t=this.hitboxes.filter(n=>n.parent&&!n.userData.part.detached);return e.intersectObjects(t,!1).map(n=>({...n,character:this,part:n.object.userData.part}))}dispose(){this.removed=!0,this.scene.remove(this.root);for(const e of this.debris)this.scene.remove(e.object);for(const e of this.eyes)e.parent&&e.parent.remove(e);this.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}}function E0(s,e,t,i){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*(1-Math.exp(-t*i))}class w0{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.noiseBuffer=null,this.lastFoot=0,this.ambientStarted=!1}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.46,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const i=this.noiseBuffer.getChannelData(0);let n=0;for(let r=0;r<t;r++){const a=Math.random()*2-1;n=(n+.02*a)/1.02,i[r]=n*3.4}this.startAmbient()}resume(){this.init(),this.ctx?.state==="suspended"&&this.ctx.resume()}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.46,this.ctx.currentTime,.04)}noise(e,t,i="lowpass",n=1200,r=.7,a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const l=this.ctx.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(Math.max(40,n*.24),o+e),l.Q.value=r;const h=this.ctx.createGain();h.gain.setValueAtTime(t,o),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l).connect(h).connect(this.master),c.start(o),c.stop(o+e+.02)}tone(e,t,i=.1,n="sine",r=null,a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator();c.type=n,c.frequency.setValueAtTime(e,o),r&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+t);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.005),l.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(l).connect(this.master),c.start(o),c.stop(o+t+.02)}gunshot(e="rifle"){this.resume();const t={rifle:{v:.28,d:.15,f:1900,low:105,thump:92},smg:{v:.2,d:.1,f:2400,low:140,thump:130},pistol:{v:.21,d:.11,f:2100,low:120,thump:110},shotgun:{v:.4,d:.28,f:1100,low:62,thump:55},sniper:{v:.46,d:.38,f:1300,low:52,thump:48},rocket:{v:.36,d:.5,f:700,low:38,thump:40}}[e]||{v:.25,d:.15,f:1800,low:100,thump:90};this.noise(t.d,t.v,"lowpass",t.f,.8),this.noise(t.d*.5,t.v*.55,"highpass",1600,.6),this.tone(t.thump,.16,t.v*.8,"sine",32),this.tone(t.low,.08,t.v*.35,"triangle",30)}explosion(e=0){this.resume();const t=Math.max(.12,1-e/90);this.noise(1.15,.5*t,"lowpass",500,.6),this.tone(55,.9,.5*t,"sine",18),this.noise(.22,.3*t,"highpass",900,.4),this.tone(120,.18,.16*t,"square",40)}flesh(){this.resume(),this.noise(.11,.22,"lowpass",600,.9),this.tone(95,.1,.1,"triangle",40)}headshot(){this.resume(),this.noise(.12,.28,"highpass",900,.7),this.tone(160,.1,.1,"square",60)}bone(){this.noise(.09,.18,"bandpass",1800,1.6),this.tone(310,.08,.06,"square",130)}impact(){this.noise(.05,.08,"highpass",2600,.6)}reload(){this.resume(),this.tone(440,.035,.07,"square",330),this.tone(260,.04,.05,"square",180,.13),this.tone(620,.03,.05,"square",520,.38)}empty(){this.tone(720,.035,.05,"square",440)}footstep(e=!1){if(!this.ctx)return;const t=this.ctx.currentTime;t-this.lastFoot<.09||(this.lastFoot=t,this.noise(.08,e?.09:.055,"lowpass",310,.8))}zombie(){this.resume();const e=v(65,110);this.tone(e,.8,.055,"sawtooth",e*.6),this.noise(.55,.035,"bandpass",v(300,600),1.3)}scream(){this.resume();const e=v(220,350);this.tone(e,.5,.05,"sawtooth",e*1.35),this.noise(.4,.035,"bandpass",900,1.1)}pickup(){this.resume(),this.tone(520,.06,.08,"square",780),this.tone(780,.09,.06,"square",1040,.07)}ui(){this.ctx&&this.tone(900,.025,.025,"square",700)}laser(e){this.ctx&&this.tone(e?880:440,.045,.035,"sine",e?1100:330)}lightning(){this.resume(),this.noise(.55,.4,"highpass",2800,.4),this.tone(70,.5,.25,"sawtooth",30),this.noise(.16,.3,"lowpass",1400,.4)}whoosh(){this.noise(.35,.12,"bandpass",700,1.4)}thud(){this.noise(.1,.1,"lowpass",200,.8),this.tone(75,.1,.08,"sine",35)}startAmbient(){if(this.ambientStarted||!this.ctx)return;this.ambientStarted=!0;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=280;const i=this.ctx.createGain();i.gain.value=.013;const n=this.ctx.createOscillator();n.frequency.value=.08;const r=this.ctx.createGain();r.gain.value=.006,n.connect(r).connect(i.gain),e.connect(t).connect(i).connect(this.master),e.start(),n.start(),setInterval(()=>{this.muted||Math.random()>.45||this.tone(v(1400,2500),.035,.012,"sine",v(1800,3e3))},2600)}}const Js=new w(0,1,0),T0=new w,A0=new w,hn={rifle:{key:"rifle",name:"MK-7 VOXEL CARBINE",cls:"ASSAULT RIFLE",ammo:"5.56 VOX",mag:30,damage:27,pen:2,rpm:620,spread:.008,range:130,reload:1.55,recoil:.012,auto:!0,silhouette:"rifle"},smg:{key:"smg",name:"WASP-9 COMPACT",cls:"SUBMACHINE GUN",ammo:"9MM VOX",mag:35,damage:18,pen:1,rpm:850,spread:.017,range:85,reload:1.3,recoil:.008,auto:!0,silhouette:"smg"},shotgun:{key:"shotgun",name:"BREACHER 12",cls:"COMBAT SHOTGUN",ammo:"12G VOX",mag:6,damage:14,pen:1,rpm:95,spread:.055,range:55,reload:2.2,recoil:.045,auto:!1,pellets:8,silhouette:"shotgun"},sniper:{key:"sniper",name:"LONGSHOT .338",cls:"PRECISION RIFLE",ammo:".338 VOX",mag:5,damage:92,pen:4,rpm:52,spread:.0018,range:220,reload:2.5,recoil:.06,auto:!1,silhouette:"sniper"},pistol:{key:"pistol",name:"SIDEARM P-9",cls:"SERVICE PISTOL",ammo:"9MM VOX",mag:12,damage:22,pen:1,rpm:360,spread:.011,range:75,reload:1.15,recoil:.014,auto:!1,silhouette:"pistol"},rocket:{key:"rocket",name:"MULE-4 LAUNCHER",cls:"ANTI-STRUCTURE",ammo:"84MM HE",mag:1,damage:20,pen:0,rpm:40,spread:.005,range:200,reload:3,recoil:.08,auto:!1,projectile:"rocket",silhouette:"rocket"}},R0={key:"npcRifle",name:"NPC CARBINE",cls:"RIFLE",damage:15,pen:0,rpm:300,spread:.018,range:80,recoil:.01};class C0{constructor(){this.canvas=document.getElementById("game"),this.renderer=new n0({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=us,this.renderer.toneMapping=Za,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=$t,this.scene=new Bh,this.camera=new ai(63,window.innerWidth/window.innerHeight,.06,600),this.time=0,this.fps=60,this.fpsAccum=0,this.fpsFrames=0,this.frozen=!1,this.mode="sandbox",this.kills=0,this.wave=0,this.waveActive=!1,this.waveTimer=0,this.nextWaveTimer=0,this.shake=0,this.hitFlash=0,this.mouseSensitivity=.0021,this.cameraYaw=Math.PI,this.cameraPitch=-.03,this.aiming=!1,this.playerDead=!1,this.playerDeadTimer=0,this.inputEnabled=!0,this.shooting=!1,this.triggerHeld=!1,this.triggerConsumed=!1,this.fireTimer=0,this.reloadTimer=0,this.reloadTotal=0,this.laserOn=!0,this.grenades=2,this.owned={rifle:{mag:30,reserve:120}},this.currentWeapon="rifle",this.weaponKick=0,this.keys={},this.touchMove={x:0,y:0,active:!1},this.touchLook={active:!1,x:0,y:0},this.touchFire=!1,this.projectiles=[],this.debris=[],this.characters=[],this.pickupsNear=null,this.grabbed=null,this.grabbedType=null,this.selectedGodTool=null,this.uiHidden=!1,this.raycaster=new fo,this.modeTimers={evacSpawn:0,warSpawn:0,evacDone:!1},this.cameraTarget=new w,this.cameraPos=new w,this.deathStats={voxels:0},this.lastAim={point:new w,hit:null,worldHit:null,distance:100},this.hitMarkerTimer=0,this.hitFeedId=0,this.started=!1,this.spawnBeacons=[],this.dom=this.cacheDom(),this.audio=new w0,this.world=new o0(this.scene,this),this.effects=new l0(this.scene,this),this.bindUI(),this.bindInput(),this.createLaser(),this.spawnPlayer(),this.spawnStartingCast(),this.setMode("sandbox",!0),this.updateHud(),this.buildCompass(),this.resize(),this.animate=this.animate.bind(this),this.lastFrame=performance.now(),this.loopRunning=!1,window.addEventListener("resize",()=>this.resize()),this.audioHint=!1,this.showToast("<b>MEMETICBOX</b> // LIVE VOXEL ANATOMY ONLINE",3600)}cacheDom(){const e=t=>document.getElementById(t);return{boot:e("boot"),bootProgress:e("bootProgress"),bootStatus:e("bootStatus"),hud:e("hud"),statVoxels:e("statVoxels"),statFps:e("statFps"),statKills:e("statKills"),healthFill:e("healthFill"),healthText:e("healthText"),healthPct:e("healthPct"),balanceFill:e("balanceFill"),balancePct:e("balancePct"),staminaFill:e("staminaFill"),staminaPct:e("staminaPct"),bioState:e("bioState"),chipLaser:e("chipLaser"),chipArmor:e("chipArmor"),weaponName:e("weaponName"),weaponClass:e("weaponClass"),weaponFireMode:e("weaponFireMode"),ammoMag:e("ammoMag"),ammoReserve:e("ammoReserve"),reloadBar:e("reloadBar"),laserFlag:e("laserFlag"),penFlag:e("penFlag"),grenadeFlag:e("grenadeFlag"),weaponSlots:e("weaponSlots"),weaponSilhouette:e("weaponSilhouette"),crosshair:e("crosshair"),hitmarker:e("hitmarker"),missionText:e("missionText"),missionTimer:e("missionTimer"),objTitle:e("objTitle"),objDesc:e("objDesc"),objMeta:e("objMeta"),objCount:e("objCount"),objProgress:e("objProgress"),killfeed:e("killfeed"),toastStack:e("toastStack"),interactPrompt:e("interactPrompt"),waveBanner:e("waveBanner"),waveKicker:e("waveKicker"),waveTitle:e("waveTitle"),waveSub:e("waveSub"),deathOverlay:e("deathOverlay"),deathVoxels:e("deathVoxels"),deathKills:e("deathKills"),deathTime:e("deathTime"),respawnBtn:e("respawnBtn"),radar:e("radar"),radarCount:e("radarCount"),compassStrip:e("compassStrip"),compassDeg:e("compassDeg"),hitFeed:e("hitFeed"),godPanel:e("godPanel"),freezeBtn:e("freezeBtn"),grabBtn:e("grabBtn"),throwBtn:e("throwBtn"),muteBtn:e("muteBtn"),controlsHint:e("controlsHint"),mobileControls:e("mobileControls"),joystick:e("joystick"),touchAim:e("touchAim"),mFire:e("mFire"),mJump:e("mJump"),mReload:e("mReload"),mLaser:e("mLaser"),mGrenade:e("mGrenade"),mGod:e("mGod"),uiHiddenTag:e("uiHiddenTag"),bioAvatar:e("bioAvatar"),weaponPanel:e("weaponPanel")}}bindUI(){document.querySelectorAll("#modeTabs button").forEach(t=>{t.addEventListener("click",()=>this.setMode(t.dataset.mode))}),document.querySelectorAll("[data-spawn]").forEach(t=>{t.addEventListener("click",()=>this.spawnFromGod(t.dataset.spawn))}),document.querySelectorAll("[data-tool]").forEach(t=>{t.addEventListener("click",()=>this.runGodTool(t.dataset.tool))}),document.getElementById("godCollapse")?.addEventListener("click",()=>{this.dom.godPanel.classList.toggle("collapsed")&&this.dom.hud.classList.remove("mobile-god-open")}),this.dom.respawnBtn.addEventListener("click",()=>this.respawn()),this.dom.muteBtn.addEventListener("click",()=>{this.audio.setMuted(!this.audio.muted),this.dom.muteBtn.textContent=this.audio.muted?"MUTED":"SND"}),this.dom.muteBtn.addEventListener("pointerenter",()=>this.audio.resume()),this.dom.mGod?.addEventListener("click",()=>{const t=!this.dom.hud.classList.contains("mobile-god-open");this.dom.hud.classList.toggle("mobile-god-open",t),this.dom.godPanel.classList.toggle("collapsed",!t)}),this.dom.mJump?.addEventListener("pointerdown",t=>{t.preventDefault(),this.jump()}),this.dom.mReload?.addEventListener("pointerdown",t=>{t.preventDefault(),this.reload()}),this.dom.mLaser?.addEventListener("pointerdown",t=>{t.preventDefault(),this.toggleLaser()}),this.dom.mGrenade?.addEventListener("pointerdown",t=>{t.preventDefault(),this.throwGrenade()}),this.dom.mFire?.addEventListener("pointerdown",t=>{t.preventDefault(),this.touchFire=!0,this.triggerHeld=!0,this.triggerConsumed=!1,this.audio.resume()}),this.dom.mFire?.addEventListener("pointerup",()=>{this.touchFire=!1,this.triggerHeld=!1}),this.dom.mFire?.addEventListener("pointercancel",()=>{this.touchFire=!1,this.triggerHeld=!1}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.bindTouchControls();const e=document.createElement("div");e.id="damageFlash",e.className="damage-flash",this.dom.hud.appendChild(e),this.damageFlash=e}bindInput(){const e=this.canvas;e.addEventListener("mousedown",t=>{if(!Ol()){if(this.audio.resume(),document.pointerLockElement!==e){e.requestPointerLock?.();return}t.button===0?(this.shooting=!0,this.triggerHeld=!0,this.triggerConsumed=!1):t.button===2&&(this.aiming=!0)}}),window.addEventListener("mouseup",t=>{t.button===0&&(this.shooting=!1,this.triggerHeld=!1),t.button===2&&(this.aiming=!1)}),document.addEventListener("mousemove",t=>{document.pointerLockElement===e&&(this.cameraYaw+=t.movementX*this.mouseSensitivity,this.cameraPitch=Ke(this.cameraPitch-t.movementY*this.mouseSensitivity,-1.25,1.25))}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==e&&(this.shooting=!1,this.triggerHeld=!1,this.aiming=!1)}),window.addEventListener("keydown",t=>{if(t.repeat){this.keys[t.code]=!0;return}switch(this.keys[t.code]=!0,this.audio.resume(),t.code){case"KeyR":this.reload();break;case"KeyF":this.toggleLaser();break;case"KeyG":this.throwGrenade();break;case"KeyE":this.interact();break;case"KeyH":this.toggleUi();break;case"KeyZ":this.callHorde();break;case"Tab":t.preventDefault(),this.dom.godPanel.classList.toggle("collapsed");break;case"Space":t.preventDefault(),this.jump();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":case"Digit6":this.selectWeaponByIndex(Number(t.code.slice(5))-1);break;case"KeyP":this.toggleFreeze();break}}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.shooting=!1,this.triggerHeld=!1}),this.canvas.addEventListener("wheel",t=>{const i=Object.keys(this.owned);if(i.length<2)return;const n=i.indexOf(this.currentWeapon);this.selectWeapon(i[(n+(t.deltaY>0?1:i.length-1))%i.length])},{passive:!0})}bindTouchControls(){if(!Ol())return;const e=this.dom.joystick,t=e.querySelector("i");let i=null;const n=h=>{const d=e.getBoundingClientRect(),u=d.left+d.width/2,m=d.top+d.height/2;let g=h.clientX-u,_=h.clientY-m;const f=d.width*.38,p=Math.hypot(g,_);p>f&&(g=g/p*f,_=_/p*f),t.style.transform=`translate(calc(-50% + ${g}px), calc(-50% + ${_}px))`,this.touchMove.x=g/f,this.touchMove.y=_/f,this.touchMove.active=!0};e.addEventListener("pointerdown",h=>{h.preventDefault(),i=h.pointerId,e.setPointerCapture(h.pointerId),n(h)}),e.addEventListener("pointermove",h=>{h.pointerId===i&&n(h)});const r=h=>{h.pointerId===i&&(i=null,this.touchMove={x:0,y:0,active:!1},t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r);let a=null,o=0,c=0;this.canvas.addEventListener("pointerdown",h=>{h.pointerType!=="mouse"&&(h.target.closest(".mobile-buttons, .joystick")||(a=h.pointerId,o=h.clientX,c=h.clientY,this.audio.resume()))}),this.canvas.addEventListener("pointermove",h=>{if(h.pointerId!==a)return;const d=h.clientX-o,u=h.clientY-c;o=h.clientX,c=h.clientY,this.cameraYaw+=d*.006,this.cameraPitch=Ke(this.cameraPitch-u*.006,-1.2,1.2)});const l=h=>{h.pointerId===a&&(a=null)};this.canvas.addEventListener("pointerup",l),this.canvas.addEventListener("pointercancel",l)}spawnPlayer(){const e=new w(0,this.world.heightAt(0,14),14);this.player=new Bl(this,"player",{position:e,yaw:Math.PI,name:"OPERATOR"}),this.player.health=120,this.player.maxHealth=120,this.player.root.rotation.y=Math.PI,this.player.yaw=Math.PI,this.player.setWeapon("rifle"),this.characters.push(this.player),this.cameraYaw=Math.PI,this.cameraPitch=-.04,this.playerPos=this.player.root.position,this.playerVel=new w,this.playerVy=0,this.onGround=!0,this.stamina=100,this.playerDead=!1,this.playerDeadTimer=0,this.player.health=120,this.player.armor=18,this.updateCamera(0,!0)}spawnStartingCast(){const e=[[5.4,8.5,1.2],[-6.8,8.1,-.8],[9.2,2.1,.4],[-4.2,3.6,2.1],[13.4,10.8,-1.4],[-12.8,8.6,.7],[6.8,-2.4,2.2],[-8.3,-1.5,-1.9]];for(let i=0;i<e.length;i++){const[n,r,a]=e[i];this.spawnCharacter("civilian",new w(n,this.world.heightAt(n,r),r),{yaw:a,silent:!0})}const t=[[4.8,6.6,2.8],[-4.6,5.8,.2],[13.2,3.4,2.1],[-9.4,10.4,1.1]];for(const[i,n,r]of t)this.spawnCharacter("soldier",new w(i,this.world.heightAt(i,n),n),{yaw:r,silent:!0});this.spawnCharacter("zombie",new w(28,this.world.heightAt(28,-4),-4),{silent:!0}),this.spawnCharacter("zombie",new w(-29,this.world.heightAt(-29,7),7),{silent:!0}),this.spawnCharacter("alien",new w(35,this.world.heightAt(35,25),25),{silent:!0})}spawnCharacter(e,t,i={}){if(this.characters.length>31){const r=this.characters.findIndex(a=>a!==this.player&&(!a.alive||a.removed));if(r>=0)this.characters[r].dispose(),this.characters.splice(r,1);else return null}const n=new Bl(this,e,{position:t,yaw:i.yaw??v(0,Math.PI*2),...i});return n.root.position.y=this.world.heightAt(t.x,t.z),n.baseY=n.root.position.y,this.characters.push(n),i.silent||(this.effects.spawnDust(t.clone().add(new w(0,.15,0)),Js,10,9142373),this.spawnBeacon(t,e),this.toast(`${n.name} // SPAWNED`,e),this.audio.tone(220,.08,.05,"square",440)),n}spawnBeacon(e,t){const i=t==="zombie"?12112490:t==="alien"?9206783:t==="soldier"?16756827:8312514,n=new Be(new Xn(.2,.45,30),new gt({color:i,transparent:!0,opacity:.9,blending:Mt,depthWrite:!1,side:Dt}));n.rotation.x=-Math.PI/2,n.position.copy(e).add(new w(0,.08,0)),this.scene.add(n),this.spawnBeacons.push({mesh:n,life:.8,maxLife:.8}),this.effects.spawnSparks(e.clone().add(new w(0,.5,0)),Js,16,i)}setMode(e,t=!1){if(this.mode=e,this.modeTimers={evacSpawn:0,warSpawn:0,evacDone:!1},document.querySelectorAll("#modeTabs button").forEach(i=>i.classList.toggle("active",i.dataset.mode===e)),this.waveActive=!1,this.wave=0,this.nextWaveTimer=0,this.effects.fires.length=0,e==="sandbox")this.dom.missionText.textContent="FREE SANDBOX // GOD TOOLS ONLINE",this.dom.objTitle.textContent="TOTAL FREEDOM",this.dom.objDesc.textContent="Experiment on living voxel bodies. Every layer is real.",this.dom.objMeta.textContent="NO HOSTILES DETECTED",this.dom.objCount.textContent="∞";else if(e==="waves")this.dom.missionText.textContent="ZOMBIE WAVES // SURVIVE THE HORDE",this.dom.objTitle.textContent="HOLD THE FIELD",this.dom.objDesc.textContent="Endless infected waves. Scavenge, reload, and keep the horde off the line.",this.dom.objMeta.textContent="HOSTILES INBOUND",this.dom.objCount.textContent="0",this.nextWaveTimer=2.4;else if(e==="evac"){this.dom.missionText.textContent="ZOMBIE EVAC // PROTECT THE CIVILIANS",this.dom.objTitle.textContent="ESCORT SURVIVORS",this.dom.objDesc.textContent="Civilians are moving to the extraction ring. Keep the infected off them.",this.dom.objMeta.textContent="EXTRACTION ACTIVE",this.dom.objCount.textContent="0/0";for(let i=0;i<5;i++){const n=this.world.randomFieldPoint(12,35),r=this.spawnCharacter("civilian",n,{silent:!0});r&&(r.state="evac")}this.nextWaveTimer=3}else e==="war"&&(this.dom.missionText.textContent="WAR SIMULATOR // TWO FACTIONS",this.dom.objTitle.textContent="BATTLEFIELD CONTROL",this.dom.objDesc.textContent="Soldiers and infected clash across the field. Pick a side or pick them apart.",this.dom.objMeta.textContent="ACTIVE COMBAT",this.dom.objCount.textContent="0",this.modeTimers.warSpawn=2);t||(this.audio.ui(),this.toast(`MODE // ${e.toUpperCase()}`,"mode"),this.showBanner("MODE INITIALIZED",e==="waves"?"ZOMBIE WAVES":e==="evac"?"EVACUATION":e==="war"?"WAR SIM":"SANDBOX",e==="waves"?"INFECTED SIGNAL DETECTED":"SIMULATION RECONFIGURED")),this.updateHud()}callHorde(){if(this.mode==="waves"){this.nextWaveTimer=.1;return}this.spawnWave(5+Math.floor(v(0,4))),this.toast("HORDE SIGNAL BROADCAST","wave"),this.showBanner("HOSTILE SIGNAL",`WAVE ${String(++this.wave).padStart(2,"0")}`,"MANUAL HORDE DEPLOYMENT")}spawnWave(e=null){const t=e??Math.min(26,5+this.wave*3),i=this.player.root.position;for(let n=0;n<t;n++){let r,a,o=0;do{const l=v(0,Math.PI*2),h=v(38,62);r=i.x+Math.cos(l)*h,a=i.z+Math.sin(l)*h,o++}while(o<20&&(Math.abs(r)>72||Math.abs(a)>72));r=Ke(r,-70,70),a=Ke(a,-70,70);const c=We(.08)?"alien":"zombie";this.spawnCharacter(c,new w(r,this.world.heightAt(r,a),a),{silent:!0})}this.waveActive=!0,this.waveTimer=0,this.updateHud()}updateModes(e){if(this.mode==="waves")this.waveActive?(this.waveTimer+=e,this.characters.filter(i=>i.alive&&i.type==="zombie").length===0&&(this.waveActive=!1,this.nextWaveTimer=6,this.toast(`WAVE ${this.wave} CLEARED // REARM`,"wave"),this.audio.tone(440,.12,.06,"triangle",660))):(this.nextWaveTimer-=e,this.nextWaveTimer<=0&&(this.wave++,this.spawnWave(),this.showBanner("HOSTILE SIGNAL",`WAVE ${String(this.wave).padStart(2,"0")}`,`${5+this.wave*3} INFECTED INBOUND // HOLD THE LINE`),this.audio.zombie()));else if(this.mode==="evac"){if(this.nextWaveTimer-=e,this.nextWaveTimer<=0){this.nextWaveTimer=v(10,16);const r=this.world.randomFieldPoint(25,55);this.spawnCharacter("zombie",r,{silent:!0})}const t=this.characters.filter(r=>r.type==="civilian"&&r.alive),i=t.filter(r=>r.root.position.distanceTo(this.world.extraction.position)<3.4).length,n=t.length;this.dom.objCount.textContent=`${i}/${n}`,this.dom.objProgress.style.width=`${n?i/n*100:0}%`,i>=3&&!this.modeTimers.evacDone&&(this.modeTimers.evacDone=!0,this.showBanner("EXTRACTION COMPLETE","SURVIVORS SAFE","EVACUATION SUCCESSFUL // SECTOR HELD"),this.toast("EVACUATION SUCCESS","wave"),this.audio.tone(520,.2,.08,"triangle",780))}else if(this.mode==="war"){if(this.modeTimers.warSpawn-=e,this.modeTimers.warSpawn<=0){this.modeTimers.warSpawn=v(7,12);const n=this.world.randomFieldPoint(20,55),r=We(.5)?"zombie":"soldier";this.spawnCharacter(r,n,{silent:!0})}const t=this.characters.filter(n=>n.type==="zombie"&&n.alive).length,i=this.characters.filter(n=>n.type==="soldier"&&n.alive).length;this.dom.objCount.textContent=`${i} / ${t}`,this.dom.objMeta.textContent=`BLUE ${i} // INFECTED ${t}`}}start(){this.loopRunning||(this.loopRunning=!0,this.started=!0,this.lastFrame=performance.now(),requestAnimationFrame(this.animate))}animate(e){if(!this.loopRunning)return;requestAnimationFrame(this.animate);const t=Math.min(.05,(e-this.lastFrame)/1e3||.016);this.lastFrame=e,this.fpsAccum+=t,this.fpsFrames++,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.frozen||(this.time+=t,this.updateSimulation(t)),this.updateCamera(t,!1),this.updateLaser(),this.updateHud(t),this.renderer.render(this.scene,this.camera),this.firstRenderDone||(this.firstRenderDone=!0,window.__memeticReady=!0,window.__memeticFirstFrame=!0)}updateSimulation(e){this.fireTimer=Math.max(0,this.fireTimer-e),this.hitMarkerTimer=Math.max(0,this.hitMarkerTimer-e),this.hitFlash=Math.max(0,this.hitFlash-e*2.4),this.shake=Math.max(0,this.shake-e*2.3),this.weaponKick=Ee(this.weaponKick,0,14,e),this.hitMarkerTimer<=0&&(this.dom.hitmarker.className="ch-hit"),this.damageFlash&&(this.damageFlash.style.opacity=String(this.hitFlash*.72)),this.playerDead||this.updatePlayer(e);for(const t of[...this.characters])t.removed||(t===this.player?t.update(e,this.time):t.update(e,this.time));this.separateCharacters(e),this.updateWeapon(e),this.updateProjectiles(e),this.updateGrabbed(e),this.updateFires(e),this.effects.update(e,this.time),this.world.update(e,this.time),this.updateModes(e),this.updatePickups(),this.updateBeacons(e),this.playerDead&&(this.playerDeadTimer+=e,this.dom.deathVoxels.textContent=this.player?.removedVoxels??0,this.dom.deathKills.textContent=this.kills,this.dom.deathTime.textContent=jr(this.time),this.playerDeadTimer>1.2&&this.dom.deathOverlay.classList.add("on")),this.player&&!this.player.alive&&(this.player.isAiming=!1)}updatePlayer(e){const t=this.player;if(!t||t.removed||!t.alive)return;const i=T0.set(Math.sin(this.cameraYaw),0,Math.cos(this.cameraYaw)),n=A0.set(Math.cos(this.cameraYaw),0,-Math.sin(this.cameraYaw));let r=0,a=0;this.keys.KeyW&&(a+=1),this.keys.KeyS&&(a-=1),this.keys.KeyD&&(r+=1),this.keys.KeyA&&(r-=1),this.touchMove.active&&(r+=this.touchMove.x,a-=this.touchMove.y);const o=Math.hypot(r,a);o>1&&(r/=o,a/=o);const c=!!this.keys.KeyC,l=!!this.keys.ShiftLeft&&!c&&o>.1&&this.stamina>2&&!this.aiming;let h=c?1.7:l?5.6:this.aiming?2.35:3.25;t.inWater&&(h*=.56),this.reloadTimer>0&&(h*=.82);const d=new w;d.addScaledVector(i,a),d.addScaledVector(n,r),d.lengthSq()>1&&d.normalize();const u=d.x*h,m=d.z*h;this.playerVel.x=Ee(this.playerVel.x,u,12,e),this.playerVel.z=Ee(this.playerVel.z,m,12,e),t.root.position.x+=this.playerVel.x*e,t.root.position.z+=this.playerVel.z*e,this.world.resolveCollision(t.root.position,.32,1.65);const g=this.world.size/2-4;t.root.position.x=Ke(t.root.position.x,-g,g),t.root.position.z=Ke(t.root.position.z,-g,g);const _=this.world.heightAt(t.root.position.x,t.root.position.z);t.inWater=this.world.inWater(t.root.position.x,t.root.position.z),this.keys.Space&&(this.keys.Space=!1),this.onGround?t.root.position.y=Ee(t.root.position.y,_,20,e):(this.playerVy-=16*e,t.root.position.y+=this.playerVy*e,t.root.position.y<=_&&(t.root.position.y=_,this.playerVy=0,this.onGround=!0,this.audio.thud())),t.inWater&&(t.root.position.y=Math.max(_,this.world.waterY-.55));const f=Math.hypot(this.playerVel.x,this.playerVel.z);t.moveSpeed=Ee(t.moveSpeed,f,12,e),t.crouch=Ee(t.crouch,c?1:0,10,e),t.isAiming=!0,t.aimPitch=this.cameraPitch,t.yaw=L0(t.yaw,this.cameraYaw,18,e),t.root.rotation.y=t.yaw,l?this.stamina=Math.max(0,this.stamina-e*17):this.stamina=Math.min(100,this.stamina+e*12),f>.2&&this.audio.footstep(!1),this.aiming&&f<2.4&&(t.moveSpeed*=.7),this.handleWeaponInput(e),this.updateInteractPrompt()}jump(){this.playerDead||!this.player?.alive||this.onGround&&(this.playerVy=5.4,this.onGround=!1,this.audio.noise(.08,.06,"lowpass",500,.6))}separateCharacters(e){const t=this.characters;for(let i=0;i<t.length;i++){const n=t[i];if(!(n.removed||n.ragdoll||!n.alive))for(let r=i+1;r<t.length;r++){const a=t[r];if(a.removed||a.ragdoll||!a.alive)continue;const o=a.root.position.x-n.root.position.x,c=a.root.position.z-n.root.position.z,l=Math.hypot(o,c),h=.56;if(l<h&&l>.001){const d=(h-l)*.5;n.root.position.x-=o/l*d,n.root.position.z-=c/l*d,a.root.position.x+=o/l*d,a.root.position.z+=c/l*d}}}}updateCamera(e,t=!1){if(!this.player)return;const i=this.player,n=this.cameraTarget.set(i.root.position.x,i.root.position.y+(this.aiming?1.42:1.38),i.root.position.z);if(this.playerDead){const R=this.time*.25,E=5.2,A=new w(n.x+Math.sin(R)*E,n.y+1.5+Math.sin(R*.7)*.4,n.z+Math.cos(R)*E);this.camera.position.lerp(A,t?1:1-Math.exp(-2.5*e)),this.camera.lookAt(n.x,n.y+.2,n.z);return}const r=Math.cos(this.cameraPitch),a=new w(Math.sin(this.cameraYaw)*r,Math.sin(this.cameraPitch),Math.cos(this.cameraYaw)*r),o=new w(Math.cos(this.cameraYaw),0,-Math.sin(this.cameraYaw)),c=this.camera.aspect<.78,l=this.aiming?c?3.6:3.5:i.crouch>.4?c?4:3.9:c?4.4:4.45,h=this.aiming?c?-.26:-.62:c?-.4:-.82,d=n.clone().addScaledVector(a,-l).addScaledVector(o,h).add(new w(0,c?.22:.3,0)),u=d.clone().sub(n),m=u.length();u.normalize();const g=this.world.raycast(n,u,m+.25,!0);if(g&&g.distance<m){const R=Math.max(.55,g.distance-.3);d.copy(n).addScaledVector(u,R).addScaledVector(o,h*.35),d.y=Math.max(d.y,this.world.heightAt(d.x,d.z)+.35)}t?this.camera.position.copy(d):this.camera.position.lerp(d,1-Math.exp(-14*e));const _=this.camera.position.clone().sub(n),f=_.length();if(f>.001){_.divideScalar(f);const R=this.world.raycast(n,_,f+.2,!0);R&&R.distance<f&&this.camera.position.copy(n).addScaledVector(_,Math.max(.6,R.distance-.25))}if(this.shake>0){const R=this.shake*.12;this.camera.position.x+=v(-R,R),this.camera.position.y+=v(-R,R),this.camera.position.z+=v(-R,R)}const p=n.clone().addScaledVector(a,16);this.camera.lookAt(p);const b=this.aiming?c?62:58:c?68:64;this.camera.fov=Ee(this.camera.fov,b,8,e),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}getCameraRay(){const e=this.camera.position.clone(),t=new w;return this.camera.getWorldDirection(t),{origin:e,dir:t}}currentDef(){return hn[this.currentWeapon]||hn.rifle}currentAmmo(){return this.owned[this.currentWeapon]||{mag:0,reserve:0}}handleWeaponInput(e){this.reloadTimer>0&&(this.reloadTimer-=e,this.reloadTimer<=0&&this.finishReload()),this.player.alive&&this.triggerHeld&&(this.currentDef().auto||!this.triggerConsumed)&&this.fireTimer<=0&&(this.triggerConsumed=!0,this.fireWeapon())}fireWeapon(){if(this.playerDead||!this.player.alive||this.frozen||this.reloadTimer>0)return;const e=this.currentDef(),t=this.currentAmmo();if(t.mag<=0){this.audio.empty(),this.fireTimer=.25,this.reload();return}t.mag--,this.fireTimer=60/e.rpm,this.weaponKick=1,this.player.recoil=1,this.audio.gunshot(e.key),this.cameraPitch=Ke(this.cameraPitch+e.recoil*(this.aiming?.65:1),-1.2,1.25),this.shake=Math.min(1,this.shake+e.recoil*2.2);const i=this.player.getMuzzleWorld(new w);if(!i)return;const{origin:n,dir:r}=this.getCameraRay(),c=this.castAim(n,r,e.range,this.player).endPoint.clone().sub(i).normalize();this.effects.muzzleFlash(i,c,e.key==="shotgun"?1.35:e.key==="sniper"?1.5:1);const l=e.spread*(this.aiming?.5:1)*(this.player.moveSpeed>1?1.6:1);if(e.projectile==="rocket"){this.spawnRocket(i,c),this.updateAmmoHud();return}const h=e.pellets||1;for(let u=0;u<h;u++){const m=c.clone(),g=new w(Math.cos(this.cameraYaw),0,-Math.sin(this.cameraYaw)),_=new w().crossVectors(g,m).normalize(),f=l*(h>1,1);m.addScaledVector(g,v(-f,f)*(h>1?1.8:1)),m.addScaledVector(_,v(-f,f)*(h>1?1.8:1)),m.normalize(),this.hitscan(i,m,e,this.player)}const d=i.clone().add(new w(v(-.1,.1),.05,v(-.1,.1)));this.effects.spawnGib(d,new w(v(-1.5,1.5),v(1.2,2.6),v(-1.5,1.5)),12622686,.022,"bone",18),this.updateAmmoHud(),t.mag<=0&&setTimeout(()=>this.reload(),220)}reload(){if(this.playerDead||this.reloadTimer>0)return;const e=this.currentDef(),t=this.currentAmmo();t.mag>=e.mag||t.reserve<=0||(this.reloadTotal=this.reloadTimer=e.reload,this.audio.reload(),this.toast(`RELOADING // ${e.name}`,"reload"),this.dom.reloadBar.style.width="0%")}finishReload(){const e=this.currentDef(),t=this.currentAmmo(),i=e.mag-t.mag,n=Math.min(i,t.reserve);t.mag+=n,t.reserve-=n,this.reloadTimer=0,this.updateAmmoHud(),this.audio.tone(620,.035,.05,"square",520)}selectWeapon(e){this.owned[e]&&(this.reloadTimer>0||(this.currentWeapon=e,this.player.setWeapon(e),this.audio.ui(),this.updateAmmoHud(),this.toast(`EQUIPPED // ${hn[e].name}`,"weapon")))}selectWeaponByIndex(e){const t=Object.keys(this.owned);t[e]&&this.selectWeapon(t[e])}addWeapon(e){const t=hn[e];t&&(this.owned[e]?(this.owned[e].reserve+=t.mag*2,this.toast(`${t.name} // AMMO +${t.mag*2}`,"loot")):(this.owned[e]={mag:t.mag,reserve:t.mag*2},this.toast(`${t.name} ACQUIRED`,"loot"),this.selectWeapon(e)),this.updateAmmoHud())}addAmmo(e,t){if(e==="grenade")this.grenades=Math.min(9,this.grenades+t),this.toast(`FRAG GRENADES +${t}`,"loot");else if(e==="medkit")this.player.health=Math.min(this.player.maxHealth,this.player.health+45),this.toast("VITALS RESTORED +45","loot");else if(this.owned[e])this.owned[e].reserve+=t,this.toast(`${hn[e].ammo} +${t}`,"loot");else{const i=hn[e];i&&(this.owned[e]={mag:Math.min(i.mag,t),reserve:Math.max(0,t-i.mag)},this.toast(`${i.name} ACQUIRED`,"loot"),this.selectWeapon(e))}this.audio.pickup(),this.updateAmmoHud()}castAim(e,t,i=180,n=null){this.scene.updateMatrixWorld(!0);const r=this.raycaster;r.set(e,t),r.far=i;const a=this.world.raycast(e,t,i,!0),o=[];for(const h of this.characters){if(h===n||h.removed||!h.alive&&!h.ragdoll)continue;const d=h.raycastParts(r);if(!d.length)continue;const u=d[0];a&&u.distance>=a.distance||o.push({character:h,part:u.part,point:u.point.clone(),distance:u.distance,normal:u.face?.normal||t.clone().negate()})}o.sort((h,d)=>h.distance-d.distance);let c=i,l=e.clone().addScaledVector(t,i);return a&&a.distance<c&&(c=a.distance,l=a.point.clone()),o.length&&o[0].distance<c&&(c=o[0].distance,l=o[0].point.clone()),{hits:o,worldHit:a,endPoint:l,endDistance:c}}hitscan(e,t,i,n){const r=i.range||120,a=this.castAim(e,t,r,n);let o=i.pen??0,c=e.clone().addScaledVector(t,r);a.worldHit&&(c=a.worldHit.point.clone());for(const h of a.hits){if(o<=0||a.worldHit&&h.distance>a.worldHit.distance)break;c=h.point.clone();const d=i.damage*v(.9,1.12)*(o<(i.pen??0)?.78:1);if(h.character.damageAt(h.part,h.point,t,d,{attacker:n,cause:i.name||i.key}),o--,n===this.player){const u=h.part.name==="head";this.showHitMarker(h.character.alive?"hit":"kill",u),this.addHitFeed(u?"HEADSHOT":`${Math.round(d)} DMG`,u?"#ffd27a":"#ff6652")}}if(a.worldHit){const h=a.worldHit;this.effects.spawnDust(h.point,h.normal,5,h.kind==="metal"?9079682:h.kind==="wood"?7625532:9338467),this.effects.spawnSparks(h.point,h.normal,h.kind==="metal"?8:3,16763002),this.audio.impact()}const l=n===this.player?16769717:16761998;return this.effects.tracer(e,c,l,n===this.player?.045:.06),{endPoint:c,hits:a.hits,worldHit:a.worldHit}}npcShoot(e,t){if(!e.alive||e.removed||!t.alive)return;const i=e.getMuzzleWorld(new w);if(!i)return;const r=t.root.position.clone().add(new w(0,t.parts.head?.detached?.8:1.25,0)).sub(i).normalize();r.x+=v(-.018,.018),r.y+=v(-.014,.018),r.z+=v(-.018,.018),r.normalize(),this.effects.muzzleFlash(i,r,.8),this.audio.gunshot("rifle"),this.hitscan(i,r,R0,e),e.recoil=1,e.flinch=Math.max(e.flinch,.08)}npcMelee(e,t){if(!e.alive||!t.alive||t.removed||e.root.position.distanceTo(t.root.position)>2.4)return;const n=t.pickPartForHit(We(.2)?"head":We(.5)?"torso":null),r=n.group.getWorldPosition(new w),a=t.root.position.clone().sub(e.root.position).setY(.12).normalize(),o=e.type==="alien"?v(17,27):v(10,18);t.damageAt(n,r,a,o,{attacker:e,cause:e.type==="alien"?"alien strike":"infected bite"}),t.root.position.addScaledVector(a,.18),this.effects.spawnBlood(r,a,12,2.2,.9,.045),this.audio.flesh(),t===this.player&&(this.shake=Math.min(1,this.shake+.45))}spawnRocket(e,t){const i=new zt,n=new Be(new Ji(.07,.085,.7,8),new st({color:3949626,roughness:.5,metalness:.3}));n.rotation.x=Math.PI/2,i.add(n);const r=new Be(new gr(.09,.2,8),new st({color:9399099,roughness:.5,metalness:.4}));r.rotation.x=Math.PI/2,r.position.z=.42,i.add(r);const a=new Zi(new Fi({map:Yn("#ffb45e"),color:16777215,transparent:!0,opacity:.8,blending:Mt,depthWrite:!1}));a.scale.set(.7,.7,1),a.position.z=-.4,i.add(a),i.position.copy(e),this.scene.add(i),this.projectiles.push({type:"rocket",mesh:i,pos:e.clone(),vel:t.clone().multiplyScalar(42),life:6,trail:0,radius:4.6,power:1.5}),this.audio.gunshot("rocket")}throwGrenade(){if(this.playerDead||!this.player.alive||this.grenades<=0||this.frozen)return;this.grenades--;const{origin:e,dir:t}=this.getCameraRay(),i=this.player.root.position.clone().add(new w(0,1.4,0)).addScaledVector(t,.7),n=new Be(new ji(.11,8,6),new st({color:4148022,roughness:.6,metalness:.2}));n.position.copy(i),this.scene.add(n),this.projectiles.push({type:"grenade",mesh:n,pos:i.clone(),vel:t.clone().multiplyScalar(13).add(new w(0,4.5,0)),life:2.7,trail:0,radius:4,power:1.1}),this.audio.whoosh(),this.toast(`FRAG OUT // ${this.grenades} LEFT`,"weapon"),this.updateAmmoHud()}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];i.life-=e,i.type==="grenade"?i.vel.y-=15*e:i.vel.y-=2.2*e;const n=i.vel.clone().multiplyScalar(e),r=i.pos.clone().add(n),a=this.world.raycast(i.pos,n.clone().normalize(),n.length()+.2,!0);let o=!1;if(a&&a.distance<=n.length()+.12?i.type==="grenade"?(r.copy(a.point).addScaledVector(a.normal,.16),i.vel.reflect(a.normal).multiplyScalar(.42),i.vel.y=Math.abs(i.vel.y)*.45+.3,i.pos.copy(r),i.mesh.position.copy(r),this.audio.tone(180,.03,.03,"square",90)):(o=!0,i.pos.copy(a.point)):(i.pos.copy(r),i.mesh.position.copy(r)),i.type==="rocket"){i.mesh.quaternion.setFromUnitVectors(new w(0,0,1),i.vel.clone().normalize()),i.trail-=e,i.trail<=0&&(i.trail=.02,this.effects.spawnSmoke(i.pos.clone().addScaledVector(i.vel.clone().normalize(),-.3),{size:v(.2,.45),life:v(.3,.9),opacity:.3,color:9274485,vel:new w(v(-.2,.2),v(.1,.4),v(-.2,.2))}),this.effects.spawnFire(i.pos.clone().addScaledVector(i.vel.clone().normalize(),-.3),{size:.2,life:.15,opacity:.7}));for(const c of this.characters)if(!(c.removed||c===this.player)&&c.root.position.clone().add(new w(0,1,0)).distanceTo(i.pos)<1.1){o=!0;break}}if(i.type==="grenade")for(const c of this.characters)c.removed||c.root.position.clone().add(new w(0,.8,0)).distanceTo(i.pos)<.6&&(i.vel.x+=v(-2,2),i.vel.z+=v(-2,2));i.life<=0&&(o=!0),o&&(this.explode(i.pos.clone(),i.radius,i.power,this.player),this.scene.remove(i.mesh),i.mesh.traverse(c=>{c.geometry?.dispose(),c.material?.dispose()}),this.projectiles.splice(t,1))}}updateFires(e){for(const t of this.effects.fires){for(const i of this.characters)!i.alive||i.removed||i.root.position.distanceTo(t.pos)<t.radius&&(i.health-=e*13,i.health<=0&&i.die(new w(v(-1,1),.3,v(-1,1)).normalize(),1,"burned"));this.player&&this.player.alive&&this.player.root.position.distanceTo(t.pos)<t.radius&&(this.hitFlash=Math.max(this.hitFlash,.4))}}updateBeacons(e){for(let t=this.spawnBeacons.length-1;t>=0;t--){const i=this.spawnBeacons[t];i.life-=e;const n=1-i.life/i.maxLife;i.mesh.scale.setScalar(.5+n*5),i.mesh.material.opacity=(1-n)*.8,i.life<=0&&(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.spawnBeacons.splice(t,1))}}createLaser(){const e=new Ji(.007,.007,1,6,1,!0);e.translate(0,.5,0);const t=new gt({color:16722722,transparent:!0,opacity:.92,blending:Mt,depthWrite:!1});this.laserBeam=new Be(e,t),this.laserBeam.frustumCulled=!1,this.scene.add(this.laserBeam);const i=new Ji(.025,.025,1,6,1,!0);i.translate(0,.5,0);const n=new gt({color:16727080,transparent:!0,opacity:.13,blending:Mt,depthWrite:!1});this.laserGlow=new Be(i,n),this.laserGlow.frustumCulled=!1,this.scene.add(this.laserGlow),this.laserDot=new Zi(new Fi({map:Yn("#ff3b2a"),color:16777215,transparent:!0,opacity:.95,blending:Mt,depthWrite:!1})),this.laserDot.scale.set(.18,.18,1),this.scene.add(this.laserDot),this.laserImpact=new Be(new Xn(.045,.075,16),new gt({color:16731964,transparent:!0,opacity:.8,blending:Mt,depthWrite:!1,side:Dt})),this.scene.add(this.laserImpact),this.laserVisible=!1}updateLaser(){if(!(this.laserOn&&this.player?.alive&&!this.playerDead&&!this.frozen)){this.laserBeam.visible=!1,this.laserGlow.visible=!1,this.laserDot.visible=!1,this.laserImpact.visible=!1;return}const t=this.player.getMuzzleWorld(new w);if(!t)return;const{origin:i,dir:n}=this.getCameraRay(),r=this.castAim(i,n,180,this.player);let a=r.endPoint,o=r.worldHit?.normal||n.clone().negate();r.hits.length&&(!r.worldHit||r.hits[0].distance<r.worldHit.distance)&&(a=r.hits[0].point,o=r.hits[0].normal);const c=a.clone().sub(t),l=c.length();if(l<.15)return;const h=c.normalize();this.laserBeam.visible=!0,this.laserGlow.visible=!0,this.laserDot.visible=!0,this.laserImpact.visible=!0,this.laserBeam.position.copy(t),this.laserBeam.scale.set(1,l,1),this.laserBeam.quaternion.setFromUnitVectors(Js,h),this.laserGlow.position.copy(t),this.laserGlow.scale.set(1,l,1),this.laserGlow.quaternion.copy(this.laserBeam.quaternion),this.laserDot.position.copy(a).addScaledVector(o,.015);const d=.15+Math.sin(this.time*8)*.025;this.laserDot.scale.set(d,d,1),this.laserImpact.position.copy(a).addScaledVector(o,.01),this.laserImpact.quaternion.setFromUnitVectors(new w(0,0,1),o),this.laserImpact.scale.setScalar(1+Math.sin(this.time*5)*.12)}toggleLaser(){this.laserOn=!this.laserOn,this.audio.laser(this.laserOn),this.toast(`LASER SIGHT // ${this.laserOn?"ON":"OFF"}`,"laser"),this.updateHud()}updatePickups(){let e=null,t=2.6;for(const i of this.world.pickups){if(i.userData.collected||!i.parent)continue;const n=i.position.distanceTo(this.player.root.position);n<t&&(t=n,e=i)}if(this.pickupsNear=e,e){const i=e.userData;this.dom.interactPrompt.classList.add("on"),this.dom.interactPrompt.querySelector("span").textContent=`PICK UP ${i.label||i.type.toUpperCase()}`}else this.dom.interactPrompt.classList.remove("on")}updateInteractPrompt(){}interact(){const e=this.pickupsNear;if(!e)return;const t=e.userData;t.collected=!0,e.parent?.remove(e),this.scene.remove(e);const i=t.type;if(i==="grenade")this.addAmmo("grenade",2);else if(i==="medkit")this.addAmmo("medkit",1);else if(i.startsWith("ammo_")){const n=i.slice(5),r=n==="sniper"?10:n==="shotgun"?18:45;this.addAmmo(n,r)}else this.addWeapon(i);this.audio.pickup(),this.pickupsNear=null,this.dom.interactPrompt.classList.remove("on")}updateGrabbed(e){if(!this.grabbed)return;const{origin:t,dir:i}=this.getCameraRay(),n=t.clone().addScaledVector(i,4.5);if(this.grabbedType==="char"){const r=this.grabbed;r.ragdoll=!0,r.ragdollState||r.knockDown(i,.2,"god"),r.ragdollState.forced=!0,r.ragdollState.vel.set(0,0,0),r.root.position.lerp(n,1-Math.exp(-9*e)),r.root.quaternion.slerp(new Xt().setFromEuler(new Yt(v(-.2,.2),this.time,v(-.2,.2))),1-Math.exp(-4*e)),We(e*3)&&this.effects.spawnBlood(n,new w(0,-.2,0),2,.6,.2,.03)}else if(this.grabbedType==="debris"){const r=this.grabbed;r.object.position.lerp(n,1-Math.exp(-9*e)),r.object.rotation.y+=e*2}}onPlayerHit(e,t,i){this.shake=Math.min(1.2,this.shake+e*.018+.12),this.hitFlash=Math.min(1,this.hitFlash+.35+e/100),this.audio.flesh(),this.player.health<=0&&(this.hitFlash=1),this.updatePlayerHud()}onPlayerDeath(){this.playerDead||(this.playerDead=!0,this.playerDeadTimer=0,this.shooting=!1,this.triggerHeld=!1,document.exitPointerLock?.(),this.dom.deathVoxels.textContent=this.player.removedVoxels,this.dom.deathKills.textContent=this.kills,this.dom.deathTime.textContent=jr(this.time),setTimeout(()=>{this.playerDead&&this.dom.deathOverlay.classList.add("on")},1250),this.addKillFeed("<b>OPERATOR</b> <em>✕</em> FIELD","#ff5b48"),this.toast("<b>VITAL SIGNS LOST</b> // BODY DISASSEMBLED",6e3),this.audio.tone(110,.7,.08,"sawtooth",40))}onCharacterKilled(e,t,i){if(e===this.player){this.onPlayerDeath();return}t===this.player&&(this.kills++,this.dom.statKills.textContent=String(this.kills));const n=t===this.player?"<b>OPERATOR</b>":t?`<b>${t.name}</b>`:"<b>FIELD</b>",r=e.type==="alien"?"#b9a7ff":e.type==="zombie"?"#c4d878":"#ffcf8f";this.addKillFeed(`${n} <em>✕</em> <span style="color:${r}">${e.name}</span>`,r),this.effects.bloodSplat(e.root.position.clone().add(new w(0,.1,0)),4);const a=e.root.position;if(e.type==="soldier"&&We(.72)){const o=dt(["rifle","shotgun","smg","pistol"]);this.world.addPickup(o,a.x+v(-.8,.8),0,a.z+v(-.8,.8),"WEAPON")}else e.type==="zombie"&&We(.24)?this.world.addPickup(We(.5)?"ammo_rifle":"medkit",a.x+v(-.6,.6),0,a.z+v(-.6,.6),"SUPPLY"):e.type==="civilian"&&We(.18)&&this.world.addPickup("ammo_pistol",a.x+v(-.5,.5),0,a.z+v(-.5,.5),"AMMO");e.type==="alien"&&(this.showBanner("XENO TERMINATED","BIOFORM DOWN","EXOTIC ANATOMY RECOVERED"),this.audio.lightning()),t===this.player&&this.toast(`${e.name} // ${String(i).toUpperCase()}`,"kill"),this.updateHud()}explode(e,t=5,i=1,n=null){this.effects.explosion(e,t,i),this.audio.explosion(this.player?this.player.root.position.distanceTo(e):0);const r=this.player?this.player.root.position.distanceTo(e):20;this.shake=Math.min(1.5,this.shake+Ke(1-r/(t*4),0,1)*1.1),this.hitFlash=Math.max(this.hitFlash,Ke(1-r/(t*4),0,1)*.55),this.world.destroyAt(e.x,e.z,Math.max(1.1,t*.62),.5*i);for(const a of[...this.characters]){if(a.removed)continue;a!==this.player&&(a.lastHitBy=n||this.player),a.applyExplosion(e,t,i);const o=a.ragdollState;if(o){const c=a.root.position.distanceTo(e),l=Ke(1-c/(t*2.4),0,1);if(l>.05){const h=a.root.position.clone().sub(e).normalize();o.vel.addScaledVector(h,l*14),o.vel.y+=l*6,o.angVel.add(new w(v(-7,7),v(-5,5),v(-7,7)).multiplyScalar(l)),o.grounded=!1,a.impulseRagdollJoints(l*1.6)}}}for(const a of this.debris){if(!a.object)continue;const o=a.object.position.distanceTo(e);if(o<t*1.6){const c=a.object.position.clone().sub(e).normalize();a.vel.addScaledVector(c,(1-o/(t*1.6))*18),a.vel.y+=v(2,7),a.angVel.set(v(-12,12),v(-12,12),v(-12,12))}}this.effects.addStain(e.x,e.z,t*.6,2168849);for(let a=0;a<8;a++){const o=v(0,Math.PI*2),c=t*v(.4,1.2),l=new w(e.x+Math.cos(o)*c,this.world.heightAt(e.x+Math.cos(o)*c,e.z+Math.sin(o)*c)+.15,e.z+Math.sin(o)*c);this.effects.spawnGib(l,new w(v(-4,4),v(3,8),v(-4,4)),dt([4865841,6642244,2959906]),v(.07,.22),"cloth",14)}this.updateHud()}getAimPoint(e=90){const{origin:t,dir:i}=this.getCameraRay(),r=this.castAim(t,i,e,this.player).endPoint.clone(),a=this.world.heightAt(r.x,r.z);return r.y<a+.1&&(r.y=a+.1),r}spawnFromGod(e){const t=this.getAimPoint(80);t.y=this.world.heightAt(t.x,t.z),Math.hypot(t.x-this.player.root.position.x,t.z-this.player.root.position.z)<1.5&&(t.x+=v(-2,2),t.z+=v(-2,2),t.y=this.world.heightAt(t.x,t.z)),this.spawnCharacter(e,t),this.audio.ui(),this.updateHud()}findAimedTarget(){const{origin:e,dir:t}=this.getCameraRay(),i=this.castAim(e,t,100,this.player);if(i.hits.length&&(!i.worldHit||i.hits[0].distance<i.worldHit.distance))return{type:"char",character:i.hits[0].character,part:i.hits[0].part,point:i.hits[0].point};const n=this.debris.filter(r=>r.object?.parent).map(r=>r.object);if(n.length){this.raycaster.set(e,t),this.raycaster.far=100;const r=this.raycaster.intersectObjects(n,!0);if(r.length&&(!i.worldHit||r[0].distance<i.worldHit.distance)){let a=r[0].object;for(;a&&!this.debris.some(c=>c.object===a);)a=a.parent;const o=this.debris.find(c=>c.object===a);if(o)return{type:"debris",debris:o,point:r[0].point}}}return{type:"world",point:i.endPoint}}runGodTool(e){const t=this.findAimedTarget(),i=t.point?.clone()||this.getAimPoint();switch(this.selectedGodTool=e,e){case"explode":this.explode(i,5.2,1.25,this.player),this.toast("<b>DETONATION</b> // MASS DISASSEMBLY",2600);break;case"lightning":{const n=i.clone().add(new w(v(-4,4),26,v(-4,4)));this.effects.lightning(n,i),this.audio.lightning(),this.shake=Math.min(1.4,this.shake+.65),this.hitFlash=Math.max(this.hitFlash,.35),this.explode(i,3.4,.85,this.player),this.toast("<b>IONIC STRIKE</b> // ATMOSPHERE WEAPONIZED",2600);break}case"fire":this.effects.addFireField(i,8,2.6),this.toast("<b>THERMAL FIELD</b> // BURNING FOR 8 SECONDS",2600);break;case"freeze":this.toggleFreeze();break;case"grab":this.grabTarget(t);break;case"throw":this.throwGrabbed();break;case"stretch":{const n=t.character;if(n&&n.alive){const r=t.part||n.pickPartForHit();this.stretchPart(n,r)}else this.toast("NO BODY TARGETED",1800);break}case"heal":{const n=t.character;if(n){n.health=n.maxHealth,n.armor=Math.max(n.armor,12);for(const r of n.partList)r.health=r.maxHealth;n.bleeders.length=0,n.balance=1,n.alive?(n.ragdoll&&n.startRecovery(),this.effects.spawnDust(n.root.position.clone().add(new w(0,1,0)),Js,8,9425600),this.toast(`${n.name} // VITALS RESTORED`,2200)):this.toast("CANNOT RESTORE A DEAD BODY",2e3)}break}case"kill":{const n=t.character;if(n){const r=n.root.position.clone().sub(this.player.root.position).setY(.1).normalize();n.lastHitBy=this.player,n.die(r,5.2,"god execution"),this.effects.spawnBlood(n.root.position.clone().add(new w(0,1.5,0)),r,45,5,1.2,.06),this.toast(`${n.name} // EXECUTED`,2e3),this.kills++,this.dom.statKills.textContent=String(this.kills)}break}case"ragdoll":{const n=t.character;if(n){const r=n.root.position.clone().sub(this.player.root.position).setY(.1).normalize();n.alive?n.knockDown(r,4.5,"god force"):n.ragdollState&&n.ragdollState.vel.add(r.multiplyScalar(8)),this.toast(`${n.name} // BALANCE OVERRIDDEN`,2e3)}break}case"bloodrain":this.effects.bloodRain(i,12,150),this.audio.whoosh(),this.toast("<b>VOLUMETRIC BLOOD RAIN</b>",2600);break;case"wipe":this.wipeBodies();break;case"wave":this.callHorde();break}}grabTarget(e){if(this.grabbed){this.throwGrabbed();return}if(e.type==="char"&&e.character&&!e.character.removed){const t=e.character;t.alive&&!t.ragdoll&&t.knockDown(new w(0,0,1),.4,"god grab"),t.ragdoll=!0,t.ragdollState||t.knockDown(new w(0,0,1),.4,"god grab"),t.ragdollState.forced=!0,this.grabbed=t,this.grabbedType="char",this.dom.grabBtn?.classList.add("active"),this.audio.whoosh(),this.toast(`GRABBED // ${t.name}`,2200)}else e.type==="debris"&&e.debris?(this.grabbed=e.debris,this.grabbedType="debris",this.dom.grabBtn?.classList.add("active"),this.audio.whoosh(),this.toast("BODY PART GRABBED",2200)):this.toast("NO PHYSICS TARGET UNDER RETICLE",1800)}throwGrabbed(){if(!this.grabbed)return;const{dir:e}=this.getCameraRay();if(this.grabbedType==="char"){const t=this.grabbed;t.ragdollState.forced=!1,t.ragdollState.vel.copy(e).multiplyScalar(22).add(new w(0,5.5,0)),t.ragdollState.angVel.set(v(-9,9),v(-9,9),v(-9,9)),this.audio.whoosh(),this.toast(`${t.name} // LAUNCHED`,2e3)}else this.grabbedType==="debris"&&(this.grabbed.vel.copy(e).multiplyScalar(25).add(new w(0,6,0)),this.grabbed.angVel.set(v(-14,14),v(-14,14),v(-14,14)),this.audio.whoosh());this.grabbed=null,this.grabbedType=null,this.dom.grabBtn?.classList.remove("active")}stretchPart(e,t){!t||t.detached||(t.group.scale.y=1.8,t.group.scale.x=.82,this.effects.spawnBlood(t.group.getWorldPosition(new w),new w(0,.2,0),18,3,.6,.05),this.audio.noise(.3,.12,"bandpass",500,1.4),this.toast(`${e.name} // ${t.name.toUpperCase()} UNDER TENSION`,1800),setTimeout(()=>{if(e.removed||t.detached)return;const i=new w(v(-1,1),v(.2,1),v(-1,1)).normalize();t.group.scale.set(1,1,1),e.detachPart(t,i,7),this.effects.spawnBlood(t.group.getWorldPosition(new w),i,45,5,1.2,.065),this.toast(`TEAR // ${t.name.toUpperCase()} SEPARATED`,2200)},650))}wipeBodies(){let e=0;for(const t of[...this.characters])t!==this.player&&(!t.alive||t.ragdoll)&&(t.dispose(),this.characters.splice(this.characters.indexOf(t),1),e++);for(const t of this.debris)t.object&&this.scene.remove(t.object);this.debris.length=0,this.toast(`WIPED ${e} BODIES // BLOOD REMAINS`,2400)}toggleFreeze(){this.frozen=!this.frozen,this.dom.freezeBtn?.classList.toggle("active",this.frozen),this.toast(`TIME ${this.frozen?"FROZEN":"RESUMED"}`,2200),this.audio.tone(this.frozen?180:440,.2,.06,"triangle",this.frozen?90:660)}toggleUi(){this.uiHidden=!this.uiHidden,this.dom.hud.classList.toggle("hidden-ui",this.uiHidden),this.dom.uiHiddenTag.classList.toggle("on",this.uiHidden)}updateHud(e=.016){if(!this.player)return;this.hudTimer=(this.hudTimer||0)-e;const t=this.player,i=Math.max(0,Math.round(t.health)),n=Ke(i/t.maxHealth,0,1);this.dom.healthFill.style.width=`${n*100}%`,this.dom.healthText.textContent=String(i),this.dom.healthPct.textContent=String(Math.round(n*100));const r=Math.round(Ke(t.balance,0,1)*100);this.dom.balanceFill.style.width=`${r}%`,this.dom.balancePct.textContent=String(r),this.dom.staminaFill.style.width=`${this.stamina}%`,this.dom.staminaPct.textContent=String(Math.round(this.stamina)),this.dom.bioState.textContent=this.playerDead?"TERMINATED / CORPSE":n>.65?"STABLE / ARMED":n>.3?"WOUNDED / BLEEDING":"CRITICAL / UNSTABLE",this.dom.chipArmor.textContent=`PLATES ${Math.round(t.armor)}`,this.dom.chipLaser.textContent=`LASER ${this.laserOn?"ON":"OFF"}`,this.dom.chipLaser.classList.toggle("on",this.laserOn),this.dom.missionTimer.textContent=jr(this.time),this.dom.statFps.textContent=String(this.fps);const a=this.characters.filter(o=>o.alive&&o.type==="zombie").length;if(this.mode==="sandbox"?(this.dom.objMeta.textContent=a?`${a} INFECTED TRACKED`:"NO HOSTILES DETECTED",this.dom.objCount.textContent="∞",this.dom.objProgress.style.width=a?"18%":"0%"):this.mode==="waves"&&(this.dom.objMeta.textContent=`${a} HOSTILES ACTIVE`,this.dom.objCount.textContent=String(a),this.dom.objProgress.style.width=`${Ke(a/Math.max(1,5+this.wave*3),0,1)*100}%`),this.hudTimer<=0){this.hudTimer=.22;let o=0;for(const c of this.characters)if(!c.removed)for(const l of c.partList)l.detached||(o+=Math.max(0,l.voxels.length-(l.hiddenCount||0)));this.dom.statVoxels.textContent=o>9999?`${(o/1e3).toFixed(1)}K`:String(o),this.dom.statKills.textContent=String(this.kills),this.drawRadar(),this.updateCompass(),this.updateWeaponSlots()}this.updateAmmoHud()}updatePlayerHud(){this.player&&(this.dom.healthFill.style.width=`${Ke(this.player.health/this.player.maxHealth,0,1)*100}%`,this.dom.healthText.textContent=String(Math.max(0,Math.round(this.player.health))))}updateAmmoHud(){if(!this.player)return;const e=this.currentDef(),t=this.currentAmmo();if(this.dom.weaponName.textContent=e.name,this.dom.weaponClass.textContent=e.cls,this.dom.weaponFireMode.textContent=e.auto?"AUTO":"SEMI",this.dom.ammoMag.textContent=String(t.mag),this.dom.ammoReserve.textContent=String(t.reserve),this.dom.laserFlag.textContent=this.laserOn?"● LASER SIGHT":"○ LASER OFF",this.dom.laserFlag.classList.toggle("on",this.laserOn),this.dom.penFlag.textContent=`PEN ${e.pen}`,this.dom.grenadeFlag.textContent=`FRAG ×${this.grenades}`,this.reloadTimer>0&&this.reloadTotal>0){const i=Ke(1-this.reloadTimer/this.reloadTotal,0,1);this.dom.reloadBar.style.width=`${i*100}%`}else this.dom.reloadBar.style.width=t.mag===0?"0%":"100%",this.dom.reloadBar.style.opacity=t.mag===0?"0.4":"0.65";this.dom.crosshair.style.setProperty("--spread",`${this.aiming?6:12+this.player.moveSpeed*2.3}px`),this.dom.weaponSilhouette.dataset.kind=e.silhouette||"rifle"}updateWeaponSlots(){if(!this.dom.weaponSlots)return;const e=Object.keys(this.owned);this.dom.weaponSlots.innerHTML=e.map((t,i)=>`<div class="weapon-slot ${t===this.currentWeapon?"active":""}"><b>${i+1}</b>${hn[t]?.cls.split(" ")[0]||t.toUpperCase()}</div>`).join("")}drawRadar(){const e=this.dom.radar;if(!e)return;const t=e.getContext("2d"),i=e.width,n=e.height;t.clearRect(0,0,i,n);const r=i/2,a=n/2,o=i*.47;t.save(),t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.clip(),t.fillStyle="rgba(10,20,15,.5)",t.fillRect(0,0,i,n),t.strokeStyle="rgba(190,220,198,.1)",t.lineWidth=1;for(let f=.25;f<=1;f+=.25)t.beginPath(),t.arc(r,a,o*f,0,Math.PI*2),t.stroke();t.beginPath(),t.moveTo(r-o,a),t.lineTo(r+o,a),t.moveTo(r,a-o),t.lineTo(r,a+o),t.stroke();const c=this.cameraYaw,l=new w(Math.sin(c),0,Math.cos(c)),h=new w(Math.cos(c),0,-Math.sin(c)),d=o/42,u=this.player.root.position,m=(f,p,b=4,R=1)=>{const E=f.x-u.x,A=f.z-u.z,T=E*h.x+A*h.z,x=E*l.x+A*l.z,S=r+T*d,D=a-x*d;Math.hypot(S-r,D-a)>o-2||(t.globalAlpha=R,t.fillStyle=p,t.beginPath(),t.arc(S,D,b,0,Math.PI*2),t.fill(),t.globalAlpha=1)};for(const f of this.world.pickups)f.userData.collected||!f.parent||m(f.position,"#e7bd65",2,.75);for(const f of this.characters){if(f===this.player||f.removed)continue;const p=f.alive?f.type==="zombie"?"#c4d878":f.type==="alien"?"#b59dff":f.type==="soldier"?"#f0b15d":"#7ed6c2":"#4a514a";m(f.root.position,p,f.type==="zombie"?3.4:2.7,f.alive?1:.3)}m(u,"#f5f0df",4.5);const g=this.time*1.3%(Math.PI*2),_=t.createConicGradient?.(g,r,a);_&&(_.addColorStop(0,"rgba(126,214,194,.14)"),_.addColorStop(.12,"rgba(126,214,194,0)"),_.addColorStop(1,"rgba(126,214,194,0)"),t.fillStyle=_,t.fillRect(0,0,i,n)),t.restore(),t.strokeStyle="rgba(126,214,194,.24)",t.lineWidth=1.5,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.stroke(),this.dom.radarCount.textContent=`${this.characters.filter(f=>f.alive&&f!==this.player).length} SIG`}buildCompass(){const e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};let t="";for(let i=-360;i<=720;i+=15){const n=(i%360+360)%360,r=e[n]||String(n).padStart(3,"0");t+=`<span class="${e[n]?"card":""}">${r}</span>`}this.dom.compassStrip.innerHTML=t,this.compassLabels=e}updateCompass(){const t=(this.cameraYaw*180/Math.PI%360+360)%360,i=46,n=73*i,r=t/360*n;this.dom.compassStrip.style.transform=`translateX(${-r-i*2}px)`;const a=["N","NE","E","SE","S","SW","W","NW"];this.dom.compassDeg.textContent=`${String(Math.round(t)).padStart(3,"0")}° ${a[Math.round(t/45)%8]}`}toast(e,t="info",i=2600){const n=document.createElement("div");for(n.className="toast",n.innerHTML=e,this.dom.toastStack.appendChild(n);this.dom.toastStack.children.length>5;)this.dom.toastStack.firstChild.remove();setTimeout(()=>{n.style.opacity="0",n.style.transform="translateY(-6px)",setTimeout(()=>n.remove(),220)},i)}showToast(e,t=2800){this.toast(e,"info",t)}showBanner(e,t,i,n=3200){this.dom.waveKicker.textContent=e,this.dom.waveTitle.textContent=t,this.dom.waveSub.textContent=i,this.dom.waveBanner.classList.add("on"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>this.dom.waveBanner.classList.remove("on"),n)}addKillFeed(e,t="#ff5b48"){const i=document.createElement("div");for(i.className="feed-item",i.style.borderRightColor=t,i.innerHTML=e,this.dom.killfeed.appendChild(i);this.dom.killfeed.children.length>5;)this.dom.killfeed.firstChild.remove();setTimeout(()=>{i.style.opacity="0",setTimeout(()=>i.remove(),260)},5200)}addHitFeed(e,t="#ff6652"){const i=document.createElement("span");i.textContent=e,i.style.color=t,this.dom.hitFeed.appendChild(i),setTimeout(()=>i.remove(),850)}showHitMarker(e,t){this.hitMarkerTimer=.12,this.dom.hitmarker.className=`ch-hit on ${e==="kill"?"kill":""}`,t?this.dom.hitmarker.style.filter="sepia(1) saturate(7) hue-rotate(320deg) brightness(1.5)":this.dom.hitmarker.style.filter=""}updateWeapon(e){}respawn(){if(!this.playerDead)return;const e=this.player;e.isPlayer=!1,e.playerControlled=!1,e.isAiming=!1,e.name=`${e.name} [CORPSE]`,e.hostileToPlayer=!1,this.playerDead=!1,this.dom.deathOverlay.classList.remove("on"),this.spawnPlayer(),this.player.setWeapon(this.currentWeapon),this.player.health=120,this.player.armor=18,this.stamina=100,this.updateHud(),this.toast("<b>REASSEMBLED</b> // NEW BODY DEPLOYED",3200),this.audio.tone(280,.1,.06,"triangle",560),this.audio.tone(560,.15,.05,"triangle",840)}resize(){const e=window.innerWidth,t=window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}}function L0(s,e,t,i){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*(1-Math.exp(-18*i))}const dn=document.getElementById("boot"),kl=document.getElementById("bootProgress"),Hl=document.getElementById("bootStatus");function Fn(s,e){kl&&(kl.style.width=`${s}%`),Hl&&e&&(Hl.textContent=e)}function ia(){return new Promise(s=>requestAnimationFrame(()=>s()))}function fr(s){if(console.error(s),!dn)return;Fn(100,"BOOT FAILURE // CHECK THE CONSOLE"),dn.classList.add("boot-error");const e=dn.querySelector(".boot-inner");if(e){const t=document.createElement("p");t.className="boot-error-message",t.textContent=s?.message||"The simulation could not start.",e.appendChild(t)}}async function P0(){Fn(12,"GENERATING ANATOMY..."),await ia(),Fn(34,"ASSEMBLING VOXEL FIELD..."),await ia();let s;try{s=new C0}catch(e){fr(e);return}window.__memeticGame=s,Fn(76,"CALIBRATING BODY PHYSICS..."),await ia(),Fn(92,"ARMING GOD TOOLS..."),setTimeout(()=>{try{s.start(),Fn(100,"SIMULATION ONLINE"),setTimeout(()=>{dn?.classList.add("done"),setTimeout(()=>dn?.remove(),900)},420)}catch(e){fr(e)}},220)}window.addEventListener("error",s=>{dn?.isConnected&&(window.__memeticReady||fr(s.error||new Error(s.message)))});window.addEventListener("unhandledrejection",s=>{dn?.isConnected&&(window.__memeticReady||fr(s.reason instanceof Error?s.reason:new Error(String(s.reason))))});P0();
