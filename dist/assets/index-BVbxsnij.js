(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const xl="187",F0=0,sc=1,z0=2,qs=1,B0=2,Vs=3,mi=0,En=1,sn=2,gs=0,xs=1,hn=2,ac=3,oc=4,H0=5,ms=100,G0=101,V0=102,W0=103,X0=104,q0=200,Y0=201,$0=202,K0=203,Rh=204,Ch=205,Z0=206,J0=207,j0=208,Q0=209,td=210,ed=211,nd=212,id=213,sd=214,yr=0,br=1,_r=2,js=3,Sr=4,wr=5,Er=6,Tr=7,Lh=0,ad=1,od=2,fi=0,Ph=1,kh=2,Dh=3,vl=4,Ih=5,Nh=6,Uh=7,Oh=300,ys=301,Qs=302,ko=303,Do=304,Xn=1e3,di=1001,Ar=1002,un=1003,rd=1004,ua=1005,Rn=1006,Io=1007,Pi=1008,Dn=1009,Fh=1010,zh=1011,ta=1012,Ml=1013,ei=1014,Zn=1015,ni=1016,yl=1017,bl=1018,bs=1020,Bh=35902,Hh=35899,Gh=1021,Vh=1022,Jn=1023,Di=1026,ki=1027,Wh=1028,_l=1029,Ki=1030,Sl=1031,wl=1033,Ja=33776,ja=33777,Qa=33778,to=33779,Rr=35840,Cr=35841,Lr=35842,Pr=35843,kr=36196,Dr=37492,Ir=37496,Nr=37488,Ur=37489,oo=37490,Or=37491,Fr=37808,zr=37809,Br=37810,Hr=37811,Gr=37812,Vr=37813,Wr=37814,Xr=37815,qr=37816,Yr=37817,$r=37818,Kr=37819,Zr=37820,Jr=37821,jr=36492,Qr=36494,tl=36495,el=36283,nl=36284,ro=36285,il=36286,ld=3200,sl=0,cd=1,Li="",Ne="srgb",lo="srgb-linear",co="linear",we="srgb",No=7680,hd=519,dd=512,ud=513,fd=514,Xh=515,pd=516,md=517,qh=518,Yh=519,$h=35044,rc="300 es",Wn=2e3,ea=2001;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){const i=ho("canvas");return i.style.display="block",i}const lc={};function uo(...i){const t="THREE."+i.shift();console.log(t,...i)}function Kh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Kh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Kh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function eo(...i){const t=i.join(" ");t in lc||(lc[t]=!0,Zt(...i))}function vd(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Md={[yr]:yr,[_r]:Er,[Sr]:Sr,[js]:wr,[br]:br,[Er]:_r,[Tr]:Tr,[wr]:js};class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],no=Math.PI/180,al=180/Math.PI;function Ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function yd(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(i,t){if(t.constructor===Float32Array)return i;const e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jh(i,t){if(t.constructor===Float32Array)return i;const e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Vl=class Vl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vl.prototype.isVector2=!0;let ht=Vl;class Es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=a[o+0],p=a[o+1],m=a[o+2],v=a[o+3];if(d!==v||l!==u||c!==p||h!==m){let g=l*u+c*p+h*m+d*v;g<0&&(u=-u,p=-p,m=-m,v=-v,g=-g);let f=1-r;if(g<.9995){const x=Math.acos(g),b=Math.sin(x);f=Math.sin(f*x)/b,r=Math.sin(r*x)/b,l=l*f+u*r,c=c*f+p*r,h=h*f+m*r,d=d*f+v*r}else{l=l*f+u*r,c=c*f+p*r,h=h*f+m*r,d=d*f+v*r;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=a[o],u=a[o+1],p=a[o+2],m=a[o+3];return t[e]=r*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-r*p,t[e+2]=c*m+h*p+r*u-l*d,t[e+3]=h*m-r*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),d=r(a/2),u=l(n/2),p=l(s/2),m=l(a/2);switch(o){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+r+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>d){const p=2*Math.sqrt(1+n-r-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>d){const p=2*Math.sqrt(1+r-n-d);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,o=t._w,r=this.dot(t);r<0&&(n=-n,s=-s,a=-a,o=-o,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wl=class Wl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),d=2*(a*n-o*e);return this.x=e+l*c+o*d-r*h,this.y=n+l*h+r*c-a*d,this.z=s+l*d+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wl.prototype.isVector3=!0;let L=Wl;const Oo=new L,cc=new Es,Xl=class Xl{constructor(t,e,n,s,a,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],v=s[0],g=s[3],f=s[6],x=s[1],b=s[4],M=s[7],E=s[2],R=s[5],y=s[8];return a[0]=o*v+r*x+l*E,a[3]=o*g+r*b+l*R,a[6]=o*f+r*M+l*y,a[1]=c*v+h*x+d*E,a[4]=c*g+h*b+d*R,a[7]=c*f+h*M+d*y,a[2]=u*v+p*x+m*E,a[5]=u*g+p*b+m*R,a[8]=u*f+p*M+m*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*a,p=c*a-o*l,m=e*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(r*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;let jt=Xl;const Fo=new jt,hc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){const i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===we&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:t,whitePoint:n,transfer:co,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:we,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const ve=_d();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class Sd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=ho("canvas")),Qi.width=t.width,Qi.height=t.height;const s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ho("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=pi(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class El{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(zo(s[o].image)):a.push(zo(s[o]))}else a=zo(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let Ed=0;const Bo=new L;class yn extends ji{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,n=di,s=di,a=Rn,o=Pi,r=Jn,l=Dn,c=yn.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ui(),this.name="",this.source=new El(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Oh;yn.DEFAULT_ANISOTROPY=1;const ql=class ql{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(p+1)/2,E=(f+1)/2,R=(h+u)/4,y=(d+v)/4,T=(m+g)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=R/n,a=y/n):M>E?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=R/s,a=T/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=y/a,s=T/a),this.set(n,s,a,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ql.prototype.isVector4=!0;let Fe=ql;class Td extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new yn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new El(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jh extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const yo=class yo{constructor(t,e,n,s,a,o,r,l,c,h,d,u,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,d,u,p,m,v,g)}set(t,e,n,s,a,o,r,l,c,h,d,u,p,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),a=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=o*h,p=o*d,m=r*h,v=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,m=c*h,v=c*d;e[0]=u+v*r,e[4]=m*r-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=p*r-m,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,m=c*h,v=c*d;e[0]=u-v*r,e[4]=-o*d,e[8]=m+p*r,e[1]=p+m*r,e[5]=o*h,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*d,m=r*h,v=r*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-m,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,m=r*l,v=r*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,p=o*c,m=r*l,v=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=r*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Cd)}lookAt(t,e,n){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Mi.crossVectors(n,Pn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Mi.crossVectors(n,Pn)),Mi.normalize(),fa.crossVectors(Pn,Mi),s[0]=Mi.x,s[4]=fa.x,s[8]=Pn.x,s[1]=Mi.y,s[5]=fa.y,s[9]=Pn.y,s[2]=Mi.z,s[6]=fa.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],v=n[6],g=n[10],f=n[14],x=n[3],b=n[7],M=n[11],E=n[15],R=s[0],y=s[4],T=s[8],D=s[12],P=s[1],I=s[5],F=s[9],q=s[13],N=s[2],W=s[6],K=s[10],H=s[14],rt=s[3],Y=s[7],nt=s[11],st=s[15];return a[0]=o*R+r*P+l*N+c*rt,a[4]=o*y+r*I+l*W+c*Y,a[8]=o*T+r*F+l*K+c*nt,a[12]=o*D+r*q+l*H+c*st,a[1]=h*R+d*P+u*N+p*rt,a[5]=h*y+d*I+u*W+p*Y,a[9]=h*T+d*F+u*K+p*nt,a[13]=h*D+d*q+u*H+p*st,a[2]=m*R+v*P+g*N+f*rt,a[6]=m*y+v*I+g*W+f*Y,a[10]=m*T+v*F+g*K+f*nt,a[14]=m*D+v*q+g*H+f*st,a[3]=x*R+b*P+M*N+E*rt,a[7]=x*y+b*I+M*W+E*Y,a[11]=x*T+b*F+M*K+E*nt,a[15]=x*D+b*q+M*H+E*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15],x=l*p-c*u,b=r*p-c*d,M=r*u-l*d,E=o*p-c*h,R=o*u-l*h,y=o*d-r*h;return e*(v*x-g*b+f*M)-n*(m*x-g*E+f*R)+s*(m*b-v*E+f*y)-a*(m*M-v*R+g*y)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],o=t[5],r=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-r*c)-n*(a*h-r*l)+s*(a*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],x=e*r-n*o,b=e*l-s*o,M=e*c-a*o,E=n*l-s*r,R=n*c-a*r,y=s*c-a*l,T=h*v-d*m,D=h*g-u*m,P=h*f-p*m,I=d*g-u*v,F=d*f-p*v,q=u*f-p*g,N=x*q-b*F+M*I+E*P-R*D+y*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/N;return t[0]=(r*q-l*F+c*I)*W,t[1]=(s*F-n*q-a*I)*W,t[2]=(v*y-g*R+f*E)*W,t[3]=(u*R-d*y-p*E)*W,t[4]=(l*P-o*q-c*D)*W,t[5]=(e*q-s*P+a*D)*W,t[6]=(g*M-m*y-f*b)*W,t[7]=(h*y-u*M+p*b)*W,t[8]=(o*F-r*P+c*T)*W,t[9]=(n*P-e*F-a*T)*W,t[10]=(m*R-v*M+f*x)*W,t[11]=(d*M-h*R-p*x)*W,t[12]=(r*D-o*I-l*T)*W,t[13]=(e*I-n*D+s*T)*W,t[14]=(v*b-m*E-g*x)*W,t[15]=(h*E-d*b+u*x)*W,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,d=r+r,u=a*c,p=a*h,m=a*d,v=o*h,g=o*d,f=r*d,x=l*c,b=l*h,M=l*d,E=n.x,R=n.y,y=n.z;return s[0]=(1-(v+f))*E,s[1]=(p+M)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(u+f))*R,s[6]=(g+x)*R,s[7]=0,s[8]=(m+b)*y,s[9]=(g-x)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let o=ts.set(s[0],s[1],s[2]).length();const r=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();a<0&&(o=-o),Hn.copy(this);const c=1/o,h=1/r,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=o,n.y=r,n.z=l,this}makePerspective(t,e,n,s,a,o,r=Wn,l=!1){const c=this.elements,h=2*a/(e-t),d=2*a/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let m,v;if(l)m=a/(o-a),v=o*a/(o-a);else if(r===Wn)m=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===ea)m=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=Wn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s);let m,v;if(l)m=1/(o-a),v=o/(o-a);else if(r===Wn)m=-2/(o-a),v=-(o+a)/(o-a);else if(r===ea)m=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yo.prototype.isMatrix4=!0;let Pe=yo;const ts=new L,Hn=new Pe,Rd=new L(0,0,0),Cd=new L(1,1,1),Mi=new L,fa=new L,Pn=new L,uc=new Pe,fc=new Es;class Ii{constructor(t=0,e=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fc.setFromEuler(this),this.setFromQuaternion(fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ld=0;const pc=new L,es=new Es,ai=new Pe,pa=new L,Ls=new L,Pd=new L,kd=new Es,mc=new L(1,0,0),gc=new L(0,1,0),xc=new L(0,0,1),vc={type:"added"},Dd={type:"removed"},ns={type:"childadded",child:null},Ho={type:"childremoved",child:null};class Ye extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new L,e=new Ii,n=new Es,s=new L(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new jt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(mc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return pc.copy(t).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ls,pa,this.up):ai.lookAt(pa,Ls,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),es.setFromRotationMatrix(ai),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),ns.child=t,this.dispatchEvent(ns),ns.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ye.DEFAULT_UP=new L(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $t extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=yd(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Vo(o,a,t+1/3),this.g=Vo(o,a,t),this.b=Vo(o,a,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=t0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ve.workingToColorSpace(gn.copy(this),t),Math.round(fe(gn.r*255,0,255))*65536+Math.round(fe(gn.g*255,0,255))*256+Math.round(fe(gn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(gn.copy(this),e);const n=gn.r,s=gn.g,a=gn.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ne){ve.workingToColorSpace(gn.copy(this),t);const e=gn.r,n=gn.g,s=gn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ma);const n=Uo(yi.h,ma.h,e),s=Uo(yi.s,ma.s,e),a=Uo(yi.l,ma.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Qt;Qt.NAMES=t0;class Tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new Tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nd extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Gn=new L,oi=new L,Wo=new L,ri=new L,is=new L,ss=new L,Mc=new L,Xo=new L,qo=new L,Yo=new L,$o=new Fe,Ko=new Fe,Zo=new Fe;class In{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Gn.subVectors(s,e),oi.subVectors(n,e),Wo.subVectors(t,e);const o=Gn.dot(Gn),r=Gn.dot(oi),l=Gn.dot(Wo),c=oi.dot(oi),h=oi.dot(Wo),d=o*c-r*r;if(d===0)return a.set(0,0,0),null;const u=1/d,p=(c*l-r*h)*u,m=(o*h-r*l)*u;return a.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(r,ri.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return $o.setScalar(0),Ko.setScalar(0),Zo.setScalar(0),$o.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Zo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($o,a.x),o.addScaledVector(Ko,a.y),o.addScaledVector(Zo,a.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),oi.subVectors(t,e),Gn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Gn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return In.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return In.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;is.subVectors(s,n),ss.subVectors(a,n),Xo.subVectors(t,n);const l=is.dot(Xo),c=ss.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);const h=is.dot(qo),d=ss.dot(qo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(is,o);Yo.subVectors(t,a);const p=is.dot(Yo),m=ss.dot(Yo);if(m>=0&&p<=m)return e.copy(a);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(n).addScaledVector(ss,r);const g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Mc.subVectors(a,s),r=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Mc,r);const f=1/(g+v+u);return o=v*f,r=u*f,e.copy(n).addScaledVector(is,o).addScaledVector(ss,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ts{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(a,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),xa.subVectors(this.max,Ps),as.subVectors(t.a,Ps),os.subVectors(t.b,Ps),rs.subVectors(t.c,Ps),bi.subVectors(os,as),_i.subVectors(rs,os),Hi.subVectors(as,rs);let e=[0,-bi.z,bi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return!Jo(e,as,os,rs,xa)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,as,os,rs,xa))?!1:(va.crossVectors(bi,_i),e=[va.x,va.y,va.z],Jo(e,as,os,rs,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,ga=new Ts,as=new L,os=new L,rs=new L,bi=new L,_i=new L,Hi=new L,Ps=new L,xa=new L,va=new L,Gi=new L;function Jo(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Gi.fromArray(i,a);const r=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const qe=new L,Ma=new ht;let Ud=0;class Mn extends ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?bo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.array)}}class e0 extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class n0 extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Od=new Ts,ks=new L,jo=new L;class As{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(jo)),this.expandByPoint(ks.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Fd=0;const On=new Pe,Qo=new Ye,ls=new L,kn=new Ts,Ds=new Ts,Qe=new L;class De extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?n0:e0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(kn.min,Ds.min),kn.expandByPoint(Qe),Qe.addVectors(kn.max,Ds.max),kn.expandByPoint(Qe)):(kn.expandByPoint(Ds.min),kn.expandByPoint(Ds.max))}kn.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)Qe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Qe.fromBufferAttribute(r,c),l&&(ls.fromBufferAttribute(t,c),Qe.add(ls)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)r[D]=new L,l[D]=new L;const h=new L,d=new L,u=new L,p=new ht,m=new ht,v=new ht,g=new L,f=new L;function x(D,P,I){c[D]=c[P]=c[I]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),p.fromBufferAttribute(a,D),m.fromBufferAttribute(a,P),v.fromBufferAttribute(a,I),d.sub(h),u.sub(h),m.sub(p),v.sub(p);const F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(F),r[D].add(g),r[P].add(g),r[I].add(g),l[D].add(f),l[P].add(f),l[I].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,P=b.length;D<P;++D){const I=b[D],F=I.start,q=I.count;for(let N=F,W=F+q;N<W;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new L,E=new L,R=new L,y=new L;function T(D){R.fromBufferAttribute(s,D),y.copy(R);const P=r[D];M.copy(P),M.sub(R.multiplyScalar(R.dot(P))).normalize(),E.crossVectors(y,P);const F=E.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,P=n.count;D<P;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new L,a=new L,o=new L,r=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let f=0;f<h;f++)u[m++]=c[p++]}return new Mn(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=yc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=yc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function yc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const _n=new L;class fo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.data.array)}}const tr=new L,Bd=new L,Hd=new jt;class Ci{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tr.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(tr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(tr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Gd=0;class Oi extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=xs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ms extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Is=new L,hs=new L,ds=new L,us=new ht,Ns=new ht,i0=new Pe,ya=new L,Us=new L,ba=new L,bc=new ht,er=new ht,_c=new ht;class Ys extends Ye{constructor(t=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zd(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new fo(n,3,0,!1)),cs.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),i0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ds.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;_a(ya.set(-.5,-.5,0),ds,o,hs,s,a),_a(Us.set(.5,-.5,0),ds,o,hs,s,a),_a(ba.set(.5,.5,0),ds,o,hs,s,a),bc.set(0,0),er.set(1,0),_c.set(1,1);let r=t.ray.intersectTriangle(ya,Us,ba,!1,Is);if(r===null&&(_a(Us.set(-.5,.5,0),ds,o,hs,s,a),er.set(0,1),r=t.ray.intersectTriangle(ya,ba,Us,!1,Is),r===null))return;const l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:In.getInterpolation(Is,ya,Us,ba,bc,er,_c,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function _a(i,t,e,n,s,a){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ns.x=a*us.x-s*us.y,Ns.y=s*us.x+a*us.y):Ns.copy(us),i.copy(t),i.x+=Ns.x,i.y+=Ns.y,i.applyMatrix4(i0)}const ci=new L,nr=new L,Sa=new L,wa=new L;class ra{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nr.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(nr);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),r=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),h=Math.abs(1-o*o);let d,u,p,m;if(h>0)if(d=o*l-r,u=o*r-l,m=a*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,p=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=a,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*a+r)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(o*a+r)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=o>0?-a:a,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nr).addScaledVector(Sa,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,a){const o=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,v=e.y-o.y,g=e.z-o.z,f=n.x-o.x,x=n.y-o.y,b=n.z-o.z,M=Math.abs(l),E=Math.abs(c),R=Math.abs(h);let y,T,D,P,I,F,q,N,W,K,H,rt;if(M>=E&&M>=R?(D=l,F=d,W=m,rt=f,l>=0?(y=c,T=h,P=u,I=p,q=v,N=g,K=x,H=b):(y=h,T=c,P=p,I=u,q=g,N=v,K=b,H=x)):E>=R?(D=c,F=u,W=v,rt=x,c>=0?(y=h,T=l,P=p,I=d,q=g,N=m,K=b,H=f):(y=l,T=h,P=d,I=p,q=m,N=g,K=f,H=b)):(D=h,F=p,W=g,rt=b,h>=0?(y=l,T=c,P=d,I=u,q=m,N=v,K=f,H=x):(y=c,T=l,P=u,I=d,q=v,N=m,K=x,H=f)),D===0)return null;const Y=y/D,nt=T/D,st=1/D,Pt=P-Y*F,Yt=I-nt*F,Z=q-Y*W,wt=N-nt*W,kt=K-Y*rt,Wt=H-nt*rt,Et=kt*wt-Wt*Z,Xt=Pt*Wt-Yt*kt,Ie=Z*Yt-wt*Pt;if(s){if(Et<0||Xt<0||Ie<0)return null}else if((Et<0||Xt<0||Ie<0)&&(Et>0||Xt>0||Ie>0))return null;const Kt=Et+Xt+Ie;if(Kt===0)return null;const oe=st*(Et*F+Xt*W+Ie*rt);return(Kt>0?oe<0:oe>0)?null:this.at(oe/Kt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Sc=new Pe,Vi=new ra,Ea=new As,wc=new L,Ta=new L,Aa=new L,Ra=new L,ir=new L,Ca=new L,Ec=new L,La=new L;class ut extends Ye{constructor(t=new De,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Ca.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],d=a[l];h!==0&&(ir.fromBufferAttribute(d,t),o?Ca.addScaledVector(ir,h):Ca.addScaledVector(ir.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(a),Vi.copy(t.ray).recast(t.near),!(Ea.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ea,wc)===null||Vi.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(Sc.copy(a).invert(),Vi.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],f=o[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(r.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,E=b;M<E;M+=3){const R=r.getX(M),y=r.getX(M+1),T=r.getX(M+2);s=Pa(this,f,t,n,c,h,d,R,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const x=r.getX(g),b=r.getX(g+1),M=r.getX(g+2);s=Pa(this,o,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],f=o[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,E=b;M<E;M+=3){const R=M,y=M+1,T=M+2;s=Pa(this,f,t,n,c,h,d,R,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const x=g,b=g+1,M=g+2;s=Pa(this,o,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Vd(i,t,e,n,s,a,o,r){let l;if(t.side===En?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===mi,r),l===null)return null;La.copy(r),La.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Pa(i,t,e,n,s,a,o,r,l,c){i.getVertexPosition(r,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);const h=Vd(i,t,e,n,Ta,Aa,Ra,Ec);if(h){const d=new L;In.getBarycoord(Ec,Ta,Aa,Ra,d),s&&(h.uv=In.getInterpolatedAttribute(s,r,l,c,d,new ht)),a&&(h.uv1=In.getInterpolatedAttribute(a,r,l,c,d,new ht)),o&&(h.normal=In.getInterpolatedAttribute(o,r,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new L,materialIndex:0};In.getNormal(Ta,Aa,Ra,u.normal),h.face=u,h.barycoord=d}return h}class Wd extends yn{constructor(t=null,e=1,n=1,s,a,o,r,l,c=un,h=un,d,u){super(null,o,r,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wi=new As,Xd=new ht(.5,.5),ka=new L;class na{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,a=new Ci,o=new Ci){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){const s=this.planes,a=t.elements,o=a[0],r=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],m=a[8],v=a[9],g=a[10],f=a[11],x=a[12],b=a[13],M=a[14],E=a[15];if(s[0].setComponents(c-o,p-h,f-m,E-x).normalize(),s[1].setComponents(c+o,p+h,f+m,E+x).normalize(),s[2].setComponents(c+r,p+d,f+v,E+b).normalize(),s[3].setComponents(c-r,p-d,f-v,E-b).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,p-u,f-g,E-M).normalize();else if(s[4].setComponents(c-l,p-u,f-g,E-M).normalize(),e===Wn)s[5].setComponents(c+l,p+u,f+g,E+M).normalize();else if(e===ea)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=Xd.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tc=new Pe;class Al{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Tc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new na),n[s].setFromProjectionMatrix(Tc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new na),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Al().copy(this)}}class _o extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new L,mo=new L,Ac=new Pe,Os=new ra,Da=new As,sr=new L,Rc=new L;class Rl extends Ye{constructor(t=new De,e=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)po.fromBufferAttribute(e,s-1),mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);t.setAttribute("lineDistance",new he(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=a,t.ray.intersectsSphere(Da)===!1)return;Ac.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Ac);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=c){const f=h.getX(v),x=h.getX(v+1),b=Ia(this,t,Os,l,f,x,v);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(p),f=Ia(this,t,Os,l,v,g,m-1);f&&e.push(f)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=c){const f=Ia(this,t,Os,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Ia(this,t,Os,l,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ia(i,t,e,n,s,a,o){const r=i.geometry.attributes.position;if(po.fromBufferAttribute(r,s),mo.fromBufferAttribute(r,a),e.distanceSqToSegment(po,mo,sr,Rc)>n)return;sr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(sr);if(!(c<t.near||c>t.far))return{distance:c,point:Rc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Cc=new L,Lc=new L;class qd extends Rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)Cc.fromBufferAttribute(e,s),Lc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cc.distanceTo(Lc);t.setAttribute("lineDistance",new he(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cl extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pc=new Pe,ol=new ra,Na=new As,Ua=new L;class Ll extends Ye{constructor(t=new De,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=a,t.ray.intersectsSphere(Na)===!1)return;Pc.copy(s).invert(),ol.copy(t.ray).applyMatrix4(Pc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,v=p;m<v;m++){const g=c.getX(m);Ua.fromBufferAttribute(d,g),kc(Ua,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,v=p;m<v;m++)Ua.fromBufferAttribute(d,m),kc(Ua,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function kc(i,t,e,n,s,a,o){const r=ol.distanceSqToPoint(i);if(r<e){const l=new L;ol.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class s0 extends yn{constructor(t=[],e=ys,n,s,a,o,r,l,c,h){super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ln extends yn{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends yn{constructor(t,e,n=ei,s,a,o,r=un,l=un,c,h=Di,d=1){if(h!==Di&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new El(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class a0 extends _s{constructor(t,e=ei,n=ys,s,a,o=un,r=un,l,c=Di){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,a,o,r,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class o0 extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class re extends De{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,a,0),m("z","y","x",1,-1,n,e,-t,o,a,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function m(v,g,f,x,b,M,E,R,y,T,D){const P=M/y,I=E/T,F=M/2,q=E/2,N=R/2,W=y+1,K=T+1;let H=0,rt=0;const Y=new L;for(let nt=0;nt<K;nt++){const st=nt*I-q;for(let Pt=0;Pt<W;Pt++){const Yt=Pt*P-F;Y[v]=Yt*x,Y[g]=st*b,Y[f]=N,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[f]=R>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Pt/y),d.push(1-nt/T),H+=1}}for(let nt=0;nt<T;nt++)for(let st=0;st<y;st++){const Pt=u+st+W*nt,Yt=u+st+W*(nt+1),Z=u+(st+1)+W*(nt+1),wt=u+(st+1)+W*nt;l.push(Pt,Yt,wt),l.push(Yt,Z,wt),rt+=6}r.addGroup(p,rt,D),p+=rt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $s extends De{constructor(t=1,e=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const o=[],r=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,m=n*2+a,v=s+1,g=new L,f=new L;for(let x=0;x<=m;x++){let b=0,M=0,E=0,R=0;if(x<=n){const D=x/n,P=D*Math.PI/2;M=-h-t*Math.cos(P),E=t*Math.sin(P),R=-t*Math.cos(P),b=D*d}else if(x<=n+a){const D=(x-n)/a;M=-h+D*e,E=t,R=0,b=d+D*u}else{const D=(x-n-a)/n,P=D*Math.PI/2;M=h+t*Math.sin(P),E=t*Math.cos(P),R=t*Math.sin(P),b=d+u+D*d}const y=Math.max(0,Math.min(1,b/p));let T=0;x===0?T=.5/s:x===m&&(T=-.5/s);for(let D=0;D<=s;D++){const P=D/s,I=P*Math.PI*2,F=Math.sin(I),q=Math.cos(I);f.x=-E*q,f.y=M,f.z=E*F,r.push(f.x,f.y,f.z),g.set(-E*q,R,E*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+T,y)}if(x>0){const D=(x-1)*v;for(let P=0;P<s;P++){const I=D+P,F=D+P+1,q=x*v+P,N=x*v+P+1;o.push(I,F,q),o.push(F,N,q)}}}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Pl extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new L,h=new ht;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ve extends De{constructor(t=1,e=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],p=[];let m=0;const v=[],g=n/2;let f=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function x(){const M=new L,E=new L;let R=0;const y=(e-t)/n;for(let T=0;T<=a;T++){const D=[],P=T/a,I=P*(e-t)+t;for(let F=0;F<=s;F++){const q=F/s,N=q*l+r,W=Math.sin(N),K=Math.cos(N);E.x=I*W,E.y=-P*n+g,E.z=I*K,d.push(E.x,E.y,E.z),M.set(W,y,K).normalize(),u.push(M.x,M.y,M.z),p.push(q,1-P),D.push(m++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<a;D++){const P=v[D][T],I=v[D+1][T],F=v[D+1][T+1],q=v[D][T+1];(t>0||D!==0)&&(h.push(P,I,q),R+=3),(e>0||D!==a-1)&&(h.push(I,F,q),R+=3)}c.addGroup(f,R,0),f+=R}function b(M){const E=m,R=new ht,y=new L;let T=0;const D=M===!0?t:e,P=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*P,0),u.push(0,P,0),p.push(.5,.5),m++;const I=m;for(let F=0;F<=s;F++){const N=F/s*l+r,W=Math.cos(N),K=Math.sin(N);y.x=D*K,y.y=g*P,y.z=D*W,d.push(y.x,y.y,y.z),u.push(0,P,0),R.x=W*.5+.5,R.y=K*.5*P+.5,p.push(R.x,R.y),m++}for(let F=0;F<s;F++){const q=E+F,N=I+F;M===!0?h.push(N,N+1,q):h.push(N+1,N,q),T+=3}c.addGroup(f,T,M===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qn extends Ve{constructor(t=1,e=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kl extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],o=[];r(s),c(n),h(),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(a.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const b=new L,M=new L,E=new L;for(let R=0;R<e.length;R+=3)p(e[R+0],b),p(e[R+1],M),p(e[R+2],E),l(b,M,E,x)}function l(x,b,M,E){const R=E+1,y=[];for(let T=0;T<=R;T++){y[T]=[];const D=x.clone().lerp(M,T/R),P=b.clone().lerp(M,T/R),I=R-T;for(let F=0;F<=I;F++)F===0&&T===R?y[T][F]=D:y[T][F]=D.clone().lerp(P,F/I)}for(let T=0;T<R;T++)for(let D=0;D<2*(R-T)-1;D++){const P=Math.floor(D/2);D%2===0?(u(y[T][P+1]),u(y[T+1][P]),u(y[T][P])):(u(y[T][P+1]),u(y[T+1][P+1]),u(y[T+1][P]))}}function c(x){const b=new L;for(let M=0;M<a.length;M+=3)b.x=a[M+0],b.y=a[M+1],b.z=a[M+2],b.normalize().multiplyScalar(x),a[M+0]=b.x,a[M+1]=b.y,a[M+2]=b.z}function h(){const x=new L;for(let b=0;b<a.length;b+=3){x.x=a[b+0],x.y=a[b+1],x.z=a[b+2];const M=g(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;o.push(M,1-E)}m(),d()}function d(){for(let x=0;x<o.length;x+=6){const b=o[x+0],M=o[x+2],E=o[x+4],R=Math.max(b,M,E),y=Math.min(b,M,E);R>.9&&y<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function p(x,b){const M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){const x=new L,b=new L,M=new L,E=new L,R=new ht,y=new ht,T=new ht;for(let D=0,P=0;D<a.length;D+=9,P+=6){x.set(a[D+0],a[D+1],a[D+2]),b.set(a[D+3],a[D+4],a[D+5]),M.set(a[D+6],a[D+7],a[D+8]),R.set(o[P+0],o[P+1]),y.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),E.copy(x).add(b).add(M).divideScalar(3);const I=g(E);v(R,P+0,x,I),v(y,P+2,b,I),v(T,P+4,M,I)}}function v(x,b,M,E){E<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.vertices,t.indices,t.radius,t.detail)}}const Oa=new L,Fa=new L,ar=new L,za=new In;class Yd extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),a=Math.cos(no*e),o=t.getIndex(),r=t.getAttribute("position"),l=o?o.count:r.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:f}=za;if(v.fromBufferAttribute(r,c[0]),g.fromBufferAttribute(r,c[1]),f.fromBufferAttribute(r,c[2]),za.getNormal(ar),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const b=(x+1)%3,M=d[x],E=d[b],R=za[h[x]],y=za[h[b]],T=`${M}_${E}`,D=`${E}_${M}`,P=u.get(D);P?(ar.dot(P.normal)<=a&&(p.push(R.x,R.y,R.z),p.push(y.x,y.y,y.z)),u.set(D,null)):u.has(T)||u.set(T,{index0:c[x],index1:c[b],normal:ar.clone()})}}for(const m of u.values())if(m){const{index0:v,index1:g}=m;Oa.fromBufferAttribute(r,v),Fa.fromBufferAttribute(r,g),p.push(Oa.x,Oa.y,Oa.z),p.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new he(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let o;e?o=e:o=t*n[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(a-1);const h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new ht:new L);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],a=[],o=[],r=new L,l=new Pe;for(let p=0;p<=t;p++){const m=p/t;s[p]=this.getTangentAt(m,new L)}a[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),o[p]=o[p-1].clone(),r.crossVectors(s[p-1],s[p]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(fe(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(r,m))}o[p].crossVectors(s[p],a[p])}if(e===!0){let p=Math.acos(fe(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(p=-p);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Dl extends ii{constructor(t=0,e=0,n=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $d extends Dl{constructor(t,e,n,s,a,o){super(t,e,n,n,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Il(){let i=0,t=0,e=0,n=0;function s(a,o,r,l){i=a,t=r,e=-3*a+3*o-2*r-l,n=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,d){let u=(o-a)/c-(r-a)/(c+h)+(r-o)/h,p=(r-o)/h-(l-o)/(h+d)+(l-r)/d;u*=h,p*=h,s(o,r,u,p)},calc:function(a){const o=a*a,r=o*a;return i+t*a+e*o+n*r}}}const Dc=new L,Ic=new L,or=new Il,rr=new Il,lr=new Il;class Kd extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%a]:(Ic.subVectors(s[0],s[1]).add(s[0]),c=Ic);const d=s[r%a],u=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(Dc.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),or.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),rr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),lr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(or.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),rr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),lr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(or.calc(l),rr.calc(l),lr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nc(i,t,e,n,s){const a=(n-t)*.5,o=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+a+o)*l+(-3*e+3*n-2*a-o)*r+a*i+e}function Zd(i,t){const e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function jd(i,t){return i*i*t}function Ks(i,t,e,n){return Zd(i,t)+Jd(i,e)+jd(i,n)}function Qd(i,t){const e=1-i;return e*e*e*t}function tu(i,t){const e=1-i;return 3*e*e*i*t}function eu(i,t){return 3*(1-i)*i*i*t}function nu(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Qd(i,t)+tu(i,e)+eu(i,n)+nu(i,s)}class r0 extends ii{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(Zs(t,s.x,a.x,o.x,r.x),Zs(t,s.y,a.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class iu extends ii{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(Zs(t,s.x,a.x,o.x,r.x),Zs(t,s.y,a.y,o.y,r.y),Zs(t,s.z,a.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class l0 extends ii{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends ii{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends ii{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,a=this.v1,o=this.v2;return n.set(Ks(t,s.x,a.x,o.x),Ks(t,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends ii{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,a=this.v1,o=this.v2;return n.set(Ks(t,s.x,a.x,o.x),Ks(t,s.y,a.y,o.y),Ks(t,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Nc(r,l.x,c.x,h.x,d.x),Nc(r,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:$d,CatmullRomCurve3:Kd,CubicBezierCurve:r0,CubicBezierCurve3:iu,EllipseCurve:Dl,LineCurve:l0,LineCurve3:su,QuadraticBezierCurve:c0,QuadraticBezierCurve3:au,SplineCurve:h0});class ou extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const o=s[a]-n,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Uc extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new l0(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new c0(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,o){const r=new r0(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new h0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,a,o),this}absarc(t,e,n,s,a,o){return this.absellipse(t,e,n,n,s,a,o),this}ellipse(t,e,n,s,a,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,a,o,r,l),this}absellipse(t,e,n,s,a,o,r,l){const c=new Dl(t,e,n,s,a,o,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class So extends Uc{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Uc().fromJSON(s))}return this}}function ru(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let a=d0(i,0,s,e,!0);const o=[];if(!a||a.next===a.prev)return o;let r,l,c;if(n&&(a=uu(i,t,a,e)),i.length>80*e){r=i[0],l=i[1];let h=r,d=l;for(let u=e;u<s;u+=e){const p=i[u],m=i[u+1];p<r&&(r=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-r,d-l),c=c!==0?32767/c:0}return ia(a,o,e,r,l,c,0),o}function d0(i,t,e,n,s){let a;if(s===Su(i,t,e,n)>0)for(let o=t;o<e;o+=n)a=Oc(o/n|0,i[o],i[o+1],a);else for(let o=e-n;o>=t;o-=n)a=Oc(o/n|0,i[o],i[o+1],a);return a&&Ss(a,a.next)&&(aa(a),a=a.next),a}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||ze(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ia(i,t,e,n,s,a,o){if(!i)return;!o&&a&&xu(i,n,s,a);let r=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?cu(i,n,s,a):lu(i)){t.push(l.i,i.i,c.i),aa(i),i=c.next,r=c.next;continue}if(i=c,i===r){o?o===1?(i=hu(Zi(i),t),ia(i,t,e,n,s,a,2)):o===2&&du(i,t,e,n,s,a):ia(Zi(i),t,e,n,s,a,1);break}}}function lu(i){const t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;const s=t.x,a=e.x,o=n.x,r=t.y,l=e.y,c=n.y,h=Math.min(s,a,o),d=Math.min(r,l,c),u=Math.max(s,a,o),p=Math.max(r,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Ws(s,r,a,l,o,c,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cu(i,t,e,n){const s=i.prev,a=i,o=i.next;if(ze(s,a,o)>=0)return!1;const r=s.x,l=a.x,c=o.x,h=s.y,d=a.y,u=o.y,p=Math.min(r,l,c),m=Math.min(h,d,u),v=Math.max(r,l,c),g=Math.max(h,d,u),f=ll(p,m,t,e,n),x=ll(v,g,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=f&&M&&M.z<=x;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Ws(r,h,l,d,c,u,b.x,b.y)&&ze(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ws(r,h,l,d,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Ws(r,h,l,d,c,u,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ws(r,h,l,d,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hu(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ss(n,s)&&f0(n,e,e.next,s)&&sa(n,s)&&sa(s,n)&&(t.push(n.i,e.i,s.i),aa(e),aa(e.next),e=i=s),e=e.next}while(e!==i);return Zi(e)}function du(i,t,e,n,s,a){let o=i;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&yu(o,r)){let l=p0(o,r);o=Zi(o,o.next),l=Zi(l,l.next),ia(o,t,e,n,s,a,0),ia(l,t,e,n,s,a,0);return}r=r.next}o=o.next}while(o!==i)}function uu(i,t,e,n){const s=[];for(let a=0,o=t.length;a<o;a++){const r=t[a]*n,l=a<o-1?t[a+1]*n:i.length,c=d0(i,r,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mu(c))}s.sort(fu);for(let a=0;a<s.length;a++)e=pu(s[a],e);return e}function fu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pu(i,t){const e=mu(i,t);if(!e)return t;const n=p0(e,i);return Zi(n,n.next),Zi(e,e.next)}function mu(i,t){let e=t;const n=i.x,s=i.y;let a=-1/0,o;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>a&&(a=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const r=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&u0(s<c?n:a,s,l,c,s<c?a:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);sa(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&gu(o,e)))&&(o=e,h=d)}e=e.next}while(e!==r);return o}function gu(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function xu(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vu(s)}function vu(i){let t,e=1;do{let n=i,s;i=null;let a=null;for(t=0;n;){t++;let o=n,r=0;for(let c=0;c<e&&(r++,o=o.nextZ,!!o);c++);let l=e;for(;r>0||l>0&&o;)r!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,r--):(s=o,o=o.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=o}a.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function u0(i,t,e,n,s,a,o,r){return(s-o)*(t-r)>=(i-o)*(a-r)&&(i-o)*(n-r)>=(e-o)*(t-r)&&(e-o)*(a-r)>=(s-o)*(n-r)}function Ws(i,t,e,n,s,a,o,r){return!(i===o&&t===r)&&u0(i,t,e,n,s,a,o,r)}function yu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bu(i,t)&&(sa(i,t)&&sa(t,i)&&_u(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Ss(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function f0(i,t,e,n){const s=Ha(ze(i,t,e)),a=Ha(ze(i,t,n)),o=Ha(ze(e,n,i)),r=Ha(ze(e,n,t));return!!(s!==a&&o!==r||s===0&&Ba(i,e,t)||a===0&&Ba(i,n,t)||o===0&&Ba(e,i,n)||r===0&&Ba(e,t,n))}function Ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function bu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&f0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function _u(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function p0(i,t){const e=cl(i.i,i.x,i.y),n=cl(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Oc(i,t,e,n){const s=cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Su(i,t,e,n){let s=0;for(let a=t,o=e-n;a<e;a+=n)s+=(i[o]-i[a])*(i[a+1]+i[o+1]),o=a;return s}class wu{static triangulate(t,e,n=2){return ru(t,e,n)}}class ui{static area(t){const e=t.length;let n=0;for(let s=e-1,a=0;a<e;s=a++)n+=t[s].x*t[a].y-t[a].x*t[s].y;return n*.5}static isClockWise(t){return ui.area(t)<0}static triangulateShape(t,e){const n=[],s=[],a=[];Fc(t),zc(n,t);let o=t.length;e.forEach(Fc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,zc(n,e[l]);const r=wu.triangulate(n,s);for(let l=0;l<r.length;l+=3)a.push(r.slice(l,l+3));return a}}function Fc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Nl extends De{constructor(t=new So([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],a=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(a,2)),this.computeVertexNormals();function o(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Eu;let b,M=!1,E,R,y,T;if(f){b=f.getSpacedPoints(h),M=!0,u=!1;const it=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,it),R=new L,y=new L,T=new L}u||(g=0,p=0,m=0,v=0);const D=r.extractPoints(c);let P=D.shape;const I=D.holes;if(!ui.isClockWise(P)){P=P.reverse();for(let it=0,gt=I.length;it<gt;it++){const ft=I[it];ui.isClockWise(ft)&&(I[it]=ft.reverse())}}function q(it){const ft=10000000000000001e-36;let Lt=it[0];for(let St=1;St<=it.length;St++){const ee=St%it.length,zt=it[ee],ue=zt.x-Lt.x,pe=zt.y-Lt.y,be=ue*ue+pe*pe,O=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Lt.x),Math.abs(Lt.y)),We=ft*O*O;if(be<=We){it.splice(ee,1),St--;continue}Lt=zt}}q(P),I.forEach(q);const N=I.length,W=P;for(let it=0;it<N;it++){const gt=I[it];P=P.concat(gt)}function K(it,gt,ft){return gt||ye("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,ft)}const H=P.length;function rt(it,gt,ft){let Lt,St,ee;const zt=it.x-gt.x,ue=it.y-gt.y,pe=ft.x-it.x,be=ft.y-it.y,O=zt*zt+ue*ue,We=zt*be-ue*pe;if(Math.abs(We)>Number.EPSILON){const ce=Math.sqrt(O),Ce=Math.sqrt(pe*pe+be*be),yt=gt.x-ue/ce,He=gt.y+zt/ce,qt=ft.x-be/Ce,Jt=ft.y+pe/Ce,C=((qt-yt)*be-(Jt-He)*pe)/(zt*be-ue*pe);Lt=yt+zt*C-it.x,St=He+ue*C-it.y;const w=Lt*Lt+St*St;if(w<=2)return new ht(Lt,St);ee=Math.sqrt(w/2)}else{let ce=!1;zt>Number.EPSILON?pe>Number.EPSILON&&(ce=!0):zt<-Number.EPSILON?pe<-Number.EPSILON&&(ce=!0):Math.sign(ue)===Math.sign(be)&&(ce=!0),ce?(Lt=-ue,St=zt,ee=Math.sqrt(O)):(Lt=zt,St=ue,ee=Math.sqrt(O/2))}return new ht(Lt/ee,St/ee)}const Y=[];for(let it=0,gt=W.length,ft=gt-1,Lt=it+1;it<gt;it++,ft++,Lt++)ft===gt&&(ft=0),Lt===gt&&(Lt=0),Y[it]=rt(W[it],W[ft],W[Lt]);const nt=[];let st,Pt=Y.concat();for(let it=0,gt=N;it<gt;it++){const ft=I[it];st=[];for(let Lt=0,St=ft.length,ee=St-1,zt=Lt+1;Lt<St;Lt++,ee++,zt++)ee===St&&(ee=0),zt===St&&(zt=0),st[Lt]=rt(ft[Lt],ft[ee],ft[zt]);nt.push(st),Pt=Pt.concat(st)}let Yt;if(g===0)Yt=ui.triangulateShape(W,I);else{const it=[],gt=[];for(let ft=0;ft<g;ft++){const Lt=ft/g,St=p*Math.cos(Lt*Math.PI/2),ee=m*Math.sin(Lt*Math.PI/2)+v;for(let zt=0,ue=W.length;zt<ue;zt++){const pe=K(W[zt],Y[zt],ee);Xt(pe.x,pe.y,-St),Lt===0&&it.push(pe)}for(let zt=0,ue=N;zt<ue;zt++){const pe=I[zt];st=nt[zt];const be=[];for(let O=0,We=pe.length;O<We;O++){const ce=K(pe[O],st[O],ee);Xt(ce.x,ce.y,-St),Lt===0&&be.push(ce)}Lt===0&&gt.push(be)}}Yt=ui.triangulateShape(it,gt)}const Z=Yt.length,wt=m+v;for(let it=0;it<H;it++){const gt=u?K(P[it],Pt[it],wt):P[it];M?(y.copy(E.normals[0]).multiplyScalar(gt.x),R.copy(E.binormals[0]).multiplyScalar(gt.y),T.copy(b[0]).add(y).add(R),Xt(T.x,T.y,T.z)):Xt(gt.x,gt.y,0)}for(let it=1;it<=h;it++)for(let gt=0;gt<H;gt++){const ft=u?K(P[gt],Pt[gt],wt):P[gt];M?(y.copy(E.normals[it]).multiplyScalar(ft.x),R.copy(E.binormals[it]).multiplyScalar(ft.y),T.copy(b[it]).add(y).add(R),Xt(T.x,T.y,T.z)):Xt(ft.x,ft.y,d/h*it)}for(let it=g-1;it>=0;it--){const gt=it/g,ft=p*Math.cos(gt*Math.PI/2),Lt=m*Math.sin(gt*Math.PI/2)+v;for(let St=0,ee=W.length;St<ee;St++){const zt=K(W[St],Y[St],Lt);Xt(zt.x,zt.y,d+ft)}for(let St=0,ee=I.length;St<ee;St++){const zt=I[St];st=nt[St];for(let ue=0,pe=zt.length;ue<pe;ue++){const be=K(zt[ue],st[ue],Lt);M?Xt(be.x,be.y+b[h-1].y,b[h-1].x+ft):Xt(be.x,be.y,d+ft)}}}kt(),Wt();function kt(){const it=s.length/3;if(u){let gt=0,ft=H*gt;for(let Lt=0;Lt<Z;Lt++){const St=Yt[Lt];Ie(St[2]+ft,St[1]+ft,St[0]+ft)}gt=h+g*2,ft=H*gt;for(let Lt=0;Lt<Z;Lt++){const St=Yt[Lt];Ie(St[0]+ft,St[1]+ft,St[2]+ft)}}else{for(let gt=0;gt<Z;gt++){const ft=Yt[gt];Ie(ft[2],ft[1],ft[0])}for(let gt=0;gt<Z;gt++){const ft=Yt[gt];Ie(ft[0]+H*h,ft[1]+H*h,ft[2]+H*h)}}n.addGroup(it,s.length/3-it,0)}function Wt(){const it=s.length/3;let gt=0;Et(W,gt),gt+=W.length;for(let ft=0,Lt=I.length;ft<Lt;ft++){const St=I[ft];Et(St,gt),gt+=St.length}n.addGroup(it,s.length/3-it,1)}function Et(it,gt){let ft=it.length;for(;--ft>=0;){const Lt=ft;let St=ft-1;St<0&&(St=it.length-1);for(let ee=0,zt=h+g*2;ee<zt;ee++){const ue=H*ee,pe=H*(ee+1),be=gt+Lt+ue,O=gt+St+ue,We=gt+St+pe,ce=gt+Lt+pe;Kt(be,O,We,ce)}}}function Xt(it,gt,ft){l.push(it),l.push(gt),l.push(ft)}function Ie(it,gt,ft){oe(it),oe(gt),oe(ft);const Lt=s.length/3,St=x.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);de(St[0]),de(St[1]),de(St[2])}function Kt(it,gt,ft,Lt){oe(it),oe(gt),oe(Lt),oe(gt),oe(ft),oe(Lt);const St=s.length/3,ee=x.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);de(ee[0]),de(ee[1]),de(ee[3]),de(ee[1]),de(ee[2]),de(ee[3])}function oe(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function de(it){a.push(it.x),a.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tu(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,o=t.shapes.length;a<o;a++){const r=e[t.shapes[a]];n.push(r)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new Nl(n,t.options)}}const Eu={generateTopUV:function(i,t,e,n,s){const a=t[e*3],o=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(a,o),new ht(r,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,a){const o=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],v=t[a*3],g=t[a*3+1],f=t[a*3+2];return Math.abs(r-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-d),new ht(u,1-m),new ht(v,1-f)]:[new ht(r,1-l),new ht(h,1-d),new ht(p,1-m),new ht(g,1-f)]}};function Tu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wo extends kl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wo(t.radius,t.detail)}}class ln extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,d=t/r,u=e/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){const x=f*u-o;for(let b=0;b<c;b++){const M=b*d-a;m.push(M,-x,0),v.push(0,0,1),g.push(b/r),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<r;x++){const b=x+c*f,M=x+c*(f+1),E=x+1+c*(f+1),R=x+1+c*f;p.push(b,M,R),p.push(M,E,R)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Eo extends De{constructor(t=.5,e=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,p=new L,m=new ht;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const f=a+g/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){const g=v*(n+1);for(let f=0;f<n;f++){const x=f+g,b=x,M=x+n+1,E=x+n+2,R=x+1;r.push(b,M,R),r.push(M,E,R)}}this.setIndex(r),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ul extends De{constructor(t=new So([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],a=[],o=[];let r=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(r,l,h),r+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(o,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let p=u.shape;const m=u.holes;ui.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=m.length;g<f;g++){const x=m[g];ui.isClockWise(x)===!0&&(m[g]=x.reverse())}const v=ui.triangulateShape(p,m);for(let g=0,f=m.length;g<f;g++){const x=m[g];p=p.concat(x)}for(let g=0,f=p.length;g<f;g++){const x=p[g];s.push(x.x,x.y,0),a.push(0,0,1),o.push(x.x,x.y)}for(let g=0,f=v.length;g<f;g++){const x=v[g],b=x[0]+d,M=x[1]+d,E=x[2]+d;n.push(b,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Au(e,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}return new Ul(n,t.curveSegments)}}function Au(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Nn extends De{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new L,u=new L,p=[],m=[],v=[],g=[];for(let f=0;f<=n;f++){const x=[],b=f/n,M=o+b*r,E=t*Math.cos(M),R=Math.sqrt(t*t-E*E);let y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const D=T/e,P=s+D*a;d.x=-R*Math.cos(P),d.y=E,d.z=R*Math.sin(P),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(D+y,1-b),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const b=h[f][x+1],M=h[f][x],E=h[f+1][x],R=h[f+1][x+1];(f!==0||o>0)&&p.push(b,M,R),(f!==n-1||l<Math.PI)&&p.push(M,E,R)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class go extends De{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,o=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:o,thetaLength:r},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new L,p=new L,m=new L;for(let v=0;v<=n;v++){const g=o+v/n*r;for(let f=0;f<=s;f++){const x=f/s*a;p.x=(t+e*Math.cos(g))*Math.cos(x),p.y=(t+e*Math.cos(g))*Math.sin(x),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const f=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(f,x,M),l.push(x,b,M)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Bc(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bc(s[0])){const a=[];for(let o=0,r=s.length;o<r;o++)a[o]=s[o].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=ws(i[e]);for(const s in n)t[s]=n[s]}return t}function Bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ru(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function m0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Cu={clone:ws,merge:Sn};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ku extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ae extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Du extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Iu extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class To extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Nu extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const cr=new Pe,Hc=new L,Gc=new L;class g0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cr,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,o=s?s.z/a.x:1,r=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===ea||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),e.multiply(cr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ga=new L,Va=new Es,qn=new L;class x0 extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Va,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ga,Va,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Si=new L,Vc=new ht,Wc=new ht;class Fn extends x0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Wc),e.subVectors(Wc,Vc)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Uu extends g0{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}}class Yi extends To{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class v0 extends x0{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ou extends g0{constructor(){super(new v0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class io extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Fu extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const fs=-90,ps=1;class hl extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(fs,ps,t,e);s.layers=this.layers,this.add(s);const a=new Fn(fs,ps,t,e);a.layers=this.layers,this.add(a);const o=new Fn(fs,ps,t,e);o.layers=this.layers,this.add(o);const r=new Fn(fs,ps,t,e);r.layers=this.layers,this.add(r);const l=new Fn(fs,ps,t,e);l.layers=this.layers,this.add(l);const c=new Fn(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class zu extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Xc(i,t,e,n){const s=Bu(n);switch(e){case Gh:return i*t;case Wh:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cr:case Pr:return Math.max(i,16)*Math.max(t,8)/4;case Rr:case Lr:return Math.max(i,8)*Math.max(t,8)/2;case kr:case Dr:case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case oo:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Br:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $r:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jr:case Qr:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bu(i){switch(i){case Dn:case Fh:return{byteLength:1,components:1};case ta:case zh:case ni:return{byteLength:2,components:1};case yl:case bl:return{byteLength:2,components:4};case ei:case Ml:case Zn:return{byteLength:4,components:1};case Bh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);function M0(){let i=null,t=!1,e=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),e(a,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Hu(i){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,r),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){const m=d[u],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){const v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vu=`#ifdef USE_ALPHAHASH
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
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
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
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,If=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,Bf=`uniform sampler2D dfgLUT;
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
}`,Hf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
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
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform float backgroundBlurriness;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Gu,alphahash_pars_fragment:Vu,alphamap_fragment:Wu,alphamap_pars_fragment:Xu,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:ju,beginnormal_vertex:Qu,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:of,clipping_planes_vertex:rf,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:hf,color_vertex:df,common:uf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:xf,colorspace_fragment:vf,colorspace_pars_fragment:Mf,envmap_fragment:yf,envmap_common_pars_fragment:bf,envmap_pars_fragment:_f,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:If,envmap_vertex:wf,fog_vertex:Ef,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Lf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:kf,lights_pars_begin:Df,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Of,lights_phong_pars_fragment:Ff,lights_physical_fragment:zf,lights_physical_pars_fragment:Bf,lights_fragment_begin:Hf,lights_fragment_maps:Gf,lights_fragment_end:Vf,lightprobes_pars_fragment:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:$f,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:tp,morphinstance_vertex:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:rp,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:hp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:bp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Lp,skinnormal_vertex:Pp,specularmap_fragment:kp,specularmap_pars_fragment:Dp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Np,transmission_fragment:Up,transmission_pars_fragment:Op,uv_pars_fragment:Fp,uv_pars_vertex:zp,uv_vertex:Bp,worldpos_vertex:Hp,background_vert:Gp,background_frag:Vp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:qp,cube_frag:Yp,depth_vert:$p,depth_frag:Kp,distance_vert:Zp,distance_frag:Jp,equirect_vert:jp,equirect_frag:Qp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:rm,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:hm,meshphong_frag:dm,meshphysical_vert:um,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:xm,shadow_vert:vm,shadow_frag:Mm,sprite_vert:ym,sprite_frag:bm},Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Kn={basic:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Sn([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Sn([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Sn([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Sn([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Kn.physical={uniforms:Sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Wa={r:0,b:0,g:0},_m=new Pe,y0=new jt;y0.set(-1,0,0,0,1,0,0,0,1);function Sm(i,t,e,n,s,a){const o=new Qt(0);let r=s===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const M=x.backgroundBlurriness>0;b=t.get(b,M)}return b}function m(x){let b=!1;const M=p(x);M===null?g(o,r):M&&M.isColor&&(g(M,1),b=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,b){const M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new ut(new re(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:ws(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y0),c.material.toneMapped=ve.getTransfer(M.colorSpace)!==we,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new ln(2,2),new gi({name:"BackgroundMaterial",uniforms:ws(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==we,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(Wa,m0(i)),e.buffers.color.setClear(Wa.r,Wa.g,Wa.b,b,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),r=b,g(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(x){r=x,g(o,r)},render:m,addToRenderList:v,dispose:f}}function wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(I,F,q,N,W){let K=!1;const H=d(I,N,q,F);a!==H&&(a=H,c(a.object)),K=p(I,N,q,W),K&&m(I,N,q,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(I,F,q,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,F,q,N){const W=N.wireframe===!0;let K=n[F.id];K===void 0&&(K={},n[F.id]=K);const H=I.isInstancedMesh===!0?I.id:0;let rt=K[H];rt===void 0&&(rt={},K[H]=rt);let Y=rt[q.id];Y===void 0&&(Y={},rt[q.id]=Y);let nt=Y[W];return nt===void 0&&(nt=u(l()),Y[W]=nt),nt}function u(I){const F=[],q=[],N=[];for(let W=0;W<e;W++)F[W]=0,q[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,F,q,N){const W=a.attributes,K=F.attributes;let H=0;const rt=q.getAttributes();for(const Y in rt)if(rt[Y].location>=0){const st=W[Y];let Pt=K[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Pt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Pt=I.instanceColor)),st===void 0||st.attribute!==Pt||Pt&&st.data!==Pt.data)return!0;H++}return a.attributesNum!==H||a.index!==N}function m(I,F,q,N){const W={},K=F.attributes;let H=0;const rt=q.getAttributes();for(const Y in rt)if(rt[Y].location>=0){let st=K[Y];st===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));const Pt={};Pt.attribute=st,st&&st.data&&(Pt.data=st.data),W[Y]=Pt,H++}a.attributes=W,a.attributesNum=H,a.index=N}function v(){const I=a.newAttributes;for(let F=0,q=I.length;F<q;F++)I[F]=0}function g(I){f(I,0)}function f(I,F){const q=a.newAttributes,N=a.enabledAttributes,W=a.attributeDivisors;q[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),W[I]!==F&&(i.vertexAttribDivisor(I,F),W[I]=F)}function x(){const I=a.newAttributes,F=a.enabledAttributes;for(let q=0,N=F.length;q<N;q++)F[q]!==I[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function b(I,F,q,N,W,K,H){H===!0?i.vertexAttribIPointer(I,F,q,W,K):i.vertexAttribPointer(I,F,q,N,W,K)}function M(I,F,q,N){v();const W=N.attributes,K=q.getAttributes(),H=F.defaultAttributeValues;for(const rt in K){const Y=K[rt];if(Y.location>=0){let nt=W[rt];if(nt===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){const st=nt.normalized,Pt=nt.itemSize,Yt=t.get(nt);if(Yt===void 0)continue;const Z=Yt.buffer,wt=Yt.type,kt=Yt.bytesPerElement,Wt=wt===i.INT||wt===i.UNSIGNED_INT||nt.gpuType===Ml;if(nt.isInterleavedBufferAttribute){const Et=nt.data,Xt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ie=nt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Kt=0;Kt<Y.locationSize;Kt++)f(Y.location+Kt,Et.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Kt=0;Kt<Y.locationSize;Kt++)g(Y.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Kt=0;Kt<Y.locationSize;Kt++)b(Y.location+Kt,Pt/Y.locationSize,wt,st,Xt*kt,(Ie+Pt/Y.locationSize*Kt)*kt,Wt)}else{if(nt.isInstancedBufferAttribute){for(let Et=0;Et<Y.locationSize;Et++)f(Y.location+Et,nt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Et=0;Et<Y.locationSize;Et++)g(Y.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<Y.locationSize;Et++)b(Y.location+Et,Pt/Y.locationSize,wt,st,Pt*kt,Pt/Y.locationSize*Et*kt,Wt)}}else if(H!==void 0){const st=H[rt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(Y.location,st);break;case 3:i.vertexAttrib3fv(Y.location,st);break;case 4:i.vertexAttrib4fv(Y.location,st);break;default:i.vertexAttrib1fv(Y.location,st)}}}}x()}function E(){D();for(const I in n){const F=n[I];for(const q in F){const N=F[q];for(const W in N){const K=N[W];for(const H in K)h(K[H].object),delete K[H];delete N[W]}}delete n[I]}}function R(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const q in F){const N=F[q];for(const W in N){const K=N[W];for(const H in K)h(K[H].object),delete K[H];delete N[W]}}delete n[I.id]}function y(I){for(const F in n){const q=n[F];for(const N in q){const W=q[N];if(W[I.id]===void 0)continue;const K=W[I.id];for(const H in K)h(K[H].object),delete K[H];delete W[I.id]}}}function T(I){for(const F in n){const q=n[F],N=I.isInstancedMesh===!0?I.id:0,W=q[N];if(W!==void 0){for(const K in W){const H=W[K];for(const rt in H)h(H[rt].object),delete H[rt];delete W[K]}delete q[N],Object.keys(q).length===0&&delete n[F]}}}function D(){P(),o=!0,a!==s&&(a=s,c(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Em(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function r(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r}function Tm(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(y){const T=y===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==Zn&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:R}}function Am(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new Ci,r=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||a&&!g)a?h(null):c();else{const x=a?0:n,b=x*4;let M=f.clippingState||null;l.value=M,M=h(m,u,b,p);for(let E=0;E!==b;++E)M[E]=e[E];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=p+v*4,x=u.matrixWorldInverse;r.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,M=p;b!==v;++b,M+=4)o.copy(d[b]).applyMatrix4(x,r),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Ol extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new s0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:gs});a.uniforms.tEquirect.value=e;const o=new ut(s,a),r=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Rn),new hl(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const qc=256,Rm=3,Cm=20,b0=256,_0=16,Lm=3,Pm=new L,km=new Qt;class xo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hl(1,10,null),this._boxMesh=new ut(new re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:o=256,position:r=Pm}=a,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(km));const g=new hl(n,s,h);return g.position.copy(r),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qc,bd(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===Qs?this._setSize(t.image.length===0?qc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Yc(t,!1,!1),n=Math.log2(t)-Rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dm(),this._integrationMaterial=Im());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/_0);for(let o=0;o<=n;o++){const r=xo.lodToRoughness(o,n);if(o>n-Lm)a.roughness.value=r,this._renderCube(t,o,this._integrationMaterial);else{const l=r>0?Math.log2(e)+.5*Math.log2(6/(b0*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function Yc(i,t,e){return new Ol(i,{minFilter:Pi,generateMipmaps:t,type:ni,colorSpace:lo,depthBuffer:e})}function la(i,t,e){return new gi({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:En,blending:gs,depthTest:!1,depthWrite:!1})}function Dm(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function Im(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_0}},`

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
	`)}function Nm(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function $c(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kc(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===ko||p===Do)if(t.has(u)){const m=t.get(u).texture;return r(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const v=new Ol(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),r(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,m=p===ko||p===Do,v=p===ys||p===Qs;if(m||v){let g=e.get(u);const f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function r(u,p){return p===ko?u.mapping=ys:p===Do&&(u.mapping=Qs),u}function l(u){let p=0;const m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function c(u){const p=u.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Om(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&eo("WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,t,e,n){const s={},a=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function r(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",r),delete s[m.id],o.unregister(m);const v=a.get(m);v&&(t.remove(v),a.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",r),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){const v=m.attributes;for(const g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(m){const v=m.index,g=m.attributes.position;let f=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,b=g.count>=65535?n0:e0,M=new b(Math.ceil(x/3)*6,1),E=M.array;if(v!==null){const y=v.array;f=v.version;for(let T=0,D=0;T<x;T+=3){const P=y[T+0],I=y[T+1],F=y[T+2];E[D++]=P,E[D++]=I,E[D++]=I,E[D++]=F,E[D++]=F,E[D++]=P}}else{f=g.version;for(let y=0,T=0;y<x;y+=3){const D=y+0,P=y+1,I=y+2;E[T++]=D,E[T++]=P,E[T++]=P,E[T++]=I,E[T++]=I,E[T++]=D}}M.version=f;const R=a.get(m);R&&t.remove(R),a.set(m,M)}function u(m){const v=a.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return a.get(m)}function p(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function zm(i,t,e){let n;function s(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,a,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,p);let v=0;for(let g=0;g<p;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new Fe;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(r);if(u===void 0||u.count!==d){let P=function(){T.dispose(),n.delete(r),r.removeEventListener("dispose",P)};var p=P;u!==void 0&&u.texture.dispose();const m=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],x=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let E=r.attributes.position.count*M,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const y=new Float32Array(E*R*4*d),T=new jh(y,E,R,d);T.type=Zn,T.needsUpdate=!0;const D=M*4;for(let I=0;I<d;I++){const F=f[I],q=x[I],N=b[I],W=E*R*4*I;for(let K=0;K<F.count;K++){const H=K*D;m===!0&&(s.fromBufferAttribute(F,K),y[W+H+0]=s.x,y[W+H+1]=s.y,y[W+H+2]=s.z,y[W+H+3]=0),v===!0&&(s.fromBufferAttribute(q,K),y[W+H+4]=s.x,y[W+H+5]=s.y,y[W+H+6]=s.z,y[W+H+7]=0),g===!0&&(s.fromBufferAttribute(N,K),y[W+H+8]=s.x,y[W+H+9]=s.y,y[W+H+10]=s.z,y[W+H+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new ht(E,R)},n.set(r,u),r.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Gm(i,t,e,n,s){let a=new WeakMap;function o(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function r(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const Vm={[Ph]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function Wm(i,t,e,n,s,a){const o=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const h=new De;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const d=new ku({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ut(h,d),p=new v0(-1,1,1,-1,0,1);let m=null,v=null,g=!1,f,x=null,b=[],M=!1;this.setSize=function(E,R){o.setSize(E,R),r!==null&&r.setSize(E,R),l!==null&&l.setSize(E,R);for(let y=0;y<b.length;y++){const T=b[y];T.setSize&&T.setSize(E,R)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;const R=o.width,y=o.height;b.length>0&&r===null&&(r=new jn(R,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new jn(R,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&b.some(D=>D.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new _s(R,y),a===!0&&(c.format=ki,c.type=bs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let D=0;D<b.length;D++){const P=b[D];P.setSize&&P.setSize(R,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,R){if(g||E.toneMapping===fi&&b.length===0)return!1;if(x=R,R!==null){const y=R.width,T=R.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(E,R){E.toneMapping=f,g=!0;let y=o,T=r;for(let D=0;D<b.length;D++){const P=b[D];P.enabled!==!1&&(P.render(E,T,y,R),P.needsSwap!==!1&&(y=T,T=T===r?l:r))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,d.defines={},ve.getTransfer(m)===we&&(d.defines.SRGB_TRANSFER="");const D=Vm[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(x),E.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const S0=new yn,w0=new _s(1,1),E0=new a0(1),T0=new jh,A0=new Ad,R0=new s0,Zc=[],Jc=[],jc=new Float32Array(16),Qc=new Float32Array(9),th=new Float32Array(4);function Rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Zc[s];if(a===void 0&&(a=new Float32Array(s),Zc[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;th.set(n),i.uniformMatrix2fv(this.addr,!1,th),Ze(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Qc.set(n),i.uniformMatrix3fv(this.addr,!1,Qc),Ze(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),Ze(e,n)}}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Ro(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ro(w0):a=S0,e.setTexture2D(t||a,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||A0,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ro(E0):a=R0,e.setTextureCube(t||a,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||T0,s)}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return $m;case 35674:return Km;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function dg(i,t){i.uniform1fv(this.addr,t)}function ug(i,t){const e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){const e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){const e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){const e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){const e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){const e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function Tg(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);Ke(n,a)||(i.uniform1iv(this.addr,a),Ze(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ro(w0):o=S0;for(let r=0;r!==s;++r)e.setTexture2D(t[r]||o,a[r])}function Ag(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);Ke(n,a)||(i.uniform1iv(this.addr,a),Ze(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||A0,a[o])}function Rg(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);Ke(n,a)||(i.uniform1iv(this.addr,a),Ze(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ro(E0):o=R0;for(let r=0;r!==s;++r)e.setTextureCube(t[r]||o,a[r])}function Cg(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);Ke(n,a)||(i.uniform1iv(this.addr,a),Ze(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||T0,a[o])}function Lg(i){switch(i){case 5126:return dg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return _g;case 36294:return Sg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}}class Dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const hr=/(\w+)(\])?(\[|\.)?/g;function eh(i,t){i.seq.push(t),i.map[t.id]=t}function Ig(i,t,e){const n=i.name,s=n.length;for(hr.lastIndex=0;;){const a=hr.exec(n),o=hr.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){eh(e,c===void 0?new Pg(r,i,t):new kg(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new Dg(r),eh(e,d)),e=d}}}class so{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=t.getActiveUniform(e,o),l=t.getUniformLocation(e,r.name);Ig(r,l,this)}const s=[],a=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function nh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ng=37297;let Ug=0;function Og(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const ih=new jt;function Fg(i){ve._getMatrix(ih,ve.workingColorSpace,i);const t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+Og(i.getShaderSource(t),r)}else return a}function zg(i,t){const e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bg={[Ph]:"Linear",[kh]:"Reinhard",[Dh]:"Cineon",[vl]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Ih]:"Custom"};function Hg(i,t){const e=Bg[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xa=new L;function Gg(){ve.getLuminanceCoefficients(Xa);const i=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function Xs(i){return i!==""}function ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(qg,Yg)}function Yg(i,t){const e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dl(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace($g,Kg)}function Kg(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function lh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Zg={[qs]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jg={[Qs]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t1={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function n1(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Jg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(e),d=e1(e),u=Vg(e),p=Wg(a),m=s.createProgram();let v,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),g.length>0&&(g+=`
`)):(v=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?se.tonemapping_pars_fragment:"",e.toneMapping!==fi?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,zg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=dl(o),o=ah(o,e),o=oh(o,e),r=dl(r),r=ah(r,e),r=oh(r,e),o=rh(o),r=rh(r),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=f+v+o,b=f+g+r,M=nh(s,s.VERTEX_SHADER,x),E=nh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(E)||"",N=I.trim(),W=F.trim(),K=q.trim();let H=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{const Y=sh(s,M,"vertex"),nt=sh(s,E,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+Y+`
`+nt)}else N!==""?Zt("WebGLProgram: Program Info Log:",N):(W===""||K==="")&&(rt=!1);rt&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:W,prefix:v},fragmentShader:{log:K,prefix:g}})}s.deleteShader(M),s.deleteShader(E),y=new so(s,m),T=Xg(s,m)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Ng)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let i1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a1(t),e.set(t,n)),n}}class a1{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}}function o1(i){return i===Ki||i===oo||i===ro}function r1(i,t,e,n,s,a){const o=new Qh,r=new s1,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,T,D,P,I,F){const q=P.fog,N=I.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||W,K),rt=u[y.type];let Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));const nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=nt!==void 0?nt.length:0;let Pt=0;N.morphAttributes.position!==void 0&&(Pt=1),N.morphAttributes.normal!==void 0&&(Pt=2),N.morphAttributes.color!==void 0&&(Pt=3);let Yt,Z,wt,kt;if(rt){const At=Kn[rt];Yt=At.vertexShader,Z=At.fragmentShader}else{Yt=y.vertexShader,Z=y.fragmentShader;const At=r.getVertexShaderStage(y),Se=r.getFragmentShaderStage(y);r.update(y,At,Se),wt=At.id,kt=Se.id}const Wt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Xt=I.isInstancedMesh===!0,Ie=I.isBatchedMesh===!0,Kt=!!y.map,oe=!!y.matcap,de=!!H,it=de&&H.isPMREMTexture===!0,gt=!!y.aoMap,ft=!!y.lightMap,Lt=!!y.bumpMap&&y.wireframe===!1,St=!!y.normalMap,ee=!!y.displacementMap,zt=!!y.emissiveMap,ue=!!y.metalnessMap,pe=!!y.roughnessMap,be=y.anisotropy>0,O=y.clearcoat>0,We=y.diffuseRoughness>0,ce=y.dispersion>0,Ce=y.retroreflectivity>0,yt=y.iridescence>0,He=y.sheen>0,qt=y.transmission>0,Jt=be&&!!y.anisotropyMap,C=O&&!!y.clearcoatMap,w=O&&!!y.clearcoatNormalMap,G=O&&!!y.clearcoatRoughnessMap,lt=We&&!!y.diffuseRoughnessMap,et=yt&&!!y.iridescenceMap,pt=yt&&!!y.iridescenceThicknessMap,bt=He&&!!y.sheenColorMap,J=He&&!!y.sheenRoughnessMap,j=!!y.specularMap,xt=!!y.specularColorMap,k=!!y.specularIntensityMap,Q=qt&&!!y.transmissionMap,$=qt&&!!y.thicknessMap,vt=!!y.gradientMap,dt=!!y.alphaMap,mt=y.alphaTest>0,Ht=!!y.alphaHash,ie=!!y.extensions;let ct=fi;y.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ct=i.toneMapping);const Vt=it?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ne={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Yt,fragmentShader:Z,defines:y.defines,customVertexShaderID:wt,customFragmentShaderID:kt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Ie,batchingColor:Ie&&I._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&I.instanceColor!==null,instancingMorph:Xt&&I.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:oe,envMap:de,envMapMode:de&&H.mapping,envMapPMREM:it,envMapMaxLod:it?Vt.length-1:null,envMapSize:it?Vt[0].width:null,aoMap:gt,lightMap:ft,bumpMap:Lt,normalMap:St,displacementMap:ee,emissiveMap:zt,normalMapObjectSpace:St&&y.normalMapType===cd,normalMapTangentSpace:St&&y.normalMapType===sl,packedNormalMap:St&&y.normalMapType===sl&&o1(y.normalMap.format),metalnessMap:ue,roughnessMap:pe,anisotropy:be,anisotropyMap:Jt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:We,diffuseRoughnessMap:lt,dispersion:ce,retroreflection:Ce,iridescence:yt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:He,sheenColorMap:bt,sheenRoughnessMap:J,specularMap:j,specularColorMap:xt,specularIntensityMap:k,transmission:qt,transmissionMap:Q,thicknessMap:$,gradientMap:vt,opaque:y.transparent===!1&&y.blending===xs&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Ht,combine:y.combine,mapUv:Kt&&p(y.map.channel),aoMapUv:gt&&p(y.aoMap.channel),lightMapUv:ft&&p(y.lightMap.channel),bumpMapUv:Lt&&p(y.bumpMap.channel),normalMapUv:St&&p(y.normalMap.channel),displacementMapUv:ee&&p(y.displacementMap.channel),emissiveMapUv:zt&&p(y.emissiveMap.channel),metalnessMapUv:ue&&p(y.metalnessMap.channel),roughnessMapUv:pe&&p(y.roughnessMap.channel),anisotropyMapUv:Jt&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(y.sheenRoughnessMap.channel),specularMapUv:j&&p(y.specularMap.channel),specularColorMapUv:xt&&p(y.specularColorMap.channel),specularIntensityMapUv:k&&p(y.specularIntensityMap.channel),transmissionMapUv:Q&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:dt&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||be),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Kt||dt),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(At=>At.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ie&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&y.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function v(y){const T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)T.push(D),T.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(g(T,y),f(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function f(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){const T=u[y.type];let D;if(T){const P=Kn[T];D=Cu.clone(P.uniforms)}else D=y.uniforms;return D}function b(y,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new n1(i,T,y,s),c.push(D),h.set(T,D)),D}function M(y){if(--y.usedTimes===0){const T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){r.remove(y)}function R(){r.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:R}}function l1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function c1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function r(u,p,m,v,g,f){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:f},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=m,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=f),t++,x}function l(u,p,m,v,g,f,x){x.reversedDepth===!0&&(g=-g);const b=r(u,p,m,v,g,f);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,p,m,v,g,f){const x=r(u,p,m,v,g,f);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||c1),n.length>1&&n.sort(p||ch),s.length>1&&s.sort(p||ch)}function d(){for(let u=t,p=i.length;u<p;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function h1(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new hh,i.set(n,[o])):s>=a.length?(o=new hh,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Qt};break;case"SpotLight":e={position:new L,direction:new L,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function u1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f1=0;function p1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m1(i){const t=new d1,e=u1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,a=new Pe,o=new Pe;function r(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,x=0,b=0,M=0,E=0,R=0,y=0,T=0,D=0,P=0;c.sort(p1);for(let F=0,q=c.length;F<q;F++){const N=c[F],W=N.color,K=N.intensity,H=N.distance;let rt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ki?rt=N.shadow.map.texture:rt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*K,d+=W.g*K,u+=W.b*K;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],K);P++}else if(N.isSunLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[m]=st,n.sunShadowMap[m]=rt;const Pt=nt.getViewportCount();for(let Yt=0;Yt<Pt;Yt++)n.sunShadowMatrix[v+Yt]=nt.getMatrix(Yt),n.sunShadowCascade[v+Yt]=nt._cascadeData[Yt];v+=Pt,m++}n.sun[p]=Y,p++}else if(N.isDirectionalLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[g]=st,n.directionalShadowMap[g]=rt,n.directionalShadowMatrix[g]=N.shadow.matrix,E++}n.directional[g]=Y,g++}else if(N.isSpotLight){const Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(W).multiplyScalar(K),Y.distance=H,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[x]=Y;const nt=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,nt.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[x]=nt.matrix,N.castShadow){const st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=rt,y++}x++}else if(N.isRectAreaLight){const Y=t.get(N);Y.color.copy(W).multiplyScalar(K),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=Y,b++}else if(N.isPointLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[f]=st,n.pointShadowMap[f]=rt,n.pointShadowMatrix[f]=N.shadow.matrix,R++}n.point[f]=Y,f++}else if(N.isHemisphereLight){const Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(K),Y.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[M]=Y,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==f||I.spotLength!==x||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==R||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,I.sunLength=p,I.directionalLength=g,I.pointLength=f,I.spotLength=x,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=R,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=P,n.version=f1++)}function l(c,h){let d=0,u=0,p=0,m=0,v=0,g=0;const f=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){const M=c[x];if(M.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),d++}else if(M.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(M.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),m++}else if(M.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),a.copy(M.matrixWorld),a.premultiply(f),o.extractRotation(a),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:r,setupView:l,state:n}}function dh(i){const t=new m1(i),e=[],n=[],s=[];function a(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function r(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function g1(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new dh(i),t.set(s,[r])):a>=o.length?(r=new dh(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,M1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],y1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],uh=new Pe,Fs=new L,dr=new L;function b1(i,t,e){let n=new na;const s=new ht,a=new ht,o=new Fe,r=new Du,l=new Iu,c={},h=e.maxTextureSize,d={[mi]:En,[En]:mi,[sn]:sn},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ut(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let f=this.type;this.render=function(R,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===B0&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=f!==this.type;q&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=R.length;N<W;N++){const K=R[N],H=K.shadow;if(H===void 0){Zt("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const rt=H.getFrameExtents();s.multiply(rt),a.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/rt.x),s.x=a.x*rt.x,H.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/rt.y),s.y=a.y*rt.y,H.mapSize.y=a.y));const Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vs){if(K.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jn(s.x,s.y,{format:Ki,type:ni,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new _s(s.x,s.y,Zn),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Di,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un}else K.isPointLight?(H.map=new Ol(s.x),H.map.depthTexture=new a0(s.x,ei)):(H.map=new jn(s.x,s.y),H.map.depthTexture=new _s(s.x,s.y,ei)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Di,this.type===qs?(H.map.depthTexture.compareFunction=Y?qh:Xh,H.map.depthTexture.minFilter=Rn,H.map.depthTexture.magFilter=Rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,T);const st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Pt=0;Pt<nt;Pt++){const Yt=H.getCamera(Pt);if(K.isPointLight){const Z=H.camera,wt=H.matrix,kt=K.distance||Z.far;kt!==Z.far&&(Z.far=kt,Z.updateProjectionMatrix()),Fs.setFromMatrixPosition(K.matrixWorld),Z.position.copy(Fs),dr.copy(Z.position),dr.add(M1[Pt]),Z.up.copy(y1[Pt]),Z.lookAt(dr),Z.updateMatrixWorld(),wt.makeTranslation(-Fs.x,-Fs.y,-Fs.z),uh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(uh,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(H.map),i.clear());const Z=H.getViewport(Pt);o.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),F.viewport(o)}n=H.getFrustum(Pt),M(y,T,Yt,K,st,this.type)}H.isPointLightShadow!==!0&&this.type===Vs&&x(H,T),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,I)};function x(R,y){const T=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new jn(s.x,s.y,{format:Ki,type:ni}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(y,null,T,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(y,null,T,p,v,null)}function b(R,y,T,D){let P=null;const I=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)P=I;else if(P=T.isPointLight===!0?l:r,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const F=P.uuid,q=y.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let W=N[q];W===void 0&&(W=P.clone(),N[q]=W,y.addEventListener("dispose",E)),P=W}if(P.visible=y.visible,P.wireframe=y.wireframe,D===Vs?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:d[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=i.properties.get(P);F.light=T}return P}function M(R,y,T,D,P,I){if(R.visible===!1)return;if(R.layers.test(P)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===Vs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);const N=t.update(R),W=R.material;if(Array.isArray(W)){const K=N.groups;for(let H=0,rt=K.length;H<rt;H++){const Y=K[H],nt=W[Y.materialIndex];if(nt&&nt.visible){const st=b(R,nt,D,I);R.onBeforeShadow(i,R,y,T,N,st,Y),i.renderBufferDirect(T,null,N,st,R,Y),R.onAfterShadow(i,R,y,T,N,st,Y)}}}else if(W.visible){const K=b(R,W,D,I);R.onBeforeShadow(i,R,y,T,N,K,null),i.renderBufferDirect(T,null,N,K,R,null),R.onAfterShadow(i,R,y,T,N,K,null)}}const q=R.children;for(let N=0,W=q.length;N<W;N++)M(q[N],y,T,D,P,I)}function E(R){R.target.removeEventListener("dispose",E);for(const T in c){const D=c[T],P=R.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function _1(i,t){function e(){let k=!1;const Q=new Fe;let $=null;const vt=new Fe(0,0,0,0);return{setMask:function(dt){$!==dt&&!k&&(i.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){k=dt},setClear:function(dt,mt,Ht,ie,ct){ct===!0&&(dt*=ie,mt*=ie,Ht*=ie),Q.set(dt,mt,Ht,ie),vt.equals(Q)===!1&&(i.clearColor(dt,mt,Ht,ie),vt.copy(Q))},reset:function(){k=!1,$=null,vt.set(-1,0,0,0)}}}function n(){let k=!1,Q=!1,$=null,vt=null,dt=null;return{setReversed:function(mt){if(Q!==mt){const Ht=t.get("EXT_clip_control");mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Q=mt;const ie=dt;dt=null,this.setClear(ie)}},getReversed:function(){return Q},setTest:function(mt){mt?Et(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!k&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(Q&&(mt=Md[mt]),vt!==mt){switch(mt){case yr:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Sr:i.depthFunc(i.EQUAL);break;case wr:i.depthFunc(i.GEQUAL);break;case Er:i.depthFunc(i.GREATER);break;case Tr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=mt}},setLocked:function(mt){k=mt},setClear:function(mt){dt!==mt&&(dt=mt,Q&&(mt=1-mt),i.clearDepth(mt))},reset:function(){k=!1,$=null,vt=null,dt=null,Q=!1}}}function s(){let k=!1,Q=null,$=null,vt=null,dt=null,mt=null,Ht=null,ie=null,ct=null;return{setTest:function(Vt){k||(Vt?Et(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Vt){Q!==Vt&&!k&&(i.stencilMask(Vt),Q=Vt)},setFunc:function(Vt,ne,At){($!==Vt||vt!==ne||dt!==At)&&(i.stencilFunc(Vt,ne,At),$=Vt,vt=ne,dt=At)},setOp:function(Vt,ne,At){(mt!==Vt||Ht!==ne||ie!==At)&&(i.stencilOp(Vt,ne,At),mt=Vt,Ht=ne,ie=At)},setLocked:function(Vt){k=Vt},setClear:function(Vt){ct!==Vt&&(i.clearStencil(Vt),ct=Vt)},reset:function(){k=!1,Q=null,$=null,vt=null,dt=null,mt=null,Ht=null,ie=null,ct=null}}}const a=new e,o=new n,r=new s;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,m=[],v=null,g=!1,f=null,x=null,b=null,M=null,E=null,R=null,y=null,T=new Qt(0,0,0),D=0,P=!1,I=null,F=null,q=null,N=null,W=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,rt=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=rt>=1):Y.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=rt>=2);let nt=null,st={};const Pt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),Z=new Fe().fromArray(Pt),wt=new Fe().fromArray(Yt);function kt(k,Q,$,vt){const dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(k,mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<$;Ht++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Q+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}const Wt={};Wt[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Et(i.DEPTH_TEST),o.setFunc(js),Lt(!1),St(sc),Et(i.CULL_FACE),gt(gs);function Et(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Xt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ie(k,Q){return u[k]!==Q?(i.bindFramebuffer(k,Q),u[k]=Q,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Kt(k,Q){let $=m,vt=!1;if(k){$=p.get(Q),$===void 0&&($=[],p.set(Q,$));const dt=k.textures;if($.length!==dt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ht=dt.length;mt<Ht;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=dt.length,vt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,vt=!0);vt&&i.drawBuffers($)}function oe(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const de={[ms]:i.FUNC_ADD,[G0]:i.FUNC_SUBTRACT,[V0]:i.FUNC_REVERSE_SUBTRACT};de[W0]=i.MIN,de[X0]=i.MAX;const it={[q0]:i.ZERO,[Y0]:i.ONE,[$0]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[Z0]:i.DST_ALPHA,[K0]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Q0]:i.ONE_MINUS_DST_COLOR,[J0]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(k,Q,$,vt,dt,mt,Ht,ie,ct,Vt){if(k===gs){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(Et(i.BLEND),g=!0),k!==H0){if(k!==f||Vt!==P){if((x!==ms||E!==ms)&&(i.blendEquation(i.FUNC_ADD),x=ms,E=ms),Vt)switch(k){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",k);break}else switch(k){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",k);break}b=null,M=null,R=null,y=null,T.set(0,0,0),D=0,f=k,P=Vt}return}dt=dt||Q,mt=mt||$,Ht=Ht||vt,(Q!==x||dt!==E)&&(i.blendEquationSeparate(de[Q],de[dt]),x=Q,E=dt),($!==b||vt!==M||mt!==R||Ht!==y)&&(i.blendFuncSeparate(it[$],it[vt],it[mt],it[Ht]),b=$,M=vt,R=mt,y=Ht),(ie.equals(T)===!1||ct!==D)&&(i.blendColor(ie.r,ie.g,ie.b,ct),T.copy(ie),D=ct),f=k,P=!1}function ft(k,Q){k.side===sn?Xt(i.CULL_FACE):Et(i.CULL_FACE);let $=k.side===En;Q&&($=!$),Lt($),k.blending===xs&&k.transparent===!1?gt(gs):gt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),a.setMask(k.colorWrite);const vt=k.stencilWrite;r.setTest(vt),vt&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function St(k){k!==F0?(Et(i.CULL_FACE),k!==F&&(k===sc?i.cullFace(i.BACK):k===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),F=k}function ee(k){k!==q&&(H&&i.lineWidth(k),q=k)}function zt(k,Q,$){k?(Et(i.POLYGON_OFFSET_FILL),(N!==Q||W!==$)&&(N=Q,W=$,o.getReversed()&&(Q=-Q,$=-$),i.polygonOffset(Q,$))):Xt(i.POLYGON_OFFSET_FILL)}function ue(k){k?Et(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function pe(k){k===void 0&&(k=i.TEXTURE0+K-1),nt!==k&&(i.activeTexture(k),nt=k)}function be(k,Q,$){$===void 0&&(nt===null?$=i.TEXTURE0+K-1:$=nt);let vt=st[$];vt===void 0&&(vt={type:void 0,texture:void 0},st[$]=vt),(vt.type!==k||vt.texture!==Q)&&(nt!==$&&(i.activeTexture($),nt=$),i.bindTexture(k,Q||Wt[k]),vt.type=k,vt.texture=Q)}function O(){const k=st[nt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(k){ye("WebGLState:",k)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(k){ye("WebGLState:",k)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(k){ye("WebGLState:",k)}}function yt(){try{i.texSubImage3D(...arguments)}catch(k){ye("WebGLState:",k)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ye("WebGLState:",k)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ye("WebGLState:",k)}}function Jt(){try{i.texStorage2D(...arguments)}catch(k){ye("WebGLState:",k)}}function C(){try{i.texStorage3D(...arguments)}catch(k){ye("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){ye("WebGLState:",k)}}function G(){try{i.texImage3D(...arguments)}catch(k){ye("WebGLState:",k)}}function lt(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function et(k,Q){d[k]!==Q&&(i.pixelStorei(k,Q),d[k]=Q)}function pt(k){Z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function bt(k){wt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),wt.copy(k))}function J(k,Q){let $=c.get(Q);$===void 0&&($=new WeakMap,c.set(Q,$));let vt=$.get(k);vt===void 0&&(vt=i.getUniformBlockIndex(Q,k.name),i.uniformBlockBinding(Q,vt,vt),$.set(k,vt))}function j(k,Q,$){const dt=c.get(Q).get(k);l[dt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,$),l[dt]=$)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,st={},u={},l={},p=new WeakMap,m=[],v=null,g=!1,f=null,x=null,b=null,M=null,E=null,R=null,y=null,T=new Qt(0,0,0),D=0,P=!1,I=null,F=null,q=null,N=null,W=null,Z.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:Et,disable:Xt,bindFramebuffer:Ie,drawBuffers:Kt,useProgram:oe,setBlending:gt,setMaterial:ft,setFlipSided:Lt,setCullFace:St,setLineWidth:ee,setPolygonOffset:zt,setScissorTest:ue,activeTexture:pe,bindTexture:be,unbindTexture:O,compressedTexImage2D:We,compressedTexImage3D:ce,texImage2D:w,texImage3D:G,pixelStorei:et,getParameter:lt,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Jt,texStorage3D:C,texSubImage2D:Ce,texSubImage3D:yt,compressedTexSubImage2D:He,compressedTexSubImage3D:qt,scissor:pt,viewport:bt,reset:xt}}function S1(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set;let u;const p=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,w){return g?new OffscreenCanvas(C,w):ho("canvas")}function x(C,w,G){let lt=1;const et=Jt(C);if((et.width>G||et.height>G)&&(lt=G/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pt=Math.floor(lt*et.width),bt=Math.floor(lt*et.height);u===void 0&&(u=f(pt,bt));const J=w?f(pt,bt):u;return J.width=pt,J.height=bt,J.getContext("2d").drawImage(C,0,0,pt,bt),Zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+bt+")."),J}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function b(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,w,G,lt,et,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;lt&&(bt=t.get("EXT_texture_norm16"),bt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&bt&&(J=bt.R16_EXT),G===i.SHORT&&bt&&(J=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),w===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&bt&&(J=bt.RG16_EXT),G===i.SHORT&&bt&&(J=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&bt&&(J=bt.RGB16_EXT),G===i.SHORT&&bt&&(J=bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){const j=pt?co:ve.getTransfer(et);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=j===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&bt&&(J=bt.RGBA16_EXT),G===i.SHORT&&bt&&(J=bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,w){let G;return C?w===null||w===ei||w===bs?G=i.DEPTH24_STENCIL8:w===Zn?G=i.DEPTH32F_STENCIL8:w===ta&&(G=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===bs?G=i.DEPTH_COMPONENT24:w===Zn?G=i.DEPTH_COMPONENT32F:w===ta&&(G=i.DEPTH_COMPONENT16),G}function T(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Rn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function D(C){const w=new WeakRef(C);n.get(C).__ref=w,m.add(w),v.register(C,w,w)}function P(C){const w=n.get(C).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function I(C){q(C.target)}function F(C){N(C.target)}function q(C){C.removeEventListener("dispose",I),P(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",F),P(C),rt(C)}function W(){for(const C of m){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):q(w))}m.clear(),d.clear()}function K(C){const w=n.get(C);if(w.__webglInit===void 0)return;const G=C.source,lt=p.get(G);if(lt){const et=lt[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(C),Object.keys(lt).length===0&&p.delete(G)}n.remove(C)}function H(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const G=C.source,lt=p.get(G);delete lt[w.__cacheKey],o.memory.textures--}function rt(C){const w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&q(G),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let pt=0;pt<w.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const lt=C.textures;for(let et=0,pt=lt.length;et<pt;et++){const bt=n.get(lt[et]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(lt[et])}n.remove(C)}let Y=0;function nt(){Y=0}function st(){return Y}function Pt(C){Y=C}function Yt(){const C=Y;return C>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function Z(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function wt(C,w){const G=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const lt=C.image;if(lt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function kt(C,w){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ft(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Wt(C,w){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ft(G,C,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function Et(C,w){const G=n.get(C);if(C.version>0&&G.__version!==C.version){Lt(G,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const Xt={[Xn]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},Ie={[un]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Kt={[dd]:i.NEVER,[Yh]:i.ALWAYS,[ud]:i.LESS,[Xh]:i.LEQUAL,[fd]:i.EQUAL,[qh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function oe(C,w){if(w.type===Zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Rn||w.magFilter===Io||w.magFilter===ua||w.magFilter===Pi||w.minFilter===Rn||w.minFilter===Io||w.minFilter===ua||w.minFilter===Pi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ie[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ie[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==ua&&w.minFilter!==Pi||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function de(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),D(w));const lt=w.source;let et=p.get(lt);et===void 0&&(et={},p.set(lt,et));const pt=Z(w);if(pt!==C.__cacheKey){et[pt]===void 0&&(et[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[pt].usedTimes++;const bt=et[C.__cacheKey];bt!==void 0&&(et[C.__cacheKey].usedTimes--,bt.usedTimes===0&&H(w)),C.__cacheKey=pt,C.__webglTexture=et[pt].texture}return G}function it(C,w,G){return Math.floor(Math.floor(C/G)/w)}function gt(C,w,G,lt){const pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,lt,w.data);else{pt.sort((k,Q)=>k.start-Q.start);let bt=0;for(let k=1;k<pt.length;k++){const Q=pt[bt],$=pt[k],vt=Q.start+Q.count,dt=it($.start,w.width,4),mt=it(Q.start,w.width,4);$.start<=vt+1&&dt===mt&&it($.start+$.count-1,w.width,4)===dt?Q.count=Math.max(Q.count,$.start+$.count-Q.start):(++bt,pt[bt]=$)}pt.length=bt+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,Q=pt.length;k<Q;k++){const $=pt[k],vt=Math.floor($.start/4),dt=Math.ceil($.count/4),mt=vt%w.width,Ht=Math.floor(vt/w.width),ie=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,mt,Ht,ie,ct,G,lt,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ft(C,w,G){let lt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=i.TEXTURE_3D);const et=de(C,w),pt=w.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+G);const bt=n.get(pt);if(pt.version!==bt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ct=ve.getPrimaries(ve.workingColorSpace),Vt=w.colorSpace===Li?null:ve.getPrimaries(w.colorSpace),ne=w.colorSpace===Li||ct===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,s.maxTextureSize);j=qt(w,j);const xt=a.convert(w.format,w.colorSpace),k=a.convert(w.type);let Q=R(w.internalFormat,xt,k,w.normalized,w.colorSpace,w.isVideoTexture);oe(lt,w);let $;const vt=w.mipmaps,dt=w.isVideoTexture!==!0,mt=bt.__version===void 0||et===!0,Ht=pt.dataReady,ie=T(w,j);if(w.isDepthTexture)Q=y(w.format===ki,w.type),mt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,Q,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,xt,k,null));else if(w.isDataTexture)if(vt.length>0){dt&&mt&&e.texStorage2D(i.TEXTURE_2D,ie,Q,vt[0].width,vt[0].height);for(let ct=0,Vt=vt.length;ct<Vt;ct++)$=vt[ct],dt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,xt,k,$.data):e.texImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,xt,k,$.data);w.generateMipmaps=!1}else dt?(mt&&e.texStorage2D(i.TEXTURE_2D,ie,Q,j.width,j.height),Ht&&gt(w,j,xt,k)):e.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,xt,k,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Q,vt[0].width,vt[0].height,j.depth);for(let ct=0,Vt=vt.length;ct<Vt;ct++)if($=vt[ct],w.format!==Jn)if(xt!==null)if(dt){if(Ht)if(w.layerUpdates.size>0){const ne=Xc($.width,$.height,w.format,w.type);for(const At of w.layerUpdates){const Se=$.data.subarray(At*ne/$.data.BYTES_PER_ELEMENT,(At+1)*ne/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,$.width,$.height,1,xt,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,j.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Q,$.width,$.height,j.depth,0,$.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,j.depth,xt,k,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Q,$.width,$.height,j.depth,0,xt,k,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&mt&&e.texStorage2D(i.TEXTURE_2D,ie,Q,vt[0].width,vt[0].height);for(let ct=0,Vt=vt.length;ct<Vt;ct++)$=vt[ct],w.format!==Jn?xt!==null?dt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,$.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,xt,k,$.data):e.texImage2D(i.TEXTURE_2D,ct,Q,$.width,$.height,0,xt,k,$.data)}else if(w.isDataArrayTexture)if(dt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Q,j.width,j.height,j.depth),Ht)if(w.layerUpdates.size>0){const ct=Xc(j.width,j.height,w.format,w.type);for(const Vt of w.layerUpdates){const ne=j.data.subarray(Vt*ct/j.data.BYTES_PER_ELEMENT,(Vt+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,xt,k,ne)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,k,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,xt,k,j.data);else if(w.isData3DTexture)dt?(mt&&e.texStorage3D(i.TEXTURE_3D,ie,Q,j.width,j.height,j.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,k,j.data)):e.texImage3D(i.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,xt,k,j.data);else if(w.isFramebufferTexture){if(mt)if(dt)e.texStorage2D(i.TEXTURE_2D,ie,Q,j.width,j.height);else{let ct=j.width,Vt=j.height;for(let ne=0;ne<ie;ne++)e.texImage2D(i.TEXTURE_2D,ne,Q,ct,Vt,0,xt,k,null),ct>>=1,Vt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),j.parentNode!==ct){ct.appendChild(j),d.add(w),ct.onpaint=Vt=>{const ne=Vt.changedElements;for(const At of d)ne.includes(At.image)&&(At.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ne=i.RGBA,At=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,At,Se,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&mt){const ct=Jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ie,Q,ct.width,ct.height)}for(let ct=0,Vt=vt.length;ct<Vt;ct++)$=vt[ct],dt?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,k,$):e.texImage2D(i.TEXTURE_2D,ct,Q,xt,k,$);w.generateMipmaps=!1}else if(dt){if(mt){const ct=Jt(j);e.texStorage2D(i.TEXTURE_2D,ie,Q,ct.width,ct.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,k,j)}else e.texImage2D(i.TEXTURE_2D,0,Q,xt,k,j);b(w)&&w.mipmapsAutoUpdate===!0&&M(lt),bt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Lt(C,w,G){if(w.image.length!==6)return;const lt=de(C,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const pt=n.get(et);if(et.version!==pt.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);const bt=ve.getPrimaries(ve.workingColorSpace),J=w.colorSpace===Li?null:ve.getPrimaries(w.colorSpace),j=w.colorSpace===Li||bt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const xt=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let At=0;At<6;At++)!xt&&!k?Q[At]=x(w.image[At],!0,s.maxCubemapSize):Q[At]=k?w.image[At].image:w.image[At],Q[At]=qt(w,Q[At]);const $=Q[0],vt=a.convert(w.format,w.colorSpace),dt=a.convert(w.type);let mt=R(w.internalFormat,vt,dt,w.normalized,w.colorSpace);const Ht=w.isVideoTexture!==!0,ie=pt.__version===void 0||lt===!0,ct=et.dataReady;let Vt=T(w,$);oe(i.TEXTURE_CUBE_MAP,w);let ne;if(w.isDepthTexture){if(mt=y(w.format===ki,w.type),ie)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,$.width,$.height,0,vt,dt,null)}else if(xt){Ht&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,mt,$.width,$.height);for(let At=0;At<6;At++){ne=Q[At].mipmaps;for(let Se=0;Se<ne.length;Se++){const Je=ne[Se];w.format!==Jn?vt!==null?Ht?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,Je.width,Je.height,vt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,mt,Je.width,Je.height,0,Je.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,Je.width,Je.height,vt,dt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,mt,Je.width,Je.height,0,vt,dt,Je.data)}}}else{if(ne=w.mipmaps,Ht&&ie){ne.length>0&&Vt++;const At=Jt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,mt,At.width,At.height)}for(let At=0;At<6;At++)if(k){Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Q[At].width,Q[At].height,vt,dt,Q[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,Q[At].width,Q[At].height,0,vt,dt,Q[At].data);for(let Se=0;Se<ne.length;Se++){const xi=ne[Se].image[At].image;Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,xi.width,xi.height,vt,dt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,mt,xi.width,xi.height,0,vt,dt,xi.data)}}else{Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,vt,dt,Q[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,vt,dt,Q[At]);for(let Se=0;Se<ne.length;Se++){const Je=ne[Se];Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,vt,dt,Je.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,mt,vt,dt,Je.image[At])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function St(C,w,G,lt,et,pt){const bt=a.convert(G.format,G.colorSpace),J=a.convert(G.type),j=R(G.internalFormat,bt,J,G.normalized,G.colorSpace),xt=n.get(w),k=n.get(G);if(k.__renderTarget=w,!xt.__hasExternalTextures){const Q=Math.max(1,w.width>>pt),$=Math.max(1,w.height>>pt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,j,Q,$,w.depth,0,bt,J,null):e.texImage2D(et,pt,j,Q,$,0,bt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),yt(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,et,k.__webglTexture,0,Ce(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,et,k.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const lt=w.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,pt=y(w.stencilBuffer,et),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(w),pt,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(w),pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{const lt=w.textures;for(let et=0;et<lt.length;et++){const pt=lt[et],bt=a.convert(pt.format,pt.colorSpace),J=a.convert(pt.type),j=R(pt.internalFormat,bt,J,pt.normalized,pt.colorSpace);yt(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(C,w,G){const lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(w.depthTexture);et.__renderTarget=w;const pt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),lt?Et(w.depthTexture,0):wt(w.depthTexture,0);const bt=et.__webglTexture,J=Ce(w),j=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xt=w.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)yt(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,bt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,bt,0);else if(w.depthTexture.format===ki)yt(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,j,bt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,j,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){const w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=lt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)zt(w.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],C,0):zt(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[lt],C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,w,G){const lt=n.get(C);w!==void 0&&St(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ue(C)}function be(C){const w=C.texture,G=n.get(C),lt=n.get(w);C.addEventListener("dispose",F),D(C);const et=C.textures,pt=C.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=w.version,o.memory.textures++),pt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[J][j]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let J=0,j=et.length;J<j;J++){const xt=n.get(et[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const j=et[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const xt=a.convert(j.format,j.colorSpace),k=a.convert(j.type),Q=R(j.internalFormat,xt,k,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),$=Ce(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),oe(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(G.__webglFramebuffer[J][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else St(G.__webglFramebuffer[J],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let J=0,j=et.length;J<j;J++){const xt=et[J],k=n.get(xt);let Q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,k.__webglTexture),oe(Q,xt),St(G.__webglFramebuffer,C,xt,i.COLOR_ATTACHMENT0+J,Q,0),b(xt)&&M(Q)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),oe(J,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(G.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,J,j);else St(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,J,0);b(w)?M(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function O(C){const w=C.textures;for(let G=0,lt=w.length;G<lt;G++){const et=w[G];if(b(et)&&et.mipmapsAutoUpdate===!0){const pt=E(C),bt=n.get(et).__webglTexture;e.bindTexture(pt,bt),M(pt),e.unbindTexture()}}}const We=[];function ce(C){if(C.samples>0){if(yt(C)===!1){const w=C.textures,G=C.width,lt=C.height;let et=i.COLOR_BUFFER_BIT;const pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),J=w.length>1;if(J)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const k=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,et,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&We.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const k=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function yt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function qt(C,w){const G=C.colorSpace,lt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==lo&&G!==Li&&(ve.getTransfer(G)===we?(lt!==Jn||et!==Dn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",G)),w}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=Pt,this.setTexture2D=wt,this.setTexture2DArray=kt,this.setTexture3D=Wt,this.setTextureCube=Et,this.rebindTextures=pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=St,this.useMultisampledRTT=yt,this.dispose=W}function w1(i,t){function e(n,s=Li){let a;const o=ve.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===zh)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Jn)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ja||n===ja||n===Qa||n===to)if(o===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ja)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ja)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rr||n===Cr||n===Lr||n===Pr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Rr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kr||n===Dr||n===Ir||n===Nr||n===Ur||n===oo||n===Or)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===kr||n===Dr)return o===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ir)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nr)return a.COMPRESSED_R11_EAC;if(n===Ur)return a.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return a.COMPRESSED_RG11_EAC;if(n===Or)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fr||n===zr||n===Br||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===qr||n===Yr||n===$r||n===Kr||n===Zr||n===Jr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Fr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Br)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$r)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jr)return o===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===Qr||n===tl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===jr)return o===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===nl||n===ro||n===il)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===el)return a.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`;class A1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new o0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gi({vertexShader:E1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R1 extends ji{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",g=new A1,f={},x=e.getContextAttributes();let b=null,M=null;const E=[],R=[],y=new ht;let T=null,D=null;const P=new Fn;P.viewport=new Fe;const I=new Fn;I.viewport=new Fe;const F=[P,I],q=new zu;let N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let wt=E[Z];return wt===void 0&&(wt=new Go,E[Z]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(Z){let wt=E[Z];return wt===void 0&&(wt=new Go,E[Z]=wt),wt.getGripSpace()},this.getHand=function(Z){let wt=E[Z];return wt===void 0&&(wt=new Go,E[Z]=wt),wt.getHandSpace()};function K(Z){const wt=R.indexOf(Z.inputSource);if(wt===-1)return;const kt=E[wt];kt!==void 0&&(kt.update(Z.inputSource,Z.frame,c||o),kt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",rt);for(let Z=0;Z<E.length;Z++){const wt=R[Z];wt!==null&&(R[Z]=null,E[Z].disconnect(wt))}N=null,W=null,g.reset();for(const Z in f)delete f[Z];if(t.setRenderTarget(b),p=null,u=null,d=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),D!==null){const Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Wt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=x.stencil?ki:Di,Wt=x.stencil?bs:ei);const Xt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new jn(u.textureWidth,u.textureHeight,{format:Jn,type:Dn,depthTexture:new _s(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const kt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new jn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function rt(Z){for(let wt=0;wt<Z.removed.length;wt++){const kt=Z.removed[wt],Wt=R.indexOf(kt);Wt>=0&&(R[Wt]=null,E[Wt].disconnect(kt))}for(let wt=0;wt<Z.added.length;wt++){const kt=Z.added[wt];let Wt=R.indexOf(kt);if(Wt===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=R.length){R.push(kt),Wt=Xt;break}else if(R[Xt]===null){R[Xt]=kt,Wt=Xt;break}if(Wt===-1)break}const Et=E[Wt];Et&&Et.connect(kt)}}function Y(Z,wt){wt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(wt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let wt=Z.near,kt=Z.far;g.texture!==null&&(g.depthNear>0&&(wt=g.depthNear),g.depthFar>0&&(kt=g.depthFar)),q.near=I.near=P.near=wt,q.far=I.far=P.far=kt,(N!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,W=q.far),q.layers.mask=Z.layers.mask|6,P.layers.mask=q.layers.mask&-5,I.layers.mask=q.layers.mask&-3;const Wt=Z.parent,Et=q.cameras;Y(q,Wt);for(let Xt=0;Xt<Et.length;Xt++)Y(Et[Xt],Wt);q.projectionMatrix.copy(P.projectionMatrix),q.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),nt(Z,q,Wt)};function nt(Z,wt,kt){kt===null?Z.matrix.copy(wt.matrixWorld):(Z.matrix.copy(kt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(wt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(wt.projectionMatrix),Z.projectionMatrixInverse.copy(wt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=al*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(Z){return f[Z]};let st=null;function Pt(Z,wt){if(h=wt.getViewerPose(c||o),m=wt,h!==null){const kt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Wt=!1;kt.length!==q.cameras.length&&(q.cameras.length=0,Wt=!0);for(let Kt=0;Kt<kt.length;Kt++){const oe=kt[Kt];let de=null;if(p!==null)de=p.getViewport(oe);else{const gt=d.getViewSubImage(u,oe);de=gt.viewport,Kt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let it=F[Kt];it===void 0&&(it=new Fn,it.layers.enable(Kt),it.viewport=new Fe,F[Kt]=it),it.matrix.fromArray(oe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(oe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(de.x,de.y,de.width,de.height),Kt===0&&(q.matrix.copy(it.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Wt===!0&&q.cameras.push(it)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Kt=d.getDepthInformation(kt[0]);Kt&&Kt.isValid&&Kt.texture&&g.init(Kt,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Kt=0;Kt<kt.length;Kt++){const oe=kt[Kt].camera;if(oe){let de=f[oe];de||(de=new o0,f[oe]=de);const it=d.getCameraImage(oe);de.sourceTexture=it}}}}for(let kt=0;kt<E.length;kt++){const Wt=R[kt],Et=E[kt];Wt!==null&&Et!==void 0&&Et.update(Wt,wt,c||o)}st&&st(Z,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),m=null}const Yt=new M0;Yt.setAnimationLoop(Pt),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}}const C1=new Pe,C0=new jt;C0.set(-1,0,0,0,1,0,0,0,1);function L1(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,m0(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,b,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(g,f):f.isMeshLambertMaterial?(a(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(g,f),d(g,f)):f.isMeshPhongMaterial?(a(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),v(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&r(g,f)):f.isPointsMaterial?l(g,f,x,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===En&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===En&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const x=t.get(f),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(C0),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function r(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=b*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,x){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const x=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,t,e,n){let s={},a={};function o(x,b){const M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function r(x,b){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));const E=b.program;n.updateUBOMapping(x,E);const R=t.render.frame;a[x.id]!==R&&(c(x),a[x.id]=R)}function l(x){const b=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){const b=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,y=M.length;R<y;R++){const T=M[R];if(Array.isArray(T))for(let D=0,P=T.length;D<P;D++)h(T[D],R,D,E);else h(T,R,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,E){if(u(x,b,M,E)===!0){const R=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let D=0;D<y.length;D++){const P=y[D],I=v(P,!0);d(P,x.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,x.__data)}}function d(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function u(x,b,M,E){const R=x.value,y=b+"_"+M;if(Array.isArray(R)){E[y]===void 0&&(E[y]=[]);const T=E[y];let D=!1;for(let P=0;P<R.length;P++)p(R[P],T,P)===!0&&(D=!0);return D}return p(R,E,y)}function p(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{const E=b[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){const b=x.uniforms;let M=0;const E=16;for(let y=0,T=b.length;y<T;y++){const D=Array.isArray(b[y])?b[y]:[b[y]];for(let P=0,I=D.length;P<I;P++){const F=D[P],q=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(b[y])||Array.isArray(F.value);let W=M;for(let H=0,rt=q.length;H<rt;H++){const Y=q[H],nt=v(Y,N),st=M%E,Pt=st%nt.boundary,Yt=st+Pt;M+=Pt,Yt!==0&&E-Yt<nt.storage&&(M+=E-Yt),H===0&&(W=M),M+=nt.storage}const K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((M-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}const R=M%E;return R>0&&(M+=E-R),x.__size=M,x.__cache={},this}function v(x,b){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);s={},a={}}return{bind:o,update:r,dispose:f}}const k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yn=null;function D1(){return Yn===null&&(Yn=new Wd(k1,16,16,Ki,ni),Yn.name="DFG_LUT",Yn.minFilter=Rn,Yn.magFilter=Rn,Yn.wrapS=di,Yn.wrapT=di,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class I1{constructor(t={}){const{canvas:e=xd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=p,g=new Set([wl,Sl,_l]),f=new Set([Dn,ei,ta,bs,yl,bl]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,R=null;const y=[],T=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,F=null,q=null,N=null,W=null;this._outputColorSpace=Ne;let K=0,H=0,rt=null,Y=-1,nt=null;const st=new Fe,Pt=new Fe;let Yt=null;const Z=new Qt(0);let wt=0,kt=e.width,Wt=e.height,Et=1,Xt=null,Ie=null;const Kt=new Fe(0,0,kt,Wt),oe=new Fe(0,0,kt,Wt);let de=!1;const it=new na,gt=new Al;let ft=!1,Lt=!1;const St=new Pe,ee=new L,zt=new Fe,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function be(){return rt===null?Et:1}let O=n;function We(A,U){return e.getContext(A,U)}let ce,Ce,yt,He,qt,Jt,C,w,G,lt,et,pt,bt,J,j,xt,k,Q,$,vt,dt,mt,Ht;try{const A={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){const U="webgl2";if(O=We(U,A),O===null)throw We(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ye("WebGLRenderer: "+A.message),A}function ie(){ce=new Om(O),ce.init(),dt=new w1(O,ce),Ce=new Tm(O,ce,t,dt),yt=new _1(O,ce),Ce.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),q=O.createFramebuffer(),N=O.createFramebuffer(),W=O.createFramebuffer(),He=new Bm(O),qt=new l1,Jt=new S1(O,ce,yt,qt,Ce,dt,He),C=new Um(P),w=new Hu(O),mt=new wm(O,w),G=new Fm(O,w,He,mt),lt=new Gm(O,G,w,mt,He),Q=new Hm(O,Ce,Jt),j=new Am(qt),et=new r1(P,C,ce,Ce,mt,j),pt=new L1(P,qt),bt=new h1,J=new g1(ce),k=new Sm(P,C,yt,lt,m,l),xt=new b1(P,lt,Ce),Ht=new P1(O,He,Ce,yt),$=new Em(O,ce,He),vt=new zm(O,ce,He),He.programs=et.programs,P.capabilities=Ce,P.extensions=ce,P.properties=qt,P.renderLists=bt,P.shadowMap=xt,P.state=yt,P.info=He}v!==Dn&&(D=new Wm(v,e.width,e.height,r,s,a));const ct=new R1(P,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(A){A!==void 0&&(Et=A,this.setSize(kt,Wt,!1))},this.getSize=function(A){return A.set(kt,Wt)},this.setSize=function(A,U,X=!0){if(ct.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=A,Wt=U,e.width=Math.floor(A*Et),e.height=Math.floor(U*Et),X===!0&&(e.style.width=A+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(kt*Et,Wt*Et).floor()},this.setDrawingBufferSize=function(A,U,X){kt=A,Wt=U,Et=X,e.width=Math.floor(A*X),e.height=Math.floor(U*X),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(v===Dn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Kt)},this.setViewport=function(A,U,X,B){A.isVector4?Kt.set(A.x,A.y,A.z,A.w):Kt.set(A,U,X,B),yt.viewport(st.copy(Kt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,U,X,B){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,U,X,B),yt.scissor(Pt.copy(oe).multiplyScalar(be()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){yt.setScissorTest(de=A)},this.setOpaqueSort=function(A){Xt=A},this.setTransparentSort=function(A){Ie=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let B=0;if(A){let V=!1;if(rt!==null){const _t=rt.texture.format;V=g.has(_t)}if(V){const _t=rt.texture.type,Dt=f.has(_t),Mt=k.getClearColor(),Ct=k.getClearAlpha(),Ot=Mt.r,te=Mt.g,me=Mt.b;Dt?(x[0]=Ot,x[1]=te,x[2]=me,x[3]=Ct,O.clearBufferuiv(O.COLOR,0,x)):(b[0]=Ot,b[1]=te,b[2]=me,b[3]=Ct,O.clearBufferiv(O.COLOR,0,b))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",At,!1),k.dispose(),bt.dispose(),J.dispose(),Jt.dispose(),qt.dispose(),C.dispose(),lt.dispose(),G.dispose(),mt.dispose(),Ht.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",$l),ct.removeEventListener("sessionend",Kl),Fi.stop()};function Vt(A){A.preventDefault(),uo("WebGLRenderer: Context Lost."),I=!0}function ne(){uo("WebGLRenderer: Context Restored."),I=!1;const A=He.autoReset,U=xt.enabled,X=xt.autoUpdate,B=xt.needsUpdate,V=xt.type;ie(),He.autoReset=A,xt.enabled=U,xt.autoUpdate=X,xt.needsUpdate=B,xt.type=V}function At(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Se(A){const U=A.target;U.removeEventListener("dispose",Se),Je(U)}function Je(A){xi(A),qt.remove(A)}function xi(A){const U=qt.get(A).programs;U!==void 0&&(U.forEach(function(X){et.releaseProgram(X)}),A.isShaderMaterial&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,B,V,_t){U===null&&(U=ue);const Dt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=N0(A,U,X,B,V);yt.setMaterial(B,Dt);let Ct=X.index,Ot=1;if(B.wireframe===!0){if(Ct=G.getWireframeAttribute(X),Ct===void 0)return;Ot=2}const te=X.drawRange,me=X.attributes.position;let Nt=te.start*Ot,ge=(te.start+te.count)*Ot;_t!==null&&(Nt=Math.max(Nt,_t.start*Ot),ge=Math.min(ge,(_t.start+_t.count)*Ot)),Ct!==null?(Nt=Math.max(Nt,0),ge=Math.min(ge,Ct.count)):me!=null&&(Nt=Math.max(Nt,0),ge=Math.min(ge,me.count));const Xe=ge-Nt;if(Xe<0||Xe===1/0)return;mt.setup(V,B,Mt,X,Ct);let ke,Le=$;if(Ct!==null&&(ke=w.get(Ct),Le=vt,Le.setIndex(ke)),V.isMesh)B.wireframe===!0?(yt.setLineWidth(B.wireframeLinewidth*be()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(V.isLine){let fn=B.linewidth;fn===void 0&&(fn=1),yt.setLineWidth(fn*be()),V.isLineSegments?Le.setMode(O.LINES):V.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else V.isPoints?Le.setMode(O.POINTS):V.isSprite&&Le.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const fn=V._multiDrawStarts,Ut=V._multiDrawCounts,bn=V._multiDrawCount,_e=Ct?w.get(Ct).bytesPerElement:1,zi=qt.get(B).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)zi.setValue(O,"_gl_DrawID",pn),Le.render(fn[pn]/_e,Ut[pn])}else if(V.isInstancedMesh)Le.renderInstances(Nt,Xe,V.count);else if(X.isInstancedBufferGeometry){const fn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ut=Math.min(X.instanceCount,fn);Le.renderInstances(Nt,Xe,Ut)}else Le.render(Nt,Xe)};function Yl(A,U,X,B){F!==null&&A.isNodeMaterial&&F.setObject(B,A),ft===!0&&j.setState(A,X,!1),A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Cs(A,U,B),A.side=mi,A.needsUpdate=!0,Cs(A,U,B),A.side=sn):Cs(A,U,B)}this.compile=function(A,U,X=null){X===null&&(X=A),F!==null&&F.renderStart(A,U,X),R=J.get(X),R.init(U),T.push(R),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),A!==X&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),Lt=this.localClippingEnabled,ft=j.init(this.clippingPlanes,Lt),ft===!0&&j.setGlobalState(this.clippingPlanes,U),F!==null&&xt.render(R.state.shadowsArray,X,U);const B=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const _t=V.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){const Mt=_t[Dt];Yl(Mt,X,U,V),B.add(Mt)}else Yl(_t,X,U,V),B.add(_t)}),R=T.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(A,U,X=null){const B=this.compile(A,U,X);return new Promise(V=>{function _t(){if(B.forEach(function(Dt){const Ct=qt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&B.delete(Dt)}),B.size===0){V(A);return}setTimeout(_t,10)}ce.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Lo=null;function D0(A){Lo&&Lo(A)}function $l(){Fi.stop()}function Kl(){Fi.start()}const Fi=new M0;Fi.setAnimationLoop(D0),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(A){Lo=A,ct.setAnimationLoop(A),A===null?Fi.stop():Fi.start()},ct.addEventListener("sessionstart",$l),ct.addEventListener("sessionend",Kl),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,U);const X=ct.enabled===!0&&ct.isPresenting===!0,B=D!==null&&(rt===null||X)&&D.begin(P,rt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,U,rt),R=J.get(A,T.length),R.init(U),R.state.textureUnits=Jt.getTextureUnits(),T.push(R),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?gt.setFromArrayCamera(U):it.setFromProjectionMatrix(St,Wn,U.reversedDepth),Lt=this.localClippingEnabled,ft=j.init(this.clippingPlanes,Lt),E=bt.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Dt=P.xr.getDepthSensingMesh();Dt!==null&&Po(Dt,U,-1/0,P.sortObjects)}Po(A,U,0,P.sortObjects),E.finish(),F!==null&&F.updateLights(R.state.lightsArray),P.sortObjects===!0&&E.sort(Xt,Ie),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&k.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&j.beginShadows();const V=R.state.shadowsArray;if(xt.render(V,A,U),ft===!0&&j.endShadows(),(B&&D.hasRenderPass())===!1){const Dt=E.opaque,Mt=E.transmissive;if(R.setupLights(),U.isArrayCamera){const Ct=U.cameras;if(Mt.length>0)for(let Ot=0,te=Ct.length;Ot<te;Ot++){const me=Ct[Ot];Jl(Dt,Mt,A,me)}pe&&k.render(A);for(let Ot=0,te=Ct.length;Ot<te;Ot++){const me=Ct[Ot];Zl(E,A,me,me.viewport)}}else Mt.length>0&&Jl(Dt,Mt,A,U),pe&&k.render(A),Zl(E,A,U)}rt!==null&&H===0&&(Jt.updateMultisampleRenderTarget(rt),Jt.updateRenderTargetMipmap(rt)),B&&D.end(P),A.isScene===!0&&A.onAfterRender(P,A,U),mt.resetDefaultState(),Y=-1,nt=null,T.pop(),T.length>0?(R=T[T.length-1],Jt.setTextureUnits(R.state.textureUnits),ft===!0&&j.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,F!==null&&F.renderEnd()};function Po(A,U,X,B){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){const Dt=U.isArrayCamera?gt:it;if(!A.frustumCulled||A.intersectsFrustum(Dt)){B&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);const Mt=lt.update(A),Ct=A.material;Ct.visible&&E.push(A,Mt,Ct,X,zt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const Dt=U.isArrayCamera?gt:it;if(!A.frustumCulled||A.intersectsFrustum(Dt)){const Mt=lt.update(A),Ct=A.material;if(B&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),zt.copy(Mt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){const Ot=Mt.groups;for(let te=0,me=Ot.length;te<me;te++){const Nt=Ot[te],ge=Ct[Nt.materialIndex];ge&&ge.visible&&E.push(A,Mt,ge,X,zt.z,Nt,U)}}else Ct.visible&&E.push(A,Mt,Ct,X,zt.z,null,U)}}}const _t=A.children;for(let Dt=0,Mt=_t.length;Dt<Mt;Dt++)Po(_t[Dt],U,X,B)}function Zl(A,U,X,B){const{opaque:V,transmissive:_t,transparent:Dt}=A;R.setupLightsView(X),ft===!0&&j.setGlobalState(P.clippingPlanes,X),B&&yt.viewport(st.copy(B)),V.length>0&&ha(V,U,X),_t.length>0&&ha(_t,U,X),Dt.length>0&&ha(Dt,U,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Jl(A,U,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[B.id]===void 0){const Nt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[B.id]=new jn(1,1,{generateMipmaps:!0,type:Nt?ni:Dn,minFilter:Pi,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}const _t=R.state.transmissionRenderTarget[B.id],Dt=B.viewport||st;_t.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);const Mt=P.getRenderTarget(),Ct=P.getActiveCubeFace(),Ot=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor(Z),wt=P.getClearAlpha(),wt<1&&P.setClearColor(16777215,.5),P.clear(),pe&&k.render(X);const te=P.toneMapping;P.toneMapping=fi;const me=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),R.setupLightsView(B),ft===!0&&j.setGlobalState(P.clippingPlanes,B),ha(A,X,B),Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ge=0,Xe=U.length;ge<Xe;ge++){const ke=U[ge],{object:Le,geometry:fn,material:Ut,group:bn}=ke;if(Ut.side===sn&&Le.layers.test(B.layers)){const _e=Ut.side;Ut.side=En,Ut.needsUpdate=!0,jl(Le,X,B,fn,Ut,bn),Ut.side=_e,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t))}P.setRenderTarget(Mt,Ct,Ot),P.setClearColor(Z,wt),me!==void 0&&(B.viewport=me),P.toneMapping=te}function ha(A,U,X){const B=U.isScene===!0?U.overrideMaterial:null;for(let V=0,_t=A.length;V<_t;V++){const Dt=A[V],{object:Mt,geometry:Ct,group:Ot}=Dt;let te=Dt.material;te.allowOverride===!0&&B!==null&&(te=B),Mt.layers.test(X.layers)&&jl(Mt,U,X,Ct,te,Ot)}}function jl(A,U,X,B,V,_t){F!==null&&V.isNodeMaterial&&F.setObject(A,V),A.onBeforeRender(P,U,X,B,V,_t),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(P,U,X,B,A,_t),V.transparent===!0&&V.side===sn&&V.forceSinglePass===!1?(V.side=En,V.needsUpdate=!0,P.renderBufferDirect(X,U,B,V,A,_t),V.side=mi,V.needsUpdate=!0,P.renderBufferDirect(X,U,B,V,A,_t),V.side=sn):P.renderBufferDirect(X,U,B,V,A,_t),A.onAfterRender(P,U,X,B,V,_t)}function Ql(A){let U=0;for(const X of A)X.texture!==null&&U++;return U}function Cs(A,U,X){U.isScene!==!0&&(U=ue);const B=qt.get(A),V=R.state.lights,_t=R.state.shadowsArray,Dt=V.state.version,Mt=et.getParameters(A,V.state,_t,U,X,R.state.lightProbeGridArray),Ct=et.getProgramCacheKey(Mt);let Ot=B.programs;B.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;B.envMap=C.get(A.envMap||B.environment,te),B.envMapRotation=B.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",Se),Ot=new Map,B.programs=Ot,B.programVariants=new Map);let me=Ot.get(Ct);if(me!==void 0){if(B.currentProgram===me&&B.lightsStateVersion===Dt)return ec(A,Mt),me}else Mt.uniforms=et.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,X,Mt),A.onBeforeCompile(Mt,P),me=et.acquireProgram(Mt,Ct),Ot.set(Ct,me),B.uniforms=Mt.uniforms;const Nt=B.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=j.uniform),ec(A,Mt),B.needsLights=O0(A),B.lightsStateVersion=Dt,B.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=Ql(R.state.lightProbeGridArray),B.currentProgram=me,B.uniformsList=null,me}function I0(A,U,X,B,V){const _t=qt.get(A),Dt=_t.currentProgram.id+","+B+","+V;let Mt=_t.programVariants.get(Dt);return Mt===void 0?(Mt=Cs(A,U,X),_t.programVariants.set(Dt,Mt)):(_t.currentProgram=Mt,_t.uniformsList=null,_t.outputColorSpace=B,_t.toneMapping=V),Mt}function tc(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=so.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function ec(A,U){const X=qt.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function N0(A,U,X,B,V){U.isScene!==!0&&(U=ue),Jt.resetTextureUnits();const _t=U.fog,Dt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,Mt=rt===null?P.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ve.workingColorSpace,Ct=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ot=C.get(B.envMap||Dt,Ct),te=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,me=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Nt=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,Xe=!!X.morphAttributes.color;let ke=fi;B.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ke=P.toneMapping);const Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fn=Le!==void 0?Le.length:0,Ut=qt.get(B),bn=R.state.lights;if(ft===!0&&(Lt===!0||A!==nt)){const Oe=A===nt&&B.id===Y;j.setState(B,A,Oe)}let _e=!1,zi=!1;B.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==bn.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Ot||B.fog===!0&&Ut.fog!==_t||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==j.numPlanes||Ut.numIntersection!==j.numIntersection)||Ut.vertexAlphas!==te||Ut.vertexTangents!==me||Ut.morphTargets!==Nt||Ut.morphNormals!==ge||Ut.morphColors!==Xe||Ut.morphTargetsCount!==fn||Ut.numLightProbeGrids!==Ql(R.state.lightProbeGridArray)?_e=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==ke)&&(zi=!0):(_e=!0,Ut.__version=B.version);let pn=Ut.currentProgram;(_e===!0||zi===!0)&&(pn=zi===!0?I0(B,U,V,Mt,ke):Cs(B,U,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,pn,Ut));let da=!1,vi=!1,Bi=!1;const Me=pn.getUniforms(),an=Ut.uniforms;if(yt.useProgram(pn.program)&&(da=!0,vi=!0,Bi=!0),B.id!==Y&&(Y=B.id,vi=!0),da||nt!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(O,"projectionMatrix",A.projectionMatrix),Me.setValue(O,"viewMatrix",A.matrixWorldInverse);const je=Me.map.cameraPosition;je!==void 0&&je.setValue(O,ee.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Me.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,vi=!0,Bi=!0)}if(Ut.needsLights&&(bn.state.sunShadowMap.length>0&&Me.setValue(O,"sunShadowMap",bn.state.sunShadowMap,Jt),bn.state.directionalShadowMap.length>0&&Me.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,Jt),bn.state.spotShadowMap.length>0&&Me.setValue(O,"spotShadowMap",bn.state.spotShadowMap,Jt),bn.state.pointShadowMap.length>0&&Me.setValue(O,"pointShadowMap",bn.state.pointShadowMap,Jt)),V.isSkinnedMesh){Me.setOptional(O,V,"bindMatrix"),Me.setOptional(O,V,"bindMatrixInverse");const Oe=V.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Me.setValue(O,"boneTexture",Oe.boneTexture,Jt))}V.isBatchedMesh&&(Me.setOptional(O,V,"batchingTexture"),Me.setValue(O,"batchingTexture",V._matricesTexture,Jt),Me.setOptional(O,V,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",V._indirectTexture,Jt),Me.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",V._colorsTexture,Jt));const Bn=X.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Q.update(V,X,pn),(vi||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,Me.setValue(O,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=D1()),vi){if(Me.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ut.needsLights&&U0(an,Bi),_t&&B.fog===!0&&pt.refreshFogUniforms(an,_t),pt.refreshMaterialUniforms(an,B,Et,Wt,R.state.transmissionRenderTarget[A.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const Oe=M;let je=0;for(const si of R.state.lightProbeGridArray)si.texture!==null&&(Oe.textures[je]=si.texture,Oe.min[je]=si.boundingBox.min,Oe.max[je]=si.boundingBox.max,Oe.resolution[je]=si.resolution,je++);for(const si in Oe)Oe[si].length=je;an.probesSH.value=Oe.textures,an.probesMin.value=Oe.min,an.probesMax.value=Oe.max,an.probesResolution.value=Oe.resolution}so.upload(O,tc(Ut),an,Jt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(so.upload(O,tc(Ut),an,Jt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Me.setValue(O,"center",V.center),Me.setValue(O,"modelViewMatrix",V.modelViewMatrix),Me.setValue(O,"normalMatrix",V.normalMatrix),Me.setValue(O,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const Oe=B.uniformsGroups;for(let je=0,si=Oe.length;je<si;je++){const ic=Oe[je];Ht.update(ic,pn),Ht.bind(ic,pn)}}return pn}function U0(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function O0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(A,U,X){const B=qt.get(A);B.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=U,qt.get(A.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const X=qt.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){rt=A,K=U,H=X;let B=null,V=!1,_t=!1;if(A){const Mt=qt.get(A);if(Mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),st.copy(A.viewport),Pt.copy(A.scissor),Yt=A.scissorTest,yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Yt),Y=-1;return}else if(Mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(Mt.__hasExternalTextures)Jt.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&qt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}const Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(_t=!0);const Ot=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?B=Ot[U][X]:B=Ot[U],V=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?B=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[X]:B=Ot,st.copy(A.viewport),Pt.copy(A.scissor),Yt=A.scissorTest}else st.copy(Kt).multiplyScalar(Et).floor(),Pt.copy(oe).multiplyScalar(Et).floor(),Yt=de;if(X!==0&&(B=q),yt.bindFramebuffer(O.FRAMEBUFFER,B)&&yt.drawBuffers(A,B),yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Yt),V){const Mt=qt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,X)}else if(_t){const Mt=U;for(let Ct=0;Ct<A.textures.length;Ct++){const Ot=qt.get(A.textures[Ct]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,X,Mt)}}else if(A!==null&&X!==0){const Mt=qt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,X)}Y=-1};function nc(A){const U=qt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ce.textureFormatReadable(A.format),U.__typeReadable=Ce.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,B,V,_t,Dt,Mt=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){yt.bindFramebuffer(O.FRAMEBUFFER,Ct);try{const Ot=A.textures[Mt],te=Ot.format,me=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const Nt=nc(Ot);if(Nt.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-B&&X>=0&&X<=A.height-V&&O.readPixels(U,X,B,V,dt.convert(te),dt.convert(me),_t)}finally{const Ot=rt!==null?qt.get(rt).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,B,V,_t,Dt,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(U>=0&&U<=A.width-B&&X>=0&&X<=A.height-V){yt.bindFramebuffer(O.FRAMEBUFFER,Ct);const Ot=A.textures[Mt],te=Ot.format,me=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const Nt=nc(Ot);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(U,X,B,V,dt.convert(te),dt.convert(me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Xe=rt!==null?qt.get(rt).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Xe);const ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await vd(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ge),O.deleteSync(ke),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){const B=Math.pow(2,-X),V=Math.floor(A.image.width*B),_t=Math.floor(A.image.height*B),Dt=U!==null?U.x:0,Mt=U!==null?U.y:0;Jt.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Dt,Mt,V,_t),yt.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,B=null,V=0,_t=0){let Dt,Mt,Ct,Ot,te,me,Nt,ge,Xe;const ke=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(X!==null)Dt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,te=X.min.y,me=X.isBox3?X.min.z:0;else{const Me=Math.pow(2,-V);Dt=Math.floor(ke.width*Me),Mt=Math.floor(ke.height*Me),A.isDataArrayTexture?Ct=ke.depth:A.isData3DTexture?Ct=Math.floor(ke.depth*Me):Ct=1,Ot=0,te=0,me=0}B!==null?(Nt=B.x,ge=B.y,Xe=B.z):(Nt=0,ge=0,Xe=0);const Le=dt.convert(U.format),fn=dt.convert(U.type);let Ut;U.isData3DTexture?(Jt.setTexture3D(U,0),Ut=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Ut=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Ut=O.TEXTURE_2D),yt.activeTexture(O.TEXTURE0),yt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),yt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),yt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const bn=yt.getParameter(O.UNPACK_ROW_LENGTH),_e=yt.getParameter(O.UNPACK_IMAGE_HEIGHT),zi=yt.getParameter(O.UNPACK_SKIP_PIXELS),pn=yt.getParameter(O.UNPACK_SKIP_ROWS),da=yt.getParameter(O.UNPACK_SKIP_IMAGES);yt.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),yt.pixelStorei(O.UNPACK_SKIP_ROWS,te),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,me);const vi=A.isDataArrayTexture||A.isData3DTexture,Bi=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const Me=qt.get(A),an=qt.get(U),Bn=qt.get(Me.__renderTarget),Oe=qt.get(an.__renderTarget);yt.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let je=0;je<Ct;je++)vi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,V,me+je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(U).__webglTexture,_t,Xe+je)),O.blitFramebuffer(Ot,te,Ot+Dt,te+Mt,Nt,ge,Nt+Dt,ge+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||qt.has(A)){const Me=qt.get(A),an=qt.get(U);yt.bindFramebuffer(O.READ_FRAMEBUFFER,N),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let Bn=0;Bn<Ct;Bn++)vi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Me.__webglTexture,V,me+Bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,V),Bi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,_t,Xe+Bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,_t),V!==0?O.blitFramebuffer(Ot,te,Ot+Dt,te+Mt,Nt,ge,Nt+Dt,ge+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):Bi?O.copyTexSubImage3D(Ut,_t,Nt,ge,Xe+Bn,Ot,te,Dt,Mt):O.copyTexSubImage2D(Ut,_t,Nt,ge,Ot,te,Dt,Mt);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Bi?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ut,_t,Nt,ge,Xe,Dt,Mt,Ct,Le,fn,ke.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,_t,Nt,ge,Xe,Dt,Mt,Ct,Le,ke.data):O.texSubImage3D(Ut,_t,Nt,ge,Xe,Dt,Mt,Ct,Le,fn,ke):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,Nt,ge,Dt,Mt,Le,fn,ke.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,Nt,ge,ke.width,ke.height,Le,ke.data):O.texSubImage2D(O.TEXTURE_2D,_t,Nt,ge,Dt,Mt,Le,fn,ke);yt.pixelStorei(O.UNPACK_ROW_LENGTH,bn),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,zi),yt.pixelStorei(O.UNPACK_SKIP_ROWS,pn),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,da),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),yt.unbindTexture()},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){K=0,H=0,rt=null,yt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}const N1={quality:"high",shadows:!0,bloom:!0,resolution:1,particles:"high",destruction:"high",detail:"high",cameraShake:!0,sound:!0,music:!0,fpsLimit:60,hud:!0,motionBlur:!1,disableControl:!1},ur={low:{shadows:!1,bloom:!1,resolution:.7,particles:"low",destruction:"low",detail:"low",fpsLimit:30},medium:{shadows:!0,bloom:!0,resolution:.85,particles:"medium",destruction:"medium",detail:"medium",fpsLimit:60},high:{shadows:!0,bloom:!0,resolution:1,particles:"high",destruction:"high",detail:"high",fpsLimit:60},ultra:{shadows:!0,bloom:!0,resolution:1,particles:"ultra",destruction:"high",detail:"ultra",fpsLimit:0}};class U1{constructor(){this.data={...N1,...this.load()},this.listeners=new Set,this.applyPresetDefaults()}load(){try{const t=localStorage.getItem("mvbox.settings.v1");return t?JSON.parse(t):{}}catch{return{}}}save(){try{localStorage.setItem("mvbox.settings.v1",JSON.stringify(this.data))}catch{}}applyPresetDefaults(){!this.data._presetApplied&&this.data.quality!=="high"&&(Object.assign(this.data,ur[this.data.quality]||{}),this.data._presetApplied=!0)}get(t){return this.data[t]}set(t,e,n=!1){this.data[t]=e,t==="quality"&&Object.assign(this.data,ur[e]||ur.high),this.save(),n||this.emit(t)}toggle(t){return this.set(t,!this.data[t]),this.data[t]}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t){for(const e of this.listeners)e(t,this.data)}get pixelRatio(){return Math.min(window.devicePixelRatio||1,this.data.quality==="low"?1:2)*(this.data.resolution||1)}get particleCount(){return{low:.35,medium:.65,high:1,ultra:1.5}[this.data.particles]||1}get destructionScale(){return{low:.35,medium:.65,high:1}[this.data.destruction]||1}}const fh={godzilla2014:[{url:"audio/godzilla-2014-roar.mp3",gain:.62,rate:1}],kong2021:[{url:"audio/kong-2021-roar.mp3",gain:.66,rate:1},{url:"audio/kong-2021-roar-2.mp3",gain:.64,rate:1}]};class O1{constructor(t){this.settings=t,this.ctx=null,this.master=null,this.sfx=null,this.music=null,this.noiseBuffer=null,this.samples=new Map,this.sampleLoads=new Map,this.lastSample=new Map,this.ambient=null,this.rain=null,this.weather="clear",this.started=!1,this.lastRoar=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-18,e.knee.value=18,e.ratio.value=5,e.attack.value=.004,e.release.value=.22,this.master=this.ctx.createGain(),this.master.gain.value=this.settings.get("sound")?.75:0,this.master.connect(e),e.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.music=this.ctx.createGain(),this.music.gain.value=this.settings.get("music")?.36:0,this.music.connect(this.master),this.noiseBuffer=this.makeNoise(3),this.started=!0,this.preloadSamples(),this.startAmbient()}catch(t){console.warn("audio unavailable",t)}}sampleUrl(t){return`./${t}`}preloadSamples(){for(const t of Object.values(fh))for(const e of t)this.loadSample(e)}loadSample(t){if(!this.ctx||!t?.url)return Promise.resolve(null);const e=t.url;if(this.samples.has(e))return Promise.resolve(this.samples.get(e));if(this.sampleLoads.has(e))return this.sampleLoads.get(e);const n=(async()=>{try{const s=await fetch(this.sampleUrl(e));if(!s.ok)throw new Error(`HTTP ${s.status}`);const a=await s.arrayBuffer(),o=await this.ctx.decodeAudioData(a);return this.samples.set(e,o),o}catch(s){return console.warn(`roar sample "${e}" unavailable, using synth`,s),null}finally{this.sampleLoads.delete(e)}})();return this.sampleLoads.set(e,n),n}playSample(t,{gain:e=.6,rate:n=1,pan:s=0}={}){const a=this.samples.get(t);if(!a||!this.ctx)return!1;const o=this.ctx.createBufferSource();o.buffer=a,o.playbackRate.value=n;const r=this.ctx.createGain();r.gain.value=e,o.connect(r);const l=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;return l?(l.pan.value=Math.max(-1,Math.min(1,s)),r.connect(l),l.connect(this.sfx)):r.connect(this.sfx),o.start(),!0}makeNoise(t){const e=Math.floor(this.ctx.sampleRate*t),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);let a=0;for(let o=0;o<e;o++){const r=Math.random()*2-1;a=(a+.02*r)/1.02,s[o]=a*3.2}return n}setSound(t){this.master&&this.master.gain.setTargetAtTime(t?.75:0,this.ctx.currentTime,.05)}setMusic(t){this.music&&this.music.gain.setTargetAtTime(t?.36:0,this.ctx.currentTime,.2)}tone({freq:t=440,endFreq:e=null,type:n="sine",dur:s=.3,gain:a=.2,delay:o=0,attack:r=.01,release:l=null,detune:c=0,filter:h=null,q:d=1,dest:u=null,pan:p=0}){if(!this.ctx)return;const m=this.ctx.currentTime+o,v=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;v.type=n,v.frequency.setValueAtTime(Math.max(20,t),m),e&&v.frequency.exponentialRampToValueAtTime(Math.max(20,e),m+s),v.detune.value=c,g.gain.setValueAtTime(1e-4,m),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),m+r);const x=l??s*.5;g.gain.setValueAtTime(Math.max(2e-4,a),m+Math.max(r,s-x)),g.gain.exponentialRampToValueAtTime(1e-4,m+s);let b=v;if(h){const M=this.ctx.createBiquadFilter();M.type=h.type||"lowpass",M.frequency.setValueAtTime(h.freq||1200,m),h.endFreq&&M.frequency.exponentialRampToValueAtTime(Math.max(40,h.endFreq),m+s),M.Q.value=d,b.connect(M),b=M}b.connect(g),f?(f.pan.value=Math.max(-1,Math.min(1,p)),g.connect(f),f.connect(u||this.sfx)):g.connect(u||this.sfx),v.start(m),v.stop(m+s+.05)}noise({dur:t=.3,gain:e=.2,delay:n=0,filter:s="lowpass",freq:a=800,endFreq:o=null,q:r=.8,attack:l=.005,pan:c=0,dest:h=null,playbackRate:d=1}){if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx.currentTime+n,p=this.ctx.createBufferSource();p.buffer=this.noiseBuffer,p.playbackRate.value=d;const m=this.ctx.createBiquadFilter();m.type=s,m.frequency.setValueAtTime(a,u),o&&m.frequency.exponentialRampToValueAtTime(Math.max(30,o),u+t),m.Q.value=r;const v=this.ctx.createGain();v.gain.setValueAtTime(1e-4,u),v.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),u+l),v.gain.exponentialRampToValueAtTime(1e-4,u+t),p.connect(m),m.connect(v);const g=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;g?(g.pan.value=Math.max(-1,Math.min(1,c)),v.connect(g),g.connect(h||this.sfx)):v.connect(h||this.sfx),p.start(u,Math.random()*1.2),p.stop(u+t+.05)}click(){this.tone({freq:680,endFreq:420,type:"triangle",dur:.07,gain:.07})}hover(){this.tone({freq:1100,endFreq:900,type:"sine",dur:.04,gain:.025})}confirm(){this.tone({freq:160,endFreq:240,type:"sawtooth",dur:.18,gain:.08,filter:{type:"lowpass",freq:900}}),this.tone({freq:320,endFreq:480,type:"triangle",dur:.3,gain:.06,delay:.05})}roar(t){if(!this.ctx||!this.settings.get("sound"))return;const e=performance.now();if(e-this.lastRoar<900)return;this.lastRoar=e;const n=t.family,s=(Math.random()-.5)*.6,a=fh[t.id];if(a){const o=a.filter(r=>this.samples.has(r.url));if(o.length){const r=this.lastSample.get(t.id),l=o.length>1?o.filter(h=>h.url!==r):o,c=l[Math.floor(Math.random()*l.length)]||o[0];if(this.playSample(c.url,{gain:c.gain,rate:c.rate??1,pan:s})){this.lastSample.set(t.id,c.url);return}}for(const r of a)this.loadSample(r)}if(n==="rodan")this.tone({freq:620,endFreq:240,type:"sawtooth",dur:1.1,gain:.15,filter:{type:"bandpass",freq:1600,endFreq:500},q:2,pan:s}),this.noise({dur:1.2,gain:.2,filter:"highpass",freq:900,endFreq:300,pan:s}),this.tone({freq:920,endFreq:380,type:"square",dur:.7,gain:.05,pan:s});else if(n==="mothra")this.tone({freq:520,endFreq:880,type:"sine",dur:1.4,gain:.1,pan:s}),this.tone({freq:784,endFreq:1174,type:"triangle",dur:1.6,gain:.06,delay:.1,pan:s}),this.tone({freq:1046,endFreq:1568,type:"sine",dur:1.2,gain:.04,delay:.22,pan:s}),this.noise({dur:1.6,gain:.06,filter:"highpass",freq:2400,pan:s});else if(n==="mecha")this.tone({freq:110,endFreq:70,type:"square",dur:.9,gain:.18,filter:{type:"lowpass",freq:500},pan:s}),this.tone({freq:880,endFreq:440,type:"sawtooth",dur:.5,gain:.08,pan:s}),this.noise({dur:.8,gain:.18,filter:"bandpass",freq:1400,q:3,pan:s}),this.tone({freq:1760,endFreq:1200,type:"sine",dur:.9,gain:.03,pan:s});else if(n==="ghidorah")this.tone({freq:210,endFreq:90,type:"sawtooth",dur:1.6,gain:.18,filter:{type:"bandpass",freq:900,endFreq:320},q:1.5,pan:s}),this.tone({freq:315,endFreq:150,type:"square",dur:1.4,gain:.07,detune:12,pan:s}),this.tone({freq:460,endFreq:220,type:"sawtooth",dur:1.2,gain:.05,detune:-18,delay:.08,pan:s}),this.noise({dur:1.7,gain:.12,filter:"bandpass",freq:1200,endFreq:400,q:1.4,pan:s});else if(n==="kong"){this.tone({freq:95,endFreq:58,type:"sawtooth",dur:1.5,gain:.22,filter:{type:"lowpass",freq:700,endFreq:220},q:2,pan:s}),this.tone({freq:142,endFreq:86,type:"square",dur:1.1,gain:.09,detune:8,pan:s}),this.noise({dur:1.5,gain:.16,filter:"bandpass",freq:520,endFreq:200,q:1.2,pan:s});for(let o=0;o<3;o++)this.tone({freq:55,endFreq:35,type:"sine",dur:.22,gain:.2,delay:.5+o*.22,pan:s})}else if(n==="shimo")this.tone({freq:62,endFreq:34,type:"sawtooth",dur:2,gain:.2,filter:{type:"lowpass",freq:420,endFreq:120},pan:s}),this.noise({dur:2.1,gain:.16,filter:"lowpass",freq:900,endFreq:180,pan:s}),this.tone({freq:180,endFreq:80,type:"sine",dur:1.8,gain:.06,pan:s});else if(n==="scylla"){this.tone({freq:300,endFreq:120,type:"sawtooth",dur:1.2,gain:.12,filter:{type:"bandpass",freq:1200,q:4},pan:s}),this.noise({dur:1.3,gain:.18,filter:"highpass",freq:1800,endFreq:600,pan:s});for(let o=0;o<5;o++)this.tone({freq:420+o*90,endFreq:300+o*60,type:"square",dur:.5,gain:.025,delay:o*.07,pan:s})}else if(n==="tiamat")this.tone({freq:70,endFreq:42,type:"sawtooth",dur:1.8,gain:.2,filter:{type:"lowpass",freq:600,endFreq:180},q:1.8,pan:s}),this.noise({dur:1.8,gain:.14,filter:"bandpass",freq:700,endFreq:220,q:1.2,pan:s}),this.tone({freq:230,endFreq:120,type:"triangle",dur:1.4,gain:.05,pan:s});else{const o=n==="godzilla"?58:62;this.tone({freq:o+18,endFreq:o-10,type:"sawtooth",dur:1.9,gain:.22,filter:{type:"lowpass",freq:900,endFreq:180},q:2.4,pan:s}),this.tone({freq:o*1.5,endFreq:o*.9,type:"square",dur:1.5,gain:.08,detune:9,pan:s}),this.tone({freq:o*.5,endFreq:o*.35,type:"sine",dur:2.2,gain:.12,pan:s}),this.noise({dur:1.8,gain:.14,filter:"bandpass",freq:600,endFreq:160,q:1.4,pan:s}),n==="godzilla"&&t.build?.evolved&&this.tone({freq:240,endFreq:120,type:"sawtooth",dur:1.5,gain:.05,delay:.15,pan:s})}}impact(t=1,e=0){const n=Math.max(.3,Math.min(2,t));this.tone({freq:120*n,endFreq:34,type:"sine",dur:.25+n*.15,gain:.18*n,pan:e}),this.noise({dur:.12+n*.08,gain:.14*n,filter:"lowpass",freq:1400,endFreq:240,pan:e}),n>.8&&this.noise({dur:.5,gain:.08*n,filter:"highpass",freq:2200,endFreq:600,pan:e})}stomp(t=1){this.tone({freq:48,endFreq:22,type:"sine",dur:.7,gain:.32*t}),this.tone({freq:90,endFreq:32,type:"sawtooth",dur:.5,gain:.1*t,filter:{type:"lowpass",freq:320}}),this.noise({dur:.65,gain:.2*t,filter:"lowpass",freq:700,endFreq:100})}explosion(t=1,e=0){this.noise({dur:1.2,gain:.28*t,filter:"lowpass",freq:2400,endFreq:90,pan:e}),this.tone({freq:70,endFreq:24,type:"sine",dur:1.1,gain:.25*t,pan:e}),this.tone({freq:160,endFreq:50,type:"sawtooth",dur:.7,gain:.1*t,filter:{type:"lowpass",freq:600},pan:e});for(let n=0;n<4;n++)this.noise({dur:.1,gain:.08,filter:"highpass",freq:1800,delay:.1+Math.random()*.6,pan:e})}glass(t=0){this.noise({dur:.5,gain:.09,filter:"highpass",freq:3200,endFreq:1800,pan:t});for(let e=0;e<7;e++)this.tone({freq:1600+Math.random()*2400,endFreq:900+Math.random()*1200,type:"sine",dur:.12+Math.random()*.2,gain:.015,delay:Math.random()*.25,pan:t})}whoosh(t=0){this.noise({dur:.35,gain:.12,filter:"bandpass",freq:600,endFreq:1800,q:1.4,pan:t})}beamStart(t,e=1.4){if(!this.ctx||!this.settings.get("sound"))return()=>{};const n=t.special,s=this.ctx.currentTime,a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.14,s+.08),a.gain.setValueAtTime(.14,s+e-.25),a.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(this.sfx);const o=this.ctx.createOscillator();o.type="sawtooth";const r=n.type==="freezeBeam"?280:n.type==="tripleBeam"?120:n.type==="godrays"?440:90;o.frequency.setValueAtTime(r,s),o.frequency.exponentialRampToValueAtTime(r*1.8,s+.15),o.frequency.exponentialRampToValueAtTime(r*.7,s+e);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n.type==="freezeBeam"?1800:700,l.Q.value=2.5,o.connect(l),l.connect(a);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.value=600;const d=this.ctx.createGain();d.gain.value=.07,c.connect(h),h.connect(d),d.connect(a);const u=this.ctx.createOscillator(),p=this.ctx.createGain();return u.frequency.value=11,p.gain.value=30,u.connect(p),p.connect(o.frequency),o.start(s),c.start(s),u.start(s),o.stop(s+e+.05),c.stop(s+e+.05),u.stop(s+e+.05),()=>{try{a.gain.cancelScheduledValues(this.ctx.currentTime),a.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05)}catch{}}}thunder(){this.noise({dur:2.4,gain:.18,filter:"lowpass",freq:600,endFreq:60,attack:.02}),this.tone({freq:52,endFreq:26,type:"sine",dur:1.8,gain:.12,delay:.15})}alert(){this.tone({freq:220,endFreq:220,type:"square",dur:.12,gain:.06}),this.tone({freq:330,endFreq:330,type:"square",dur:.12,gain:.05,delay:.16})}victory(){[130.8,164.8,196,261.6,329.6].forEach((e,n)=>{this.tone({freq:e,type:"triangle",dur:1.4,gain:.06,delay:n*.13,attack:.02}),this.tone({freq:e*.5,type:"sine",dur:1.6,gain:.05,delay:n*.13})}),this.noise({dur:1.8,gain:.05,filter:"highpass",freq:2e3,delay:.5})}defeat(){[110,98,82,55].forEach((t,e)=>this.tone({freq:t,endFreq:t*.8,type:"sawtooth",dur:1.1,gain:.07,delay:e*.25,filter:{type:"lowpass",freq:400}}))}startAmbient(){if(!this.ctx||this.ambient)return;const t=this.ctx.currentTime,e=this.ctx.createGain();e.gain.value=1e-4,e.gain.exponentialRampToValueAtTime(.09,t+3),e.connect(this.music);const n=this.ctx.createOscillator();n.type="sine",n.frequency.value=41.2;const s=this.ctx.createOscillator();s.type="triangle",s.frequency.value=61.7;const a=this.ctx.createOscillator();a.type="sine",a.frequency.value=82.4,a.detune.value=-7;const o=this.ctx.createOscillator();o.frequency.value=.06;const r=this.ctx.createGain();r.gain.value=.035,o.connect(r),r.connect(e.gain);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=280,n.connect(l),s.connect(l),a.connect(l),l.connect(e),n.start(t),s.start(t),a.start(t),o.start(t),this.ambient={g:e,osc1:n,osc2:s,osc3:a,lfo:o}}setWeather(t){if(this.weather!==t&&(this.weather=t,!!this.ctx)){if(this.rain){try{this.rain.stop()}catch{}this.rain=null}if(t==="rain"||t==="storm"){const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1200;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=7e3;const a=this.ctx.createGain();a.gain.value=t==="storm"?.16:.1,e.connect(n),n.connect(s),s.connect(a),a.connect(this.music),e.start(),this.rain={src:e,g:a}}}}setMaster(t){this.setSound(t)}}function Fl(i,t=64){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");i(n,t);const s=new Ln(e);return s.colorSpace=Ne,s}const ph=Fl((i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.8)"),e.addColorStop(.7,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)});Fl((i,t)=>{const e=i.createLinearGradient(0,0,0,t);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(t*.35,0,t*.3,t)});const mh=Fl((i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.9)"),e.addColorStop(.5,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),F1=`
attribute float aSize;
attribute float aAlpha;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = color;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (340.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,z1=`
uniform sampler2D map;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 t = texture2D(map, gl_PointCoord);
  if (t.a < 0.02) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class gh{constructor(t,e,n,s){this.max=e,this.items=[],this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e);const a=new De;a.setAttribute("position",new Mn(this.positions,3)),a.setAttribute("color",new Mn(this.colors,3)),a.setAttribute("aSize",new Mn(this.sizes,1)),a.setAttribute("aAlpha",new Mn(this.alphas,1)),a.setDrawRange(0,0);const o=new gi({uniforms:{map:{value:s}},vertexShader:F1,fragmentShader:z1,transparent:!0,depthWrite:!1,vertexColors:!0,blending:n?hn:xs});this.points=new Ll(a,o),this.points.frustumCulled=!1,this.points.renderOrder=n?4:2,t.add(this.points),this.geo=a}emit(t){this.items.length>=this.max&&this.items.shift(),this.items.push(t)}update(t){const e=this.items;let n=0;for(let s=0;s<e.length;s++){const a=e[s];if(a.life-=t,a.life<=0)continue;a.vy-=(a.gravity||0)*t;const o=Math.max(0,1-(a.drag||0)*t);a.vx*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.4&&a.vy<0&&(a.y=.4,a.vy*=-.18,a.vx*=.7,a.vz*=.7);const r=a.life/a.maxLife,l=a.fade==="in"?Math.min(1,(1-r)*4)*r:r*(a.alpha??1),c=a.size*(a.grow?1+(1-r)*a.grow:1),h=n++;this.positions[h*3]=a.x,this.positions[h*3+1]=a.y,this.positions[h*3+2]=a.z,this.colors[h*3]=a.r,this.colors[h*3+1]=a.g,this.colors[h*3+2]=a.b,this.sizes[h]=c,this.alphas[h]=Math.max(0,Math.min(1,l)),n-1!==s&&(e[n-1]=a)}e.length=n,this.geo.setDrawRange(0,n),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}clear(){this.items.length=0,this.geo.setDrawRange(0,0)}}function B1(i){return{r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255}}class H1{constructor(t,e){this.scene=t,this.settings=e;const n=e.particleCount;this.max=Math.floor(2200*n),this.additive=new gh(t,Math.floor(1200*n),!0,ph),this.normal=new gh(t,Math.floor(1600*n),!1,ph),this.debris=new G1(t,Math.floor(150*n)),this.beams=[],this.shockwaves=[],this.flashes=[],this.shake={amount:0,time:0,duration:0},this.lightPool=[],this.rain=new V1(t,e),this.enabled=!0,this.tmp=new L}setQuality(){this.rain.setQuality(this.settings.get("particles"))}shakeCamera(t,e=.35){this.settings.get("cameraShake")&&(this.shake.amount=Math.max(this.shake.amount,t),this.shake.time=Math.max(this.shake.time,e),this.shake.duration=Math.max(this.shake.duration,e))}getShake(t){const e=this.shake;if(e.time<=0)return e.amount=0,{x:0,y:0};e.time-=t;const n=e.amount*Math.max(0,e.time/Math.max(.001,e.duration));return{x:(Math.random()-.5)*n,y:(Math.random()-.5)*n}}emit(t,e,n={}){const s=this.settings.particleCount,a=Math.max(1,Math.round((n.count??10)*s)),o=n.color??16755285,r=B1(o),l=n.speed??8,c=n.spread??.6,h=n.size??2.2,d=n.life??1,u=n.gravity??0,p=n.drag??.4,m=n.grow??0,v=n.additive?this.additive:this.normal;for(let g=0;g<a;g++){const f=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1),b=l*(.35+Math.random()*.8),M=Math.sin(x)*Math.cos(f),E=Math.cos(x),R=Math.sin(x)*Math.sin(f);v.emit({x:e.x+M*c,y:Math.max(.4,e.y+E*c*.6),z:e.z+R*c,vx:M*b+(n.vx||0),vy:E*b*(n.up??1)+(n.vy||0),vz:R*b+(n.vz||0),life:d*(.6+Math.random()*.8),maxLife:d,size:h*(.6+Math.random()*.9),r:r.r,g:r.g,b:r.b,gravity:u,drag:p,grow:m,alpha:n.alpha??.9,fade:n.fade})}}dust(t,e=4,n=30,s=11049606){this.emit("dust",t,{count:n,color:s,speed:e*.8,spread:e*.5,size:e*.9,life:2.6,gravity:-1.8,drag:.7,grow:1.8,alpha:.42,up:.4}),this.emit("dust",t,{count:Math.round(n*.4),color:6971992,speed:e*.4,spread:e*.8,size:e*1.2,life:3.6,gravity:-.8,drag:.5,grow:2.4,alpha:.25,up:.2})}sparks(t,e=14,n=16761963,s=18){this.emit("sparks",t,{count:e,color:n,speed:s,spread:.4,size:1.5,life:.55,gravity:32,drag:.5,additive:!0,alpha:1})}glass(t,e=24){this.emit("glass",t,{count:e,color:12577023,speed:14,spread:1.2,size:1.2,life:1.2,gravity:26,drag:.15,additive:!0,alpha:.8})}fire(t,e=22,n=16742958,s=2.8){this.emit("fire",t,{count:e,color:n,speed:12,spread:1.2,size:s,life:.8,gravity:-7,drag:1.2,additive:!0,grow:.8,alpha:.9}),this.emit("smoke",t,{count:Math.round(e*.5),color:3354412,speed:6,spread:1.6,size:s*1.6,life:2.2,gravity:-3,drag:.8,grow:2,alpha:.35})}smoke(t,e=18,n=4933444){this.emit("smoke",t,{count:e,color:n,speed:5,spread:1.4,size:3.2,life:2.8,gravity:-2.5,drag:.8,grow:2.2,alpha:.3})}ice(t,e=24,n=12578815){this.emit("ice",t,{count:e,color:n,speed:14,spread:.9,size:1.8,life:1.3,gravity:12,drag:.4,additive:!0,alpha:.9}),this.emit("mist",t,{count:Math.round(e*.5),color:14678271,speed:5,spread:1.5,size:3,life:2.2,gravity:-1,drag:1,grow:2,alpha:.22})}acid(t,e=20,n=13041485){this.emit("acid",t,{count:e,color:n,speed:10,spread:1.1,size:2,life:1.4,gravity:18,drag:.4,additive:!0,alpha:.9}),this.emit("mist",t,{count:10,color:9437013,speed:4,spread:1.4,size:2.4,life:2,gravity:-1,drag:1,grow:1.5,alpha:.2})}blood(t,e=10){this.emit("dust",t,{count:e,color:5906207,speed:8,spread:.5,size:1.4,life:.9,gravity:22,drag:.2,alpha:.55})}explosion(t,e=1,n=16747069){this.fire(t,Math.round(35*e),n,3.2*e),this.sparks(t,Math.round(30*e),16765562,26*e),this.dust(t,8*e,30*e,9075304);const s=new Ys(new Ms({map:mh,color:n,transparent:!0,opacity:.95,blending:hn,depthWrite:!1}));s.position.copy(t),s.scale.setScalar(8*e),this.scene.add(s);const a=new Yi(n,220*e,120*e,2);a.position.copy(t),this.scene.add(a),this.flashes.push({sprite:s,light:a,life:.5,maxLife:.5,power:e}),this.shakeCamera(.7*e,.6)}shockwave(t,e,n=16761963){const s=new Eo(.82,1,64,1),a=new $e({color:n,transparent:!0,opacity:.75,side:sn,blending:hn,depthWrite:!1}),o=new ut(s,a);o.rotation.x=-Math.PI/2,o.position.set(t.x,1.2,t.z),o.scale.setScalar(1),this.scene.add(o);const r=new ut(s,a.clone());r.material.opacity=.3,r.rotation.x=-Math.PI/2,r.position.set(t.x,.7,t.z),this.scene.add(r),this.shockwaves.push({ring:o,ring2:r,life:1.2,maxLife:1.2,radius:e,color:n}),this.dust(t,e*.28,Math.round(40*this.settings.particleCount),11838604)}beam(t){const e=new $t,n=new $e({color:t.color,transparent:!0,opacity:.95,blending:hn,depthWrite:!1}),s=new $e({color:t.secondary??t.color,transparent:!0,opacity:.25,blending:hn,depthWrite:!1,side:sn}),a=new ut(new Ve(1,1,1,10,1,!0),n),o=new ut(new Ve(1,1,1,12,1,!0),s);e.add(a,o);const r=new Ys(new Ms({map:mh,color:t.color,transparent:!0,opacity:.9,blending:hn,depthWrite:!1}));r.scale.setScalar(10);const l=new Yi(t.color,300,140,2);e.add(r,l),this.scene.add(e);const c={group:e,core:a,outer:o,impact:r,light:l,coreMat:n,outerMat:s,start:t.start.clone(),end:t.end.clone(),width:t.width??2.2,life:t.duration??1.2,maxLife:t.duration??1.2,color:t.color,secondary:t.secondary,sparkTimer:0,damageTick:0,updateStart:t.updateStart||null};return this.beams.push(c),c}updateBeam(t,e,n){t.updateStart&&t.updateStart(t.start);const s=this.tmp.subVectors(t.end,t.start),a=Math.max(.1,s.length());s.normalize();const o=new L().addVectors(t.start,t.end).multiplyScalar(.5);t.group.position.copy(o),t.group.quaternion.setFromUnitVectors(new L(0,1,0),s);const r=1+Math.sin(performance.now()*.04)*.18;t.core.scale.set(t.width*.55*r,a,t.width*.55*r),t.outer.scale.set(t.width*1.5*r,a,t.width*1.5*r),t.impact.position.copy(t.end).sub(o),t.impact.scale.setScalar((t.width*4+Math.sin(performance.now()*.05)*2)*r),t.light.position.copy(t.impact.position),t.light.intensity=200+Math.random()*120;const l=t.life/t.maxLife;return t.coreMat.opacity=Math.min(1,l*3)*.95,t.outerMat.opacity=Math.min(.4,l*2)*.35,t.impact.material.opacity=Math.min(1,l*4)*.9,t.life-=e,t.sparkTimer-=e,t.sparkTimer<=0&&t.life>0&&(t.sparkTimer=.06,this.sparks(t.end,3,t.color,16)),t.life<=0?(this.scene.remove(t.group),t.core.geometry.dispose(),t.outer.geometry.dispose(),t.coreMat.dispose(),t.outerMat.dispose(),t.impact.material.dispose(),!1):!0}update(t,e){this.additive.update(t),this.normal.update(t),this.debris.update(t);for(let n=this.beams.length-1;n>=0;n--)this.updateBeam(this.beams[n],t,e)||this.beams.splice(n,1);for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.life-=t;const a=1-s.life/s.maxLife,o=1+a*s.radius;s.ring.scale.setScalar(o),s.ring2.scale.setScalar(o*.92),s.ring.material.opacity=(1-a)*.7,s.ring2.material.opacity=(1-a)*.25,s.life<=0&&(this.scene.remove(s.ring,s.ring2),s.ring.geometry.dispose(),s.ring.material.dispose(),s.ring2.material.dispose(),this.shockwaves.splice(n,1))}for(let n=this.flashes.length-1;n>=0;n--){const s=this.flashes[n];s.life-=t;const a=s.life/s.maxLife;s.sprite.scale.setScalar(8*s.power*(1+(1-a)*1.8)),s.sprite.material.opacity=a*.95,s.light.intensity=220*s.power*a,s.life<=0&&(this.scene.remove(s.sprite,s.light),s.sprite.material.dispose(),this.flashes.splice(n,1))}this.rain.update(t,e)}clear(){this.additive.clear(),this.normal.clear(),this.debris.clear();for(const t of this.beams)this.scene.remove(t.group),t.core.geometry.dispose(),t.outer.geometry.dispose(),t.coreMat.dispose(),t.outerMat.dispose(),t.impact.material.dispose();this.beams.length=0;for(const t of this.shockwaves)this.scene.remove(t.ring,t.ring2),t.ring.geometry.dispose(),t.ring.material.dispose(),t.ring2.material.dispose();this.shockwaves.length=0;for(const t of this.flashes)this.scene.remove(t.sprite,t.light),t.sprite.material.dispose();this.flashes.length=0,this.rain.clear()}}class G1{constructor(t,e){this.scene=t,this.max=e,this.items=[],this.geo=new re(1,1,1),this.materials=[new ae({color:9078141,roughness:.9}),new ae({color:6973024,roughness:.95}),new ae({color:5065286,roughness:.9}),new ae({color:10919052,roughness:.92}),new ae({color:3815998,roughness:.7,metalness:.3}),new ae({color:8149824,roughness:.9})],this.meshes=[];for(let n=0;n<e;n++){const s=new ut(this.geo,this.materials[n%this.materials.length]);s.visible=!1,s.castShadow=!0,s.receiveShadow=!0,t.add(s),this.meshes.push(s)}this.cursor=0}spawn(t,e,n,s={}){const a=this.meshes[this.cursor];this.cursor=(this.cursor+1)%this.max;const o={mesh:a,size:e,life:s.life??20,vx:n?.x||0,vy:n?.y||0,vz:n?.z||0,ax:(Math.random()-.5)*(s.spin??5),ay:(Math.random()-.5)*(s.spin??5),az:(Math.random()-.5)*(s.spin??5),settled:!1,active:!0,bounces:0};if(a.material=s.material||this.materials[Math.floor(Math.random()*this.materials.length)],a.scale.set(e.x,e.y,e.z),a.position.copy(t),a.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),a.visible=!0,this.items.push(o),this.items.length>this.max){const r=this.items.shift();r.mesh.visible=!1,r.active=!1}return o}update(t){for(let e=this.items.length-1;e>=0;e--){const n=this.items[e];if(!n.active){this.items.splice(e,1);continue}if(n.life-=t,!n.settled){n.vy-=48*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.ax*t,n.mesh.rotation.y+=n.ay*t,n.mesh.rotation.z+=n.az*t;const s=Math.max(n.size.x,n.size.y,n.size.z)*.3;n.mesh.position.y<s&&(n.mesh.position.y=s,n.vy*=-.28,n.vx*=.68,n.vz*=.68,n.ax*=.7,n.ay*=.7,n.az*=.7,n.bounces++,(Math.abs(n.vy)<2||n.bounces>4)&&(n.vy=0,n.vx*=.4,n.vz*=.4,n.ax*=.2,n.ay*=.2,n.az*=.2,n.settled=!0)),Math.abs(n.vx)+Math.abs(n.vz)<.2&&(n.settled=!0)}n.life<=0&&(n.mesh.visible=!1,n.active=!1,this.items.splice(e,1))}}clear(){for(const t of this.items)t.mesh.visible=!1;this.items.length=0}}class V1{constructor(t,e){this.scene=t,this.settings=e,this.max=1600,this.count=0,this.positions=new Float32Array(this.max*6),this.velocities=new Float32Array(this.max);const n=new De;n.setAttribute("position",new Mn(this.positions,3));const s=new _o({color:11127016,transparent:!0,opacity:.32,depthWrite:!1});this.lines=new qd(n,s),this.lines.frustumCulled=!1,this.lines.visible=!1,t.add(this.lines),this.geo=n,this.intensity=0,this.wind=0,this.setQuality(e.get("particles"))}setQuality(t){this.max=t==="low"?450:t==="medium"?900:t==="ultra"?2400:1500,this.positions.length<this.max*6&&(this.positions=new Float32Array(this.max*6),this.velocities=new Float32Array(this.max),this.geo.setAttribute("position",new Mn(this.positions,3)));for(let e=0;e<this.max;e++)this.velocities[e]||(this.velocities[e]=80+Math.random()*90);this.count=this.max,this.geo.setDrawRange(0,0)}setIntensity(t){this.intensity=t==="storm"?1:t==="rain"?.62:0,this.lines.visible=this.intensity>0,this.lines.material.opacity=t==="storm"?.42:.3,this.wind=t==="storm"?22:8}update(t,e){if(!this.intensity)return;const n=Math.floor(this.max*this.intensity),s=420,a=e?e.position.x:0,o=e?e.position.z:0;for(let r=0;r<n;r++){const l=r*6;let c=this.positions[l],h=this.positions[l+1],d=this.positions[l+2];(h<0||h>260||Math.abs(c-a)>s||Math.abs(d-o)>s)&&(c=a+(Math.random()-.5)*s*2,d=o+(Math.random()-.5)*s*2,h=120+Math.random()*140);const u=this.velocities[r];h-=u*t,c+=this.wind*t,this.positions[l]=c,this.positions[l+1]=h,this.positions[l+2]=d,this.positions[l+3]=c-this.wind*.04,this.positions[l+4]=h+3.5,this.positions[l+5]=d}this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,n*2)}clear(){this.lines.visible=!1,this.geo.setDrawRange(0,0)}}const xn={night:{top:264212,horizon:1055536,bottom:197898,sun:11126015,fog:660258,ambient:1778488,hemiSky:2374236,hemiGround:526864,sunInt:.22,hemiInt:.45,exposure:1,night:1,fogDensity:9e-4,cloud:1778742},dawn:{top:2308446,horizon:16747096,bottom:3877420,sun:16753256,fog:7035484,ambient:4471884,hemiSky:5925512,hemiGround:2759704,sunInt:1.25,hemiInt:.7,exposure:1.06,night:.42,fogDensity:75e-5,cloud:9071204},day:{top:3042484,horizon:11455456,bottom:6714749,sun:16773848,fog:10201526,ambient:6252916,hemiSky:9417944,hemiGround:4473406,sunInt:2.15,hemiInt:.95,exposure:1.02,night:0,fogDensity:5e-4,cloud:14213866},dusk:{top:1846094,horizon:15759954,bottom:3812404,sun:16756867,fog:7299176,ambient:4997192,hemiSky:7043738,hemiGround:2892324,sunInt:1.35,hemiInt:.8,exposure:1.08,night:.55,fogDensity:75e-5,cloud:9071208}};function Xi(i,t,e){return i+(t-i)*e}function on(i,t,e){const n=new Qt(i),s=new Qt(t);return n.lerp(s,e),n.getHex()}function W1(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=()=>Math.random();for(let a=0;a<38;a++){const o=40+n()*176,r=70+n()*116,l=18+n()*55,c=e.createRadialGradient(o,r,0,o,r,l);c.addColorStop(0,"rgba(255,255,255,0.5)"),c.addColorStop(.55,"rgba(255,255,255,0.18)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(o,r,l,0,Math.PI*2),e.fill()}const s=new Ln(t);return s.colorSpace=Ne,s}const X1=`
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,q1=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 bottomColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
uniform float flash;
varying vec3 vDir;
void main() {
  float h = vDir.y;
  vec3 col;
  if (h > 0.0) col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
  else col = mix(horizonColor, bottomColor, pow(clamp(-h, 0.0, 1.0), 0.45));
  float d = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
  col += sunColor * pow(d, 180.0) * 1.6;
  col += sunColor * pow(d, 12.0) * 0.12;
  col += vec3(1.0, 0.95, 0.85) * flash;
  gl_FragColor = vec4(col, 1.0);
}`;class Y1{constructor(t,e,n){this.scene=t,this.settings=e,this.effects=n,this.city=null,this.hour=19.2,this.targetHour=19.2,this.weather="clear",this.targetWeather="clear",this.timeSpeed=0,this.autoCycle=!1,this.renderer=null,this.current={...xn.dusk},this.target={...xn.dusk},this.map=null,this.mapTint=null,this.fogDensity=.0012,this.targetFog=.0012,this.flash=0,this.lightningTimer=4,this.lightning=null,this.clouds=[],this.moonSprite=null,this.sunSprite=null,this.skyMat=new gi({uniforms:{topColor:{value:new Qt(xn.dusk.top)},horizonColor:{value:new Qt(xn.dusk.horizon)},bottomColor:{value:new Qt(xn.dusk.bottom)},sunColor:{value:new Qt(xn.dusk.sun)},sunDir:{value:new L(.4,.3,-.8)},flash:{value:0}},vertexShader:X1,fragmentShader:q1,side:En,depthWrite:!1,fog:!1}),this.sky=new ut(new Nn(3e3,32,20),this.skyMat),this.sky.frustumCulled=!1,t.add(this.sky),this.hemi=new Nu(xn.dusk.hemiSky,xn.dusk.hemiGround,xn.dusk.hemiInt),t.add(this.hemi),this.ambient=new Fu(xn.dusk.ambient,.55),t.add(this.ambient),this.sun=new io(xn.dusk.sun,xn.dusk.sunInt),this.sun.castShadow=e.get("shadows"),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-260,this.sun.shadow.camera.right=260,this.sun.shadow.camera.top=260,this.sun.shadow.camera.bottom=-260,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=1200,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=1.2,this.sun.position.set(300,500,200),this.sun.target.position.set(0,0,0),t.add(this.sun,this.sun.target),this.fill=new io(10467032,.38),this.fill.position.set(-220,320,380),this.fill.target.position.set(0,40,0),t.add(this.fill,this.fill.target),this.lightningLight=new io(14543615,0),this.lightningLight.position.set(-200,500,100),t.add(this.lightningLight);const s=new De,a=new Float32Array(900*3);for(let l=0;l<900;l++){const c=Math.random()*Math.PI*2,h=Math.random()*.85+.1,d=Math.sqrt(1-h*h);a[l*3]=Math.cos(c)*d*2600,a[l*3+1]=h*2600,a[l*3+2]=Math.sin(c)*d*2600}s.setAttribute("position",new Mn(a,3)),this.stars=new Ll(s,new Cl({color:13491455,size:3.2,transparent:!0,opacity:0,sizeAttenuation:!0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const o=this.makeGlowTexture();this.sunSprite=new Ys(new Ms({map:o,color:16770736,transparent:!0,opacity:.9,blending:hn,depthWrite:!1,fog:!1})),this.sunSprite.scale.setScalar(260),t.add(this.sunSprite),this.moonSprite=new Ys(new Ms({map:o,color:14214399,transparent:!0,opacity:.8,blending:hn,depthWrite:!1,fog:!1})),this.moonSprite.scale.setScalar(150),t.add(this.moonSprite);const r=W1();for(let l=0;l<16;l++){const c=new Ms({map:r,color:9071204,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),h=new Ys(c),d=Math.random()*Math.PI*2,u=500+Math.random()*1400;h.position.set(Math.cos(d)*u,260+Math.random()*260,Math.sin(d)*u);const p=420+Math.random()*620;h.scale.set(p,p*.42,1),h.userData.speed=2+Math.random()*5,t.add(h),this.clouds.push(h)}this.scene.fog=new Tl(xn.dusk.fog,this.fogDensity),this.lightningGroup=new $t,this.lightningGroup.visible=!1,t.add(this.lightningGroup),this.lightningLife=0,this.applyHour(19.2,!0),this.setWeather("clear",!0)}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.15,"rgba(255,255,255,0.95)"),n.addColorStop(.4,"rgba(255,255,255,0.32)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Ln(t);return s.colorSpace=Ne,s}attachCity(t){this.city=t,this.applyCityState()}attachRenderer(t){this.renderer=t}setMapTheme(t){this.map=t||null,this.mapTint=t?{fog:t.fog,horizon:t.sky??t.fog,top:t.skyTop??t.sky??t.fog,ambient:t.accent,hemiSky:t.accent,ground:t.ground}:null,this.applyHour(this.hour,!1)}snapAtmosphere(){this.applyHour(this.hour,!0),this.fogDensity=this.targetFog,this.applyCityState(),this.applyAtmosphereNow()}applyAtmosphereNow(){const t=this.current;this.skyMat.uniforms.topColor.value.setHex(t.top),this.skyMat.uniforms.horizonColor.value.setHex(t.horizon),this.skyMat.uniforms.bottomColor.value.setHex(t.bottom),this.skyMat.uniforms.sunColor.value.setHex(t.sun),this.scene.fog.color.setHex(t.fog),this.scene.fog.density=this.fogDensity}setShadows(t){this.sun.castShadow=t,this.renderer&&(this.renderer.shadowMap.enabled=t,this.renderer.shadowMap.needsUpdate=!0)}setTimePreset(t){const e={night:.5,sunrise:6.2,dawn:6.2,day:12,noon:12,sunset:18.4,dusk:18.4};e[t]!==void 0&&this.setHour(e[t])}setHour(t){this.targetHour=(t%24+24)%24,this.hour=this.targetHour,this.applyHour(this.targetHour,!1)}samplePalette(t){const e=[[0,"night"],[5,"night"],[6.2,"dawn"],[8.5,"day"],[16.5,"day"],[18.4,"dusk"],[20,"night"],[24,"night"]];for(let n=0;n<e.length-1;n++){const[s,a]=e[n],[o,r]=e[n+1];if(t>=s&&t<=o){const l=(t-s)/Math.max(1e-4,o-s),c=xn[a],h=xn[r];return{top:on(c.top,h.top,l),horizon:on(c.horizon,h.horizon,l),bottom:on(c.bottom,h.bottom,l),sun:on(c.sun,h.sun,l),fog:on(c.fog,h.fog,l),ambient:on(c.ambient,h.ambient,l),hemiSky:on(c.hemiSky,h.hemiSky,l),hemiGround:on(c.hemiGround,h.hemiGround,l),sunInt:Xi(c.sunInt,h.sunInt,l),hemiInt:Xi(c.hemiInt,h.hemiInt,l),exposure:Xi(c.exposure,h.exposure,l),night:Xi(c.night,h.night,l),fogDensity:Xi(c.fogDensity,h.fogDensity,l),cloud:on(c.cloud,h.cloud,l)}}}return{...xn.night}}applyHour(t,e=!1){this.hour=t;const n=this.samplePalette(t);this.mapTint&&(n.fog=on(n.fog,this.mapTint.fog,.58),n.horizon=on(n.horizon,this.mapTint.horizon,.42),n.top=on(n.top,this.mapTint.top,.45),n.hemiSky=on(n.hemiSky,this.mapTint.hemiSky,.3),n.ambient=on(n.ambient,this.mapTint.ambient,.16),n.bottom=on(n.bottom,this.mapTint.ground,.2),this.map?.id==="arctic"?(n.hemiInt*=1.4,n.ambient=on(n.ambient,3828362,.34),n.exposure*=1.1):this.map?.id==="hollow"&&(n.hemiInt*=1.22,n.exposure*=1.05)),this.target=n,e&&(this.current={...n});const s=(t-6)/12*Math.PI;this.sunDir=new L(Math.cos(s)*.8,Math.sin(s),.35).normalize(),this.moonDir=this.sunDir.clone().multiplyScalar(-1),this.applyCityState()}applyCityState(){if(!this.city)return;const t=this.current.night??0;this.city.setNight(t),this.city.setFog(this.current.fog,this.fogDensity)}setWeather(t,e=!1){this.weather=t,this.targetWeather=t,this.effects&&this.effects.rain.setIntensity(t),t==="clear"&&(this.targetFog=this.current.fogDensity*.7),t==="rain"&&(this.targetFog=Math.max(7e-4,this.current.fogDensity*.95)),t==="storm"&&(this.targetFog=Math.max(.0011,this.current.fogDensity*1.25)),t==="fog"&&(this.targetFog=Math.max(.004,this.current.fogDensity*4.5)),e&&(this.fogDensity=this.targetFog),this.city&&this.city.setWetness(t==="rain"||t==="storm")}update(t,e){this.autoCycle&&(this.hour=(this.hour+t*.012)%24,this.applyHour(this.hour));const n=1-Math.exp(-t*1.2),s=this.current,a=this.target;for(const c of["sunInt","hemiInt","exposure","night","fogDensity"])s[c]=Xi(s[c],a[c],n);for(const c of["top","horizon","bottom","sun","fog","ambient","hemiSky","hemiGround","cloud"])s[c]=on(s[c],a[c],n);this.fogDensity=Xi(this.fogDensity,this.targetFog,n),this.skyMat.uniforms.topColor.value.setHex(s.top),this.skyMat.uniforms.horizonColor.value.setHex(s.horizon),this.skyMat.uniforms.bottomColor.value.setHex(s.bottom),this.skyMat.uniforms.sunColor.value.setHex(s.sun),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.flash.value=this.flash;const o=Math.max(0,this.sunDir.y),r=s.night,l=this.weather==="storm"?.58:this.weather==="rain"?.78:this.weather==="fog"?.68:1;this.sun.position.copy(this.sunDir).multiplyScalar(600),this.sun.intensity=s.sunInt*l,this.sun.color.setHex(s.sun),this.hemi.intensity=s.hemiInt*(1.05+o*.25),this.hemi.color.setHex(s.hemiSky),this.hemi.groundColor.setHex(s.hemiGround),this.ambient.color.setHex(s.ambient),this.ambient.intensity=.5+r*.4,this.fill.intensity=(.42+r*.26)*l,this.fill.color.setHex(this.weather==="storm"?11125992:s.hemiSky),this.stars.material.opacity=Math.max(0,r-.15)*.9,this.stars.visible=this.stars.material.opacity>.02,this.sunSprite.position.copy(this.sunDir).multiplyScalar(2400),this.sunSprite.material.color.setHex(s.sun),this.sunSprite.material.opacity=Math.max(0,.85-r*.6)*(this.weather==="clear"?1:.3),this.moonSprite.position.copy(this.moonDir).multiplyScalar(2400),this.moonSprite.material.opacity=Math.max(0,r*.9-.05),this.scene.fog.color.setHex(s.fog),this.scene.fog.density=this.fogDensity,this.renderer&&(this.renderer.toneMappingExposure=s.exposure),this.applyCityState();for(const c of this.clouds)c.position.x+=c.userData.speed*t*(this.weather==="storm"?3:1),c.position.x>1900&&(c.position.x=-1900),c.material.color.setHex(s.cloud),c.material.opacity=(this.weather==="fog"?.2:this.weather==="storm"?.55:.32)*(.6+r*.4);if(this.weather==="storm"&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.triggerLightning(e),this.lightningTimer=2.2+Math.random()*5.5)),this.lightningLife>0){this.lightningLife-=t;const c=Math.max(0,this.lightningLife/.35);this.flash=c*.35,this.lightningLight.intensity=c*3.5,this.lightningGroup.visible=c>0,this.lightningLife<=0&&(this.lightningGroup.visible=!1,this.flash=0)}else this.lightningLight.intensity=0,this.flash=0}triggerLightning(t){const e=t?t.position.x:0,n=t?t.position.z:0,s=e+(Math.random()-.5)*500,a=n+(Math.random()-.5)*500;for(;this.lightningGroup.children.length;)this.lightningGroup.remove(this.lightningGroup.children[0]);const o=[];let r=s,l=500,c=a;for(let u=0;u<14;u++)o.push(new L(r,l,c)),r+=(Math.random()-.5)*35,l-=32+Math.random()*12,c+=(Math.random()-.5)*35;const h=new De().setFromPoints(o),d=new Rl(h,new _o({color:13625087,transparent:!0,opacity:.95,blending:hn,depthWrite:!1}));this.lightningGroup.add(d),this.lightningGroup.visible=!0,this.lightningLife=.35,this.lightningLight.position.set(s,400,a),this.onThunder&&this.onThunder()}dispose(){this.scene.remove(this.sky,this.hemi,this.ambient,this.sun,this.sun.target,this.fill,this.fill.target,this.lightningLight,this.stars,this.sunSprite,this.moonSprite,this.lightningGroup);for(const t of this.clouds)this.scene.remove(t),t.material.dispose();this.sky.geometry.dispose(),this.skyMat.dispose()}}const zl=[{id:"hongkong",name:"Hong Kong",short:"HONG KONG",region:"NEON RUINS",tagline:"A drowning metropolis beneath a storm of titans.",description:"Dense skyscrapers, harbor cranes and neon avenues. The classic MonsterVerse kill box.",weather:"storm",time:"sunset",accent:14136426,ground:2829616,fog:7299176,sky:15759954,skyTop:1846094},{id:"hollow",name:"Hollow Earth",short:"HOLLOW EARTH",region:"PRIMORDIAL WILDERNESS",tagline:"A lost world of titanic jungle and crystal light.",description:"Ancient stone temples, glowing crystal spires and a primordial canopy beneath a violet sky.",weather:"clear",time:"day",accent:8257456,ground:2702122,fog:5929576,sky:6982266,skyTop:2366016},{id:"arctic",name:"Arctic Outpost",short:"ARCTIC",region:"FROZEN FRONTIER",tagline:"The end of the world, lit by aurora and reactor fire.",description:"A frozen research outpost, shattered ice shelf and aurora-lit titan graveyard.",weather:"clear",time:"night",accent:9427199,ground:12113120,fog:10471644,sky:3107466,skyTop:530995}],$1=Object.fromEntries(zl.map(i=>[i.id,i]));function Js(i){return $1[i]||zl[0]}const rn=Math.PI*2,xe=(()=>{let i=1337;return()=>(i=i*1664525+1013904223>>>0)/4294967296})();function $n(i,t=0,e=0,n=0,s=0,a=0,o=0){const r=new $t;return r.position.set(t,e,n),r.rotation.set(s,a,o),i.add(r),r}function Ge(i,t,e,n=0,s=0,a=0,o=0,r=0,l=0){const c=new ut(t,e);return c.position.set(n,s,a),c.rotation.set(o,r,l),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function qa(i,t,e){return new re(i,t,e)}function xh(i,t,e,n=8){return new Ve(i,t,e,n)}function vh(i,t,e=8){return new Qn(i,t,e)}function K1(i,t,e,n,s,a,o,r,l=14,c=10){return Ge(i,new Nn(1,l,c),t,e,n,s,0,0,0).scale.set(a,o,r)}function fr(i,t,e,n,s,a,o,r=0){const l=$n(i,e,n,s,0,0,r),c=Ge(l,new Qn(a,o,5),t,0,o/2,0);return c.scale.z=.7,l}function Ni(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Z1(){const i=Ni(512,512),t=i.getContext("2d");t.fillStyle="#2b2d30",t.fillRect(0,0,512,512);for(let n=0;n<9e3;n++){const s=30+Math.random()*40;t.fillStyle=`rgba(${s},${s},${s+2},${.2+Math.random()*.4})`,t.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}for(let n=0;n<18;n++){t.strokeStyle="rgba(12,12,14,0.55)",t.lineWidth=1+Math.random()*2;let s=Math.random()*512,a=Math.random()*512;t.beginPath(),t.moveTo(s,a);for(let o=0;o<5;o++)s+=(Math.random()-.5)*50,a+=(Math.random()-.5)*50,t.lineTo(s,a);t.stroke()}const e=new Ln(i);return e.colorSpace=Ne,e.wrapS=e.wrapT=Xn,e.repeat.set(18,18),e}function J1(){const i=Ni(256,256),t=i.getContext("2d");t.fillStyle="#6d6c68",t.fillRect(0,0,256,256);for(let n=0;n<4e3;n++){const s=70+Math.random()*70;t.fillStyle=`rgba(${s},${s},${s-3},0.25)`,t.fillRect(Math.random()*256,Math.random()*256,1,1)}t.strokeStyle="rgba(40,40,38,0.35)",t.lineWidth=1;for(let n=0;n<6;n++)t.beginPath(),t.moveTo(n*42,0),t.lineTo(n*42,256),t.stroke();const e=new Ln(i);return e.colorSpace=Ne,e.wrapS=e.wrapT=Xn,e.repeat.set(5,5),e}function j1(i){const n=Ni(128,256),s=Ni(128,256),a=n.getContext("2d"),o=s.getContext("2d"),r=(()=>{let x=i*99991;return()=>(x=x*1664525+1013904223>>>0)/4294967296})(),l=[["#2b3038","#3a414c","#6f7885"],["#4a443c","#5b5348","#8b7d68"],["#34302f","#45403d","#76675b"],["#26343c","#33454f","#6e8790"],["#3c2f35","#4c3b43","#8c6c78"],["#30383a","#3d4749","#6e807f"]],c=l[Math.floor(r()*l.length)];a.fillStyle=c[0],a.fillRect(0,0,128,256),o.fillStyle="#000",o.fillRect(0,0,128,256);const h=5+Math.floor(r()*4),d=12+Math.floor(r()*8),u=7,p=5,m=(128-u*2)/h,v=(256-p*2)/d;for(let x=0;x<d;x++)for(let b=0;b<h;b++){const M=u+b*m+m*.14,E=p+x*v+v*.16,R=m*.72,y=v*.62,T=r()>.42,D=r()>.5?c[1]:c[2];if(a.fillStyle=D,a.fillRect(M,E,R,y),a.fillStyle="rgba(255,255,255,0.06)",a.fillRect(M+1,E+1,R*.4,y*.3),T){const P=r()>.32;o.fillStyle=P?`rgba(255,${190+r()*40},${110+r()*60},${.55+r()*.4})`:`rgba(${120+r()*60},${210+r()*40},255,${.5+r()*.4})`,o.fillRect(M,E,R,y),o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(M+R*.5,E,1,y)}r()>.9&&(a.fillStyle="rgba(20,20,22,0.7)",a.fillRect(M-2,E+y+1,R+4,2))}if(r()>.5){a.fillStyle="rgba(0,0,0,0.25)";for(let x=0;x<h;x++)a.fillRect(u+x*m,0,1.5,256)}const g=new Ln(n);g.colorSpace=Ne,g.wrapS=g.wrapT=Xn;const f=new Ln(s);return f.colorSpace=Ne,f.wrapS=f.wrapT=Xn,{map:g,emissive:f,palette:c}}function Q1(){const i=Ni(128,128),t=i.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(18,16,14,0.92)",t.lineWidth=1.4;for(let n=0;n<7;n++){let s=64+(Math.random()-.5)*20,a=64+(Math.random()-.5)*20;t.beginPath(),t.moveTo(s,a);for(let o=0;o<7;o++)s+=(Math.random()-.5)*22,a+=(Math.random()-.5)*22,t.lineTo(s,a),Math.random()>.6&&t.moveTo(s,a);t.stroke()}const e=new Ln(i);return e.colorSpace=Ne,e}function tx(i,t){const e=Ni(256,64),n=e.getContext("2d");n.clearRect(0,0,256,64),n.font='bold 40px "Arial Narrow", sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor=t,n.shadowBlur=18,n.fillStyle=t,n.fillText(i,128,32),n.shadowBlur=0,n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=1.5,n.strokeText(i,128,32);const s=new Ln(e);return s.colorSpace=Ne,s}function ex(){const i=Ni(512,160),t=i.getContext("2d");t.clearRect(0,0,512,160);for(let n=0;n<46;n++){const s=Math.random()*512,a=8+Math.random()*34,o=60+Math.random()*100,r=t.createLinearGradient(0,160-o,0,160),l=150+Math.random()*70;r.addColorStop(0,`hsla(${l}, 90%, 70%, 0)`),r.addColorStop(.35,`hsla(${l}, 95%, 62%, ${.18+Math.random()*.2})`),r.addColorStop(.8,`hsla(${l+30}, 90%, 60%, ${.08+Math.random()*.12})`),r.addColorStop(1,`hsla(${l+60}, 90%, 55%, 0)`),t.fillStyle=r,t.fillRect(s,160-o,a,o)}const e=new Ln(i);return e.colorSpace=Ne,e.wrapS=e.wrapT=Xn,e}function nx(){const i=Ni(256,256),t=i.getContext("2d"),e=t.createImageData(256,256);for(let s=0;s<e.data.length;s+=4){const a=120+Math.random()*60;e.data[s]=a,e.data[s+1]=a,e.data[s+2]=255,e.data[s+3]=255}t.putImageData(e,0,0);const n=new Ln(i);return n.wrapS=n.wrapT=Xn,n.repeat.set(24,24),n}class Ya{constructor(t,e,n,s){this.city=t,this.x=e,this.z=n,this.width=s.width,this.depth=s.depth,this.height=s.height,this.halfW=s.width/2,this.halfD=s.depth/2,this.style=s.style,this.maxHp=s.hp,this.hp=s.hp,this.sectionCount=s.sections,this.sectionHeight=s.height/s.sections,this.sections=[],this.destroyed=!1,this.burning=0,this.smokeTimer=0,this.group=new $t,this.group.position.set(e,0,n),t.group.add(this.group),this.box=new Ts,this.updateBox(),this.build(s)}build(t){const{width:e,depth:n,height:s,style:a}=t,o=this.city,r=a==="temple"||a==="ice";let l;if(r){const g=a==="temple"?o.templeMat:o.iceMat;l=g.clone(),l.map=g.map.clone(),l.map.needsUpdate=!0,l.map.repeat.set(Math.max(1,e/12),Math.max(1,s/12)),a==="temple"&&l.color.offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.08),this.themed=!0}else{const g=o.windowTextures[Math.floor(Math.random()*o.windowTextures.length)],f=g.map.clone(),x=g.emissive.clone();f.needsUpdate=!0,x.needsUpdate=!0,f.repeat.set(Math.max(1,e/7),Math.max(2,s/9)),x.repeat.copy(f.repeat),l=new ae({map:f,emissiveMap:x,emissive:16777215,emissiveIntensity:0,color:16777215,roughness:a==="glass"?.26:.72,metalness:a==="glass"?.42:.08,side:mi}),o.windowMaterials.push(l)}this.material=l;const c=o.concreteMat,h=new ut(new re(e+3,2,n+3),c);h.position.y=1,h.castShadow=!0,h.receiveShadow=!0,this.group.add(h);const d=this.sectionCount;let u=e,p=n;for(let g=0;g<d;g++){const f=this.sectionHeight,x=2+g*f+f/2,b=new ut(o.boxGeo,l);b.position.set(0,x,0),b.scale.set(u,f,p),b.castShadow=!0,b.receiveShadow=!0,this.group.add(b);const M=this.maxHp/d*1.18;if(this.sections.push({mesh:b,hp:M,maxHp:M,y:x,height:f,width:u,depth:p,destroyed:!1,cracks:[]}),g>0){const E=new ut(new re(u+.4,.5,p+.4),o.darkConcreteMat);E.position.y=x-f/2,E.castShadow=!1,E.receiveShadow=!0,this.group.add(E),this.sections[g].band=E}u*=.965,p*=.965}const m=2+s;this.roof=new $t,this.roof.position.y=m,this.group.add(this.roof);const v=o.darkConcreteMat;if(a==="temple"){let g=e*.82,f=n*.82;for(let b=0;b<3;b++){const M=new ut(new re(g,2.4,f),l);M.position.y=1.2+b*2.3,M.castShadow=!0,M.receiveShadow=!0,this.roof.add(M),g*=.72,f*=.72}const x=new ut(new Qn(1.3+Math.random()*1.4,7+Math.random()*10,5),o.crystalMat);x.position.y=10,x.castShadow=!0,this.roof.add(x),this.crownShard=x}else if(a==="ice"){const g=new ut(new Ve(.22,.35,12+Math.random()*10,6),o.metalMat);g.position.set((Math.random()-.5)*e*.35,8,(Math.random()-.5)*n*.35),g.castShadow=!0,this.roof.add(g);const f=new ut(new Nn(.7,7,5),o.crystalMat);f.position.copy(g.position),f.position.y+=g.geometry.parameters.height/2+.6,this.roof.add(f);const x=new ut(new re(e*.4,.35,n*.24),o.metalMat);x.position.set(0,.4,0),x.rotation.z=.22,x.castShadow=!0,this.roof.add(x)}else{const g=new ut(new Ve(e*.13,e*.13,4,10),v);g.position.set((Math.random()-.5)*e*.35,2,(Math.random()-.5)*n*.35),g.castShadow=!0,this.roof.add(g);const f=new ut(new re(3,2,3),v);if(f.position.set((Math.random()-.5)*e*.5,1,(Math.random()-.5)*n*.5),f.castShadow=!0,this.roof.add(f),Math.random()>.35){const x=new ut(new Ve(.18,.25,10+Math.random()*18,5),o.metalMat);x.position.set((Math.random()-.5)*e*.4,10,(Math.random()-.5)*n*.4),x.castShadow=!0,this.roof.add(x);const b=new ut(new Nn(.55,6,5),o.redGlowMat);b.position.copy(x.position),b.position.y+=x.geometry.parameters.height/2,this.roof.add(b)}}if(r||a==="commercial"||Math.random()>.55){const g=a==="temple",f=a==="ice",x=g?["HOLLOW","PRIME","ANCIENT","TITAN","ECHO"]:f?["MONARCH","OUTPOST","SECTOR 7","ARCTIC","REACTOR"]:["九龍","HONG KONG","MONSTER","NIGHT MARKET","KAIJU","九龙城","APEX","TITAN"],b=g?["#7dffb0","#a8ffd8","#5fe8c0","#d8ffe8"]:f?["#8fd8ff","#cfefff","#6fb8e8","#d8f4ff"]:["#ff3b5c","#ffb23b","#3bffe8","#ff5cf0","#8dff5c"],M=x[Math.floor(Math.random()*x.length)],E=b[Math.floor(Math.random()*b.length)],R=tx(M,E),y=new ut(new ln(g?16:12,g?4:3),new $e({map:R,transparent:!0,depthWrite:!1,toneMapped:!1,side:sn}));y.position.set((Math.random()-.5)*e*.5,6+Math.random()*Math.max(4,s*.5),n/2+.15),this.group.add(y),this.neon=y,this.neonBaseOpacity=.95}if(s>90&&a!=="temple"&&a!=="ice"){const g=new ut(new Nn(.8,6,5),o.redGlowMat);g.position.set(0,2+s+1.5,0),this.group.add(g),this.warningLight=g}this.updateBox()}updateBox(){this.box.min.set(this.x-this.halfW,0,this.z-this.halfD),this.box.max.set(this.x+this.halfW,this.height,this.z+this.halfD)}addCrack(t){if(!t||t.destroyed||t.cracks.length>=3)return;const e=new $e({map:this.city.crackTex,transparent:!0,opacity:.72,depthWrite:!1,color:1118481,side:sn,polygonOffset:!0,polygonOffsetFactor:-1}),n=new ln(t.width*(.5+Math.random()*.4),t.height*(.45+Math.random()*.4)),s=new ut(n,e);Math.random()>.5?(s.position.set(t.width/2+.06,0,(Math.random()-.5)*t.depth*.5),s.rotation.y=Math.PI/2):s.position.set((Math.random()-.5)*t.width*.5,0,t.depth/2+.06),s.position.y=0,t.mesh.add(s),t.cracks.push(s)}damage(t,e,n={}){if(this.destroyed||t<=0)return 0;this.hp-=t;const s=this.sections.filter(r=>!r.destroyed);if(!s.length)return this.collapseFrom(0),t;let a=s[s.length-1];if(e){const r=e.y,l=s.find(c=>r>=c.y-c.height/2&&r<=c.y+c.height/2);l&&(a=l)}a.hp-=t,this.addCrack(a);const o=this.city;if(Math.random()<.8){const r=new L(this.x+(Math.random()-.5)*this.width*.9,a.y+(Math.random()-.5)*a.height,this.z+this.depth/2+.5);o.effects.glass(r,Math.floor(5+t*.18)),Math.random()<.4&&o.audio.glass()}if(Math.random()<.45&&o.effects.dust(new L(this.x+(Math.random()-.5)*this.width,a.y,this.z+this.depth/2),3,6,9406331),this.hp<this.maxHp*.55&&(this.burning=Math.max(this.burning,3)),a.hp<=0||this.hp<=0){const r=this.sections.indexOf(a);this.collapseFrom(r)}return t}collapseFrom(t){if(this.destroyed)return;const e=this.city,n=this.sections;t=Math.max(0,Math.min(t,n.length-1));let s=!1;for(let o=t;o<n.length;o++){const r=n[o];if(r.destroyed)continue;s=!0,r.destroyed=!0,r.mesh.visible=!1,r.band&&(r.band.visible=!1);const l=Math.max(2,Math.floor(3*e.settings.destructionScale));for(let c=0;c<l;c++){const h=new L(r.width*(.15+Math.random()*.28),Math.max(1.5,r.height*(.18+Math.random()*.3)),r.depth*(.15+Math.random()*.28)),d=new L(this.x+(Math.random()-.5)*r.width*.9,r.y+(Math.random()-.5)*r.height,this.z+(Math.random()-.5)*r.depth*.9);e.effects.debris.spawn(d,h,{x:(Math.random()-.5)*28,y:4+Math.random()*18,z:(Math.random()-.5)*28},{spin:4,life:18+Math.random()*14})}e.effects.dust(new L(this.x,Math.max(2,r.y-r.height/2),this.z),r.width*.45,24,10129280),e.effects.smoke(new L(this.x,r.y,this.z),8,5590084);for(let c=0;c<5;c++){const h=new ut(new Ve(.08,.08,4+Math.random()*5,4),e.metalMat);h.position.set(this.x+(Math.random()-.5)*r.width,r.y-r.height/2,this.z+(Math.random()-.5)*r.depth),h.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),e.group.add(h)}}if(!s)return;const a=n.filter(o=>!o.destroyed);if(this.height=a.length?Math.max(2,a[a.length-1].y+a[a.length-1].height/2):0,this.updateBox(),this.height<4){this.destroyed=!0,this.burning=8;for(let o=0;o<8;o++){const r=new L(3+Math.random()*8,1+Math.random()*3,3+Math.random()*8);e.effects.debris.spawn(new L(this.x+(Math.random()-.5)*this.width,2,this.z+(Math.random()-.5)*this.depth),r,{x:0,y:2,z:0},{life:60,spin:.5})}}e.effects.shakeCamera(.4,.8),e.audio.explosion(.9),e.destructionCount++,e.onDestruction?.(this)}update(t){if(this.burning>0&&(this.burning-=t,this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=.35+Math.random()*.5;const e=4+Math.random()*Math.max(4,this.height);this.city.effects.fire(new L(this.x+(Math.random()-.5)*this.width,e,this.z+(Math.random()-.5)*this.depth),3,16742958,2.2),this.city.effects.smoke(new L(this.x+(Math.random()-.5)*this.width,e+3,this.z+(Math.random()-.5)*this.depth),4,3814448)}if(this.warningLight){const e=(performance.now()*.001+this.x)%2<.25;this.warningLight.visible=e}if(this.neon){const e=Math.sin(performance.now()*.002+this.z)>.96?.2:1;this.neon.material.opacity=(.4+this.city.night*.6)*e}}}class Mh{constructor(t,e){this.city=t,this.road=e.road,this.axis=e.axis,this.lane=e.lane,this.dir=e.dir,this.speed=e.speed,this.pos=e.pos,this.type=e.type,this.group=new $t,this.wreck=null,this.alive=!0,this.stopped=0,this.crushTimer=0,this.build(),t.group.add(this.group),this.place()}build(){const t=this.city,e=[11811378,3104670,15262422,2237995,14066990,4161367,9190002],n=e[Math.floor(Math.random()*e.length)],s=new ae({color:n,roughness:.35,metalness:.55}),a=t.vehicleDarkMat,o=this.type==="bus"?14:this.type==="truck"?11:7.5,r=this.type==="bus"?3.4:3.2,l=this.type==="bus"?4.2:2.4,c=new ut(new re(r,l,o),s);c.position.y=1.4+l/2,c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const h=new ut(new re(r*.9,l*.7,o*.4),a);h.position.set(0,1.4+l+l*.28,-o*.08),h.castShadow=!0,this.group.add(h),this.type==="bus"&&h.scale.set(1,.8,1.7);for(const p of[-1,1])for(const m of[-1,1]){const v=new ut(t.vehicleWheelGeo,a);v.position.set(p*r*.52,1.1,m*o*.3),v.rotation.z=Math.PI/2,v.castShadow=!0,this.group.add(v)}const d=new $e({color:16773828,toneMapped:!1}),u=new $e({color:16722474,toneMapped:!1});for(const p of[-1,1]){const m=new ut(new re(.6,.3,.1),d);m.position.set(p*r*.3,1.8,-o/2-.05),this.group.add(m);const v=new ut(new re(.5,.25,.1),u);v.position.set(p*r*.3,1.8,o/2+.05),this.group.add(v)}this.headMat=d,this.bodyMat=s,this.len=o,this.width=r}place(){this.axis==="x"?(this.group.position.set(this.pos,0,this.road+this.lane),this.group.rotation.y=this.dir>0?Math.PI/2:-Math.PI/2):(this.group.position.set(this.road+this.lane,0,this.pos),this.group.rotation.y=this.dir>0?0:Math.PI)}crush(t=1,e=null){this.alive&&(this.alive=!1,this.wreck={vx:(e?.x||Math.random()-.5)*22*t,vy:8+Math.random()*16*t,vz:(e?.z||Math.random()-.5)*22*t,ax:(Math.random()-.5)*8,ay:(Math.random()-.5)*8,az:(Math.random()-.5)*8,life:30},this.crushTimer=30,this.city.effects.sparks(this.group.position.clone().setY(4),12,16757575,20),this.city.effects.fire(this.group.position.clone().setY(4),8,16742958,2),this.city.audio.impact(1.2),Math.random()<.4&&this.city.audio.explosion(.6))}update(t,e){if(!this.alive){if(this.wreck){const a=this.wreck;a.vy-=42*t,this.group.position.x+=a.vx*t,this.group.position.y+=a.vy*t,this.group.position.z+=a.vz*t,this.group.rotation.x+=a.ax*t,this.group.rotation.y+=a.ay*t,this.group.rotation.z+=a.az*t,this.group.position.y<.6&&(this.group.position.y=.6,a.vy*=-.25,a.vx*=.6,a.vz*=.6,a.ax*=.6,a.az*=.6),a.life-=t,a.life<0&&(this.group.visible=!1,this.wreck=null)}return}let n=!1;for(const a of e)if(this.group.position.distanceTo(a.root.position)<55){n=!0;break}n?this.stopped=Math.min(1,this.stopped+t*4):this.stopped=Math.max(0,this.stopped-t*1.5),this.stopped<.4&&(this.pos+=this.dir*this.speed*t*(1-this.stopped));const s=260;this.pos>s&&(this.pos=-s),this.pos<-s&&(this.pos=s),this.place(),this.headMat&&this.headMat.color.setHex(this.city.night>.4?16773828:16775133)}}class yh{constructor(t,e,n){this.city=t,this.group=new $t,this.group.position.set(e,0,n);const s=[14271392,9067076,4869976,3038074,9056058,4155983,14209736],a=s[Math.floor(Math.random()*s.length)],o=new ae({color:a,roughness:.8});this.body=new ut(new $s(.42,1.15,4,6),o),this.body.position.y=1.9,this.body.castShadow=!0,this.group.add(this.body);const r=new ut(new Nn(.34,8,6),new ae({color:13212274,roughness:.7}));r.position.y=3,r.castShadow=!0,this.group.add(r),this.legL=new ut(new $s(.14,.9,3,5),new ae({color:2435118})),this.legL.position.set(-.22,.85,0),this.group.add(this.legL),this.legR=this.legL.clone(),this.legR.position.x=.22,this.group.add(this.legR),this.armL=new ut(new $s(.11,.75,3,5),o),this.armL.position.set(-.55,2.1,0),this.group.add(this.armL),this.armR=this.armL.clone(),this.armR.position.x=.55,this.group.add(this.armR),this.alive=!0,this.speed=2.5+Math.random()*2,this.dir=Math.random()*rn,this.panic=0,this.walk=Math.random()*rn,this.turn=0,t.group.add(this.group)}kill(){this.alive&&(this.alive=!1,this.panic=0,this.group.rotation.z=Math.PI/2,this.group.position.y=.4,this.city.effects.dust(this.group.position.clone().setY(1),1.2,4,9075306))}update(t,e){if(!this.alive)return;let n=null,s=1e9;for(const o of e){const r=this.group.position.distanceTo(o.root.position);r<95&&r<s&&(n=o,s=r)}if(n){this.panic=Math.min(1,this.panic+t*2);const o=this.group.position.x-n.root.position.x,r=this.group.position.z-n.root.position.z;this.dir=Math.atan2(o,r),this.speed=12}else this.panic=Math.max(0,this.panic-t*.5),this.speed=2.5,this.turn-=t,this.turn<=0&&(this.turn=2+Math.random()*5,this.dir+=(Math.random()-.5)*1.2);this.group.position.x+=Math.sin(this.dir)*this.speed*t,this.group.position.z+=Math.cos(this.dir)*this.speed*t,Math.abs(this.group.position.x)>200&&(this.dir=Math.PI-this.dir),Math.abs(this.group.position.z)>200&&(this.dir=-this.dir),this.group.rotation.y=this.dir,this.walk+=t*(this.panic>.2?16:6);const a=Math.sin(this.walk)*(this.panic>.2?.9:.45);this.legL.rotation.x=a,this.legR.rotation.x=-a,this.armL.rotation.x=-a*.8,this.armR.rotation.x=a*.8,this.panic>.3&&(this.armL.rotation.z=.8,this.armR.rotation.z=-.8),this.group.position.y=Math.abs(Math.sin(this.walk))*.08}}class hi{constructor(t,e,n,s){this.city=t,this.type=e,this.group=new $t,this.group.position.set(n,0,s),this.alive=!0,this.vx=0,this.vz=0,this.vy=0,this.build(),t.group.add(this.group)}build(){const t=this.city;if(this.type==="tree"){const e=new ut(new Ve(.3,.5,4,6),t.barkMat);e.position.y=2,e.castShadow=!0,this.group.add(e);for(let n=0;n<4;n++){const s=new ut(new wo(2.4+Math.random()*1.6,1),t.leafMat);s.position.set((Math.random()-.5)*3,5+Math.random()*3,(Math.random()-.5)*3),s.castShadow=!0,this.group.add(s)}}else if(this.type==="streetlight"){const e=new ut(new Ve(.14,.22,12,6),t.metalMat);e.position.y=6,e.castShadow=!0,this.group.add(e);const n=new ut(new re(3.5,.2,.2),t.metalMat);n.position.set(1.5,12,0),this.group.add(n);const s=new ut(new Nn(.35,8,6),t.streetGlowMat);s.position.set(3.2,11.8,0),this.group.add(s);const a=new ut(new Qn(4.5,9,16,1,!0),t.lightConeMat);a.position.set(3.2,7.5,0),this.group.add(a),this.cone=a}else if(this.type==="barrier"){const e=new ut(new re(4,1.2,.6),t.barrierMat);e.position.y=.8,e.castShadow=!0,this.group.add(e);const n=new ut(new re(4.1,.2,.62),t.yellowMat);n.position.y=1.1,this.group.add(n)}else if(this.type==="bench"){const e=new ut(new re(3,.25,1),t.barkMat);e.position.y=1,this.group.add(e);for(const n of[-1,1]){const s=new ut(new re(.2,1,.8),t.metalMat);s.position.set(n*1.1,.5,0),this.group.add(s)}}else if(this.type==="dumpster"){const e=new ut(new re(3.4,2.4,2),t.greenMat);e.position.y=1.4,e.castShadow=!0,this.group.add(e)}}knock(t,e){this.alive&&(this.alive=!1,this.vx=(e?.x||Math.random()-.5)*t*12,this.vz=(e?.z||Math.random()-.5)*t*12,this.vy=5+Math.random()*8)}update(t){if(this.alive){this.type==="streetlight"&&this.cone&&(this.cone.material.opacity=this.city.night*.12);return}this.vy-=30*t,this.group.position.x+=this.vx*t,this.group.position.y+=this.vy*t,this.group.position.z+=this.vz*t,this.group.rotation.x+=this.vx*t*.05,this.group.rotation.z+=this.vz*t*.05,this.group.position.y<.5&&(this.group.position.y=.5,this.vy*=-.2,this.vx*=.7,this.vz*=.7,Math.abs(this.vy)<.5&&(this.vx=0,this.vz=0,this.vy=0))}}class ix{constructor(t,e,n,s){this.scene=t,this.settings=e,this.effects=n,this.audio=s,this.map=Js("hongkong"),this.group=new $t,t.add(this.group),this.buildings=[],this.vehicles=[],this.pedestrians=[],this.props=[],this.windowMaterials=[],this.puddles=[],this.streetLights=[],this.aurora=[],this.night=.5,this.destructionCount=0,this.onDestruction=null,this.boxGeo=new re(1,1,1),this.vehicleWheelGeo=new Ve(1.1,1.1,.5,10),this.crackTex=Q1(),this.windowTextures=[];for(let a=0;a<8;a++)this.windowTextures.push(j1(a+3));this.asphaltTex=Z1(),this.concreteTex=J1(),this.materials(),this.buildWorld(),this.setNight(.5)}setMap(t,e=!0){const n=typeof t=="string"?Js(t):t||Js("hongkong"),s=!this.map||this.map.id!==n.id;return this.map=n,e&&s&&this.reset(),s}buildWorld(){const t=this.map.id;this.applyMapPalette(),this.buildGround(),this.buildRoads(),this.buildCity(),t==="hollow"?this.buildHollowWorld():t==="arctic"?this.buildArcticWorld():(this.buildHarbor(),this.buildBridge()),this.buildMountains(),this.buildPlaza(),this.spawnTraffic(),this.spawnCrowd(),this.spawnProps()}applyMapPalette(){const t=this.map.id,e=t==="hollow",n=t==="arctic";this.asphaltMat.color.setHex(e?4542778:n?13098471:this.wet?9079434:10132122),this.asphaltMat.roughness=this.wet?.32:n?.78:.92,this.asphaltMat.metalness=this.wet?.35:.05,this.concreteMat.color.setHex(e?7828574:n?12177113:11053220),this.concreteMat.roughness=this.wet?.55:n?.6:.9,this.darkConcreteMat.color.setHex(e?4145202:n?8164514:6184280),this.leafMat.color.setHex(e?3111496:n?5208680:3034410),this.barkMat.color.setHex(e?3811870:n?5917246:4863014),this.waterMat.color.setHex(e?870972:n?2845834:664882),this.waterMat.roughness=this.wet?.08:n?.06:.14,this.templeMat.color.setHex(e?10127962:n?12116208:10132106),this.iceMat.color.setHex(n?13167871:11065576),this.iceMat.emissive.setHex(n?2779786:1919590),this.iceMat.emissiveIntensity=n?.42:.24,this.crystalMat.color.setHex(e?7208880:n?10479871:8251647),this.crystalMat.emissive.setHex(e?2080626:n?3121112:2068415),this.crystalMat.emissiveIntensity=e?.9:n?.55:.4,this.boneMat.color.setHex(e?13352858:12110032),this.streetGlowMat.color.setHex(e?10354639:n?13627391:16767392),this.lightConeMat.color.setHex(e?10354639:n?13627391:16767392)}materials(){this.asphaltMat=new ae({map:this.asphaltTex,color:10132122,roughness:.92,metalness:.05}),this.concreteMat=new ae({map:this.concreteTex,color:11053220,roughness:.9,metalness:.02}),this.darkConcreteMat=new ae({map:this.concreteTex,color:6184280,roughness:.92}),this.metalMat=new ae({color:5922662,roughness:.35,metalness:.85}),this.vehicleDarkMat=new ae({color:1513757,roughness:.4,metalness:.5}),this.barkMat=new ae({color:4863014,roughness:.95}),this.leafMat=new ae({color:3034410,roughness:.9}),this.barrierMat=new ae({color:13654570,roughness:.7}),this.yellowMat=new ae({color:16763195,roughness:.5}),this.greenMat=new ae({color:2972221,roughness:.7,metalness:.2}),this.redGlowMat=new $e({color:16722474,toneMapped:!1}),this.streetGlowMat=new $e({color:16767392,toneMapped:!1}),this.lightConeMat=new $e({color:16767392,transparent:!0,opacity:.06,side:sn,depthWrite:!1,blending:hn}),this.puddleMat=new ae({color:1319982,roughness:.08,metalness:.85,transparent:!0,opacity:0}),this.lineMat=new $e({color:14209725,transparent:!0,opacity:.55}),this.waterMat=new ae({color:664882,roughness:.14,metalness:.72,bumpMap:nx(),bumpScale:.8}),this.templeMat=new ae({map:this.concreteTex,color:10129258,roughness:.94,metalness:.02}),this.iceMat=new ae({map:this.concreteTex,color:13167871,emissive:1919590,emissiveIntensity:.32,roughness:.2,metalness:.22,transparent:!0,opacity:.94}),this.crystalMat=new ae({color:8251647,emissive:2068415,emissiveIntensity:.6,roughness:.16,metalness:.35,transparent:!0,opacity:.9}),this.boneMat=new ae({color:13352858,roughness:.82,metalness:.02}),this.wet=!1,this.sharedMaterials=new Set([this.asphaltMat,this.concreteMat,this.darkConcreteMat,this.metalMat,this.vehicleDarkMat,this.barkMat,this.leafMat,this.barrierMat,this.yellowMat,this.greenMat,this.redGlowMat,this.streetGlowMat,this.lightConeMat,this.puddleMat,this.lineMat,this.waterMat,this.templeMat,this.iceMat,this.crystalMat,this.boneMat])}buildGround(){const t=new ut(new ln(1600,1600),this.asphaltMat);t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.position.y=-.05,this.group.add(t),this.ground=t;const e=this.map.id,n=e==="hollow"?1845792:e==="arctic"?9417924:2106922,s=new ut(new ln(4e3,4e3),new ae({color:n,roughness:.95}));s.rotation.x=-Math.PI/2,s.position.y=-.12,s.receiveShadow=!0,this.group.add(s),this.outerGround=s}buildRoads(){const t=[0,-86,86,-172,172],e=420;for(const s of t)for(const a of["x","z"]){const o=new ut(new ln(24,e),this.asphaltMat);o.rotation.x=-Math.PI/2,a==="x"?(o.position.set(0,.02,s),o.rotation.z=Math.PI/2):o.position.set(s,.02,0),o.receiveShadow=!0,this.group.add(o);for(let r=-e/2;r<e/2;r+=13){if(Math.abs(r)<14)continue;const l=new ut(new ln(.35,4.5),this.lineMat);l.rotation.x=-Math.PI/2,a==="x"?(l.position.set(r,.035,s),l.rotation.z=Math.PI/2):l.position.set(s,.035,r),this.group.add(l)}}for(const s of[-86,0,86])for(const a of[-86,0,86])for(let o=-5;o<=5;o++){const r=new ut(new ln(1.3,7),this.lineMat);r.rotation.x=-Math.PI/2,r.position.set(s+o*2.1,.04,a+14),this.group.add(r);const l=r.clone();l.position.z=a-14,this.group.add(l)}const n=[-129,-43,43,129];for(const s of n)for(const a of n)for(const[o,r,l,c]of[[0,-33,68,1.2],[0,33,68,1.2],[-33,0,1.2,68],[33,0,1.2,68]]){const h=new ut(new re(l,.55,c),this.concreteMat);h.position.set(s+o,.22,a+r),h.receiveShadow=!0,this.group.add(h)}}buildCity(){const t=[-129,-43,43,129],e=this.map.id,n=e==="hollow",s=e==="arctic",a=(o,r)=>Math.abs(o)<66&&r>-122&&r<232;for(const o of t)for(const r of t){if(Math.abs(o)<=43&&Math.abs(r)<=43)continue;const c=new ut(new re(64,.35,64),n?this.templeMat:this.concreteMat);c.position.set(o,.17,r),c.receiveShadow=!0,this.group.add(c);const h=n?1+Math.floor(xe()*2):2+Math.floor(xe()*2),d=[];for(let u=0;u<h;u++){let p=(n?24:18)+xe()*(n?22:16),m=(n?24:18)+xe()*(n?22:16),v=o+(xe()-.5)*(58-p),g=r+(xe()-.5)*(58-m);if(a(v,g))continue;let f=0;for(;d.some(T=>Math.abs(T.x-v)<(T.w+p)/2+3&&Math.abs(T.z-g)<(T.d+m)/2+3)&&f++<20;)v=o+(xe()-.5)*(58-p),g=r+(xe()-.5)*(58-m);if(a(v,g)||d.some(T=>Math.abs(T.x-v)<(T.w+p)/2+2&&Math.abs(T.z-g)<(T.d+m)/2+2))continue;d.push({x:v,z:g,w:p,d:m});const x=Math.hypot(v,g),M=(n?x<130?40:x<200?32:24:s?x<130?92:x<200?70:48:x<130?110:x<200?80:55)+xe()*(n?34:s?90:120)-(n?8:20),E=n?2+Math.floor(xe()*3):4+Math.floor(xe()*5),R=180+M*1.8,y=n?"temple":s?"ice":xe()>.55?"glass":xe()>.4?"commercial":"apartment";this.buildings.push(new Ya(this,v,g,{width:p,depth:m,height:Math.max(35,M),sections:E,hp:R,style:y}))}}for(let o=0;o<18;o++){const r=o/18*rn+xe()*.2,l=245+xe()*90,c=Math.cos(r)*l,h=Math.sin(r)*l;if(Math.abs(c)<220&&Math.abs(h)<220||Math.abs(c)<90&&h>120)continue;const d=20+xe()*25,u=20+xe()*25,p=n?18+xe()*24:30+xe()*85;this.buildings.push(new Ya(this,c,h,{width:d,depth:u,height:p,sections:n?2:3+Math.floor(xe()*3),hp:130+p*1.4,style:n?"temple":s?"ice":"apartment"}))}for(const[o,r,l,c,h]of[[-155,155,30,30,230],[155,-155,28,28,210],[-160,-160,26,26,190]])this.buildings.push(new Ya(this,o,r,{width:l,depth:c,height:n?h*.28:s?h*.8:h,sections:n?4:9,hp:520,style:n?"temple":s?"ice":"glass"}));n&&this.buildHollowLandmarks(),s&&this.buildArcticLandmarks()}buildHollowLandmarks(){const t=(()=>{let s=9871;return()=>(s=s*1664525+1013904223>>>0)/4294967296})();for(let s=0;s<7;s++){const a=s/7*rn+.3,o=210+t()*120,r=Math.cos(a)*o,l=Math.sin(a)*o,c=70+t()*150,h=$n(this.group,r,0,l);for(let u=0;u<4;u++){const p=c*(.45+t()*.55);fr(h,this.crystalMat,(t()-.5)*16,0,(t()-.5)*16,2.5+t()*5,p,t()*.4-.2)}const d=new Yi(7208880,2.2,180,2);d.position.set(r,c*.55,l),this.group.add(d)}const e=this.boneMat;for(let s=0;s<7;s++){const a=-360+s*22,o=34+Math.sin(s*.8)*22,r=Ge(this.group,new go(o*.8,1.6,6,16,Math.PI*.9),e,a,2,300,0,0,0);r.rotation.z=Math.PI*.05}const n=$n(this.group,340,8,320);K1(n,e,0,0,0,22,16,28,14,10);for(const s of[-1,1])Ge(n,vh(3,10,5),e,s*12,6,-14,-.4,0,s*.3)}buildArcticLandmarks(){const t=(()=>{let n=4211;return()=>(n=n*1664525+1013904223>>>0)/4294967296})();for(let n=0;n<4;n++){const s=-240+n*70,a=300,o=$n(this.group,s,0,a);Ge(o,qa(26,10,20),this.darkConcreteMat,0,5,0),Ge(o,qa(20,8,14),this.iceMat,0,14,0);const r=$n(o,0,22,0,-.6,0,0);Ge(r,xh(.6,2.2,2.4,8),this.metalMat,0,0,0),Ge(r,new Nn(7,12,6,0,Math.PI*2,0,Math.PI*.45),this.metalMat,0,3.4,0,0,0,0);const l=new Yi(10479871,2.4,140,2);l.position.set(s,26,a),this.group.add(l)}for(let n=0;n<22;n++){const s=t()*rn,a=260+t()*200,o=Math.cos(s)*a,r=Math.sin(s)*a,l=8+t()*34,c=Ge(this.group,new Qn(8+t()*16,l,5+Math.floor(t()*3)),this.iceMat,o,l/2,r,(t()-.5)*.3,t()*rn,(t()-.5)*.3);c.castShadow=!0}for(let n=0;n<6;n++){const s=-180+n*72,a=-330,o=new Yi(8251647,1.8,200,2);o.position.set(s,40,a),this.group.add(o),Ge(this.group,vh(3,60,6),this.crystalMat,s,30,a)}const e=ex();this.aurora=[];for(let n=0;n<4;n++){const s=new $e({map:e,transparent:!0,opacity:.4,blending:hn,depthWrite:!1,side:sn,toneMapped:!1,fog:!1}),a=new ut(new ln(2200,460),s);a.position.set(-260+n*180,330+n*42,-880-n*55),a.rotation.z=(n-1.5)*.07,a.renderOrder=-1,this.group.add(a),this.aurora.push(a)}}buildHollowWorld(){const t=new ut(new ln(760,2e3),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(520,.06,0),t.receiveShadow=!0,this.group.add(t),this.water=t;for(let o=0;o<9;o++){const r=-320+o*80,l=Ge(this.group,new go(28+o%3*9,4.2,6,14,Math.PI),this.barkMat,300,2,r,0,Math.PI/2,0);l.castShadow=!0}for(let o=0;o<24;o++){const r=xe()*rn,l=150+xe()*260,c=Math.cos(r)*l,h=Math.sin(r)*l,d=$n(this.group,c,0,h),u=2+Math.floor(xe()*4);for(let p=0;p<u;p++)fr(d,this.crystalMat,(xe()-.5)*10,0,(xe()-.5)*10,1.4+xe()*3.2,8+xe()*26,(xe()-.5)*.5)}const e=320,n=new Float32Array(e*3);for(let o=0;o<e;o++)n[o*3]=(Math.random()-.5)*760,n[o*3+1]=4+Math.random()*190,n[o*3+2]=(Math.random()-.5)*760;const s=new De;s.setAttribute("position",new Mn(n,3));const a=new Cl({color:8257456,size:2.1,transparent:!0,opacity:.72,depthWrite:!1,blending:hn,sizeAttenuation:!0});this.spores=new Ll(s,a),this.spores.frustumCulled=!1,this.group.add(this.spores)}buildArcticWorld(){const t=new ut(new ln(1600,2e3),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(980,.04,0),t.receiveShadow=!0,this.group.add(t),this.water=t;for(let e=0;e<26;e++){const n=260+Math.random()*240,s=-340+Math.random()*680,a=24+Math.random()*70,o=24+Math.random()*70,r=Ge(this.group,qa(a,2+Math.random()*4,o),this.iceMat,n,.6,s,0,Math.random()*rn,0);r.castShadow=!0,r.receiveShadow=!0}for(let e=0;e<44;e++){const n=Math.random()*rn,s=140+Math.random()*320,a=Math.cos(n)*s,o=Math.sin(n)*s,r=Ge(this.group,new Nn(1,10,6),this.iceMat,a,.2,o,0,Math.random()*rn,0);r.scale.set(10+Math.random()*22,1.5+Math.random()*4,8+Math.random()*20),r.castShadow=!0,r.receiveShadow=!0}for(let e=0;e<18;e++){const n=Math.random()*rn,s=170+Math.random()*240,a=Math.cos(n)*s,o=Math.sin(n)*s,r=$n(this.group,a,0,o),l=2+Math.floor(Math.random()*4);for(let c=0;c<l;c++)fr(r,this.crystalMat,(Math.random()-.5)*9,0,(Math.random()-.5)*9,1.2+Math.random()*2.6,7+Math.random()*22,(Math.random()-.5)*.6)}}buildHarbor(){const t=new ut(new ln(1500,1800),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(980,.06,0),t.receiveShadow=!0,this.group.add(t),this.water=t;const e=new ut(new re(100,1.2,520),this.concreteMat);e.position.set(270,.6,0),e.receiveShadow=!0,this.group.add(e);for(let n=0;n<6;n++){const s=new ut(new Ve(.7,.7,2.2,6),this.metalMat);s.position.set(315,1.2,-200+n*80),this.group.add(s)}for(let n=0;n<2;n++){const s=new $t,a=new ut(new re(55,12,220),new ae({color:3813162,roughness:.8}));a.position.y=4,a.castShadow=!0,s.add(a);const o=new ut(new re(52,1,210),new ae({color:5984584,roughness:.8}));o.position.y=10,s.add(o);const r=[12728874,2779842,2794074,14196778,8006282];for(let c=0;c<32;c++){const h=new ut(new re(9,6,18),new ae({color:r[c%r.length],roughness:.7,metalness:.3}));h.position.set((c%4-1.5)*11,14,-85+Math.floor(c/4)*20),h.castShadow=!0,s.add(h)}const l=new ut(new re(20,18,24),new ae({color:14209732,roughness:.6}));l.position.set(0,19,90),s.add(l),s.position.set(430+n*220,0,-120+n*300),s.rotation.y=Math.PI/2+(n?.06:-.04),this.group.add(s)}for(let n=0;n<3;n++){const s=new $t,a=this.metalMat;for(const[l,c]of[[-6,-6],[6,-6],[-6,6],[6,6]]){const h=new ut(new re(1.4,34,1.4),a);h.position.set(l,17,c),h.castShadow=!0,s.add(h)}const o=new ut(new re(50,1.6,4),a);o.position.set(10,34,0),s.add(o);const r=new ut(new re(6,5,6),this.yellowMat);r.position.set(0,32,0),s.add(r),s.position.set(290,1,-180+n*160),this.group.add(s)}}buildBridge(){const t=new $t,e=new ae({color:5593696,roughness:.7,metalness:.4}),n=new ut(new re(650,3,18),e);n.position.set(600,28,-260),n.castShadow=!0,n.receiveShadow=!0,t.add(n);for(const s of[350,850]){const a=new $t;for(const r of[-1,1]){const l=new ut(new re(4,120,4),e);l.position.set(0,60,r*16),l.castShadow=!0,a.add(l)}const o=new ut(new re(5,5,38),e);o.position.y=78,a.add(o),a.position.set(s,0,-260),t.add(a);for(let r=0;r<12;r++){const l=r/11,c=s+(l-.5)*300,h=78-Math.abs(l-.5)*52,d=new Rl(new De().setFromPoints([new L(s,112,-260),new L(c,h,-260)]),new _o({color:10134445,transparent:!0,opacity:.7}));t.add(d)}}for(let s=0;s<6;s++){const a=new ut(new re(8,28,8),this.concreteMat);a.position.set(320+s*100,14,-260),a.castShadow=!0,t.add(a)}this.group.add(t)}buildMountains(){const t=this.map.id,e=new $e({color:t==="hollow"?2767658:t==="arctic"?11062492:2436661,fog:!1});for(let n=0;n<16;n++){const s=-Math.PI*.9+n/15*Math.PI*1.1,a=800+xe()*450,o=180+xe()*420,r=new Qn(220+xe()*260,o,5+Math.floor(xe()*3)),l=r.attributes.position;for(let h=0;h<l.count;h++)l.setX(h,l.getX(h)*(.75+xe()*.5)),l.setZ(h,l.getZ(h)*(.75+xe()*.5));r.computeVertexNormals();const c=new ut(r,e);c.position.set(Math.cos(s)*a,o/2-20,Math.sin(s)*a),c.rotation.y=xe()*rn,this.group.add(c)}}buildPlaza(){const t=new ut(new re(124,.3,124),this.concreteMat);t.position.set(0,.15,0),t.receiveShadow=!0,this.group.add(t);const e=this.map.id;if(e==="hollow"){const n=$n(this.group,0,0,-20);Ge(n,new Ve(12,15,4,8),this.darkConcreteMat,0,2,0),Ge(n,new Ve(5,8,10,6),this.templeMat,0,9,0);const s=Ge(n,new Qn(4.2,34,6),this.crystalMat,0,30,0);s.castShadow=!0;const a=new Yi(8257456,4.5,240,2);a.position.set(0,34,-20),this.group.add(a);for(let o=0;o<8;o++){const r=o/8*rn,l=$n(this.group,Math.cos(r)*54,0,Math.sin(r)*54);Ge(l,new Ve(2.2,3.2,18+o%3*5,6),this.templeMat,0,9,0,0,r,.04)}for(let o=0;o<16;o++){const r=o/16*rn;this.props.push(new hi(this,"tree",Math.cos(r)*46,Math.sin(r)*46))}}else if(e==="arctic"){const n=$n(this.group,0,0,-20);Ge(n,new Ve(14,16,3,8),this.darkConcreteMat,0,1.5,0),Ge(n,qa(20,9,14),this.iceMat,0,7,0),Ge(n,xh(.5,.9,26,6),this.metalMat,0,24,0),Ge(n,new Nn(1.4,8,6),this.crystalMat,0,37,0);const s=new Yi(10479871,3.4,220,2);s.position.set(0,38,-20),this.group.add(s);for(let a=0;a<8;a++){const o=a/8*rn;this.props.push(new hi(this,"bench",Math.cos(o)*38,Math.sin(o)*38))}}else{const n=new $t,s=new ut(new Ve(8,10,3,8),this.darkConcreteMat);s.position.y=1.5,n.add(s);const a=new ut(new Ve(2,2.8,20,8),this.concreteMat);a.position.y=12,a.rotation.z=.12,n.add(a);const o=new ut(new wo(3,0),this.darkConcreteMat);o.position.set(-1.5,23,0),n.add(o),n.position.set(0,0,-20),this.group.add(n);for(let r=0;r<12;r++){const l=r/12*rn;this.props.push(new hi(this,"tree",Math.cos(l)*48,Math.sin(l)*48)),r%3===0&&this.props.push(new hi(this,"bench",Math.cos(l)*38,Math.sin(l)*38))}}for(let n=0;n<16;n++){const s=new ut(new Pl(2+Math.random()*6,12),this.puddleMat);s.rotation.x=-Math.PI/2,s.position.set((Math.random()-.5)*380,.06,(Math.random()-.5)*380),s.scale.y=.4+Math.random()*.7,this.group.add(s),this.puddles.push(s)}}spawnTraffic(){const t=[-172,-86,0,86,172],e=["car","car","car","truck","bus"],n=this.map.id==="hollow"?0:this.map.id==="arctic"?10:22;for(let s=0;s<n;s++){const a=Math.random()>.5?"x":"z",o=t[Math.floor(Math.random()*t.length)],r=Math.random()>.5?1:-1,l=r>0?-5.5:5.5,c=(Math.random()-.5)*400;this.vehicles.push(new Mh(this,{axis:a,road:o,lane:l,dir:r,pos:c,speed:14+Math.random()*12,type:e[Math.floor(Math.random()*e.length)]}))}}spawnCrowd(){const t=this.map.id,e=t==="hollow"?14:t==="arctic"?24:40;for(let n=0;n<e;n++){let s=(Math.random()-.5)*360,a=(Math.random()-.5)*360;(Math.abs(s)<20||Math.abs(a)<20)&&(s+=30),this.pedestrians.push(new yh(this,s,a))}}spawnProps(){const t=this.map.id;if(t==="hollow"){for(let s=0;s<14;s++){const a=Math.random()*rn,o=120+Math.random()*180;this.props.push(new hi(this,"tree",Math.cos(a)*o,Math.sin(a)*o))}return}const e=[-172,-86,0,86,172];for(const s of e)for(const a of e)Math.random()>(t==="arctic"?.55:.35)&&this.props.push(new hi(this,"streetlight",s+14,a+14)),Math.random()>.7&&this.props.push(new hi(this,"barrier",s-12,a+8));const n=t==="arctic"?6:14;for(let s=0;s<n;s++)this.props.push(new hi(this,"dumpster",(Math.random()-.5)*300,(Math.random()-.5)*300))}setNight(t){this.night=t;for(const e of this.windowMaterials)e.emissiveIntensity=t*1.9;for(const e of this.puddles)e.material.opacity=this.wet?.65:0;this.water&&(this.water.material.emissive=new Qt(397850).multiplyScalar(t*.3));for(const e of this.vehicles)e.headMat&&e.headMat.color.setHex(t>.35?16773828:16775133);for(const e of this.props)e.cone&&(e.cone.material.opacity=t*.12)}setWetness(t){this.wet=t,this.applyMapPalette();for(const e of this.puddles)e.material.opacity=t?.62:0;this.water&&(this.water.material.roughness=t?.08:this.map.id==="arctic"?.06:.14)}setFog(t,e){}damageAt(t,e,n,s={}){let a=0;for(const o of this.buildings){if(o.destroyed)continue;const r=Math.max(o.box.min.x-t.x,0,t.x-o.box.max.x),l=Math.max(o.box.min.z-t.z,0,t.z-o.box.max.z),c=Math.hypot(r,l);if(c<=e){const h=1-c/Math.max(1,e);a+=o.damage(n*(.45+h*.75),t,s)}}for(const o of this.vehicles)o.alive&&o.group.position.distanceTo(t)<e+6&&(o.crush(1,new L().subVectors(o.group.position,t).normalize()),a++);for(const o of this.pedestrians)o.alive&&o.group.position.distanceTo(t)<e+3&&(Math.random()<.4?o.kill():o.panic=1,a++);for(const o of this.props)o.alive&&o.group.position.distanceTo(t)<e+4&&(o.knock(1,new L().subVectors(o.group.position,t).normalize()),a++);return a}raycastBuilding(t,e,n=300){const s=new ra(t,e.clone().normalize());let a=null;for(const o of this.buildings){if(o.destroyed)continue;const r=s.intersectBox(o.box,new L);if(r){const l=r.distanceTo(t);l<=n&&(!a||l<a.distance)&&(a={distance:l,point:r,building:o})}}return a}collideCircle(t,e,n){let s=0,a=0,o=null;for(const r of this.buildings){if(r.destroyed)continue;const l=r.box.min.x-n,c=r.box.max.x+n,h=r.box.min.z-n,d=r.box.max.z+n;if(t>l&&t<c&&e>h&&e<d){const u=t-l,p=c-t,m=e-h,v=d-e,g=Math.min(u,p,m,v);g===u?s-=u:g===p?s+=p:g===m?a-=m:a+=v,o=r}}return{pushX:s,pushZ:a,hit:o}}update(t,e,n){for(const a of this.buildings)a.update(t);for(const a of this.vehicles)a.update(t,n);for(const a of this.pedestrians)a.update(t,n);for(const a of this.props)a.update(t);if(this.water){const a=performance.now()*5e-5;this.waterMat.bumpMap.offset.set(a*.4,a)}if(this.spores&&(this.spores.rotation.y+=t*.008,this.spores.position.y=Math.sin(performance.now()*2e-4)*2),this.aurora.length){const a=performance.now()*.001;this.aurora.forEach((o,r)=>{o.material.opacity=.26+Math.sin(a*.28+r*1.7)*.12,o.position.x+=Math.sin(a*.12+r)*t*2.4})}const s=this.map.id==="hollow"?10:this.map.id==="arctic"?18:24;this.pedestrians.length<s&&this.spawnCrowd()}spawnVehicle(t="car",e=null){const n=e||new L((Math.random()-.5)*120,0,(Math.random()-.5)*120),s=new Mh(this,{axis:"z",road:n.x,lane:0,dir:1,pos:n.z,speed:10,type:t});return this.vehicles.push(s),s}spawnNPC(t){const e=t||new L((Math.random()-.5)*100,0,(Math.random()-.5)*100),n=new yh(this,e.x,e.z);return this.pedestrians.push(n),n}spawnProp(t,e){const n=new hi(this,t,e.x,e.z);return this.props.push(n),n}spawnBuilding(t,e,n=26,s=26,a=90){const o=Math.max(3,Math.min(10,Math.round(a/26))),r=Math.random()>.5?"glass":"commercial",l=new Ya(this,t,e,{width:n,depth:s,height:a,sections:o,hp:180+a*1.8,style:r});return this.buildings.push(l),this.setNight(this.night),this.setWetness(this.wet),l}reset(){this.dispose(),this.buildings=[],this.vehicles=[],this.pedestrians=[],this.props=[],this.windowMaterials=[],this.puddles=[],this.destructionCount=0,this.spores=null,this.water=null,this.aurora=[],this.group=new $t,this.scene.add(this.group),this.buildWorld(),this.setNight(this.night),this.setWetness(this.wet)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry!==this.boxGeo&&t.geometry!==this.vehicleWheelGeo&&t.geometry.dispose?.(),t.material&&t.material!==this.asphaltMat&&t.material!==this.concreteMat&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose?.()):t.material.dispose?.())})}}const $a=Math.PI*2;function sx(i){return 1-Math.pow(1-i,3)}function ax(i){return i*i*i}function An(i){return i*i*(3-2*i)}function vn(i){return Math.max(0,Math.min(1,i))}function ox(i,t){return i.bases.get(t)||{x:0,y:0,z:0}}function _(i,t,e=0,n=0,s=0){if(!t)return;const a=ox(i,t);t.rotation.set(a.x+e,a.y+n,a.z+s)}function rx(i){const t=[i.pelvis,i.torso,i.neck,i.head,i.jaw,i.armL?.root,i.armL?.upper,i.armL?.end,i.armR?.root,i.armR?.upper,i.armR?.end,i.legL?.root,i.legL?.upper,i.legL?.end,i.legR?.root,i.legR?.upper,i.legR?.end];for(const e of t)e&&_(i,e,0,0,0);for(const e of i.tail||[])_(i,e,0,0,0);for(const e of i.segments||[])_(i,e,0,0,0);for(const e of i.tentacles||[])for(const n of e)_(i,n,0,0,0);for(const e of i.necks||[]){for(const n of e.chain)_(i,n,0,0,0);_(i,e.head,0,0,0),_(i,e.jaw,0,0,0)}for(const e of[i.wingL,i.wingR,i.wingL2,i.wingR2])e&&_(i,e,0,0,0);for(const e of i.legs||[])_(i,e.base,0,0,0),_(i,e.limb.root,0,0,0),_(i,e.limb.upper,0,0,0);for(const e of Object.keys(i))/^leg[FLR]/.test(e)&&i[e]&&i[e].root&&(_(i,i[e].root,0,0,0),_(i,i[e].upper,0,0,0),_(i,i[e].end,0,0,0));i.axe&&_(i,i.axe,0,0,0),i.visual.position.set(0,0,0)}function zn(i,t,e=.05,n=1.3,s=0){(i.tail||[]).forEach((a,o)=>{_(i,a,0,Math.sin(t*n-o*.45+s)*e,0)})}function le(i,t,e=.1,n=1.2,s=0){const a=Math.sin(t*n)*e+s;i.wingL&&_(i,i.wingL,0,0,-a),i.wingR&&_(i,i.wingR,0,0,a)}function tn(i,t,e,n={}){const s=t.walkPhase||0,a=n.amp??.5,o=t.speed||0,r=t.running,l=Math.abs(Math.sin(s))*(r?.14:.09);i.visual.position.y=l;const c=Math.sin(s)*a*(r?1.25:1);_(i,i.legL?.root,c,0,0),_(i,i.legR?.root,-c,0,0),_(i,i.legL?.upper,Math.max(0,-Math.sin(s))*.7,0,0),_(i,i.legR?.upper,Math.max(0,Math.sin(s))*.7,0,0),_(i,i.legL?.end,-Math.max(0,-Math.sin(s))*.3,0,0),_(i,i.legR?.end,-Math.max(0,Math.sin(s))*.3,0,0);const h=Math.sin(s)*(n.armAmp??.35);return _(i,i.armL?.root,-h,0,n.armOut??0),_(i,i.armR?.root,h,0,-(n.armOut??0)),_(i,i.torso,.02*Math.sin(s*2),0,Math.sin(s)*.035),_(i,i.pelvis,0,0,Math.sin(s)*.03),_(i,i.neck,-.03*Math.sin(s*2),0,-Math.sin(s)*.02),_(i,i.head,.02*Math.sin(s*2+1),Math.sin(e*.7)*.05,0),zn(i,e,.07+o*.0015,1.5,s*.3),l}function en(i,t,e){const n=Math.sin(e*1.15)*.02;i.visual.position.y=n,_(i,i.torso,n*.8,Math.sin(e*.35)*.025,Math.sin(e*.5)*.02),_(i,i.neck,-n,Math.sin(e*.45)*.06,0),_(i,i.head,Math.sin(e*.6)*.04,Math.sin(e*.38)*.18,0),_(i,i.armL?.root,Math.sin(e*.7)*.04,0,Math.sin(e*.5)*.03),_(i,i.armR?.root,Math.sin(e*.66+1)*.04,0,-Math.sin(e*.5)*.03),zn(i,e,.06,.8)}function zs(i,t,e,n={}){const s=t.walkPhase||0,a=n.amp??.42,o=["legFL","legFR","legBL","legBR"],r=n.phases||[0,Math.PI,Math.PI,0];for(let l=0;l<o.length;l++){const c=i[o[l]];if(!c)continue;const h=Math.sin(s+r[l])*a;_(i,c.root,h,0,0),_(i,c.upper,Math.max(0,-h)*.8,0,0),_(i,c.end,-Math.max(0,-h)*.25,0,0)}i.visual.position.y=Math.abs(Math.sin(s*2))*(n.bob??.06),_(i,i.torso,Math.sin(s*2)*.02,0,Math.sin(s)*.02),_(i,i.neck,-Math.sin(s*2)*.03,0,0),_(i,i.head,Math.sin(s*2+.6)*.02,Math.sin(e*.5)*.04,0),zn(i,e,n.tail??.07,1.4,s*.3)}function Bs(i,t,e={}){const n=Math.sin(t*(e.speed??1.05))*.02;i.visual.position.y=n,_(i,i.torso,n*.8,Math.sin(t*.35)*.02,Math.sin(t*.45)*.015),_(i,i.neck,-n+Math.sin(t*.55)*.03,Math.sin(t*.4)*.08,0),_(i,i.head,Math.sin(t*.6)*.04,Math.sin(t*.34)*.14,0),zn(i,t,e.tail??.06,.8)}function lx(i,t,e,n=!1){const s=An(vn(t/.32)),a=An(vn((t-.32)/.16)),o=An(vn((t-.55)/.45)),r=n?i.armR:i.armL,l=n?i.armL:i.armR;if(r&&(_(i,r.root,.7*s-1.9*a+1.2*o,0,.2*s),_(i,r.upper,-.4*s+.8*a-.4*o,0,0)),l&&_(i,l.root,.25*a,0,0),_(i,i.torso,-.1*s+.3*a,n?-.35*a:.35*a,0),_(i,i.neck,.08*a,0,0),e==="kong")_(i,i.torso,-.15*s+.25*a,0,0),_(i,i.pelvis,0,n?-.18*a:.18*a,0);else if(e==="gigan")i.saw&&(i.saw.rotation.z=5*a),_(i,i.neck,.1*a,.35*a,0),i.visual.position.y=.06*a;else if(e==="megalon"){i.armL&&_(i,i.armL.root,-.5*s-.9*a,0,-.15),i.armR&&_(i,i.armR.root,-.5*s-.9*a,0,.15);for(const c of[i.drillL,i.drillR])c&&(c.rotation.z=9*a);_(i,i.torso,.12*a,0,0)}else if(e==="hedorah")_(i,i.torso,-.05*s+.12*a,n?-.2*a:.2*a,.08*a),i.visual.position.y=-.05*a,i.armL&&_(i,i.armL.root,.4*s,0,-.5*s-.3*a),i.armR&&_(i,i.armR.root,.4*s,0,.5*s+.3*a);else if(e==="biollante")(i.tentacles||[]).forEach((c,h)=>c.forEach((d,u)=>_(i,d,.45*a,0,Math.sin(h+u+t*8)*.35*a))),(i.necks||[]).forEach((c,h)=>{c.chain.forEach((d,u)=>_(i,d,-.12*a-.05*s,0,(h-1)*.08*a)),_(i,c.jaw,.35*a,0,0)}),_(i,i.torso,-.08*s+.2*a,0,0);else if(e==="battra")le(i,0,0,0,-.45*a),i.wingL2&&_(i,i.wingL2,0,0,-.5*a),i.wingR2&&_(i,i.wingR2,0,0,.5*a),_(i,i.neck,.12*a,0,0);else if(e==="spacegodzilla"){for(const c of[i.crystalL,i.crystalR])c&&_(i,c,-.25*a,0,0);i.visual.position.y=.05*a}else e==="megaguirus"?(i.legL&&(_(i,i.legL.root,-.6*s-.6*a,0,-.2*a),_(i,i.legL.upper,.45*a,0,0)),i.legR&&(_(i,i.legR.root,-.6*s-.6*a,0,.2*a),_(i,i.legR.upper,.45*a,0,0)),le(i,0,0,0,-.4*a),_(i,i.neck,.18*a,0,0)):e==="kumonga"&&((i.legs||[]).forEach(c=>{c.index>1||(_(i,c.limb.root,-.55*s-.55*a,0,0),_(i,c.limb.upper,.4*s+.4*a,0,0))}),_(i,i.neck,.18*a,0,0),_(i,i.jaw,.3*a,0,0))}function cx(i,t,e,n){const s=An(vn(t/.4)),a=An(vn((t-.4)/.15)),o=An(vn((t-.58)/.42));if(e==="godzilla"||e==="mecha")e==="godzilla"?(_(i,i.pelvis,0,-.55*s+.9*a-.35*o,0),(i.tail||[]).forEach((r,l)=>_(i,r,.05*s,-.2*s+.55*a*(1-l*.06),0)),_(i,i.torso,.1*s,.3*a,0)):(_(i,i.legR?.root,-.2*s-1.6*a+.6*o,0,0),_(i,i.legR?.upper,.3*s+1*a,0,0),_(i,i.torso,.3*s-.2*a,0,0));else if(e==="kong")_(i,i.armL?.root,1*s-2.7*a+1.4*o,0,.2),_(i,i.armR?.root,1*s-2.7*a+1.4*o,0,-.2),_(i,i.torso,-.35*s+.55*a-.2*o,0,0),_(i,i.neck,-.2*s+.3*a,0,0);else if(e==="ghidorah")(i.necks||[]).forEach((r,l)=>{r.chain.forEach((c,h)=>_(i,c,(l===1?-.4:-.2)*s+.6*a,0,(l-1)*.2*a))}),_(i,i.torso,-.2*s+.4*a,0,0),le(i,0,.25,0,.35*a);else if(e==="rodan"||e==="mothra")le(i,0,.6,0,.4*s-.5*a),_(i,i.torso,-.2*s+.3*a,0,0),_(i,i.neck,-.2*s+.5*a,0,0);else if(e==="shimo"){_(i,i.torso,-.2*s+.4*a,0,0),_(i,i.neck,-.25*s+.5*a,0,0);for(const r of["legFL","legFR","legBL","legBR"]){const l=i[r];l&&_(i,l.root,-.2*s+.3*a,0,0)}}else if(e==="scylla")(i.tentacles||[]).forEach((r,l)=>r.forEach((c,h)=>_(i,c,.2*s+.5*a,0,Math.sin(l+h)*.3*a))),_(i,i.torso,-.2*s+.3*a,0,0);else if(e==="tiamat")(i.segments||[]).forEach((r,l)=>_(i,r,-.2*s+.5*a,.2*a*Math.sin(l),0)),_(i,i.neck,0,0,0);else if(e==="behemoth"){_(i,i.torso,-.32*s+.6*a-.15*o,0,0),_(i,i.neck,-.3*s+.65*a,0,0),_(i,i.head,.2*s-.35*a,0,0);for(const r of["legFL","legFR"]){const l=i[r];l&&(_(i,l.root,-.25*s-.7*a,0,0),_(i,l.upper,.3*s+.5*a,0,0))}}else if(e==="methuselah"){_(i,i.pelvis,0,0,Math.sin(a*Math.PI)*.16),_(i,i.torso,.3*s-.5*a+.1*o,0,0),_(i,i.neck,.25*s-.5*a,0,0);for(const r of["legFL","legFR","legBL","legBR"]){const l=i[r];l&&_(i,l.root,.2*s+.35*a,0,0)}}else if(e==="muto")_(i,i.armL?.root,.6*s-2.2*a+.9*o,0,.2),_(i,i.armR?.root,.6*s-2.2*a+.9*o,0,-.2),_(i,i.torso,-.2*s+.35*a,0,0),_(i,i.neck,.2*s-.3*a,0,0),le(i,0,.3,0,.25*a);else if(e==="skullcrawler"){_(i,i.torso,-.25*s+.55*a,0,0),_(i,i.neck,.25*s-.55*a,0,0),_(i,i.head,.2*s-.35*a,0,0),_(i,i.jaw,.35*a,0,0);for(const r of["legFL","legFR"]){const l=i[r];l&&(_(i,l.root,-.5*a,0,0),_(i,l.upper,.5*a,0,0))}}else if(e==="warbat")(i.segments||[]).forEach((r,l)=>_(i,r,-.25*s+.45*a,.25*a*Math.sin(l*1.7),0)),_(i,i.neck,0,0,0),le(i,0,.5,0,.45*s-.5*a),_(i,i.jaw,.5*a,0,0);else if(e==="anguirus")_(i,i.pelvis,0,-.45*s+.75*a,0),(i.tail||[]).forEach((r,l)=>_(i,r,.05*s,-.25*s+.55*a*(1-l*.06),0)),_(i,i.torso,.15*s,.25*a,0),_(i,i.neck,.15*s,-.2*a,0);else if(e==="baragon"){_(i,i.torso,-.2*s+.35*a,0,0),_(i,i.neck,-.25*s+.5*a,0,0),_(i,i.head,.2*s-.4*a,0,0),_(i,i.jaw,.4*a,0,0);for(const r of["legFL","legFR"]){const l=i[r];l&&_(i,l.root,-.4*a,0,0)}}else if(e==="destoroyah")_(i,i.armR?.root,.8*s-2.5*a+1.1*o,0,.25),_(i,i.armL?.root,.4*s-.9*a,0,-.2),_(i,i.torso,-.25*s+.45*a,-.35*a,0),_(i,i.neck,.2*s-.35*a,.25*a,0),le(i,0,.45,0,.4*s-.35*a),(i.tail||[]).forEach((r,l)=>_(i,r,.08*s,.35*a*(1-l*.05),0));else if(e==="gigan")_(i,i.armR?.root,.9*s-2.6*a+1*o,0,.3),_(i,i.armL?.root,.5*s-1.2*a,0,-.25),_(i,i.torso,-.3*s+.45*a,-.55*a,0),_(i,i.neck,.2*s-.4*a,.3*a,0),i.saw&&(i.saw.rotation.z=6*a),i.wingL&&le(i,0,.4,0,.3*s-.3*a);else if(e==="megalon"){_(i,i.armL?.root,1.1*s-2.8*a+1.2*o,0,-.2),_(i,i.armR?.root,1.1*s-2.8*a+1.2*o,0,.2),_(i,i.torso,-.35*s+.55*a-.15*o,0,0),_(i,i.neck,-.2*s+.35*a,0,0);for(const r of[i.drillL,i.drillR])r&&(r.rotation.z=3*a);i.wingL&&le(i,0,.35,0,.5*s-.3*a)}else if(e==="hedorah")_(i,i.torso,-.5*s+.9*a-.2*o,0,0),_(i,i.pelvis,.2*s-.3*a,0,0),_(i,i.armL?.root,.5*s-1.4*a,0,-.7*s),_(i,i.armR?.root,.5*s-1.4*a,0,.7*s),_(i,i.jaw,.4*a,0,0),i.visual.position.y=-.15*a;else if(e==="biollante")(i.necks||[]).forEach((r,l)=>{r.chain.forEach((c,h)=>_(i,c,-.45*s+.8*a,0,(l-1)*.25*a)),_(i,r.head,.3*s-.5*a,0,0),_(i,r.jaw,.5*a,0,0)}),(i.tentacles||[]).forEach((r,l)=>r.forEach((c,h)=>_(i,c,.2*s+.5*a,0,Math.sin(l+h)*.3*a))),_(i,i.torso,-.25*s+.4*a,0,0);else if(e==="spacegodzilla"){_(i,i.pelvis,0,-.5*s+.9*a,0),_(i,i.torso,.15*s,.35*a,0),(i.tail||[]).forEach((r,l)=>_(i,r,.05*s,-.25*s+.6*a*(1-l*.05),0)),_(i,i.armL?.root,.4*s-.9*a,0,-.3),_(i,i.armR?.root,.4*s-.9*a,0,.3);for(const r of[i.crystalL,i.crystalR])r&&_(i,r,-.2*a,0,0)}else e==="battra"?(le(i,0,.5,0,.6*s-.8*a),i.wingL2&&_(i,i.wingL2,0,0,-.5*s+.7*a),i.wingR2&&_(i,i.wingR2,0,0,.5*s-.7*a),_(i,i.torso,-.2*s+.4*a,-.4*a,0),_(i,i.neck,.2*s-.3*a,.3*a,0),_(i,i.armR?.root,.4*s-1.4*a,0,.2)):e==="kingcaesar"?(_(i,i.armL?.root,1.1*s-2.7*a+1.3*o,0,-.25),_(i,i.armR?.root,1.1*s-2.7*a+1.3*o,0,.25),_(i,i.torso,-.35*s+.6*a-.2*o,0,0),_(i,i.neck,-.25*s+.45*a,0,0),_(i,i.jaw,.45*a,0,0)):e==="jetjaguar"?(_(i,i.legR?.root,-.3*s-1.9*a+.8*o,0,0),_(i,i.legR?.upper,.4*s+1.2*a,0,0),_(i,i.torso,.3*s-.35*a,0,0),_(i,i.armL?.root,.5*s,0,-.5*s),_(i,i.armR?.root,.5*s,0,.5*s),i.visual.position.y=Math.sin(t*Math.PI)*.2):e==="orga"?(_(i,i.armL?.root,1*s-2.6*a+1.2*o,0,-.25),_(i,i.armR?.root,1*s-2.6*a+1.2*o,0,.25),_(i,i.torso,-.4*s+.7*a,0,0),_(i,i.neck,-.3*s+.55*a,0,0),_(i,i.jaw,.7*a,0,0)):e==="megaguirus"?((i.segments||[]).forEach((r,l)=>_(i,r,-.2*s+.45*a,.35*a*Math.sin(l*1.4),0)),le(i,0,.5,0,.5*s-.7*a),i.wingL2&&_(i,i.wingL2,0,0,-.4*s+.6*a),i.wingR2&&_(i,i.wingR2,0,0,.4*s-.6*a),_(i,i.neck,.25*s-.35*a,0,0),_(i,i.jaw,.5*a,0,0)):e==="kumonga"?((i.legs||[]).forEach(r=>{r.index>1||(_(i,r.limb.root,-.7*s+1*a,0,0),_(i,r.limb.upper,.5*s+.4*a,0,0))}),_(i,i.torso,-.25*s+.5*a,0,0),_(i,i.neck,.2*s-.4*a,0,0),_(i,i.jaw,.6*a,0,0)):e==="titanosaurus"&&(_(i,i.pelvis,0,-.5*s+.9*a,0),(i.tail||[]).forEach((r,l)=>_(i,r,.05*s,-.3*s+.7*a*(1-l*.05),0)),_(i,i.torso,.15*s,.3*a,0),_(i,i.neck,.2*s,-.3*a,0),_(i,i.armL?.root,.4*s,0,-.4*s),_(i,i.armR?.root,.4*s,0,.4*s))}function hx(i,t,e,n){const s=e.special.type,a=s==="beam"||s==="tripleBeam"||s==="freezeBeam"||s==="godrays"||s==="prismBeam"||s==="swarm"||s==="webShot"||s==="sonicTorrent";let o,r,l;if(a&&n){const h=n.t,d=Math.max(.5,n.dur),u=Math.min(.42,d*.35),p=Math.max(u+.15,d-.42);o=An(vn(h/u)),r=An(vn((h-u)/.12)),l=An(vn((h-p)/(d-p)))}else o=An(vn(t/.35)),r=An(vn((t-.35)/.15)),l=An(vn((t-.72)/.28));const c=Math.max(o*.7,r*.9)*(1-l*.4);_(i,i.jaw,c*.75,0,0),a?(_(i,i.neck,.35*o-.55*r+.2*l,0,0),_(i,i.head,.2*o-.15*r,0,0),_(i,i.torso,-.12*o+.1*r,0,0),s==="tripleBeam"&&i.necks&&i.necks.forEach((h,d)=>{h.chain.forEach((u,p)=>_(i,u,(.15+p*.03)*o-.25*r,0,(d-1)*.16*r)),_(i,h.head,.1*o-.1*r,0,0),_(i,h.jaw,c*.8,0,0)}),s==="godrays"&&(le(i,0,.2,0,.55*o),_(i,i.neck,.4*o-.2*r,0,0))):s==="pulse"||s==="shockwave"||s==="acid"?(_(i,i.armL?.root,.4*o-1.3*r,0,-.5*o),_(i,i.armR?.root,.4*o-1.3*r,0,.5*o),_(i,i.torso,-.3*o+.5*r,0,0),_(i,i.neck,-.25*o+.45*r,0,0),i.visual.position.y=Math.max(0,Math.sin(t*Math.PI))*.16):s==="cleave"||s==="firestorm"?(_(i,i.armR?.root,.9*o-2.5*r+1*l,0,0),_(i,i.armL?.root,.4*o-.8*r,0,0),_(i,i.torso,-.35*o+.5*r,-.4*r,0),s==="firestorm"&&(le(i,0,.5,0,.4*o-.6*r),_(i,i.neck,.35*o-.5*r,0,0))):s==="sawStorm"?(_(i,i.pelvis,0,-t*$a*1.6,0),_(i,i.torso,.1*o-.15*r,t*$a*2.4,0),_(i,i.armL?.root,.3*o,0,-1.2*o+.4*r),_(i,i.armR?.root,.3*o,0,1.2*o-.4*r),i.visual.rotation.y=t*$a*2,i.visual.position.y=Math.sin(t*Math.PI)*.2,i.saw&&(i.saw.rotation.z=t*$a*3)):s==="drillRush"||s==="jetStrike"?(i.visual.rotation.x=.34*(o-l),_(i,i.torso,.25*o-.1*r,0,0),_(i,i.neck,-.35*o+.2*r,0,0),_(i,i.armL?.root,-1.15*o,0,-.1),_(i,i.armR?.root,-1.15*o,0,.1),_(i,i.legL?.root,.6*o,0,0),_(i,i.legR?.root,-.6*o,0,0),i.wingL&&le(i,0,.4,0,.7*o)):s==="toxicRain"||s==="sporeStorm"?(_(i,i.torso,-.28*o+.2*r,0,0),_(i,i.neck,.45*o-.25*r,0,0),_(i,i.head,.25*o,0,0),_(i,i.armL?.root,-1.4*o,0,-.7*o),_(i,i.armR?.root,-1.4*o,0,.7*o),i.visual.position.y=Math.sin(t*Math.PI)*.28,i.wingL&&le(i,0,.5,0,.6*o)):s==="sonicWave"?(_(i,i.neck,.55*o-.95*r,0,0),_(i,i.head,.35*o-.4*r,0,0),_(i,i.jaw,.8*r,0,0),_(i,i.torso,.2*o-.3*r,0,0),_(i,i.armL?.root,.4*o,0,-.9*o),_(i,i.armR?.root,.4*o,0,.9*o),i.wingL&&le(i,0,.6,0,.5*o)):s==="energyDrain"&&(_(i,i.neck,-.3*o+.45*r,0,0),_(i,i.head,-.2*o-.1*r,0,0),_(i,i.jaw,.95*r,0,0),_(i,i.torso,-.18*o+.15*r,0,0),_(i,i.armL?.root,.5*o,0,-.75*o),_(i,i.armR?.root,.5*o,0,.75*o),i.wingL&&le(i,0,.35,0,.3*r))}function dx(i,t,e){const n=An(vn(t/.25)),s=An(vn((t-.7)/.3)),a=n*(1-s*.6);_(i,i.jaw,.9*a,0,0),_(i,i.neck,.4*a,0,0),_(i,i.head,.25*a,0,0),_(i,i.torso,.12*a,0,0),_(i,i.armL?.root,.35*a,0,-.5*a),_(i,i.armR?.root,.35*a,0,.5*a),e==="kong"&&(_(i,i.armL?.root,-.6*a,0,-.5*a),_(i,i.armR?.root,-.6*a,0,.5*a),_(i,i.armL?.upper,1.2*a,0,0),_(i,i.armR?.upper,1.2*a,0,0)),i.wingL&&le(i,0,.2,0,.5*a),e==="ghidorah"&&i.necks?.forEach((o,r)=>{o.chain.forEach((l,c)=>_(i,l,.2*a,0,(r-1)*.15*a)),_(i,o.jaw,.8*a,0,0)})}function ux(i){_(i,i.armL?.root,-1.1,0,-.35),_(i,i.armR?.root,-1.1,0,.35),_(i,i.armL?.upper,1,0,0),_(i,i.armR?.upper,1,0,0),_(i,i.torso,.15,0,0),_(i,i.neck,.18,0,0)}function bh(i,t,e=1){const n=Math.sin(vn(t)*Math.PI)*.45;_(i,i.torso,-.25*n,.15*n*e,.2*n*e),_(i,i.neck,-.35*n,0,.1*n),_(i,i.head,-.2*n,0,0),_(i,i.armL?.root,.3*n,0,-.2*n),_(i,i.armR?.root,.3*n,0,.2*n)}function fx(i,t,e){const n=e*1.4,s=Math.sin(n)*.4;_(i,i.armL?.root,.5+Math.sin(n*1.1)*.6,0,-.5+s*.4),_(i,i.armR?.root,.5+Math.cos(n*.9)*.6,0,.5-s*.4),_(i,i.armL?.upper,.5+Math.sin(n*1.3)*.5,0,0),_(i,i.armR?.upper,.5+Math.cos(n*1.2)*.5,0,0),_(i,i.legL?.root,.3+Math.sin(n*.8)*.4,0,-.1),_(i,i.legR?.root,.3+Math.cos(n*.85)*.4,0,.1),_(i,i.neck,-.15+Math.sin(n*.7)*.15,Math.sin(n*.5)*.2,0),_(i,i.head,Math.sin(n*.9)*.2,Math.sin(n*.6)*.2,0),_(i,i.jaw,.2+Math.sin(n*1.2)*.15,0,0),zn(i,e,.12,1.1),i.wingL&&le(i,e,.25,2,.1),i.necks&&i.necks.forEach((a,o)=>{a.chain.forEach((r,l)=>_(i,r,Math.sin(n+o+l)*.15,Math.sin(n*.8+o)*.15,0)),_(i,a.jaw,.3+Math.sin(n+o)*.2,0,0)}),i.legs&&i.legs.forEach((a,o)=>{_(i,a.limb.root,.3+Math.sin(n*.8+o)*.4,0,a.side*.2)}),i.segments&&i.segments.forEach((a,o)=>_(i,a,Math.sin(n*.7+o*.4)*.15,Math.sin(n*.5+o*.3)*.2,0)),i.tentacles&&i.tentacles.forEach((a,o)=>a.forEach((r,l)=>_(i,r,Math.sin(n*1.2+o+l)*.2,0,Math.sin(n+o+l)*.2)))}function px(i,t,e,n){switch(t){case"godzilla":en(i,e,n),zn(i,n,.1,.9);break;case"kong":en(i,e,n),_(i,i.torso,.22,0,0),_(i,i.armL?.root,.15,0,-.12),_(i,i.armR?.root,.15,0,.12),_(i,i.neck,-.12,0,0);break;case"mecha":en(i,e,n),_(i,i.torso,0,Math.sin(n*.4)*.02,0),_(i,i.head,0,Math.sin(n*.9)*.25,0);break;case"ghidorah":en(i,e,n),le(i,n,.08,.8,.08),i.necks?.forEach((s,a)=>{s.chain.forEach((o,r)=>_(i,o,Math.sin(n*.8+a*1.3+r*.4)*.07,0,Math.sin(n*.6+a)*.06)),_(i,s.head,Math.sin(n*.9+a)*.06,Math.sin(n*.5+a*1.7)*.2,0),_(i,s.jaw,Math.max(0,Math.sin(n*.5+a))*.06,0,0)}),zn(i,n,.08,.7);break;case"rodan":en(i,e,n),le(i,n,.16,1.1,.12),_(i,i.neck,.1,Math.sin(n*.5)*.2,0);break;case"mothra":en(i,e,n),le(i,n,.22,1.6,.18),i.visual.position.y=Math.sin(n*1.4)*.08,_(i,i.neck,.1,Math.sin(n*.4)*.2,0);break;case"shimo":{const s=Math.sin(n*.8)*.02;i.visual.position.y=s,_(i,i.torso,s,0,Math.sin(n*.4)*.02),_(i,i.neck,Math.sin(n*.6)*.04,Math.sin(n*.4)*.12,0),zn(i,n,.08,.7);break}case"scylla":{const s=Math.sin(n*1.1)*.02;i.visual.position.y=s,_(i,i.torso,s,0,0),_(i,i.neck,Math.sin(n*.7)*.05,Math.sin(n*.5)*.12,0),i.legs?.forEach((a,o)=>{_(i,a.base,0,0,Math.sin(n*.9+o)*.04),_(i,a.limb.root,0,0,Math.sin(n*.8+o*.8)*.05)}),i.tentacles?.forEach((a,o)=>a.forEach((r,l)=>_(i,r,Math.sin(n*1.3+o+l)*.1,0,Math.sin(n+o*.7+l)*.12)));break}case"tiamat":{i.visual.position.y=Math.sin(n*1.2)*.04,i.segments?.forEach((s,a)=>_(i,s,Math.sin(n*.9+a*.45)*.05,Math.sin(n*.7+a*.35)*.09,0)),_(i,i.neck,0,0,0),_(i,i.head,Math.sin(n*.8)*.08,Math.sin(n*.5)*.25,0);break}case"behemoth":Bs(i,n,{speed:.85,tail:.05}),_(i,i.head,Math.sin(n*.5)*.05,Math.sin(n*.3)*.16,0);break;case"methuselah":Bs(i,n,{speed:.62,tail:.035}),_(i,i.neck,.08,Math.sin(n*.25)*.1,0);break;case"muto":en(i,e,n),le(i,n,.1,2.4,.06),_(i,i.head,Math.sin(n*1.8)*.07,Math.sin(n*1.1)*.24,0),_(i,i.armL?.root,Math.sin(n*1.2)*.1,0,-.05),_(i,i.armR?.root,Math.sin(n*1.2+1)*.1,0,.05),_(i,i.jaw,Math.max(0,Math.sin(n*1.6))*.1,0,0);break;case"skullcrawler":Bs(i,n,{speed:1.35,tail:.1}),_(i,i.neck,.1,Math.sin(n*.9)*.16,0),_(i,i.head,0,Math.sin(n*.7)*.3,0),_(i,i.jaw,Math.max(0,Math.sin(n*.8))*.18,0,0);break;case"warbat":i.visual.position.y=Math.sin(n*1.4)*.06,i.segments?.forEach((s,a)=>_(i,s,Math.sin(n*1.1+a*.5)*.06,Math.sin(n*.8+a*.4)*.1,0)),le(i,n,.2,1.7,.14),_(i,i.head,Math.sin(n*.9)*.08,Math.sin(n*.6)*.24,0);break;case"anguirus":Bs(i,n,{speed:1,tail:.07}),_(i,i.head,Math.sin(n*.55)*.04,Math.sin(n*.4)*.18,0);break;case"baragon":Bs(i,n,{speed:1.5,tail:.09}),_(i,i.head,Math.sin(n*1.3)*.06,Math.sin(n*.8)*.3,0),_(i,i.jaw,Math.max(0,Math.sin(n*1.1))*.1,0,0);break;case"destoroyah":en(i,e,n),le(i,n,.12,1,.08),_(i,i.head,Math.sin(n*.8)*.05,Math.sin(n*.5)*.2,0),_(i,i.armL?.root,.1+Math.sin(n*.7)*.05,0,-.06),_(i,i.armR?.root,.1+Math.sin(n*.7+1)*.05,0,.06);break;case"gigan":en(i,e,n),i.saw&&(i.saw.rotation.z=n*4),le(i,n,.06,1.1,.06),_(i,i.head,0,Math.sin(n*.45)*.3,0),_(i,i.armL?.root,.25,0,-.18),_(i,i.armR?.root,.25,0,.18);break;case"megalon":en(i,e,n);for(const s of[i.drillL,i.drillR])s&&(s.rotation.z=n*2.4);le(i,n,.08,1.2,.08),_(i,i.neck,.12,Math.sin(n*.4)*.2,0),_(i,i.armL?.root,.3,0,-.25),_(i,i.armR?.root,.3,0,.25);break;case"hedorah":{const s=Math.sin(n*.9)*.05;i.visual.position.y=s,_(i,i.torso,.06+s*.6,Math.sin(n*.35)*.05,Math.sin(n*.5)*.04),_(i,i.neck,-s,Math.sin(n*.4)*.12,0),_(i,i.armL?.root,.15+Math.sin(n*.6)*.08,0,-.35),_(i,i.armR?.root,.15+Math.sin(n*.6+1)*.08,0,.35);break}case"biollante":en(i,e,n),(i.necks||[]).forEach((s,a)=>{s.chain.forEach((o,r)=>_(i,o,Math.sin(n*.6+a*1.4+r*.4)*.06,0,Math.sin(n*.5+a)*.05)),_(i,s.head,Math.sin(n*.7+a)*.06,Math.sin(n*.4+a*1.3)*.2,0),_(i,s.jaw,Math.max(0,Math.sin(n*.4+a))*.05,0,0)}),(i.tentacles||[]).forEach((s,a)=>s.forEach((o,r)=>_(i,o,Math.sin(n*1.1+a+r)*.08,0,Math.sin(n*.8+a+r)*.1)));break;case"spacegodzilla":en(i,e,n),zn(i,n,.09,.85),_(i,i.head,Math.sin(n*.5)*.04,Math.sin(n*.4)*.22,0);for(const s of[i.crystalL,i.crystalR])s&&_(i,s,Math.sin(n*.7)*.02,0,0);break;case"battra":en(i,e,n),le(i,n,.22,1.7,.16),i.wingL2&&_(i,i.wingL2,0,0,-.14-Math.sin(n*1.7)*.12),i.wingR2&&_(i,i.wingR2,0,0,.14+Math.sin(n*1.7)*.12),i.visual.position.y=Math.sin(n*1.4)*.08,_(i,i.neck,.08,Math.sin(n*.4)*.24,0);break;case"kingcaesar":en(i,e,n),_(i,i.torso,.2,0,0),_(i,i.neck,-.14,Math.sin(n*.3)*.14,0),_(i,i.armL?.root,.2+Math.sin(n*.6)*.05,0,-.14),_(i,i.armR?.root,.2+Math.sin(n*.6+1)*.05,0,.14);break;case"jetjaguar":en(i,e,n),_(i,i.head,0,Math.sin(n*1.1)*.35,0),_(i,i.armL?.root,.12,0,-.1),_(i,i.armR?.root,.12,0,.1),i.jet&&(i.jet.rotation.x=Math.sin(n*1.2)*.03);break;case"orga":en(i,e,n),_(i,i.torso,.18+Math.sin(n*.9)*.02,Math.sin(n*.3)*.03,0),_(i,i.neck,-.15,Math.sin(n*.35)*.12,0),_(i,i.jaw,Math.max(0,Math.sin(n*.9))*.16,0,0),_(i,i.armL?.root,.2,0,-.22),_(i,i.armR?.root,.2,0,.22);break;case"megaguirus":i.visual.position.y=Math.sin(n*1.6)*.12+.08,i.segments?.forEach((s,a)=>_(i,s,Math.sin(n*1.1+a*.5)*.07,Math.sin(n*.8+a*.4)*.1,0)),le(i,n,.26,2.6,.18),i.wingL2&&_(i,i.wingL2,0,0,-.18-Math.sin(n*2.6+.5)*.16),i.wingR2&&_(i,i.wingR2,0,0,.18+Math.sin(n*2.6+.5)*.16),_(i,i.head,Math.sin(n*1.1)*.08,Math.sin(n*.7)*.3,0);break;case"kumonga":{const s=Math.sin(n*1.1)*.03;i.visual.position.y=s,i.legs?.forEach((a,o)=>{_(i,a.base,0,Math.sin(n*.8+o)*.03,0),_(i,a.limb.root,Math.sin(n*.9+o*.7)*.05,0,Math.sin(n*.7+o)*.04)}),_(i,i.torso,s*.5,Math.sin(n*.4)*.04,0),_(i,i.head,Math.sin(n*.8)*.05,Math.sin(n*.6)*.22,0),_(i,i.jaw,Math.max(0,Math.sin(n*.7))*.08,0,0);break}case"titanosaurus":en(i,e,n),zn(i,n,.1,.9),_(i,i.neck,.06,Math.sin(n*.4)*.16,0),_(i,i.armL?.root,.2,0,-.1),_(i,i.armR?.root,.2,0,.1);break;default:en(i,e,n)}}function mx(i,t,e,n){switch(t){case"godzilla":tn(i,e,n,{amp:.48,armAmp:.3,armOut:.06});break;case"kong":tn(i,e,n,{amp:.38,armAmp:.6,armOut:.15}),_(i,i.torso,.32+Math.sin(e.walkPhase*2)*.03,0,0),_(i,i.neck,-.22,0,0);break;case"mecha":tn(i,e,n,{amp:.36,armAmp:.22,armOut:0}),_(i,i.torso,.04,0,0);break;case"ghidorah":tn(i,e,n,{amp:.42,armAmp:.1,armOut:.1}),le(i,n,.12,1.4,.15),i.necks?.forEach((s,a)=>s.chain.forEach((o,r)=>_(i,o,0,0,Math.sin(e.walkPhase+a+r*.4)*.05)));break;case"rodan":tn(i,e,n,{amp:.55,armAmp:.1,armOut:.1}),le(i,n,.2,2.2,.18);break;case"mothra":tn(i,e,n,{amp:.4,armAmp:.05,armOut:.1}),le(i,n,.3,3,.22);break;case"shimo":{const s=e.walkPhase||0,a=Math.abs(Math.sin(s))*.09;i.visual.position.y=a;const o=Math.sin(s)*.42;_(i,i.legFL.root,o,0,0),_(i,i.legBR.root,o,0,0),_(i,i.legFR.root,-o,0,0),_(i,i.legBL.root,-o,0,0),_(i,i.legFL.upper,Math.max(0,-o)*.7,0,0),_(i,i.legBR.upper,Math.max(0,-o)*.7,0,0),_(i,i.legFR.upper,Math.max(0,o)*.7,0,0),_(i,i.legBL.upper,Math.max(0,o)*.7,0,0),_(i,i.torso,Math.sin(s*2)*.025,0,Math.sin(s)*.02),_(i,i.neck,-Math.sin(s*2)*.03,0,0),zn(i,n,.08,1.5,s);break}case"scylla":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s))*.05,i.legs?.forEach((a,o)=>{const r=s+o*.8;_(i,a.base,0,Math.sin(r)*.1,0),_(i,a.limb.root,Math.sin(r)*.18,0,Math.sin(r)*.12),_(i,a.limb.upper,Math.max(0,Math.sin(r))*.3,0,0)}),i.tentacles?.forEach((a,o)=>a.forEach((r,l)=>_(i,r,Math.sin(s+o+l)*.08,0,Math.sin(s*.7+o+l)*.08)));break}case"tiamat":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s*.5))*.05,i.segments?.forEach((a,o)=>_(i,a,Math.sin(s+o*.4)*.05,Math.sin(s+o*.6)*.08,0));break}case"behemoth":zs(i,e,n,{amp:.4,bob:.08,tail:.06});break;case"methuselah":zs(i,e,n,{amp:.28,bob:.05,phases:[0,Math.PI,0,Math.PI],tail:.04});break;case"muto":tn(i,e,n,{amp:.45,armAmp:.45,armOut:.08}),le(i,n,.12,2.6,.1),_(i,i.neck,-.18,0,0);break;case"skullcrawler":zs(i,e,n,{amp:.55,bob:.05,tail:.1}),_(i,i.neck,.12,0,0);break;case"warbat":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s*.5))*.06,i.segments?.forEach((a,o)=>_(i,a,Math.sin(s+o*.4)*.07,Math.sin(s+o*.6)*.1,0)),le(i,n,.22,1.9,.16);break}case"anguirus":zs(i,e,n,{amp:.36,bob:.06,tail:.08});break;case"baragon":zs(i,e,n,{amp:.5,bob:.06,tail:.1});break;case"destoroyah":tn(i,e,n,{amp:.4,armAmp:.35,armOut:.1}),le(i,n,.14,1.4,.1);break;case"gigan":tn(i,e,n,{amp:.5,armAmp:.25,armOut:.1}),i.saw&&(i.saw.rotation.z=n*6),le(i,n,.1,1.7,.08),_(i,i.neck,-.08,0,0);break;case"megalon":tn(i,e,n,{amp:.55,armAmp:.3,armOut:.18});for(const s of[i.drillL,i.drillR])s&&(s.rotation.z=n*4);le(i,n,.12,1.5,.1);break;case"hedorah":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s))*.1,_(i,i.torso,.08+Math.sin(s*2)*.03,Math.sin(s)*.1,Math.sin(s)*.05),_(i,i.legL?.root,Math.sin(s)*.3,0,0),_(i,i.legR?.root,-Math.sin(s)*.3,0,0),_(i,i.armL?.root,Math.sin(s*2)*.15,0,-.3),_(i,i.armR?.root,-Math.sin(s*2)*.15,0,.3);break}case"biollante":tn(i,e,n,{amp:.3,armAmp:.1,armOut:.1}),(i.necks||[]).forEach((s,a)=>s.chain.forEach((o,r)=>_(i,o,Math.sin(e.walkPhase+a+r*.5)*.04,0,(a-1)*.03))),(i.tentacles||[]).forEach((s,a)=>s.forEach((o,r)=>_(i,o,Math.sin(e.walkPhase+a+r)*.1,0,Math.sin(e.walkPhase*.7+a+r)*.1)));break;case"spacegodzilla":tn(i,e,n,{amp:.46,armAmp:.28,armOut:.08});break;case"battra":tn(i,e,n,{amp:.42,armAmp:.1,armOut:.12}),le(i,n,.28,2.8,.22),i.wingL2&&_(i,i.wingL2,0,0,-.2-Math.sin(n*2.8)*.18),i.wingR2&&_(i,i.wingR2,0,0,.2+Math.sin(n*2.8)*.18);break;case"kingcaesar":tn(i,e,n,{amp:.4,armAmp:.45,armOut:.16}),_(i,i.torso,.2+Math.sin(e.walkPhase*2)*.03,0,0),_(i,i.neck,-.16,0,0);break;case"jetjaguar":tn(i,e,n,{amp:.44,armAmp:.5,armOut:.05}),_(i,i.torso,.03,Math.sin(e.walkPhase)*.03,0);break;case"orga":tn(i,e,n,{amp:.44,armAmp:.28,armOut:.2}),_(i,i.torso,.16,Math.sin(e.walkPhase)*.04,0),_(i,i.jaw,Math.max(0,Math.sin(n*1.4))*.12,0,0);break;case"megaguirus":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s*.5))*.12+.08,i.segments?.forEach((a,o)=>_(i,a,Math.sin(s+o*.4)*.06,Math.sin(s+o*.6)*.1,0)),le(i,n,.3,3.4,.2),i.wingL2&&_(i,i.wingL2,0,0,-.22-Math.sin(n*3.4+.6)*.2),i.wingR2&&_(i,i.wingR2,0,0,.22+Math.sin(n*3.4+.6)*.2);break}case"kumonga":{const s=e.walkPhase||0;i.visual.position.y=Math.abs(Math.sin(s*2))*.03,i.legs?.forEach((a,o)=>{const r=s+o*.7+(a.side>0?Math.PI:0);_(i,a.base,0,Math.sin(r)*.06,0),_(i,a.limb.root,Math.sin(r)*.22,0,Math.sin(r)*.12),_(i,a.limb.upper,Math.max(0,Math.sin(r))*.28,0,0)}),_(i,i.torso,Math.sin(s*2)*.02,Math.sin(s)*.03,0);break}case"titanosaurus":tn(i,e,n,{amp:.44,armAmp:.2,armOut:.12}),zn(i,n,.12,1.3,e.walkPhase||0),_(i,i.neck,-.1,0,0);break;default:tn(i,e,n,{})}}function gx(i,t,e,n){rx(i);const s=i.family,a=t.dead,o=t.ragdoll;if(a||o){fx(i,t,e),t.hitPulse&&bh(i,t.hitPulse,t.hitDir||1),i.mouthGlow&&(i.mouthGlow.visible=!1);return}i.visual.rotation.set(0,0,0),(t.speed||0)>.6&&t.grounded!==!1?mx(i,s,t,e):px(i,s,t,e),t.block&&ux(i),t.hitPulse>0&&bh(i,t.hitPulse,t.hitDir||1);const c=t.attack;if(c){const h=vn(c.t/c.dur);switch(c.kind){case"light":lx(i,h,s,c.alt);break;case"heavy":cx(i,h,s,i.def);break;case"special":hx(i,h,i.def,c);break;case"roar":dx(i,h,s);break;case"bite":_(i,i.neck,-.35*Math.sin(h*Math.PI),0,0),_(i,i.head,-.25*Math.sin(h*Math.PI),0,0),_(i,i.jaw,.8*Math.sin(h*Math.PI),0,0);break;case"stomp":{const d=h<.4?sx(h/.4):1-ax((h-.4)/.6);_(i,i.legR?.root,-1.2*d,0,0),_(i,i.legR?.upper,1.1*d,0,0),i.visual.position.y=-.08*(1-d);break}case"grab":_(i,i.armL?.root,-1.3*Math.sin(h*Math.PI),0,-.2),_(i,i.armR?.root,-1.3*Math.sin(h*Math.PI),0,.2),_(i,i.neck,-.2*Math.sin(h*Math.PI),0,0),_(i,i.jaw,.5*Math.sin(h*Math.PI),0,0);break;case"throw":{const d=Math.sin(h*Math.PI);_(i,i.armL?.root,-1.8*d,0,-.4*d),_(i,i.armR?.root,-1.8*d,0,.4*d),_(i,i.torso,-.4*d,0,0);break}case"dodge":i.visual.rotation.z=Math.sin(h*Math.PI)*.35,i.visual.position.y=-.1*Math.sin(h*Math.PI);break;case"axe":_(i,i.armR?.root,.9*Math.sin(h*Math.PI),0,0),_(i,i.armR?.upper,-1.8*Math.sin(h*Math.PI),0,0),_(i,i.torso,-.3*Math.sin(h*Math.PI),0,0);break}}if(i.glowParts){const h=i.def.build?.glow??.2,d=.65+Math.sin(e*2.2)*.15;for(const u of i.glowParts)u?.material?.emissiveIntensity!==void 0&&(u.material.emissiveIntensity=.4+h*d*2.2)}i.mouthGlow&&(i.mouthGlow.visible=!!(c&&(c.kind==="special"||c.kind==="roar"))),i.teamRing&&(i.teamRing.rotation.z+=n*.25)}function xx(i){return i.bases=new Map,i.visual.traverse(t=>{t&&t.isObject3D&&i.bases.set(t,{x:t.rotation.x,y:t.rotation.y,z:t.rotation.z})}),i}function vx(i,t){i.teamRingMat&&(i.teamRingMat.color.setHex(t),i.teamRingMat.opacity=.34)}const Gt=Math.PI*2,$i=(i=0,t=0,e=0)=>new L(i,t,e);function oa(i){return{r:i>>16&255,g:i>>8&255,b:i&255}}function Mx(i,t,e,n=1){return`rgba(${Math.max(0,Math.min(255,i|0))},${Math.max(0,Math.min(255,t|0))},${Math.max(0,Math.min(255,e|0))},${n})`}function Ft(i,t){const e=oa(i);return Mx(e.r+t,e.g+t,e.b+t)}function _h(i,t,e){const n=oa(i),s=oa(t);return Math.round(n.r+(s.r-n.r)*e)<<16|Math.round(n.g+(s.g-n.g)*e)<<8|Math.round(n.b+(s.b-n.b)*e)}function Te(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ul(i=256){const t=document.createElement("canvas");return t.width=t.height=i,t}function fl(i,t,e,n){const s=i.getImageData(0,0,t,t),a=s.data;for(let o=0;o<a.length;o+=4){const r=(n()-.5)*e;a[o]=Math.max(0,Math.min(255,a[o]+r)),a[o+1]=Math.max(0,Math.min(255,a[o+1]+r)),a[o+2]=Math.max(0,Math.min(255,a[o+2]+r))}i.putImageData(s,0,0)}const pr=new Map;function yx(i,t,e,n){const s=`${i}-${t}-${e}-${n}`;if(pr.has(s))return pr.get(s);const a=256,o=ul(a),r=ul(a),l=o.getContext("2d"),c=r.getContext("2d"),h=Te(s),d=oa(e),u=oa(n);l.fillStyle=Ft(t,0),l.fillRect(0,0,a,a);const p=l.createLinearGradient(0,0,a,a);if(p.addColorStop(0,Ft(t,14)),p.addColorStop(.55,Ft(t,-6)),p.addColorStop(1,Ft(e,6)),l.fillStyle=p,l.fillRect(0,0,a,a),c.fillStyle="#808080",c.fillRect(0,0,a,a),i==="fur"){for(let f=0;f<3400;f++){const x=h()*a,b=h()*a,M=4+h()*13,E=-1.3+h()*2.6;l.strokeStyle=h()>.45?Ft(t,18+h()*22):Ft(e,4+h()*12),l.lineWidth=.7+h()*1.2,l.beginPath(),l.moveTo(x,b),l.quadraticCurveTo(x+Math.cos(E)*M*.5,b+Math.sin(E)*M*.5,x+Math.cos(E)*M,b+Math.sin(E)*M),l.stroke(),c.strokeStyle=h()>.5?"#b8b8b8":"#5a5a5a",c.lineWidth=1,c.beginPath(),c.moveTo(x,b),c.lineTo(x+Math.cos(E)*M,b+Math.sin(E)*M),c.stroke()}for(let f=0;f<55;f++)l.fillStyle=Ft(t,-18-h()*16),l.globalAlpha=.35,l.beginPath(),l.ellipse(h()*a,h()*a,5+h()*12,3+h()*8,h()*Gt,0,Gt),l.fill(),l.globalAlpha=1}else if(i==="metal"){for(let f=0;f<8;f++){l.strokeStyle=Ft(e,0),l.lineWidth=2+h()*2;const x=f/8*a+h()*8;l.beginPath(),l.moveTo(0,x),l.lineTo(a,x),l.stroke(),c.strokeStyle="#4a4a4a",c.lineWidth=2,c.beginPath(),c.moveTo(0,x),c.lineTo(a,x),c.stroke()}for(let f=0;f<6;f++){const x=f/6*a+h()*10;l.strokeStyle=Ft(e,4),l.lineWidth=1.5,l.beginPath(),l.moveTo(x,0),l.lineTo(x,a),l.stroke()}for(let f=0;f<70;f++){const x=h()*a,b=h()*a;l.fillStyle=Ft(u,0),l.beginPath(),l.arc(x,b,1.2+h()*1.4,0,Gt),l.fill()}for(let f=0;f<36;f++){l.strokeStyle=Ft(u,10+h()*20),l.globalAlpha=.35,l.lineWidth=.8;const x=h()*a,b=h()*a;l.beginPath(),l.moveTo(x,b),l.lineTo(x+8+h()*30,b+(h()-.5)*8),l.stroke()}l.globalAlpha=1;for(let f=0;f<24;f++)c.fillStyle=h()>.5?"#e0e0e0":"#3a3a3a",c.beginPath(),c.arc(h()*a,h()*a,1+h()*2,0,Gt),c.fill()}else if(i==="ice"){for(let f=0;f<90;f++){const x=h()*a,b=h()*a,M=4+h()*22;l.fillStyle=h()>.5?Ft(n,10):Ft(t,-14),l.globalAlpha=.25+h()*.35,l.beginPath();for(let E=0;E<5;E++){const R=E/5*Gt+h()*.5;l.lineTo(x+Math.cos(R)*M*(.5+h()*.5),b+Math.sin(R)*M*(.5+h()*.5))}l.closePath(),l.fill()}l.globalAlpha=1;for(let f=0;f<26;f++){l.strokeStyle=Ft(n,25),l.globalAlpha=.6,l.lineWidth=.8+h();const x=h()*a,b=h()*a;l.beginPath(),l.moveTo(x,b),l.lineTo(x+(h()-.5)*60,b+(h()-.5)*60),l.stroke()}l.globalAlpha=1;for(let f=0;f<40;f++)c.fillStyle=h()>.5?"#d0d0d0":"#555",c.beginPath(),c.arc(h()*a,h()*a,1+h()*5,0,Gt),c.fill()}else if(i==="chitin"){l.fillStyle=Ft(e,4),l.fillRect(0,0,a,a);const f=20;for(let x=-1;x<a/f+2;x++)for(let b=-1;b<a/f+2;b++){const M=b*f+(x%2?f*.5:0),E=x*f*.74;l.beginPath(),l.moveTo(M,E+f*.1),l.quadraticCurveTo(M+f*.5,E-f*.12,M+f,E+f*.1),l.lineTo(M+f*.86,E+f*.62),l.quadraticCurveTo(M+f*.5,E+f*.86,M+f*.14,E+f*.62),l.closePath(),l.fillStyle=h()>.5?Ft(t,8+h()*16):Ft(t,-10-h()*12),l.fill(),l.strokeStyle=Ft(e,10),l.lineWidth=1.4,l.stroke(),h()>.72&&(l.fillStyle=Ft(n,15),l.globalAlpha=.5,l.beginPath(),l.arc(M+f*.5,E+f*.42,1.2+h()*1.8,0,Gt),l.fill(),l.globalAlpha=1)}for(let x=0;x<24;x++){l.strokeStyle=Ft(n,12),l.globalAlpha=.35,l.lineWidth=.8;const b=h()*a,M=h()*a;l.beginPath(),l.moveTo(b,M),l.lineTo(b+(h()-.5)*46,M+(h()-.5)*46),l.stroke()}l.globalAlpha=1;for(let x=0;x<36;x++)c.fillStyle=h()>.5?"#d8d8d8":"#434343",c.beginPath(),c.arc(h()*a,h()*a,1+h()*3,0,Gt),c.fill()}else if(i==="sludge"){l.fillStyle=Ft(e,0),l.fillRect(0,0,a,a);for(let f=0;f<110;f++){const x=h()*a,b=h()*a,M=4+h()*28;l.fillStyle=h()>.5?Ft(t,10):Ft(e,12),l.globalAlpha=.28+h()*.35,l.beginPath(),l.ellipse(x,b,M,M*(.35+h()*.7),h()*Gt,0,Gt),l.fill()}l.globalAlpha=1;for(let f=0;f<34;f++){const x=h()*a,b=h()*a,M=10+h()*46;l.strokeStyle=Ft(t,18),l.globalAlpha=.55,l.lineWidth=1+h()*3,l.beginPath(),l.moveTo(x,b),l.quadraticCurveTo(x+(h()-.5)*8,b+M*.5,x+(h()-.5)*6,b+M),l.stroke()}l.globalAlpha=1;for(let f=0;f<44;f++)l.fillStyle=Ft(n,25),l.globalAlpha=.35+h()*.4,l.beginPath(),l.arc(h()*a,h()*a,1+h()*4,0,Gt),l.fill();l.globalAlpha=1;for(let f=0;f<30;f++)c.fillStyle=h()>.5?"#d8d8d8":"#3a3a3a",c.beginPath(),c.arc(h()*a,h()*a,1.5+h()*5,0,Gt),c.fill()}else if(i==="plant"){l.fillStyle=Ft(e,4),l.fillRect(0,0,a,a);for(let f=0;f<240;f++){const x=h()*a,b=h()*a,M=10+h()*36;l.strokeStyle=h()>.45?Ft(t,14):Ft(e,16),l.globalAlpha=.5,l.lineWidth=.8+h()*1.6,l.beginPath(),l.moveTo(x,b),l.quadraticCurveTo(x+(h()-.5)*18,b+M*.5,x+(h()-.5)*12,b+M),l.stroke()}l.globalAlpha=1;for(let f=0;f<46;f++){const x=h()*a,b=h()*a,M=6+h()*18;l.fillStyle=Ft(t,18),l.globalAlpha=.28,l.beginPath(),l.ellipse(x,b,M,M*.48,h()*Gt,0,Gt),l.fill(),l.strokeStyle=Ft(n,18),l.globalAlpha=.55,l.lineWidth=1,l.beginPath(),l.moveTo(x-M*.8,b),l.lineTo(x+M*.8,b),l.stroke()}l.globalAlpha=1;for(let f=0;f<26;f++)l.fillStyle=Ft(n,35),l.globalAlpha=.4+h()*.45,l.beginPath(),l.arc(h()*a,h()*a,1+h()*3.2,0,Gt),l.fill();l.globalAlpha=1;for(let f=0;f<28;f++)c.fillStyle=h()>.5?"#d0d0d0":"#454545",c.beginPath(),c.arc(h()*a,h()*a,1+h()*4,0,Gt),c.fill()}else if(i==="crystal"){l.fillStyle=Ft(e,0),l.fillRect(0,0,a,a);for(let f=0;f<80;f++){const x=h()*a,b=h()*a,M=8+h()*30;l.fillStyle=h()>.5?Ft(t,12):Ft(e,18),l.globalAlpha=.3+h()*.4,l.beginPath();const E=4+Math.floor(h()*4);for(let R=0;R<E;R++){const y=R/E*Gt+h()*.2,T=M*(.45+h()*.65);l.lineTo(x+Math.cos(y)*T,b+Math.sin(y)*T)}l.closePath(),l.fill(),l.strokeStyle=Ft(n,18),l.globalAlpha=.5,l.lineWidth=.8,l.stroke()}l.globalAlpha=1;for(let f=0;f<28;f++){l.strokeStyle=Ft(n,40),l.globalAlpha=.55,l.lineWidth=.9+h();const x=h()*a,b=h()*a;l.beginPath(),l.moveTo(x,b),l.lineTo(x+(h()-.5)*70,b+(h()-.5)*70),l.stroke()}l.globalAlpha=1;for(let f=0;f<40;f++)c.fillStyle=h()>.5?"#e8e8e8":"#4a4a4a",c.beginPath(),c.arc(h()*a,h()*a,1+h()*2.5,0,Gt),c.fill()}else if(i==="stone"){l.fillStyle=Ft(t,0),l.fillRect(0,0,a,a);const f=28;for(let x=-1;x<a/f+2;x++){const b=x%2*28;for(let M=-1;M<a/56+2;M++){const E=M*56+b,R=x*f;l.fillStyle=h()>.5?Ft(t,8+h()*12):Ft(t,-14-h()*10),l.fillRect(E+1,R+1,54,f-2),l.strokeStyle=Ft(e,4),l.lineWidth=1.4,l.strokeRect(E+1,R+1,54,f-2)}}for(let x=0;x<46;x++){l.strokeStyle=Ft(e,10),l.globalAlpha=.7,l.lineWidth=.8+h()*1.6;const b=h()*a,M=h()*a;l.beginPath(),l.moveTo(b,M),l.lineTo(b+(h()-.5)*38,M+(h()-.5)*38),l.stroke()}l.globalAlpha=1;for(let x=0;x<54;x++)l.fillStyle=h()>.4?Ft(5204530,12):Ft(n,12),l.globalAlpha=.3+h()*.35,l.beginPath(),l.ellipse(h()*a,h()*a,2+h()*12,1+h()*6,h()*Gt,0,Gt),l.fill();l.globalAlpha=1;for(let x=0;x<40;x++)c.fillStyle=h()>.5?"#c8c8c8":"#383838",c.beginPath(),c.arc(h()*a,h()*a,1+h()*4,0,Gt),c.fill()}else{const f=i==="gold"?12:14;let x=0;for(let b=-8;b<a+12;b+=f*.68){for(let M=x%2?-f/2:0;M<a+f;M+=f){const E=f*(.48+h()*.12);l.beginPath(),l.ellipse(M+(h()-.5)*2,b+(h()-.5)*2,E,E*.66,0,0,Gt),l.fillStyle=h()>.5?Ft(t,5+h()*14):Ft(t,-12-h()*10),l.fill(),l.strokeStyle=Ft(d,6),l.lineWidth=.9,l.stroke(),h()>.82&&(l.fillStyle=Ft(u,10),l.globalAlpha=.55,l.beginPath(),l.ellipse(M-E*.15,b-E*.2,E*.4,E*.22,0,0,Gt),l.fill(),l.globalAlpha=1)}x++}if(i==="gold"){for(let b=0;b<50;b++)l.fillStyle=Ft(n,30+h()*40),l.globalAlpha=.5,l.beginPath(),l.arc(h()*a,h()*a,.8+h()*2,0,Gt),l.fill();l.globalAlpha=1}for(let b=0;b<22;b++){l.strokeStyle=Ft(e,0),l.globalAlpha=.5,l.lineWidth=.8;const M=h()*a,E=h()*a;l.beginPath(),l.moveTo(M,E),l.lineTo(M+10+h()*35,E+(h()-.5)*16),l.stroke()}l.globalAlpha=1;for(let b=0;b<40;b++)c.fillStyle=h()>.5?"#c8c8c8":"#505050",c.beginPath(),c.arc(h()*a,h()*a,1+h()*4,0,Gt),c.fill()}fl(l,a,i==="metal"?12:22,h),fl(c,a,45,h);const m=new Ln(o);m.colorSpace=Ne,m.wrapS=m.wrapT=Xn,m.repeat.set(i==="fur"?2:1.4,i==="fur"?2:1.4),m.anisotropy=4;const v=new Ln(r);v.wrapS=v.wrapT=Xn,v.repeat.copy(m.repeat);const g={map:m,bump:v};return pr.set(s,g),g}const mr=new Map;function bx(i,t,e,n){const s=`${i}-${t}-${e}-${n}`;if(mr.has(s))return mr.get(s);const a=512,o=ul(a),r=o.getContext("2d"),l=Te(s),c=r.createLinearGradient(0,0,a,a);if(c.addColorStop(0,Ft(e,0)),c.addColorStop(.5,Ft(t,0)),c.addColorStop(1,Ft(e,12)),r.fillStyle=c,r.fillRect(0,0,a,a),i==="moth"){r.fillStyle=Ft(n,20),r.globalAlpha=.18;for(let d=0;d<14;d++)r.beginPath(),r.ellipse(l()*a,l()*a,18+l()*55,10+l()*30,l()*Gt,0,Gt),r.fill();r.globalAlpha=1;for(const[d,u,p]of[[140,250,56],[370,250,56],[110,120,30],[400,120,30]])r.fillStyle=Ft(e,8),r.beginPath(),r.arc(d,u,p,0,Gt),r.fill(),r.strokeStyle=Ft(n,35),r.lineWidth=5,r.stroke(),r.fillStyle=Ft(n,20),r.globalAlpha=.8,r.beginPath(),r.arc(d,u,p*.55,0,Gt),r.fill(),r.globalAlpha=1,r.fillStyle=Ft(e,-10),r.beginPath(),r.arc(d,u,p*.24,0,Gt),r.fill();r.strokeStyle=Ft(e,-18),r.lineWidth=2.5,r.globalAlpha=.7;for(let d=0;d<26;d++){const u=l()*a,p=l()*a;r.beginPath(),r.moveTo(u,p),r.quadraticCurveTo(u+30,p+20,u+60,p+(l()-.5)*40),r.stroke()}r.globalAlpha=1}else{r.strokeStyle=Ft(e,-22),r.globalAlpha=.85;for(let d=0;d<7;d++){const u=a*(.04+d*.14),p=20+l()*30;r.lineWidth=3.5,r.beginPath(),r.moveTo(u,p),r.quadraticCurveTo(u+60,220,u+20,a-10),r.stroke(),r.lineWidth=1.2;for(let m=0;m<4;m++){const v=.2+m*.18;r.beginPath(),r.moveTo(u+v*55,p+v*300),r.lineTo(u+v*55+50+l()*40,p+v*300+30+l()*40),r.stroke()}}r.globalAlpha=1;for(let d=0;d<26;d++){r.strokeStyle=Ft(n,-30),r.globalAlpha=.18,r.lineWidth=1;const u=l()*a,p=l()*a;r.beginPath(),r.moveTo(u,p),r.lineTo(u+30+l()*60,p+(l()-.5)*20),r.stroke()}r.globalAlpha=1}fl(r,a,18,l);const h=new Ln(o);return h.colorSpace=Ne,h.anisotropy=4,mr.set(s,h),h}function qi(i,t,e,n,s={}){const{map:a,bump:o}=yx(i,t,e,n);return new ae({map:a,bumpMap:o,bumpScale:s.bumpScale??.07,color:s.color??16777215,roughness:s.roughness??{metal:.32,ice:.4,chitin:.3,sludge:.46,plant:.78,crystal:.22,stone:.92}[i]??.72,metalness:s.metalness??{metal:.88,ice:.12,chitin:.14,sludge:.22,plant:.02,crystal:.28,stone:.03}[i]??.04,emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??0,side:s.side??mi,transparent:!!s.transparent,opacity:s.opacity??1,flatShading:!!s.flatShading})}function Ae(i){const{primary:t,secondary:e,accent:n,eye:s,glow:a}=i.colors,o=i.style,r=i.build||{},l=qi(o,t,e,n),c=qi(o,_h(t,e,.55),e,n,{roughness:o==="metal"?.3:.78}),h=qi(o,_h(t,n,.42),e,n,{roughness:.7}),d=r.glow??.2,u=["metal","ice","chitin","crystal","stone","plant","sludge"].includes(o)?o:"scales",p=qi(u,n,e,t,{roughness:o==="stone"?.82:.42,metalness:o==="metal"?.82:o==="crystal"?.24:.1,emissive:a,emissiveIntensity:d*.55}),m=new ae({color:a,emissive:a,emissiveIntensity:.6+d*2.2,roughness:.32,metalness:.2,toneMapped:!1}),v=new ae({color:s,emissive:s,emissiveIntensity:3.2,roughness:.15,toneMapped:!1}),g=qi("scales",13352872,6182731,15261128,{roughness:.45,bumpScale:.03}),f=new ae({color:15261897,roughness:.4,metalness:.05}),x=new ae({color:2755853,roughness:.7,emissive:2752512,emissiveIntensity:.2}),b=new ae({color:1512722,roughness:.9}),M=qi("metal",n,e,14213354,{roughness:.3,metalness:.92}),E=qi("metal",e,t,n,{roughness:.38,metalness:.88}),R=new ae({map:bx(i.family==="mothra"||i.family==="battra"?"moth":i.family==="ghidorah"?"gold":"bat",t,e,n),color:16777215,side:sn,transparent:!0,opacity:.96,roughness:.62,metalness:.02,emissive:a,emissiveIntensity:d*.18}),y=new $e({color:a,transparent:!0,opacity:.55,side:sn,blending:hn,depthWrite:!1}),T=new $e({color:a,transparent:!0,opacity:.8,blending:hn,depthWrite:!1});return{skin:l,dark:c,belly:h,plate:p,plateHot:m,eye:v,claw:g,teeth:f,mouth:x,scar:b,metal:M,metalDark:E,membrane:R,membraneGlow:y,beam:T,glow:a,glowStrength:d}}const gr=new Map;function Co(i,t){return gr.has(i)||gr.set(i,t()),gr.get(i)}const Tt=(i,t=14,e=10)=>Co(`s${i}-${t}-${e}`,()=>new Nn(i,t,e)),ot=(i,t,e)=>Co(`b${i}-${t}-${e}`,()=>new re(i,t,e)),Bt=(i,t,e,n=10)=>Co(`c${i}-${t}-${e}-${n}`,()=>new Ve(i,t,e,n,1)),z=(i,t,e=8)=>Co(`k${i}-${t}-${e}`,()=>new Qn(i,t,e));function S(i,t,e,n=0,s=0,a=0,o=0,r=0,l=0,c=1,h=1,d=1){const u=new ut(t,e);return u.position.set(n,s,a),u.rotation.set(o,r,l),u.scale.set(c,h,d),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}function tt(i,t=0,e=0,n=0,s=0,a=0,o=0){const r=new $t;return r.position.set(t,e,n),r.rotation.set(s,a,o),i.add(r),r}function at(i,t,e,n,s,a,o,r,l=14,c=10){return S(i,Tt(1,l,c),t,e,n,s,0,0,0,a,o,r)}function vo(i,t,e,n,s,a,o=8){const r=new L().subVectors(n,e),l=r.length(),c=S(i,Bt(a,s,l,o),t,(e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2);return c.quaternion.setFromUnitVectors(new L(0,1,0),r.normalize()),c}function It(i,t){const{x:e,y:n,z:s,upper:a,lower:o,r1:r=.32,r2:l=.24,r3:c=.18,mat:h,endMat:d,rot:u=[0,0,0]}=t,p=tt(i,e,n,s,u[0],u[1],u[2]);S(p,Bt(l,r,a,10),h,0,-a/2,0),S(p,Tt(r*.95,10,8),h,0,0,0);const m=tt(p,0,-a,0);S(m,Bt(c,l,o,9),h,0,-o/2,0),S(m,Tt(l,10,8),h,0,0,0);const v=tt(m,0,-o,0);return d&&S(v,Tt(c*1.05,10,8),d,0,0,0),{root:p,upper:m,end:v,upperLen:a,lowerLen:o}}function Ee(i,t,e=3,n=.16,s=.38,a=-.12,o=-.16){for(let r=0;r<e;r++){const l=(r/(e-1||1)-.5)*n*2;S(i,z(.07,s,5),t,l,a,o,-Math.PI/2.5,0,0)}}function Mo(i,t,e,n,s,a,o=.09,r=!1){for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*a;S(i,z(o,o*2.4,4),t,c,n,s,r?Math.PI:0,0,0)}}function Re(i,t){const{mat:e,dark:n,eyeMat:s,teeth:a,mouth:o,claw:r,x:l=0,y:c=0,z:h=0,scale:d=1,snout:u=1,jaw:p=.34,horns:m=0,crest:v=!1,beak:g=!1,mech:f=!1,glowMat:x}=t,b=tt(i,l,c,h),M=at(b,e,0,0,0,.72*d,.6*d,.9*d,16,12);if(v&&(S(b,z(.32*d,.85*d,5),n,0,.5*d,.35*d,-.25,0,0,1,1,.35),S(b,z(.18*d,.55*d,5),e,0,.55*d,.05,-.1,0,0,1,1,.4)),m)for(const y of[-1,1])S(b,z(.11*d,.75*d,5),r,y*.42*d,.35*d,.28*d,.7,0,y*.35);if(g){const y=tt(b,0,-.02*d,-.75*d);S(y,z(.28*d,1.25*d,6),r,0,0,-.35*d,-Math.PI/2,0,0),S(y,z(.18*d,.75*d,5),n,0,-.12*d,-.28*d,-Math.PI/2,0,0)}else{at(b,e,0,-.08*d,-.55*d,.55*d*u,.36*d,.72*d*u,14,10),S(b,ot(.42*d,.12*d,.55*d),n,0,.2*d,-.52*d);for(const y of[-1,1])S(b,Tt(.055*d,6,5),o,y*.18*d,.02*d,-1.14*d*u)}const E=f?.3:.34;for(const y of[-1,1])S(b,Tt(.115*d,8,6),s,y*E*d,.2*d,-.6*d),S(b,Tt(.06*d,6,5),o,y*E*d,.2*d,-.7*d),f&&S(b,ot(.4*d,.08*d,.3*d),x||s,y*.16*d,.2*d,-.62*d);const R=tt(b,0,-.34*d,-.25*d);return at(R,n,0,-.02*d,-.42*d,.48*d,.16*d,.72*d,12,8),S(R,ot(.42*d,.09*d,.6*d),o,0,.06*d,-.55*d),g||(Mo(R,a,5,.08*d,-.86*d,.5*d,.055*d,!0),Mo(b,a,5,-.18*d,-.88*d,.5*d,.055*d,!1)),{head:b,jaw:R,skull:M}}function Be(i,t){const{count:e=8,length:n=.9,r:s=.55,taper:a=.87,mat:o,plateMat:r,plateScale:l=1,x:c=0,y:h=0,z:d=0,droop:u=-.08,spikes:p=!0,side:m=0}=t,v=[];let g=tt(i,c,h,d);for(let f=0;f<e;f++){const x=s*Math.pow(a,f),b=tt(g);b.rotation.x=u,m&&(b.rotation.y=m);const M=S(b,Bt(x*a,x,n,9),o,0,0,n/2,Math.PI/2,0,0);M.scale.z=.92,p&&r&&S(b,z(x*.42*l,x*1.1*l,4),r,0,x*.8,n*.5,.12,0,0,1,1,.42),v.push(b),g=tt(b,0,0,n)}return S(g,z(s*.12,n*.9,6),o,0,0,n*.4,Math.PI/2,0,0),{segs:v,tip:g}}function Ue(i,t){const{side:e=1,span:n=6,mat:s,boneMat:a,glowMat:o,x:r=0,y:l=0,z:c=0,baseRot:h=[0,0,0],scallop:d=!0,fingers:u=4}=t,p=tt(i,r,l,c,h[0],h[1],h[2]);p.scale.x=e;const m=new So;m.moveTo(0,.4),m.lineTo(n*.32,1.5),m.lineTo(n*.7,1.25),m.lineTo(n,.25),d?(m.lineTo(n*.9,-.8),m.lineTo(n*.72,-.25),m.lineTo(n*.6,-1.9),m.lineTo(n*.42,-.55),m.lineTo(n*.28,-2.1),m.lineTo(n*.14,-.65),m.lineTo(0,-1.3)):(m.lineTo(n*.85,-1.2),m.lineTo(n*.55,-.5),m.lineTo(n*.35,-1.7),m.lineTo(0,-1.3)),m.closePath();const v=new Ul(m,12),g=new ut(v,s);if(g.castShadow=!0,g.receiveShadow=!0,p.add(g),o){const x=new ut(new Yd(v),o);x.position.z=.02,p.add(x)}const f=[[n*.7,1.25],[n,.25],[n*.6,-1.9],[n*.28,-2.1]];for(let x=0;x<Math.min(u,f.length);x++){const[b,M]=f[x];vo(p,a,$i(0,.1,0),$i(b,M,0),.09,.035,6)}return vo(p,a,$i(0,.1,0),$i(n*.32,1.5,0),.14,.08,6),p}function L0(i){const t=i.build||{},e=t.bulk||1,n=Ae(i),s=new $t,a={family:"godzilla",def:i,mats:n,root:s,baseHeight:9.8},r=tt(s,0,4.05,0);a.pelvis=r,at(r,n.skin,0,0,0,1.22*e,.9,1.05,18,12),at(r,n.belly,0,-.1,-.55,.75*e,.55,.55,12,8);const l=tt(r,0,.62,0);a.torso=l,at(l,n.skin,0,1,0,1.35*e,1.55,1.02,18,14),at(l,n.belly,0,.9,-.62,.86*e,1.05,.5,14,10),at(l,n.skin,0,1.9,-.18,1.52*e,.9,1.05,16,10),at(l,n.dark,-1.25*e,2,0,.52,.5,.5,10,8),at(l,n.dark,1.25*e,2,0,.52,.5,.5,10,8),t.scars&&(S(l,ot(.03,.5,.9),n.scar,-.45,1.15,-1,.2,0,-.25),S(l,ot(.03,.35,.55),n.scar,.35,1.7,-1.02,.1,0,.2));const c=tt(l,0,2.45,-.35);a.neck=c,S(c,Bt(.55,.75,1.25,10),n.skin,0,.45,-.12,-.38,0,0);const h=Re(c,{mat:n.skin,dark:n.dark,eyeMat:n.eye,teeth:n.teeth,mouth:n.mouth,claw:n.claw,x:0,y:1.18,z:-.5,scale:t.head==="minus"?1.22:1.12,snout:t.head==="evolved"?1.05:t.head==="hell"?1.08:t.head==="minus"?1.24:1.18,crest:t.head==="evolved"||t.head==="hell",horns:t.head==="hell"?1:0,glowMat:n.plateHot});a.head=h.head,a.jaw=h.jaw,S(h.head,ot(.4,.14,.55),n.plate,-.38,.36,-.55,.1,0,-.18),S(h.head,ot(.4,.14,.55),n.plate,.38,.36,-.55,.1,0,.18),S(h.head,z(.13,.5,5),n.plate,0,.42,.35,-.3,0,0);const d=It(l,{x:-1.3*e,y:1.9,z:-.05,upper:1.45,lower:1.3,r1:.42,r2:.32,r3:.23,mat:n.skin,endMat:n.dark,rot:[.2,0,-.18]}),u=It(l,{x:1.3*e,y:1.9,z:-.05,upper:1.45,lower:1.3,r1:.42,r2:.32,r3:.23,mat:n.skin,endMat:n.dark,rot:[.2,0,.18]});Ee(d.end,n.claw,3,.13,.42,-.14,-.2),Ee(u.end,n.claw,3,.13,.42,-.14,-.2),a.armL=d,a.armR=u;const p=It(r,{x:-.68*e,y:-.15,z:0,upper:2.05,lower:1.75,r1:.62,r2:.46,r3:.36,mat:n.skin,endMat:n.dark,rot:[.02,0,-.03]}),m=It(r,{x:.68*e,y:-.15,z:0,upper:2.05,lower:1.75,r1:.62,r2:.46,r3:.36,mat:n.skin,endMat:n.dark,rot:[.02,0,.03]});for(const M of[p,m])S(M.end,ot(.7,.3,1.15),n.dark,0,-.16,-.28),Ee(M.end,n.claw,3,.2,.42,-.22,-.72);a.legL=p,a.legR=m;const v=Be(r,{count:9,length:.82,r:.66*e,taper:.9,mat:n.skin,plateMat:n.plate,plateScale:t.plateScale||1,x:0,y:-.12,z:.95,droop:-.11});a.tail=v.segs,a.tailTip=v.tip;const g=t.plateScale||1,f=[[0,2.6,.9,.55],[0,2.1,.98,.85],[0,1.55,1.02,1],[0,.95,1.02,.9],[0,.35,.98,.72],[0,-.3,.92,.55]];for(const[M,E,R,y]of f){const T=S(l,z(.32*y*g,1.5*y*g,4),n.plate,M,E,R,-.28,0,0,1,1,.34);t.evolved?S(T,ot(.07,1.1*y,.5),n.plateHot,0,.2,.12,0,0,0):t.hell&&S(T,z(.1*y*g,.95*y*g,4),n.plateHot,0,.16,.1,-.28,0,0,1,1,.34)}if(S(c,z(.22*g,.9*g,4),n.plate,0,.7,.4,-.4,0,0,1,1,.3),S(c,z(.17*g,.65*g,4),n.plate,0,.25,.5,-.4,0,0,1,1,.3),t.hell){const M=Te(i.id);for(let E=0;E<12;E++)S(l,ot(.045,.26+M()*.62,.045),n.plateHot,(M()-.5)*1.1,.2+M()*1.35,-1.15,0,0,(M()-.5)*1.6);for(let E=0;E<7;E++){const R=E%2?1:-1;S(l,ot(.045,.3+M()*.55,.045),n.plateHot,R*(.78+M()*.4),1.7+M()*.7,-.92,0,0,(M()-.5)*1.5)}for(let E=0;E<8;E++)S(r,ot(.045,.22+M()*.42,.045),n.plateHot,(M()-.5)*1.4,(M()-.5)*.5,-1,0,0,(M()-.5)*1.7);for(const E of[d,u])S(E.root,ot(.04,.8,.045),n.plateHot,0,-.72,-.4,0,0,.14),S(E.end,ot(.035,.34,.04),n.plateHot,0,-.02,-.2,0,0,.25);for(const E of[p,m])S(E.root,ot(.05,1.15,.05),n.plateHot,0,-1.05,-.56,0,0,.1),S(E.end,ot(.04,.42,.045),n.plateHot,0,-.06,-.5,0,0,-.2);for(let E=0;E<6;E++)S(l,Tt(.11,6,5),n.plateHot,0,.35+E*.45,1,0,0,0,1,1.7,.55);for(const E of[-1,1])S(h.head,z(.1,.8,4),n.plate,E*.36,.46,.16,-.6,0,E*.6),S(h.head,z(.055,.46,4),n.plateHot,E*.34,.52,.14,-.6,0,E*.6)}if(t.minus){const M=Te(i.id);for(let E=0;E<12;E++){const R=M()*Gt,y=.35+M()*.75;at(l,n.mouth,Math.cos(R)*y*e,.45+M()*1.65,-1-M()*.06,.08+M()*.15,.05+M()*.09,.035,6,5)}for(let E=0;E<6;E++)S(l,ot(.04,.3+M()*.5,.05),n.scar,(M()-.5)*1.6*e,.7+M()*1.4,-1.06,0,0,(M()-.5)*.9);for(const E of[-1,1])S(l,z(.13,.72,4),n.plate,E*1.2*e,2.28,.3,-.25,0,E*.45),S(c,z(.11,.52,4),n.plate,E*.34,.88,.32,-.4,0,E*.4);for(const[E,R,y,T]of f)T<.8||S(l,ot(.05,.95*T*g,.05),n.plateHot,E,R+.08,y+.08,-.28,0,0);Mo(h.jaw,n.teeth,3,.1,-1,.45,.05,!0),Mo(h.head,n.teeth,3,-.22,-1.02,.45,.05,!1)}const x=t.hell?-1.2:-.94,b=t.hell?1.35:1;return a.chestGlow=S(l,Tt(.42,10,8),n.plateHot,0,1.15,x,0,0,0,b,1.4*b,.3*b),a.mouthGlow=S(h.jaw,Tt(.16,8,6),n.plateHot,0,.06,-.72,0,0,0,1,.6,1.2),a.mouthGlow.visible=!1,a.glowParts=[a.chestGlow,a.mouthGlow],a.plateMats=[n.plate,n.plateHot],{group:s,rig:a,baseHeight:9.8}}function cn(i,t,e,n,s,a=1){for(let o=0;o<e;o++){const r=s()*Gt,l=Math.sqrt(s()),c=Math.cos(r)*l*n[0],h=n[1]+(s()-.5)*n[3],d=Math.sin(r)*l*n[2],u=(.12+s()*.26)*a;S(i,z(.055*a,u,4),s()>.5?t.dark:t.skin,c,h,d,s()*.5-.25,s()*Gt,s()*.5-.25)}}function _x(i){const t=i.build||{},e=Ae(i),n=new $t,s={family:"kong",def:i,mats:e,root:n,baseHeight:9.1},a=Te(i.id),r=tt(n,0,3.55,0);s.pelvis=r,at(r,e.skin,0,0,0,1,.75,.9,16,12);const l=tt(r,0,.55,0);if(s.torso=l,at(l,e.skin,0,1,0,1.42,1.5,1.05,18,14),at(l,e.belly,0,.9,-.6,.85,1,.45,12,8),at(l,e.dark,-1.3,1.8,0,.55,.6,.6,10,8),at(l,e.dark,1.3,1.8,0,.55,.6,.6,10,8),cn(l,e,90,[1.25,1.1,.8,1.7],a,1.25),cn(r,e,35,[.9,0,.7,.8],a,1.1),t.scars)for(let f=0;f<3;f++)S(l,ot(.025,.35+a()*.4,.55),e.scar,-.5+f*.4,1+a()*.6,-1.02,.2,0,-.3+a()*.6);const c=tt(l,0,2.15,-.3);s.neck=c,S(c,Bt(.55,.72,.85,10),e.skin,0,.2,0,-.2,0,0);const h=Re(c,{mat:e.skin,dark:e.dark,eyeMat:e.eye,teeth:e.teeth,mouth:e.mouth,claw:e.claw,x:0,y:.85,z:-.32,scale:1.35,snout:.95,crest:!1,horns:0});s.head=h.head,s.jaw=h.jaw,S(h.head,ot(.95,.2,.55),e.dark,0,.35,-.5,.1,0,0);for(const f of[-1,1])at(h.head,e.dark,f*.75,.15,.05,.18,.3,.14,8,6),S(h.head,Tt(.11,8,6),e.eye,f*.36,.18,-.62);S(h.head,ot(.5,.25,.35),e.mouth,0,-.1,-.95),cn(h.head,e,26,[.6,-.25,.4,.5],a,.9);const d=tt(h.head,0,-.3,-.3);S(d,z(.3,.8+(t.beard||0)*.9,6),e.dark,0,-.3,-.3,Math.PI,0,0,1,1,.7),cn(d,e,20,[.35,0,.3,.6],a,.9);const u=It(l,{x:-1.32,y:1.75,z:0,upper:2.3,lower:2.05,r1:.58,r2:.42,r3:.3,mat:e.skin,endMat:e.dark,rot:[.1,0,-.12]}),p=It(l,{x:1.32,y:1.75,z:0,upper:2.3,lower:2.05,r1:.58,r2:.42,r3:.3,mat:e.skin,endMat:e.dark,rot:[.1,0,.12]});for(const f of[u,p]){at(f.root,e.skin,0,-.75,0,.6,.9,.55,10,8),cn(f.root,e,22,[.5,-.8,.4,1.2],a,1),cn(f.upper,e,14,[.38,-.7,.3,1],a,.9),S(f.end,Tt(.34,10,8),e.dark,0,-.05,0);for(let x=0;x<4;x++)S(f.end,Bt(.09,.11,.5,6),e.skin,(x-1.5)*.16,-.3,-.12,.2,0,0)}Ee(u.end,e.claw,4,.14,.35,-.55,-.2),Ee(p.end,e.claw,4,.14,.35,-.55,-.2),s.armL=u,s.armR=p;const m=It(r,{x:-.6,y:-.1,z:0,upper:1.8,lower:1.6,r1:.62,r2:.48,r3:.38,mat:e.skin,endMat:e.dark,rot:[0,0,-.06]}),v=It(r,{x:.6,y:-.1,z:0,upper:1.8,lower:1.6,r1:.62,r2:.48,r3:.38,mat:e.skin,endMat:e.dark,rot:[0,0,.06]});for(const f of[m,v])S(f.end,ot(.75,.3,1.1),e.dark,0,-.15,-.3),Ee(f.end,e.claw,4,.2,.3,-.18,-.7);s.legL=m,s.legR=v;const g=Be(r,{count:4,length:.5,r:.3,taper:.8,mat:e.skin,x:0,y:.1,z:.8,droop:-.25,spikes:!1});if(s.tail=g.segs,t.axe){const f=tt(p.end,0,-.25,-.05);S(f,Bt(.1,.13,3,8),e.metalDark,0,-.6,0);const x=new So;x.moveTo(0,0),x.lineTo(.95,.35),x.lineTo(1.15,.85),x.lineTo(.95,1.35),x.lineTo(0,1.05),x.closePath();const b=new Nl(x,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.03,bevelSegments:1}),M=new ut(b,e.metal);M.position.set(.12,.35,-.08),M.rotation.y=Math.PI/2,M.castShadow=!0,f.add(M),S(f,ot(.18,1.1,.3),e.plateHot,.55,1,0),t.armor&&(S(p.upper,Bt(.5,.55,.65,8),e.metal,0,-.45,0),S(u.upper,Bt(.5,.55,.65,8),e.metal,0,-.45,0),S(l,ot(1.4,.25,.4),e.metalDark,0,1.7,-1)),s.axe=f}return s.headTop=9,{group:n,rig:s,baseHeight:9.1}}function Sx(i){const t=Ae(i),e=new $t,n={family:"mecha",def:i,mats:t,root:e,baseHeight:9.6},a=tt(e,0,4,0);n.pelvis=a,S(a,ot(1.7,.8,1.2),t.metalDark,0,0,0),S(a,ot(1.9,.16,1.35),t.plateHot,0,.25,-.1);const o=tt(a,0,.55,0);n.torso=o,S(o,ot(2.4,2.5,1.4),t.metal,0,1.1,0),S(o,ot(2.1,.18,1.5),t.metalDark,0,2.2,0),S(o,ot(.18,1.4,.1),t.plateHot,0,1.2,-.73),S(o,Tt(.34,10,8),t.plateHot,0,1.55,-.78),S(o,ot(1.3,.55,.6),t.metalDark,0,.55,-.8),S(o,ot(.9,.12,.2),t.plateHot,0,.55,-1.12);for(const m of[-1,1])S(o,ot(.7,.8,.9),t.metalDark,m*1.5,2,0),S(o,Bt(.16,.2,.7,8),t.metal,m*1.55,2.45,.1,0,0,m*.2),S(o,z(.12,.4,6),t.plateHot,m*1.55,2.9,.1);const r=tt(o,0,2.4,-.15);n.neck=r,S(r,Bt(.32,.4,.6,8),t.metalDark,0,.25,0);const l=Re(r,{mat:t.metal,dark:t.metalDark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.metal,x:0,y:.85,z:-.25,scale:1,snout:1.1,mech:!0,glowMat:t.plateHot});n.head=l.head,n.jaw=l.jaw,S(l.head,ot(.95,.12,.55),t.plateHot,0,.22,-.6),S(l.head,ot(.2,.5,.2),t.metal,0,.5,.3),S(l.head,z(.1,.45,5),t.plateHot,0,.8,.3);const c=It(o,{x:-1.35,y:1.8,z:0,upper:1.6,lower:1.45,r1:.4,r2:.32,r3:.26,mat:t.metal,endMat:t.metalDark,rot:[.1,0,-.14]}),h=It(o,{x:1.35,y:1.8,z:0,upper:1.6,lower:1.45,r1:.4,r2:.32,r3:.26,mat:t.metal,endMat:t.metalDark,rot:[.1,0,.14]});for(const[m,v]of[[c,-1],[h,1]])S(m.upper,ot(.5,.5,.6),t.metalDark,0,-.55,0),S(m.upper,ot(.15,.5,.1),t.plateHot,v*.28,-.55,-.2),S(m.end,ot(.5,.4,.55),t.metalDark,0,-.1,-.05),Ee(m.end,t.metal,3,.14,.35,-.3,-.3);n.armL=c,n.armR=h;const d=It(a,{x:-.75,y:-.2,z:0,upper:2,lower:1.8,r1:.45,r2:.36,r3:.3,mat:t.metal,endMat:t.metalDark,rot:[.03,0,-.03]}),u=It(a,{x:.75,y:-.2,z:0,upper:2,lower:1.8,r1:.45,r2:.36,r3:.3,mat:t.metal,endMat:t.metalDark,rot:[.03,0,.03]});for(const[m,v]of[[d,-1],[u,1]])S(m.upper,ot(.65,.7,.65),t.metalDark,0,-.65,0),S(m.upper,ot(.16,.55,.1),t.plateHot,v*.34,-.65,-.15),S(m.end,ot(.8,.35,1.25),t.metalDark,0,-.2,-.3),S(m.end,ot(.5,.1,.3),t.plateHot,0,-.4,-.75);n.legL=d,n.legR=u;const p=Be(a,{count:8,length:.78,r:.42,taper:.88,mat:t.metal,plateMat:t.plateHot,plateScale:.6,x:0,y:0,z:.9,droop:-.08});n.tail=p.segs;for(let m=0;m<5;m++)S(o,ot(.12,.9-m*.1,.6),t.metalDark,0,2.2-m*.42,.75+m*.03,-.3,0,0);return n.chestGlow=o.children.find(m=>m.material===t.plateHot),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:9.6}}function wx(i){const t=Ae(i),e=new $t,n={family:"ghidorah",def:i,mats:t,root:e,baseHeight:12.4},a=tt(e,0,3.7,0);n.pelvis=a,at(a,t.skin,0,0,0,1.15,.8,1,16,12);const o=tt(a,0,.55,0);n.torso=o,at(o,t.skin,0,1,0,1.35,1.4,1,18,14),at(o,t.belly,0,.9,-.55,.8,.95,.45,12,8),cn(o,t,20,[1.1,.9,.7,1.2],Te(i.id),.8);const r=Ue(o,{side:-1,span:7.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.9,y:1.9,z:.25,baseRot:[-1.15,.25,-.15]}),l=Ue(o,{side:1,span:7.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.9,y:1.9,z:.25,baseRot:[-1.15,-.25,.15]});n.wingL=r,n.wingR=l;const c=It(a,{x:-.65,y:-.15,z:0,upper:1.9,lower:1.6,r1:.5,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,-.06]}),h=It(a,{x:.65,y:-.15,z:0,upper:1.9,lower:1.6,r1:.5,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,.06]});for(const m of[c,h])S(m.end,ot(.7,.3,1),t.dark,0,-.15,-.3),Ee(m.end,t.claw,3,.18,.35,-.18,-.68);n.legL=c,n.legR=h;const d=[{x:-.62,y:1.8,z:-.35,out:-.75,len:.92,curve:.22,scale:.94},{x:0,y:2.1,z:-.55,out:0,len:1,curve:.05,scale:1.05},{x:.62,y:1.8,z:-.35,out:.75,len:.92,curve:-.22,scale:.94}];n.necks=[];for(const m of d){let v=tt(o,m.x,m.y,m.z);const g=[];for(let x=0;x<4;x++){const b=tt(v);b.rotation.x=-.28+x*.06,b.rotation.z=m.out*.22*(x===0?1:.5),S(b,Bt(.26-x*.025,.34-x*.02,m.len,8),t.skin,0,m.len/2,0);for(const M of[-1,1])S(b,z(.08,.3,4),t.plate,M*.24,m.len*.5,.06,.2,0,M*1);g.push(b),v=tt(b,0,m.len,0)}const f=Re(v,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.25,z:-.35,scale:.95*m.scale,snout:1.05,horns:2,crest:!0});n.necks.push({chain:g,head:f.head,jaw:f.jaw,scale:m.scale})}n.head=n.necks[1].head,n.jaw=n.necks[1].jaw;const u=Be(a,{count:7,length:.7,r:.45,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.7,x:-.35,y:0,z:.85,droop:-.2,side:-.08}),p=Be(a,{count:7,length:.7,r:.45,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.7,x:.35,y:0,z:.85,droop:-.2,side:.08});return n.tail=[...u.segs,...p.segs],n.tailA=u.segs,n.tailB=p.segs,n.chestGlow=S(o,Tt(.3,8,6),t.plateHot,0,1.3,-.85),n.glowParts=[n.chestGlow],n.heads=n.necks.map(m=>m.head),{group:e,rig:n,baseHeight:12.4}}function Ex(i){const t=Ae(i),e=new $t,n={family:"rodan",def:i,mats:t,root:e,baseHeight:8.2},a=tt(e,0,3,0);n.pelvis=a,at(a,t.skin,0,0,0,.8,.7,1,14,10);const o=tt(a,0,.45,0);n.torso=o,at(o,t.skin,0,.65,-.2,.85,1,1.15,16,12),at(o,t.belly,0,.6,-.7,.55,.6,.4,10,8);const r=Ue(o,{side:-1,span:7.8,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.65,y:1.25,z:0,baseRot:[-1,.25,-.2]}),l=Ue(o,{side:1,span:7.8,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.65,y:1.25,z:0,baseRot:[-1,-.25,.2]});n.wingL=r,n.wingR=l;const c=tt(o,0,1.55,-.55);n.neck=c,S(c,Bt(.3,.42,.9,8),t.skin,0,.25,-.2,-.6,0,0);const h=Re(c,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.7,z:-.65,scale:.95,snout:.8,crest:!0,beak:!0});n.head=h.head,n.jaw=h.jaw,S(h.head,z(.16,.9,5),t.plate,0,.55,.2,-.4,0,0,1,1,.35);const d=It(a,{x:-.45,y:-.1,z:0,upper:1.55,lower:1.25,r1:.3,r2:.22,r3:.15,mat:t.skin,endMat:t.dark,rot:[.1,0,-.1]}),u=It(a,{x:.45,y:-.1,z:0,upper:1.55,lower:1.25,r1:.3,r2:.22,r3:.15,mat:t.skin,endMat:t.dark,rot:[.1,0,.1]});for(const m of[d,u])S(m.end,ot(.45,.18,.85),t.dark,0,-.1,-.3),Ee(m.end,t.claw,3,.12,.32,-.12,-.62);n.legL=d,n.legR=u;const p=Be(a,{count:5,length:.55,r:.22,taper:.82,mat:t.skin,x:0,y:0,z:.75,droop:-.15,spikes:!1});return n.tail=p.segs,n.chestGlow=S(o,Tt(.3,8,6),t.plateHot,0,.55,-.9,0,0,0,1,1.4,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:8.2}}function Tx(i){const t=Ae(i),e=new $t,n={family:"mothra",def:i,mats:t,root:e,baseHeight:7.6},a=tt(e,0,3.1,0);n.pelvis=a,at(a,t.skin,0,0,0,.6,.8,.8,12,10);const o=tt(a,0,.5,0);n.torso=o,at(o,t.skin,0,.55,0,.7,.85,.75,14,10),at(o,t.belly,0,.45,-.35,.5,.6,.4,10,8),cn(o,t,45,[.6,.5,.55,.9],Te(i.id),.8);const r=Ue(o,{side:-1,span:7.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.5,y:1,z:.1,baseRot:[-.65,.35,-.15],scallop:!1,fingers:3}),l=Ue(o,{side:1,span:7.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.5,y:1,z:.1,baseRot:[-.65,-.35,.15],scallop:!1,fingers:3});n.wingL=r,n.wingR=l;const c=tt(o,0,1.35,-.2);n.neck=c,S(c,Bt(.3,.35,.45,8),t.skin,0,.2,0);const h=Re(c,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.55,z:-.2,scale:.75,snout:.7,crest:!0});n.head=h.head,n.jaw=h.jaw;for(const u of[-1,1]){const p=tt(h.head,u*.3,.45,.1);S(p,Bt(.035,.05,1.1,5),t.dark,0,.55,0,.25,0,u*.45),S(p,Tt(.07,6,5),t.plateHot,0,1.1,.05)}for(let u=0;u<3;u++)for(const p of[-1,1]){const m=It(a,{x:p*.35,y:-.1-u*.1,z:-.25+u*.3,upper:.9,lower:.8,r1:.1,r2:.08,r3:.05,mat:t.dark,endMat:t.dark,rot:[.2,p*.3,p*(.7+u*.1)]});n[`leg${p<0?"L":"R"}${u}`]=m}n.legL=n.legL0,n.legR=n.legR0;const d=Be(a,{count:4,length:.45,r:.2,taper:.8,mat:t.skin,x:0,y:0,z:.6,droop:-.2,spikes:!1});return n.tail=d.segs,n.chestGlow=S(o,Tt(.22,8,6),t.plateHot,0,.5,-.45),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.6}}function Ax(i){const t=Ae(i),e=new $t,n={family:"shimo",def:i,mats:t,root:e,baseHeight:7.4},a=tt(e,0,3.35,.8);n.pelvis=a,at(a,t.skin,0,0,0,1.6,1.35,2,16,12),at(a,t.belly,0,-.5,-.3,1.2,.6,1.4,12,8);const o=tt(a,0,.15,-1.5);n.torso=o,at(o,t.skin,0,.1,-1,1.55,1.45,2.1,18,12),at(o,t.belly,0,-.45,-1,1.15,.7,1.5,12,8);const r=tt(o,0,.9,-2.5);n.neck=r,S(r,Bt(.7,.95,1.5,10),t.skin,0,.55,-.35,-.75,0,0);const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:1.25,z:-1.05,scale:1.05,snout:1.25,crest:!0,horns:2});n.head=l.head,n.jaw=l.jaw,S(l.head,z(.2,1.2,5),t.plate,0,.5,.4,-.5,0,0,1,1,.35),S(l.head,z(.14,.8,5),t.plate,-.4,.45,.2,-.3,0,-.5),S(l.head,z(.14,.8,5),t.plate,.4,.45,.2,-.3,0,.5);const c=[[-1.15,-2.1,"FL"],[1.15,-2.1,"FR"],[-1.15,1.7,"BL"],[1.15,1.7,"BR"]];for(const[u,p,m]of c){const v=m[0]==="F",g=It(a,{x:u,y:-.4,z:p,upper:v?1.55:1.65,lower:v?1.35:1.4,r1:.42,r2:.32,r3:.24,mat:t.skin,endMat:t.dark,rot:[0,0,0]});S(g.end,ot(.7,.3,1),t.dark,0,-.12,-.25),Ee(g.end,t.claw,3,.18,.35,-.2,-.7),n[`leg${m}`]=g}n.legL=n.legFL,n.legR=n.legFR;const h=Be(a,{count:9,length:.72,r:.55,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:1,x:0,y:0,z:1.9,droop:-.05});n.tail=h.segs;const d=Te(i.id);for(let u=0;u<16;u++){const p=-3.2+d()*4.2,m=(d()-.5)*2.2,v=.5+d()*1.6;S(o,z(.16+d()*.2,v,5),t.plate,m,1.25,p,(d()-.5)*.4,d()*Gt,(d()-.5)*.4)}for(const u of[-1,1])S(a,z(.3,1.4,5),t.plate,u*1.2,1,.3,-.2,0,u*.35);return n.chestGlow=S(o,Tt(.4,8,6),t.plateHot,0,.4,-2.7,0,0,0,1,1.3,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.4}}function Rx(i){const t=Ae(i),e=new $t,n={family:"scylla",def:i,mats:t,root:e,baseHeight:7.8},a=tt(e,0,4.2,0);n.pelvis=a,at(a,t.skin,0,0,0,1.4,1,1.6,16,12),at(a,t.belly,0,-.35,-.5,1,.55,1,12,8);const o=tt(a,0,.4,-.6);n.torso=o,at(o,t.skin,0,.2,-.6,1.15,1,1.4,14,10),cn(o,t,15,[.9,.2,1,.9],Te(i.id),.7);const r=tt(o,0,.8,-1.3);n.neck=r,S(r,Bt(.35,.5,.8,8),t.skin,0,.2,-.35,-.7,0,0);const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.65,z:-.85,scale:.9,snout:1,horns:2});n.head=l.head,n.jaw=l.jaw;for(let h=0;h<4;h++)S(l.head,Tt(.07,6,5),t.eye,-.2+h%2*.4,.1+Math.floor(h/2)*.18,-.72);const c=[];for(let h=0;h<4;h++)for(const d of[-1,1]){const u=tt(a,d*1,-.1,-.6+h*.45);u.rotation.y=d*(.25+h*.18);const p=It(u,{x:0,y:0,z:0,upper:2.3,lower:2.1,r1:.22,r2:.15,r3:.08,mat:t.skin,endMat:t.dark,rot:[.2,0,d*(.75+h*.06)]});p.root.rotation.z=d*(.7+h*.07),p.upper.rotation.x=-.25,S(p.end,z(.1,.7,5),t.claw,0,-.25,0,Math.PI,0,0),c.push({base:u,limb:p,side:d,index:h})}n.legs=c,n.tentacles=[];for(let h=0;h<6;h++){const d=Be(o,{count:5,length:.5,r:.16,taper:.8,mat:t.skin,x:(h-2.5)*.24,y:0,z:-1.35,droop:.35+h*.02,spikes:!1,side:(h-2.5)*.15});n.tentacles.push(d.segs)}for(let h=0;h<5;h++)S(a,Tt(.16,6,5),t.plateHot,(h-2)*.4,.55,.4,0,0,0,1,1.3,1);return n.chestGlow=S(o,Tt(.3,8,6),t.plateHot,0,.3,-1.2),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.8}}function Cx(i){const t=Ae(i),e=new $t,n={family:"tiamat",def:i,mats:t,root:e,baseHeight:9.4},s=tt(e,0,.45,1.8);n.pelvis=s;const a=[];let o=s;for(let l=0;l<11;l++){const c=tt(o);c.rotation.x=l===0?-.15:l<4?.22:-.16,c.rotation.z=Math.sin(l*.7)*.07;const h=.62*Math.pow(.9,l);S(c,Bt(h*.9,h,.86,10),t.skin,0,.43,0);for(const d of[-1,1])S(c,z(h*.55,h*1.5,4),t.plate,d*h*.7,.45,0,0,0,d*(.9+.1*Math.sin(l)));S(c,z(h*.35,h*1.4,4),t.plate,0,.42,-h*.5,-.2,0,0,1,1,.4),a.push(c),o=tt(c,0,.86,0)}n.segments=a,n.tail=a;const r=Re(o,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.2,z:-.35,scale:1.15,snout:1.2,horns:2,crest:!0});n.head=r.head,n.jaw=r.jaw,S(r.head,z(.3,1.2,5),t.plate,0,.6,.35,-.5,0,0,1,1,.3);for(const l of[-1,1])S(r.head,z(.15,.8,5),t.plate,l*.45,.45,.25,-.3,0,l*.7);for(const l of[-1,1]){const c=tt(a[3],l*.55,.3,0);S(c,z(.35,1.6,4),t.membrane,0,-.5,0,0,0,l*1.1,1,1,.2)}return n.chestGlow=S(a[2],Tt(.28,8,6),t.plateHot,0,.4,-.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:9.4}}function ca(i,t,e,n={}){const{frontZ:s=-1.7,backZ:a=1.55,x:o=1.1,y:r=-.25,frontUpper:l=1.65,frontLower:c=1.4,backUpper:h=1.85,backLower:d=1.55,r1:u=.42,r2:p=.32,r3:m=.24,clawScale:v=1}=n,g=[[-o,s,"FL"],[o,s,"FR"],[-o,a,"BL"],[o,a,"BR"]];for(const[f,x,b]of g){const M=b[0]==="F",E=It(t,{x:f,y:r,z:x,upper:M?l:h,lower:M?c:d,r1:u,r2:p,r3:m,mat:e.skin,endMat:e.dark,rot:[0,0,0]});S(E.end,ot(.72*v,.3*v,1*v),e.dark,0,-.12,-.28),Ee(E.end,e.claw,3,.2,.36*v,-.2,-.72),i[`leg${b}`]=E}return i.legL=i.legFL,i.legR=i.legFR,i}function ti(i,t,e,n,s,a=1){for(let o=0;o<e;o++){const r=s()*Gt,l=Math.sqrt(s()),c=Math.cos(r)*l*n[0],h=Math.sin(r)*l*n[2],d=(.35+s()*.9)*a;S(i,z(.12*a+s()*.1*a,d,5),t.plate,c,n[1]+(s()-.5)*n[3],h,(s()-.5)*.6,s()*Gt,(s()-.5)*.6)}}function Lx(i){const t=i.build||{},e=Ae(i),n=new $t,s={family:"behemoth",def:i,mats:e,root:n,baseHeight:8.2},a=Te(i.id),r=tt(n,0,3.25,.9);s.pelvis=r,at(r,e.skin,0,0,0,1.55*(t.bulk||1),1.2,1.75,18,12);const l=tt(r,0,.2,-1.5);s.torso=l,at(l,e.skin,0,.1,-1,1.5,1.4,2,18,12),at(l,e.belly,0,-.5,-1,1.05,.7,1.45,12,8),cn(l,e,120,[1.25,1,1.6,1.6],a,1.35),cn(r,e,60,[1.25,0,1.4,1],a,1.2),ti(l,e,16,[.9,1.55,1.5,.7],a,1.25),ti(r,e,10,[.9,1.1,1.2,.5],a,1);const c=tt(l,0,1,-2.5);s.neck=c,S(c,Bt(.62,.9,1.1,10),e.skin,0,.35,-.45,-.8,0,0);const h=Re(c,{mat:e.skin,dark:e.dark,eyeMat:e.eye,teeth:e.teeth,mouth:e.mouth,claw:e.claw,x:0,y:.95,z:-1.2,scale:1.08,snout:1.15,horns:2,crest:!0});s.head=h.head,s.jaw=h.jaw;for(const u of[-1,1]){const p=$i(u*.44,-.22,-.72),m=$i(u*.78,-.35,-1.45),v=$i(u*1.02,.4,-1.85);vo(h.head,e.claw,p,m,.16,.1,7),vo(h.head,e.claw,m,v,.1,.025,6)}S(h.head,z(.18,.7,5),e.plate,0,.62,.3,-.4,0,0,1,1,.4),ca(s,r,e,{frontZ:-1.9,backZ:1.75,x:1.25,y:-.25,frontUpper:1.7,frontLower:1.45,backUpper:1.85,backLower:1.55,r1:.55,r2:.44,r3:.34,clawScale:1.3});const d=Be(r,{count:8,length:.78,r:.55,taper:.9,mat:e.skin,plateMat:e.plate,plateScale:1.1,x:0,y:0,z:1.65,droop:-.06});return s.tail=d.segs,ti(l,e,8,[.6,1.5,.9,.5],a,1.4),s.chestGlow=S(l,Tt(.4,8,6),e.plateHot,0,-.2,-2.55,0,0,0,1,1.4,.4),s.glowParts=[s.chestGlow],{group:n,rig:s,baseHeight:8.2}}function Px(i){const t=Ae(i),e=new $t,n={family:"methuselah",def:i,mats:t,root:e,baseHeight:8.4},s=Te(i.id),o=tt(e,0,3.35,.7);n.pelvis=o,at(o,t.skin,0,0,0,1.8,1.35,2.1,18,12);const r=tt(o,0,.1,-1.5);n.torso=r,at(r,t.skin,0,.1,-1,1.75,1.5,2.25,18,12),at(r,t.belly,0,-.55,-1,1.25,.7,1.6,12,8),at(r,t.dark,0,.95,0,2.1,.95,2.55,20,12),at(o,t.dark,0,.95,.1,1.9,.85,1.9,18,10),ti(r,t,24,[1.9,1.45,2.2,.9],s,1.5),ti(o,t,16,[1.6,1.35,1.7,.7],s,1.35),cn(r,t,60,[1.75,.2,2,1.1],s,1.15),cn(o,t,30,[1.5,.1,1.5,.8],s,1);const l=tt(r,0,.45,-2.9);n.neck=l,S(l,Bt(.7,1,1.1,10),t.skin,0,.15,-.5,-.95,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.45,z:-1.15,scale:1.18,snout:1.2,horns:2,crest:!0});n.head=c.head,n.jaw=c.jaw;for(const d of[-1,1])S(c.head,z(.16,1,5),t.plate,d*.5,.45,.15,-.3,0,d*.6);ca(n,o,t,{frontZ:-2,backZ:1.8,x:1.35,y:-.3,frontUpper:1.75,frontLower:1.5,backUpper:1.95,backLower:1.65,r1:.6,r2:.5,r3:.4,clawScale:1.4});const h=Be(o,{count:8,length:.8,r:.62,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:1.3,x:0,y:0,z:1.8,droop:-.04});return n.tail=h.segs,n.chestGlow=S(r,Tt(.38,8,6),t.plateHot,0,-.15,-2.7,0,0,0,1,1.5,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:8.4}}function kx(i){const t=Ae(i),e=new $t,n={family:"muto",def:i,mats:t,root:e,baseHeight:8.9},s=Te(i.id),o=tt(e,0,4,0);n.pelvis=o,at(o,t.skin,0,0,0,.72,.85,.9,14,10);const r=tt(o,0,.55,0);n.torso=r,at(r,t.skin,0,.95,-.1,.82,1.25,.85,16,12),at(r,t.belly,0,.8,-.6,.55,.8,.35,10,8);for(let f=0;f<8;f++)S(r,z(.11,.6,4),t.plate,(s()-.5)*.9,.8+s()*1,.55,-.5,0,(s()-.5)*.4,1,1,.35);const l=tt(r,0,1.75,-.35);n.neck=l,S(l,Bt(.26,.42,.85,8),t.skin,0,.25,-.15,-.45,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.72,z:-.55,scale:.82,snout:1.35,crest:!0,horns:2});n.head=c.head,n.jaw=c.jaw;for(const f of[-1,1])S(c.head,z(.12,1,5),t.plate,f*.28,.5,.15,-.55,0,f*.35);const h=It(r,{x:-.85,y:1.25,z:-.1,upper:2.1,lower:2,r1:.2,r2:.15,r3:.09,mat:t.skin,endMat:t.dark,rot:[.15,0,-.18]}),d=It(r,{x:.85,y:1.25,z:-.1,upper:2.1,lower:2,r1:.2,r2:.15,r3:.09,mat:t.skin,endMat:t.dark,rot:[.15,0,.18]});for(const[f,x]of[[h,-1],[d,1]])S(f.upper,z(.09,.8,4),t.plate,x*.14,-1,.05,.1,0,x*.5),S(f.end,z(.07,.55,4),t.claw,0,-.35,-.1,Math.PI,0,0),Ee(f.end,t.claw,3,.1,.5,-.25,-.2);n.armL=h,n.armR=d;const u=It(o,{x:-.48,y:-.1,z:0,upper:2.15,lower:1.8,r1:.3,r2:.22,r3:.14,mat:t.skin,endMat:t.dark,rot:[.1,0,-.06]}),p=It(o,{x:.48,y:-.1,z:0,upper:2.15,lower:1.8,r1:.3,r2:.22,r3:.14,mat:t.skin,endMat:t.dark,rot:[.1,0,.06]});for(const f of[u,p])S(f.end,ot(.42,.2,.95),t.dark,0,-.1,-.32),Ee(f.end,t.claw,3,.12,.4,-.12,-.72);n.legL=u,n.legR=p;const m=Ue(r,{side:-1,span:3,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.6,y:1.5,z:.2,baseRot:[-1.35,.35,-.2],fingers:3}),v=Ue(r,{side:1,span:3,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.6,y:1.5,z:.2,baseRot:[-1.35,-.35,.2],fingers:3});n.wingL=m,n.wingR=v;const g=Be(o,{count:9,length:.55,r:.3,taper:.86,mat:t.skin,plateMat:t.plate,plateScale:.6,x:0,y:0,z:.7,droop:-.12});return n.tail=g.segs,n.chestGlow=S(r,Tt(.24,8,6),t.plateHot,0,.65,-.72,0,0,0,1,1.5,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:8.9}}function Dx(i){const t=Ae(i),e=new $t,n={family:"skullcrawler",def:i,mats:t,root:e,baseHeight:7},s=Te(i.id),o=tt(e,0,2.45,1.05);n.pelvis=o,at(o,t.skin,0,0,0,.95,.85,1.5,16,12);const r=tt(o,0,.05,-1.35);n.torso=r,at(r,t.skin,0,.05,-.8,1,.9,1.45,16,12),at(r,t.belly,0,-.35,-.8,.72,.5,1,10,8),ti(r,t,12,[.75,.7,1.1,.4],s,.8);const l=tt(r,0,.15,-1.85);n.neck=l,S(l,Bt(.4,.55,.7,8),t.skin,0,.15,-.3,-.55,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.35,z:-.75,scale:1.45,snout:1.6,crest:!1});n.head=c.head,n.jaw=c.jaw,at(c.head,t.dark,0,.28,-.1,.75,.22,.85,12,8);for(const d of[-1,1])S(c.head,z(.12,.7,4),t.plate,d*.5,.38,.15,-.2,0,d*.8);ca(n,o,t,{frontZ:-1.7,backZ:1.55,x:1.05,y:-.2,frontUpper:1.5,frontLower:1.3,backUpper:1.65,backLower:1.4,r1:.38,r2:.28,r3:.18,clawScale:1.15});for(const d of["legFL","legFR"]){const u=n[d];u&&u.upper.scale.setScalar(1.15)}const h=Be(o,{count:10,length:.72,r:.48,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:.7,x:0,y:0,z:1.35,droop:-.05});return n.tail=h.segs,n.chestGlow=S(r,Tt(.26,8,6),t.plateHot,0,.2,-1.7,0,0,0,1,1.3,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7}}function Ix(i){const t=Ae(i),e=new $t,n={family:"warbat",def:i,mats:t,root:e,baseHeight:8.8};Te(i.id);const s=tt(e,0,.7,2.6);n.pelvis=s;const a=[];let o=s;for(let h=0;h<10;h++){const d=tt(o);d.rotation.x=h<3?-.08:h<6?.14:-.1;const u=.62*Math.pow(.91,h);S(d,Bt(u*.92,u,.8,9),t.skin,0,.4,0),S(d,z(u*.4,u*1.6,4),t.plate,0,.35,-u*.4,-.3,0,0,1,1,.35);for(const p of[-1,1])S(d,z(u*.3,u*1.2,4),t.plate,p*u*.6,.4,0,0,0,p*1.1);a.push(d),o=tt(d,0,.8,0)}n.segments=a,n.tail=a;const r=Ue(a[3],{side:-1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.5,y:.35,z:0,baseRot:[-1,.3,-.25],fingers:4}),l=Ue(a[3],{side:1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.5,y:.35,z:0,baseRot:[-1,-.3,.25],fingers:4});n.wingL=r,n.wingR=l;const c=Re(o,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.25,z:-.35,scale:1,snout:1.15,horns:2,crest:!0});n.head=c.head,n.jaw=c.jaw;for(const h of[-1,1])S(c.head,z(.1,.9,5),t.plate,h*.36,.5,.2,-.4,0,h*.5);for(let h=0;h<5;h++)S(a[h+2],Tt(.14,6,5),t.plateHot,0,.5,.18,0,0,0,1,1.2,1);return n.chestGlow=S(a[2],Tt(.24,8,6),t.plateHot,0,.55,-.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:8.8}}function Nx(i){const t=Ae(i),e=new $t,n={family:"anguirus",def:i,mats:t,root:e,baseHeight:7.2},s=Te(i.id),o=tt(e,0,2.75,.9);n.pelvis=o,at(o,t.skin,0,0,0,1.2,.9,1.45,16,12);const r=tt(o,0,.05,-1.35);n.torso=r,at(r,t.skin,0,.05,-.8,1.25,1,1.7,16,12),at(r,t.belly,0,-.4,-.8,.9,.55,1.15,10,8),at(r,t.dark,0,.65,.1,1.45,.7,1.85,18,10),at(o,t.dark,0,.65,0,1.35,.65,1.4,16,10),ti(r,t,30,[1.25,1,1.6,.5],s,1.15),ti(o,t,18,[1.1,.95,1.2,.4],s,1);const l=tt(r,0,.35,-2.1);n.neck=l,S(l,Bt(.42,.6,.9,8),t.skin,0,.2,-.4,-.8,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.6,z:-.95,scale:1,snout:1.15,horns:2,crest:!0});n.head=c.head,n.jaw=c.jaw;for(const d of[-1,1])S(c.head,z(.12,1.1,5),t.plate,d*.32,.5,.2,-.35,0,d*.4);ca(n,o,t,{frontZ:-1.65,backZ:1.5,x:1.05,y:-.2,frontUpper:1.45,frontLower:1.25,backUpper:1.55,backLower:1.35,r1:.42,r2:.34,r3:.24,clawScale:1.1});const h=Be(o,{count:8,length:.68,r:.42,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.9,x:0,y:0,z:1.35,droop:-.06});return n.tail=h.segs,S(h.tip,Tt(.55,10,8),t.dark,0,0,.2,0,0,0,1,1,1.3),ti(h.tip,t,10,[.45,.1,.5,.3],s,.9),n.chestGlow=S(r,Tt(.26,8,6),t.plateHot,0,.1,-2.25,0,0,0,1,1.3,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.2}}function Ux(i){const t=Ae(i),e=new $t,n={family:"baragon",def:i,mats:t,root:e,baseHeight:6.7},s=Te(i.id),o=tt(e,0,2.45,.8);n.pelvis=o,at(o,t.skin,0,0,0,1,.82,1.2,14,10);const r=tt(o,0,.05,-1.15);n.torso=r,at(r,t.skin,0,.05,-.7,1.05,.92,1.4,16,12),at(r,t.belly,0,-.35,-.7,.78,.5,.95,10,8),ti(r,t,10,[.85,.85,1.1,.4],s,.7);const l=tt(r,0,.4,-1.8);n.neck=l,S(l,Bt(.36,.5,.75,8),t.skin,0,.2,-.3,-.7,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.55,z:-.8,scale:.92,snout:1.05,crest:!0});n.head=c.head,n.jaw=c.jaw,S(c.head,z(.16,1.25,6),t.plate,0,.62,-.25,-.35,0,0);for(const d of[-1,1]){const u=tt(c.head,d*.52,.35,.15,.1,0,d*.65);S(u,z(.28,1.1,4),t.membrane,0,.35,0,0,0,0,1,1,.18)}ca(n,o,t,{frontZ:-1.45,backZ:1.3,x:.9,y:-.18,frontUpper:1.3,frontLower:1.15,backUpper:1.45,backLower:1.25,r1:.34,r2:.27,r3:.18,clawScale:1});const h=Be(o,{count:7,length:.62,r:.36,taper:.87,mat:t.skin,plateMat:t.plate,plateScale:.7,x:0,y:0,z:1.2,droop:-.08});return n.tail=h.segs,n.chestGlow=S(r,Tt(.32,8,6),t.plateHot,0,0,-1.85,0,0,0,1.2,1.5,.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:6.7}}function Ox(i){const t=Ae(i),e=new $t,n={family:"destoroyah",def:i,mats:t,root:e,baseHeight:10},s=Te(i.id),o=tt(e,0,4.1,0);n.pelvis=o,at(o,t.skin,0,0,0,1.15,.9,1,16,12);const r=tt(o,0,.55,0);n.torso=r,at(r,t.skin,0,1.1,0,1.32,1.5,1,18,14),at(r,t.belly,0,1,-.55,.8,1,.42,12,8);for(let f=0;f<9;f++)S(r,z(.16+s()*.12,1.1+s()*.9,5),t.plate,0,2.1-f*.22,.72+f*.02,-.35,0,0,1,1,.4);const l=tt(r,0,2.35,-.2);n.neck=l,S(l,Bt(.34,.48,.8,8),t.skin,0,.3,-.1,-.3,0,0);const c=Re(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.9,z:-.3,scale:1.12,snout:1.2,horns:2,crest:!0});n.head=c.head,n.jaw=c.jaw,S(c.head,z(.2,1.75,6),t.plate,0,.7,.2,-.5,0,0);for(const f of[-1,1])S(c.head,z(.11,1.05,5),t.plate,f*.4,.48,.28,-.35,0,f*.5);const h=Ue(r,{side:-1,span:6.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.9,y:1.8,z:.3,baseRot:[-1.1,.3,-.2],fingers:4}),d=Ue(r,{side:1,span:6.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.9,y:1.8,z:.3,baseRot:[-1.1,-.3,.2],fingers:4});n.wingL=h,n.wingR=d;const u=It(r,{x:-1.25,y:1.8,z:0,upper:1.85,lower:1.7,r1:.34,r2:.26,r3:.18,mat:t.skin,endMat:t.dark,rot:[.1,0,-.18]}),p=It(r,{x:1.25,y:1.8,z:0,upper:1.85,lower:1.7,r1:.34,r2:.26,r3:.18,mat:t.skin,endMat:t.dark,rot:[.1,0,.18]});for(const[f,x]of[[u,-1],[p,1]])S(f.upper,z(.1,.9,5),t.plate,x*.22,-.9,.1,0,0,x*.7),Ee(f.end,t.claw,3,.16,.55,-.22,-.25);n.armL=u,n.armR=p;const m=It(o,{x:-.68,y:-.15,z:0,upper:2.05,lower:1.85,r1:.44,r2:.34,r3:.25,mat:t.skin,endMat:t.dark,rot:[.05,0,-.05]}),v=It(o,{x:.68,y:-.15,z:0,upper:2.05,lower:1.85,r1:.44,r2:.34,r3:.25,mat:t.skin,endMat:t.dark,rot:[.05,0,.05]});for(const f of[m,v])S(f.end,ot(.65,.3,1.05),t.dark,0,-.15,-.3),Ee(f.end,t.claw,3,.18,.42,-.18,-.72);n.legL=m,n.legR=v;const g=Be(o,{count:9,length:.72,r:.48,taper:.89,mat:t.skin,plateMat:t.plate,plateScale:1,x:0,y:0,z:.85,droop:-.1});return n.tail=g.segs,n.chestGlow=S(r,Tt(.4,8,6),t.plateHot,0,1.1,-.82,0,0,0,1.1,1.5,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:10}}function Hs(i,t,e,n,s,a={}){const o=a.r??.1,r=a.h??.55,l=a.sides??5;for(let c=0;c<e;c++){const h=s()*Gt,d=Math.sqrt(s()),u=Math.cos(h)*d*n[0],p=n[1]+(s()-.5)*n[3],m=Math.sin(h)*d*n[2];S(i,z(o*(.65+s()*.7),r*(.6+s()*.9),l),t,u,p,m,(s()-.5)*.8,s()*Gt,(s()-.5)*.8,a.flat?1:.9+s()*.2,1,a.flat?.38:.9+s()*.2)}}function Gs(i,t,e,n,s,a={}){const o=a.scale??1;for(let r=0;r<e;r++){const l=s()*Gt,c=Math.sqrt(s()),h=Math.cos(l)*c*n[0],d=n[1]+(s()-.5)*n[3],u=Math.sin(l)*c*n[2];S(i,Tt(1,7,5),t,h,d,u,(s()-.5)*.9,s()*Gt,(s()-.5)*.9,(.08+s()*.13)*o,(.03+s()*.055)*o,(.09+s()*.15)*o)}}function Fx(i,t,e,n,s,a={}){const o=a.scale??1;for(let r=0;r<e;r++){const l=(s()-.5)*n[0],c=n[1]+(s()-.5)*n[3],h=n[2]+(s()-.5)*.1;S(i,ot(.032*o,(.22+s()*.5)*o,.032*o),t,l,c,h,0,0,(s()-.5)*1.7)}}function wi(i,t,e=2,n=1){for(const s of i.tail||[])for(let a=0;a<e;a++){const o=a%2?1:-1;S(s,z(.055*n,.34*n,4),t,o*.28*n,.16*n,.3,.2,0,o*.75,1,1,.4)}}function zx(i,t){const e=Te(t.id+"-detail"),n=i.mats,s=t.build||{},a=i.family,o=i.torso||i.pelvis,r=i.pelvis||o,l=s.detail??1;o&&!["mecha","jetjaguar","hedorah"].includes(a)&&(Gs(o,n.dark,Math.round(20*l),[1.05,.7,.95,1.5],e,{scale:1.2}),Gs(r,n.dark,Math.round(10*l),[.8,.1,.75,.7],e,{scale:1.1}));for(const c of[i.armL,i.armR])c&&(Gs(c.root,n.dark,Math.round(5*l),[.34,-.45,.3,.8],e,{scale:.85}),c.end&&S(c.end,ot(.18*l,.08*l,.22*l),n.dark,0,-.28,-.1));if(i.jaw)for(const c of[-1,1])S(i.jaw,z(.045*l,.18*l,4),n.teeth,c*.2*l,.02,-.55,.4,0,0);switch(a){case"godzilla":{for(const c of[-1,1])for(let h=0;h<7;h++)S(o,z(.1*l,.42*l,4),n.plate,c*(.72+e()*.38),.2+h*.25,.6+e()*.25,-.3,0,c*.9,1,1,.45);wi(i,n.plate,2,1.1*l);for(const c of[-1,1])for(let h=0;h<3;h++)S(i.neck,ot(.025,.24,.28),n.scar,c*.5,.15+h*.24,-.36,0,0,c*.25);Fx(o,n.plateHot,7,[1.4,1.05,-1.02,1.4],e,{scale:l}),Hs(r,n.plate,8,[.9,.25,.7,.5],e,{r:.09*l,h:.38*l,flat:!0});break}case"kong":{for(const c of[i.armL,i.armR])if(c?.end){for(let h=0;h<3;h++)S(c.end,ot(.34,.1,.2),n.dark,0,-.5,-.15+h*.16,.18,0,0);S(c.upper,ot(.04,.55,.3),n.scar,.32,-.55,-.1,.2,0,.15)}for(let c=0;c<4;c++)S(o,ot(.03,.28+e()*.45,.5),n.scar,(e()-.5)*1.7,.5+e()*1.5,-1.02,.15,0,(e()-.5)*.8);if(i.axe){for(let c=0;c<5;c++)S(i.axe,Bt(.14,.14,.07,8),n.dark,0,-1.4+c*.42,0,Math.PI/2,0,0);S(i.axe,z(.12,.7,5),n.plateHot,.55,1.2,0,.2,0,-.4)}break}case"mecha":{for(const c of[-1,1]){S(o,ot(.05,1.8,.05),n.plateHot,c*.9,1,-.74,0,0,0),S(o,ot(.05,1.2,.05),n.plateHot,c*1.15,1.1,.72,0,0,0);for(let h=0;h<4;h++)S(o,ot(.36,.05,.1),n.metalDark,c*1.22,1.7-h*.22,-.76);S(o,Bt(.1,.13,.6,8),n.metal,c*1.65,1.55,-.25,0,0,c*.25),S(r,ot(.08,.7,.08),n.metal,c*.9,-.2,.1,0,0,c*.3)}for(const c of[i.legL,i.legR])c&&(S(c.upper,Bt(.18,.18,.6,8),n.metal,0,-.5,.3,.2,0,0),S(c.root,ot(.55,.08,.5),n.plateHot,0,-.35,.25));S(i.head,ot(.06,.8,.06),n.metal,-.52,.7,.1,0,0,-.25),S(i.head,Tt(.06,6,5),n.plateHot,-.58,1.1,.1);break}case"ghidorah":{for(const c of i.necks||[])c.chain.forEach((h,d)=>{for(const u of[-1,1])S(h,z(.06,.42,4),n.plate,u*.28,d%2?.2:.5,.05,.2,0,u*1.15,1,1,.4)}),S(c.head,z(.1,.55,4),n.plate,0,.55,.28,-.35,0,0);for(const c of[i.wingL,i.wingR])c&&(S(c,z(.08,.7,4),n.claw,.2,.35,.02,-.3,0,0),S(c,z(.06,.45,4),n.plate,1.2,.8,.02,-.2,0,0));wi(i,n.plate,1,1),Hs(o,n.plate,10,[.9,1,.7,1.3],e,{r:.09,h:.46});break}case"rodan":{for(const c of[i.wingL,i.wingR])if(c)for(let h=0;h<4;h++)S(c,z(.06,.55+h*.12,4),n.claw,.7+h*.9,.6-h*.24,.02,-.3,0,-.2);cn(o,n,34,[.7,.55,.7,.9],e,.8),S(i.head,z(.08,.5,4),n.plateHot,0,.55,.35,-.3,0,0),Hs(r,n.plate,5,[.5,.3,.5,.3],e,{r:.05,h:.28});break}case"mothra":{cn(o,n,26,[.55,.55,.5,.8],e,.7);for(const c of[-1,1])S(i.head,Tt(.07,5,4),n.plateHot,c*.26,.48,.12),S(i.head,Bt(.03,.04,.65,5),n.dark,c*.3,.7,.1,.2,0,c*.45);for(let c=0;c<5;c++)S(r,ot(.26,.06,.08),n.plateHot,0,.1+c*.13,-.55);break}case"shimo":{for(let c=0;c<18;c++){const h=(e()-.5)*2.6,d=-2.8+e()*4.6;S(o,z(.12+e()*.18,.5+e()*1.5,5),n.plate,h,1.25,d,(e()-.5)*.5,e()*Gt,(e()-.5)*.5)}for(const c of["legFL","legFR","legBL","legBR"]){const h=i[c];h&&Gs(h.root,n.plate,4,[.35,-.7,.35,.8],e,{scale:.9})}for(let c=0;c<6;c++)S(r,z(.14,.9,5),n.plate,(e()-.5)*1.8,1.1,.5+e()*1.2,-.2,0,(e()-.5)*.6);break}case"scylla":{for(const c of i.legs||[])S(c.limb.upper,z(.08,.5,4),n.plate,0,-.6,.1,.3,0,0),S(c.limb.end,Tt(.05,5,4),n.plateHot,0,-.1,0);for(const c of i.tentacles||[])for(const h of c)S(h,Tt(.06,5,4),n.plateHot,0,.22,.12);for(let c=0;c<8;c++)S(r,z(.12,.55,4),n.plate,(e()-.5)*1.6,.6,(e()-.5)*1.2,-.2,0,(e()-.5)*.8);break}case"tiamat":{for(const c of i.segments||[]){S(c,ot(.3,.07,.36),n.plateHot,0,-.05,.4),S(c,ot(.22,.05,.24),n.dark,0,.08,.42);for(const h of[-1,1])S(c,z(.05,.45,4),n.plate,h*.38,.35,.05,0,0,h*.9,1,1,.4)}for(const c of[-1,1])S(i.head,Bt(.02,.03,.9,5),n.plateHot,c*.25,.35,-.75,1.2,0,c*.2);break}case"behemoth":{for(let c=0;c<16;c++)S(o,z(.12+e()*.14,.5+e()*1.3,5),n.plate,(e()-.5)*2.2,1.3,(e()-.5)*2.2,(e()-.5)*.5,e()*Gt,(e()-.5)*.5);for(let c=0;c<6;c++)S(o,z(.04,.45,4),n.claw,(e()-.5)*1.2,.8,-2.3,.4,0,(e()-.5)*.5);for(const c of["legFL","legFR","legBL","legBR"]){const h=i[c];h&&S(h.end,ot(.72,.12,.85),n.plate,0,-.24,-.25)}break}case"methuselah":{for(let c=0;c<12;c++)S(o,Bt(.24+e()*.45,.5+e()*.7,.08,7),n.dark,(e()-.5)*2.4,1.35,(e()-.5)*2.6,0,0,0);for(let c=0;c<10;c++)S(r,Bt(.2+e()*.4,.42+e()*.6,.08,7),n.dark,(e()-.5)*2.1,1.3,(e()-.5)*2);for(let c=0;c<18;c++)S(o,Tt(.05+e()*.08,5,4),n.dark,(e()-.5)*2.4,1.3,(e()-.5)*2.4,0,0,0,1,.6,1);wi(i,n.plate,1,1.2);break}case"muto":{for(let c=0;c<12;c++)S(o,z(.08+e()*.08,.4+e()*.5,4),n.plate,(e()-.5)*1.1,.6+e()*1.3,.5,-.4,0,(e()-.5)*.6,1,1,.4);for(const c of[-1,1])S(o,ot(.05,.5,.08),n.plateHot,c*.72,1.25,-.55),S(o,Tt(.09,5,4),n.plateHot,c*.72,1.55,-.55),S(i.neck,z(.05,.4,4),n.plate,c*.28,.55,.05,0,0,c*.8);for(const c of[i.wingL,i.wingR])c&&S(c,z(.05,.35,4),n.plate,.5,.2,.02);break}case"skullcrawler":{S(i.head,ot(.5,.1,.7),n.dark,0,.42,-.2,.1,0,0);for(const c of[-1,1]){S(i.head,z(.1,.55,4),n.plate,c*.35,.45,.1,-.2,0,c*.7);for(let h=0;h<3;h++)S(i.jaw,z(.04,.24,4),n.teeth,c*(.32+h*.08),.02,-.6-h*.08,.3,0,0)}Hs(o,n.plate,10,[.75,.45,1,.4],e,{r:.08,h:.42}),wi(i,n.plate,1,.9);break}case"warbat":{for(const c of[i.wingL,i.wingR])if(c)for(let h=0;h<3;h++)S(c,z(.05,.4,4),n.plate,1+h*1.1,.5-h*.35,.02,-.2,0,-.2);for(let c=0;c<5;c++)S(i.segments?.[c+2]||o,Tt(.1,5,4),n.plateHot,0,.45,.15,0,0,0,1,.7,1);S(i.tail?.[i.tail.length-1]||o,z(.08,.55,4),n.plateHot,0,0,.2,Math.PI/2,0,0);break}case"anguirus":{wi(i,n.plate,2,1.4);for(let c=0;c<8;c++)S(r,z(.11,.5,4),n.plate,(e()-.5)*1.8,.7,(e()-.5)*1.4,-.2,0,(e()-.5)*.8);for(const c of[-1,1])S(i.head,z(.07,.55,4),n.claw,c*.4,-.1,-1,1.2,0,c*.2);break}case"baragon":{S(i.head,z(.05,.6,4),n.plateHot,0,.95,-.55,-.6,0,0);for(const c of[-1,1])S(i.head,Bt(.03,.05,.5,5),n.dark,c*.22,.55,.35,.3,0,c*.3);for(let c=0;c<8;c++)S(o,z(.07,.32,4),n.plate,(e()-.5)*1.1,.6+e()*.5,.55,-.3,0,(e()-.5)*.6);break}case"destoroyah":{for(let c=0;c<9;c++)S(o,z(.09+e()*.06,.55+e()*.8,4),n.plateHot,(e()-.5)*.5,2-c*.2,.78,-.3,0,0,1,1,.4);for(const c of[-1,1])S(i.head,z(.07,.9,4),n.plateHot,c*.32,.65,.28,-.4,0,c*.5),S(i.head,z(.05,.5,4),n.claw,c*.55,.2,-.8,.8,0,c*.3);wi(i,n.plate,2,1.1);break}case"gigan":{for(let c=0;c<7;c++)S(o,ot(.06,.6,.06),n.plateHot,(e()-.5)*1.4,.4+e()*1.6,-.7,0,0,(e()-.5)*1.2);for(const c of[-1,1])S(o,ot(.55,.08,.6),n.metalDark,c*1.15,2.2,0),S(o,Bt(.1,.12,.5,8),n.metal,c*1.4,2.5,.1,0,0,c*.35),S(i.head,ot(.22,.12,.3),n.plateHot,c*.3,.25,-.55);if(i.saw)for(let c=0;c<12;c++)S(i.saw,z(.1,.34,4),n.claw,0,0,0,0,0,0).position.set(Math.cos(c/12*Gt)*.55,Math.sin(c/12*Gt)*.55,0);break}case"megalon":{for(let c=0;c<12;c++)S(o,z(.1,.5,5),n.plate,(e()-.5)*1.6,.5+e()*1.5,.55,-.3,0,(e()-.5)*.5);for(const c of[-1,1])S(i.head,z(.06,.55,4),n.plateHot,c*.22,.65,.1,-.3,0,c*.4),S(i.armL?.end||o,Tt(.1,5,4),n.plateHot,0,0,0);break}case"hedorah":{for(let c=0;c<18;c++){const h=c%3===0?r:o;S(h,Tt(.08+e()*.16,6,5),n.plateHot,(e()-.5)*2.2,(e()-.5)*1.6,(e()-.5)*1.8,0,0,0,1,.45,1)}for(let c=0;c<12;c++)S(r,z(.05,.3+e()*.8,5),n.skin,(e()-.5)*2.2,-.6,(e()-.5)*1.8,Math.PI,0,0);break}case"biollante":{for(let c=0;c<14;c++)S(o,z(.06,.5+e()*.7,5),n.plate,(e()-.5)*2,.4+e()*1.8,(e()-.5)*1.8,(e()-.5)*.6,0,(e()-.5)*.6);for(let c=0;c<10;c++)S(r,Tt(.1,5,4),n.plateHot,(e()-.5)*2.2,.2+e()*.7,(e()-.5)*1.6);for(const c of i.necks||[])S(c.head,z(.05,.4,4),n.plateHot,0,.5,.2,-.4,0,0);break}case"spacegodzilla":{for(let c=0;c<16;c++)S(o,z(.08+e()*.12,.5+e()*1.2,4),n.plateHot,(e()-.5)*2.4,.4+e()*1.9,.6+e()*.4,-.2,0,(e()-.5)*.9);for(const c of[-1,1])S(o,z(.24,1.6,5),n.plate,c*1.45,2.25,.1,0,0,c*.65),S(o,z(.1,.9,4),n.plateHot,c*1.55,2.55,.1,0,0,c*.65);wi(i,n.plate,2,1.25);break}case"battra":{for(const c of[i.wingL,i.wingR])if(c)for(let h=0;h<4;h++)S(c,z(.06,.6+h*.15,4),n.claw,.6+h*1,.5-h*.25,.02,-.2,0,-.2);for(const c of[-1,1])S(i.head,z(.06,.7,4),n.plate,c*.28,.55,.2,-.45,0,c*.5);Hs(o,n.plate,8,[.55,.5,.45,.8],e,{r:.05,h:.3});break}case"kingcaesar":{cn(o,n,70,[1,1.2,.8,1.2],e,1.1);for(let c=0;c<8;c++)S(o,ot(.06,.4,.06),n.plateHot,(e()-.5)*1.4,.6+e()*1.4,-.9,0,0,(e()-.5)*.8);for(const c of[-1,1])S(i.head,z(.08,.7,4),n.plate,c*.3,.55,.2,-.4,0,c*.5);for(const c of[i.armL,i.armR])c?.end&&S(c.end,ot(.35,.12,.4),n.plate,0,-.42,-.12);break}case"jetjaguar":{for(const c of[-1,1])S(o,ot(.1,1.4,.1),n.plateHot,c*.78,1.2,-.72),S(o,ot(.3,.1,.3),n.metalDark,c*1.3,2.1,0),S(i.legL?.upper||o,Bt(.12,.12,.5,8),n.plateHot,0,-.5,.2);S(o,ot(.5,.16,.12),n.plateHot,0,1.65,-.78),S(i.head,ot(.4,.08,.08),n.plateHot,0,.24,-.7);break}case"orga":{for(let c=0;c<10;c++)S(o,z(.12,.6,4),n.plate,(e()-.5)*2.2,.5+e()*1.8,.7,-.3,0,(e()-.5)*.6);for(const c of[-1,1])S(o,Tt(.16,6,5),n.plateHot,c*.6,1.8,-.85),S(o,z(.1,.8,4),n.plate,c*1.3,2.2,.2,0,0,c*.5);S(i.head,ot(.55,.1,.7),n.dark,0,.45,-.2);break}case"megaguirus":{for(const c of[i.wingL,i.wingR])if(c)for(let h=0;h<3;h++)S(c,z(.05,.45+h*.12,4),n.plate,.8+h*1.1,.35-h*.2,.02,-.2,0,-.2);for(const c of i.segments||[])S(c,Tt(.05,5,4),n.plateHot,0,.42,.1);S(i.head,z(.08,.7,4),n.plateHot,0,.1,-.9,Math.PI/2,0,0);break}case"kumonga":{for(const c of i.legs||[])S(c.limb.upper,z(.05,.45,4),n.plate,0,-.5,.1,.3,0,0),S(c.limb.end,z(.04,.3,4),n.claw,0,-.2,0,Math.PI,0,0);for(let c=0;c<6;c++)S(r,Tt(.07,5,4),n.eye,(e()-.5)*1,.3+e()*.4,-.8);break}case"titanosaurus":{for(let c=0;c<12;c++)S(o,z(.08,.45,4),n.plate,(e()-.5)*1.5,.4+e()*1.5,.65,-.3,0,(e()-.5)*.6);for(const c of[-1,1])S(r,z(.1,.8,4),n.plate,c*1.1,.5,.2,0,0,c*.8);wi(i,n.plate,1,.9),S(i.head,z(.1,.9,4),n.plate,0,.55,.3,-.5,0,0);break}}o&&Gs(o,n.skin,Math.round(8*l),[1,.8,.9,1.6],e,{scale:.75})}function Bx(i){const t=Ae(i),e=new $t,n={family:"gigan",def:i,mats:t,root:e,baseHeight:9.6},s=Te(i.id),a=tt(e,0,3.9,0);n.pelvis=a,at(a,t.metal,0,0,0,1,.86,.95,16,12),at(a,t.metalDark,0,-.1,-.5,.62,.5,.42,10,8);const o=tt(a,0,.55,0);n.torso=o,at(o,t.metal,0,1,0,1.24,1.38,.92,18,14),at(o,t.dark,0,.95,-.66,.72,.9,.34,12,8);for(let f=0;f<3;f++)S(o,ot(1.3-f*.16,.16,.2),t.metalDark,0,1.55-f*.36,-.88);const r=tt(o,0,.72,-1.02);n.saw=r,S(r,Bt(.58,.58,.14,24),t.metalDark,0,0,0,Math.PI/2,0,0);for(let f=0;f<20;f++){const x=f/20*Gt;S(r,z(.1,.36,4),t.claw,Math.cos(x)*.64,Math.sin(x)*.64,0,0,0,x+Math.PI/2)}for(let f=0;f<6;f++)S(r,ot(.82,.045,.045),t.plateHot,0,0,-.09,0,0,f/6*Math.PI);n.sawGlow=S(r,Tt(.16,8,6),t.plateHot,0,0,-.12);for(const f of[-1,1]){S(o,z(.22,1.1,4),t.plate,f*1.15,2.05,.2,-.2,0,f*.8),S(o,ot(.5,.12,.6),t.metalDark,f*1.08,1.78,.1);for(let x=0;x<3;x++)S(o,ot(.3,.045,.1),t.plateHot,f*1.02,1.36-x*.14,-.72)}const l=Ue(o,{side:-1,span:4.4,mat:t.membrane,boneMat:t.metalDark,glowMat:t.membraneGlow,x:-.55,y:1.5,z:.5,baseRot:[-.9,.45,-.55],fingers:3}),c=Ue(o,{side:1,span:4.4,mat:t.membrane,boneMat:t.metalDark,glowMat:t.membraneGlow,x:.55,y:1.5,z:.5,baseRot:[-.9,-.45,.55],fingers:3});n.wingL=l,n.wingR=c;const h=tt(o,0,2.25,-.15);n.neck=h,S(h,Bt(.3,.42,.8,8),t.metal,0,.25,-.1,-.25,0,0);const d=Re(h,{mat:t.metal,dark:t.metalDark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.85,z:-.15,scale:1.02,snout:1.1,mech:!0,glowMat:t.plateHot});n.head=d.head,n.jaw=d.jaw,S(d.head,z(.16,.95,4),t.metalDark,0,-.02,-1.15,-Math.PI/2,0,0),S(d.head,z(.08,.65,4),t.plate,0,.62,.05,-.35,0,0);for(const f of[-1,1])S(d.head,z(.06,.5,4),t.plateHot,f*.34,.4,.3,-.3,0,f*.6),S(d.head,Bt(.035,.05,.6,5),t.metalDark,f*.5,.62,.15,.3,0,f*.3);const u=It(o,{x:-1.16,y:1.75,z:0,upper:1.7,lower:1.55,r1:.38,r2:.28,r3:.2,mat:t.metal,endMat:t.metalDark,rot:[.12,0,-.16]}),p=It(o,{x:1.16,y:1.75,z:0,upper:1.7,lower:1.55,r1:.38,r2:.28,r3:.2,mat:t.metal,endMat:t.metalDark,rot:[.12,0,.16]});for(const[f,x]of[[u,-1],[p,1]]){S(f.upper,ot(.4,.5,.5),t.metalDark,0,-.55,0),S(f.end,Tt(.24,8,6),t.metalDark,0,0,0);for(let b=0;b<3;b++)S(f.end,z(.07,.75,4),t.claw,x*b*.08,-.25-b*.02,-.1-b*.06,-1.1,0,x*(.3+b*.1))}n.armL=u,n.armR=p;const m=It(a,{x:-.62,y:-.15,z:0,upper:2,lower:1.8,r1:.43,r2:.32,r3:.23,mat:t.metal,endMat:t.metalDark,rot:[.04,0,-.05]}),v=It(a,{x:.62,y:-.15,z:0,upper:2,lower:1.8,r1:.43,r2:.32,r3:.23,mat:t.metal,endMat:t.metalDark,rot:[.04,0,.05]});for(const f of[m,v])S(f.upper,Bt(.16,.16,.5,8),t.metalDark,0,-.5,.28,.15,0,0),S(f.end,ot(.5,.24,.8),t.metalDark,0,-.12,-.22),Ee(f.end,t.claw,3,.16,.34,-.14,-.55);n.legL=m,n.legR=v;const g=Be(a,{count:6,length:.62,r:.34,taper:.86,mat:t.metal,plateMat:t.plate,plateScale:.8,x:0,y:0,z:1,droop:-.04});n.tail=g.segs,S(g.tip,z(.12,.9,4),t.plateHot,0,.1,.3,Math.PI/2.2,0,0),n.chestGlow=S(o,Tt(.2,8,6),t.plateHot,0,1.25,-.86),n.glowParts=[n.chestGlow,n.sawGlow];for(let f=0;f<8;f++)S(o,Tt(.05+s()*.06,5,4),t.metalDark,(s()-.5)*1.5,.6+s()*1.5,-.7);return{group:e,rig:n,baseHeight:9.6}}function Hx(i){const t=Ae(i),e=new $t,n={family:"megalon",def:i,mats:t,root:e,baseHeight:9.4},s=Te(i.id),a=tt(e,0,3.6,0);n.pelvis=a,at(a,t.skin,0,0,0,1.35,1,1.2,16,12);const o=tt(a,0,.45,0);n.torso=o,at(o,t.skin,0,1,0,1.62,1.55,1.22,18,14),at(o,t.belly,0,.9,-.72,1.05,1.05,.44,12,8),at(o,t.dark,0,1.25,.5,1.5,1.28,.8,16,10);for(let g=0;g<7;g++)S(o,z(.16,.55+s()*.3,5),t.plate,0,2.25-g*.3,.5+g*.05,-.4,0,0,1,1,.4);const r=Ue(o,{side:-1,span:4.4,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.7,y:1.9,z:.4,baseRot:[-.75,.55,-.35],scallop:!1,fingers:3}),l=Ue(o,{side:1,span:4.4,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.7,y:1.9,z:.4,baseRot:[-.75,-.55,.35],scallop:!1,fingers:3});n.wingL=r,n.wingR=l;const c=tt(o,0,2.3,-.35);n.neck=c,S(c,Bt(.38,.52,.75,9),t.skin,0,.25,-.15,-.55,0,0);const h=Re(c,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.7,z:-.55,scale:1.05,snout:.95,crest:!0});n.head=h.head,n.jaw=h.jaw,S(h.head,z(.24,1.6,7),t.plateHot,0,.72,-.35,-.5,0,0);for(const g of[-1,1])S(h.head,z(.09,.75,4),t.plate,g*.42,.5,.1,-.35,0,g*.45);const d=It(o,{x:-1.42,y:1.65,z:-.1,upper:1.75,lower:1.6,r1:.46,r2:.36,r3:.26,mat:t.skin,endMat:t.dark,rot:[.15,0,-.2]}),u=It(o,{x:1.42,y:1.65,z:-.1,upper:1.75,lower:1.6,r1:.46,r2:.36,r3:.26,mat:t.skin,endMat:t.dark,rot:[.15,0,.2]});for(const[g,f]of[[d,-1],[u,1]]){const x=tt(g.end,0,-.35,0);S(x,Bt(.3,.38,.95,9),t.metal,0,0,0,Math.PI/2,0,0),S(x,z(.33,1.15,9),t.plateHot,0,0,-1,-Math.PI/2,0,0);for(let b=0;b<6;b++){const M=b/6*Gt;S(x,z(.07,.34,4),t.metalDark,Math.cos(M)*.28,Math.sin(M)*.28,-.5,-Math.PI/2,0,M)}n[f<0?"drillL":"drillR"]=x}n.armL=d,n.armR=u;const p=It(a,{x:-.82,y:-.2,z:0,upper:1.65,lower:1.45,r1:.5,r2:.4,r3:.3,mat:t.skin,endMat:t.dark,rot:[.06,0,-.08]}),m=It(a,{x:.82,y:-.2,z:0,upper:1.65,lower:1.45,r1:.5,r2:.4,r3:.3,mat:t.skin,endMat:t.dark,rot:[.06,0,.08]});for(const g of[p,m])S(g.end,ot(.78,.3,1.05),t.dark,0,-.12,-.28),Ee(g.end,t.claw,3,.22,.4,-.2,-.72);n.legL=p,n.legR=m;const v=Be(a,{count:5,length:.58,r:.5,taper:.84,mat:t.skin,plateMat:t.plate,plateScale:.9,x:0,y:0,z:1.2,droop:.08});return n.tail=v.segs,S(v.tip,z(.2,.85,6),t.plateHot,0,0,.35,Math.PI/2,0,0),n.chestGlow=S(o,Tt(.3,8,6),t.plateHot,0,.75,-1.05),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:9.4}}function Gx(i){const t=Ae(i),e=new $t,n={family:"hedorah",def:i,mats:t,root:e,baseHeight:7.4},s=Te(i.id),a=tt(e,0,2.35,0);n.pelvis=a,at(a,t.skin,0,.1,0,1.55,1.05,1.35,16,12);const o=tt(a,0,.55,0);n.torso=o,at(o,t.skin,0,.95,0,1.72,1.6,1.5,18,14),at(o,t.dark,0,.55,.2,1.5,1.1,1.25,14,10),at(o,t.belly,0,.5,-.95,1.1,.8,.42,12,8);for(let c=0;c<10;c++){const h=s()*Gt,d=.8+s()*.55;at(o,s()>.5?t.skin:t.dark,Math.cos(h)*d*1.45,.5+s()*1.6,Math.sin(h)*d*1.2,.5+s()*.5,.45+s()*.6,.5+s()*.5,10,8)}const r=tt(o,0,1.05,-1.42);S(r,Tt(.42,12,10),t.eye,0,0,0),S(r,Tt(.22,10,8),t.mouth,0,0,-.3,0,0,0,1,.6,.8);for(let c=0;c<4;c++)S(r,z(.05,.28,4),t.plateHot,Math.cos(c/4*Gt)*.36,Math.sin(c/4*Gt)*.36,-.2,0,0,c/4*Gt);const l=tt(o,0,.15,-1.35);S(l,Bt(.24,.44,.55,8),t.mouth,0,0,0,Math.PI/2,0,0),S(l,Tt(.16,8,6),t.plateHot,0,0,-.27),n.head=r,n.jaw=l;for(const c of[-1,1]){const h=It(o,{x:c*1.42,y:.85,z:-.1,upper:1.45,lower:1.2,r1:.34,r2:.27,r3:.19,mat:t.skin,endMat:t.dark,rot:[.25,0,c*.55]});for(let d=0;d<3;d++)S(h.end,Tt(.14+s()*.08,6,5),t.dark,(s()-.5)*.3,-.2-d*.12,(s()-.5)*.2);n[c<0?"armL":"armR"]=h}for(const c of[-1,1]){const h=It(a,{x:c*.72,y:-.45,z:0,upper:1.05,lower:.95,r1:.46,r2:.4,r3:.34,mat:t.skin,endMat:t.dark,rot:[.08,0,c*.14]});S(h.end,Tt(.42,8,6),t.dark,0,-.05,-.1,0,0,0,1,.6,1.3),n[c<0?"legL":"legR"]=h}for(let c=0;c<14;c++){const h=s()*Gt,d=s()*1.8;S(a,z(.05+s()*.06,.35+s()*.9,5),t.skin,Math.cos(h)*d,.1,Math.sin(h)*d*.8,Math.PI,0,0)}return n.tail=[],n.chestGlow=S(o,Tt(.34,8,6),t.plateHot,.35,.35,-1.15,0,0,0,1,1.2,.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.4}}function Vx(i){const t=Ae(i),e=new $t,n={family:"biollante",def:i,mats:t,root:e,baseHeight:11},s=Te(i.id),a=tt(e,0,3.9,0);n.pelvis=a,at(a,t.skin,0,0,0,1.55,1.25,1.5,16,12);const o=tt(a,0,.7,0);n.torso=o,at(o,t.skin,0,1.4,0,1.35,1.7,1.25,18,14),at(o,t.belly,0,1.2,-.72,.95,1.2,.5,12,8);for(let h=0;h<16;h++)S(o,z(.08,.4+s()*.5,5),t.plate,(s()-.5)*2,.4+s()*2.2,(s()-.5)*1.6,-.3,0,(s()-.5)*.7);for(let h=0;h<12;h++)S(o,Tt(.07+s()*.08,5,4),t.plateHot,(s()-.5)*1.8,.5+s()*2.1,-.9+s()*.5);for(const h of[-1,1]){const d=It(a,{x:h*.9,y:-.3,z:0,upper:1.9,lower:1.7,r1:.55,r2:.42,r3:.3,mat:t.skin,endMat:t.dark,rot:[.05,0,h*.18]});S(d.end,z(.2,.9,5),t.dark,0,-.2,.1,Math.PI,0,0);for(let u=0;u<3;u++)S(d.upper,z(.08,.7,4),t.plate,h*.4,-.3-u*.35,0,0,0,h*.9);n[h<0?"legL":"legR"]=d}const r=[],l=(h,d)=>{const u=tt(o,h*.55,2.45,-.15,-.12,d,0),p=[];let m=u;for(let g=0;g<5;g++){const f=tt(m);f.rotation.x=g===0?-.15:-.08;const x=.26-g*.025;S(f,Bt(x,x+.045,.55,7),t.skin,0,.28,0),S(f,z(.055,.32,4),t.plate,h*.18,.3,0,0,0,h*.9),p.push(f),m=tt(f,0,.55,0)}const v=Re(m,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.2,z:-.2,scale:.84,snout:.95,crest:!0});for(let g=0;g<7;g++){const f=g/7*Gt;S(v.head,z(.15,.62,4),t.plate,Math.cos(f)*.5,.72,Math.sin(f)*.34,Math.cos(f)*.5,0,Math.sin(f)*.4)}for(let g=0;g<4;g++)S(v.head,z(.08,.42,4),t.plateHot,Math.cos(g/4*Gt)*.34,.5,-.2+Math.sin(g/4*Gt)*.2,-.3,0,0);return{base:u,chain:p,head:v.head,jaw:v.jaw}};r.push(l(-1,.5),l(1,-.5),l(0,0)),n.necks=r,n.neck=r[2].chain[0],n.head=r[2].head,n.jaw=r[2].jaw;const c=[];for(let h=0;h<4;h++){const d=h%2?1:-1;let u=tt(o,d*(.8+h*.1),.9+h%2*.5,.2,0,0,d*.6);const p=[];for(let m=0;m<4;m++){const v=tt(u);v.rotation.z=d*.22,S(v,Bt(.09,.12,.5,6),t.dark,0,.25,0),S(v,z(.05,.24,4),t.plate,0,.35,0,0,0,d*.9),p.push(v),u=tt(v,0,.5,0)}c.push(p)}return n.tentacles=c,n.tail=[],n.chestGlow=S(o,Tt(.36,8,6),t.plateHot,0,1.55,-1.1,0,0,0,1.2,1.5,.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:11}}function Wx(i){const t=Ae(i),e=new $t,n={family:"spacegodzilla",def:i,mats:t,root:e,baseHeight:10.2},s=Te(i.id),a=tt(e,0,3.9,0);n.pelvis=a,at(a,t.skin,0,0,0,1.2,.94,1.05,16,12);const o=tt(a,0,.6,0);n.torso=o,at(o,t.skin,0,1.15,0,1.38,1.6,1.02,18,14),at(o,t.belly,0,1.05,-.62,.85,1.05,.44,12,8),at(o,t.dark,0,1.3,.32,1.3,1.4,.78,14,10);for(let m=0;m<11;m++)S(o,z(.1+s()*.1,.7+s()*1.1,4),t.plate,(s()-.5)*1.5,2.55-m*.22,.72,-.3,0,(s()-.5)*.5);for(const m of[-1,1]){const v=tt(o,m*1.35,2.15,0);S(v,z(.3,2,6),t.plate,0,.85,0,0,0,m*.32),S(v,z(.18,1.35,5),t.plateHot,m*.32,.55,.1,0,0,m*.62),S(v,z(.13,.95,5),t.plate,-m*.28,.4,-.15,.2,0,-m*.35),n[m<0?"crystalL":"crystalR"]=v}const r=tt(o,0,2.45,-.2);n.neck=r,S(r,Bt(.36,.5,.85,8),t.skin,0,.28,-.1,-.3,0,0);const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.9,z:-.3,scale:1.12,snout:1.13,horns:2,crest:!0});n.head=l.head,n.jaw=l.jaw,S(l.head,z(.18,1.35,5),t.plateHot,0,.75,.25,-.45,0,0);for(const m of[-1,1])S(l.head,z(.1,1,4),t.plate,m*.42,.55,.2,-.3,0,m*.6);const c=It(o,{x:-1.28,y:1.85,z:0,upper:1.8,lower:1.65,r1:.4,r2:.3,r3:.22,mat:t.skin,endMat:t.dark,rot:[.1,0,-.16]}),h=It(o,{x:1.28,y:1.85,z:0,upper:1.8,lower:1.65,r1:.4,r2:.3,r3:.22,mat:t.skin,endMat:t.dark,rot:[.1,0,.16]});for(const[m,v]of[[c,-1],[h,1]])S(m.upper,z(.13,.75,4),t.plate,v*.24,-.75,.05,0,0,v*.75),Ee(m.end,t.claw,3,.18,.5,-.2,-.3);n.armL=c,n.armR=h;const d=It(a,{x:-.7,y:-.18,z:0,upper:2,lower:1.8,r1:.45,r2:.35,r3:.26,mat:t.skin,endMat:t.dark,rot:[.04,0,-.05]}),u=It(a,{x:.7,y:-.18,z:0,upper:2,lower:1.8,r1:.45,r2:.35,r3:.26,mat:t.skin,endMat:t.dark,rot:[.04,0,.05]});for(const m of[d,u])S(m.end,ot(.68,.3,1.05),t.dark,0,-.14,-.3),Ee(m.end,t.claw,3,.18,.4,-.18,-.75);n.legL=d,n.legR=u;const p=Be(a,{count:8,length:.7,r:.46,taper:.87,mat:t.skin,plateMat:t.plate,plateScale:1.25,x:0,y:0,z:1.25,droop:-.06});return n.tail=p.segs,S(p.tip,z(.16,1.1,5),t.plateHot,0,.1,.35,Math.PI/2.2,0,0),n.chestGlow=S(o,Tt(.3,8,6),t.plateHot,0,1.2,-1,0,0,0,1,1.4,.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:10.2}}function Xx(i){const t=Ae(i),e=new $t,n={family:"battra",def:i,mats:t,root:e,baseHeight:7.8},s=Te(i.id),a=tt(e,0,3.2,0);n.pelvis=a,at(a,t.skin,0,0,0,.72,.85,.85,14,10);const o=tt(a,0,.55,0);n.torso=o,at(o,t.skin,0,.7,0,.88,1,.82,14,10),at(o,t.dark,0,.5,.35,.7,.8,.55,12,8);for(let g=0;g<6;g++)S(o,z(.11,.5+s()*.3,4),t.plate,0,1.45-g*.2,.5,-.4,0,0,1,1,.4);const r=Ue(o,{side:-1,span:7.2,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.45,y:1.1,z:.1,baseRot:[-.6,.4,-.22],fingers:4}),l=Ue(o,{side:1,span:7.2,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.45,y:1.1,z:.1,baseRot:[-.6,-.4,.22],fingers:4});n.wingL=r,n.wingR=l;const c=Ue(o,{side:-1,span:4.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.38,y:.55,z:.28,baseRot:[-.4,.65,-.5],fingers:3}),h=Ue(o,{side:1,span:4.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.38,y:.55,z:.28,baseRot:[-.4,-.65,.5],fingers:3});n.wingL2=c,n.wingR2=h;const d=tt(o,0,1.45,-.2);n.neck=d,S(d,Bt(.24,.32,.5,8),t.skin,0,.22,-.08,-.25,0,0);const u=Re(d,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.55,z:-.2,scale:.82,snout:.82,crest:!0});n.head=u.head,n.jaw=u.jaw;for(const g of[-1,1])S(u.head,z(.1,1,4),t.plate,g*.3,.62,.22,-.4,0,g*.55),S(u.head,Bt(.025,.04,.7,5),t.dark,g*.18,.85,.1,.15,0,g*.2),S(u.head,Tt(.06,5,4),t.plateHot,g*.22,1.2,.12);const p=It(o,{x:-.78,y:.8,z:0,upper:1.05,lower:.9,r1:.2,r2:.15,r3:.1,mat:t.dark,endMat:t.dark,rot:[.3,0,-.55]}),m=It(o,{x:.78,y:.8,z:0,upper:1.05,lower:.9,r1:.2,r2:.15,r3:.1,mat:t.dark,endMat:t.dark,rot:[.3,0,.55]});for(const g of[p,m])Ee(g.end,t.claw,3,.1,.32,-.05,-.12);n.armL=p,n.armR=m;for(const g of[-1,1]){const f=It(a,{x:g*.38,y:-.1,z:0,upper:1.15,lower:1.05,r1:.17,r2:.13,r3:.08,mat:t.dark,endMat:t.dark,rot:[.2,0,g*.2]});Ee(f.end,t.claw,2,.09,.28,-.05,-.1),n[g<0?"legL":"legR"]=f}const v=Be(a,{count:6,length:.5,r:.18,taper:.82,mat:t.dark,x:0,y:0,z:.6,droop:-.18,spikes:!1});return n.tail=v.segs,n.chestGlow=S(o,Tt(.22,8,6),t.plateHot,0,.75,-.6),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.8}}function qx(i){const t=Ae(i),e=new $t,n={family:"kingcaesar",def:i,mats:t,root:e,baseHeight:9.2},s=Te(i.id),a=tt(e,0,3.6,0);n.pelvis=a,at(a,t.skin,0,0,0,1.2,.95,1,16,12);const o=tt(a,0,.55,0);n.torso=o,at(o,t.skin,0,1.05,0,1.42,1.45,1.08,18,14),at(o,t.belly,0,.95,-.66,.9,1,.45,12,8);for(let m=0;m<8;m++)S(o,z(.13+s()*.08,.5+s()*.4,4),t.plate,(s()-.5)*1.2,2.2-m*.26,.72,-.35,0,0,1,1,.45);cn(o,t,90,[1.15,1.85,.95,1.2],s,1.35);for(let m=0;m<12;m++){const v=m/12*Gt;S(o,z(.15,.85+s()*.4,4),t.dark,Math.cos(v)*1.1,2+Math.sin(v)*.55,.15+Math.sin(v)*.35,0,0,v)}const r=tt(o,0,2.25,-.25);n.neck=r,S(r,Bt(.42,.58,.7,9),t.skin,0,.22,-.1,-.4,0,0);const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.8,z:-.35,scale:1.08,snout:.92,crest:!0});n.head=l.head,n.jaw=l.jaw,S(l.head,z(.16,1.15,5),t.plate,0,.62,.3,-.55,0,0);for(const m of[-1,1])S(l.head,z(.2,.7,4),t.dark,m*.42,.5,.15,.1,0,m*.7),S(l.head,z(.09,.6,4),t.plateHot,m*.3,.72,.2,-.3,0,m*.4),S(l.head,ot(.2,.06,.4),t.plate,m*.3,.32,-.8);const c=It(o,{x:-1.35,y:1.75,z:0,upper:1.9,lower:1.75,r1:.45,r2:.36,r3:.27,mat:t.skin,endMat:t.dark,rot:[.2,0,-.18]}),h=It(o,{x:1.35,y:1.75,z:0,upper:1.9,lower:1.75,r1:.45,r2:.36,r3:.27,mat:t.skin,endMat:t.dark,rot:[.2,0,.18]});for(const[m,v]of[[c,-1],[h,1]])S(m.upper,z(.14,.8,4),t.plate,v*.3,-.9,.1,0,0,v*.65),S(m.end,ot(.42,.28,.45),t.dark,0,-.15,-.1),Ee(m.end,t.claw,3,.17,.4,-.24,-.2);n.armL=c,n.armR=h;const d=It(a,{x:-.75,y:-.18,z:0,upper:1.95,lower:1.75,r1:.48,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,-.06]}),u=It(a,{x:.75,y:-.18,z:0,upper:1.95,lower:1.75,r1:.48,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,.06]});for(const m of[d,u])S(m.end,ot(.72,.3,1),t.dark,0,-.14,-.28),Ee(m.end,t.claw,3,.2,.38,-.2,-.7);n.legL=d,n.legR=u;const p=Be(a,{count:7,length:.62,r:.4,taper:.86,mat:t.skin,plateMat:t.plate,plateScale:.7,x:0,y:0,z:1.15,droop:-.08});return n.tail=p.segs,S(p.tip,Tt(.32,8,6),t.dark,0,0,.2,0,0,0,1,1.4,1.2),n.chestGlow=S(o,Tt(.28,8,6),t.plateHot,0,.95,-1),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:9.2}}function Yx(i){const t=Ae(i),e=new $t,n={family:"jetjaguar",def:i,mats:t,root:e,baseHeight:8.6},s=tt(e,0,3.35,0);n.pelvis=s,at(s,t.metal,0,0,0,.92,.78,.86,16,12);const a=tt(s,0,.55,0);n.torso=a,at(a,t.metal,0,1,0,1.14,1.32,.82,18,14),S(a,ot(1.05,.85,.18),t.plateHot,0,1.25,-.7),S(a,ot(.55,.28,.14),t.plate,0,.78,-.78);for(let p=0;p<4;p++)S(a,ot(.9-p*.1,.06,.1),t.metalDark,0,.65+p*.26,-.72);for(const p of[-1,1])S(a,ot(.22,.9,.24),t.metalDark,p*1,1.3,0),S(a,Tt(.16,8,6),t.plateHot,p*1.02,1.85,-.1);const o=tt(a,0,1.55,.7);for(const p of[-1,1])S(o,Bt(.16,.2,.85,8),t.metalDark,p*.32,.1,0,0,0,p*.08),S(o,z(.2,.3,6),t.plateHot,p*.32,-.55,0,Math.PI,0,0);n.jet=o;const r=tt(a,0,2.05,-.15);n.neck=r,S(r,Bt(.24,.32,.55,8),t.metal,0,.2,-.05,-.2,0,0);const l=Re(r,{mat:t.metal,dark:t.metalDark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.62,z:-.1,scale:.88,snout:.85,mech:!0,glowMat:t.plateHot});n.head=l.head,n.jaw=l.jaw,S(l.head,z(.1,.85,4),t.plateHot,0,.62,.1,-.35,0,0),S(l.head,ot(.7,.1,.2),t.plateHot,0,.18,-.66);for(const p of[-1,1])S(l.head,ot(.14,.3,.22),t.metalDark,p*.5,.12,-.3);const c=It(a,{x:-1.06,y:1.72,z:0,upper:1.65,lower:1.5,r1:.34,r2:.26,r3:.19,mat:t.metal,endMat:t.metalDark,rot:[.08,0,-.12]}),h=It(a,{x:1.06,y:1.72,z:0,upper:1.65,lower:1.5,r1:.34,r2:.26,r3:.19,mat:t.metal,endMat:t.metalDark,rot:[.08,0,.12]});for(const[p,m]of[[c,-1],[h,1]])S(p.upper,Bt(.14,.14,.55,8),t.plateHot,0,-.5,.22,.15,0,0),S(p.end,ot(.36,.5,.38),t.metalDark,0,-.12,-.05),S(p.end,ot(.4,.12,.12),t.plateHot,0,-.08,-.26),Ee(p.end,t.claw,3,.14,.3,-.32,-.2);n.armL=c,n.armR=h;const d=It(s,{x:-.62,y:-.15,z:0,upper:1.9,lower:1.7,r1:.38,r2:.29,r3:.21,mat:t.metal,endMat:t.metalDark,rot:[.04,0,-.04]}),u=It(s,{x:.62,y:-.15,z:0,upper:1.9,lower:1.7,r1:.38,r2:.29,r3:.21,mat:t.metal,endMat:t.metalDark,rot:[.04,0,.04]});for(const p of[d,u])S(p.upper,Bt(.13,.13,.5,8),t.plateHot,0,-.55,.24,.15,0,0),S(p.end,ot(.52,.24,.85),t.metalDark,0,-.12,-.22);return n.legL=d,n.legR=u,n.tail=[],n.chestGlow=S(a,Tt(.22,8,6),t.plateHot,0,1.25,-.82,0,0,0,1.3,1,.4),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:8.6}}function $x(i){const t=Ae(i),e=new $t,n={family:"orga",def:i,mats:t,root:e,baseHeight:10.2},s=Te(i.id),a=tt(e,0,3.8,0);n.pelvis=a,at(a,t.skin,0,0,0,1.45,1.05,1.25,16,12);const o=tt(a,0,.6,0);n.torso=o,at(o,t.skin,0,1.1,0,1.6,1.7,1.3,18,14),at(o,t.belly,0,.95,-.78,1.05,1.15,.5,12,8);for(const m of[-1,1]){at(o,t.dark,m*1.3,2.15,0,.8,.75,.8,12,10),S(o,z(.16,.9,4),t.plate,m*1.4,2.8,.1,-.25,0,m*.55);for(let v=0;v<3;v++)S(o,Tt(.1+s()*.08,5,4),t.plateHot,m*(1+s()*.6),1.7+s()*.8,-.75)}for(let m=0;m<9;m++)S(o,z(.11,.5+s()*.7,4),t.plate,(s()-.5)*1.6,2.6-m*.2,.8,-.35,0,(s()-.5)*.6);const r=tt(o,0,2.75,-.1);n.neck=r,S(r,Bt(.5,.66,.8,9),t.skin,0,.25,-.1,-.35,0,0);const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.95,z:-.25,scale:1.2,snout:1.05,crest:!0});n.head=l.head,n.jaw=l.jaw,S(l.head,ot(.85,.14,.95),t.dark,0,.42,-.35);for(const m of[-1,1]){S(l.head,z(.09,.75,4),t.plate,m*.5,.55,.2,-.3,0,m*.6),S(l.head,Tt(.12,6,5),t.eye,m*.42,.16,-.7);for(let v=0;v<3;v++)S(l.jaw,z(.05,.3,4),t.teeth,m*(.3+v*.1),-.05,-.55-v*.06,.3,0,0)}const c=It(o,{x:-1.6,y:1.85,z:0,upper:2,lower:1.85,r1:.48,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.15,0,-.28]}),h=It(o,{x:1.6,y:1.85,z:0,upper:2,lower:1.85,r1:.48,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.15,0,.28]});for(const[m,v]of[[c,-1],[h,1]])S(m.upper,z(.13,.9,4),t.plate,v*.3,-.95,.1,0,0,v*.7),Ee(m.end,t.claw,3,.2,.55,-.25,-.3);n.armL=c,n.armR=h;const d=It(a,{x:-.85,y:-.2,z:0,upper:2,lower:1.8,r1:.5,r2:.4,r3:.3,mat:t.skin,endMat:t.dark,rot:[.05,0,-.06]}),u=It(a,{x:.85,y:-.2,z:0,upper:2,lower:1.8,r1:.5,r2:.4,r3:.3,mat:t.skin,endMat:t.dark,rot:[.05,0,.06]});for(const m of[d,u])S(m.end,ot(.8,.3,1.05),t.dark,0,-.14,-.3),Ee(m.end,t.claw,3,.22,.4,-.2,-.72);n.legL=d,n.legR=u;const p=Be(a,{count:7,length:.66,r:.46,taper:.87,mat:t.skin,plateMat:t.plate,plateScale:.8,x:0,y:0,z:1.25,droop:-.06});return n.tail=p.segs,n.chestGlow=S(o,Tt(.34,8,6),t.plateHot,0,1.1,-1.15,0,0,0,1.1,1.3,.5),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:10.2}}function Kx(i){const t=Ae(i),e=new $t,n={family:"megaguirus",def:i,mats:t,root:e,baseHeight:7.4};Te(i.id);const s=tt(e,0,3.3,0);n.pelvis=s,at(s,t.skin,0,0,0,.62,.62,.95,12,10);const a=tt(s,0,.05,-.1);n.torso=a,at(a,t.skin,0,.1,-.2,.55,.55,.8,12,10);const o=[];let r=tt(a,0,0,.7);for(let m=0;m<10;m++){const v=tt(r);v.rotation.x=m<3?.05:m<6?-.06:.06;const g=.34*Math.pow(.9,m);S(v,Bt(g*.9,g,.56,9),m%2?t.dark:t.skin,0,0,.28,Math.PI/2,0,0),S(v,z(g*.4,g*1.2,4),t.plate,0,g*.7,.18,-.3,0,0,1,1,.4);for(const f of[-1,1])S(v,z(g*.28,g*.8,4),t.plate,f*g*.7,g*.3,.16,0,0,f*1.1);o.push(v),r=tt(v,0,0,.56)}n.segments=o,n.tail=[],S(r,z(.09,1.15,5),t.plateHot,0,0,.45,Math.PI/2,0,0);for(let m=0;m<3;m++)S(r,z(.06,.4,4),t.dark,0,.12,.18+m*.12,-.2,0,0);const l=Ue(a,{side:-1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.3,y:.35,z:.1,baseRot:[-.9,.45,-.2],scallop:!1,fingers:3}),c=Ue(a,{side:1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.3,y:.35,z:.1,baseRot:[-.9,-.45,.2],scallop:!1,fingers:3}),h=Ue(a,{side:-1,span:4.6,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.28,y:.15,z:.38,baseRot:[-.7,.6,-.35],scallop:!1,fingers:3}),d=Ue(a,{side:1,span:4.6,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.28,y:.15,z:.38,baseRot:[-.7,-.6,.35],scallop:!1,fingers:3});n.wingL=l,n.wingR=c,n.wingL2=h,n.wingR2=d;const u=tt(a,0,.1,-.9);n.neck=u,S(u,Bt(.24,.32,.5,8),t.skin,0,.1,-.2,-.1,0,0);const p=Re(u,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.25,z:-.5,scale:.78,snout:.9,crest:!0});n.head=p.head,n.jaw=p.jaw,S(p.head,z(.08,.85,4),t.plateHot,0,.15,-1.15,-Math.PI/2.1,0,0);for(const m of[-1,1])S(p.head,Tt(.26,10,8),t.plateHot,m*.42,.22,-.45,0,0,0,1,1.2,1),S(p.head,Tt(.13,8,6),t.eye,m*.46,.24,-.62);for(let m=0;m<3;m++)for(const v of[-1,1]){const g=It(a,{x:v*.35,y:-.3,z:-.45+m*.3,upper:.85,lower:.7,r1:.1,r2:.08,r3:.05,mat:t.dark,endMat:t.dark,rot:[.3,0,v*(.6+m*.1)]});Ee(g.end,t.claw,2,.07,.24,-.05,-.1),n[`leg${v<0?"L":"R"}${m}`]=g}return n.legL=n.legL0,n.legR=n.legR0,n.chestGlow=S(a,Tt(.2,8,6),t.plateHot,0,.15,-.75),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:7.4}}function Zx(i){const t=Ae(i),e=new $t,n={family:"kumonga",def:i,mats:t,root:e,baseHeight:6.6},s=Te(i.id),a=tt(e,0,2.85,-.9);n.pelvis=a,at(a,t.skin,0,0,0,1,.78,1.15,14,10);const o=tt(a,0,.08,1.15);n.torso=o,at(o,t.skin,0,.25,.35,1.5,1.25,1.75,18,12),at(o,t.dark,0,.45,.35,1.42,1.12,1.6,16,10);for(let h=0;h<8;h++){const d=h/8*Gt;S(o,Tt(.12+s()*.08,6,5),t.plateHot,Math.cos(d)*.7,1.3+Math.sin(d)*.45,.3+Math.sin(d)*.6)}for(let h=0;h<10;h++)S(o,z(.07,.3+s()*.3,4),t.plate,(s()-.5)*2.2,.8,.2+s()*2.2,-.2,0,(s()-.5)*.5);const r=tt(a,0,.28,-1.05);n.neck=r;const l=Re(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.1,z:-.3,scale:.72,snout:.9,crest:!0});n.head=l.head,n.jaw=l.jaw;for(let h=0;h<4;h++)for(const d of[-1,1])S(l.head,Tt(.07+h%2*.02,5,4),t.eye,d*(.22+h*.1),.32+(h>1?.12:0),-.52+h%2*.12);for(const h of[-1,1])S(l.jaw,z(.08,.55,4),t.claw,h*.2,-.08,-.65,Math.PI,0,0);const c=[];for(let h=0;h<4;h++)for(const d of[-1,1]){const u=tt(a,d*.62,-.05,-.35+h*.42,0,0,d*(.5+h*.12)),p=It(u,{x:0,y:0,z:0,upper:1.7+h*.1,lower:1.5+h*.08,r1:.15,r2:.12,r3:.07,mat:t.skin,endMat:t.dark,rot:[0,0,d*-1]});S(p.upper,z(.06,.42,4),t.plate,d*.22,-.25,.08,0,0,d*.9),S(p.end,z(.05,.3,4),t.claw,0,-.1,.02,Math.PI,0,0),c.push({base:u,limb:p,side:d,index:h})}return n.legs=c,n.legL=c[0].limb,n.legR=c[1].limb,n.tail=[],n.chestGlow=S(a,Tt(.22,8,6),t.plateHot,0,-.1,-1),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:6.6}}function Jx(i){const t=Ae(i),e=new $t,n={family:"titanosaurus",def:i,mats:t,root:e,baseHeight:9.6};Te(i.id);const s=tt(e,0,3.7,0);n.pelvis=s,at(s,t.skin,0,0,0,1.3,.96,1.15,16,12);const a=tt(s,0,.55,-.15);n.torso=a,at(a,t.skin,0,.9,-.3,1.25,1.35,1,18,14),at(a,t.belly,0,.8,-1,.85,.95,.45,12,8);for(let p=0;p<9;p++){const m=.55+Math.sin(p/8*Math.PI)*1.15;S(a,z(.09,m,4),t.plate,0,1.9-p*.05,.55+p*.12-(p>4?(p-4)*.22:0),-.4,0,0,1,1,.35)}const o=tt(a,0,2.05,-.55);n.neck=o,S(o,Bt(.35,.5,.85,8),t.skin,0,.3,-.2,-.65,0,0);const r=Re(o,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.85,z:-.75,scale:1.02,snout:1.16,crest:!0});n.head=r.head,n.jaw=r.jaw,S(r.head,z(.18,1.15,5),t.plate,0,.6,.35,-.5,0,0,1,1,.5);for(const p of[-1,1]){S(r.head,z(.11,.85,4),t.plate,p*.42,.45,.25,-.4,0,p*.55);const m=tt(r.head,p*.55,.2,.15,0,0,p*.6);S(m,z(.22,.85,4),t.membrane,0,.25,0,0,0,0,1,1,.2)}const l=It(a,{x:-1.12,y:1.55,z:-.1,upper:1.25,lower:1.1,r1:.26,r2:.2,r3:.14,mat:t.skin,endMat:t.dark,rot:[.25,0,-.2]}),c=It(a,{x:1.12,y:1.55,z:-.1,upper:1.25,lower:1.1,r1:.26,r2:.2,r3:.14,mat:t.skin,endMat:t.dark,rot:[.25,0,.2]});for(const p of[l,c])Ee(p.end,t.claw,3,.14,.4,-.18,-.2);n.armL=l,n.armR=c;const h=It(s,{x:-.72,y:-.18,z:0,upper:2,lower:1.8,r1:.46,r2:.36,r3:.27,mat:t.skin,endMat:t.dark,rot:[.06,0,-.06]}),d=It(s,{x:.72,y:-.18,z:0,upper:2,lower:1.8,r1:.46,r2:.36,r3:.27,mat:t.skin,endMat:t.dark,rot:[.06,0,.06]});for(const p of[h,d])S(p.end,ot(.7,.3,1),t.dark,0,-.14,-.28),Ee(p.end,t.claw,3,.2,.4,-.2,-.7);n.legL=h,n.legR=d;const u=Be(s,{count:9,length:.68,r:.44,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.9,x:0,y:0,z:1.25,droop:-.04});n.tail=u.segs;for(let p=0;p<5;p++)S(u.segs[p],z(.07,.55,4),t.plate,0,.5,.2,-.3,0,0,1,1,.35);return S(u.tip,z(.12,.95,4),t.plate,0,0,.3,Math.PI/2.2,0,0,1,1,.4),n.chestGlow=S(a,Tt(.26,8,6),t.plateHot,0,.95,-1.2),n.glowParts=[n.chestGlow],{group:e,rig:n,baseHeight:9.6}}const jx={godzilla:L0,kong:_x,mecha:Sx,ghidorah:wx,rodan:Ex,mothra:Tx,shimo:Ax,scylla:Rx,tiamat:Cx,behemoth:Lx,methuselah:Px,muto:kx,skullcrawler:Dx,warbat:Ix,anguirus:Nx,baragon:Ux,destoroyah:Ox,gigan:Bx,megalon:Hx,hedorah:Gx,biollante:Vx,spacegodzilla:Wx,battra:Xx,kingcaesar:qx,jetjaguar:Yx,orga:$x,megaguirus:Kx,kumonga:Zx,titanosaurus:Jx};function Qx(i){const e=(jx[i.family]||L0)(i),n=new $t,s=e.group,a=i.height/e.baseHeight;s.scale.setScalar(a),n.add(s);const o=e.rig;o.def=i,o.scale=a,o.visual=s,o.outer=n,o.height=i.height,zx(o,i),xx(o);const r=new Eo(i.height*.55,i.height*.62,40),l=new $e({color:5227519,transparent:!0,opacity:.32,side:sn,depthWrite:!1,blending:hn}),c=new ut(r,l);return c.rotation.x=-Math.PI/2,c.position.y=.15,n.add(c),o.teamRing=c,o.teamRingMat=l,n.userData.monsterId=i.id,n.userData.rig=o,{group:n,rig:o,scale:a}}const Tn=[{id:"godzilla2014",name:"Godzilla 2014",short:"GODZILLA",era:"2014",family:"godzilla",tagline:"The King of the Monsters awakens.",bio:"A primordial apex predator, awakened by mankind's reckless tampering with nature. Broad, scarred and impossibly heavy, this Godzilla fights with raw mass and ancient instinct.",colors:{primary:4869447,secondary:2895659,accent:8226170,eye:16757854,glow:8378623},height:108,mass:9e4,speed:20,runSpeed:35,health:1250,stamina:100,attack:72,defense:82,speedStat:55,power:88,style:"scales",build:{bulk:1.12,plateScale:1,head:"broad",glow:.15,scars:!0},abilities:{light:"Claw Swipe",heavy:"Tail Slam",special:"Atomic Breath",grab:"Jaw Lock",roar:"Alpha Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:40,cooldown:9,range:290,color:9431039,secondary:3112191,desc:"A sustained torrent of nuclear plasma that burns through anything in its path.",beamDuration:4,beamWidth:2.1,beamTick:.11,beamDamage:.32,beamBuilding:2.4,beamSplashRadius:16,beamSplash:1.1,beamShake:.16,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzilla2019",name:"Godzilla 2019",short:"GODZILLA",era:"2019",family:"godzilla",tagline:"The alpha titan. The balance of nature.",bio:"Risen from the deep and crowned by the titans, this Godzilla is larger, more powerful and more aggressive. His dorsal plates burn with a hotter, brighter nuclear fire.",colors:{primary:4014400,secondary:2304039,accent:7240308,eye:16762477,glow:6737151},height:118,mass:99634,speed:21,runSpeed:37,health:1380,stamina:100,attack:80,defense:86,speedStat:58,power:94,style:"scales",build:{bulk:1.16,plateScale:1.18,head:"broad",glow:.28,scars:!1},abilities:{light:"Claw Swipe",heavy:"Tail Whip",special:"Atomic Breath",grab:"Jaw Lock",roar:"Alpha Call",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:44,cooldown:10,range:305,color:9431039,secondary:3112191,desc:"A colossal atomic torrent that floods the battlefield with nuclear fire.",beamDuration:4.15,beamWidth:2.15,beamTick:.105,beamDamage:.32,beamBuilding:2.5,beamSplashRadius:17,beamSplash:1.15,beamShake:.17,beamStatus:"burn"},combo:["light","heavy","light"]},{id:"godzilla2021",name:"Godzilla 2021",short:"GODZILLA",era:"2021",family:"godzilla",tagline:"A force of nature. An unstoppable will.",bio:"Scarred by war and driven by instinct, this Godzilla is a battle-hardened king. Every step shakes the earth; every breath cuts through steel and stone.",colors:{primary:3488572,secondary:1975333,accent:8162701,eye:16765562,glow:6279935},height:120,mass:102e3,speed:22,runSpeed:38,health:1420,stamina:105,attack:84,defense:87,speedStat:60,power:97,style:"scales",build:{bulk:1.18,plateScale:1.24,head:"broad",glow:.34,scars:!0},abilities:{light:"Claw Swipe",heavy:"Tail Slam",special:"Atomic Breath",grab:"Jaw Lock",roar:"King's Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:46,cooldown:9,range:320,color:10481407,secondary:3112191,desc:"Superheated atomic plasma, held on target until steel and stone give way.",beamDuration:4.3,beamWidth:2.25,beamTick:.105,beamDamage:.32,beamBuilding:2.6,beamSplashRadius:19,beamSplash:1.2,beamShake:.18,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaEvolved",name:"Godzilla Evolved",short:"EVOLVED",era:"2024",family:"godzilla",tagline:"Evolution perfected by nuclear fire.",bio:"A new form forged in the fires of Hollow Earth. Leaner, faster and charged with crimson energy, the Evolved King is the most dangerous Godzilla ever recorded.",colors:{primary:2895667,secondary:1448478,accent:9060178,eye:16730723,glow:16727416},height:124,mass:105e3,speed:25,runSpeed:43,health:1460,stamina:115,attack:92,defense:84,speedStat:70,power:100,style:"scales",build:{bulk:1.08,plateScale:1.38,head:"evolved",glow:.72,scars:!1,evolved:!0},abilities:{light:"Rending Claw",heavy:"Tail Cleave",special:"Spiral Breath",grab:"Jaw Lock",roar:"Evolution Roar",dodge:"Blink Step",jump:"Seismic Stomp"},special:{type:"beam",name:"Spiral Atomic Breath",damage:56,cooldown:12,range:350,color:16743080,secondary:11869183,desc:"A spiraling column of unstable nuclear energy that keeps boring through its target.",beamDuration:4.6,beamWidth:2.45,beamTick:.1,beamDamage:.33,beamBuilding:2.8,beamSplashRadius:22,beamSplash:1.3,beamShake:.22,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaInHell",name:"Godzilla in Hell",short:"IN HELL",era:"2015",family:"godzilla",tagline:"Damnation has a king.",bio:"Dragged into the infernal pit, the King of the Monsters clawed his way through every circle of Hell and came back charred in its fire. His hide is cracked basalt, his dorsal plates run molten, and his breath burns with the fury of the damned.",colors:{primary:1774610,secondary:591366,accent:4856850,eye:16742954,glow:16726538},height:126,mass:108e3,speed:23,runSpeed:40,health:1490,stamina:112,attack:94,defense:86,speedStat:64,power:101,style:"scales",build:{bulk:1.14,plateScale:1.5,head:"hell",glow:1,scars:!0,hell:!0},abilities:{light:"Hellclaw",heavy:"Infernal Tail",special:"Hellfire Breath",grab:"Abyssal Maw",roar:"Damnation Roar",dodge:"Cinder Step",jump:"Hell Drop"},special:{type:"beam",name:"Hellfire Breath",damage:58,cooldown:12,range:345,color:16742954,secondary:11538432,desc:"A roaring column of infernal plasma that scorches the earth and leaves only ash.",beamDuration:4.7,beamWidth:2.5,beamTick:.1,beamDamage:.34,beamBuilding:2.9,beamSplashRadius:23,beamSplash:1.35,beamShake:.24,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaMinusZero",name:"Godzilla Minus Zero",short:"MINUS ZERO",era:"2026",family:"godzilla",tagline:"Zero is not an option.",bio:"Two years after Japan was reduced to zero, the monster returned fully regenerated — larger, angrier and harder to kill than ever. This Godzilla regrows torn flesh mid-battle, charges its overgrown dorsal plates with atomic fire and unleashes a heat ray meant to end the world.",colors:{primary:3487027,secondary:1381653,accent:7171430,eye:16764778,glow:15267583},height:130,mass:112e3,speed:19,runSpeed:34,health:1520,stamina:106,attack:99,defense:84,speedStat:56,power:104,style:"scales",build:{bulk:1.08,plateScale:1.72,head:"minus",glow:.95,scars:!0,minus:!0,regen:2.6},abilities:{light:"Regenerating Claw",heavy:"Dorsal Tail",special:"Atomic Breath",grab:"Jaw Lock",roar:"Minus Zero Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:62,cooldown:12,range:365,color:15267583,secondary:4161023,desc:"An overcharged heat ray fed by every dorsal plate, hot enough to erase a city block.",beamDuration:5,beamWidth:2.6,beamTick:.09,beamDamage:.35,beamBuilding:3.1,beamSplashRadius:28,beamSplash:1.45,beamShake:.28,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"kong2017",name:"King Kong 2017",short:"KONG",era:"2017",family:"kong",tagline:"The king of Skull Island.",bio:"A titanic silverback raised in a world of monsters. Kong is fast, cunning and brutally strong, fighting with fists, grapples and a protector's fury.",colors:{primary:3812130,secondary:1906193,accent:7033408,eye:14266986,glow:16757086},height:96,mass:55e3,speed:28,runSpeed:48,health:1180,stamina:120,attack:78,defense:72,speedStat:78,power:86,style:"fur",build:{bulk:1.05,beard:.3,axe:!1,armor:!1,scars:!0},abilities:{light:"Hammer Fist",heavy:"Overhead Smash",special:"Ground Slam",grab:"Grapple",roar:"Island Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"shockwave",name:"Ground Slam",damage:36,cooldown:8,range:44,color:14133099,secondary:8015138,desc:"A thunderous two-fisted slam that buckles the earth."},combo:["light","light","heavy"]},{id:"kong2021",name:"King Kong 2021",short:"KONG",era:"2021",family:"kong",tagline:"The axe. The king. The challenger.",bio:"Older, scarred and armed with a battle-axe carved from a Godzilla dorsal plate, Kong is ready to challenge the throne of the titans.",colors:{primary:4404007,secondary:2365970,accent:8151113,eye:14728566,glow:16761446},height:112,mass:62e3,speed:29,runSpeed:50,health:1280,stamina:125,attack:86,defense:76,speedStat:80,power:92,style:"fur",build:{bulk:1.1,beard:.62,axe:!0,armor:!1,scars:!0},abilities:{light:"Axe Feint",heavy:"Axe Cleave",special:"Thunder Axe",grab:"Grapple",roar:"Kong Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"cleave",name:"Thunder Axe",damage:44,cooldown:10,range:40,color:16761963,secondary:16742958,desc:"A charged axe strike that detonates on impact."},combo:["light","heavy","heavy"]},{id:"kong2024",name:"King Kong 2024",short:"KONG",era:"2024",family:"kong",tagline:"The protector of Hollow Earth.",bio:"Armored, wiser and stronger than ever, Kong has become the guardian of a hidden world. His thunder-charged axe and battle gauntlet make him a match for any titan.",colors:{primary:4864043,secondary:2365971,accent:9071440,eye:16765562,glow:16765803},height:118,mass:68e3,speed:30,runSpeed:52,health:1340,stamina:130,attack:90,defense:82,speedStat:83,power:95,style:"fur",build:{bulk:1.15,beard:.72,axe:!0,armor:!0,scars:!0},abilities:{light:"Gauntlet Jab",heavy:"Axe Cleave",special:"Thunder Axe",grab:"Grapple",roar:"Hollow Earth Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"cleave",name:"Thunder Axe",damage:46,cooldown:10,range:42,color:16765803,secondary:16747054,desc:"A Hollow Earth-charged axe blow that tears through buildings."},combo:["light","heavy","heavy"]},{id:"mechagodzilla",name:"Mechagodzilla",short:"MECHAGODZILLA",era:"2021",family:"mecha",tagline:"The apex of human destruction.",bio:"A weapon built by humanity to kill gods. Faster and more precise than any living titan, Mechagodzilla is driven by a malevolent artificial intelligence.",colors:{primary:5988456,secondary:2303789,accent:10134445,eye:16723261,glow:16720435},height:116,mass:12e4,speed:26,runSpeed:46,health:1320,stamina:95,attack:89,defense:90,speedStat:72,power:93,style:"metal",build:{bulk:1,plateScale:1.1,head:"mech",glow:1,scars:!1,mech:!0},abilities:{light:"Piston Punch",heavy:"Rocket Kick",special:"Proton Scream",grab:"Tractor Grip",roar:"System Override",dodge:"Thruster Dash",jump:"Rocket Stomp"},special:{type:"beam",name:"Proton Scream",damage:40,cooldown:8,range:240,color:16730719,secondary:16715792,desc:"A red proton laser that cuts through anything in its path."},combo:["light","light","heavy"]},{id:"ghidorah",name:"King Ghidorah",short:"GHIDORAH",era:"2019",family:"ghidorah",tagline:"The golden death. The false king.",bio:"A three-headed hydra from beyond the stars. Ghidorah is a living extinction event, commanding storms and firing gravity beams from each of his three maws.",colors:{primary:10123826,secondary:4864536,accent:14203226,eye:16771466,glow:16765773},height:145,mass:141056,speed:24,runSpeed:42,health:1580,stamina:120,attack:95,defense:80,speedStat:66,power:100,style:"gold",build:{bulk:1,wingSpan:2.4,glow:.5,necks:3},abilities:{light:"Talon Rake",heavy:"Tail Lash",special:"Gravity Beams",grab:"Triple Bite",roar:"Titan Call",dodge:"Wing Gust",jump:"Wing Slam"},special:{type:"tripleBeam",name:"Gravity Beams",damage:52,cooldown:10,range:330,color:16769658,secondary:16757504,desc:"Three sustained gravity beams that hammer the target from all three heads.",beamDuration:4.4,beamWidth:1.75,beamTick:.11,beamDamage:.12,beamPerBeamTick:!0,beamBuilding:2.2,beamSplashRadius:20,beamSplash:1.2,beamShake:.2},combo:["light","heavy","light"]},{id:"rodan",name:"Rodan",short:"RODAN",era:"2019",family:"rodan",tagline:"The fire demon of the volcano.",bio:"A volcanic pterosaur whose wingbeats ignite the sky. Rodan is a living hurricane, dive-bombing foes in a trail of molten rock and ash.",colors:{primary:7220769,secondary:3347472,accent:12082235,eye:16757575,glow:16739118},height:76,mass:39e3,speed:36,runSpeed:62,health:980,stamina:135,attack:82,defense:62,speedStat:95,power:84,style:"scales",build:{bulk:.86,wingSpan:2.8,glow:.45,crest:!0},abilities:{light:"Beak Strike",heavy:"Wing Buffet",special:"Firestorm Dive",grab:"Talon Grab",roar:"Volcanic Screech",dodge:"Aerial Roll",jump:"Take Flight"},special:{type:"firestorm",name:"Firestorm Dive",damage:40,cooldown:9,range:80,color:16751165,secondary:16726784,desc:"A blazing dive that carpets the ground in fire."},combo:["light","light","heavy"]},{id:"mothra",name:"Mothra",short:"MOTHRA",era:"2019",family:"mothra",tagline:"The queen of the monsters.",bio:"A radiant guardian of life, Mothra fights with divine light and selfless courage. Her wings scatter healing scales and searing god rays across the battlefield.",colors:{primary:9075804,secondary:4011046,accent:16049832,eye:8388577,glow:8388577},height:62,mass:18e3,speed:34,runSpeed:58,health:900,stamina:145,attack:74,defense:60,speedStat:92,power:80,style:"fur",build:{bulk:.8,wingSpan:3.2,glow:.9,antennae:!0},abilities:{light:"Claw Flurry",heavy:"Wing Gale",special:"God Rays",grab:"Silk Bind",roar:"Queen's Song",dodge:"Scale Drift",jump:"Hover"},special:{type:"godrays",name:"God Rays",damage:30,cooldown:9,range:220,color:11075561,secondary:3790591,desc:"Piercing beams of divine light that sear titan flesh."},combo:["light","light","heavy"]},{id:"shimo",name:"Shimo",short:"SHIMO",era:"2024",family:"shimo",tagline:"The first titan. The ice age made flesh.",bio:"An ancient quadruped titan whose breath can freeze continents. Shimo is slow to anger and utterly relentless once roused, armored in glacial crystal.",colors:{primary:10467528,secondary:5400698,accent:15005695,eye:10481919,glow:7068927},height:94,mass:13e4,speed:18,runSpeed:32,health:1520,stamina:110,attack:84,defense:95,speedStat:50,power:96,style:"ice",build:{bulk:1.3,spikes:1.3,glow:.6},abilities:{light:"Crystal Ram",heavy:"Glacial Tail",special:"Absolute Zero",grab:"Frost Bite",roar:"Ancient Call",dodge:"Ice Slide",jump:"Glacier Stomp"},special:{type:"freezeBeam",name:"Absolute Zero Breath",damage:34,cooldown:9,range:220,color:12449535,secondary:5228799,desc:"A beam of absolute cold that freezes everything it touches."},combo:["light","heavy","light"]},{id:"scylla",name:"Scylla",short:"SCYLLA",era:"2019",family:"scylla",tagline:"The many-legged terror of the deep.",bio:"A colossal arachnid titan with a nest of writhing tentacles. Scylla poisons the earth and drains the life from everything in her path.",colors:{primary:4865362,secondary:2234921,accent:9202336,eye:12815359,glow:11623679},height:82,mass:72e3,speed:25,runSpeed:40,health:1080,stamina:115,attack:80,defense:74,speedStat:72,power:83,style:"scales",build:{bulk:1.1,legs:8,glow:.5},abilities:{light:"Leg Skewer",heavy:"Tentacle Slam",special:"Acid Spray",grab:"Tentacle Coil",roar:"Chitin Screech",dodge:"Skitter",jump:"Leg Launch"},special:{type:"acid",name:"Acid Spray",damage:32,cooldown:8,range:70,color:14090078,secondary:8257326,desc:"A corrosive spray that melts steel and stone."},combo:["light","light","heavy"]},{id:"tiamat",name:"Tiamat",short:"TIAMAT",era:"2021",family:"tiamat",tagline:"The serpent beneath the waves.",bio:"A colossal sea serpent that coils through sunken temples and storm-tossed waters. Tiamat strikes with blinding speed and crushing constriction.",colors:{primary:2378328,secondary:1059379,accent:5151912,eye:8388584,glow:3991762},height:86,mass:76e3,speed:31,runSpeed:48,health:1120,stamina:125,attack:83,defense:70,speedStat:84,power:86,style:"scales",build:{bulk:.95,fins:1.2,glow:.4},abilities:{light:"Fang Lunge",heavy:"Coil Slam",special:"Abyssal Torrent",grab:"Constrict",roar:"Abyss Roar",dodge:"Wave Slip",jump:"Breach"},special:{type:"beam",name:"Abyssal Torrent",damage:37,cooldown:9,range:235,color:8388592,secondary:43208,desc:"A pressurized jet of abyssal water that punches through concrete."},combo:["light","heavy","light"]},{id:"behemoth",name:"Behemoth",short:"BEHEMOTH",era:"2019",family:"behemoth",tagline:"The mountain that walks.",bio:"A living landslide of muscle, fur and crystal. Behemoth tears through the earth with tusks the size of buildings and a roar that cracks bedrock.",colors:{primary:5916209,secondary:2957592,accent:10193506,eye:16757575,glow:8257487},height:108,mass:86e3,speed:19,runSpeed:33,health:1520,stamina:118,attack:84,defense:94,speedStat:48,power:91,style:"fur",build:{bulk:1.34,beard:.9,tusks:1.25,crystal:1.1,glow:.38,scars:!0},abilities:{light:"Tusk Gore",heavy:"Mountain Slam",special:"Tundra Quake",grab:"Crushing Embrace",roar:"Bedrock Bellow",dodge:"Earth Shrug",jump:"Glacier Stomp"},special:{type:"shockwave",name:"Tundra Quake",damage:46,cooldown:9,range:66,color:8257487,secondary:3051380,desc:"A seismic hammer that lifts the battlefield and shatters everything nearby."},combo:["light","heavy","light"]},{id:"methuselah",name:"Methuselah",short:"METHUSELAH",era:"2019",family:"methuselah",tagline:"A mountain range with a heartbeat.",bio:"The oldest living fortress. Methuselah carries an entire ecosystem on a shell of stone and root, and grinds armies to dust beneath it.",colors:{primary:6118218,secondary:2828834,accent:9411448,eye:16765562,glow:10354570},height:116,mass:168e3,speed:14,runSpeed:26,health:1760,stamina:130,attack:78,defense:100,speedStat:40,power:93,style:"scales",build:{bulk:1.5,shell:1.35,moss:!0,glow:.3},abilities:{light:"Stone Ram",heavy:"Shell Crush",special:"Cataclysm Shell",grab:"Root Bind",roar:"Epoch Call",dodge:"Tectonic Shift",jump:"Mountain Fall"},special:{type:"pulse",name:"Cataclysm Shell",damage:44,cooldown:10,range:74,color:10354570,secondary:4028994,desc:"The shell splits open and releases a radial shockwave of ancient seismic force."},combo:["light","heavy","heavy"]},{id:"muto",name:"MUTO",short:"MUTO",era:"2014",family:"muto",tagline:"The parasite that feeds on gods.",bio:"A nightmare of chitin and needle-limbs. The MUTO drains nuclear energy from titans and cities alike, moving in bursts too fast for the eye.",colors:{primary:4011056,secondary:1578002,accent:9062966,eye:16735037,glow:16727342},height:92,mass:62e3,speed:31,runSpeed:54,health:1060,stamina:132,attack:84,defense:64,speedStat:84,power:86,style:"scales",build:{bulk:.82,legs:4,claws:1.4,glow:.65,insect:!0},abilities:{light:"Needle Rake",heavy:"Wing Spike",special:"EMP Burst",grab:"Energy Drain",roar:"Chitin Screech",dodge:"Skitter Dash",jump:"Hive Leap"},special:{type:"pulse",name:"EMP Burst",damage:38,cooldown:8,range:70,color:16738877,secondary:8003071,desc:"A radial electromagnetic detonation that fries circuitry and titan nerves."},combo:["light","light","heavy"]},{id:"skullcrawler",name:"Skullcrawler",short:"SKULLCRAWLER",era:"2017",family:"skullcrawler",tagline:"The hunger beneath the island.",bio:"A burrowing horror with a skull too large for its body. Skullcrawlers hunt in packs, stripping carcasses and cities down to the bone.",colors:{primary:7037522,secondary:3025443,accent:12167557,eye:16765803,glow:16756782},height:74,mass:42e3,speed:35,runSpeed:60,health:980,stamina:138,attack:87,defense:60,speedStat:90,power:83,style:"scales",build:{bulk:.88,skull:1.5,tail:1.25,glow:.34,burrower:!0},abilities:{light:"Bone Bite",heavy:"Skull Charge",special:"Bonebreaker Rush",grab:"Devour",roar:"Hollow Screech",dodge:"Burrow Slip",jump:"Pounce"},special:{type:"cleave",name:"Bonebreaker Rush",damage:40,cooldown:8,range:54,color:16756782,secondary:9063698,desc:"A low, unstoppable charge that tears through foundations and bone."},combo:["light","light","heavy"]},{id:"warbat",name:"Warbat",short:"WARBAT",era:"2021",family:"warbat",tagline:"The serpent of the storm canopy.",bio:"A winged constrictor that rides hurricane winds and strikes from above. Its venom burns like acid and its coils can crush a titan's ribs.",colors:{primary:4861272,secondary:2167595,accent:10968271,eye:16743167,glow:13917439},height:88,mass:46e3,speed:33,runSpeed:56,health:1040,stamina:140,attack:81,defense:63,speedStat:87,power:85,style:"scales",build:{bulk:.86,wingSpan:2.6,coils:1.2,glow:.55,venom:!0},abilities:{light:"Fang Lunge",heavy:"Coil Whip",special:"Venom Gale",grab:"Constrict",roar:"Storm Shriek",dodge:"Wing Slip",jump:"Sky Drop"},special:{type:"firestorm",name:"Venom Gale",damage:39,cooldown:9,range:82,color:13917439,secondary:6036106,desc:"A hurricane of corrosive venom that strips armor and scorches the ground."},combo:["light","heavy","light"]},{id:"anguirus",name:"Anguirus",short:"ANGUIRUS",era:"1955",family:"anguirus",tagline:"The spiked guardian of the old world.",bio:"A loyal and stubborn war beast wrapped in a shell of interlocking spikes. Anguirus rolls into a living cannonball and bowls through entire city blocks.",colors:{primary:5200440,secondary:2435864,accent:10201706,eye:16765803,glow:16756782},height:80,mass:74e3,speed:23,runSpeed:38,health:1420,stamina:120,attack:78,defense:99,speedStat:54,power:88,style:"scales",build:{bulk:1.28,shell:1.5,spikes:1.6,glow:.28,clubTail:!0},abilities:{light:"Spike Ram",heavy:"Club Tail",special:"Spike Ball",grab:"Shell Lock",roar:"Guardian Roar",dodge:"Shell Roll",jump:"Spike Drop"},special:{type:"shockwave",name:"Spike Ball",damage:42,cooldown:9,range:58,color:16756782,secondary:7035418,desc:"Anguirus curls into a spiked wrecking ball and detonates the ground on impact."},combo:["light","heavy","light"]},{id:"baragon",name:"Baragon",short:"BARAGON",era:"1965",family:"baragon",tagline:"The horn that splits the earth.",bio:"A burrowing kaiju with a furnace in its chest. Baragon erupts from below in a spray of magma, then vanishes before the smoke clears.",colors:{primary:7028014,secondary:3020562,accent:11889219,eye:16764779,glow:16734751},height:70,mass:38e3,speed:30,runSpeed:52,health:960,stamina:136,attack:79,defense:67,speedStat:82,power:81,style:"scales",build:{bulk:1,horn:1.2,ears:1.4,glow:.62,burrower:!0},abilities:{light:"Horn Gore",heavy:"Magma Claw",special:"Magma Burrow",grab:"Burrow Drag",roar:"Furnace Roar",dodge:"Tunnel Dash",jump:"Eruption Leap"},special:{type:"firestorm",name:"Magma Burrow",damage:36,cooldown:8,range:68,color:16734751,secondary:9051392,desc:"Baragon tunnels beneath the target and erupts in a ring of molten rock."},combo:["light","light","heavy"]},{id:"destoroyah",name:"Destoroyah",short:"DESTOROYAH",era:"1995",family:"destoroyah",tagline:"The oxygen destroyer made flesh.",bio:"A demon of micro-oxygen and rage. Destoroyah is the final predator, a winged executioner whose ray unmakes matter at the molecular level.",colors:{primary:4854808,secondary:1837066,accent:11743548,eye:16722493,glow:16719677},height:132,mass:112e3,speed:28,runSpeed:46,health:1540,stamina:124,attack:97,defense:82,speedStat:72,power:100,style:"scales",build:{bulk:1.08,wingSpan:2.2,horn:1.5,glow:.9,demon:!0},abilities:{light:"Claw Reap",heavy:"Tail Guillotine",special:"Micro-Oxygen Ray",grab:"Oxygen Grip",roar:"Destroyer Scream",dodge:"Wing Flick",jump:"Hell Drop"},special:{type:"beam",name:"Micro-Oxygen Ray",damage:50,cooldown:11,range:310,color:16730730,secondary:9044016,desc:"A screaming beam of micro-oxygen that disintegrates steel, stone and flesh.",beamDuration:4.2,beamWidth:2,beamTick:.105,beamDamage:.31,beamBuilding:2.7,beamSplashRadius:18,beamSplash:1.25,beamShake:.2,beamStatus:"burn"},combo:["light","heavy","light"]},{id:"gigan",name:"Gigan",short:"GIGAN",era:"1972",family:"gigan",role:"CYBER ASSASSIN",tagline:"A killing machine from the stars.",bio:"A cyborg raptor with a buzzsaw in its chest and hooks for hands. Gigan was built by a dying alien empire to carve the King of the Monsters into trophies. Every joint is a weapon; every scream is a targeting lock.",colors:{primary:4876922,secondary:1911859,accent:12113120,eye:16726843,glow:16730670},height:122,mass:1e5,speed:27,runSpeed:47,health:1360,stamina:110,attack:90,defense:82,speedStat:82,power:94,style:"metal",build:{bulk:1,wingSpan:2,glow:1,saw:!0,hook:!0,cyborg:!0},abilities:{light:"Hook Slash",heavy:"Buzzsaw Rush",special:"Gigan Storm",grab:"Talon Lock",roar:"Cyber Scream",dodge:"Thruster Cut",jump:"Blade Drop"},special:{type:"sawStorm",name:"Gigan Storm",damage:50,cooldown:10,range:96,color:16730670,secondary:10479871,desc:"Gigan redlines its chest saw and becomes a whirling storm of hooks, blades and rocket exhaust.",duration:1.15,fx:"saw",anim:"spin"},combo:["light","light","heavy"],attackStyle:{light:"hook",heavy:"saw"}},{id:"megalon",name:"Megalon",short:"MEGALON",era:"1973",family:"megalon",role:"SEATOPIAN JUGGERNAUT",tagline:"The drill that splits continents.",bio:"The guardian insect of Seatopia. Megalon burrows through bedrock with drill hands, spits napalm from its mouth and can bring a skyline down by simply surfacing beneath it.",colors:{primary:4151850,secondary:1713168,accent:9420618,eye:16765770,glow:16753183},height:112,mass:96e3,speed:22,runSpeed:38,health:1480,stamina:122,attack:88,defense:93,speedStat:55,power:95,style:"chitin",build:{bulk:1.24,horn:1.5,drills:!0,wings:!0,glow:.55},abilities:{light:"Drill Jab",heavy:"Beetle Slam",special:"Drill Quake",grab:"Drill Lock",roar:"Napalm Screech",dodge:"Burrow Skin",jump:"Mole Leap"},special:{type:"drillRush",name:"Drill Quake",damage:54,cooldown:10,range:128,color:16753183,secondary:8257374,desc:"Megalon locks both drills forward and tunnels through the battlefield, erupting beneath the target.",duration:.95,fx:"drill",anim:"dash"},combo:["light","heavy","heavy"],attackStyle:{light:"drill",heavy:"smash"}},{id:"hedorah",name:"Hedorah",short:"HEDORAH",era:"1971",family:"hedorah",role:"BIOHAZARD APEX",tagline:"Pollution with a pulse.",bio:"A sentient spill of industrial poison. Hedorah shifts between sludge, gas and acid, reforming around every wound and drowning entire districts in toxic rain.",colors:{primary:4016670,secondary:1382922,accent:10338106,eye:16726815,glow:10354478},height:104,mass:88e3,speed:18,runSpeed:30,health:1560,stamina:132,attack:82,defense:96,speedStat:42,power:90,style:"sludge",build:{bulk:1.38,sludge:!0,glow:.8},abilities:{light:"Sludge Whip",heavy:"Toxic Collapse",special:"Smog Storm",grab:"Engulf",roar:"Smog Cough",dodge:"Sludge Slip",jump:"Toxic Geyser"},special:{type:"toxicRain",name:"Smog Storm",damage:46,cooldown:10,range:190,color:10354478,secondary:3824144,desc:"Hedorah vents a rolling cloud of acid rain that eats through armor, concrete and flesh.",duration:1.8,fx:"acid",anim:"storm"},combo:["light","light","heavy"],attackStyle:{light:"sludge",heavy:"collapse"}},{id:"biollante",name:"Biollante",short:"BIOLLANTE",era:"1989",family:"biollante",role:"GENETIC HYDRA",tagline:"A rose grown from a god.",bio:"A fusion of Godzilla cells, human grief and a rose. Biollante is a cathedral of vines and teeth, splitting the earth with roots and drowning cities in glowing spores.",colors:{primary:4155957,secondary:1714710,accent:10477674,eye:16765803,glow:9109354},height:132,mass:115e3,speed:16,runSpeed:28,health:1620,stamina:138,attack:86,defense:90,speedStat:40,power:94,style:"plant",build:{bulk:1.42,vines:!0,flower:!0,glow:.6},abilities:{light:"Vine Lash",heavy:"Root Crush",special:"Spore Storm",grab:"Thorn Coil",roar:"Rose Requiem",dodge:"Petal Drift",jump:"Root Eruption"},special:{type:"sporeStorm",name:"Spore Storm",damage:48,cooldown:11,range:205,color:9109354,secondary:13041485,desc:"Biollante blooms. A hurricane of radioactive spores and lashing roots blankets the target zone.",duration:1.9,fx:"spore",anim:"storm"},combo:["light","heavy","light"],attackStyle:{light:"vine",heavy:"root"}},{id:"spacegodzilla",name:"SpaceGodzilla",short:"SPACE GODZILLA",era:"1994",family:"spacegodzilla",role:"COSMIC TYRANT",tagline:"A god from the dark between stars.",bio:"A crystalline copy of Godzilla, born in a black hole and fed by dying stars. SpaceGodzilla grows gravity crystals from its shoulders and fires a corona beam that bends light around its target.",colors:{primary:2899306,secondary:1055283,accent:9426175,eye:16730836,glow:16730836},height:138,mass:12e4,speed:24,runSpeed:40,health:1580,stamina:122,attack:96,defense:86,speedStat:68,power:102,style:"crystal",build:{bulk:1.06,plateScale:1.42,crystals:!0,glow:.95},abilities:{light:"Crystal Claw",heavy:"Gravity Tail",special:"Corona Beam",grab:"Gravity Grip",roar:"Cosmic Roar",dodge:"Phase Shift",jump:"Crystal Drop"},special:{type:"beam",name:"Corona Beam",damage:54,cooldown:11,range:342,color:16730836,secondary:8007167,desc:"A screaming corona of stellar plasma that bends around cover and burns through titan armor.",beamDuration:4.2,beamWidth:2.2,beamTick:.1,beamDamage:.33,beamBuilding:2.7,beamSplashRadius:22,beamSplash:1.3,beamShake:.22,beamStatus:"burn",fx:"crystal",anim:"breath"},combo:["light","heavy","light"],attackStyle:{light:"crystal",heavy:"tail"}},{id:"battra",name:"Battra",short:"BATTRA",era:"1992",family:"battra",role:"SHADOW GUARDIAN",tagline:"The dark half of the earth.",bio:"Mothra’s shadow. Battra is a black-winged exterminator who believes humanity is a plague. Its prism beam scatters into killing light and its wing scythes shear through steel.",colors:{primary:2759226,secondary:853780,accent:10115839,eye:16723550,glow:12868351},height:88,mass:36e3,speed:34,runSpeed:60,health:1060,stamina:142,attack:85,defense:66,speedStat:91,power:88,style:"chitin",build:{bulk:.84,wingSpan:3.4,glow:.85,horns:!0},abilities:{light:"Dark Claw",heavy:"Wing Scythe",special:"Prism Beam",grab:"Shadow Silk",roar:"Eclipse Screech",dodge:"Night Roll",jump:"Dark Lift"},special:{type:"prismBeam",name:"Prism Beam",damage:44,cooldown:9,range:302,color:12868351,secondary:8007167,desc:"A triplicate prismatic lance that splits into three burning rays and scours the horizon.",beamDuration:3.5,beamWidth:1.25,beamTick:.1,beamDamage:.2,beamBuilding:2.2,beamSplashRadius:15,beamSplash:1.1,beamShake:.16,beamStatus:"shock",fx:"crystal",anim:"breath"},combo:["light","light","heavy"],attackStyle:{light:"claw",heavy:"wing"}},{id:"kingcaesar",name:"King Caesar",short:"KING CAESAR",era:"1974",family:"kingcaesar",role:"STONE PROTECTOR",tagline:"The guardian who sleeps in the cliff.",bio:"An ancient shisa carved from living stone. King Caesar wakes only when the world calls, and his sonic roar can turn a charging titan inside out.",colors:{primary:9071162,secondary:3811862,accent:14729338,eye:16765803,glow:16756782},height:112,mass:9e4,speed:24,runSpeed:40,health:1500,stamina:120,attack:86,defense:95,speedStat:62,power:92,style:"stone",build:{bulk:1.22,mane:!0,stone:!0,glow:.5},abilities:{light:"Stone Fist",heavy:"Guardian Slam",special:"Sonic Roar",grab:"Stone Lock",roar:"Awakening Roar",dodge:"Statue Shift",jump:"Cliff Drop"},special:{type:"sonicWave",name:"Sonic Roar",damage:45,cooldown:9,range:195,color:16756782,secondary:16773544,desc:"King Caesar’s awakened roar becomes a wall of sound that cracks stone and hurls titans backward.",duration:1.3,fx:"sonic",anim:"sonic"},combo:["light","heavy","heavy"],attackStyle:{light:"fist",heavy:"smash"}},{id:"jetjaguar",name:"Jet Jaguar",short:"JET JAGUAR",era:"1973",family:"jetjaguar",role:"ROBOT CHAMPION",tagline:"Built to fight. Programmed to win.",bio:"A red-and-silver robot hero who grew a conscience and a rocket pack. Jet Jaguar fights with piston punches, thruster kicks and a jet strike that hits like a meteor.",colors:{primary:14211288,secondary:2763306,accent:16726570,eye:8378623,glow:5227519},height:100,mass:8e4,speed:32,runSpeed:56,health:1280,stamina:128,attack:84,defense:84,speedStat:89,power:90,style:"metal",build:{bulk:.96,mech:!0,jet:!0,glow:.7},abilities:{light:"Jet Punch",heavy:"Rocket Kick",special:"Jet Strike",grab:"Piston Lock",roar:"Justice Signal",dodge:"Thruster Dash",jump:"Boost Jump"},special:{type:"jetStrike",name:"Jet Strike",damage:48,cooldown:9,range:150,color:5227519,secondary:16726570,desc:"Jet Jaguar ignites its boosters and crosses the battlefield in a single burning punch.",duration:.8,fx:"jet",anim:"dash"},combo:["light","light","heavy"],attackStyle:{light:"piston",heavy:"kick"}},{id:"orga",name:"Orga",short:"ORGA",era:"1999",family:"orga",role:"MILLENNIAL INVADER",tagline:"An empty god looking for a body.",bio:"A hive-mind alien that tried to become Godzilla by swallowing him whole. Orga is a wall of muscle and teeth with a maw that opens like a bear trap and a hunger that never ends.",colors:{primary:4872778,secondary:1712154,accent:9085050,eye:16726815,glow:8257418},height:120,mass:108e3,speed:23,runSpeed:40,health:1480,stamina:118,attack:92,defense:85,speedStat:64,power:97,style:"scales",build:{bulk:1.24,maw:!0,shoulder:1.2,glow:.65},abilities:{light:"Claw Sweep",heavy:"Maw Crush",special:"Energy Drain",grab:"Swallow",roar:"Hive Scream",dodge:"Biomass Shift",jump:"Crushing Drop"},special:{type:"energyDrain",name:"Energy Drain",damage:50,cooldown:10,range:128,color:8257418,secondary:3051380,desc:"Orga unhinges its maw and drinks the target’s energy, healing its own biomass as it feeds.",duration:1.4,fx:"drain",anim:"drain",heal:90},combo:["light","heavy","light"],attackStyle:{light:"claw",heavy:"smash"}},{id:"megaguirus",name:"Megaguirus",short:"MEGAGUIRUS",era:"2000",family:"megaguirus",role:"SWARM QUEEN",tagline:"The sky belongs to the swarm.",bio:"A prehistoric dragonfly queen revived by dimensional energy. Megaguirus moves in blurring bursts, drains heat with her stinger and commands a cloud of razor-winged drones.",colors:{primary:2771530,secondary:858650,accent:7001288,eye:16726890,glow:3991762},height:88,mass:42e3,speed:38,runSpeed:66,health:1020,stamina:146,attack:86,defense:64,speedStat:95,power:86,style:"chitin",build:{bulk:.82,wingSpan:3,tail:1.35,glow:.75},abilities:{light:"Needle Jab",heavy:"Wing Slash",special:"Swarm",grab:"Stinger Drain",roar:"Swarm Call",dodge:"Blur Wing",jump:"Sky Pounce"},special:{type:"swarm",name:"Swarm",damage:42,cooldown:9,range:190,color:3991762,secondary:8007167,desc:"Megaguirus releases a shrieking swarm of energy-charged drones that converge on the target.",beamDuration:2.2,beamWidth:.55,beamTick:.12,beamDamage:.16,beamBuilding:1.2,beamSplashRadius:8,beamSplash:.7,beamShake:.08,beamStatus:"shock",fx:"swarm",anim:"summon"},combo:["light","light","heavy"],attackStyle:{light:"needle",heavy:"wing"}},{id:"kumonga",name:"Kumonga",short:"KUMONGA",era:"1967",family:"kumonga",role:"WEB HUNTRESS",tagline:"The valley’s patient death.",bio:"A canyon spider the size of a temple. Kumonga spins cables strong enough to hold a titan and injects venom through legs that move faster than the eye can track.",colors:{primary:5917226,secondary:2365965,accent:12098138,eye:16726815,glow:13041485},height:92,mass:65e3,speed:26,runSpeed:46,health:1180,stamina:128,attack:84,defense:82,speedStat:77,power:88,style:"chitin",build:{bulk:1.1,legs:8,spider:!0,glow:.55},abilities:{light:"Leg Pierce",heavy:"Web Slam",special:"Web Shot",grab:"Silk Cocoon",roar:"Valley Screech",dodge:"Skitter",jump:"Web Leap"},special:{type:"webShot",name:"Web Shot",damage:38,cooldown:8,range:225,color:13041485,secondary:14211232,desc:"A high-pressure cable of venom-soaked silk that pins the target in place and burns through its hide.",beamDuration:2,beamWidth:.9,beamTick:.14,beamDamage:.2,beamBuilding:1.5,beamSplashRadius:10,beamSplash:.8,beamShake:.1,beamStatus:"acid",fx:"web",anim:"spit"},combo:["light","light","heavy"],attackStyle:{light:"needle",heavy:"smash"}},{id:"titanosaurus",name:"Titanosaurus",short:"TITANOSAURUS",era:"1975",family:"titanosaurus",role:"ABYSSAL COLOSSUS",tagline:"The sea remembers its king.",bio:"A deep-water theropod with a finned crest and a voice that turns water to foam. Titanosaurus can flatten a harbor with one tail stroke and sing hurricanes into existence.",colors:{primary:3824234,secondary:1451566,accent:6992068,eye:16765803,glow:3991762},height:114,mass:98e3,speed:25,runSpeed:42,health:1420,stamina:124,attack:84,defense:90,speedStat:66,power:92,style:"scales",build:{bulk:1.16,fins:1.7,crest:!0,glow:.45},abilities:{light:"Claw Rake",heavy:"Tidal Tail",special:"Sonic Torrent",grab:"Undertow",roar:"Abyss Song",dodge:"Wave Slip",jump:"Tidal Leap"},special:{type:"sonicTorrent",name:"Sonic Torrent",damage:45,cooldown:9,range:265,color:3991762,secondary:8378623,desc:"Titanosaurus focuses its abyssal song into a drilling cone of pressure and concussive sound.",beamDuration:3.6,beamWidth:1.9,beamTick:.1,beamDamage:.26,beamBuilding:2.3,beamSplashRadius:16,beamSplash:1.1,beamShake:.19,beamStatus:"shock",fx:"sonic",anim:"sonic"},combo:["light","heavy","light"],attackStyle:{light:"claw",heavy:"tail"}}],tv={godzilla:{light:"claw",heavy:"tail"},kong:{light:"fist",heavy:"smash"},mecha:{light:"piston",heavy:"kick"},ghidorah:{light:"talon",heavy:"tailLash"},rodan:{light:"beak",heavy:"wing"},mothra:{light:"claw",heavy:"wing"},shimo:{light:"ram",heavy:"tail"},scylla:{light:"needle",heavy:"smash"},tiamat:{light:"fang",heavy:"tail"},behemoth:{light:"tusk",heavy:"smash"},methuselah:{light:"ram",heavy:"smash"},muto:{light:"needle",heavy:"wing"},skullcrawler:{light:"bite",heavy:"charge"},warbat:{light:"fang",heavy:"wing"},anguirus:{light:"ram",heavy:"tail"},baragon:{light:"horn",heavy:"claw"},destoroyah:{light:"claw",heavy:"tail"}},ev={godzilla:"breath",kong:"slam",mecha:"breath",ghidorah:"breath",rodan:"dive",mothra:"rays",shimo:"breath",scylla:"spray",tiamat:"breath",behemoth:"quake",methuselah:"pulse",muto:"pulse",skullcrawler:"rush",warbat:"storm",anguirus:"roll",baragon:"burrow",destoroyah:"breath"},nv={beam:"beam",tripleBeam:"beam",freezeBeam:"ice",godrays:"light",firestorm:"fire",shockwave:"quake",pulse:"pulse",cleave:"blade",acid:"acid"},iv={godzilla:"ALPHA PREDATOR",kong:"TITAN BRAWLER",mecha:"APEX WEAPON",ghidorah:"EXTINCTION EVENT",rodan:"VOLCANIC STRIKER",mothra:"DIVINE GUARDIAN",shimo:"GLACIAL ANCESTOR",scylla:"DEEP HORROR",tiamat:"ABYSSAL SERPENT",behemoth:"LIVING LANDSLIDE",methuselah:"WALKING FORTRESS",muto:"PARASITE APEX",skullcrawler:"BURROW HUNTER",warbat:"STORM SERPENT",anguirus:"SPIKED GUARDIAN",baragon:"MAGMA BURROWER",destoroyah:"OXYGEN DEMON"};for(const i of Tn)i.attackStyle??=tv[i.family]||{light:"claw",heavy:"smash"},i.role??=iv[i.family]||"TITAN",i.special.anim??=ev[i.family]||"burst",i.special.fx??=nv[i.special.type]||"impact",i.build??={},i.build.detail??=1;const sv=Object.fromEntries(Tn.map(i=>[i.id,i])),xr=[5227519,16731486,16765773,9109370],vr=["ALPHA","OMEGA","GAMMA","DELTA"];function Ri(i){return sv[i]||Tn[0]}const pl=Math.PI*2,nn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ei=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),av=new Set(["beam","tripleBeam","freezeBeam","godrays","prismBeam","swarm","webShot","sonicTorrent"]),Bl=i=>av.has(i?.type),ov=i=>i?.beamDuration??i?.duration??(Bl(i)?1.8:1.15),rv={claw:{light:{dur:.94,range:1,arc:1.1,damage:1.05,force:.95},heavy:{dur:1,range:1.05,arc:1.15,damage:1.05,force:1}},fist:{light:{dur:1.02,range:.94,arc:.8,damage:1.12,force:1.2},heavy:{dur:1.08,range:1,arc:.85,damage:1.12,force:1.22}},piston:{light:{dur:.74,range:.95,arc:.75,damage:.94,force:1.12},heavy:{dur:.88,range:1.05,arc:.7,damage:1.1,force:1.3}},talon:{light:{dur:.9,range:1.05,arc:1.2,damage:.95,force:.95}},beak:{light:{dur:.7,range:1.1,arc:.5,damage:.9,force:.85}},ram:{light:{dur:.95,range:.9,arc:.7,damage:1.1,force:1.3}},needle:{light:{dur:.72,range:1.05,arc:.5,damage:.92,force:.8}},fang:{light:{dur:.8,range:.95,arc:.7,damage:1.08,force:.9}},tusk:{light:{dur:.98,range:1,arc:.9,damage:1.12,force:1.15}},bite:{light:{dur:.76,range:.9,arc:.6,damage:1.05,force:.9}},horn:{light:{dur:.9,range:.95,arc:.65,damage:1.08,force:1.15}},hook:{light:{dur:.86,range:1.08,arc:1.3,damage:.9,force:.92},heavy:{dur:1.05,range:1.12,arc:1.25,damage:1.12,force:1.08}},drill:{light:{dur:.82,range:.95,arc:.7,damage:1.14,force:1.28},heavy:{dur:1,range:1,arc:.8,damage:1.16,force:1.25}},sludge:{light:{dur:1.18,range:1.15,arc:1.35,damage:.82,force:.78},heavy:{dur:1.2,range:1.2,arc:1.4,damage:.95,force:.9}},vine:{light:{dur:1.06,range:1.45,arc:1,damage:.95,force:.88},heavy:{dur:1.18,range:1.35,arc:1.15,damage:1.05,force:.95}},crystal:{light:{dur:.9,range:1,arc:.85,damage:1.12,force:1.05},heavy:{dur:1.05,range:1.1,arc:.95,damage:1.14,force:1.1}},tail:{heavy:{dur:1.12,range:1.28,arc:1.7,damage:1.1,force:1.16}},smash:{heavy:{dur:1.12,range:1,arc:.9,damage:1.2,force:1.25}},kick:{heavy:{dur:.98,range:1.15,arc:.7,damage:1.18,force:1.35}},tailLash:{heavy:{dur:1.1,range:1.3,arc:1.8,damage:1.08,force:1.15}},wing:{heavy:{dur:1.04,range:1.06,arc:1.55,damage:1,force:1.12}},charge:{heavy:{dur:1.06,range:1.1,arc:.8,damage:1.16,force:1.3}},saw:{heavy:{dur:1.14,range:1.08,arc:1.2,damage:1.18,force:1.1}},collapse:{heavy:{dur:1.18,range:1.15,arc:1.4,damage:1,force:1.08}},root:{heavy:{dur:1.2,range:1.3,arc:1.2,damage:1.08,force:1}}};function Sh(i,t){const e=rv[t];if(!e)return i;const n=e.light||e.heavy||{};return{...i,dur:i.dur*(n.dur??1),hit:i.hit*(n.dur??1),range:i.range*(n.range??1),arc:Math.min(Math.PI*2,i.arc*(n.arc??1)),damage:i.damage*(n.damage??1),force:i.force*(n.force??1)}}function lv(i){const t=i.attack/100,e=i.height,n=i.attackStyle||{};return{light:Sh({dur:.52,hit:.28,range:e*.44,arc:.95,damage:9+t*11,force:6+t*7,stamina:4,cd:.04},n.light),heavy:Sh({dur:.94,hit:.5,range:e*.56,arc:.8,damage:18+t*19,force:14+t*12,stamina:12,cd:.35},n.heavy),tail:{dur:.82,hit:.4,range:e*.72,arc:1.85,damage:14+t*13,force:12+t*9,stamina:10,cd:.25},bite:{dur:.62,hit:.3,range:e*.36,arc:.62,damage:12+t*15,force:8+t*7,stamina:5,cd:.08},stomp:{dur:.82,hit:.56,range:e*.46,arc:pl,damage:14+t*13,force:16+t*11,stamina:10,cd:.4,aoe:!0},grab:{dur:1.5,hit:.34,range:e*.34,arc:.7,damage:6,force:10,stamina:14,cd:3},roar:{dur:1.5,hit:.18,range:0,arc:pl,damage:0,force:0,stamina:4,cd:4.5},axe:{dur:1,hit:.52,range:e*.55,arc:.8,damage:22+t*20,force:18+t*12,stamina:14,cd:.6}}}class Mr{constructor(t){this.m=t,this.think=0,this.target=null,this.blockTimer=0,this.strafe=Math.random()>.5?1:-1,this.strafeTimer=0,this.rampage=!1,this.attackCooldown=0,this.specialWish=0}update(t){const e=this.m;if(e.dead||e.state.grabbed||(this.think-=t,this.attackCooldown-=t,this.blockTimer-=t,this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=1.5+Math.random()*2.5,this.strafe*=-1),this.think>0))return;this.think=.18+Math.random()*.18;const n=e.game.monsters.filter(m=>m!==e&&!m.dead&&m.team!==e.team);let s=null,a=1e9;for(const m of n){const v=e.root.position.distanceTo(m.root.position);v<a&&(a=v,s=m)}!s&&e.game.mode==="battle"&&e.game.player&&e.game.player.team!==e.team&&!e.game.player.dead&&(s=e.game.player,a=e.root.position.distanceTo(s.root.position)),this.target=s,e.target=s;const o=e.intent;if(o.moveX=0,o.moveZ=0,o.run=!1,o.block=!1,o.attack=null,o.special=!1,o.dodge=!1,o.jump=!1,o.grab=!1,o.roar=!1,e.state.ragdoll)return;if(!s){const m=e.game.city.buildings.filter(M=>!M.destroyed);if(!m.length)return;let v=null,g=1e9;for(const M of m){const E=Math.hypot(M.x-e.root.position.x,M.z-e.root.position.z);E<g&&(g=E,v=M)}if(!v)return;const f=v.x-e.root.position.x,x=v.z-e.root.position.z,b=Math.hypot(f,x);b>Math.max(v.width,v.depth)*.7+e.radius+8?(o.moveX=f/(b||1),o.moveZ=x/(b||1),o.run=b>90):(o.aimYaw=Math.atan2(-f,-x),this.attackCooldown<=0&&(o.attack=Math.random()>.55?"heavy":"light",this.attackCooldown=.9+Math.random()*.8));return}const r=s.root.position.x-e.root.position.x,l=s.root.position.z-e.root.position.z,c=Math.hypot(r,l),h=e.attackDefs.light.range+e.radius*.5,d=e.attackDefs.heavy.range+e.radius*.4;o.aimYaw=Math.atan2(-r,-l),o.faceTarget=s,s.state.attack&&c<h*1.7&&(s.state.attack.kind==="heavy"&&Math.random()<.3?o.dodge=!0:Math.random()<.26&&(o.block=!0,this.blockTimer=.5)),this.blockTimer>0&&(o.block=!0),e.hp<e.maxHp*.28&&Math.random()<.15&&(o.roar=!0);const u=e.def.special,p=Bl(u)?u.range*.7:u.range;if(e.cooldowns.special<=0&&e.stamina>28&&c<p&&Math.random()<.5&&(o.special=!0),c>h*1.05){let m=r/(c||1),v=l/(c||1);c<h*2.6&&Math.random()<.35&&(m+=-l/(c||1)*.35*this.strafe,v+=r/(c||1)*.35*this.strafe);const g=Math.hypot(m,v)||1;o.moveX=m/g,o.moveZ=v/g,o.run=c>h*2.4,e.blockedTimer>.45&&this.attackCooldown<=0&&(o.attack="heavy",this.attackCooldown=1.1),c<d&&this.attackCooldown<=0&&Math.random()<.35&&(o.attack="heavy",this.attackCooldown=1.2+Math.random()*.6)}else{if(this.attackCooldown<=0&&!e.state.attack&&!e.state.ragdoll){const m=Math.random();m<.55?o.attack="light":m<.78?o.attack="heavy":m<.88?o.attack="bite":m<.95?o.attack="tail":o.grab=!0,this.attackCooldown=.7+Math.random()*.9}c<h*.45&&Math.random()<.4&&(o.moveX=-r/(c||1)*.4,o.moveZ=-l/(c||1)*.4)}s.state.ragdoll&&c<d&&this.attackCooldown<=0&&(o.attack="heavy",this.attackCooldown=1.4),s.state.attack?.kind==="special"&&Math.random()<.2&&(o.dodge=!0),e.hp<e.maxHp*.35&&Math.random()<.25&&(o.dodge=!0)}}class cv{constructor(t,e,n={}){this.game=t,this.def=e,this.team=n.team??0,this.isPlayer=!!n.player,this.name=e.name,this.height=e.height,this.radius=e.height*.135,this.maxHp=e.health,this.hp=this.maxHp,this.maxStamina=e.stamina,this.stamina=this.maxStamina,this.mass=e.mass,this.attackDefs=lv(e),this.cooldowns={special:0,grab:0,dodge:0,roar:0,jump:0},this.state={speed:0,running:!1,walkPhase:Math.random()*pl,grounded:!0,attack:null,block:!1,hitPulse:0,hitDir:1,ragdoll:!1,dead:!1,grabbed:!1,dodge:0,jumpY:0,jumpVel:0,burn:0,freeze:0,shock:0,specialTick:0,recovery:0,flying:!1},this.intent={moveX:0,moveZ:0,run:!1,block:!1,attack:null,special:!1,dodge:!1,jump:!1,grab:!1,roar:!1,aimYaw:null,faceTarget:null},this.velocity=new L,this.yaw=n.yaw??0,this.target=null,this.balance=100,this.maxBalance=100,this.ragdollTime=0,this.ragdollTotal=0,this.fallPitch=0,this.fallRoll=0,this.grabTarget=null,this.grabbedBy=null,this.dead=!1,this.activeBeams=[],this.beamStop=null,this.invuln=0,this.blockedTimer=0,this.stepTimer=0,this.deathTimer=0,this.statusTimer=0,this.combo=0,this.queued=null,this.spawnPoint=new L(n.x??0,0,n.z??0),this.root=new $t;const{group:s,rig:a}=Qx(e);this.rig=a,this.model=s,this.root.add(s),this.root.position.copy(this.spawnPoint),this.root.rotation.y=this.yaw,t.scene.add(this.root),vx(a,xr[this.team]??16777215),a.teamRingMat.opacity=this.isPlayer?.45:.28,this.visual=a.visual,this.baseY=0,this.createHealthBar(),this.ai=n.ai===!1?null:new Mr(this),this.state.hitFlash=0,this.audioStepTimer=0,this.lastDamageTime=0,this.game.hud?.onMonsterSpawn?.(this)}createHealthBar(){const t=this.height*.6,e=this.height*.028,n=new $t,s=new ut(new ln(t,e),new $e({color:592653,transparent:!0,opacity:.82,depthTest:!1,depthWrite:!1}));s.renderOrder=20,n.add(s);const a=new ut(new ln(t,e*.72),new $e({color:xr[this.team]??5227519,depthTest:!1,depthWrite:!1,toneMapped:!1}));a.position.z=.01,a.renderOrder=21,n.add(a),n.position.y=this.height*1.12,this.game.scene.add(n),this.healthBar=n,this.healthFill=a,this.healthWidth=t}setPlayer(t){this.isPlayer=t,this.rig.teamRingMat.opacity=t?.45:.28,t?(this.ai=null,this.intent.attack=null):this.ai||(this.ai=new Mr(this)),this.healthBar.visible=!t}setAI(t){t?this.ai||(this.ai=new Mr(this)):(this.ai=null,this.intent.moveX=0,this.intent.moveZ=0,this.intent.attack=null,this.intent.special=!1)}get forward(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get forwardFlat(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get right(){return new L(Math.cos(this.yaw),0,-Math.sin(this.yaw))}headWorld(t=new L){return this.rig.head?this.rig.head.getWorldPosition(t):t.copy(this.root.position).add(new L(0,this.height*.8,0)),t}canAct(){return!this.dead&&!this.state.ragdoll&&!this.state.grabbed}update(t){this.invuln=Math.max(0,this.invuln-t),this.blockedTimer=Math.max(0,this.blockedTimer-t),this.state.hitPulse=Math.max(0,this.state.hitPulse-t*4),this.state.hitFlash=Math.max(0,this.state.hitFlash-t*7);for(const n of Object.keys(this.cooldowns))this.cooldowns[n]=Math.max(0,this.cooldowns[n]-t);if(this.stamina=Math.min(this.maxStamina,this.stamina+t*(this.state.block?2:14)),this.state.block&&(this.stamina=Math.max(0,this.stamina-t*9)),this.balance=Math.min(this.maxBalance,this.balance+t*(this.state.ragdoll?0:9)),this.statusUpdate(t),this.def.build?.regen&&!this.state.ragdoll&&!this.state.grabbed&&(this.hp=Math.min(this.maxHp,this.hp+this.def.build.regen*t)),this.state.grabbed){this.followGrab(t),this.updateVisual(t);return}if(this.dead){this.updateRagdoll(t,!0),this.updateVisual(t);return}if(this.state.ragdoll){this.updateRagdoll(t,!1),this.updateVisual(t);return}this.ai&&this.ai.update(t);const e=this.intent;if(this.state.block=!!e.block&&this.stamina>0,this.state.block&&(this.state.attack=null),this.state.dodge>0){this.state.dodge-=t,this.root.position.addScaledVector(this.velocity,t),this.resolveCollisions(t,!0),this.updateVisual(t);return}e.dodge&&this.cooldowns.dodge<=0&&this.stamina>12&&this.canAct()&&this.startDodge(e),e.jump&&this.cooldowns.jump<=0&&this.canAct()&&this.startJump(),e.attack&&this.canAct()&&!this.state.attack&&(this.startAttack(e.attack,e.aimYaw),this.intent.attack=null),e.special&&this.canAct()&&!this.state.attack&&this.cooldowns.special<=0&&this.stamina>24&&(this.startSpecial(e.aimYaw),this.intent.special=!1),e.grab&&this.canAct()&&!this.state.attack&&this.cooldowns.grab<=0&&this.stamina>12&&(this.startAttack("grab",e.aimYaw),this.intent.grab=!1),e.roar&&this.canAct()&&!this.state.attack&&this.cooldowns.roar<=0&&(this.startAttack("roar",e.aimYaw),this.intent.roar=!1),this.state.attack?this.updateAttack(t):this.updateMovement(t,e),(this.state.jumpVel!==0||this.state.jumpY>0)&&(this.state.jumpVel-=42*t,this.state.jumpY+=this.state.jumpVel*t,this.state.jumpY<=0&&(this.state.jumpY=0,this.state.jumpVel<-4&&this.land(),this.state.jumpVel=0)),this.root.position.y=this.state.jumpY,this.updateVisual(t)}updateMovement(t,e){let n=e.moveX||0,s=e.moveZ||0;const a=Math.hypot(n,s);let o=0;if(a>.05&&!this.state.block){n/=a,s/=a,o=(e.run?this.def.runSpeed:this.def.speed)*(this.state.freeze>0?.55:1),this.state.block&&(o*=.25);const h=Math.atan2(-n,-s);this.yaw=Ei(this.yaw,h,8,t)}else if(e.faceTarget&&!this.state.attack){const h=e.faceTarget.root.position.x-this.root.position.x,d=e.faceTarget.root.position.z-this.root.position.z;this.yaw=Ei(this.yaw,Math.atan2(-h,-d),5,t)}this.state.block&&(o=0);const r=o>0?22:30,l=Math.sin(this.yaw)*-o,c=Math.cos(this.yaw)*-o;this.velocity.x=Ei(this.velocity.x,l,r/8,t),this.velocity.z=Ei(this.velocity.z,c,r/8,t),a<.05&&!this.state.attack&&(this.velocity.x=Ei(this.velocity.x,0,4,t),this.velocity.z=Ei(this.velocity.z,0,4,t)),this.root.position.x+=this.velocity.x*t,this.root.position.z+=this.velocity.z*t,this.state.speed=Math.hypot(this.velocity.x,this.velocity.z),this.state.running=e.run&&this.state.speed>this.def.speed*.7,this.state.speed>.3&&(this.state.walkPhase+=t*(this.state.running?2.1:1.15)*(.7+this.state.speed/60)),this.resolveCollisions(t,!1),this.root.rotation.y=this.yaw,this.stepTimer-=t*(.4+this.state.speed/30),this.stepTimer<=0&&this.state.speed>1&&(this.stepTimer=this.state.running?.28:.5,this.footstep()),this.root.position.x=nn(this.root.position.x,-420,420),this.root.position.z=nn(this.root.position.z,-420,420)}footstep(){const t=this.forward,e=this.root.position.clone().add(new L(t.z*this.radius*.5,.5,-t.x*this.radius*.5));this.game.effects.dust(e,this.radius*.4,4,11049606),(this.isPlayer||this.game.camera.position.distanceTo(e)<220)&&(this.audioStepTimer-=1,this.audioStepTimer<=0&&(this.game.audio.stomp(.55),this.audioStepTimer=2,this.game.effects.shakeCamera(.08,.2)))}resolveCollisions(t,e){const n=this.game.city.collideCircle(this.root.position.x,this.root.position.z,this.radius);if(n.pushX||n.pushZ){this.root.position.x+=n.pushX,this.root.position.z+=n.pushZ,this.blockedTimer=.5;const s=Math.hypot(this.velocity.x,this.velocity.z);if(s>8&&n.hit){const a=s*this.mass/25e4*(e?.4:1);n.hit.damage(a,this.root.position.clone().setY(this.height*.5),{source:this}),this.velocity.multiplyScalar(.55),this.game.effects.dust(this.root.position.clone().setY(this.height*.3),this.radius,8,10129280),this.game.audio.impact(.6)}}}startAttack(t,e=null){if(!this.canAct())return;if(t==="grab"&&this.grabTarget){this.throwGrabbed();return}const n=this.attackDefs[t]||this.attackDefs.light;if(this.stamina<n.stamina){this.isPlayer&&this.game.hud?.toast("NOT ENOUGH STAMINA","warn");return}t==="grab"&&this.cooldowns.grab>0||(e!=null&&(this.yaw=e),this.stamina-=n.stamina,this.state.attack={kind:t,t:0,dur:n.dur,hit:n.hit,hitDone:!1,alt:this.combo%2===1,stats:n,aimYaw:e},this.combo++,t==="roar"&&(this.cooldowns.roar=n.cd,this.game.audio.roar(this.def),this.game.roarWave?.(this)),t==="grab"&&(this.cooldowns.grab=n.cd),this.isPlayer&&this.game.hud?.onAction(t))}startSpecial(t=null){if(!this.canAct()||this.cooldowns.special>0)return;const e=this.def.special;t!=null&&(this.yaw=t),this.stamina-=24,this.cooldowns.special=e.cooldown,this.state.attack={kind:"special",t:0,dur:ov(e),hit:.42,hitDone:!1,special:e,stats:{damage:e.damage,range:e.range,force:20},aimYaw:t},this.game.audio.roar(this.def),this.game.hud?.onAction("special"),this.isPlayer&&this.game.hud?.setSpecialName(e.name)}startDodge(t){this.stamina-=12,this.cooldowns.dodge=1.4,this.invuln=.45,this.state.dodge=.38,this.state.attack=null;const e=this.forward;let n=t.moveX||0,s=t.moveZ||0;Math.hypot(n,s)<.1&&(n=-e.x,s=-e.z);const a=Math.hypot(n,s)||1;this.velocity.set(n/a*this.def.runSpeed*1.8,0,s/a*this.def.runSpeed*1.8),this.game.effects.dust(this.root.position.clone(),this.radius*.7,12,11049606),this.game.audio.whoosh()}startJump(){this.stamina-=8,this.cooldowns.jump=1.8,this.state.jumpVel=this.def.family==="rodan"||this.def.family==="mothra"?34:20,this.state.jumpY=.1,this.game.effects.dust(this.root.position.clone(),this.radius,10,11049606)}land(){const t=this.radius*2.4;this.game.effects.dust(this.root.position.clone(),t,26,11049606),this.game.effects.shakeCamera(.5,.5),this.game.audio.stomp(1.2),this.game.aoe(this,this.root.position,t,8+this.def.attack*.08,12,"impact",{shake:!0})}updateAttack(t){const e=this.state.attack;e.t+=t;const n=e.t/e.dur;if(e.kind!=="special"&&e.kind!=="roar"){const s=Math.sin(nn(n,0,1)*Math.PI)*(e.kind==="heavy"?5:3),a=this.forward;this.root.position.x+=a.x*s*t,this.root.position.z+=a.z*s*t,this.resolveCollisions(t,!1)}!e.hitDone&&e.t>=e.hit&&(e.hitDone=!0,this.executeHit(e)),e.kind==="special"&&e.special&&this.updateSpecial(t,e),e.t>=e.dur&&(this.state.attack=null,this.state.speed=0,this.activeBeams.length&&this.endBeams()),this.state.speed=0,this.root.rotation.y=this.yaw,this.state.walkPhase+=t*.4}executeHit(t){const e=t.stats;if(t.kind==="roar"){this.game.roarWave?.(this),this.game.effects.shockwave(this.root.position,this.height*.6,this.def.colors.glow);return}if(t.kind==="grab"){const s=this.game.findGrabTarget(this);s&&(this.grabTarget=s,s.grabbedBy=this,s.state.grabbed=!0,s.state.attack=null,s.state.ragdoll=!1,s.velocity.set(0,0,0),this.game.audio.impact(1.1),this.game.hud?.toast(`${s.name} GRABBED`,"info"));return}if(t.kind==="special"){this.fireSpecial(t);return}e.damage*(1+(this.state.burn>0?.08:0));const n=this.game.melee(this,t.kind,e);t.kind==="stomp"&&(this.game.effects.shockwave(this.root.position,this.height*.7,this.def.colors.glow),this.game.effects.dust(this.root.position.clone(),this.height*.4,32,11049606),this.game.effects.shakeCamera(.55,.5),this.game.audio.stomp(1.1)),n.hit&&this.game.effects.shakeCamera(this.isPlayer?.24:.12,.28)}fireSpecial(t){const e=t.special,n=this.headWorld(new L),s=this.findBeamAim(e.range),a=s?s.root.position.clone().setY(s.root.position.y+s.height*.55):null,o=l=>a?a.clone().sub(l).normalize():this.forward,r=o(n);if(t.beamAim=s,Bl(e)&&e.type!=="tripleBeam"&&e.type!=="godrays"){const l=e.beamHold??e.beamDuration??(this.isPlayer?2.6:2.2),c=this.game.spawnBeam(this,n,r,e,e.beamWidth??1.25,l);this.activeBeams.push(c),this.beamStop=this.game.audio.beamStart(this.def,e.beamDuration??1.4),this.game.effects.explosion(n,.35,e.color),this.game.hud?.cinematic(this,1)}else if(e.type==="tripleBeam"){const l=[];if(this.rig.necks)for(const h of this.rig.necks){const d=new L;h.head.getWorldPosition(d),l.push(d)}else l.push(n);const c=e.beamHold??e.beamDuration??1.6;for(const h of l)this.activeBeams.push(this.game.spawnBeam(this,h,o(h),e,e.beamWidth??1.15,c,.4));this.beamStop=this.game.audio.beamStart(this.def,e.beamDuration??1.4),this.game.hud?.cinematic(this,1)}else if(e.type==="godrays"){const l=[n.clone().add(new L(-this.height*.18,0,0)),n,n.clone().add(new L(this.height*.18,0,0))];for(const c of l)this.activeBeams.push(this.game.spawnBeam(this,c,o(c),e,1,1.1,.35));this.beamStop=this.game.audio.beamStart(this.def,1.2),this.game.hud?.cinematic(this,1)}else{const l=e.type==="sawStorm"||e.type==="drillRush"||e.type==="jetStrike",c=e.type==="toxicRain"||e.type==="sporeStorm";l&&(t.dash={dir:this.forward.clone(),speed:e.type==="jetStrike"?88:e.type==="drillRush"?64:54,left:Math.max(.28,(e.duration??1)*.82)},this.game.effects.dust(this.root.position.clone(),this.radius*1.2,22,11049606),this.game.audio.whoosh());const h=l?this.root.position.clone().addScaledVector(this.forward,e.range*.38).setY(Math.max(1,this.height*.3)):a?a.clone():this.root.position.clone().addScaledVector(r,Math.min(e.range*.7,this.height*1.5)).setY(Math.max(1,this.height*.5)),d=l?e.range*.82:c?e.range*.72:e.range*.88;if(this.game.aoe(this,h,d,e.damage,30,e.type,{building:!0,color:e.color}),this.game.effects.shockwave(this.root.position,d,e.color),(e.type==="firestorm"||e.type==="jetStrike")&&this.game.effects.fire(h,55,e.color,4.5),(c||e.type==="acid")&&this.game.effects.acid(h,60,e.color),(c||e.type==="cleave"||e.type==="sawStorm"||e.type==="sonicWave")&&this.game.effects.sparks(h,36,e.color,26),e.type==="drillRush"&&(this.game.effects.dust(h,this.radius*1.6,34,9075304),this.game.effects.explosion(h,1.1,e.color)),e.type==="sawStorm"&&(this.game.effects.sparks(h,46,e.color,34),this.game.effects.dust(h,this.radius,18,11049606)),e.type==="energyDrain"){const u=this.findBeamAim(e.range),p=e.heal??70;this.hp=Math.min(this.maxHp,this.hp+p),u&&this.game.effects.sparks(u.root.position.clone().setY(u.root.position.y+u.height*.5),30,e.color,22),this.game.hud?.toast(`${this.name} DRAINS LIFE`,"info"),this===this.game.player&&this.game.effects.shakeCamera(.3,.4)}this.game.effects.explosion(h,e.type==="pulse"?1.3:c?.6:.85,e.color),this.game.audio.explosion(1.2),this.game.hud?.cinematic(this,.8),this.game.effects.shakeCamera(.9,.8)}}findBeamAim(t){let e=null,n=t;for(const s of this.game.monsters){if(s===this||s.dead||s.team===this.team)continue;const a=s.root.position.distanceTo(this.root.position);a<n&&(n=a,e=s)}return e}updateSpecial(t,e){const n=e.special;if(e.dash){const o=e.dash;this.root.position.addScaledVector(o.dir,o.speed*t),this.resolveCollisions(t,!1),o.left-=t,Math.random()<.35&&this.game.effects.dust(this.root.position.clone(),this.radius*.7,3,11049606),o.left<=0&&(e.dash=null)}if(!this.activeBeams.length)return;const s=!!n.beamPerBeamTick;s||(e.tick=(e.tick||0)-t);const a=this.headWorld(new L);for(const o of this.activeBeams){if(o.dead)continue;const r=o.start||a;let l=this.forward;e.beamAim&&!e.beamAim.dead&&(l=e.beamAim.root.position.clone().setY(e.beamAim.root.position.y+e.beamAim.height*.55).sub(r).normalize());const c=this.game.beamTarget(this,r,l,n.range);o.target=c,o.effect.end.copy(c.point),o.effect.start.copy(r),o.effect.updateStart=h=>{h.copy(r)},s?(o.tick=(o.tick??0)-t,o.tick<=0&&(o.tick=n.beamTick??.12,this.game.beamDamage(this,c,n,o))):e.tick<=0&&(e.tick=n.beamTick??.12,this.game.beamDamage(this,c,n,o))}}endBeams(){for(const t of this.activeBeams)t.effect&&(t.effect.life=Math.min(t.effect.life,.08)),t.dead=!0;this.activeBeams=[];try{this.beamStop?.()}catch{}this.beamStop=null}followGrab(t){const e=this.grabbedBy;if(!e||e.dead){this.releaseGrab();return}const n=e.forward,s=e.root.position.clone().addScaledVector(n,e.radius+this.radius*.8);s.y=Math.max(0,e.state.jumpY+this.height*.08),this.root.position.lerp(s,1-Math.exp(-t*12)),this.yaw=e.yaw+Math.PI,this.root.rotation.y=this.yaw,this.state.speed=0,this.velocity.set(0,0,0),this.balance=0,e.state.attack?.kind!=="grab"&&this.releaseGrab()}releaseGrab(){this.grabbedBy=null,this.state.grabbed=!1,this.balance=30,this.invuln=.3}throwGrabbed(){const t=this.grabTarget;if(!t)return;const e=this.forward;t.releaseGrab(),t.velocity.copy(e).multiplyScalar(42).add(new L(0,12,0)),t.knockdown(e,24),this.grabTarget=null,this.game.effects.shockwave(this.root.position,this.height*.5,this.def.colors.glow),this.game.audio.impact(1.6),this.game.effects.shakeCamera(.7,.6)}takeDamage(t,e,n,s=10,a="impact"){if(this.dead||this.invuln>0)return 0;this.state.grabbed&&(t*=.7);let o=t,r=!1;this.state.block&&e&&e.root.position.clone().sub(this.root.position).setY(0).normalize().dot(this.forward)>-.1&&(o*=.28,r=!0,this.stamina=Math.max(0,this.stamina-t*.7),this.game.effects.sparks(n||this.root.position.clone().setY(this.height*.55),10,10475775,12),this.game.audio.impact(.5),this.stamina<=0&&(this.state.block=!1,this.stagger(e))),this.hp-=o,this.state.hitPulse=1,this.state.hitFlash=1,this.state.hitDir=Math.random()>.5?1:-1,this.balance-=s*(r?.25:1.2);const l=n||this.root.position.clone().setY(this.height*.55);if(this.game.effects.sparks(l,Math.round(6+o*.3),a==="freeze"?10480383:a==="acid"?13041485:16761963,12+s),o>12&&this.game.effects.blood(l,Math.round(4+o*.12)),this.game.audio.impact(nn(o/18,.4,1.6)),this.isPlayer&&this.game.effects.shakeCamera(nn(o/30,.12,.5),.35),e){const c=this.root.position.clone().sub(e.root.position).setY(0).normalize();r||this.velocity.addScaledVector(c,s*(1.4-this.mass/25e4)),a==="burn"&&(this.state.burn=Math.max(this.state.burn,4)),a==="freeze"&&(this.state.freeze=Math.max(this.state.freeze,4)),a==="acid"&&(this.state.shock=Math.max(this.state.shock,4))}if(!r&&this.balance<=0&&!this.state.ragdoll){const c=e?this.root.position.clone().sub(e.root.position).setY(0).normalize():this.forward.clone().negate();this.knockdown(c,s+8)}return this.lastDamageTime=0,this.hp<=0&&this.die(e),this.game.hud?.onDamage?.(this,o,r),o}stagger(t){if(t){const e=this.root.position.clone().sub(t.root.position).setY(0).normalize();this.velocity.addScaledVector(e,8)}this.state.hitPulse=1}knockdown(t,e){if(this.dead)return;this.state.ragdoll=!0,this.state.attack=null,this.state.block=!1,this.state.dodge=0,this.ragdollTime=2.3+Math.random()*.8,this.ragdollTotal=this.ragdollTime,this.balance=0;const n=t.clone().setY(0).normalize();this.velocity.addScaledVector(n,Math.min(30,e*1.1));const s=this.forward,a=n.dot(this.right),o=n.dot(s);this.fallPitch=nn(-o*1.35,-1.35,1.35),this.fallRoll=nn(a*1.3,-1.3,1.3),Math.abs(this.fallPitch)<.2&&Math.abs(this.fallRoll)<.2&&(this.fallPitch=1.2),this.game.effects.dust(this.root.position.clone(),this.height*.3,20,11049606),this.game.effects.shakeCamera(.45,.5),this.game.audio.impact(1.4),this.game.hud?.toast(`${this.name} DOWN`,"warn")}updateRagdoll(t,e){this.state.ragdoll=!0,e||this.ragdollTime,this.velocity.x=Ei(this.velocity.x,0,2.2,t),this.velocity.z=Ei(this.velocity.z,0,2.2,t),this.root.position.x+=this.velocity.x*t,this.root.position.z+=this.velocity.z*t;const n=Math.hypot(this.velocity.x,this.velocity.z),s=this.game.city.collideCircle(this.root.position.x,this.root.position.z,this.radius*.85);if((s.pushX||s.pushZ)&&(this.root.position.x+=s.pushX,this.root.position.z+=s.pushZ,s.hit&&n>5&&(s.hit.damage(n*3,this.root.position.clone().setY(this.height*.25),{source:this}),this.game.effects.dust(this.root.position.clone(),this.radius,12,10129280),this.game.audio.impact(1)),this.velocity.multiplyScalar(.4)),this.root.position.x=nn(this.root.position.x,-420,420),this.root.position.z=nn(this.root.position.z,-420,420),n>4&&Math.random()<.15&&this.game.effects.dust(this.root.position.clone(),this.radius*.8,3,11049606),e){this.deathTimer+=t;const a=1-Math.pow(1-nn(this.deathTimer/.8,0,1),3);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a,this.healthBar.visible=!1}else if(this.ragdollTime-=t,this.ragdollTime>.55){const a=nn(1-this.ragdollTime/.4,0,1),o=1-Math.pow(1-a,3);this.visual.rotation.x=this.fallPitch*o,this.visual.rotation.z=this.fallRoll*o}else{const a=nn(this.ragdollTime/.55,0,1);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a,this.ragdollTime<=0&&(this.state.ragdoll=!1,this.state.recovery=.4,this.balance=55,this.invuln=.55,this.visual.rotation.set(0,0,0),this.velocity.set(0,0,0),this.game.hud?.toast(`${this.name} RECOVERS`,"info"))}this.root.rotation.y=this.yaw}die(t){if(this.dead)return;this.dead=!0,this.state.dead=!0,this.state.ragdoll=!0,this.state.attack=null,this.state.block=!1,this.hp=0,this.deathTimer=0,this.healthBar.visible=!1,this.rig.teamRingMat.opacity=.05,this.endBeams(),this.grabbedBy&&(this.grabbedBy.grabTarget=null,this.grabbedBy=null,this.state.grabbed=!1),this.grabTarget&&(this.grabTarget.releaseGrab(),this.grabTarget=null);const e=t?this.root.position.clone().sub(t.root.position).setY(0).normalize():this.forward.clone().negate(),n=e.dot(this.right),s=e.dot(this.forward);this.fallPitch=nn(-s*1.35,-1.35,1.35),this.fallRoll=nn(n*1.3,-1.3,1.3),Math.abs(this.fallPitch)<.2&&Math.abs(this.fallRoll)<.2&&(this.fallPitch=1.2),this.velocity.addScaledVector(e,20),this.game.effects.explosion(this.root.position.clone().setY(this.height*.4),1.1,this.def.colors.glow),this.game.audio.explosion(1.2),this.game.onMonsterDeath?.(this,t),this.game.hud?.toast(`${this.name} DEFEATED`,"kill")}statusUpdate(t){this.state.burn>0&&(this.state.burn-=t,this.hp-=t*5,Math.random()<t*8&&this.game.effects.fire(this.root.position.clone().setY(this.height*(.3+Math.random()*.5)),2,16738862,1.6),this.hp<=0&&this.die(null)),this.state.freeze>0&&(this.state.freeze-=t,Math.random()<t*4&&this.game.effects.ice(this.root.position.clone().setY(this.height*.4),2)),this.state.shock>0&&(this.state.shock-=t,this.hp-=t*3,Math.random()<t*5&&this.game.effects.sparks(this.root.position.clone().setY(this.height*.5),2,13041485,10),this.hp<=0&&this.die(null))}updateVisual(t){const e=this.rig.mats?.skin;if(e){const s=this.state.hitFlash;this.state.freeze>0?(e.emissive.setHex(2780303),e.emissiveIntensity=.5):this.state.burn>0?(e.emissive.setHex(6954504),e.emissiveIntensity=.6):s>0?(e.emissive.setHex(6167058),e.emissiveIntensity=s*.45):e.emissiveIntensity=0}if(gx(this.rig,this.state,this.game.time,t),this.state.ragdoll||this.state.dead){if(this.state.dead){const s=1-Math.pow(1-nn(this.deathTimer/.8,0,1),3);this.visual.rotation.x=this.fallPitch*s,this.visual.rotation.z=this.fallRoll*s}else{const s=this.ragdollTime;if(s>.55){const a=nn(1-s/.4,0,1),o=1-Math.pow(1-a,3);this.visual.rotation.x=this.fallPitch*o,this.visual.rotation.z=this.fallRoll*o}else{const a=nn(s/.55,0,1);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a}}this.visual.position.y=0}else this.visual.rotation.x=0,this.visual.rotation.z=0;const n=this.game.camera;if(this.healthBar){this.healthBar.position.copy(this.root.position),this.healthBar.position.y+=this.height*(this.state.ragdoll?.55:1.12),this.healthBar.quaternion.copy(n.quaternion);const s=n.position.distanceTo(this.root.position),a=this.game.ui?.menu&&!this.game.ui.menu.classList.contains("hidden");if(this.healthBar.visible=!this.isPlayer&&!this.dead&&!a&&s<700,this.healthBar.visible){const o=nn(this.hp/this.maxHp,0,1);this.healthFill.scale.x=Math.max(.001,o),this.healthFill.position.x=-(this.healthWidth/2)*(1-o),this.healthFill.material.color.setHex(o>.5?xr[this.team]??5227519:o>.22?16757575:16726861)}}this.rig.teamRing&&(this.rig.teamRingMat.opacity=this.isPlayer?.3+Math.sin(this.game.time*3)*.08:.22)}dispose(){this.endBeams(),this.game.scene.remove(this.root),this.game.scene.remove(this.healthBar),this.root.traverse(t=>{t.geometry&&t.geometry.dispose?.(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose?.()):t.material.dispose?.())}),this.healthBar.traverse(t=>{t.geometry&&t.geometry.dispose?.(),t.material&&t.material.dispose?.()})}}const hv={KeyJ:"light",KeyK:"heavy",KeyF:"tail",KeyB:"bite",KeyH:"stomp",KeyE:"special",KeyG:"grab",KeyR:"roar",KeyQ:"dodge",Space:"jump"};class dv{constructor(t,e){this.renderer=t,this.settings=e,this.keys=new Set,this.actions=[],this.dragging=!1,this.dragMoved=0,this.dragButton=0,this.lastX=0,this.lastY=0,this.yaw=0,this.pitch=.24,this.distance=195,this.zoomTarget=195,this.joystick={x:0,y:0,active:!1,pointerId:null},this.touchCamera={active:!1,id:null,x:0,y:0},this.enabled=!1,this.onAction=null,this.el=t.domElement,this.bind()}bind(){window.addEventListener("keydown",e=>{if(!this.enabled||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const n=hv[e.code];n&&(e.preventDefault(),e.repeat||this.trigger(n)),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&e.preventDefault(),e.code==="KeyC"&&e.preventDefault(),this.keys.add(e.code)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.joystick.active=!1,this.joystick.x=this.joystick.y=0}),this.el.addEventListener("contextmenu",e=>e.preventDefault()),this.el.addEventListener("pointerdown",e=>{if(this.enabled){if(e.pointerType==="touch"){e.clientX>window.innerWidth*.5&&(this.touchCamera.active=!0,this.touchCamera.id=e.pointerId,this.touchCamera.x=e.clientX,this.touchCamera.y=e.clientY,this.el.setPointerCapture?.(e.pointerId),e.preventDefault());return}this.dragging=!0,this.dragButton=e.button,this.dragMoved=0,this.lastX=e.clientX,this.lastY=e.clientY,this.el.setPointerCapture?.(e.pointerId),e.preventDefault()}}),this.el.addEventListener("pointermove",e=>{if(e.pointerType==="touch"&&this.touchCamera.active&&e.pointerId===this.touchCamera.id){const a=e.clientX-this.touchCamera.x,o=e.clientY-this.touchCamera.y;this.touchCamera.x=e.clientX,this.touchCamera.y=e.clientY,this.yaw-=a*.006,this.pitch=Math.max(-.25,Math.min(.95,this.pitch+o*.005));return}if(!this.dragging)return;const n=e.clientX-this.lastX,s=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.dragMoved+=Math.abs(n)+Math.abs(s),this.yaw-=n*.0045,this.pitch=Math.max(-.3,Math.min(1.05,this.pitch+s*.0038))});const t=e=>{if(e.pointerType==="touch"){e.pointerId===this.touchCamera.id&&(this.touchCamera.active=!1);return}if(!this.dragging)return;const n=this.dragMoved,s=this.dragButton;this.dragging=!1,n<6&&this.trigger(s===2?"heavy":"light")};this.el.addEventListener("pointerup",t),this.el.addEventListener("pointercancel",e=>{e.pointerType==="touch"?this.touchCamera.active=!1:this.dragging=!1}),this.el.addEventListener("wheel",e=>{this.enabled&&(this.zoomTarget=Math.max(90,Math.min(520,this.zoomTarget+e.deltaY*.35)),e.preventDefault())},{passive:!1})}attachJoystick(t,e){this.joystickEl=t,this.joystickKnob=e;const n=a=>{const o=t.getBoundingClientRect(),r=o.left+o.width/2,l=o.top+o.height/2;let c=a.clientX-r,h=a.clientY-l;const d=o.width*.38,u=Math.hypot(c,h);u>d&&(c=c/u*d,h=h/u*d),this.joystick.x=c/d,this.joystick.y=h/d,e.style.transform=`translate(${c}px, ${h}px)`};t.addEventListener("pointerdown",a=>{this.enabled&&(a.preventDefault(),a.stopPropagation(),this.joystick.active=!0,this.joystick.pointerId=a.pointerId,t.setPointerCapture?.(a.pointerId),n(a))}),t.addEventListener("pointermove",a=>{!this.joystick.active||a.pointerId!==this.joystick.pointerId||(a.preventDefault(),a.stopPropagation(),n(a))});const s=a=>{a.pointerId===this.joystick.pointerId&&(this.joystick.active=!1,this.joystick.pointerId=null,this.joystick.x=this.joystick.y=0,e.style.transform="translate(0px, 0px)")};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}trigger(t){this.actions.push(t),this.onAction?.(t)}get block(){return this.keys.has("KeyC")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.mobileBlock}get run(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.mobileRun}getMove(t){let e=0,n=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(n+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),this.joystick.active&&(e+=this.joystick.x,n+=-this.joystick.y);const s=Math.hypot(e,n);if(s>1&&(e/=s,n/=s),s<.05)return{x:0,z:0,active:!1};const a=-Math.sin(t),o=-Math.cos(t),r=Math.cos(t),l=-Math.sin(t);return{x:a*n+r*e,z:o*n+l*e,active:!0}}consumeActions(){const t=this.actions;return this.actions=[],t}reset(){this.keys.clear(),this.actions=[],this.dragging=!1,this.joystick.active=!1,this.joystick.x=this.joystick.y=0,this.mobileBlock=!1,this.mobileRun=!1}}class uv{constructor(t,e,n){this.camera=t,this.settings=e,this.effects=n,this.position=new L(0,100,260),this.look=new L(0,50,0),this.target=new L,this.currentDistance=240,this.currentYaw=0,this.currentPitch=.2,this.intro=0,this.introDuration=0,this.introFrom=new L,this.introFromLook=new L,this.cinematic=0,this.cinematicFocus=null,this.spectate=!1,this.spectateAngle=0,this.tmp=new L}snapTo(t,e){this.target.copy(t.root.position),this.currentYaw=e.yaw,this.currentPitch=e.pitch,this.currentDistance=e.zoomTarget||e.distance;const n=this.offset(this.currentYaw,this.currentPitch,this.currentDistance,t);this.position.copy(t.root.position).add(n),this.look.copy(t.root.position).add(new L(0,t.height*.55,0)),this.camera.position.copy(this.position),this.camera.lookAt(this.look)}offset(t,e,n,s){const a=s.height,o=this.camera?.aspect||1,r=o<1?Math.min(1.32,1+(1-o)*.55):1,l=n*r;return new L(Math.sin(t)*Math.cos(e)*l,Math.sin(e)*l+a*.3,Math.cos(t)*Math.cos(e)*l)}startIntro(t=2.2){this.intro=t,this.introDuration=t,this.introFrom.copy(this.camera.position),this.introFromLook.copy(this.look)}update(t,e,n,s=[]){const a=this.effects.getShake(t);if(this.cinematic=Math.max(0,this.cinematic-t),this.intro>0){this.intro-=t;const h=1-Math.max(0,this.intro)/this.introDuration,d=1-Math.pow(1-h,3),u=this.offset(n.yaw,n.pitch,n.distance,e),p=e.root.position.clone().add(u),m=e.root.position.clone().add(new L(0,e.height*.55,0)),v=this.introFrom,g=this.introFromLook;this.camera.position.lerpVectors(v,p,d),this.look.lerpVectors(g,m,d),this.camera.lookAt(this.look);return}if(this.spectate){this.spectateAngle+=t*.12;const h=new L;let d=0;for(const p of s)p.dead||(h.add(p.root.position),d++);d?h.divideScalar(d):h.set(0,0,0);const u=205;this.camera.position.set(h.x+Math.sin(this.spectateAngle)*u,126+Math.sin(this.spectateAngle*.7)*28,h.z+Math.cos(this.spectateAngle)*u),this.look.set(h.x,62,h.z),this.camera.lookAt(this.look);return}this.target.lerp(e.root.position,1-Math.exp(-t*8)),this.currentYaw=n.yaw,this.currentPitch=n.pitch,this.currentDistance+=(n.zoomTarget-this.currentDistance)*(1-Math.exp(-t*6));const o=this.offset(this.currentYaw,this.currentPitch,this.currentDistance,e),r=this.target.clone().add(new L(0,e.height*.55,0)),l=this.target.clone().add(o);if(l.y=Math.max(l.y,12),this.city){const h=l.clone().sub(r),d=h.length();if(d>1){const u=this.city.raycastBuilding(r,h.clone().normalize(),d);u&&u.distance<d-2&&(l.copy(r).addScaledVector(h.normalize(),Math.max(24,u.distance-6)),l.y=Math.max(l.y,r.y+3))}}this.position.lerp(l,1-Math.exp(-t*6));const c=this.target.clone().add(new L(0,e.height*(.5+Math.sin(this.currentPitch)*.12),0));this.look.lerp(c,1-Math.exp(-t*9)),this.camera.position.copy(this.position),this.camera.position.x+=a.x*4,this.camera.position.y+=a.y*4,this.camera.lookAt(this.look)}cinematicPush(t,e=1){this.cinematic=.8*e,this.cinematicFocus=t}}const wh=(i,t,e)=>Math.max(t,Math.min(e,i)),fv=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-3*n)),Eh={mode:"battle",playerId:"godzilla2019",enemies:["ghidorah"],allies:[],map:"hongkong",weather:"rain",time:"sunset",intro:!0,title:"GODZILLA VS KING GHIDORAH"};class pv{constructor({renderer:t,settings:e,audio:n,ui:s,onExit:a}){this.renderer=t,this.settings=e,this.audio=n,this.ui=s,this.onExit=a,this.scene=new Nd,this.camera=new Fn(56,window.innerWidth/window.innerHeight,1,4500),this.camera.position.set(220,180,380),this.time=0,this.active=!1,this.paused=!1,this.mode="battle",this.config=null,this.monsters=[],this.player=null,this.introTimer=0,this.resultPending=0,this.resultShown=!1,this.stats={damageDealt:0,damageTaken:0,kills:0,startTime:0},this.spectate=!1,this.hasStarted=!1,this.objective="",this.subObjective="",this.tmp=new L,this.effects=new H1(this.scene,e),this.environment=new Y1(this.scene,e,this.effects),this.environment.attachRenderer(t),this.environment.onThunder=()=>this.audio.thunder(),this.heroLight=new io(14083327,.95),this.heroLight.position.set(0,240,360),this.heroLight.target.position.set(0,60,0),this.scene.add(this.heroLight,this.heroLight.target),this.heroOffset=new L,this.city=new ix(this.scene,e,this.effects,n),this.environment.attachCity(this.city),this.environment.setMapTheme(this.city.map),this.city.onDestruction=()=>{this.ui&&this.ui.toast("STRUCTURE COLLAPSED","info")},this.input=new dv(t,e),this.cameraRig=new uv(this.camera,e,this.effects),this.cameraRig.city=this.city,this.input.enabled=!1,this.input.onAction=o=>this.ui?.flashAction?.(o),this.bindUi(),this.setWeather("rain",!0),this.environment.setTimePreset("sunset"),this.city.setWetness(!0)}bindUi(){this.ui&&(this.ui.game=this,this.ui.onGameAction=(t,e)=>this.handleUiAction(t,e))}handleUiAction(t,e){switch(t){case"pause":this.pause();break;case"resume":this.resume();break;case"restart":this.restart();break;case"menu":this.exitToMenu();break;case"switch-monster":this.switchPlayer();break;case"weather":this.cycleWeather();break;case"time":this.cycleTime();break;case"set-weather":this.setWeather(e);break;case"set-time":this.setTime(e);break;case"spawn-monster":this.spawnSandboxMonster(e);break;case"spawn-vehicle":this.spawnSandboxVehicle(e);break;case"spawn-npc":this.spawnSandboxNPC();break;case"spawn-prop":this.spawnSandboxProp(e);break;case"spawn-building":this.spawnSandboxBuilding();break;case"toggle-ai":this.setAI(e);break;case"possess":this.switchPlayer(e);break;case"reset-world":this.resetWorld();break;case"spectate":this.setSpectate(e);break;case"rematch":this.restart();break;case"sandbox":this.start({...this.config,mode:"sandbox",title:"SANDBOX"});break}}start(t=Eh){this.config=JSON.parse(JSON.stringify(t)),this.mode=t.mode||"battle",this.spectate=!!t.spectate,this.resultPending=0,this.resultShown=!1,this.stats={damageDealt:0,damageTaken:0,kills:0,startTime:this.time},this.ui?.hideMenu(),this.ui?.closeOverlays(),this.clearMonsters(),this.effects.clear(),this.city.setMap(t.map||"hongkong",!1),this.environment.setMapTheme(this.city.map),this.city.reset(),this.city.setWetness(t.weather==="rain"||t.weather==="storm"),this.setWeather(t.weather||"clear",!0),this.setTime(t.time||"sunset"),this.environment.snapAtmosphere(),this.paused=!1,this.input.reset(),this.input.enabled=!0,this.input.yaw=0,this.input.pitch=.3,this.input.zoomTarget=this.mode==="battle"?185:205,this.introTimer=t.intro?2.4:0;const e=[];if(this.spectate){e.push({id:t.playerId||"godzilla2019",team:0,ai:!0,x:0,z:80,yaw:0});let s=0;for(const a of t.allies||[])e.push({id:a,team:0,ai:!0,x:-80+s*80,z:110,yaw:0}),s++;s=0;for(const a of t.enemies||[])e.push({id:a,team:1,ai:!0,x:Math.sin(Math.PI+s*.4)*-70,z:-90,yaw:Math.PI}),s++}else{e.push({id:t.playerId||"godzilla2019",team:0,ai:!1,x:0,z:90,yaw:0});let s=0;for(const a of t.allies||[])e.push({id:a,team:0,ai:!0,x:-90+s*90,z:130,yaw:0}),s++;s=0;for(const a of t.enemies||[]){const o=Math.PI+(s-((t.enemies||[]).length-1)/2)*.35;e.push({id:a,team:1,ai:!0,x:Math.sin(o)*-70,z:-90,yaw:Math.PI}),s++}}if(this.mode==="battle")for(const s of e)s.team===0&&!s.ai&&(s.x=0,s.z=48,s.yaw=0),s.team===1&&(s.x=(Math.random()-.5)*36,s.z=-74-Math.random()*16,s.yaw=Math.PI);for(const s of e){const a=this.addMonster(s.id,{team:s.team,x:s.x,z:s.z,yaw:s.yaw,ai:s.ai});s.ai===!1&&(this.player=a)}this.spectate&&(this.player=null),!this.player&&!this.spectate&&(this.player=this.monsters[0]||null),this.player&&this.player.setPlayer(!0),this.spectate?this.cameraRig.spectate=!0:this.cameraRig.spectate=!1;const n=this.player||this.monsters[0];n&&(this.mode==="battle"&&t.intro?(this.camera.position.set(215,165,315),this.cameraRig.look.set(0,55,10),this.camera.lookAt(this.cameraRig.look),this.cameraRig.startIntro(2.4),this.ui?.showVersus?.(this.player,this.monsters.filter(s=>s.team!==(this.player?.team??0)))):this.cameraRig.snapTo(n,this.input)),this.introTimer=this.cameraRig.intro,this.active=!0,this.hasStarted=!0,this.ui?.showHUD(this),this.ui?.closeOverlays(),this.updateObjective(),this.ui?.toast(this.mode==="battle"?"BATTLE START":this.mode==="sandbox"?"SANDBOX ONLINE":"FREE ROAM","info"),this.audio.setWeather(this.mode==="battle"?t.weather||"rain":t.weather||"clear"),this.mode==="battle"&&t.title&&this.ui?.showTitle?.(t.title),setTimeout(()=>{this.active&&this.player&&!this.player.dead&&this.audio.roar(this.player.def)},1200)}addMonster(t,e){const n=Ri(t),s=new cv(this,n,e);return this.monsters.push(s),s}clearMonsters(){for(const t of this.monsters)t.dispose();this.monsters=[],this.player=null}update(t){if(!this.active||this.paused)return;t=Math.min(t,.05),this.time+=t,this.environment.update(t,this.camera),this.city.update(t,this.camera,this.monsters);const e=this.player;if(e&&!e.dead&&!this.spectate){const o=this.input.getMove(this.input.yaw);e.intent.moveX=o.x,e.intent.moveZ=o.z,e.intent.run=this.input.run&&!this.input.block,e.intent.block=this.input.block,e.intent.attack=null,e.intent.special=!1,e.intent.dodge=!1,e.intent.jump=!1,e.intent.grab=!1,e.intent.roar=!1,e.intent.aimYaw=this.input.yaw;let r=null,l=1e9;const c=new L(-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw));for(const d of this.monsters){if(d===e||d.dead||d.team===e.team)continue;const u=d.root.position.clone().sub(e.root.position).setY(0),p=u.length();p<e.height*2.2&&p<l&&(u.normalize(),u.dot(c)>.1&&(r=d,l=p))}const h=this.input.consumeActions();for(const d of h)d==="light"||d==="heavy"||d==="tail"||d==="bite"||d==="stomp"?(r&&(e.intent.aimYaw=Math.atan2(-(r.root.position.x-e.root.position.x),-(r.root.position.z-e.root.position.z))),e.intent.attack=d):d==="special"?(e.intent.special=!0,r&&(e.intent.aimYaw=Math.atan2(-(r.root.position.x-e.root.position.x),-(r.root.position.z-e.root.position.z)))):d==="grab"?e.intent.grab=!0:d==="roar"?e.intent.roar=!0:d==="dodge"?e.intent.dodge=!0:d==="jump"&&(e.intent.jump=!0);e.state.grabbed&&this.input.keys.has("KeyG")&&e.throwGrabbed?.()}else e&&(e.intent.moveX=e.intent.moveZ=0,e.intent.attack=null,e.intent.special=!1,this.input.consumeActions());for(const o of this.monsters)o.update(t);this.effects.update(t,this.camera);const n=this.player&&!this.player.dead?this.player:this.monsters.find(o=>!o.dead)||null;n&&(this.spectate&&(this.cameraRig.spectate=!0),this.cameraRig.update(t,n,this.input,this.monsters),this.heroLight.position.copy(this.camera.position).add(this.heroOffset.set(0,60,0)),this.heroLight.target.position.set(n.root.position.x,n.root.position.y+n.height*.55,n.root.position.z),this.heroLight.target.updateMatrixWorld());const s=this.camera.aspect||1,a=this.cameraRig.cinematic>0?46:s<.8?66:s<1.1?60:56;this.camera.fov=fv(this.camera.fov,a,3,t),this.camera.updateProjectionMatrix(),this.introTimer>0&&(this.introTimer-=t,this.introTimer<=0&&this.ui?.hideVersus?.()),this.checkEnd(t),this.updateObjective(),this.ui?.updateHUD?.(this,t)}updateObjective(){if(this.mode==="battle"){const t=this.monsters.filter(n=>n.team!==(this.player?.team??0)&&!n.dead),e=t.map(n=>n.name.toUpperCase()).join(" + ");this.objective=t.length?`SLAY ${e}`:"HOSTILES ELIMINATED",this.subObjective=`${this.city.map.short} // ${this.environment.weather.toUpperCase()} // ${this.environment.hour.toFixed(1).padStart(4,"0")}:00`}else this.mode==="sandbox"?(this.objective="SANDBOX",this.subObjective="SPAWN, POSSESS, DESTROY"):(this.objective="FREE ROAM",this.subObjective=`${this.city.destructionCount} STRUCTURES DESTROYED`)}checkEnd(t){if(this.mode!=="battle"||this.resultShown||this.spectate||!this.player)return;const e=this.monsters.filter(o=>o.team!==this.player.team),n=this.monsters.filter(o=>o.team===this.player.team),s=e.some(o=>!o.dead),a=n.some(o=>!o.dead);!s&&e.length?(this.resultPending+=t,this.resultPending>1.5&&this.showResult(!0)):a||(this.resultPending+=t,this.resultPending>1.5&&this.showResult(!1))}showResult(t){if(this.resultShown)return;this.resultShown=!0,this.paused=!0,t?(this.audio.victory(),this.cameraRig.cinematic=2):this.audio.defeat();const e={time:Math.max(1,Math.round(this.time-this.stats.startTime)),destroyed:this.city.destructionCount,damage:Math.round(this.stats.damageDealt),kills:this.stats.kills};this.ui?.showResult?.(t,e)}onMonsterDeath(t,e){e===this.player&&this.stats.kills++,t===this.player&&(this.stats.damageTaken=Math.round(t.maxHp)),this.mode==="battle"&&!this.spectate&&(this.resultPending=0)}melee(t,e,n){const s=t.forward;t.root.position.clone().addScaledVector(s,t.radius*.5);const a=t.root.position.y+t.height*.52,o=n.range+t.radius*.45;let r=0;for(const d of this.monsters){if(d===t||d.dead||d.team===t.team&&this.mode!=="sandbox")continue;const u=d.root.position.clone().sub(t.root.position).setY(0),p=u.length();if(p>o+d.radius||(u.normalize(),u.dot(s)<Math.cos(Math.min(Math.PI,n.arc)/2)))continue;const v=d.root.position.clone().setY(a+(Math.random()-.5)*d.height*.2),g=n.damage*(1-Math.max(0,p-t.radius)/(o*2.2)),f=d.takeDamage(g,t,v,n.force,"impact");t===this.player&&(this.stats.damageDealt+=f),this.effects.sparks(v,10,16765578,18),this.effects.blood(v,4),r++}const l=t.root.position.clone().addScaledVector(s,n.range*.55).setY(Math.max(2,a*.7)),c=Math.max(t.radius,n.range*.65),h=this.city.destructionCount;return this.city.damageAt(l,c,n.damage*.9,{source:t}),this.city.destructionCount>h&&this.effects.shakeCamera(.35,.5),this.effects.dust(l,t.radius*.5,6,10129280),{hit:r,point:l}}aoe(t,e,n,s,a,o="impact",r={}){let l=0;for(const c of this.monsters){if(c===t||c.dead||c.team===t.team)continue;const h=c.root.position.distanceTo(e);if(h>n+c.radius)continue;const d=1-h/(n+c.radius);c.root.position.clone().sub(e).setY(0).normalize();const u=o==="firestorm"?"burn":o==="acid"||o==="toxicRain"||o==="sporeStorm"?"acid":o==="freezeBeam"?"freeze":o==="sonicWave"||o==="swarm"||o==="prismBeam"||o==="sonicTorrent"?"shock":"impact",p=c.takeDamage(s*(.45+d*.75),t,e.clone(),a*(.5+d),u);t===this.player&&(this.stats.damageDealt+=p),l++}return r.building!==!1&&this.city.damageAt(e,n,s*.8,{source:t}),r.color&&this.effects.shockwave(e,n,r.color),this.effects.shakeCamera(.3+n/100,.5),l}roarWave(t){const e=t.root.position;this.effects.shockwave(e,t.height*.9,t.def.colors.glow),this.effects.dust(e.clone(),t.radius*1.2,24,10129280),this.effects.shakeCamera(.3,.7),this.cameraRig.cinematic=Math.max(this.cameraRig.cinematic,.5);for(const n of this.monsters){if(n===t||n.dead)continue;if(n.root.position.distanceTo(e)<t.height*2.6)if(n.team===t.team)n.stamina=Math.min(n.maxStamina,n.stamina+18);else{n.balance-=12;const a=n.root.position.clone().sub(e).setY(0).normalize();n.velocity.addScaledVector(a,5),n.balance<=0&&n.knockdown(a,6)}}for(const n of this.city.pedestrians)n.group.position.distanceTo(e)<220&&(n.panic=1)}findGrabTarget(t){const e=t.forward;let n=null,s=1e9;for(const a of this.monsters){if(a===t||a.dead||a.team===t.team)continue;const o=a.root.position.clone().sub(t.root.position).setY(0),r=o.length();r>t.radius+a.radius+t.height*.22||(o.normalize(),!(o.dot(e)<.15)&&r<s&&(s=r,n=a))}return n}beamTarget(t,e,n,s){const a=new ra(e,n.clone().normalize());let o={point:e.clone().addScaledVector(n,s),distance:s,monster:null,building:null};for(const l of this.monsters){if(l===t||l.dead||l.team===t.team)continue;const c=l.root.position.clone().add(new L(0,l.height*.55,0)),h=new As(c,l.height*.32),d=a.intersectSphere(h,new L);if(d){const u=d.distanceTo(e);u<o.distance&&(o={point:d,distance:u,monster:l,building:null})}}const r=this.city.raycastBuilding(e,n,Math.min(s,o.distance));if(r&&(o={point:r.point,distance:r.distance,monster:null,building:r.building}),n.y<-.02){const l=-e.y/n.y;l>0&&l<o.distance&&(o={point:e.clone().addScaledVector(n,l).setY(.6),distance:l,monster:null,building:null})}return o}spawnBeam(t,e,n,s,a,o,r=0){const l=e.clone();r&&l.add(new L((Math.random()-.5)*r,(Math.random()-.5)*r,(Math.random()-.5)*r));const c=this.beamTarget(t,l,n,s.range),h=this.effects.beam({start:l,end:c.point,color:s.color,secondary:s.secondary,width:a,duration:o});return{start:l,effect:h,target:c,dead:!1}}beamDamage(t,e,n,s){const a=n.damage*(n.beamDamage??.28),o=n.beamStatus??(n.type==="freezeBeam"?"freeze":"impact");if(e.monster){e.monster.root.position.clone().sub(t.root.position).setY(0).normalize();const r=e.monster.takeDamage(a,t,e.point,n.beamForce??6,o);t===this.player&&(this.stats.damageDealt+=r),this.effects.sparks(e.point,Math.round(6+(n.beamWidth??1)*2),n.color,12)}else e.building?(e.building.damage(a*(n.beamBuilding??1.5),e.point,{source:t}),this.effects.glass(e.point,5),this.effects.dust(e.point,3,4,10129280),o==="burn"&&this.effects.fire(e.point,3,n.color,1.4)):(this.city.damageAt(e.point,n.beamSplashRadius??9,a*(n.beamSplash??.8),{source:t}),this.effects.dust(e.point,5,4,10129280),o==="burn"&&this.effects.fire(e.point,2,n.color,1.2));n.type==="freezeBeam"&&this.effects.ice(e.point,5),(n.type==="webShot"||o==="acid")&&this.effects.acid(e.point,8,n.color),(n.type==="swarm"||n.type==="prismBeam"||n.type==="sonicTorrent")&&this.effects.sparks(e.point,10,n.color,20),t===this.player&&this.effects.shakeCamera(n.beamShake??.1,.2)}cycleWeather(){const t=["clear","rain","storm","fog"],e=t.indexOf(this.environment.weather);this.setWeather(t[(e+1)%t.length])}setWeather(t,e=!1){this.environment.setWeather(t,!0),this.audio.setWeather(t),this.city.setWetness(t==="rain"||t==="storm"),this.ui?.setWeatherLabel?.(t),e||this.ui?.toast(`WEATHER // ${t.toUpperCase()}`,"info")}cycleTime(){const t=["sunrise","day","sunset","night"],e=this.environment.hour;let n=e<8?0:e<16.5?1:e<20?2:3;this.setTime(t[(n+1)%t.length])}setTime(t){this.environment.setTimePreset(t),this.ui?.setTimeLabel?.(t),this.ui?.toast(`TIME // ${t.toUpperCase()}`,"info")}pause(){!this.active||this.resultShown||(this.paused=!0,this.ui?.openPause?.())}resume(){this.paused=!1,this.ui?.closeOverlays()}restart(){const t=JSON.parse(JSON.stringify(this.config||Eh));this.resultShown=!1,this.start(t)}exitToMenu(){this.active=!1,this.paused=!1,this.input.enabled=!1,this.input.reset(),this.ui?.hideHUD?.(),this.ui?.closeOverlays(),this.ui?.showMenu?.(),this.clearMonsters(),this.effects.clear(),this.onExit?.()}switchPlayer(t=null){const e=this.monsters.filter(s=>!s.dead);if(!e.length)return;let n;if(typeof t=="number"&&this.monsters[t]&&!this.monsters[t].dead)n=this.monsters[t];else{const s=this.player?e.indexOf(this.player):-1;n=e[(s+1)%e.length]}n===this.player&&!this.spectate||(this.player&&this.player.setPlayer(!1),this.player=n,this.spectate=!1,this.settings.set("disableControl",!1,!0),n.setPlayer(!0),this.cameraRig.spectate=!1,this.cameraRig.snapTo(n,this.input),this.ui?.applySettingsView?.(),this.ui?.toast(`NOW CONTROLLING ${n.name.toUpperCase()}`,"info"),this.updateObjective())}setSpectate(t){if(this.spectate=!!t,this.cameraRig.spectate=this.spectate,this.spectate){this.player&&this.player.setPlayer(!1),this.player=null;for(const e of this.monsters)e.setAI(!0)}else if(this.player)this.player.setPlayer(!0);else{const e=this.monsters.find(n=>!n.dead);e&&(this.player=e,e.setPlayer(!0),this.cameraRig.snapTo(e,this.input))}this.ui?.toast(this.spectate?"SPECTATOR MODE":"CONTROL RESTORED","info")}setAI(t){for(const e of this.monsters)e!==this.player&&e.setAI(t);this.ui?.toast(`AI ${t?"ENABLED":"DISABLED"}`,"info")}spawnSandboxMonster(t,e={}){if(!t)return;const n=this.spawnPoint(130),s=e.team??1,a=this.spectate||e.ai!==!1,o=this.addMonster(t,{team:s,x:n.x,z:n.z,yaw:Math.atan2(-(this.player?.root.position.x-n.x||0),-(this.player?.root.position.z-n.z||-1)),ai:a});return this.effects.dust(o.root.position.clone(),o.radius,20,11049606),this.ui?.toast(`${o.name.toUpperCase()} SPAWNED`,"info"),this.ui?.refreshSandbox&&this.ui.refreshSandbox(this),o}spawnSandboxVehicle(t="car"){const e=this.spawnPoint(80),n=this.city.spawnVehicle(t,e);return this.ui?.toast("VEHICLE DEPLOYED","info"),n}spawnSandboxNPC(){const t=this.spawnPoint(70),e=this.city.spawnNPC(t);return this.ui?.toast("CIVILIAN DEPLOYED","info"),e}spawnSandboxProp(t="tree"){const e=this.spawnPoint(90),n=this.city.spawnProp(t,e);return this.ui?.toast("PROP DEPLOYED","info"),n}spawnSandboxBuilding(){const t=this.spawnPoint(150),e=this.city.spawnBuilding(t.x,t.z,24+Math.random()*18,24+Math.random()*18,60+Math.random()*120);return this.ui?.toast("STRUCTURE DEPLOYED","info"),e}spawnPoint(t=100){const e=this.player?this.player.root.position:this.camera.position,n=new L(-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw)),s=e.clone().addScaledVector(n,t);s.y=0,s.x=wh(s.x,-380,380),s.z=wh(s.z,-380,380);const a=this.city.collideCircle(s.x,s.z,20);return s.x+=a.pushX,s.z+=a.pushZ,s}resetWorld(){this.city.reset(),this.effects.clear(),this.ui?.toast("WORLD RESET","info")}setWeatherLabel(){}}const ao=(i,t,e)=>Math.max(t,Math.min(e,i)),Ti=i=>"#"+i.toString(16).padStart(6,"0");function Ai(i,t=""){const e=`<svg class="titan-svg ${t}" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">`,n="</svg>";switch(i){case"kong":return`${e}<path d="M42 34c-6-6-15-4-17 4-2 9 4 15 9 17l-3 16c-2 12 4 22 8 25l-8 14h12l6-10h8l6 10h12l-8-14c4-3 10-13 8-25l-3-16c5-2 11-8 9-17-2-8-11-10-17-4-4 4-8 6-12 6s-8-2-12-6Z" fill="currentColor" fill-opacity=".13"/><path d="M48 44h24M44 52c4 4 10 5 16 5s12-1 16-5"/><circle cx="51" cy="37" r="2.2" fill="currentColor"/><circle cx="69" cy="37" r="2.2" fill="currentColor"/><path d="M30 70c-8 3-14 10-15 20M90 70c8 3 14 10 15 20"/>${n}`;case"ghidorah":return`${e}<path d="M60 108c-8-18-6-32 0-44 6 12 8 26 0 44Z" fill="currentColor" fill-opacity=".13"/><path d="M60 66C50 54 38 45 28 34c-7-8-2-18 6-16 8 2 12 10 17 18M60 66c10-12 22-21 32-32 7-8 2-18-6-16-8 2-12 10-17 18M60 70c-4-14-4-26 0-38 4 12 4 24 0 38Z"/><path d="M20 18l-5-7 8 2 2-8 5 8M100 18l5-7-8 2-2-8-5 8"/><path d="M44 48c-4 6-4 10 0 14M76 48c4 6 4 10 0 14"/><path d="M38 84c-8-4-14-10-16-18M82 84c8-4 14-10 16-18"/>${n}`;case"mecha":return`${e}<path d="M60 12 38 22v18l8 8v16l-8 6v18l10 10h24l10-10V70l-8-6V48l8-8V22L60 12Z" fill="currentColor" fill-opacity=".13"/><path d="M46 34h28M46 42h28M44 66h32M44 76h32"/><path d="M50 26l10-6 10 6-10 6-10-6Z"/><path d="M36 54 20 70l4 10 12-14M84 54l16 16-4 10-12-14"/><path d="M48 92l-4 16M72 92l4 16"/>${n}`;case"rodan":return`${e}<path d="M60 44c-8 0-14 8-14 18 0 10 6 18 14 18s14-8 14-18c0-10-6-18-14-18Z" fill="currentColor" fill-opacity=".13"/><path d="M50 52 12 30l18 30-14 8 26 4M70 52l38-22-18 30 14 8-26 4"/><path d="M60 80l-8 24 8-8 8 8-8-24Z"/><path d="M54 38c2-8 10-8 12 0"/><path d="M52 50h16"/><path d="M56 58c3 2 5 2 8 0"/>${n}`;case"mothra":return`${e}<path d="M60 40c-10-18-30-28-44-20-10 6-8 24 2 38 8 12 22 22 34 26M60 40c10-18 30-28 44-20 10 6 8 24-2 38-8 12-22 22-34 26" fill="currentColor" fill-opacity=".13"/><path d="M60 40v56M60 52c-8-6-14-10-22-12M60 52c8-6 14-10 22-12M60 68c-6-4-12-6-18-6M60 68c6-4 12-6 18-6"/><path d="M54 30c-4-8-2-14 4-16M66 30c4-8 2-14-4-16"/><circle cx="60" cy="36" r="4"/>${n}`;case"shimo":return`${e}<path d="M20 72c4-18 20-28 40-28s36 10 40 28c2 10-4 20-14 22H34c-10-2-16-12-14-22Z" fill="currentColor" fill-opacity=".13"/><path d="M38 46l-8-18 14 12 8-20 6 18 8-20 6 20 14-12-8 18M28 96v12M44 96v12M76 96v12M92 96v12"/><path d="M26 70c-8-4-12-10-14-18M100 68c8-4 12-10 14-18"/><circle cx="44" cy="58" r="2.2" fill="currentColor"/><circle cx="76" cy="58" r="2.2" fill="currentColor"/><path d="M50 68h20"/>${n}`;case"scylla":return`${e}<path d="M60 42c-9 0-16 8-16 18s7 18 16 18 16-8 16-18-7-18-16-18Z" fill="currentColor" fill-opacity=".13"/><path d="M48 48 20 30l12 24-18 6 22 8M72 48l28-18-12 24 18 6-22 8M44 72 16 84l18 10 12-14M76 72l28 12-18 10-12-14M52 76 40 104M68 76l12 28"/><path d="M50 38c-6-10-2-18 4-22M70 38c6-10 2-18-4-22"/><circle cx="55" cy="55" r="2" fill="currentColor"/><circle cx="65" cy="55" r="2" fill="currentColor"/>${n}`;case"tiamat":return`${e}<path d="M60 14c14 8 20 22 16 36-4 14-16 22-16 36 0 8 4 14 10 18M60 14c-14 8-20 22-16 36 4 14 16 22 16 36 0 8-4 14-10 18" fill="currentColor" fill-opacity=".13"/><path d="M60 20v70M60 30c-8 4-12 10-12 16M60 30c8 4 12 10 12 16M60 60c-10 4-14 12-14 20M60 60c10 4 14 12 14 20"/><path d="M48 24 36 16l2 14M72 24l12-8-2 14M44 42 30 38l8 12M76 42l14-4-8 12"/><circle cx="60" cy="22" r="4"/>${n}`;case"behemoth":return`${e}<path d="M18 68c2-14 14-24 30-24h24c16 0 28 10 30 24 2 12-6 22-18 22H36c-12 0-20-10-18-22Z" fill="currentColor" fill-opacity=".13"/><path d="M30 46 20 28l16 10 6-16 8 16 8-16 6 16 16-10-10 18"/><path d="M42 64c8-6 28-6 36 0M36 88v14M52 88v14M68 88v14M84 88v14"/><path d="M28 60c-10 4-16 12-16 22M92 60c10 4 16 12 16 22"/><circle cx="48" cy="56" r="2.2" fill="currentColor"/><circle cx="72" cy="56" r="2.2" fill="currentColor"/>${n}`;case"methuselah":return`${e}<path d="M14 72c4-20 22-34 46-34s42 14 46 34c2 12-8 22-22 22H36c-14 0-24-10-22-22Z" fill="currentColor" fill-opacity=".13"/><path d="M26 56 18 30l16 12 10-24 10 22 12-24 8 24 16-12-10 28"/><path d="M34 84v16M50 84v16M70 84v16M86 84v16"/><path d="M24 66c-8 2-14 8-16 16M96 66c8 2 14 8 16 16"/><circle cx="48" cy="60" r="2.2" fill="currentColor"/><circle cx="72" cy="60" r="2.2" fill="currentColor"/>${n}`;case"muto":return`${e}<path d="M60 30c-8 0-14 8-14 18s6 18 14 18 14-8 14-18-6-18-14-18Z" fill="currentColor" fill-opacity=".13"/><path d="M50 36 34 16l6 20-16 4 18 10M70 36l16-20-6 20 16 4-18 10"/><path d="M48 64 28 82l14 10M72 64l20 18-14 10M52 66 44 104M68 66l8 38"/><path d="M54 28l-6-16M66 28l6-16"/><circle cx="55" cy="46" r="2" fill="currentColor"/><circle cx="65" cy="46" r="2" fill="currentColor"/>${n}`;case"skullcrawler":return`${e}<path d="M20 58c0-14 14-24 34-24h16c18 0 30 10 30 22 0 14-14 24-32 24H46c-16 0-26-8-26-22Z" fill="currentColor" fill-opacity=".13"/><path d="M30 44 18 30l16 2 4-14 10 14M60 34 70 18l4 16 14-4-10 16"/><path d="M36 80 22 100l18-6M84 80l14 20-18-6"/><path d="M38 62h44M44 70c8 6 24 6 32 0"/><circle cx="44" cy="52" r="2.2" fill="currentColor"/><circle cx="76" cy="52" r="2.2" fill="currentColor"/>${n}`;case"warbat":return`${e}<path d="M60 104c-10-18-8-34 0-48 8 14 10 30 0 48Z" fill="currentColor" fill-opacity=".13"/><path d="M60 56C48 44 34 36 22 26c-6-6-2-16 6-14 10 2 16 10 24 20M60 56c12-12 26-20 38-30 6-6 2-16-6-14-10 2-16 10-24 20"/><path d="M60 62c-6-10-6-20 0-30 6 10 6 20 0 30Z"/><path d="M24 20l-4-8 8 2 2-8 4 8M96 20l4-8-8 2-2-8-4 8"/><path d="M46 72c-6 6-6 12 0 16M74 72c6 6 6 12 0 16"/><circle cx="54" cy="46" r="2" fill="currentColor"/><circle cx="66" cy="46" r="2" fill="currentColor"/>${n}`;case"anguirus":return`${e}<path d="M16 70c2-16 18-28 44-28s42 12 44 28c2 12-8 22-22 22H38c-14 0-24-10-22-22Z" fill="currentColor" fill-opacity=".13"/><path d="M24 54 14 34l18 10 6-18 10 16 12-20 10 20 10-16 6 18 18-10-10 20"/><path d="M34 86v16M50 86v16M70 86v16M86 86v16"/><path d="M30 62c-8 4-12 10-14 18M90 62c8 4 12 10 14 18"/><path d="M100 78l10 4-8 8"/><circle cx="46" cy="60" r="2.2" fill="currentColor"/><circle cx="74" cy="60" r="2.2" fill="currentColor"/>${n}`;case"baragon":return`${e}<path d="M20 68c2-14 16-24 38-24h8c20 0 34 10 36 24 2 12-8 22-22 22H40c-14 0-22-10-20-22Z" fill="currentColor" fill-opacity=".13"/><path d="M44 46 36 26l14 10 4-18 8 16 10-14 2 18 14-10-8 20"/><path d="M36 86v16M52 86v16M68 86v16M84 86v16"/><path d="M28 60c-10 2-16 10-16 20M92 60c10 2 16 10 16 20"/><path d="M28 44 18 32l14 2M92 44l10-12-14 2"/><circle cx="48" cy="60" r="2.2" fill="currentColor"/><circle cx="72" cy="60" r="2.2" fill="currentColor"/>${n}`;case"destoroyah":return`${e}<path d="M60 24c-10 0-18 10-18 24 0 12 6 22 18 22s18-10 18-22c0-14-8-24-18-24Z" fill="currentColor" fill-opacity=".13"/><path d="M60 8 48 0l8 14M60 8l12-8-8 14"/><path d="M42 48 10 30l20 30-16 8 30 4M78 48l32-18-20 30 16 8-30 4"/><path d="M48 68 36 104l12-10 12 10-8-36M72 68l12 36-12-10-12 10 8-36"/><path d="M34 44 16 40l10 12M86 44l18-4-10 12"/><circle cx="52" cy="38" r="2.2" fill="currentColor"/><circle cx="68" cy="38" r="2.2" fill="currentColor"/>${n}`;default:return`${e}<path d="M60 20c-12 0-20 10-18 24l4 22c-10 6-16 18-14 32 1 8 6 14 12 16l-4 12h12l6-10h8l6 10h12l-4-12c6-2 11-8 12-16 2-14-4-26-14-32l4-22c2-14-6-24-18-24Z" fill="currentColor" fill-opacity=".13"/><path d="M60 20 48 2l8 16M60 20l12-18-8 16M50 34c-8-10-16-14-24-14l10 14M70 34c8-10 16-14 24-14l-10 14M44 48l16 8 16-8M52 64h16M52 74h16"/><circle cx="52" cy="38" r="2.2" fill="currentColor"/><circle cx="68" cy="38" r="2.2" fill="currentColor"/><path d="M30 96c8 4 20 6 30 6s22-2 30-6"/>${n}`}}function Ka(i,t,e=100){return`<div class="stat-row"><span>${i}</span><div class="stat-track"><i style="width:${ao(t/e*100,3,100)}%"></i></div><b>${Math.round(t)}</b></div>`}function mv(i){return i<5?"NIGHT":i<8?"SUNRISE":i<17?"DAY":i<20?"SUNSET":"NIGHT"}class gv{constructor({settings:t,audio:e}){this.settings=t,this.audio=e,this.game=null,this.selectedId="godzilla2019",this.opponentId="ghidorah",this.mode="battle",this.map="hongkong",this.weather="storm",this.time="sunset",this.force="duel",this.sandboxTeam=1,this.returnToPause=!1,this.toastCount=0,this.minimapTimer=0,this.lastHud={},this.timers={},this.root=document.getElementById("ui"),this.root.innerHTML=this.template(),this.cache(),this.buildRoster(),this.buildRivals(),this.buildSandboxRoster(),this.bind(),this.selectMonster(this.selectedId,!0),this.setMode("battle",!0),this.applySettingsView(),this.applyHudVisibility()}template(){return`
    <div id="loading" class="loading">
      <div class="load-emblem">${Ai("godzilla")}</div>
      <div class="load-title">TITAN<span>BOX</span></div>
      <div class="load-bar"><i></i></div>
      <div class="load-copy">CALIBRATING TITAN SIGNATURES</div>
    </div>

    <section id="menu" class="screen menu">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${Ai("godzilla")}</div>
          <div class="brand-copy"><b>TITAN BOX</b><span>MONSTERVERSE SIMULATION</span></div>
        </div>
        <nav class="topnav">
          <button class="nav-btn" data-scroll="roster-wrap">COLLECTION</button>
          <button class="nav-btn" data-open="settings">SETTINGS</button>
          <button class="nav-btn" data-open="controls">CONTROLS</button>
          <button class="nav-btn" data-open="about">INTEL</button>
        </nav>
      </header>

      <div class="menu-scroll">
        <div class="menu-hero">
          <div class="hero-copy">
            <div class="eyebrow"><span class="live-dot"></span> MONARCH SYSTEM ONLINE // <span id="menu-region">HONG KONG</span></div>
            <div class="title-lockup">
              <span class="title-kicker">MONSTERVERSE // TITAN RESPONSE</span>
              <h1 class="hero-title">TITAN<span>BOX</span></h1>
            </div>
            <p class="hero-sub">Choose your titan. Establish the battlefield. Survive the encounter.</p>

            <div class="mode-grid">
              <button class="mode-card active" data-mode="battle">
                <span class="mode-num">01 // DUEL</span><b>QUICK BATTLE</b><span>Head-to-head encounter</span>
              </button>
              <button class="mode-card" data-mode="roam">
                <span class="mode-num">02 // EXPLORE</span><b>FREE ROAM</b><span>Open battlefield</span>
              </button>
              <button class="mode-card" data-mode="sandbox">
                <span class="mode-num">03 // CONTROL</span><b>TITAN SANDBOX</b><span>Deploy the collection</span>
              </button>
            </div>

            <div class="launch-row">
              <button id="launch" class="btn btn-primary"><span id="launch-label">DEPLOY</span><kbd>ENTER</kbd></button>
              <button class="btn btn-ghost" data-open="controls">HOW TO PLAY</button>
            </div>

            <div class="hero-stats">
              <div><b id="stat-titans">${Tn.length}</b><span>TITANS</span></div>
              <div><b>03</b><span>BATTLEFIELDS</span></div>
              <div><b>&infin;</b><span>CHAOS</span></div>
            </div>
            <div class="launch-summary" id="launch-summary"></div>
          </div>

          <aside class="dossier" id="dossier">
            <div class="dossier-head"><span>SELECTED TITAN</span><span id="dossier-index">01 / 14</span></div>
            <div class="portrait-wrap">
              <div class="portrait-rings"></div>
              <div class="portrait" id="menu-portrait"></div>
              <div class="portrait-scan"></div>
            </div>
            <div class="dossier-title">
              <div><span id="menu-era">2019</span><h2 id="menu-name">Godzilla 2019</h2></div>
              <span class="family-tag" id="menu-family">GODZILLA</span>
            </div>
            <p class="tagline" id="menu-tagline"></p>
            <div class="stat-list" id="menu-stats"></div>
            <div class="ability-list" id="menu-abilities"></div>
            <div class="rival-block">
              <div class="rival-head"><span>SELECT RIVAL</span><span id="rival-name">KING GHIDORAH</span></div>
              <div class="chips rival-chips" id="opponent-chips"></div>
            </div>
          </aside>
        </div>

        <div class="config-strip">
          <div class="config-block">
            <label>BATTLEFIELD</label>
            <div class="chips" id="map-chips">
              ${zl.map(t=>`<button class="chip${t.id==="hongkong"?" active":""}" data-map="${t.id}">${t.short}</button>`).join("")}
            </div>
          </div>
          <div class="config-block">
            <label>ENEMY FORCE</label>
            <div class="chips" id="force-chips">
              <button class="chip active" data-force="duel">DUEL <em>1v1</em></button>
              <button class="chip" data-force="assault">ASSAULT <em>2v1</em></button>
              <button class="chip" data-force="gauntlet">GAUNTLET <em>3v1</em></button>
              <button class="chip" data-force="war">WAR <em>2v2</em></button>
            </div>
          </div>
          <div class="config-block">
            <label>WEATHER</label>
            <div class="chips" id="weather-chips">
              <button class="chip" data-weather="clear">CLEAR</button>
              <button class="chip" data-weather="rain">RAIN</button>
              <button class="chip active" data-weather="storm">STORM</button>
              <button class="chip" data-weather="fog">FOG</button>
            </div>
          </div>
          <div class="config-block">
            <label>TIME OF DAY</label>
            <div class="chips" id="time-chips">
              <button class="chip" data-time="sunrise">SUNRISE</button>
              <button class="chip" data-time="day">DAY</button>
              <button class="chip active" data-time="sunset">SUNSET</button>
              <button class="chip" data-time="night">NIGHT</button>
            </div>
          </div>
        </div>

        <div class="roster-wrap" id="roster-wrap">
          <div class="section-head"><span>MONSTER COLLECTION</span><span id="roster-count">14 SIGNATURES</span></div>
          <div class="roster" id="roster"></div>
        </div>
      </div>

      <footer class="menu-foot">
        <span>BUILD 1.0 // WEBGL</span>
        <span>DESKTOP + MOBILE</span>
        <span>HEADPHONES RECOMMENDED</span>
      </footer>
    </section>

    <section id="hud" class="hud hidden">
      <div class="hud-top">
        <div class="objective-card">
          <span class="hud-mode" id="hud-mode">QUICK BATTLE</span>
          <b id="hud-objective">SLAY KING GHIDORAH</b>
          <small id="hud-sub">HONG KONG // STORM</small>
        </div>
        <div class="hud-center">
          <div class="clock" id="hud-clock">00:00</div>
          <div class="mini-chips"><span id="hud-weather">STORM</span><span id="hud-time">SUNSET</span></div>
        </div>
        <div class="hud-tools">
          <button class="icon-btn" data-game="pause" aria-label="Pause">II</button>
          <button class="icon-btn" data-open="settings" aria-label="Settings">&#9881;</button>
        </div>
      </div>

      <div class="hud-bottom">
        <div class="player-card" id="player-card">
          <div class="player-id">
            <span class="player-team" id="player-team">ALPHA</span>
            <b id="player-name">GODZILLA</b>
            <span class="player-hp-label" id="player-hp-label">1380</span>
          </div>
          <div class="bar hp"><i id="player-hp"></i><span class="bar-ticks"></span></div>
          <div class="bar stamina"><i id="player-stamina"></i></div>
          <div class="player-sub">
            <span id="player-status">READY</span>
            <span class="special-mini"><i id="special-cooldown"></i><em id="special-name">NUCLEAR PULSE</em></span>
          </div>
        </div>

        <div class="ability-bar" id="ability-bar">
          <button class="ability" data-action="light"><kbd>LMB</kbd><b>STRIKE</b></button>
          <button class="ability" data-action="heavy"><kbd>RMB</kbd><b>HEAVY</b></button>
          <button class="ability special" data-action="special"><kbd>E</kbd><b id="ability-special">SPECIAL</b></button>
          <button class="ability" data-action="grab"><kbd>G</kbd><b>GRAB</b></button>
          <button class="ability" data-action="roar"><kbd>R</kbd><b>ROAR</b></button>
          <button class="ability" data-action="dodge"><kbd>Q</kbd><b>DODGE</b></button>
          <button class="ability" data-action="jump"><kbd>SPC</kbd><b>JUMP</b></button>
          <button class="ability" data-action="block"><kbd>C</kbd><b>BLOCK</b></button>
        </div>

        <div class="minimap-wrap">
          <canvas id="minimap" width="180" height="180"></canvas>
          <span id="minimap-map">HONG KONG</span>
          <em id="minimap-count">2 TITANS</em>
        </div>
      </div>

      <div id="sandbox-panel" class="sandbox-panel hidden">
        <div class="sandbox-head"><span>SANDBOX CONTROL</span><button class="mini-x" data-game="toggle-sandbox">&times;</button></div>
        <div class="sandbox-tabs">
          <button class="active" data-sandbox-tab="monsters">MONSTERS</button>
          <button data-sandbox-tab="world">WORLD</button>
        </div>
        <div class="sandbox-body">
          <div class="sandbox-pane" data-sandbox-pane="monsters">
            <div class="sandbox-label">DEPLOY TEAM</div>
            <div class="chips compact" id="sandbox-team">
              <button class="chip" data-sandbox-team="0">ALPHA</button>
              <button class="chip active" data-sandbox-team="1">OMEGA</button>
              <button class="chip" data-sandbox-team="2">GAMMA</button>
            </div>
            <div class="sandbox-label">TITAN</div>
            <div class="sandbox-grid" id="sandbox-roster"></div>
            <div class="sandbox-row">
              <button class="btn btn-small" data-game="toggle-ai">TOGGLE AI</button>
              <span class="sandbox-note" id="sandbox-count">1 ACTIVE</span>
            </div>
          </div>
          <div class="sandbox-pane hidden" data-sandbox-pane="world">
            <div class="sandbox-label">VEHICLES</div>
            <div class="sandbox-grid">
              <button data-spawn-type="car">CAR</button>
              <button data-spawn-type="truck">TRUCK</button>
              <button data-spawn-type="bus">BUS</button>
            </div>
            <div class="sandbox-label">LIFE</div>
            <div class="sandbox-grid">
              <button data-spawn-type="npc">CIVILIAN</button>
              <button data-spawn-type="tree">TREE</button>
              <button data-spawn-type="barrel">BARREL</button>
            </div>
            <div class="sandbox-label">STRUCTURES</div>
            <div class="sandbox-grid">
              <button data-spawn-type="building">BUILDING</button>
              <button data-spawn-type="streetlight">STREETLIGHT</button>
            </div>
            <div class="sandbox-label">ENVIRONMENT</div>
            <div class="chips compact">
              <button class="chip" data-sandbox-weather="clear">CLEAR</button>
              <button class="chip" data-sandbox-weather="storm">STORM</button>
              <button class="chip" data-sandbox-weather="fog">FOG</button>
            </div>
            <div class="sandbox-row">
              <button class="btn btn-small danger" data-game="reset-world">RESET WORLD</button>
            </div>
          </div>
        </div>
      </div>

      <div class="mobile-controls" id="mobile-controls">
        <div class="joystick" id="joystick"><div class="joystick-knob" id="joystick-knob"></div></div>
        <div class="mobile-actions">
          <button class="mob-btn attack" data-action="light">STRIKE</button>
          <button class="mob-btn" data-action="heavy">HEAVY</button>
          <button class="mob-btn special" data-action="special">SPECIAL</button>
          <button class="mob-btn" data-action="grab">GRAB</button>
          <button class="mob-btn" data-action="dodge">DODGE</button>
          <button class="mob-btn" data-action="roar">ROAR</button>
          <button class="mob-btn" data-action="jump">JUMP</button>
          <button class="mob-btn block" data-mobile-hold="block">BLOCK</button>
          <button class="mob-btn run" data-mobile-hold="run">RUN</button>
        </div>
      </div>
    </section>

    <div id="overlay" class="overlay hidden">
      <div class="modal pause-modal" id="pause-modal">
        <div class="modal-head"><span>SIMULATION PAUSED</span><button class="mini-x" data-close>&times;</button></div>
        <div class="pause-title">HOLD THE LINE</div>
        <div class="pause-grid">
          <button class="btn btn-primary" data-game="resume">RESUME</button>
          <button class="btn btn-ghost" data-open="settings">SETTINGS</button>
          <button class="btn btn-ghost" data-game="restart">RESTART BATTLE</button>
          <button class="btn btn-ghost" data-game="switch-monster">SWITCH TITAN</button>
          <button class="btn btn-ghost" data-game="spectate">SPECTATE</button>
          <button class="btn btn-ghost danger" data-game="menu">QUIT TO MENU</button>
        </div>
        <div class="pause-hint">ESC RESUME // P PAUSE // F2 SCREENSHOT</div>
      </div>

      <div class="modal settings-modal" id="settings-modal">
        <div class="modal-head"><span>SYSTEM CONFIG</span><button class="mini-x" data-close>&times;</button></div>
        <div class="settings-scroll">
          <div class="setting-row">
            <label>QUALITY PRESET</label>
            <div class="seg" id="quality-seg">
              <button data-quality="low">LOW</button>
              <button data-quality="medium">MEDIUM</button>
              <button data-quality="high">HIGH</button>
              <button data-quality="ultra">ULTRA</button>
            </div>
          </div>
          <div class="setting-row">
            <label>RENDER RESOLUTION <output id="resolution-out">100%</output></label>
            <input type="range" id="resolution" data-setting="resolution" min="50" max="100" step="5" />
          </div>
          <div class="setting-row">
            <label>PARTICLE DENSITY</label>
            <select data-setting="particles">
              <option value="low">LOW</option><option value="medium">MEDIUM</option><option value="high">HIGH</option><option value="ultra">ULTRA</option>
            </select>
          </div>
          <div class="setting-row">
            <label>DESTRUCTION DETAIL</label>
            <select data-setting="destruction">
              <option value="low">LOW</option><option value="medium">MEDIUM</option><option value="high">HIGH</option>
            </select>
          </div>
          <div class="setting-row">
            <label>FRAME RATE CAP</label>
            <select data-setting="fpsLimit">
              <option value="30">30 FPS</option><option value="60">60 FPS</option><option value="120">120 FPS</option><option value="0">UNCAPPED</option>
            </select>
          </div>
          <div class="toggle-grid">
            <label class="switch"><input type="checkbox" data-setting="shadows" /><i></i><span>SHADOWS</span></label>
            <label class="switch"><input type="checkbox" data-setting="bloom" /><i></i><span>GLOW / BLOOM</span></label>
            <label class="switch"><input type="checkbox" data-setting="cameraShake" /><i></i><span>CAMERA SHAKE</span></label>
            <label class="switch"><input type="checkbox" data-setting="sound" /><i></i><span>SOUND FX</span></label>
            <label class="switch"><input type="checkbox" data-setting="music" /><i></i><span>MUSIC / AMBIENCE</span></label>
            <label class="switch"><input type="checkbox" data-setting="hud" /><i></i><span>HUD</span></label>
            <label class="switch"><input type="checkbox" data-setting="disableControl" /><i></i><span>DISABLE CONTROLLING KAIJUS</span></label>
          </div>
        </div>
        <div class="modal-foot"><span>CHANGES APPLY LIVE</span><button class="btn btn-primary" data-close>DONE</button></div>
      </div>

      <div class="modal controls-modal" id="controls-modal">
        <div class="modal-head"><span>FIELD MANUAL</span><button class="mini-x" data-close>&times;</button></div>
        <div class="controls-grid">
          <div>
            <h3>ON FOOT // DESKTOP</h3>
            <div class="key-row"><kbd>W A S D</kbd><span>MOVE</span></div>
            <div class="key-row"><kbd>SHIFT</kbd><span>RUN</span></div>
            <div class="key-row"><kbd>MOUSE</kbd><span>ORBIT CAMERA</span></div>
            <div class="key-row"><kbd>LMB</kbd><span>LIGHT ATTACK</span></div>
            <div class="key-row"><kbd>RMB</kbd><span>HEAVY ATTACK</span></div>
            <div class="key-row"><kbd>E</kbd><span>SPECIAL BREATH</span></div>
            <div class="key-row"><kbd>G</kbd><span>GRAB / THROW</span></div>
            <div class="key-row"><kbd>R</kbd><span>ROAR</span></div>
            <div class="key-row"><kbd>Q</kbd><span>DODGE</span></div>
            <div class="key-row"><kbd>SPACE</kbd><span>JUMP</span></div>
            <div class="key-row"><kbd>C</kbd><span>BLOCK</span></div>
            <div class="key-row"><kbd>ESC</kbd><span>PAUSE</span></div>
          </div>
          <div>
            <h3>FIELD NOTES</h3>
            <p>Every titan has a unique silhouette, special weapon and family gait. Land light attacks to build combos, then finish with a heavy or a breath weapon.</p>
            <p>Buildings collapse section by section. A collapsing tower can flatten vehicles, civilians and even a distracted titan. Use the city as a weapon.</p>
            <p>Blocking drains stamina. Dodge has invulnerability frames. Grabs pin a rival in place, then throw them through a skyline.</p>
            <h3>TOUCH // MOBILE</h3>
            <div class="key-row"><kbd>LEFT STICK</kbd><span>MOVE</span></div>
            <div class="key-row"><kbd>RIGHT SWIPE</kbd><span>CAMERA</span></div>
            <div class="key-row"><kbd>BUTTONS</kbd><span>ATTACK / SPECIAL</span></div>
          </div>
        </div>
        <div class="modal-foot"><span>ALL TITANS PLAYABLE</span><button class="btn btn-primary" data-close>UNDERSTOOD</button></div>
      </div>

      <div class="modal about-modal" id="about-modal">
        <div class="modal-head"><span>TITAN INTEL</span><button class="mini-x" data-close>&times;</button></div>
        <div class="about-body">
          <div class="about-mark">${Ai("ghidorah")}</div>
          <div>
            <h2>TITAN BOX</h2>
            <p>A playable MonsterVerse sandbox built with procedural titans, a fully destructible Hong Kong, dynamic weather and synthesized audio. No downloads, no assets — every scale, plate and roar is generated in the browser.</p>
            <p>Battle as fourteen titans, free roam the city, or open the sandbox and spawn monsters, vehicles, civilians and buildings. Spectate AI wars, switch bodies mid-fight, and level the skyline.</p>
            <div class="about-meta"><span>THREE.JS</span><span>WEB AUDIO</span><span>PROCEDURAL</span><span>60 FPS TARGET</span></div>
          </div>
        </div>
        <div class="modal-foot"><span>FAN-MADE TRIBUTE // NOT AFFILIATED</span><button class="btn btn-primary" data-close>CLOSE</button></div>
      </div>

      <div class="modal result-modal" id="result-modal">
        <div class="result-kicker" id="result-kicker">VICTORY</div>
        <h2 class="result-title" id="result-title">THE KING STANDS</h2>
        <div class="result-stats" id="result-stats"></div>
        <div class="result-actions">
          <button class="btn btn-primary" data-game="rematch">REMATCH</button>
          <button class="btn btn-ghost" data-game="switch-monster">SWITCH TITAN</button>
          <button class="btn btn-ghost" data-game="menu">MAIN MENU</button>
        </div>
      </div>

      <div class="modal fatal-modal" id="fatal-modal">
        <div class="modal-head"><span>RENDERER FAULT</span></div>
        <div class="about-body">
          <div>
            <h2>SIMULATION HALTED</h2>
            <p id="fatal-message">An unexpected error occurred.</p>
            <p>Try reloading the page. If the issue persists, lower the quality preset in settings.</p>
          </div>
        </div>
        <div class="modal-foot"><button class="btn btn-primary" onclick="location.reload()">RELOAD</button></div>
      </div>
    </div>

    <div id="toasts" class="toasts"></div>

    <div id="versus" class="versus hidden">
      <div class="versus-side" id="versus-player"></div>
      <div class="vs-mark"><span>VS</span></div>
      <div class="versus-side enemy" id="versus-enemy"></div>
    </div>

    <div id="title-splash" class="title-splash hidden"></div>
    <div id="action-flash" class="action-flash"></div>
    <div id="cinematic" class="cinematic-bars"><i></i><i></i></div>
    `}cache(){const t=e=>this.root.querySelector(e);this.loading=t("#loading"),this.menu=t("#menu"),this.hud=t("#hud"),this.overlay=t("#overlay"),this.toasts=t("#toasts"),this.launch=t("#launch"),this.launchLabel=t("#launch-label"),this.launchSummary=t("#launch-summary"),this.menuRegion=t("#menu-region"),this.dossier=t("#dossier"),this.menuPortrait=t("#menu-portrait"),this.menuName=t("#menu-name"),this.menuEra=t("#menu-era"),this.menuFamily=t("#menu-family"),this.menuTagline=t("#menu-tagline"),this.menuStats=t("#menu-stats"),this.menuAbilities=t("#menu-abilities"),this.dossierIndex=t("#dossier-index"),this.roster=t("#roster"),this.opponentChips=t("#opponent-chips"),this.rivalName=t("#rival-name"),this.playerCard=t("#player-card"),this.playerName=t("#player-name"),this.playerTeam=t("#player-team"),this.playerHp=t("#player-hp"),this.playerHpLabel=t("#player-hp-label"),this.playerStamina=t("#player-stamina"),this.playerStatus=t("#player-status"),this.specialName=t("#special-name"),this.specialCooldown=t("#special-cooldown"),this.abilitySpecial=t("#ability-special"),this.hudMode=t("#hud-mode"),this.hudObjective=t("#hud-objective"),this.hudSub=t("#hud-sub"),this.hudClock=t("#hud-clock"),this.hudWeather=t("#hud-weather"),this.hudTime=t("#hud-time"),this.minimap=t("#minimap"),this.minimapCount=t("#minimap-count"),this.minimapMap=t("#minimap-map"),this.sandboxPanel=t("#sandbox-panel"),this.sandboxRoster=t("#sandbox-roster"),this.sandboxCount=t("#sandbox-count"),this.mobileControls=t("#mobile-controls"),this.joystick=t("#joystick"),this.joystickKnob=t("#joystick-knob"),this.versus=t("#versus"),this.versusPlayer=t("#versus-player"),this.versusEnemy=t("#versus-enemy"),this.titleSplash=t("#title-splash"),this.actionFlash=t("#action-flash"),this.cinematicBars=t("#cinematic"),this.damageFlash=document.getElementById("damage-flash"),this.resultKicker=t("#result-kicker"),this.resultTitle=t("#result-title"),this.resultStats=t("#result-stats"),this.minimapCtx=this.minimap?.getContext("2d")}setGame(t){this.game=t,t.hud=this,t.input&&this.joystick&&t.input.attachJoystick(this.joystick,this.joystickKnob),this.refreshSandbox(t),this.menu&&!this.menu.classList.contains("hidden")&&this.showMenu()}buildRoster(){this.roster.innerHTML=Tn.map((e,n)=>`
      <button class="titan-card" data-titan="${e.id}" style="--titan:${Ti(e.colors.glow)}">
        <span class="titan-index">${String(n+1).padStart(2,"0")}</span>
        <span class="titan-glyph">${Ai(e.family)}</span>
        <span class="titan-card-copy"><b>${e.short}</b><small>${e.era} // ${e.family.toUpperCase()}</small></span>
        <span class="titan-power">${e.power}</span>
      </button>
    `).join(""),this.root.querySelector("#roster-count").textContent=`${Tn.length} SIGNATURES`;const t=this.root.querySelector("#stat-titans");t&&(t.textContent=Tn.length)}buildRivals(){Ri(this.selectedId),this.opponentChips.innerHTML=Tn.filter(e=>e.id!==this.selectedId).map(e=>`
      <button class="chip rival ${e.id===this.opponentId?"active":""}" data-rival="${e.id}" style="--titan:${Ti(e.colors.glow)}">${e.short} <em>${e.era}</em></button>
    `).join("");const t=Ri(this.opponentId);this.rivalName.textContent=t?t.name.toUpperCase():"—"}buildSandboxRoster(){this.sandboxRoster.innerHTML=Tn.map(t=>`
      <button class="sandbox-titan" data-spawn-id="${t.id}" style="--titan:${Ti(t.colors.glow)}" title="Spawn ${t.name}">
        ${Ai(t.family)}<span>${t.short}</span>
      </button>
    `).join("")}selectMonster(t,e=!1){const n=Ri(t);if(!n)return;if(this.selectedId=n.id,this.opponentId===n.id){const a=Tn.find(o=>o.id!==n.id);this.opponentId=a.id}this.menu.style.setProperty("--titan",Ti(n.colors.glow)),this.menu.style.setProperty("--titan-soft",Ti(n.colors.accent)),this.menuPortrait.innerHTML=`${Ai(n.family,"portrait-svg")}<div class="portrait-glow"></div>`,this.menuName.textContent=n.name,this.menuEra.textContent=n.era,this.menuFamily.textContent=n.family.toUpperCase(),this.menuTagline.textContent=n.tagline;const s=Tn.findIndex(a=>a.id===n.id);this.dossierIndex.textContent=`${String(s+1).padStart(2,"0")} / ${Tn.length}`,this.menuStats.innerHTML=[Ka("POWER",n.power),Ka("ATTACK",n.attack),Ka("DEFENSE",n.defense),Ka("SPEED",n.speedStat)].join(""),this.menuAbilities.innerHTML=`
      <div><span>ROLE</span><b>${n.role}</b></div>
      <div><span>LIGHT</span><b>${n.abilities.light}</b></div>
      <div><span>HEAVY</span><b>${n.abilities.heavy}</b></div>
      <div class="special"><span>SPECIAL</span><b>${n.abilities.special}</b></div>
      <div><span>STYLE</span><b>${n.attackStyle.light.toUpperCase()} / ${n.attackStyle.heavy.toUpperCase()}</b></div>
      <div><span>HEIGHT</span><b>${n.height} M</b></div>
    `,this.root.querySelectorAll(".titan-card").forEach(a=>a.classList.toggle("active",a.dataset.titan===n.id)),this.buildRivals(),this.updateLaunchSummary(),e||this.audio?.click?.()}setMode(t,e=!1){this.mode=t,this.root.querySelectorAll(".mode-card").forEach(a=>a.classList.toggle("active",a.dataset.mode===t));const n={battle:"DEPLOY",roam:"ENTER CITY",sandbox:"OPEN SANDBOX"};this.launchLabel.textContent=n[t]||"DEPLOY";const s=t==="battle";this.root.querySelectorAll("#force-chips, #opponent-chips").forEach(a=>{a.classList.toggle("disabled",!s)}),this.root.querySelectorAll("#force-chips .chip, #opponent-chips .chip").forEach(a=>{a.disabled=!s}),e||this.audio?.click?.(),this.updateLaunchSummary()}setChip(t,e,n,s){this.root.querySelectorAll(`${t} ${e}`).forEach(a=>a.classList.toggle("active",a.dataset[n]===s))}updateLaunchSummary(){if(!this.launchSummary)return;const t=Ri(this.selectedId),e=Ri(this.opponentId),n=Js(this.map);if(this.menuRegion&&(this.menuRegion.textContent=n.short),this.menu?.style.setProperty("--map-accent",Ti(n.accent)),this.mode==="battle"){const s={duel:"DUEL",assault:"ASSAULT",gauntlet:"GAUNTLET",war:"WAR"}[this.force];this.launchSummary.textContent=`${t.name.toUpperCase()} // ${s} // ${n.short} // ${this.weather.toUpperCase()} // ${this.time.toUpperCase()}`,this.launchSummary.dataset.rival=e?.name||""}else this.mode==="roam"?this.launchSummary.textContent=`${t.name.toUpperCase()} // ${n.short} // FREE ROAM // ${this.weather.toUpperCase()}`:this.launchSummary.textContent=`${t.name.toUpperCase()} // ${n.short} // TITAN SANDBOX // UNLIMITED SPAWNS`}launchConfig(){const t=this.selectedId,e=Ri(t),n=[],s=[];if(this.mode==="battle"){n.push(this.opponentId);const a=Tn.filter(l=>l.id!==t&&l.id!==this.opponentId),o=()=>a.splice(Math.floor(Math.random()*a.length),1)[0]?.id;(this.force==="assault"||this.force==="gauntlet"||this.force==="war")&&n.push(o()),this.force==="gauntlet"&&n.push(o()),this.force==="war"&&s.push(o());const r=Ri(this.opponentId);return{mode:"battle",playerId:t,enemies:n.filter(Boolean),allies:s.filter(Boolean),map:this.map,weather:this.weather,time:this.time,intro:!0,spectate:!!this.settings.get("disableControl"),title:`${e.short} VS ${r.short}`}}return{mode:this.mode,playerId:t,enemies:[],allies:[],map:this.map,weather:this.weather,time:this.time,intro:!1,spectate:!!this.settings.get("disableControl"),title:this.mode==="sandbox"?"SANDBOX":""}}bind(){this.root.addEventListener("click",n=>{const s=n.target.closest("[data-titan]");if(s){this.selectMonster(s.dataset.titan);return}const a=n.target.closest("[data-rival]");if(a&&!a.disabled){this.opponentId=a.dataset.rival,this.buildRivals(),this.updateLaunchSummary(),this.audio?.click?.();return}const o=n.target.closest("[data-mode]");if(o){this.setMode(o.dataset.mode);return}const r=n.target.closest("[data-map]");if(r){const R=Js(r.dataset.map);this.map=R.id,this.weather=R.weather,this.time=R.time,this.setChip("#map-chips",".chip","map",this.map),this.setChip("#weather-chips",".chip","weather",this.weather),this.setChip("#time-chips",".chip","time",this.time),this.updateLaunchSummary(),this.audio?.click?.();return}const l=n.target.closest("[data-weather]");if(l){this.weather=l.dataset.weather,this.setChip("#weather-chips",".chip","weather",this.weather),this.updateLaunchSummary(),this.audio?.click?.();return}const c=n.target.closest("[data-time]");if(c){this.time=c.dataset.time,this.setChip("#time-chips",".chip","time",this.time),this.updateLaunchSummary(),this.audio?.click?.();return}const h=n.target.closest("[data-force]");if(h&&!h.disabled){this.force=h.dataset.force,this.setChip("#force-chips",".chip","force",this.force),this.updateLaunchSummary(),this.audio?.click?.();return}const d=n.target.closest("[data-open]");if(d){this.openOverlay(d.dataset.open),this.audio?.click?.();return}const u=n.target.closest("[data-scroll]");if(u){document.getElementById(u.dataset.scroll)?.scrollIntoView({behavior:"smooth",block:"start"}),this.audio?.click?.();return}if(n.target.closest("[data-close]")){this.closeCurrent(),this.audio?.click?.();return}const m=n.target.closest("[data-quality]");if(m){this.settings.set("quality",m.dataset.quality),this.applySettingsView(),this.onSettingsChange?.("quality"),this.audio?.click?.();return}const v=n.target.closest("[data-sandbox-tab]");if(v){this.root.querySelectorAll("[data-sandbox-tab]").forEach(R=>R.classList.toggle("active",R===v)),this.root.querySelectorAll("[data-sandbox-pane]").forEach(R=>R.classList.toggle("hidden",R.dataset.sandboxPane!==v.dataset.sandboxTab));return}const g=n.target.closest("[data-sandbox-team]");if(g){this.sandboxTeam=Number(g.dataset.sandboxTeam),this.setChip("#sandbox-team",".chip","sandboxTeam",g.dataset.sandboxTeam);return}const f=n.target.closest("[data-spawn-id]");if(f&&this.game){this.game.spawnSandboxMonster(f.dataset.spawnId,{team:this.sandboxTeam}),this.audio?.confirm?.();return}const x=n.target.closest("[data-spawn-type]");if(x&&this.game){const R=x.dataset.spawnType;["car","truck","bus"].includes(R)?this.game.spawnSandboxVehicle(R):R==="npc"?this.game.spawnSandboxNPC():R==="building"?this.game.spawnSandboxBuilding():this.game.spawnSandboxProp(R),this.audio?.click?.();return}const b=n.target.closest("[data-sandbox-weather]");if(b&&this.game){this.game.setWeather(b.dataset.sandboxWeather);return}const M=n.target.closest("[data-game]");if(M){this.handleGameAction(M.dataset.game);return}const E=n.target.closest("[data-action]");if(E){if(E.dataset.action==="block")return;this.game?.input&&this.game.input.trigger(E.dataset.action),this.flashAction(E.dataset.action),this.audio?.click?.()}}),this.launch.addEventListener("click",()=>this.doLaunch()),this.root.querySelectorAll("[data-setting]").forEach(n=>{const s=()=>{const a=n.dataset.setting;let o;n.type==="checkbox"?o=n.checked:a==="resolution"?o=Number(n.value)/100:a==="fpsLimit"?o=Number(n.value):o=n.value,this.settings.set(a,o),this.applySettingsView(),this.onSettingsChange?.(a)};n.addEventListener(n.type==="range"?"input":"change",s)}),this.root.querySelectorAll("[data-mobile-hold]").forEach(n=>{const s=n.dataset.mobileHold,a=r=>{r.preventDefault(),r.stopPropagation(),this.game?.input&&(s==="block"&&(this.game.input.mobileBlock=!0),s==="run"&&(this.game.input.mobileRun=!0),n.classList.add("active"))},o=r=>{r.preventDefault(),this.game?.input&&(s==="block"&&(this.game.input.mobileBlock=!1),s==="run"&&(this.game.input.mobileRun=!1),n.classList.remove("active"))};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o)}),window.addEventListener("keydown",n=>{if(!(n.target&&/INPUT|TEXTAREA|SELECT/.test(n.target.tagName))){if(n.code==="Enter"&&!this.menu.classList.contains("hidden")&&this.overlay.classList.contains("hidden")){n.preventDefault(),this.doLaunch();return}if(n.code==="Escape"){this.overlay.classList.contains("hidden")?this.game?.active&&!this.game.resultShown&&this.game.pause():this.closeCurrent();return}n.code==="KeyP"&&this.game?.active&&!this.game.resultShown&&(this.game.paused?this.game.resume():this.game.pause())}}),(window.matchMedia("(pointer: coarse)").matches||window.innerWidth<=760)&&this.mobileControls.classList.add("visible");const t=window.matchMedia("(pointer: coarse)"),e=()=>this.mobileControls.classList.toggle("visible",t.matches||window.innerWidth<=760);t.addEventListener?.("change",e),window.addEventListener("resize",e)}handleGameAction(t){if(this.audio?.click?.(),!!this.game)switch(t){case"pause":this.game.pause();break;case"resume":this.game.resume();break;case"restart":this.game.restart();break;case"switch-monster":this.game.switchPlayer(),this.closeOverlays();break;case"spectate":this.game.setSpectate(!this.game.spectate),this.closeOverlays();break;case"menu":this.onQuit?.();break;case"rematch":this.game.restart();break;case"toggle-ai":this.game.setAI(!this.game.monsters.some(e=>e.ai&&e!==this.game.player));break;case"reset-world":this.game.resetWorld();break;case"toggle-sandbox":this.sandboxPanel.classList.toggle("hidden");break}}doLaunch(){const t=this.launchConfig();this.onLaunch?.(t)}openOverlay(t){this.overlay.classList.remove("hidden"),this.root.querySelectorAll(".modal").forEach(n=>n.classList.add("hidden"));const e=this.root.querySelector(`#${t}-modal`);e&&e.classList.remove("hidden"),this.returnToPause=!!this.game?.paused&&t!=="pause"&&t!=="result"}closeCurrent(){if([...this.root.querySelectorAll(".modal")].find(n=>!n.classList.contains("hidden"))?.id==="settings-modal"&&this.returnToPause&&this.game?.paused){this.openOverlay("pause");return}this.closeOverlays()}closeOverlays(){this.overlay.classList.add("hidden"),this.root.querySelectorAll(".modal").forEach(t=>t.classList.add("hidden")),this.returnToPause=!1}openPause(){this.openOverlay("pause")}hideMenu(){this.menu.classList.add("hidden"),this.root.classList.add("in-game"),this.root.classList.remove("in-menu"),this.closeOverlays()}showMenu(){this.menu.classList.remove("hidden"),this.hud.classList.add("hidden"),this.sandboxPanel.classList.add("hidden"),this.root.classList.remove("in-game"),this.root.classList.add("in-menu"),this.closeOverlays()}showHUD(t){if(this.hud.classList.remove("hidden"),this.sandboxPanel.classList.toggle("hidden",t?.mode!=="sandbox"),t){const e=t.player;e&&(this.playerName.textContent=e.name.toUpperCase(),this.playerTeam.textContent=vr[e.team]||"ALPHA",this.specialName.textContent=e.def.special.name.toUpperCase(),this.abilitySpecial.textContent=e.def.special.name.toUpperCase()),this.hudMode.textContent=t.mode==="battle"?"QUICK BATTLE":t.mode==="sandbox"?"TITAN SANDBOX":"FREE ROAM"}this.applyHudVisibility()}hideHUD(){this.hud.classList.add("hidden"),this.sandboxPanel.classList.add("hidden")}updateHUD(t,e){const n=t.player;if(!n)return;const s=ao(n.hp/n.maxHp,0,1),a=ao(n.stamina/n.maxStamina,0,1);this.playerHp.style.transform=`scaleX(${s})`,this.playerStamina.style.transform=`scaleX(${a})`,this.playerHpLabel.textContent=`${Math.max(0,Math.ceil(n.hp))} / ${n.maxHp}`,this.playerCard.classList.toggle("low",s<.3),this.playerCard.classList.toggle("dead",n.dead);let o="READY";n.dead?o="DOWN":n.state.ragdoll?o="KNOCKED DOWN":n.state.grabbed?o="GRABBED":n.state.burn>0?o="BURNING":n.state.freeze>0?o="FROZEN":n.state.shock>0?o="CORRODING":n.state.block?o="GUARDING":n.state.attack?o=n.state.attack.kind.toUpperCase():n.state.speed>1&&(o=n.state.running?"CHARGING":"MOVING"),this.playerStatus.textContent=o;const r=n.cooldowns.special,l=Math.max(.001,n.def.special.cooldown);this.specialCooldown.style.transform=`scaleX(${ao(1-r/l,0,1)})`,this.specialCooldown.parentElement.classList.toggle("ready",r<=0),this.hudObjective.textContent=t.objective||"",this.hudSub.textContent=t.subObjective||"";const c=Math.max(0,t.time-t.stats.startTime),h=Math.floor(c/60),d=Math.floor(c%60),u=`${String(h).padStart(2,"0")}:${String(d).padStart(2,"0")}`;this.lastHud.clock!==u&&(this.hudClock.textContent=u,this.lastHud.clock=u);const p=(t.environment?.weather||"clear").toUpperCase();this.lastHud.weather!==p&&(this.hudWeather.textContent=p,this.lastHud.weather=p);const m=mv(t.environment?.hour??19);this.lastHud.time!==m&&(this.hudTime.textContent=m,this.lastHud.time=m),this.minimapTimer-=e,this.minimapTimer<=0&&(this.minimapTimer=.12,this.drawMinimap(t))}drawMinimap(t){const e=this.minimapCtx;if(!e)return;const n=this.minimap.width,a=n/(440*2),o=n/2,r=n/2;e.clearRect(0,0,n,n),e.fillStyle="rgba(5,9,13,0.78)",e.fillRect(0,0,n,n),e.strokeStyle="rgba(120,170,190,0.16)",e.lineWidth=1;for(let c=1;c<4;c++)e.beginPath(),e.moveTo(n/4*c,0),e.lineTo(n/4*c,n),e.moveTo(0,n/4*c),e.lineTo(n,n/4*c),e.stroke();e.fillStyle="rgba(90,105,112,0.55)";for(const c of t.city.buildings){if(c.destroyed)continue;const h=o+c.x*a,d=r+c.z*a;e.fillRect(h-c.width*a*.5,d-c.depth*a*.5,Math.max(1,c.width*a),Math.max(1,c.depth*a))}for(const c of t.monsters){if(c.dead)continue;const h=o+c.root.position.x*a,d=r+c.root.position.z*a,u=c===t.player;e.beginPath(),e.arc(h,d,u?4.2:3,0,Math.PI*2),e.fillStyle=u?"#f4dfa2":c.team===0?"#4fc3ff":"#ff4d5e",e.fill(),u&&(e.strokeStyle="rgba(244,223,162,0.55)",e.lineWidth=2,e.beginPath(),e.arc(h,d,8+Math.sin(t.time*4)*2,0,Math.PI*2),e.stroke())}e.strokeStyle="rgba(215,180,106,0.7)",e.lineWidth=1.5,e.strokeRect(.5,.5,n-1,n-1);const l=t.monsters.filter(c=>!c.dead).length;this.minimapCount.textContent=`${l} TITAN${l===1?"":"S"}`,this.minimapMap&&t.city?.map&&(this.minimapMap.textContent=t.city.map.short)}toast(t,e="info"){if(!t)return;const n=document.createElement("div");for(n.className=`toast ${e}`,n.innerHTML=`<span class="toast-mark"></span><b>${t}</b>`,this.toasts.appendChild(n);this.toasts.children.length>4;)this.toasts.firstElementChild.remove();requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),320)},e==="kill"?3200:2400)}flashAction(t){this.root.querySelectorAll(`[data-action="${t}"]`).forEach(n=>{n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash"),setTimeout(()=>n.classList.remove("flash"),260)})}onAction(t){this.flashAction(t)}onMonsterSpawn(){this.game&&this.refreshSandbox(this.game)}onDamage(t,e,n){t?.isPlayer&&(this.damageFlash.classList.remove("active","blocked"),this.damageFlash.offsetWidth,this.damageFlash.classList.add("active"),n&&this.damageFlash.classList.add("blocked"),clearTimeout(this.timers.damage),this.timers.damage=setTimeout(()=>this.damageFlash.classList.remove("active","blocked"),180))}setSpecialName(t){this.specialName.textContent=t.toUpperCase()}cinematic(t,e=1){this.cinematicBars.classList.add("active"),clearTimeout(this.timers.cinematic),this.timers.cinematic=setTimeout(()=>this.cinematicBars.classList.remove("active"),1e3*e),this.game?.cameraRig?.cinematicPush?.(t,e)}showVersus(t,e){if(!t)return;const n=e?.[0];this.versusPlayer.innerHTML=`<div class="vs-glyph" style="color:${Ti(t.def.colors.glow)}">${Ai(t.def.family)}</div><span>${vr[t.team]||"ALPHA"}</span><b>${t.name.toUpperCase()}</b><em>${t.def.era} // ${t.def.family.toUpperCase()}</em>`,this.versusEnemy.innerHTML=n?`<div class="vs-glyph" style="color:${Ti(n.def.colors.glow)}">${Ai(n.def.family)}</div><span>${vr[n.team]||"OMEGA"}</span><b>${n.name.toUpperCase()}</b><em>${n.def.era} // ${n.def.family.toUpperCase()}</em>`:'<div class="vs-glyph">?</div><span>OMEGA</span><b>UNKNOWN</b><em>SIGNAL LOST</em>',this.versus.classList.remove("hidden"),clearTimeout(this.timers.versus),this.timers.versus=setTimeout(()=>this.hideVersus(),3e3)}hideVersus(){this.versus.classList.add("hidden")}showTitle(t){t&&(this.titleSplash.textContent=t,this.titleSplash.classList.remove("hidden"),this.titleSplash.classList.remove("show"),this.titleSplash.offsetWidth,this.titleSplash.classList.add("show"),clearTimeout(this.timers.title),this.timers.title=setTimeout(()=>{this.titleSplash.classList.remove("show"),setTimeout(()=>this.titleSplash.classList.add("hidden"),500)},2600))}showResult(t,e){this.resultKicker.textContent=t?"VICTORY":"DEFEAT",this.resultKicker.classList.toggle("lose",!t),this.resultTitle.textContent=t?"THE KING STANDS":"THE CITY FALLS";const n=[["TIME",`${e.time}s`],["DAMAGE",e.damage],["KILLS",e.kills],["DESTROYED",e.destroyed]];this.resultStats.innerHTML=n.map(([s,a])=>`<div><span>${s}</span><b>${a}</b></div>`).join(""),this.openOverlay("result")}setWeatherLabel(t){this.hudWeather.textContent=(t||"clear").toUpperCase()}setTimeLabel(t){this.hudTime.textContent=(t||"sunset").toUpperCase()}refreshSandbox(t){if(!t)return;const e=t.monsters.filter(n=>!n.dead).length;this.sandboxCount&&(this.sandboxCount.textContent=`${e} ACTIVE`)}applySettingsView(){this.root&&(this.root.querySelectorAll("[data-quality]").forEach(t=>t.classList.toggle("active",t.dataset.quality===this.settings.get("quality"))),this.root.querySelectorAll("[data-setting]").forEach(t=>{const e=t.dataset.setting;if(e==="resolution"){const n=Math.round((this.settings.get("resolution")||1)*100);t.value=n;const s=this.root.querySelector("#resolution-out");s&&(s.textContent=`${n}%`);return}t.type==="checkbox"?t.checked=!!this.settings.get(e):t.value=String(this.settings.get(e))}),this.applyHudVisibility())}applyHudVisibility(){this.root.classList.toggle("hud-off",!this.settings.get("hud"))}ready(){this._ready||(this._ready=!0,this.loading.classList.add("done"),setTimeout(()=>this.loading.classList.add("gone"),900))}fatal(t){const e=this.root.querySelector("#fatal-modal"),n=this.root.querySelector("#fatal-message");n&&(n.textContent=t),e&&(this.overlay.classList.remove("hidden"),this.root.querySelectorAll(".modal").forEach(s=>s.classList.add("hidden")),e.classList.remove("hidden"))}}const xv=document.getElementById("game"),wn=new U1,Ji=new O1(wn),Cn=new I1({canvas:xv,antialias:wn.get("quality")!=="low",powerPreference:"high-performance",stencil:!1});Cn.outputColorSpace=Ne;Cn.toneMapping=vl;Cn.toneMappingExposure=1;Cn.shadowMap.enabled=wn.get("shadows");Cn.shadowMap.type=qs;Cn.setPixelRatio(wn.pixelRatio);Cn.setSize(window.innerWidth,window.innerHeight,!1);const Un=new gv({settings:wn,audio:Ji});let dn,Hl=!0,ml=0;function Gl(){const i=Tn.map(a=>a.id),t=["godzilla2019","godzilla2021","godzillaEvolved","godzillaInHell","godzillaMinusZero","kong2021","ghidorah","mechagodzilla"],e=t[Math.floor(Math.random()*t.length)];let n=i[Math.floor(Math.random()*i.length)];for(;n===e;)n=i[Math.floor(Math.random()*i.length)];const s=Math.random()>.5?"storm":"rain";Hl=!0,ml=0,dn.start({mode:"battle",playerId:e,enemies:[n],allies:[],weather:s,time:"sunset",intro:!1,spectate:!0,title:""}),dn.paused=!1,Un.showMenu()}dn=new pv({renderer:Cn,settings:wn,audio:Ji,ui:Un,onExit:()=>{Gl()}});Un.setGame(dn);window.__game=dn;window.__settings=wn;Un.onLaunch=i=>{Ji.unlock(),Ji.confirm(),Hl=!1,dn.start(i),Un.hideMenu()};Un.onQuit=()=>{dn.exitToMenu()};function vv(i){Cn.setPixelRatio(wn.pixelRatio),Cn.setSize(window.innerWidth,window.innerHeight,!1),Cn.shadowMap.enabled=wn.get("shadows"),dn.environment.setShadows(wn.get("shadows")),dn.effects.setQuality(),Ji.setSound(wn.get("sound")),Ji.setMusic(wn.get("music")),i==="hud"&&Un.applyHudVisibility(),i==="quality"&&Un.applySettingsView(),i==="disableControl"&&dn.setSpectate(wn.get("disableControl"))}Un.onSettingsChange=i=>vv(i);window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;Cn.setPixelRatio(wn.pixelRatio),Cn.setSize(i,t,!1),dn.camera.aspect=i/t,dn.camera.updateProjectionMatrix()});function P0(){Ji.unlock()}window.addEventListener("pointerdown",P0,{once:!0});window.addEventListener("keydown",P0,{once:!0});window.addEventListener("error",i=>{console.error(i.error||i.message),Un.toast("RUNTIME WARNING // SEE CONSOLE","warn")});window.addEventListener("unhandledrejection",i=>{console.error(i.reason),Un.toast("RUNTIME WARNING // SEE CONSOLE","warn")});Gl();Un.ready();let gl=performance.now(),Za=0,Th=!0;function k0(i){requestAnimationFrame(k0);const t=Math.min(.1,(i-gl)/1e3);gl=i;const e=Number(wn.get("fpsLimit"))||0;if(e>0){if(Za+=t,Za<1/e)return;const n=Math.min(Za,.05);Za=0,Ah(n)}else Ah(Math.min(t,.05));Th&&(Th=!1,Un.ready(),document.body.classList.add("booted"))}function Ah(i){Hl&&dn.active&&(ml+=i,(!dn.monsters.some(e=>!e.dead)||ml>75)&&Gl()),dn.update(i),Cn.render(dn.scene,dn.camera)}document.addEventListener("visibilitychange",()=>{gl=performance.now()});requestAnimationFrame(k0);
