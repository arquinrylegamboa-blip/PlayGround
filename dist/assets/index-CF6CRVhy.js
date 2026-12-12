(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const fl="187",Dd=0,jl=1,Id=2,Vs=1,Nd=2,zs=3,mn=0,Mi=1,Ke=2,ms=0,gs=1,ti=2,tc=3,ec=4,Ud=5,ps=100,kd=101,Fd=102,Od=103,Bd=104,zd=200,Hd=201,Gd=202,Vd=203,_h=204,bh=205,Wd=206,Xd=207,qd=208,Yd=209,$d=210,Kd=211,Zd=212,Jd=213,Qd=214,go=0,xo=1,vo=2,Ks=3,Mo=4,yo=5,_o=6,bo=7,Sh=0,jd=1,tu=2,un=0,wh=1,Eh=2,Th=3,pl=4,Ah=5,Rh=6,Ch=7,Ph=300,Ms=301,Zs=302,Ar=303,Rr=304,Hi=1e3,hn=1001,So=1002,ii=1003,eu=1004,ca=1005,bi=1006,Cr=1007,Pn=1008,Ci=1009,Lh=1010,Dh=1011,Js=1012,ml=1013,Ji=1014,qi=1015,Qi=1016,gl=1017,xl=1018,ys=1020,Ih=35902,Nh=35899,Uh=1021,kh=1022,Yi=1023,Dn=1026,Ln=1027,Fh=1028,vl=1029,$n=1030,Ml=1031,yl=1033,Ya=33776,$a=33777,Ka=33778,Za=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Lo=37488,Do=37489,ir=37490,Io=37491,No=37808,Uo=37809,ko=37810,Fo=37811,Oo=37812,Bo=37813,zo=37814,Ho=37815,Go=37816,Vo=37817,Wo=37818,Xo=37819,qo=37820,Yo=37821,$o=36492,Ko=36494,Zo=36495,Jo=36283,Qo=36284,nr=36285,jo=36286,iu=3200,tl=0,nu=1,Cn="",Ce="srgb",sr="srgb-linear",ar="linear",ye="srgb",Pr=7680,su=519,au=512,ru=513,ou=514,Oh=515,lu=516,cu=517,Bh=518,zh=519,Hh=35044,ic="300 es",zi=2e3,Qs=2001;function hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function du(){const n=rr("canvas");return n.style.display="block",n}const nc={};function or(...n){const t="THREE."+n.shift();console.log(t,...n)}function Gh(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Gh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=Gh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ja(...n){const t=n.join(" ");t in nc||(nc[t]=!0,Vt(...n))}function uu(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const fu={[go]:go,[vo]:_o,[Mo]:Mo,[Ks]:yo,[xo]:xo,[_o]:vo,[bo]:bo,[yo]:Ks};class Jn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qa=Math.PI/180,el=180/Math.PI;function Un(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function pu(n,t){return(n%t+t)%t}function Lr(n,t,e){return(1-e)*n+e*t}function mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gr(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(n,t){if(t.constructor===Float32Array)return n;const e=gr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wh(n,t){if(t.constructor===Float32Array)return n;const e=gr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Ol=class Ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;let rt=Ol;class ws{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(d!==M||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*M;m<0&&(u=-u,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+M*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),u=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bl=class Bl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*e-a*s),d=2*(a*i-r*e);return this.x=e+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;let R=Bl;const Dr=new R,sc=new ws,zl=class zl{constructor(t,e,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c)}set(t,e,i,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],M=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],S=s[2],T=s[5],v=s[8];return a[0]=r*M+o*x+l*S,a[3]=r*m+o*_+l*T,a[6]=r*p+o*y+l*v,a[1]=c*M+h*x+d*S,a[4]=c*m+h*_+d*T,a[7]=c*p+h*y+d*v,a[2]=u*M+f*x+g*S,a[5]=u*m+f*_+g*T,a[8]=u*p+f*y+g*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,f=c*a-r*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=d*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*r)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*a-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(r*e-i*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ir.makeScale(t,e)),this}rotate(t){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ir.makeRotation(-t)),this}translate(t,e){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;let qt=zl;const Ir=new qt,ac=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){const n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ye&&(s.r=fn(s.r),s.g=fn(s.g),s.b=fn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:t,whitePoint:i,transfer:ar,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),n}const ue=gu();function fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qn;class xu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qn===void 0&&(Qn=rr("canvas")),Qn.width=t.width,Qn.height=t.height;const s=Qn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=fn(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fn(e[i]/255)*255):e[i]=fn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vu=0;class _l{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Nr(s[r].image)):a.push(Nr(s[r]))}else a=Nr(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Nr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let Mu=0;const Ur=new R;class fi extends Jn{constructor(t=fi.DEFAULT_IMAGE,e=fi.DEFAULT_MAPPING,i=hn,s=hn,a=bi,r=Pn,o=Yi,l=Ci,c=fi.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Un(),this.name="",this.source=new _l(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ur).x}get height(){return this.source.getSize(Ur).y}get depth(){return this.source.getSize(Ur).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Ph;fi.DEFAULT_ANISOTROPY=1;const Hl=class Hl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,S=(p+1)/2,T=(h+u)/4,v=(d+M)/4,E=(g+m)/4;return _>y&&_>S?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=T/i,a=v/i):y>S?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=T/s,a=E/s):S<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),i=v/a,s=E/a),this.set(i,s,a,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-M)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hl.prototype.isVector4=!0;let Le=Hl;class yu extends Jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new fi({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new _l(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends yu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xh extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const mr=class mr{constructor(t,e,i,s,a,r,o,l,c,h,d,u,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c,h,d,u,f,g,M,m)}set(t,e,i,s,a,r,o,l,c,h,d,u,f,g,M,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/jn.setFromMatrixColumn(t,0).length(),a=1/jn.setFromMatrixColumn(t,1).length(),r=1/jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,g=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,M=c*d;e[0]=u+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=M+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,M=c*d;e[0]=u-M*o,e[4]=-r*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=M-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=o*h,M=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-M*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bu,t,Su)}lookAt(t,e,i){const s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Mn.crossVectors(i,Ei),Mn.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Mn.crossVectors(i,Ei)),Mn.normalize(),ha.crossVectors(Ei,Mn),s[0]=Mn.x,s[4]=ha.x,s[8]=Ei.x,s[1]=Mn.y,s[5]=ha.y,s[9]=Ei.y,s[2]=Mn.z,s[6]=ha.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],M=i[6],m=i[10],p=i[14],x=i[3],_=i[7],y=i[11],S=i[15],T=s[0],v=s[4],E=s[8],D=s[12],C=s[1],I=s[5],F=s[9],X=s[13],N=s[2],V=s[6],$=s[10],B=s[14],nt=s[3],q=s[7],tt=s[11],it=s[15];return a[0]=r*T+o*C+l*N+c*nt,a[4]=r*v+o*I+l*V+c*q,a[8]=r*E+o*F+l*$+c*tt,a[12]=r*D+o*X+l*B+c*it,a[1]=h*T+d*C+u*N+f*nt,a[5]=h*v+d*I+u*V+f*q,a[9]=h*E+d*F+u*$+f*tt,a[13]=h*D+d*X+u*B+f*it,a[2]=g*T+M*C+m*N+p*nt,a[6]=g*v+M*I+m*V+p*q,a[10]=g*E+M*F+m*$+p*tt,a[14]=g*D+M*X+m*B+p*it,a[3]=x*T+_*C+y*N+S*nt,a[7]=x*v+_*I+y*V+S*q,a[11]=x*E+_*F+y*$+S*tt,a[15]=x*D+_*X+y*B+S*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],M=t[7],m=t[11],p=t[15],x=l*f-c*u,_=o*f-c*d,y=o*u-l*d,S=r*f-c*h,T=r*u-l*h,v=r*d-o*h;return e*(M*x-m*_+p*y)-i*(g*x-m*S+p*T)+s*(g*_-M*S+p*v)-a*(g*y-M*T+m*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],M=t[13],m=t[14],p=t[15],x=e*o-i*r,_=e*l-s*r,y=e*c-a*r,S=i*l-s*o,T=i*c-a*o,v=s*c-a*l,E=h*M-d*g,D=h*m-u*g,C=h*p-f*g,I=d*m-u*M,F=d*p-f*M,X=u*p-f*m,N=x*X-_*F+y*I+S*C-T*D+v*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return t[0]=(o*X-l*F+c*I)*V,t[1]=(s*F-i*X-a*I)*V,t[2]=(M*v-m*T+p*S)*V,t[3]=(u*T-d*v-f*S)*V,t[4]=(l*C-r*X-c*D)*V,t[5]=(e*X-s*C+a*D)*V,t[6]=(m*y-g*v-p*_)*V,t[7]=(h*v-u*y+f*_)*V,t[8]=(r*F-o*C+c*E)*V,t[9]=(i*C-e*F-a*E)*V,t[10]=(g*T-M*y+p*x)*V,t[11]=(d*y-h*T-f*x)*V,t[12]=(o*D-r*I-l*E)*V,t[13]=(e*I-i*D+s*E)*V,t[14]=(M*_-g*S-m*x)*V,t[15]=(h*S-d*_+u*x)*V,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,f=a*h,g=a*d,M=r*h,m=r*d,p=o*d,x=l*c,_=l*h,y=l*d,S=i.x,T=i.y,v=i.z;return s[0]=(1-(M+p))*S,s[1]=(f+y)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+_)*v,s[9]=(m-x)*v,s[10]=(1-(u+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=jn.set(s[0],s[1],s[2]).length();const o=jn.set(s[4],s[5],s[6]).length(),l=jn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Fi.copy(this);const c=1/r,h=1/o,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,s,a,r,o=zi,l=!1){const c=this.elements,h=2*a/(e-t),d=2*a/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===zi)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Qs)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=zi,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===zi)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===Qs)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};mr.prototype.isMatrix4=!0;let Ee=mr;const jn=new R,Fi=new Ee,bu=new R(0,0,0),Su=new R(1,1,1),Mn=new R,ha=new R,Ei=new R,oc=new Ee,lc=new ws;class In{constructor(t=0,e=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wu=0;const cc=new R,ts=new ws,en=new Ee,da=new R,Cs=new R,Eu=new R,Tu=new ws,hc=new R(1,0,0),dc=new R(0,1,0),uc=new R(0,0,1),fc={type:"added"},Au={type:"removed"},es={type:"childadded",child:null},kr={type:"childremoved",child:null};class He extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new R,e=new In,i=new ws,s=new R(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new qt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Cs,da,this.up):en.lookAt(da,Cs,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(en),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),es.child=t,this.dispatchEvent(es),es.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*s,a[13]+=i-a[1]*e-a[5]*i-a[9]*s,a[14]+=s-a[2]*e-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}He.DEFAULT_UP=new R(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class te extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ru={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Or(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=pu(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Or(r,a,t+1/3),this.g=Or(r,a,t),this.b=Or(r,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function i(a){a!==void 0&&parseFloat(a)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=Yh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ue.workingToColorSpace(ci.copy(this),t),Math.round(oe(ci.r*255,0,255))*65536+Math.round(oe(ci.g*255,0,255))*256+Math.round(oe(ci.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ci.copy(this),e);const i=ci.r,s=ci.g,a=ci.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Ce){ue.workingToColorSpace(ci.copy(this),t);const e=ci.r,i=ci.g,s=ci.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(ua);const i=Lr(yn.h,ua.h,e),s=Lr(yn.s,ua.s,e),a=Lr(yn.l,ua.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ci=new Yt;Yt.NAMES=Yh;class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cu extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Oi=new R,nn=new R,Br=new R,sn=new R,is=new R,ns=new R,pc=new R,zr=new R,Hr=new R,Gr=new R,Vr=new Le,Wr=new Le,Xr=new Le;class Pi{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Oi.subVectors(s,e),nn.subVectors(i,e),Br.subVectors(t,e);const r=Oi.dot(Oi),o=Oi.dot(nn),l=Oi.dot(Br),c=nn.dot(nn),h=nn.dot(Br),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(r*h-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,s,a,r,o,l){return this.getBarycoord(t,e,i,s,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,sn.x),l.addScaledVector(r,sn.y),l.addScaledVector(o,sn.z),l)}static getInterpolatedAttribute(t,e,i,s,a,r){return Vr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Vr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,i),Xr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Vr,a.x),r.addScaledVector(Wr,a.y),r.addScaledVector(Xr,a.z),r}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),nn.subVectors(t,e),Oi.cross(nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Oi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Pi.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;is.subVectors(s,i),ns.subVectors(a,i),zr.subVectors(t,i);const l=is.dot(zr),c=ns.dot(zr);if(l<=0&&c<=0)return e.copy(i);Hr.subVectors(t,s);const h=is.dot(Hr),d=ns.dot(Hr);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(is,r);Gr.subVectors(t,a);const f=is.dot(Gr),g=ns.dot(Gr);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ns,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return pc.subVectors(a,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(pc,o);const p=1/(m+M+u);return r=M*p,o=u*p,e.copy(i).addScaledVector(is,r).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Es{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Bi):Bi.fromBufferAttribute(a,r),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),pa.subVectors(this.max,Ps),ss.subVectors(t.a,Ps),as.subVectors(t.b,Ps),rs.subVectors(t.c,Ps),_n.subVectors(as,ss),bn.subVectors(rs,as),zn.subVectors(ss,rs);let e=[0,-_n.z,_n.y,0,-bn.z,bn.y,0,-zn.z,zn.y,_n.z,0,-_n.x,bn.z,0,-bn.x,zn.z,0,-zn.x,-_n.y,_n.x,0,-bn.y,bn.x,0,-zn.y,zn.x,0];return!qr(e,ss,as,rs,pa)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,ss,as,rs,pa))?!1:(ma.crossVectors(_n,bn),e=[ma.x,ma.y,ma.z],qr(e,ss,as,rs,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const an=[new R,new R,new R,new R,new R,new R,new R,new R],Bi=new R,fa=new Es,ss=new R,as=new R,rs=new R,_n=new R,bn=new R,zn=new R,Ps=new R,pa=new R,ma=new R,Hn=new R;function qr(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Hn.fromArray(n,a);const o=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),l=t.dot(Hn),c=e.dot(Hn),h=i.dot(Hn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ze=new R,ga=new rt;let Pu=0;class ui extends Jn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hh,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?gr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.array)}}class $h extends ui{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Kh extends ui{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class se extends ui{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Lu=new Es,Ls=new R,Yr=new R;class Ts{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Lu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Yr)),this.expandByPoint(Ls.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Du=0;const Ii=new Ee,$r=new He,os=new R,Ti=new Es,Ds=new Es,Ye=new R;class Ae extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?Kh:$h)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];Ti.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Ti.min,Ds.min),Ti.expandByPoint(Ye),Ye.addVectors(Ti.max,Ds.max),Ti.expandByPoint(Ye)):(Ti.expandByPoint(Ds.min),Ti.expandByPoint(Ds.max))}Ti.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)Ye.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Ye.add(os)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new R,l[D]=new R;const h=new R,d=new R,u=new R,f=new rt,g=new rt,M=new rt,m=new R,p=new R;function x(D,C,I){c[D]=c[C]=c[I]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),f.fromBufferAttribute(a,D),g.fromBufferAttribute(a,C),M.fromBufferAttribute(a,I),d.sub(h),u.sub(h),g.sub(f),M.sub(f);const F=1/(g.x*M.y-M.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(F),o[D].add(m),o[C].add(m),o[I].add(m),l[D].add(p),l[C].add(p),l[I].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,C=_.length;D<C;++D){const I=_[D],F=I.start,X=I.count;for(let N=F,V=F+X;N<V;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new R,S=new R,T=new R,v=new R;function E(D){T.fromBufferAttribute(s,D),v.copy(T);const C=o[D];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),S.crossVectors(v,C);const F=S.dot(l[D])<0?-1:1;r.setXYZW(D,y.x,y.y,y.z,F)}for(let D=0,C=i.count;D<C;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new R,a=new R,r=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ui(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Iu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=mc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=mc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function mc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Un()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const gi=new R;class lr{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?gr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ui(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new lr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.data.array)}}const Kr=new R,Nu=new R,Uu=new qt;class Rn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Kr.subVectors(i,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Kr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Uu.getNormalMatrix(t),s=this.coplanarPoint(Kr).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ku=0;class kn extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=gs,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=bh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vs extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Is=new R,cs=new R,hs=new R,ds=new rt,Ns=new rt,Zh=new Ee,xa=new R,Us=new R,va=new R,gc=new rt,Zr=new rt,xc=new rt;class Ws extends He{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Iu(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new lr(i,3,0,!1)),ls.setAttribute("uv",new lr(i,2,3,!1))}this.geometry=ls,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Zh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;Ma(xa.set(-.5,-.5,0),hs,r,cs,s,a),Ma(Us.set(.5,-.5,0),hs,r,cs,s,a),Ma(va.set(.5,.5,0),hs,r,cs,s,a),gc.set(0,0),Zr.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(xa,Us,va,!1,Is);if(o===null&&(Ma(Us.set(-.5,.5,0),hs,r,cs,s,a),Zr.set(0,1),o=t.ray.intersectTriangle(xa,va,Us,!1,Is),o===null))return;const l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:Pi.getInterpolation(Is,xa,Us,va,gc,Zr,xc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Ma(n,t,e,i,s,a){ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ns.x=a*ds.x-s*ds.y,Ns.y=s*ds.x+a*ds.y):Ns.copy(ds),n.copy(t),n.x+=Ns.x,n.y+=Ns.y,n.applyMatrix4(Zh)}const rn=new R,Jr=new R,ya=new R,_a=new R;class sa{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jr.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(Jr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ya),o=_a.dot(this.direction),l=-_a.dot(ya),c=_a.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-o,u=r*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){const M=1/h;d*=M,u*=M,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jr).addScaledVector(ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;rn.subVectors(t.center,this.origin);const i=rn.dot(this.direction),s=rn.dot(rn)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,g=e.x-r.x,M=e.y-r.y,m=e.z-r.z,p=i.x-r.x,x=i.y-r.y,_=i.z-r.z,y=Math.abs(l),S=Math.abs(c),T=Math.abs(h);let v,E,D,C,I,F,X,N,V,$,B,nt;if(y>=S&&y>=T?(D=l,F=d,V=g,nt=p,l>=0?(v=c,E=h,C=u,I=f,X=M,N=m,$=x,B=_):(v=h,E=c,C=f,I=u,X=m,N=M,$=_,B=x)):S>=T?(D=c,F=u,V=M,nt=x,c>=0?(v=h,E=l,C=f,I=d,X=m,N=g,$=_,B=p):(v=l,E=h,C=d,I=f,X=g,N=m,$=p,B=_)):(D=h,F=f,V=m,nt=_,h>=0?(v=l,E=c,C=d,I=u,X=g,N=M,$=p,B=x):(v=c,E=l,C=u,I=d,X=M,N=g,$=x,B=p)),D===0)return null;const q=v/D,tt=E/D,it=1/D,At=C-q*F,Ht=I-tt*F,K=X-q*V,yt=N-tt*V,Rt=$-q*nt,Ft=B-tt*nt,_t=Rt*yt-Ft*K,Ot=At*Ft-Ht*Rt,Re=K*Ht-yt*At;if(s){if(_t<0||Ot<0||Re<0)return null}else if((_t<0||Ot<0||Re<0)&&(_t>0||Ot>0||Re>0))return null;const Gt=_t+Ot+Re;if(Gt===0)return null;const ee=it*(_t*F+Ot*V+Re*nt);return(Gt>0?ee<0:ee>0)?null:this.at(ee/Gt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vc=new Ee,Gn=new sa,ba=new Ts,Mc=new R,Sa=new R,wa=new R,Ea=new R,Qr=new R,Ta=new R,yc=new R,Aa=new R;class lt extends He{constructor(t=new Ae,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Ta.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Qr.fromBufferAttribute(d,t),r?Ta.addScaledVector(Qr,h):Ta.addScaledVector(Qr.sub(e),h))}e.add(Ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(a),Gn.copy(t.ray).recast(t.near),!(ba.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(ba,Mc)===null||Gn.origin.distanceToSquared(Mc)>(t.far-t.near)**2))&&(vc.copy(a).invert(),Gn.copy(t.ray).applyMatrix4(vc),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){const T=o.getX(y),v=o.getX(y+1),E=o.getX(y+2);s=Ra(this,p,t,i,c,h,d,T,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Ra(this,r,t,i,c,h,d,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){const T=y,v=y+1,E=y+2;s=Ra(this,p,t,i,c,h,d,T,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=m,_=m+1,y=m+2;s=Ra(this,r,t,i,c,h,d,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Fu(n,t,e,i,s,a,r,o){let l;if(t.side===Mi?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===mn,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:n}}function Ra(n,t,e,i,s,a,r,o,l,c){n.getVertexPosition(o,Sa),n.getVertexPosition(l,wa),n.getVertexPosition(c,Ea);const h=Fu(n,t,e,i,Sa,wa,Ea,yc);if(h){const d=new R;Pi.getBarycoord(yc,Sa,wa,Ea,d),s&&(h.uv=Pi.getInterpolatedAttribute(s,o,l,c,d,new rt)),a&&(h.uv1=Pi.getInterpolatedAttribute(a,o,l,c,d,new rt)),r&&(h.normal=Pi.getInterpolatedAttribute(r,o,l,c,d,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};Pi.getNormal(Sa,wa,Ea,u.normal),h.face=u,h.barycoord=d}return h}class Ou extends fi{constructor(t=null,e=1,i=1,s,a,r,o,l,c=ii,h=ii,d,u){super(null,r,o,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vn=new Ts,Bu=new rt(.5,.5),Ca=new R;class js{constructor(t=new Rn,e=new Rn,i=new Rn,s=new Rn,a=new Rn,r=new Rn){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],g=a[8],M=a[9],m=a[10],p=a[11],x=a[12],_=a[13],y=a[14],S=a[15];if(s[0].setComponents(c-r,f-h,p-g,S-x).normalize(),s[1].setComponents(c+r,f+h,p+g,S+x).normalize(),s[2].setComponents(c+o,f+d,p+M,S+_).normalize(),s[3].setComponents(c-o,f-d,p-M,S-_).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,p-m,S-y).normalize();else if(s[4].setComponents(c-l,f-u,p-m,S-y).normalize(),e===zi)s[5].setComponents(c+l,f+u,p+m,S+y).normalize();else if(e===Qs)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){Vn.center.set(0,0,0);const e=Bu.distanceTo(t.center);return Vn.radius=.7071067811865476+e,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _c=new Ee;class Sl{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];_c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new js),i[s].setFromProjectionMatrix(_c,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new js),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Sl().copy(this)}}class xr extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const cr=new R,hr=new R,bc=new Ee,ks=new sa,Pa=new Ts,jr=new R,Sc=new R;class wl extends He{constructor(t=new Ae,e=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)cr.fromBufferAttribute(e,s-1),hr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=cr.distanceTo(hr);t.setAttribute("lineDistance",new se(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=a,t.ray.intersectsSphere(Pa)===!1)return;bc.copy(s).invert(),ks.copy(t.ray).applyMatrix4(bc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let M=f,m=g-1;M<m;M+=c){const p=h.getX(M),x=h.getX(M+1),_=La(this,t,ks,l,p,x,M);_&&e.push(_)}if(this.isLineLoop){const M=h.getX(g-1),m=h.getX(f),p=La(this,t,ks,l,M,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let M=f,m=g-1;M<m;M+=c){const p=La(this,t,ks,l,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){const M=La(this,t,ks,l,g-1,f,g-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function La(n,t,e,i,s,a,r){const o=n.geometry.attributes.position;if(cr.fromBufferAttribute(o,s),hr.fromBufferAttribute(o,a),e.distanceSqToSegment(cr,hr,jr,Sc)>i)return;jr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jr);if(!(c<t.near||c>t.far))return{distance:c,point:Sc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const wc=new R,Ec=new R;class zu extends wl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,a=e.count;s<a;s+=2)wc.fromBufferAttribute(e,s),Ec.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wc.distanceTo(Ec);t.setAttribute("lineDistance",new se(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tc=new Ee,il=new sa,Da=new Ts,Ia=new R;class Tl extends He{constructor(t=new Ae,e=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=a,t.ray.intersectsSphere(Da)===!1)return;Tc.copy(s).invert(),il.copy(t.ray).applyMatrix4(Tc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,M=f;g<M;g++){const m=c.getX(g);Ia.fromBufferAttribute(d,m),Ac(Ia,m,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,M=f;g<M;g++)Ia.fromBufferAttribute(d,g),Ac(Ia,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ac(n,t,e,i,s,a,r){const o=il.distanceSqToPoint(n);if(o<e){const l=new R;il.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Jh extends fi{constructor(t=[],e=Ms,i,s,a,r,o,l,c,h){super(t,e,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wi extends fi{constructor(t,e,i,s,a,r,o,l,c){super(t,e,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends fi{constructor(t,e,i=Ji,s,a,r,o=ii,l=ii,c,h=Dn,d=1){if(h!==Dn&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _l(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qh extends _s{constructor(t,e=Ji,i=Ms,s,a,r=ii,o=ii,l,c=Dn){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jh extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ie extends Ae{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,a,4),g("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(M,m,p,x,_,y,S,T,v,E,D){const C=y/v,I=S/E,F=y/2,X=S/2,N=T/2,V=v+1,$=E+1;let B=0,nt=0;const q=new R;for(let tt=0;tt<$;tt++){const it=tt*I-X;for(let At=0;At<V;At++){const Ht=At*C-F;q[M]=Ht*x,q[m]=it*_,q[p]=N,c.push(q.x,q.y,q.z),q[M]=0,q[m]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(At/v),d.push(1-tt/E),B+=1}}for(let tt=0;tt<E;tt++)for(let it=0;it<v;it++){const At=u+it+V*tt,Ht=u+it+V*(tt+1),K=u+(it+1)+V*(tt+1),yt=u+(it+1)+V*tt;l.push(At,Ht,yt),l.push(Ht,K,yt),nt+=6}o.addGroup(f,nt,D),f+=nt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Xs extends Ae{constructor(t=1,e=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:a},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+a,M=s+1,m=new R,p=new R;for(let x=0;x<=g;x++){let _=0,y=0,S=0,T=0;if(x<=i){const D=x/i,C=D*Math.PI/2;y=-h-t*Math.cos(C),S=t*Math.sin(C),T=-t*Math.cos(C),_=D*d}else if(x<=i+a){const D=(x-i)/a;y=-h+D*e,S=t,T=0,_=d+D*u}else{const D=(x-i-a)/i,C=D*Math.PI/2;y=h+t*Math.sin(C),S=t*Math.cos(C),T=t*Math.sin(C),_=d+u+D*d}const v=Math.max(0,Math.min(1,_/f));let E=0;x===0?E=.5/s:x===g&&(E=-.5/s);for(let D=0;D<=s;D++){const C=D/s,I=C*Math.PI*2,F=Math.sin(I),X=Math.cos(I);p.x=-S*X,p.y=y,p.z=S*F,o.push(p.x,p.y,p.z),m.set(-S*X,T,S*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+E,v)}if(x>0){const D=(x-1)*M;for(let C=0;C<s;C++){const I=D+C,F=D+C+1,X=x*M+C,N=x*M+C+1;r.push(I,F,X),r.push(F,N,X)}}}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Al extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new R,h=new rt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ke extends Ae{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let g=0;const M=[],m=i/2;let p=0;x(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function x(){const y=new R,S=new R;let T=0;const v=(e-t)/i;for(let E=0;E<=a;E++){const D=[],C=E/a,I=C*(e-t)+t;for(let F=0;F<=s;F++){const X=F/s,N=X*l+o,V=Math.sin(N),$=Math.cos(N);S.x=I*V,S.y=-C*i+m,S.z=I*$,d.push(S.x,S.y,S.z),y.set(V,v,$).normalize(),u.push(y.x,y.y,y.z),f.push(X,1-C),D.push(g++)}M.push(D)}for(let E=0;E<s;E++)for(let D=0;D<a;D++){const C=M[D][E],I=M[D+1][E],F=M[D+1][E+1],X=M[D][E+1];(t>0||D!==0)&&(h.push(C,I,X),T+=3),(e>0||D!==a-1)&&(h.push(I,F,X),T+=3)}c.addGroup(p,T,0),p+=T}function _(y){const S=g,T=new rt,v=new R;let E=0;const D=y===!0?t:e,C=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const N=F/s*l+o,V=Math.cos(N),$=Math.sin(N);v.x=D*$,v.y=m*C,v.z=D*V,d.push(v.x,v.y,v.z),u.push(0,C,0),T.x=V*.5+.5,T.y=$*.5*C+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){const X=S+F,N=I+F;y===!0?h.push(N,N+1,X):h.push(N+1,N,X),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ki extends ke{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ki(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rl extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(a.slice(),3)),this.setAttribute("uv",new se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new R,y=new R,S=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],y),f(e[T+2],S),l(_,y,S,x)}function l(x,_,y,S){const T=S+1,v=[];for(let E=0;E<=T;E++){v[E]=[];const D=x.clone().lerp(y,E/T),C=_.clone().lerp(y,E/T),I=T-E;for(let F=0;F<=I;F++)F===0&&E===T?v[E][F]=D:v[E][F]=D.clone().lerp(C,F/I)}for(let E=0;E<T;E++)for(let D=0;D<2*(T-E)-1;D++){const C=Math.floor(D/2);D%2===0?(u(v[E][C+1]),u(v[E+1][C]),u(v[E][C])):(u(v[E][C+1]),u(v[E+1][C+1]),u(v[E+1][C]))}}function c(x){const _=new R;for(let y=0;y<a.length;y+=3)_.x=a[y+0],_.y=a[y+1],_.z=a[y+2],_.normalize().multiplyScalar(x),a[y+0]=_.x,a[y+1]=_.y,a[y+2]=_.z}function h(){const x=new R;for(let _=0;_<a.length;_+=3){x.x=a[_+0],x.y=a[_+1],x.z=a[_+2];const y=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;r.push(y,1-S)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){const _=r[x+0],y=r[x+2],S=r[x+4],T=Math.max(_,y,S),v=Math.min(_,y,S);T>.9&&v<.1&&(_<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),S<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,_){const y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const x=new R,_=new R,y=new R,S=new R,T=new rt,v=new rt,E=new rt;for(let D=0,C=0;D<a.length;D+=9,C+=6){x.set(a[D+0],a[D+1],a[D+2]),_.set(a[D+3],a[D+4],a[D+5]),y.set(a[D+6],a[D+7],a[D+8]),T.set(r[C+0],r[C+1]),v.set(r[C+2],r[C+3]),E.set(r[C+4],r[C+5]),S.copy(x).add(_).add(y).divideScalar(3);const I=m(S);M(T,C+0,x,I),M(v,C+2,_,I),M(E,C+4,y,I)}}function M(x,_,y,S){S<0&&x.x===1&&(r[_]=x.x-1),y.x===0&&y.z===0&&(r[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.vertices,t.indices,t.radius,t.detail)}}const Na=new R,Ua=new R,to=new R,ka=new Pi;class Hu extends Ae{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),a=Math.cos(Qa*e),r=t.getIndex(),o=t.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:M,b:m,c:p}=ka;if(M.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),ka.getNormal(to),d[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const _=(x+1)%3,y=d[x],S=d[_],T=ka[h[x]],v=ka[h[_]],E=`${y}_${S}`,D=`${S}_${y}`,C=u.get(D);C?(to.dot(C.normal)<=a&&(f.push(T.x,T.y,T.z),f.push(v.x,v.y,v.z)),u.set(D,null)):u.has(E)||u.set(E,{index0:c[x],index1:c[_],normal:to.clone()})}}for(const g of u.values())if(g){const{index0:M,index1:m}=g;Na.fromBufferAttribute(o,M),Ua.fromBufferAttribute(o,m),f.push(Na.x,Na.y,Na.z),f.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const h=i[s],u=i[s+1]-h,f=(r-h)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new rt:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,s=[],a=[],r=[],o=new R,l=new Ee;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new R)}a[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(oe(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(oe(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cl extends ji{constructor(t=0,e=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gu extends Cl{constructor(t,e,i,s,a,r){super(t,e,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let n=0,t=0,e=0,i=0;function s(a,r,o,l){n=a,t=o,e=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+d)+(l-o)/d;u*=h,f*=h,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return n+t*a+e*r+i*o}}}const Rc=new R,Cc=new R,eo=new Pl,io=new Pl,no=new Pl;class Vu extends ji{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Cc.subVectors(s[0],s[1]).add(s[0]),c=Cc);const d=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Rc.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),eo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,M,m),io.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,M,m),no.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),io.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),no.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(eo.calc(l),io.calc(l),no.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pc(n,t,e,i,s){const a=(i-t)*.5,r=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+a+r)*l+(-3*e+3*i-2*a-r)*o+a*n+e}function Wu(n,t){const e=1-n;return e*e*t}function Xu(n,t){return 2*(1-n)*n*t}function qu(n,t){return n*n*t}function qs(n,t,e,i){return Wu(n,t)+Xu(n,e)+qu(n,i)}function Yu(n,t){const e=1-n;return e*e*e*t}function $u(n,t){const e=1-n;return 3*e*e*n*t}function Ku(n,t){return 3*(1-n)*n*n*t}function Zu(n,t){return n*n*n*t}function Ys(n,t,e,i,s){return Yu(n,t)+$u(n,e)+Ku(n,i)+Zu(n,s)}class td extends ji{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ys(t,s.x,a.x,r.x,o.x),Ys(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends ji{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ys(t,s.x,a.x,r.x,o.x),Ys(t,s.y,a.y,r.y,o.y),Ys(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ed extends ji{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends ji{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends ji{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(qs(t,s.x,a.x,r.x),qs(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends ji{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(qs(t,s.x,a.x,r.x),qs(t,s.y,a.y,r.y),qs(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Pc(o,l.x,c.x,h.x,d.x),Pc(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Gu,CatmullRomCurve3:Vu,CubicBezierCurve:td,CubicBezierCurve3:Ju,EllipseCurve:Cl,LineCurve:ed,LineCurve3:Qu,QuadraticBezierCurve:id,QuadraticBezierCurve3:ju,SplineCurve:nd});class tf extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Lc extends tf{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ed(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new id(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,r){const o=new td(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new nd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,a,r),this}absarc(t,e,i,s,a,r){return this.absellipse(t,e,i,i,s,a,r),this}ellipse(t,e,i,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,a,r,o,l),this}absellipse(t,e,i,s,a,r,o,l){const c=new Cl(t,e,i,s,a,r,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vr extends Lc{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Lc().fromJSON(s))}return this}}function ef(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let a=sd(n,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=of(n,t,a,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){const f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ta(a,r,e,o,l,c,0),r}function sd(n,t,e,i,s){let a;if(s===vf(n,t,e,i)>0)for(let r=t;r<e;r+=i)a=Dc(r/i|0,n[r],n[r+1],a);else for(let r=e-i;r>=t;r-=i)a=Dc(r/i|0,n[r],n[r+1],a);return a&&bs(a,a.next)&&(ia(a),a=a.next),a}function Kn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(bs(e,e.next)||De(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ta(n,t,e,i,s,a,r){if(!n)return;!r&&a&&uf(n,i,s,a);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(a?sf(n,i,s,a):nf(n)){t.push(l.i,n.i,c.i),ia(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=af(Kn(n),t),ta(n,t,e,i,s,a,2)):r===2&&rf(n,t,e,i,s,a):ta(Kn(n),t,e,i,s,a,1);break}}}function nf(n){const t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;const s=t.x,a=e.x,r=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,a,r),d=Math.min(o,l,c),u=Math.max(s,a,r),f=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Hs(s,o,a,l,r,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sf(n,t,e,i){const s=n.prev,a=n,r=n.next;if(De(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,d=a.y,u=r.y,f=Math.min(o,l,c),g=Math.min(h,d,u),M=Math.max(o,l,c),m=Math.max(h,d,u),p=sl(f,g,t,e,i),x=sl(M,m,t,e,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=f&&_.x<=M&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Hs(o,h,l,d,c,u,_.x,_.y)&&De(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=M&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Hs(o,h,l,d,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=M&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Hs(o,h,l,d,c,u,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=M&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Hs(o,h,l,d,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function af(n,t){let e=n;do{const i=e.prev,s=e.next.next;!bs(i,s)&&rd(i,e,e.next,s)&&ea(i,s)&&ea(s,i)&&(t.push(i.i,e.i,s.i),ia(e),ia(e.next),e=n=s),e=e.next}while(e!==n);return Kn(e)}function rf(n,t,e,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&mf(r,o)){let l=od(r,o);r=Kn(r,r.next),l=Kn(l,l.next),ta(r,t,e,i,s,a,0),ta(l,t,e,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function of(n,t,e,i){const s=[];for(let a=0,r=t.length;a<r;a++){const o=t[a]*i,l=a<r-1?t[a+1]*i:n.length,c=sd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(pf(c))}s.sort(lf);for(let a=0;a<s.length;a++)e=cf(s[a],e);return e}function lf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function cf(n,t){const e=hf(n,t);if(!e)return t;const i=od(e,n);return Kn(i,i.next),Kn(e,e.next)}function hf(n,t){let e=t;const i=n.x,s=n.y;let a=-1/0,r;if(bs(n,e))return e;do{if(bs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>a&&(a=d,r=e.x<e.next.x?e:e.next,d===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ad(s<c?i:a,s,l,c,s<c?a:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);ea(e,n)&&(d<h||d===h&&(e.x>r.x||e.x===r.x&&df(r,e)))&&(r=e,h=d)}e=e.next}while(e!==o);return r}function df(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function uf(n,t,e,i){let s=n;do s.z===0&&(s.z=sl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ff(s)}function ff(n){let t,e=1;do{let i=n,s;n=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,e*=2}while(t>1);return n}function sl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function pf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ad(n,t,e,i,s,a,r,o){return(s-r)*(t-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(i-o)}function Hs(n,t,e,i,s,a,r,o){return!(n===r&&t===o)&&ad(n,t,e,i,s,a,r,o)}function mf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gf(n,t)&&(ea(n,t)&&ea(t,n)&&xf(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||bs(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function bs(n,t){return n.x===t.x&&n.y===t.y}function rd(n,t,e,i){const s=Oa(De(n,t,e)),a=Oa(De(n,t,i)),r=Oa(De(e,i,n)),o=Oa(De(e,i,t));return!!(s!==a&&r!==o||s===0&&Fa(n,e,t)||a===0&&Fa(n,i,t)||r===0&&Fa(e,n,i)||o===0&&Fa(e,t,i))}function Fa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oa(n){return n>0?1:n<0?-1:0}function gf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ea(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function xf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function od(n,t){const e=al(n.i,n.x,n.y),i=al(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Dc(n,t,e,i){const s=al(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function al(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vf(n,t,e,i){let s=0;for(let a=t,r=e-i;a<e;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class Mf{static triangulate(t,e,i=2){return ef(t,e,i)}}class dn{static area(t){const e=t.length;let i=0;for(let s=e-1,a=0;a<e;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return dn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],a=[];Ic(t),Nc(i,t);let r=t.length;e.forEach(Ic);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Nc(i,e[l]);const o=Mf.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Ic(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ll extends Ae{constructor(t=new vr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(a,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:yf;let _,y=!1,S,T,v,E;if(p){_=p.getSpacedPoints(h),y=!0,u=!1;const et=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,et),T=new R,v=new R,E=new R}u||(m=0,f=0,g=0,M=0);const D=o.extractPoints(c);let C=D.shape;const I=D.holes;if(!dn.isClockWise(C)){C=C.reverse();for(let et=0,ut=I.length;et<ut;et++){const ct=I[et];dn.isClockWise(ct)&&(I[et]=ct.reverse())}}function X(et){const ct=10000000000000001e-36;let Tt=et[0];for(let Mt=1;Mt<=et.length;Mt++){const Kt=Mt%et.length,Nt=et[Kt],re=Nt.x-Tt.x,le=Nt.y-Tt.y,me=re*re+le*le,k=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Oe=ct*k*k;if(me<=Oe){et.splice(Kt,1),Mt--;continue}Tt=Nt}}X(C),I.forEach(X);const N=I.length,V=C;for(let et=0;et<N;et++){const ut=I[et];C=C.concat(ut)}function $(et,ut,ct){return ut||pe("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ut,ct)}const B=C.length;function nt(et,ut,ct){let Tt,Mt,Kt;const Nt=et.x-ut.x,re=et.y-ut.y,le=ct.x-et.x,me=ct.y-et.y,k=Nt*Nt+re*re,Oe=Nt*me-re*le;if(Math.abs(Oe)>Number.EPSILON){const ne=Math.sqrt(k),be=Math.sqrt(le*le+me*me),gt=ut.x-re/ne,Ie=ut.y+Nt/ne,Bt=ct.x-me/be,Xt=ct.y+le/be,A=((Bt-gt)*me-(Xt-Ie)*le)/(Nt*me-re*le);Tt=gt+Nt*A-et.x,Mt=Ie+re*A-et.y;const b=Tt*Tt+Mt*Mt;if(b<=2)return new rt(Tt,Mt);Kt=Math.sqrt(b/2)}else{let ne=!1;Nt>Number.EPSILON?le>Number.EPSILON&&(ne=!0):Nt<-Number.EPSILON?le<-Number.EPSILON&&(ne=!0):Math.sign(re)===Math.sign(me)&&(ne=!0),ne?(Tt=-re,Mt=Nt,Kt=Math.sqrt(k)):(Tt=Nt,Mt=re,Kt=Math.sqrt(k/2))}return new rt(Tt/Kt,Mt/Kt)}const q=[];for(let et=0,ut=V.length,ct=ut-1,Tt=et+1;et<ut;et++,ct++,Tt++)ct===ut&&(ct=0),Tt===ut&&(Tt=0),q[et]=nt(V[et],V[ct],V[Tt]);const tt=[];let it,At=q.concat();for(let et=0,ut=N;et<ut;et++){const ct=I[et];it=[];for(let Tt=0,Mt=ct.length,Kt=Mt-1,Nt=Tt+1;Tt<Mt;Tt++,Kt++,Nt++)Kt===Mt&&(Kt=0),Nt===Mt&&(Nt=0),it[Tt]=nt(ct[Tt],ct[Kt],ct[Nt]);tt.push(it),At=At.concat(it)}let Ht;if(m===0)Ht=dn.triangulateShape(V,I);else{const et=[],ut=[];for(let ct=0;ct<m;ct++){const Tt=ct/m,Mt=f*Math.cos(Tt*Math.PI/2),Kt=g*Math.sin(Tt*Math.PI/2)+M;for(let Nt=0,re=V.length;Nt<re;Nt++){const le=$(V[Nt],q[Nt],Kt);Ot(le.x,le.y,-Mt),Tt===0&&et.push(le)}for(let Nt=0,re=N;Nt<re;Nt++){const le=I[Nt];it=tt[Nt];const me=[];for(let k=0,Oe=le.length;k<Oe;k++){const ne=$(le[k],it[k],Kt);Ot(ne.x,ne.y,-Mt),Tt===0&&me.push(ne)}Tt===0&&ut.push(me)}}Ht=dn.triangulateShape(et,ut)}const K=Ht.length,yt=g+M;for(let et=0;et<B;et++){const ut=u?$(C[et],At[et],yt):C[et];y?(v.copy(S.normals[0]).multiplyScalar(ut.x),T.copy(S.binormals[0]).multiplyScalar(ut.y),E.copy(_[0]).add(v).add(T),Ot(E.x,E.y,E.z)):Ot(ut.x,ut.y,0)}for(let et=1;et<=h;et++)for(let ut=0;ut<B;ut++){const ct=u?$(C[ut],At[ut],yt):C[ut];y?(v.copy(S.normals[et]).multiplyScalar(ct.x),T.copy(S.binormals[et]).multiplyScalar(ct.y),E.copy(_[et]).add(v).add(T),Ot(E.x,E.y,E.z)):Ot(ct.x,ct.y,d/h*et)}for(let et=m-1;et>=0;et--){const ut=et/m,ct=f*Math.cos(ut*Math.PI/2),Tt=g*Math.sin(ut*Math.PI/2)+M;for(let Mt=0,Kt=V.length;Mt<Kt;Mt++){const Nt=$(V[Mt],q[Mt],Tt);Ot(Nt.x,Nt.y,d+ct)}for(let Mt=0,Kt=I.length;Mt<Kt;Mt++){const Nt=I[Mt];it=tt[Mt];for(let re=0,le=Nt.length;re<le;re++){const me=$(Nt[re],it[re],Tt);y?Ot(me.x,me.y+_[h-1].y,_[h-1].x+ct):Ot(me.x,me.y,d+ct)}}}Rt(),Ft();function Rt(){const et=s.length/3;if(u){let ut=0,ct=B*ut;for(let Tt=0;Tt<K;Tt++){const Mt=Ht[Tt];Re(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}ut=h+m*2,ct=B*ut;for(let Tt=0;Tt<K;Tt++){const Mt=Ht[Tt];Re(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let ut=0;ut<K;ut++){const ct=Ht[ut];Re(ct[2],ct[1],ct[0])}for(let ut=0;ut<K;ut++){const ct=Ht[ut];Re(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}i.addGroup(et,s.length/3-et,0)}function Ft(){const et=s.length/3;let ut=0;_t(V,ut),ut+=V.length;for(let ct=0,Tt=I.length;ct<Tt;ct++){const Mt=I[ct];_t(Mt,ut),ut+=Mt.length}i.addGroup(et,s.length/3-et,1)}function _t(et,ut){let ct=et.length;for(;--ct>=0;){const Tt=ct;let Mt=ct-1;Mt<0&&(Mt=et.length-1);for(let Kt=0,Nt=h+m*2;Kt<Nt;Kt++){const re=B*Kt,le=B*(Kt+1),me=ut+Tt+re,k=ut+Mt+re,Oe=ut+Mt+le,ne=ut+Tt+le;Gt(me,k,Oe,ne)}}}function Ot(et,ut,ct){l.push(et),l.push(ut),l.push(ct)}function Re(et,ut,ct){ee(et),ee(ut),ee(ct);const Tt=s.length/3,Mt=x.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);ae(Mt[0]),ae(Mt[1]),ae(Mt[2])}function Gt(et,ut,ct,Tt){ee(et),ee(ut),ee(Tt),ee(ut),ee(ct),ee(Tt);const Mt=s.length/3,Kt=x.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);ae(Kt[0]),ae(Kt[1]),ae(Kt[3]),ae(Kt[1]),ae(Kt[2]),ae(Kt[3])}function ee(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ae(et){a.push(et.x),a.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _f(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nl[s.type]().fromJSON(s)),new Ll(i,t.options)}}const yf={generateTopUV:function(n,t,e,i,s){const a=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(a,r),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],M=t[a*3],m=t[a*3+1],p=t[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new rt(r,1-l),new rt(c,1-d),new rt(u,1-g),new rt(M,1-p)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-g),new rt(m,1-p)]}};function _f(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mr extends Rl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mr(t.radius,t.detail)}}class je extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const x=p*u-r;for(let _=0;_<c;_++){const y=_*d-a;g.push(y,-x,0),M.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const _=x+c*p,y=x+c*(p+1),S=x+1+c*(p+1),T=x+1+c*p;f.push(_,y,T),f.push(y,S,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(M,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}class yr extends Ae{constructor(t=.5,e=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new R,g=new rt;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){const p=a+m/i*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let M=0;M<s;M++){const m=M*(i+1);for(let p=0;p<i;p++){const x=p+m,_=x,y=x+i+1,S=x+i+2,T=x+1;o.push(_,y,T),o.push(y,S,T)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Dl extends Ae{constructor(t=new vr([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],a=[],r=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(r,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const g=u.holes;dn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];dn.isClockWise(x)===!0&&(g[m]=x.reverse())}const M=dn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){const x=f[m];s.push(x.x,x.y,0),a.push(0,0,1),r.push(x.x,x.y)}for(let m=0,p=M.length;m<p;m++){const x=M[m],_=x[0]+d,y=x[1]+d,S=x[2]+d;i.push(_,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bf(e,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];i.push(r)}return new Dl(i,t.curveSegments)}}function bf(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Li extends Ae{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new R,u=new R,f=[],g=[],M=[],m=[];for(let p=0;p<=i;p++){const x=[],_=p/i,y=r+_*o,S=t*Math.cos(y),T=Math.sqrt(t*t-S*S);let v=0;p===0&&r===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const D=E/e,C=s+D*a;d.x=-T*Math.cos(C),d.y=S,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(D+v,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const _=h[p][x+1],y=h[p][x],S=h[p+1][x],T=h[p+1][x+1];(p!==0||r>0)&&f.push(_,y,T),(p!==i-1||l<Math.PI)&&f.push(y,S,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(M,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends Ae{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new R,f=new R,g=new R;for(let M=0;M<=i;M++){const m=r+M/i*o;for(let p=0;p<=s;p++){const x=p/s*a;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=s;m++){const p=(s+1)*M+m-1,x=(s+1)*(M-1)+m-1,_=(s+1)*(M-1)+m,y=(s+1)*M+m;l.push(p,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Ss(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Uc(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][i]=a}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xi(n){const t={};for(let e=0;e<n.length;e++){const i=Ss(n[e]);for(const s in i)t[s]=i[s]}return t}function Uc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const wf={clone:Ss,merge:xi};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Af extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jt extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rf extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cf extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _r extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Pf extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const so=new Ee,kc=new R,Fc=new R;class cd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){so.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(so,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(so)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ba=new R,za=new ws,Gi=new R;class hd extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ba,za,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Sn=new R,Oc=new rt,Bc=new rt;class Ni extends hd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Sn.x,Sn.y).multiplyScalar(-t/Sn.z),Sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sn.x,Sn.y).multiplyScalar(-t/Sn.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Lf extends cd{constructor(){super(new Ni(90,1,.5,500)),this.isPointLightShadow=!0}}class qn extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class dd extends hd{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Df extends cd{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ja extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class If extends _r{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const us=-90,fs=1;class rl extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ni(us,fs,t,e);s.layers=this.layers,this.add(s);const a=new Ni(us,fs,t,e);a.layers=this.layers,this.add(a);const r=new Ni(us,fs,t,e);r.layers=this.layers,this.add(r);const o=new Ni(us,fs,t,e);o.layers=this.layers,this.add(o);const l=new Ni(us,fs,t,e);l.layers=this.layers,this.add(l);const c=new Ni(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Nf extends Ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function zc(n,t,e,i){const s=Uf(i);switch(e){case Uh:return n*t;case Fh:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case $n:return n*t*2/s.components*s.byteLength;case Ml:return n*t*2/s.components*s.byteLength;case kh:return n*t*3/s.components*s.byteLength;case Yi:return n*t*4/s.components*s.byteLength;case yl:return n*t*4/s.components*s.byteLength;case Ya:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:case Ao:return Math.max(n,16)*Math.max(t,8)/4;case wo:case To:return Math.max(n,8)*Math.max(t,8)/2;case Ro:case Co:case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case ir:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $o:case Ko:case Zo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jo:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nr:case jo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uf(n){switch(n){case Ci:case Lh:return{byteLength:1,components:1};case Js:case Dh:case Qi:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Ji:case ml:case qi:return{byteLength:4,components:1};case Ih:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);function ud(){let n=null,t=!1,e=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function kf(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const M=d[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform float backgroundBlurriness;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:Hf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:i0,color_pars_fragment:n0,color_pars_vertex:s0,color_vertex:a0,common:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:d0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:M0,fog_pars_vertex:y0,fog_fragment:_0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:I0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:k0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:K0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:j0,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:ip,normal_pars_vertex:np,normal_vertex:sp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:dp,premultiplied_alpha_fragment:up,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:Mp,shadowmap_vertex:yp,shadowmask_pars_fragment:_p,skinbase_vertex:bp,skinning_pars_vertex:Sp,skinning_vertex:wp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:Ap,tonemapping_fragment:Rp,tonemapping_pars_fragment:Cp,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Ip,uv_vertex:Np,worldpos_vertex:Up,background_vert:kp,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:Hp,depth_vert:Gp,depth_frag:Vp,distance_vert:Wp,distance_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:$p,linedashed_frag:Kp,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:jp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:im,meshnormal_frag:nm,meshphong_vert:sm,meshphong_frag:am,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:dm,shadow_vert:um,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},St={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Xi={basic:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:xi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:xi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:xi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:xi([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:xi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:xi([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:xi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:xi([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:xi([St.common,St.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:xi([St.lights,St.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Xi.physical={uniforms:xi([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ha={r:0,b:0,g:0},gm=new Ee,fd=new qt;fd.set(-1,0,0,0,1,0,0,0,1);function xm(n,t,e,i,s,a){const r=new Yt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){const y=x.backgroundBlurriness>0;_=t.get(_,y)}return _}function g(x){let _=!1;const y=f(x);y===null?m(r,o):y&&y.isColor&&(m(y,1),_=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(x,_){const y=f(_);y&&y.isCubeTexture?(c===void 0&&(c=new lt(new ie(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ss(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fd),c.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new lt(new je(2,2),new gn({name:"BackgroundMaterial",uniforms:Ss(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Ha,ld(n)),e.buffers.color.setClear(Ha.r,Ha.g,Ha.b,_,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,_=1){r.set(x),o=_,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(r,o)},render:g,addToRenderList:M,dispose:p}}function vm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(I,F,X,N,V){let $=!1;const B=d(I,N,X,F);a!==B&&(a=B,c(a.object)),$=f(I,N,X,V),$&&g(I,N,X,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,y(I,F,X,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,F,X,N){const V=N.wireframe===!0;let $=i[F.id];$===void 0&&($={},i[F.id]=$);const B=I.isInstancedMesh===!0?I.id:0;let nt=$[B];nt===void 0&&(nt={},$[B]=nt);let q=nt[X.id];q===void 0&&(q={},nt[X.id]=q);let tt=q[V];return tt===void 0&&(tt=u(l()),q[V]=tt),tt}function u(I){const F=[],X=[],N=[];for(let V=0;V<e;V++)F[V]=0,X[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,F,X,N){const V=a.attributes,$=F.attributes;let B=0;const nt=X.getAttributes();for(const q in nt)if(nt[q].location>=0){const it=V[q];let At=$[q];if(At===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(At=I.instanceColor)),it===void 0||it.attribute!==At||At&&it.data!==At.data)return!0;B++}return a.attributesNum!==B||a.index!==N}function g(I,F,X,N){const V={},$=F.attributes;let B=0;const nt=X.getAttributes();for(const q in nt)if(nt[q].location>=0){let it=$[q];it===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));const At={};At.attribute=it,it&&it.data&&(At.data=it.data),V[q]=At,B++}a.attributes=V,a.attributesNum=B,a.index=N}function M(){const I=a.newAttributes;for(let F=0,X=I.length;F<X;F++)I[F]=0}function m(I){p(I,0)}function p(I,F){const X=a.newAttributes,N=a.enabledAttributes,V=a.attributeDivisors;X[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),V[I]!==F&&(n.vertexAttribDivisor(I,F),V[I]=F)}function x(){const I=a.newAttributes,F=a.enabledAttributes;for(let X=0,N=F.length;X<N;X++)F[X]!==I[X]&&(n.disableVertexAttribArray(X),F[X]=0)}function _(I,F,X,N,V,$,B){B===!0?n.vertexAttribIPointer(I,F,X,V,$):n.vertexAttribPointer(I,F,X,N,V,$)}function y(I,F,X,N){M();const V=N.attributes,$=X.getAttributes(),B=F.defaultAttributeValues;for(const nt in $){const q=$[nt];if(q.location>=0){let tt=V[nt];if(tt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){const it=tt.normalized,At=tt.itemSize,Ht=t.get(tt);if(Ht===void 0)continue;const K=Ht.buffer,yt=Ht.type,Rt=Ht.bytesPerElement,Ft=yt===n.INT||yt===n.UNSIGNED_INT||tt.gpuType===ml;if(tt.isInterleavedBufferAttribute){const _t=tt.data,Ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Re=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Gt=0;Gt<q.locationSize;Gt++)p(q.location+Gt,_t.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Gt=0;Gt<q.locationSize;Gt++)m(q.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Gt=0;Gt<q.locationSize;Gt++)_(q.location+Gt,At/q.locationSize,yt,it,Ot*Rt,(Re+At/q.locationSize*Gt)*Rt,Ft)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)p(q.location+_t,tt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _t=0;_t<q.locationSize;_t++)_(q.location+_t,At/q.locationSize,yt,it,At*Rt,At/q.locationSize*_t*Rt,Ft)}}else if(B!==void 0){const it=B[nt];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(q.location,it);break;case 3:n.vertexAttrib3fv(q.location,it);break;case 4:n.vertexAttrib4fv(q.location,it);break;default:n.vertexAttrib1fv(q.location,it)}}}}x()}function S(){D();for(const I in i){const F=i[I];for(const X in F){const N=F[X];for(const V in N){const $=N[V];for(const B in $)h($[B].object),delete $[B];delete N[V]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const X in F){const N=F[X];for(const V in N){const $=N[V];for(const B in $)h($[B].object),delete $[B];delete N[V]}}delete i[I.id]}function v(I){for(const F in i){const X=i[F];for(const N in X){const V=X[N];if(V[I.id]===void 0)continue;const $=V[I.id];for(const B in $)h($[B].object),delete $[B];delete V[I.id]}}}function E(I){for(const F in i){const X=i[F],N=I.isInstancedMesh===!0?I.id:0,V=X[N];if(V!==void 0){for(const $ in V){const B=V[$];for(const nt in B)h(B[nt].object),delete B[nt];delete V[$]}delete X[N],Object.keys(X).length===0&&delete i[F]}}}function D(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function Mm(n,t,e){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function ym(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Yi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ci&&v!==qi&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:T}}function _m(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new Rn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const x=a?0:i,_=x*4;let y=p.clippingState||null;l.value=y,y=h(g,u,_,f);for(let S=0;S!==_;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=f+M*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==M;++_,y+=4)r.copy(d[_]).applyMatrix4(x,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}class Il extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ie(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:ms});a.uniforms.tEquirect.value=e;const r=new lt(s,a),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=bi),new rl(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}const Hc=256,bm=3,Sm=20,pd=256,md=16,wm=3,Em=new R,Tm=new Yt;class ur{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new lt(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=Em}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Tm));const m=new rl(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hc,mu(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===Zs?this._setSize(t.image.length===0?Hc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Gc(t,!1,!1),i=Math.log2(t)-bm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ms||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Am(),this._integrationMaterial=Rm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/md);for(let r=0;r<=i;r++){const o=ur.lodToRoughness(r,i);if(r>i-wm)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cm());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}}function Gc(n,t,e){return new Il(n,{minFilter:Pn,generateMipmaps:t,type:Qi,colorSpace:sr,depthBuffer:e})}function aa(n,t,e){return new gn({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Mi,blending:ms,depthTest:!1,depthWrite:!1})}function Am(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function Rm(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function Cm(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`)}function Vc(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wc(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ar||f===Rr)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const M=new Il(g.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===Ar||f===Rr,M=f===Ms||f===Zs;if(g||M){let m=e.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ur(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return g&&x&&x.height>0||M&&x&&l(x)?(i===null&&(i=new ur(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ar?u.mapping=Ms:f===Rr&&(u.mapping=Zs),u}function l(u){let f=0;const g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Lm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ja("WebGLRenderer: "+i+" extension not supported."),s}}}function Dm(n,t,e,i){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const M=a.get(g);M&&(t.remove(M),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),r.register(M,M.id,M),e.memory.geometries++),M}function h(g){const M=g.attributes;for(const m in M)t.update(M[m],n.ARRAY_BUFFER)}function d(g){const M=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const x=M!==null?M.array.length:m.array.length/3-1,_=m.count>=65535?Kh:$h,y=new _(Math.ceil(x/3)*6,1),S=y.array;if(M!==null){const v=M.array;p=M.version;for(let E=0,D=0;E<x;E+=3){const C=v[E+0],I=v[E+1],F=v[E+2];S[D++]=C,S[D++]=I,S[D++]=I,S[D++]=F,S[D++]=F,S[D++]=C}}else{p=m.version;for(let v=0,E=0;v<x;v+=3){const D=v+0,C=v+1,I=v+2;S[E++]=D,S[E++]=C,S[E++]=C,S[E++]=I,S[E++]=I,S[E++]=D}}y.version=p;const T=a.get(g);T&&t.remove(T),a.set(g,y)}function u(g){const M=a.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&d(g)}else d(g);return a.get(g)}function f(){for(const g in s){const M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Im(n,t,e){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,a,d*r),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:pe("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Um(n,t,e){const i=new WeakMap,s=new Le;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let C=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),m===!0&&(y=3);let S=o.attributes.position.count*y,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const v=new Float32Array(S*T*4*d),E=new Xh(v,S,T,d);E.type=qi,E.needsUpdate=!0;const D=y*4;for(let I=0;I<d;I++){const F=p[I],X=x[I],N=_[I],V=S*T*4*I;for(let $=0;$<F.count;$++){const B=$*D;g===!0&&(s.fromBufferAttribute(F,$),v[V+B+0]=s.x,v[V+B+1]=s.y,v[V+B+2]=s.z,v[V+B+3]=0),M===!0&&(s.fromBufferAttribute(X,$),v[V+B+4]=s.x,v[V+B+5]=s.y,v[V+B+6]=s.z,v[V+B+7]=0),m===!0&&(s.fromBufferAttribute(N,$),v[V+B+8]=s.x,v[V+B+9]=s.y,v[V+B+10]=s.z,v[V+B+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new rt(S,T)},i.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function km(n,t,e,i,s){let a=new WeakMap;function r(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Fm={[wh]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function Om(n,t,e,i,s,a){const r=new $i(t,e,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ae;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));const d=new Af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new lt(h,d),f=new dd(-1,1,1,-1,0,1);let g=null,M=null,m=!1,p,x=null,_=[],y=!1;this.setSize=function(S,T){r.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let v=0;v<_.length;v++){const E=_[v];E.setSize&&E.setSize(S,T)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;const T=r.width,v=r.height;_.length>0&&o===null&&(o=new $i(T,v,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new $i(T,v,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&_.some(D=>D.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new _s(T,v),a===!0&&(c.format=Ln,c.type=ys)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let D=0;D<_.length;D++){const C=_[D];C.setSize&&C.setSize(T,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===un&&_.length===0)return!1;if(x=T,T!==null){const v=T.width,E=T.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return y===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=un,!0},this.hasRenderPass=function(){return y},this.end=function(S,T){S.toneMapping=p,m=!0;let v=r,E=o;for(let D=0;D<_.length;D++){const C=_[D];C.enabled!==!1&&(C.render(S,E,v,T),C.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(g!==S.outputColorSpace||M!==S.toneMapping){g=S.outputColorSpace,M=S.toneMapping,d.defines={},ue.getTransfer(g)===ye&&(d.defines.SRGB_TRANSFER="");const D=Fm[M];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const gd=new fi,xd=new _s(1,1),vd=new Qh(1),Md=new Xh,yd=new _u,_d=new Jh,Xc=[],qc=[],Yc=new Float32Array(16),$c=new Float32Array(9),Kc=new Float32Array(4);function As(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Xc[s];if(a===void 0&&(a=new Float32Array(s),Xc[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function br(n,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Hm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Vm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Kc.set(i),n.uniformMatrix2fv(this.addr,!1,Kc),We(e,i)}}function Wm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;$c.set(i),n.uniformMatrix3fv(this.addr,!1,$c),We(e,i)}}function Xm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Yc.set(i),n.uniformMatrix4fv(this.addr,!1,Yc),We(e,i)}}function qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Zm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Sr(n){return n.version===0&&(n.compareFunction=zh,n.needsUpdate=!0),n}function tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Sr(xd):a=gd,e.setTexture2D(t||a,s)}function eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yd,s)}function ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Sr(vd):a=_d,e.setTextureCube(t||a,s)}function ng(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Md,s)}function sg(n){switch(n){case 5126:return Bm;case 35664:return zm;case 35665:return Hm;case 35666:return Gm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return Jm;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return ng}}function ag(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){const e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function og(n,t){const e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function lg(n,t){const e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function cg(n,t){const e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hg(n,t){const e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dg(n,t){const e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ug(n,t){n.uniform1iv(this.addr,t)}function fg(n,t){n.uniform2iv(this.addr,t)}function pg(n,t){n.uniform3iv(this.addr,t)}function mg(n,t){n.uniform4iv(this.addr,t)}function gg(n,t){n.uniform1uiv(this.addr,t)}function xg(n,t){n.uniform2uiv(this.addr,t)}function vg(n,t){n.uniform3uiv(this.addr,t)}function Mg(n,t){n.uniform4uiv(this.addr,t)}function yg(n,t,e){const i=this.cache,s=t.length,a=br(e,s);Ve(i,a)||(n.uniform1iv(this.addr,a),We(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Sr(xd):r=gd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function _g(n,t,e){const i=this.cache,s=t.length,a=br(e,s);Ve(i,a)||(n.uniform1iv(this.addr,a),We(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||yd,a[r])}function bg(n,t,e){const i=this.cache,s=t.length,a=br(e,s);Ve(i,a)||(n.uniform1iv(this.addr,a),We(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Sr(vd):r=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function Sg(n,t,e){const i=this.cache,s=t.length,a=br(e,s);Ve(i,a)||(n.uniform1iv(this.addr,a),We(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Md,a[r])}function wg(n){switch(n){case 5126:return ag;case 35664:return rg;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}class Eg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}}class Tg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const ao=/(\w+)(\])?(\[|\.)?/g;function Zc(n,t){n.seq.push(t),n.map[t.id]=t}function Rg(n,t,e){const i=n.name,s=i.length;for(ao.lastIndex=0;;){const a=ao.exec(i),r=ao.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Zc(e,c===void 0?new Eg(o,n,t):new Tg(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Ag(o),Zc(e,d)),e=d}}}class tr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Rg(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Jc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Cg=37297;let Pg=0;function Lg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Qc=new qt;function Dg(n){ue._getMatrix(Qc,ue.workingColorSpace,n);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function jc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Lg(n.getShaderSource(t),o)}else return a}function Ig(n,t){const e=Dg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ng={[wh]:"Linear",[Eh]:"Reinhard",[Th]:"Cineon",[pl]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function Ug(n,t){const e=Ng[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ga=new R;function kg(){ue.getLuminanceCoefficients(Ga);const n=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Og(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Gs(n){return n!==""}function th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(n){return n.replace(zg,Hg)}function Hg(n,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ol(e)}const Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(Gg,Vg)}function Vg(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function nh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Wg={[Vs]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Xg(n){return Wg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qg={[Zs]:"ENVMAP_MODE_REFRACTION"};function Yg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $g={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Kg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$g[n.combine]||"ENVMAP_BLENDING_NONE"}function Zg(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Xg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yg(e),d=Kg(e),u=Fg(e),f=Og(a),g=s.createProgram();let M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gs).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(M=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Qt.tonemapping_pars_fragment:"",e.toneMapping!==un?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),r=ol(r),r=th(r,e),r=eh(r,e),o=ol(o),o=th(o,e),o=eh(o,e),r=ih(r),o=ih(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+M+r,_=p+m+o,y=Jc(s,s.VERTEX_SHADER,x),S=Jc(s,s.FRAGMENT_SHADER,_);s.attachShader(g,y),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",X=s.getShaderInfoLog(S)||"",N=I.trim(),V=F.trim(),$=X.trim();let B=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,S);else{const q=jc(s,y,"vertex"),tt=jc(s,S,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+q+`
`+tt)}else N!==""?Vt("WebGLProgram: Program Info Log:",N):(V===""||$==="")&&(nt=!1);nt&&(C.diagnostics={runnable:B,programLog:N,vertexShader:{log:V,prefix:M},fragmentShader:{log:$,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new tr(s,g),E=Bg(s,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Cg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}let Jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new jg(t),e.set(t,i)),i}}class jg{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}}function tx(n){return n===$n||n===ir||n===nr}function ex(n,t,e,i,s,a){const r=new qh,o=new Qg,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,E,D,C,I,F){const X=C.fog,N=I.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||V,$),nt=u[v.type];let q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));const tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=tt!==void 0?tt.length:0;let At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Ht,K,yt,Rt;if(nt){const bt=Xi[nt];Ht=bt.vertexShader,K=bt.fragmentShader}else{Ht=v.vertexShader,K=v.fragmentShader;const bt=o.getVertexShaderStage(v),Me=o.getFragmentShaderStage(v);o.update(v,bt,Me),yt=bt.id,Rt=Me.id}const Ft=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Gt=!!v.map,ee=!!v.matcap,ae=!!B,et=ae&&B.isPMREMTexture===!0,ut=!!v.aoMap,ct=!!v.lightMap,Tt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Kt=!!v.displacementMap,Nt=!!v.emissiveMap,re=!!v.metalnessMap,le=!!v.roughnessMap,me=v.anisotropy>0,k=v.clearcoat>0,Oe=v.diffuseRoughness>0,ne=v.dispersion>0,be=v.retroreflectivity>0,gt=v.iridescence>0,Ie=v.sheen>0,Bt=v.transmission>0,Xt=me&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,z=k&&!!v.clearcoatRoughnessMap,st=Oe&&!!v.diffuseRoughnessMap,j=gt&&!!v.iridescenceMap,ht=gt&&!!v.iridescenceThicknessMap,xt=Ie&&!!v.sheenColorMap,Z=Ie&&!!v.sheenRoughnessMap,J=!!v.specularMap,ft=!!v.specularColorMap,L=!!v.specularIntensityMap,Q=Bt&&!!v.transmissionMap,Y=Bt&&!!v.thicknessMap,pt=!!v.gradientMap,ot=!!v.alphaMap,dt=v.alphaTest>0,Ut=!!v.alphaHash,Jt=!!v.extensions;let at=un;v.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(at=n.toneMapping);const kt=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Zt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Ht,fragmentShader:K,defines:v.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:ee,envMap:ae,envMapMode:ae&&B.mapping,envMapPMREM:et,envMapMaxLod:et?kt.length-1:null,envMapSize:et?kt[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Tt,normalMap:Mt,displacementMap:Kt,emissiveMap:Nt,normalMapObjectSpace:Mt&&v.normalMapType===nu,normalMapTangentSpace:Mt&&v.normalMapType===tl,packedNormalMap:Mt&&v.normalMapType===tl&&tx(v.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:me,anisotropyMap:Xt,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Oe,diffuseRoughnessMap:st,dispersion:ne,retroreflection:be,iridescence:gt,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:Ie,sheenColorMap:xt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ft,specularIntensityMap:L,transmission:Bt,transmissionMap:Q,thicknessMap:Y,gradientMap:pt,opaque:v.transparent===!1&&v.blending===gs&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:dt,alphaHash:Ut,combine:v.combine,mapUv:Gt&&f(v.map.channel),aoMapUv:ut&&f(v.aoMap.channel),lightMapUv:ct&&f(v.lightMap.channel),bumpMapUv:Tt&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:Kt&&f(v.displacementMap.channel),emissiveMapUv:Nt&&f(v.emissiveMap.channel),metalnessMapUv:re&&f(v.metalnessMap.channel),roughnessMapUv:le&&f(v.roughnessMap.channel),anisotropyMapUv:Xt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ft&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:Q&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:ot&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Mt||me),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Gt||ot),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:At,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===Mi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function M(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)E.push(D),E.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(E,v),p(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){const E=u[v.type];let D;if(E){const C=Xi[E];D=wf.clone(C.uniforms)}else D=v.uniforms;return D}function _(v,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new Zg(n,E,v,s),c.push(D),h.set(E,D)),D}function y(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:T}}function ix(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ah(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,M,m,p){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=r(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=m,x.group=p),t++,x}function l(u,f,g,M,m,p,x){x.reversedDepth===!0&&(m=-m);const _=o(u,f,g,M,m,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(u,f,g,M,m,p){const x=o(u,f,g,M,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||nx),i.length>1&&i.sort(f||sh),s.length>1&&s.sort(f||sh)}function d(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function sx(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new ah,n.set(i,[r])):s>=a.length?(r=new ah,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function ax(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Yt};break;case"SpotLight":e={position:new R,direction:new R,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function rx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ox=0;function lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cx(n){const t=new ax,e=rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,a=new Ee,r=new Ee;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,x=0,_=0,y=0,S=0,T=0,v=0,E=0,D=0,C=0;c.sort(lx);for(let F=0,X=c.length;F<X;F++){const N=c[F],V=N.color,$=N.intensity,B=N.distance;let nt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$n?nt=N.shadow.map.texture:nt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*$,d+=V.g*$,u+=V.b*$;else if(N.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(N.sh.coefficients[q],$);C++}else if(N.isSunLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const tt=N.shadow,it=e.get(N);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=it,i.sunShadowMap[g]=nt;const At=tt.getViewportCount();for(let Ht=0;Ht<At;Ht++)i.sunShadowMatrix[M+Ht]=tt.getMatrix(Ht),i.sunShadowCascade[M+Ht]=tt._cascadeData[Ht];M+=At,g++}i.sun[f]=q,f++}else if(N.isDirectionalLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const tt=N.shadow,it=e.get(N);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=N.shadow.matrix,S++}i.directional[m]=q,m++}else if(N.isSpotLight){const q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(V).multiplyScalar($),q.distance=B,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,i.spot[x]=q;const tt=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,tt.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[x]=tt.matrix,N.castShadow){const it=e.get(N);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.spotShadow[x]=it,i.spotShadowMap[x]=nt,v++}x++}else if(N.isRectAreaLight){const q=t.get(N);q.color.copy(V).multiplyScalar($),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=q,_++}else if(N.isPointLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){const tt=N.shadow,it=e.get(N);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=nt,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=q,p++}else if(N.isHemisphereLight){const q=t.get(N);q.skyColor.copy(N.color).multiplyScalar($),q.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[y]=q,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==S||I.numPointShadows!==T||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=S,I.numPointShadows=T,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=C,i.version=ox++)}function l(c,h){let d=0,u=0,f=0,g=0,M=0,m=0;const p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){const y=c[x];if(y.isSunLight){const S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(y.isSpotLight){const S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const S=i.rectArea[M];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),r.identity(),a.copy(y.matrixWorld),a.premultiply(p),r.extractRotation(a),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function rh(n){const t=new cx(n),e=[],i=[],s=[];function a(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function hx(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new rh(n),t.set(s,[o])):a>=r.length?(o=new rh(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`,fx=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],px=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],oh=new Ee,Fs=new R,ro=new R;function mx(n,t,e){let i=new js;const s=new rt,a=new rt,r=new Le,o=new Rf,l=new Cf,c={},h=e.maxTextureSize,d={[mn]:Mi,[Mi]:mn,[Ke]:Ke},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:dx,fragmentShader:ux}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let p=this.type;this.render=function(T,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Nd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);const D=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const X=p!==this.type;X&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=T.length;N<V;N++){const $=T[N],B=$.shadow;if(B===void 0){Vt("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const nt=B.getFrameExtents();s.multiply(nt),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/nt.x),s.x=a.x*nt.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/nt.y),s.y=a.y*nt.y,B.mapSize.y=a.y));const q=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||X===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===zs){if($.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $i(s.x,s.y,{format:$n,type:Qi,minFilter:bi,magFilter:bi,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new _s(s.x,s.y,qi),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=Dn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ii,B.map.depthTexture.magFilter=ii}else $.isPointLight?(B.map=new Il(s.x),B.map.depthTexture=new Qh(s.x,Ji)):(B.map=new $i(s.x,s.y),B.map.depthTexture=new _s(s.x,s.y,Ji)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=Dn,this.type===Vs?(B.map.depthTexture.compareFunction=q?Bh:Oh,B.map.depthTexture.minFilter=bi,B.map.depthTexture.magFilter=bi):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ii,B.map.depthTexture.magFilter=ii);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,E);const it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let At=0;At<tt;At++){const Ht=B.getCamera(At);if($.isPointLight){const K=B.camera,yt=B.matrix,Rt=$.distance||K.far;Rt!==K.far&&(K.far=Rt,K.updateProjectionMatrix()),Fs.setFromMatrixPosition($.matrixWorld),K.position.copy(Fs),ro.copy(K.position),ro.add(fx[At]),K.up.copy(px[At]),K.lookAt(ro),K.updateMatrixWorld(),yt.makeTranslation(-Fs.x,-Fs.y,-Fs.z),oh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(oh,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,At),n.clear();else{At===0&&(n.setRenderTarget(B.map),n.clear());const K=B.getViewport(At);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),F.viewport(r)}i=B.getFrustum(At),y(v,E,Ht,$,it,this.type)}B.isPointLightShadow!==!0&&this.type===zs&&x(B,E),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,C,I)};function x(T,v){const E=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new $i(s.x,s.y,{format:$n,type:Qi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,E,u,M,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,E,f,M,null)}function _(T,v,E,D){let C=null;const I=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=C.uuid,X=v.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let V=N[X];V===void 0&&(V=C.clone(),N[X]=V,v.addEventListener("dispose",S)),C=V}if(C.visible=v.visible,C.wireframe=v.wireframe,D===zs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=n.properties.get(C);F.light=E}return C}function y(T,v,E,D,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===zs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const N=t.update(T),V=T.material;if(Array.isArray(V)){const $=N.groups;for(let B=0,nt=$.length;B<nt;B++){const q=$[B],tt=V[q.materialIndex];if(tt&&tt.visible){const it=_(T,tt,D,I);T.onBeforeShadow(n,T,v,E,N,it,q),n.renderBufferDirect(E,null,N,it,T,q),T.onAfterShadow(n,T,v,E,N,it,q)}}}else if(V.visible){const $=_(T,V,D,I);T.onBeforeShadow(n,T,v,E,N,$,null),n.renderBufferDirect(E,null,N,$,T,null),T.onAfterShadow(n,T,v,E,N,$,null)}}const X=T.children;for(let N=0,V=X.length;N<V;N++)y(X[N],v,E,D,C,I)}function S(T){T.target.removeEventListener("dispose",S);for(const E in c){const D=c[E],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function gx(n,t){function e(){let L=!1;const Q=new Le;let Y=null;const pt=new Le(0,0,0,0);return{setMask:function(ot){Y!==ot&&!L&&(n.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){L=ot},setClear:function(ot,dt,Ut,Jt,at){at===!0&&(ot*=Jt,dt*=Jt,Ut*=Jt),Q.set(ot,dt,Ut,Jt),pt.equals(Q)===!1&&(n.clearColor(ot,dt,Ut,Jt),pt.copy(Q))},reset:function(){L=!1,Y=null,pt.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,Y=null,pt=null,ot=null;return{setReversed:function(dt){if(Q!==dt){const Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Q=dt;const Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(dt){dt?_t(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!L&&(n.depthMask(dt),Y=dt)},setFunc:function(dt){if(Q&&(dt=fu[dt]),pt!==dt){switch(dt){case go:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case yo:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=dt}},setLocked:function(dt){L=dt},setClear:function(dt){ot!==dt&&(ot=dt,Q&&(dt=1-dt),n.clearDepth(dt))},reset:function(){L=!1,Y=null,pt=null,ot=null,Q=!1}}}function s(){let L=!1,Q=null,Y=null,pt=null,ot=null,dt=null,Ut=null,Jt=null,at=null;return{setTest:function(kt){L||(kt?_t(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(kt){Q!==kt&&!L&&(n.stencilMask(kt),Q=kt)},setFunc:function(kt,Zt,bt){(Y!==kt||pt!==Zt||ot!==bt)&&(n.stencilFunc(kt,Zt,bt),Y=kt,pt=Zt,ot=bt)},setOp:function(kt,Zt,bt){(dt!==kt||Ut!==Zt||Jt!==bt)&&(n.stencilOp(kt,Zt,bt),dt=kt,Ut=Zt,Jt=bt)},setLocked:function(kt){L=kt},setClear:function(kt){at!==kt&&(n.clearStencil(kt),at=kt)},reset:function(){L=!1,Q=null,Y=null,pt=null,ot=null,dt=null,Ut=null,Jt=null,at=null}}}const a=new e,r=new i,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,_=null,y=null,S=null,T=null,v=null,E=new Yt(0,0,0),D=0,C=!1,I=null,F=null,X=null,N=null,V=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,nt=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=nt>=2);let tt=null,it={};const At=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),K=new Le().fromArray(At),yt=new Le().fromArray(Ht);function Rt(L,Q,Y,pt){const ot=new Uint8Array(4),dt=n.createTexture();n.bindTexture(L,dt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<Y;Ut++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(Q+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return dt}const Ft={};Ft[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),r.setFunc(Ks),Tt(!1),Mt(jl),_t(n.CULL_FACE),ut(ms);function _t(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Re(L,Q){return u[L]!==Q?(n.bindFramebuffer(L,Q),u[L]=Q,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Q),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Gt(L,Q){let Y=g,pt=!1;if(L){Y=f.get(Q),Y===void 0&&(Y=[],f.set(Q,Y));const ot=L.textures;if(Y.length!==ot.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Ut=ot.length;dt<Ut;dt++)Y[dt]=n.COLOR_ATTACHMENT0+dt;Y.length=ot.length,pt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,pt=!0);pt&&n.drawBuffers(Y)}function ee(L){return M!==L?(n.useProgram(L),M=L,!0):!1}const ae={[ps]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};ae[Od]=n.MIN,ae[Bd]=n.MAX;const et={[zd]:n.ZERO,[Hd]:n.ONE,[Gd]:n.SRC_COLOR,[_h]:n.SRC_ALPHA,[$d]:n.SRC_ALPHA_SATURATE,[qd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[Yd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[Qd]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(L,Q,Y,pt,ot,dt,Ut,Jt,at,kt){if(L===ms){m===!0&&(Ot(n.BLEND),m=!1);return}if(m===!1&&(_t(n.BLEND),m=!0),L!==Ud){if(L!==p||kt!==C){if((x!==ps||S!==ps)&&(n.blendEquation(n.FUNC_ADD),x=ps,S=ps),kt)switch(L){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",L);break}else switch(L){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tc:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",L);break}_=null,y=null,T=null,v=null,E.set(0,0,0),D=0,p=L,C=kt}return}ot=ot||Q,dt=dt||Y,Ut=Ut||pt,(Q!==x||ot!==S)&&(n.blendEquationSeparate(ae[Q],ae[ot]),x=Q,S=ot),(Y!==_||pt!==y||dt!==T||Ut!==v)&&(n.blendFuncSeparate(et[Y],et[pt],et[dt],et[Ut]),_=Y,y=pt,T=dt,v=Ut),(Jt.equals(E)===!1||at!==D)&&(n.blendColor(Jt.r,Jt.g,Jt.b,at),E.copy(Jt),D=at),p=L,C=!1}function ct(L,Q){L.side===Ke?Ot(n.CULL_FACE):_t(n.CULL_FACE);let Y=L.side===Mi;Q&&(Y=!Y),Tt(Y),L.blending===gs&&L.transparent===!1?ut(ms):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const pt=L.stencilWrite;o.setTest(pt),pt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function Mt(L){L!==Dd?(_t(n.CULL_FACE),L!==F&&(L===jl?n.cullFace(n.BACK):L===Id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),F=L}function Kt(L){L!==X&&(B&&n.lineWidth(L),X=L)}function Nt(L,Q,Y){L?(_t(n.POLYGON_OFFSET_FILL),(N!==Q||V!==Y)&&(N=Q,V=Y,r.getReversed()&&(Q=-Q,Y=-Y),n.polygonOffset(Q,Y))):Ot(n.POLYGON_OFFSET_FILL)}function re(L){L?_t(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function le(L){L===void 0&&(L=n.TEXTURE0+$-1),tt!==L&&(n.activeTexture(L),tt=L)}function me(L,Q,Y){Y===void 0&&(tt===null?Y=n.TEXTURE0+$-1:Y=tt);let pt=it[Y];pt===void 0&&(pt={type:void 0,texture:void 0},it[Y]=pt),(pt.type!==L||pt.texture!==Q)&&(tt!==Y&&(n.activeTexture(Y),tt=Y),n.bindTexture(L,Q||Ft[L]),pt.type=L,pt.texture=Q)}function k(){const L=it[tt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(L){pe("WebGLState:",L)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(L){pe("WebGLState:",L)}}function be(){try{n.texSubImage2D(...arguments)}catch(L){pe("WebGLState:",L)}}function gt(){try{n.texSubImage3D(...arguments)}catch(L){pe("WebGLState:",L)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(L){pe("WebGLState:",L)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){pe("WebGLState:",L)}}function Xt(){try{n.texStorage2D(...arguments)}catch(L){pe("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){pe("WebGLState:",L)}}function b(){try{n.texImage2D(...arguments)}catch(L){pe("WebGLState:",L)}}function z(){try{n.texImage3D(...arguments)}catch(L){pe("WebGLState:",L)}}function st(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function j(L,Q){d[L]!==Q&&(n.pixelStorei(L,Q),d[L]=Q)}function ht(L){K.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function xt(L){yt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function Z(L,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let pt=Y.get(L);pt===void 0&&(pt=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,pt,pt),Y.set(L,pt))}function J(L,Q,Y){const ot=c.get(Q).get(L);l[ot]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,it={},u={},l={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,_=null,y=null,S=null,T=null,v=null,E=new Yt(0,0,0),D=0,C=!1,I=null,F=null,X=null,N=null,V=null,K.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_t,disable:Ot,bindFramebuffer:Re,drawBuffers:Gt,useProgram:ee,setBlending:ut,setMaterial:ct,setFlipSided:Tt,setCullFace:Mt,setLineWidth:Kt,setPolygonOffset:Nt,setScissorTest:re,activeTexture:le,bindTexture:me,unbindTexture:k,compressedTexImage2D:Oe,compressedTexImage3D:ne,texImage2D:b,texImage3D:z,pixelStorei:j,getParameter:st,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Xt,texStorage3D:A,texSubImage2D:be,texSubImage3D:gt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Bt,scissor:ht,viewport:xt,reset:ft}}function xx(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(A=>g.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return m?new OffscreenCanvas(A,b):rr("canvas")}function x(A,b,z){let st=1;const j=Xt(A);if((j.width>z||j.height>z)&&(st=z/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ht=Math.floor(st*j.width),xt=Math.floor(st*j.height);u===void 0&&(u=p(ht,xt));const Z=b?p(ht,xt):u;return Z.width=ht,Z.height=xt,Z.getContext("2d").drawImage(A,0,0,ht,xt),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+xt+")."),Z}else return"data"in A&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function _(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,b,z,st,j,ht=!1){if(A!==null){if(n[A]!==void 0)return n[A];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&xt&&(Z=xt.R16_EXT),z===n.SHORT&&xt&&(Z=xt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),b===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&xt&&(Z=xt.RG16_EXT),z===n.SHORT&&xt&&(Z=xt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&xt&&(Z=xt.RGB16_EXT),z===n.SHORT&&xt&&(Z=xt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const J=ht?ar:ue.getTransfer(j);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=J===ye?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&xt&&(Z=xt.RGBA16_EXT),z===n.SHORT&&xt&&(Z=xt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,b){let z;return A?b===null||b===Ji||b===ys?z=n.DEPTH24_STENCIL8:b===qi?z=n.DEPTH32F_STENCIL8:b===Js&&(z=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===ys?z=n.DEPTH_COMPONENT24:b===qi?z=n.DEPTH_COMPONENT32F:b===Js&&(z=n.DEPTH_COMPONENT16),z}function E(A,b){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==ii&&A.minFilter!==bi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function D(A){const b=new WeakRef(A);i.get(A).__ref=b,g.add(b),M.register(A,b,b)}function C(A){const b=i.get(A).__ref;b!==void 0&&(g.delete(b),M.unregister(b))}function I(A){X(A.target)}function F(A){N(A.target)}function X(A){A.removeEventListener("dispose",I),C(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function N(A){A.removeEventListener("dispose",F),C(A),nt(A)}function V(){for(const A of g){const b=A.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):X(b))}g.clear(),d.clear()}function $(A){const b=i.get(A);if(b.__webglInit===void 0)return;const z=A.source,st=f.get(z);if(st){const j=st[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(st).length===0&&f.delete(z)}i.remove(A)}function B(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const z=A.source,st=f.get(z);delete st[b.__cacheKey],r.memory.textures--}function nt(A){const b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&X(z),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ht=0;ht<b.__webglFramebuffer[j].length;ht++)n.deleteFramebuffer(b.__webglFramebuffer[j][ht]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=A.textures;for(let j=0,ht=st.length;j<ht;j++){const xt=i.get(st[j]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),r.memory.textures--),i.remove(st[j])}i.remove(A)}let q=0;function tt(){q=0}function it(){return q}function At(A){q=A}function Ht(){const A=q;return A>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function K(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function yt(A,b){const z=i.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const st=A.image;if(st===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function Rt(A,b){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ct(z,A,b);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Ft(A,b){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ct(z,A,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function _t(A,b){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Tt(z,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}const Ot={[Hi]:n.REPEAT,[hn]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},Re={[ii]:n.NEAREST,[eu]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Cr]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},Gt={[au]:n.NEVER,[zh]:n.ALWAYS,[ru]:n.LESS,[Oh]:n.LEQUAL,[ou]:n.EQUAL,[Bh]:n.GEQUAL,[lu]:n.GREATER,[cu]:n.NOTEQUAL};function ee(A,b){if(b.type===qi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===bi||b.magFilter===Cr||b.magFilter===ca||b.magFilter===Pn||b.minFilter===bi||b.minFilter===Cr||b.minFilter===ca||b.minFilter===Pn)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ot[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ot[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ot[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Re[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Re[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ii||b.minFilter!==ca&&b.minFilter!==Pn||b.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",I),D(b));const st=b.source;let j=f.get(st);j===void 0&&(j={},f.set(st,j));const ht=K(b);if(ht!==A.__cacheKey){j[ht]===void 0&&(j[ht]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),j[ht].usedTimes++;const xt=j[A.__cacheKey];xt!==void 0&&(j[A.__cacheKey].usedTimes--,xt.usedTimes===0&&B(b)),A.__cacheKey=ht,A.__webglTexture=j[ht].texture}return z}function et(A,b,z){return Math.floor(Math.floor(A/z)/b)}function ut(A,b,z,st){const ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,st,b.data);else{ht.sort((L,Q)=>L.start-Q.start);let xt=0;for(let L=1;L<ht.length;L++){const Q=ht[xt],Y=ht[L],pt=Q.start+Q.count,ot=et(Y.start,b.width,4),dt=et(Q.start,b.width,4);Y.start<=pt+1&&ot===dt&&et(Y.start+Y.count-1,b.width,4)===ot?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++xt,ht[xt]=Y)}ht.length=xt+1;const Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let L=0,Q=ht.length;L<Q;L++){const Y=ht[L],pt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),dt=pt%b.width,Ut=Math.floor(pt/b.width),Jt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,dt,Ut,Jt,at,z,st,b.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function ct(A,b,z){let st=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=n.TEXTURE_3D);const j=ae(A,b),ht=b.source;e.bindTexture(st,A.__webglTexture,n.TEXTURE0+z);const xt=i.get(ht);if(ht.version!==xt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const at=ue.getPrimaries(ue.workingColorSpace),kt=b.colorSpace===Cn?null:ue.getPrimaries(b.colorSpace),Zt=b.colorSpace===Cn||at===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let J=x(b.image,!1,s.maxTextureSize);J=Bt(b,J);const ft=a.convert(b.format,b.colorSpace),L=a.convert(b.type);let Q=T(b.internalFormat,ft,L,b.normalized,b.colorSpace,b.isVideoTexture);ee(st,b);let Y;const pt=b.mipmaps,ot=b.isVideoTexture!==!0,dt=xt.__version===void 0||j===!0,Ut=ht.dataReady,Jt=E(b,J);if(b.isDepthTexture)Q=v(b.format===Ln,b.type),dt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ft,L,null));else if(b.isDataTexture)if(pt.length>0){ot&&dt&&e.texStorage2D(n.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let at=0,kt=pt.length;at<kt;at++)Y=pt[at],ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(n.TEXTURE_2D,at,Q,Y.width,Y.height,0,ft,L,Y.data);b.generateMipmaps=!1}else ot?(dt&&e.texStorage2D(n.TEXTURE_2D,Jt,Q,J.width,J.height),Ut&&ut(b,J,ft,L)):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ft,L,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Q,pt[0].width,pt[0].height,J.depth);for(let at=0,kt=pt.length;at<kt;at++)if(Y=pt[at],b.format!==Yi)if(ft!==null)if(ot){if(Ut)if(b.layerUpdates.size>0){const Zt=zc(Y.width,Y.height,b.format,b.type);for(const bt of b.layerUpdates){const Me=Y.data.subarray(bt*Zt/Y.data.BYTES_PER_ELEMENT,(bt+1)*Zt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,bt,Y.width,Y.height,1,ft,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ft,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Q,Y.width,Y.height,J.depth,0,Y.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ft,L,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Q,Y.width,Y.height,J.depth,0,ft,L,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&dt&&e.texStorage2D(n.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let at=0,kt=pt.length;at<kt;at++)Y=pt[at],b.format!==Yi?ft!==null?ot?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ft,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Q,Y.width,Y.height,0,Y.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(n.TEXTURE_2D,at,Q,Y.width,Y.height,0,ft,L,Y.data)}else if(b.isDataArrayTexture)if(ot){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Q,J.width,J.height,J.depth),Ut)if(b.layerUpdates.size>0){const at=zc(J.width,J.height,b.format,b.type);for(const kt of b.layerUpdates){const Zt=J.data.subarray(kt*at/J.data.BYTES_PER_ELEMENT,(kt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,J.width,J.height,1,ft,L,Zt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ft,L,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ft,L,J.data);else if(b.isData3DTexture)ot?(dt&&e.texStorage3D(n.TEXTURE_3D,Jt,Q,J.width,J.height,J.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ft,L,J.data)):e.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ft,L,J.data);else if(b.isFramebufferTexture){if(dt)if(ot)e.texStorage2D(n.TEXTURE_2D,Jt,Q,J.width,J.height);else{let at=J.width,kt=J.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Q,at,kt,0,ft,L,null),at>>=1,kt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),J.parentNode!==at){at.appendChild(J),d.add(b),at.onpaint=kt=>{const Zt=kt.changedElements;for(const bt of d)Zt.includes(bt.image)&&(bt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const Zt=n.RGBA,bt=n.RGBA,Me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Zt,bt,Me,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ot&&dt){const at=Xt(pt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,Q,at.width,at.height)}for(let at=0,kt=pt.length;at<kt;at++)Y=pt[at],ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ft,L,Y):e.texImage2D(n.TEXTURE_2D,at,Q,ft,L,Y);b.generateMipmaps=!1}else if(ot){if(dt){const at=Xt(J);e.texStorage2D(n.TEXTURE_2D,Jt,Q,at.width,at.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,L,J)}else e.texImage2D(n.TEXTURE_2D,0,Q,ft,L,J);_(b)&&b.mipmapsAutoUpdate===!0&&y(st),xt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Tt(A,b,z){if(b.image.length!==6)return;const st=ae(A,b),j=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const ht=i.get(j);if(j.version!==ht.__version||st===!0){e.activeTexture(n.TEXTURE0+z);const xt=ue.getPrimaries(ue.workingColorSpace),Z=b.colorSpace===Cn?null:ue.getPrimaries(b.colorSpace),J=b.colorSpace===Cn||xt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ft=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let bt=0;bt<6;bt++)!ft&&!L?Q[bt]=x(b.image[bt],!0,s.maxCubemapSize):Q[bt]=L?b.image[bt].image:b.image[bt],Q[bt]=Bt(b,Q[bt]);const Y=Q[0],pt=a.convert(b.format,b.colorSpace),ot=a.convert(b.type);let dt=T(b.internalFormat,pt,ot,b.normalized,b.colorSpace);const Ut=b.isVideoTexture!==!0,Jt=ht.__version===void 0||st===!0,at=j.dataReady;let kt=E(b,Y);ee(n.TEXTURE_CUBE_MAP,b);let Zt;if(b.isDepthTexture){if(dt=v(b.format===Ln,b.type),Jt)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,Y.width,Y.height,0,pt,ot,null)}else if(ft){Ut&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,dt,Y.width,Y.height);for(let bt=0;bt<6;bt++){Zt=Q[bt].mipmaps;for(let Me=0;Me<Zt.length;Me++){const Xe=Zt[Me];b.format!==Yi?pt!==null?Ut?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,0,0,Xe.width,Xe.height,pt,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,dt,Xe.width,Xe.height,0,Xe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,0,0,Xe.width,Xe.height,pt,ot,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,dt,Xe.width,Xe.height,0,pt,ot,Xe.data)}}}else{if(Zt=b.mipmaps,Ut&&Jt){Zt.length>0&&kt++;const bt=Xt(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,dt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(L){Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Q[bt].width,Q[bt].height,pt,ot,Q[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,Q[bt].width,Q[bt].height,0,pt,ot,Q[bt].data);for(let Me=0;Me<Zt.length;Me++){const xn=Zt[Me].image[bt].image;Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,0,0,xn.width,xn.height,pt,ot,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,dt,xn.width,xn.height,0,pt,ot,xn.data)}}else{Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,pt,ot,Q[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,pt,ot,Q[bt]);for(let Me=0;Me<Zt.length;Me++){const Xe=Zt[Me];Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,0,0,pt,ot,Xe.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,dt,pt,ot,Xe.image[bt])}}}_(b)&&b.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ht.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Mt(A,b,z,st,j,ht){const xt=a.convert(z.format,z.colorSpace),Z=a.convert(z.type),J=T(z.internalFormat,xt,Z,z.normalized,z.colorSpace),ft=i.get(b),L=i.get(z);if(L.__renderTarget=b,!ft.__hasExternalTextures){const Q=Math.max(1,b.width>>ht),Y=Math.max(1,b.height>>ht);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,J,Q,Y,b.depth,0,xt,Z,null):e.texImage2D(j,ht,J,Q,Y,0,xt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,j,L.__webglTexture,0,be(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,j,L.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(A,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const st=b.depthTexture,j=st&&st.isDepthTexture?st.type:null,ht=v(b.stencilBuffer,j),xt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(b),ht,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(b),ht,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ht,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,A)}else{const st=b.textures;for(let j=0;j<st.length;j++){const ht=st[j],xt=a.convert(ht.format,ht.colorSpace),Z=a.convert(ht.type),J=T(ht.internalFormat,xt,Z,ht.normalized,ht.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be(b),J,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,be(b),J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(A,b,z){const st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(b.depthTexture);j.__renderTarget=b;const ht=st?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),st?_t(b.depthTexture,0):yt(b.depthTexture,0);const xt=j.__webglTexture,Z=be(b),J=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ft=b.depthTexture.format===Ln?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Dn)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,J,xt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ft,J,xt,0);else if(b.depthTexture.format===Ln)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,J,xt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ft,J,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(A){const b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=st}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)Nt(b.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Nt(b.__webglFramebuffer[0],A,0):Nt(b.__webglFramebuffer,A,0);else if(z){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=n.createRenderbuffer(),Kt(b.__webglDepthbuffer[st],A,!1);else{const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Kt(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(A,b,z){const st=i.get(A);b!==void 0&&Mt(st.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&re(A)}function me(A){const b=A.texture,z=i.get(A),st=i.get(b);A.addEventListener("dispose",F),D(A);const j=A.textures,ht=A.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=b.version,r.memory.textures++),ht){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Z=0,J=j.length;Z<J;Z++){const ft=i.get(j[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),r.memory.textures++)}if(A.samples>0&&gt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const J=j[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const ft=a.convert(J.format,J.colorSpace),L=a.convert(J.type),Q=T(J.internalFormat,ft,L,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=be(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ee(n.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Mt(z.__webglFramebuffer[Z][J],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Mt(z.__webglFramebuffer[Z],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Z=0,J=j.length;Z<J;Z++){const ft=j[Z],L=i.get(ft);let Q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,L.__webglTexture),ee(Q,ft),Mt(z.__webglFramebuffer,A,ft,n.COLOR_ATTACHMENT0+Z,Q,0),_(ft)&&y(Q)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),ee(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Mt(z.__webglFramebuffer[J],A,b,n.COLOR_ATTACHMENT0,Z,J);else Mt(z.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,Z,0);_(b)?y(Z):b.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&re(A)}function k(A){const b=A.textures;for(let z=0,st=b.length;z<st;z++){const j=b[z];if(_(j)&&j.mipmapsAutoUpdate===!0){const ht=S(A),xt=i.get(j).__webglTexture;e.bindTexture(ht,xt),y(ht),e.unbindTexture()}}}const Oe=[];function ne(A){if(A.samples>0){if(gt(A)===!1){const b=A.textures,z=A.width,st=A.height;let j=n.COLOR_BUFFER_BIT;const ht=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(A),Z=b.length>1;if(Z)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const L=i.get(b[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,z,st,0,0,z,st,j,n.NEAREST),l===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Oe.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const L=i.get(b[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function gt(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(A){const b=r.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Bt(A,b){const z=A.colorSpace,st=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==sr&&z!==Cn&&(ue.getTransfer(z)===ye?(st!==Yi||j!==Ci)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",z)),b}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=At,this.setTexture2D=yt,this.setTexture2DArray=Rt,this.setTexture3D=Ft,this.setTextureCube=_t,this.rebindTextures=le,this.setupRenderTarget=me,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=gt,this.dispose=V}function vx(n,t){function e(i,s=Cn){let a;const r=ue.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===kh)return n.RGB;if(i===Yi)return n.RGBA;if(i===Dn)return n.DEPTH_COMPONENT;if(i===Ln)return n.DEPTH_STENCIL;if(i===Fh)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===$n)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===yl)return n.RGBA_INTEGER;if(i===Ya||i===$a||i===Ka||i===Za)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===Eo||i===To||i===Ao)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===wo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po||i===Lo||i===Do||i===ir||i===Io)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ro||i===Co)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Po)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lo)return a.COMPRESSED_R11_EAC;if(i===Do)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ir)return a.COMPRESSED_RG11_EAC;if(i===Io)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Uo||i===ko||i===Fo||i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===No)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Ko||i===Zo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===$o)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===Qo||i===nr||i===jo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Jo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`;class _x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new jh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gn({vertexShader:Mx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bx extends Jn{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new _x,p={},x=e.getContextAttributes();let _=null,y=null;const S=[],T=[],v=new rt;let E=null,D=null;const C=new Ni;C.viewport=new Le;const I=new Ni;I.viewport=new Le;const F=[C,I],X=new Nf;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let yt=S[K];return yt===void 0&&(yt=new Fr,S[K]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(K){let yt=S[K];return yt===void 0&&(yt=new Fr,S[K]=yt),yt.getGripSpace()},this.getHand=function(K){let yt=S[K];return yt===void 0&&(yt=new Fr,S[K]=yt),yt.getHandSpace()};function $(K){const yt=T.indexOf(K.inputSource);if(yt===-1)return;const Rt=S[yt];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,c||r),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<S.length;K++){const yt=T[K];yt!==null&&(T[K]=null,S[K].disconnect(yt))}N=null,V=null,m.reset();for(const K in p)delete p[K];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,y=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),D!==null){const K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",B),s.addEventListener("inputsourceschange",nt),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?Ln:Dn,Ft=x.stencil?ys:Ji);const Ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new $i(u.textureWidth,u.textureHeight,{format:Yi,type:Ci,depthTexture:new _s(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $i(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(K){for(let yt=0;yt<K.removed.length;yt++){const Rt=K.removed[yt],Ft=T.indexOf(Rt);Ft>=0&&(T[Ft]=null,S[Ft].disconnect(Rt))}for(let yt=0;yt<K.added.length;yt++){const Rt=K.added[yt];let Ft=T.indexOf(Rt);if(Ft===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=T.length){T.push(Rt),Ft=Ot;break}else if(T[Ot]===null){T[Ot]=Rt,Ft=Ot;break}if(Ft===-1)break}const _t=S[Ft];_t&&_t.connect(Rt)}}function q(K,yt){yt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(yt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let yt=K.near,Rt=K.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),X.near=I.near=C.near=yt,X.far=I.far=C.far=Rt,(N!==X.near||V!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,V=X.far),X.layers.mask=K.layers.mask|6,C.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;const Ft=K.parent,_t=X.cameras;q(X,Ft);for(let Ot=0;Ot<_t.length;Ot++)q(_t[Ot],Ft);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,X,Ft)};function tt(K,yt,Rt){Rt===null?K.matrix.copy(yt.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(yt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(yt.projectionMatrix),K.projectionMatrixInverse.copy(yt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=el*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(K){return p[K]};let it=null;function At(K,yt){if(h=yt.getViewerPose(c||r),g=yt,h!==null){const Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ft=!1;Rt.length!==X.cameras.length&&(X.cameras.length=0,Ft=!0);for(let Gt=0;Gt<Rt.length;Gt++){const ee=Rt[Gt];let ae=null;if(f!==null)ae=f.getViewport(ee);else{const ut=d.getViewSubImage(u,ee);ae=ut.viewport,Gt===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let et=F[Gt];et===void 0&&(et=new Ni,et.layers.enable(Gt),et.viewport=new Le,F[Gt]=et),et.matrix.fromArray(ee.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ee.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ae.x,ae.y,ae.width,ae.height),Gt===0&&(X.matrix.copy(et.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ft===!0&&X.cameras.push(et)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Gt=d.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(_t&&_t.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<Rt.length;Gt++){const ee=Rt[Gt].camera;if(ee){let ae=p[ee];ae||(ae=new jh,p[ee]=ae);const et=d.getCameraImage(ee);ae.sourceTexture=et}}}}for(let Rt=0;Rt<S.length;Rt++){const Ft=T[Rt],_t=S[Rt];Ft!==null&&_t!==void 0&&_t.update(Ft,yt,c||r)}it&&it(K,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),g=null}const Ht=new ud;Ht.setAnimationLoop(At),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}}const Sx=new Ee,bd=new qt;bd.set(-1,0,0,0,1,0,0,0,1);function wx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ld(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),M(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ex(n,t,e,i){let s={},a={};function r(x,_){const y=_.program;i.uniformBlockBinding(x,y,s[x.id])}function o(x,_){let y=s[x.id];y===void 0&&(g(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));const S=_.program;i.updateUBOMapping(x,S);const T=t.render.frame;a[x.id]!==T&&(c(x),a[x.id]=T)}function l(x){const _=n.createBuffer(),y=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){const _=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,v=y.length;T<v;T++){const E=y[T];if(Array.isArray(E))for(let D=0,C=E.length;D<C;D++)h(E[D],T,D,S);else h(E,T,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,y,S){if(u(x,_,y,S)===!0){const T=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let D=0;D<v.length;D++){const C=v[D],I=M(C,!0);d(C,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function d(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function u(x,_,y,S){const T=x.value,v=_+"_"+y;if(Array.isArray(T)){S[v]===void 0&&(S[v]=[]);const E=S[v];let D=!1;for(let C=0;C<T.length;C++)f(T[C],E,C)===!0&&(D=!0);return D}return f(T,S,v)}function f(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{const S=_[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){const _=x.uniforms;let y=0;const S=16;for(let v=0,E=_.length;v<E;v++){const D=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,I=D.length;C<I;C++){const F=D[C],X=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(_[v])||Array.isArray(F.value);let V=y;for(let B=0,nt=X.length;B<nt;B++){const q=X[B],tt=M(q,N),it=y%S,At=it%tt.boundary,Ht=it+At;y+=At,Ht!==0&&S-Ht<tt.storage&&(y+=S-Ht),B===0&&(V=y),y+=tt.storage}const $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((y-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const T=y%S;return T>0&&(y+=S-T),x.__size=y,x.__cache={},this}function M(x,_){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){const _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:p}}const Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function Ax(){return Vi===null&&(Vi=new Ou(Tx,16,16,$n,Qi),Vi.name="DFG_LUT",Vi.minFilter=bi,Vi.magFilter=bi,Vi.wrapS=hn,Vi.wrapT=hn,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class Rx{constructor(t={}){const{canvas:e=du(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ci}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const M=f,m=new Set([yl,Ml,vl]),p=new Set([Ci,Ji,Js,ys,gl,xl]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const v=[],E=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,F=null,X=null,N=null,V=null;this._outputColorSpace=Ce;let $=0,B=0,nt=null,q=-1,tt=null;const it=new Le,At=new Le;let Ht=null;const K=new Yt(0);let yt=0,Rt=e.width,Ft=e.height,_t=1,Ot=null,Re=null;const Gt=new Le(0,0,Rt,Ft),ee=new Le(0,0,Rt,Ft);let ae=!1;const et=new js,ut=new Sl;let ct=!1,Tt=!1;const Mt=new Ee,Kt=new R,Nt=new Le,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function me(){return nt===null?_t:1}let k=i;function Oe(w,U){return e.getContext(w,U)}let ne,be,gt,Ie,Bt,Xt,A,b,z,st,j,ht,xt,Z,J,ft,L,Q,Y,pt,ot,dt,Ut;try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),k===null){const U="webgl2";if(k=Oe(U,w),k===null)throw Oe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),pe("WebGLRenderer: "+w.message),w}function Jt(){ne=new Lm(k),ne.init(),ot=new vx(k,ne),be=new ym(k,ne,t,ot),gt=new gx(k,ne),be.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),X=k.createFramebuffer(),N=k.createFramebuffer(),V=k.createFramebuffer(),Ie=new Nm(k),Bt=new ix,Xt=new xx(k,ne,gt,Bt,be,ot,Ie),A=new Pm(C),b=new kf(k),dt=new vm(k,b),z=new Dm(k,b,Ie,dt),st=new km(k,z,b,dt,Ie),Q=new Um(k,be,Xt),J=new _m(Bt),j=new ex(C,A,ne,be,dt,J),ht=new wx(C,Bt),xt=new sx,Z=new hx(ne),L=new xm(C,A,gt,st,g,l),ft=new mx(C,st,be),Ut=new Ex(k,Ie,be,gt),Y=new Mm(k,ne,Ie),pt=new Im(k,ne,Ie),Ie.programs=j.programs,C.capabilities=be,C.extensions=ne,C.properties=Bt,C.renderLists=xt,C.shadowMap=ft,C.state=gt,C.info=Ie}M!==Ci&&(D=new Om(M,e.width,e.height,o,s,a));const at=new bx(C,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(w){w!==void 0&&(_t=w,this.setSize(Rt,Ft,!1))},this.getSize=function(w){return w.set(Rt,Ft)},this.setSize=function(w,U,W=!0){if(at.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=w,Ft=U,e.width=Math.floor(w*_t),e.height=Math.floor(U*_t),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Rt*_t,Ft*_t).floor()},this.setDrawingBufferSize=function(w,U,W){Rt=w,Ft=U,_t=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(M===Ci){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(it)},this.getViewport=function(w){return w.copy(Gt)},this.setViewport=function(w,U,W,O){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,W,O),gt.viewport(it.copy(Gt).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,U,W,O){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,U,W,O),gt.scissor(At.copy(ee).multiplyScalar(me()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){gt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){Re=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let O=0;if(w){let G=!1;if(nt!==null){const vt=nt.texture.format;G=m.has(vt)}if(G){const vt=nt.texture.type,Ct=p.has(vt),mt=L.getClearColor(),wt=L.getClearAlpha(),Dt=mt.r,$t=mt.g,ce=mt.b;Ct?(x[0]=Dt,x[1]=$t,x[2]=ce,x[3]=wt,k.clearBufferuiv(k.COLOR,0,x)):(_[0]=Dt,_[1]=$t,_[2]=ce,_[3]=wt,k.clearBufferiv(k.COLOR,0,_))}else O|=k.COLOR_BUFFER_BIT}U&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L.dispose(),xt.dispose(),Z.dispose(),Xt.dispose(),Bt.dispose(),A.dispose(),st.dispose(),z.dispose(),dt.dispose(),Ut.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vl),at.removeEventListener("sessionend",Wl),Fn.stop()};function kt(w){w.preventDefault(),or("WebGLRenderer: Context Lost."),I=!0}function Zt(){or("WebGLRenderer: Context Restored."),I=!1;const w=Ie.autoReset,U=ft.enabled,W=ft.autoUpdate,O=ft.needsUpdate,G=ft.type;Jt(),Ie.autoReset=w,ft.enabled=U,ft.autoUpdate=W,ft.needsUpdate=O,ft.type=G}function bt(w){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Me(w){const U=w.target;U.removeEventListener("dispose",Me),Xe(U)}function Xe(w){xn(w),Bt.remove(w)}function xn(w){const U=Bt.get(w).programs;U!==void 0&&(U.forEach(function(W){j.releaseProgram(W)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,O,G,vt){U===null&&(U=re);const Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=Cd(w,U,W,O,G);gt.setMaterial(O,Ct);let wt=W.index,Dt=1;if(O.wireframe===!0){if(wt=z.getWireframeAttribute(W),wt===void 0)return;Dt=2}const $t=W.drawRange,ce=W.attributes.position;let Pt=$t.start*Dt,he=($t.start+$t.count)*Dt;vt!==null&&(Pt=Math.max(Pt,vt.start*Dt),he=Math.min(he,(vt.start+vt.count)*Dt)),wt!==null?(Pt=Math.max(Pt,0),he=Math.min(he,wt.count)):ce!=null&&(Pt=Math.max(Pt,0),he=Math.min(he,ce.count));const Be=he-Pt;if(Be<0||Be===1/0)return;dt.setup(G,O,mt,W,wt);let Te,Se=Y;if(wt!==null&&(Te=b.get(wt),Se=pt,Se.setIndex(Te)),G.isMesh)O.wireframe===!0?(gt.setLineWidth(O.wireframeLinewidth*me()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(G.isLine){let ri=O.linewidth;ri===void 0&&(ri=1),gt.setLineWidth(ri*me()),G.isLineSegments?Se.setMode(k.LINES):G.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else G.isPoints?Se.setMode(k.POINTS):G.isSprite&&Se.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ri=G._multiDrawStarts,Lt=G._multiDrawCounts,mi=G._multiDrawCount,xe=wt?b.get(wt).bytesPerElement:1,On=Bt.get(O).currentProgram.getUniforms();for(let oi=0;oi<mi;oi++)On.setValue(k,"_gl_DrawID",oi),Se.render(ri[oi]/xe,Lt[oi])}else if(G.isInstancedMesh)Se.renderInstances(Pt,Be,G.count);else if(W.isInstancedBufferGeometry){const ri=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,ri);Se.renderInstances(Pt,Be,Lt)}else Se.render(Pt,Be)};function Gl(w,U,W,O){F!==null&&w.isNodeMaterial&&F.setObject(O,w),ct===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===Ke&&w.forceSinglePass===!1?(w.side=Mi,w.needsUpdate=!0,Rs(w,U,O),w.side=mn,w.needsUpdate=!0,Rs(w,U,O),w.side=Ke):Rs(w,U,O)}this.compile=function(w,U,W=null){W===null&&(W=w),F!==null&&F.renderStart(w,U,W),T=Z.get(W),T.init(U),E.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,ct=J.init(this.clippingPlanes,Tt),ct===!0&&J.setGlobalState(this.clippingPlanes,U),F!==null&&ft.render(T.state.shadowsArray,W,U);const O=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const vt=G.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){const mt=vt[Ct];Gl(mt,W,U,G),O.add(mt)}else Gl(vt,W,U,G),O.add(vt)}),T=E.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(w,U,W=null){const O=this.compile(w,U,W);return new Promise(G=>{function vt(){if(O.forEach(function(Ct){const wt=Bt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&O.delete(Ct)}),O.size===0){G(w);return}setTimeout(vt,10)}ne.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Er=null;function Ad(w){Er&&Er(w)}function Vl(){Fn.stop()}function Wl(){Fn.start()}const Fn=new ud;Fn.setAnimationLoop(Ad),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(w){Er=w,at.setAnimationLoop(w),w===null?Fn.stop():Fn.start()},at.addEventListener("sessionstart",Vl),at.addEventListener("sessionend",Wl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,U);const W=at.enabled===!0&&at.isPresenting===!0,O=D!==null&&(nt===null||W)&&D.begin(C,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,U,nt),T=Z.get(w,E.length),T.init(U),T.state.textureUnits=Xt.getTextureUnits(),E.push(T),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):et.setFromProjectionMatrix(Mt,zi,U.reversedDepth),Tt=this.localClippingEnabled,ct=J.init(this.clippingPlanes,Tt),S=xt.get(w,v.length),S.init(),v.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Ct=C.xr.getDepthSensingMesh();Ct!==null&&Tr(Ct,U,-1/0,C.sortObjects)}Tr(w,U,0,C.sortObjects),S.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&S.sort(Ot,Re),le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,le&&L.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&J.beginShadows();const G=T.state.shadowsArray;if(ft.render(G,w,U),ct===!0&&J.endShadows(),(O&&D.hasRenderPass())===!1){const Ct=S.opaque,mt=S.transmissive;if(T.setupLights(),U.isArrayCamera){const wt=U.cameras;if(mt.length>0)for(let Dt=0,$t=wt.length;Dt<$t;Dt++){const ce=wt[Dt];ql(Ct,mt,w,ce)}le&&L.render(w);for(let Dt=0,$t=wt.length;Dt<$t;Dt++){const ce=wt[Dt];Xl(S,w,ce,ce.viewport)}}else mt.length>0&&ql(Ct,mt,w,U),le&&L.render(w),Xl(S,w,U)}nt!==null&&B===0&&(Xt.updateMultisampleRenderTarget(nt),Xt.updateRenderTargetMipmap(nt)),O&&D.end(C),w.isScene===!0&&w.onAfterRender(C,w,U),dt.resetDefaultState(),q=-1,tt=null,E.pop(),E.length>0?(T=E[E.length-1],Xt.setTextureUnits(T.state.textureUnits),ct===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function Tr(w,U,W,O){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Ct=U.isArrayCamera?ut:et;if(!w.frustumCulled||w.intersectsFrustum(Ct)){O&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);const mt=st.update(w),wt=w.material;wt.visible&&S.push(w,mt,wt,W,Nt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Ct=U.isArrayCamera?ut:et;if(!w.frustumCulled||w.intersectsFrustum(Ct)){const mt=st.update(w),wt=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(wt)){const Dt=mt.groups;for(let $t=0,ce=Dt.length;$t<ce;$t++){const Pt=Dt[$t],he=wt[Pt.materialIndex];he&&he.visible&&S.push(w,mt,he,W,Nt.z,Pt,U)}}else wt.visible&&S.push(w,mt,wt,W,Nt.z,null,U)}}}const vt=w.children;for(let Ct=0,mt=vt.length;Ct<mt;Ct++)Tr(vt[Ct],U,W,O)}function Xl(w,U,W,O){const{opaque:G,transmissive:vt,transparent:Ct}=w;T.setupLightsView(W),ct===!0&&J.setGlobalState(C.clippingPlanes,W),O&&gt.viewport(it.copy(O)),G.length>0&&oa(G,U,W),vt.length>0&&oa(vt,U,W),Ct.length>0&&oa(Ct,U,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ql(w,U,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){const Pt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new $i(1,1,{generateMipmaps:!0,type:Pt?Qi:Ci,minFilter:Pn,samples:Math.max(4,be.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const vt=T.state.transmissionRenderTarget[O.id],Ct=O.viewport||it;vt.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);const mt=C.getRenderTarget(),wt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(K),yt=C.getClearAlpha(),yt<1&&C.setClearColor(16777215,.5),C.clear(),le&&L.render(W);const $t=C.toneMapping;C.toneMapping=un;const ce=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),ct===!0&&J.setGlobalState(C.clippingPlanes,O),oa(w,W,O),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let he=0,Be=U.length;he<Be;he++){const Te=U[he],{object:Se,geometry:ri,material:Lt,group:mi}=Te;if(Lt.side===Ke&&Se.layers.test(O.layers)){const xe=Lt.side;Lt.side=Mi,Lt.needsUpdate=!0,Yl(Se,W,O,ri,Lt,mi),Lt.side=xe,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}C.setRenderTarget(mt,wt,Dt),C.setClearColor(K,yt),ce!==void 0&&(O.viewport=ce),C.toneMapping=$t}function oa(w,U,W){const O=U.isScene===!0?U.overrideMaterial:null;for(let G=0,vt=w.length;G<vt;G++){const Ct=w[G],{object:mt,geometry:wt,group:Dt}=Ct;let $t=Ct.material;$t.allowOverride===!0&&O!==null&&($t=O),mt.layers.test(W.layers)&&Yl(mt,U,W,wt,$t,Dt)}}function Yl(w,U,W,O,G,vt){F!==null&&G.isNodeMaterial&&F.setObject(w,G),w.onBeforeRender(C,U,W,O,G,vt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(C,U,W,O,w,vt),G.transparent===!0&&G.side===Ke&&G.forceSinglePass===!1?(G.side=Mi,G.needsUpdate=!0,C.renderBufferDirect(W,U,O,G,w,vt),G.side=mn,G.needsUpdate=!0,C.renderBufferDirect(W,U,O,G,w,vt),G.side=Ke):C.renderBufferDirect(W,U,O,G,w,vt),w.onAfterRender(C,U,W,O,G,vt)}function $l(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function Rs(w,U,W){U.isScene!==!0&&(U=re);const O=Bt.get(w),G=T.state.lights,vt=T.state.shadowsArray,Ct=G.state.version,mt=j.getParameters(w,G.state,vt,U,W,T.state.lightProbeGridArray),wt=j.getProgramCacheKey(mt);let Dt=O.programs;O.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,O.fog=U.fog;const $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;O.envMap=A.get(w.envMap||O.environment,$t),O.envMapRotation=O.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",Me),Dt=new Map,O.programs=Dt,O.programVariants=new Map);let ce=Dt.get(wt);if(ce!==void 0){if(O.currentProgram===ce&&O.lightsStateVersion===Ct)return Zl(w,mt),ce}else mt.uniforms=j.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,W,mt),w.onBeforeCompile(mt,C),ce=j.acquireProgram(mt,wt),Dt.set(wt,ce),O.uniforms=mt.uniforms;const Pt=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=J.uniform),Zl(w,mt),O.needsLights=Ld(w),O.lightsStateVersion=Ct,O.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.lightProbe.value=G.state.probe,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=$l(T.state.lightProbeGridArray),O.currentProgram=ce,O.uniformsList=null,ce}function Rd(w,U,W,O,G){const vt=Bt.get(w),Ct=vt.currentProgram.id+","+O+","+G;let mt=vt.programVariants.get(Ct);return mt===void 0?(mt=Rs(w,U,W),vt.programVariants.set(Ct,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=O,vt.toneMapping=G),mt}function Kl(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=tr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Zl(w,U){const W=Bt.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Cd(w,U,W,O,G){U.isScene!==!0&&(U=re),Xt.resetTextureUnits();const vt=U.fog,Ct=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?U.environment:null,mt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ue.workingColorSpace,wt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Dt=A.get(O.envMap||Ct,wt),$t=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ce=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Pt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color;let Te=un;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Te=C.toneMapping);const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ri=Se!==void 0?Se.length:0,Lt=Bt.get(O),mi=T.state.lights;if(ct===!0&&(Tt===!0||w!==tt)){const Pe=w===tt&&O.id===q;J.setState(O,w,Pe)}let xe=!1,On=!1;O.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==mi.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Dt||O.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==J.numPlanes||Lt.numIntersection!==J.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==ce||Lt.morphTargets!==Pt||Lt.morphNormals!==he||Lt.morphColors!==Be||Lt.morphTargetsCount!==ri||Lt.numLightProbeGrids!==$l(T.state.lightProbeGridArray)?xe=!0:(Lt.outputColorSpace!==mt||Lt.toneMapping!==Te)&&(On=!0):(xe=!0,Lt.__version=O.version);let oi=Lt.currentProgram;(xe===!0||On===!0)&&(oi=On===!0?Rd(O,U,G,mt,Te):Rs(O,U,G),F&&O.isNodeMaterial&&F.onUpdateProgram(O,oi,Lt));let la=!1,vn=!1,Bn=!1;const fe=oi.getUniforms(),Ze=Lt.uniforms;if(gt.useProgram(oi.program)&&(la=!0,vn=!0,Bn=!0),O.id!==q&&(q=O.id,vn=!0),la||tt!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(k,"projectionMatrix",w.projectionMatrix),fe.setValue(k,"viewMatrix",w.matrixWorldInverse);const qe=fe.map.cameraPosition;qe!==void 0&&qe.setValue(k,Kt.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&fe.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&fe.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,vn=!0,Bn=!0)}if(Lt.needsLights&&(mi.state.sunShadowMap.length>0&&fe.setValue(k,"sunShadowMap",mi.state.sunShadowMap,Xt),mi.state.directionalShadowMap.length>0&&fe.setValue(k,"directionalShadowMap",mi.state.directionalShadowMap,Xt),mi.state.spotShadowMap.length>0&&fe.setValue(k,"spotShadowMap",mi.state.spotShadowMap,Xt),mi.state.pointShadowMap.length>0&&fe.setValue(k,"pointShadowMap",mi.state.pointShadowMap,Xt)),G.isSkinnedMesh){fe.setOptional(k,G,"bindMatrix"),fe.setOptional(k,G,"bindMatrixInverse");const Pe=G.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),fe.setValue(k,"boneTexture",Pe.boneTexture,Xt))}G.isBatchedMesh&&(fe.setOptional(k,G,"batchingTexture"),fe.setValue(k,"batchingTexture",G._matricesTexture,Xt),fe.setOptional(k,G,"batchingIdTexture"),fe.setValue(k,"batchingIdTexture",G._indirectTexture,Xt),fe.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&fe.setValue(k,"batchingColorTexture",G._colorsTexture,Xt));const ki=W.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&Q.update(G,W,oi),(vn||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,fe.setValue(k,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&U.environment!==null&&(Ze.envMapIntensity.value=U.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Ax()),vn){if(fe.setValue(k,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&Pd(Ze,Bn),vt&&O.fog===!0&&ht.refreshFogUniforms(Ze,vt),ht.refreshMaterialUniforms(Ze,O,_t,Ft,T.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const Pe=y;let qe=0;for(const tn of T.state.lightProbeGridArray)tn.texture!==null&&(Pe.textures[qe]=tn.texture,Pe.min[qe]=tn.boundingBox.min,Pe.max[qe]=tn.boundingBox.max,Pe.resolution[qe]=tn.resolution,qe++);for(const tn in Pe)Pe[tn].length=qe;Ze.probesSH.value=Pe.textures,Ze.probesMin.value=Pe.min,Ze.probesMax.value=Pe.max,Ze.probesResolution.value=Pe.resolution}tr.upload(k,Kl(Lt),Ze,Xt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(tr.upload(k,Kl(Lt),Ze,Xt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&fe.setValue(k,"center",G.center),fe.setValue(k,"modelViewMatrix",G.modelViewMatrix),fe.setValue(k,"normalMatrix",G.normalMatrix),fe.setValue(k,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){const Pe=O.uniformsGroups;for(let qe=0,tn=Pe.length;qe<tn;qe++){const Ql=Pe[qe];Ut.update(Ql,oi),Ut.bind(Ql,oi)}}return oi}function Pd(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ld(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,U,W){const O=Bt.get(w);O.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=U,Bt.get(w.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=Bt.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){nt=w,$=U,B=W;let O=null,G=!1,vt=!1;if(w){const mt=Bt.get(w);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(k.FRAMEBUFFER,mt.__webglFramebuffer),it.copy(w.viewport),At.copy(w.scissor),Ht=w.scissorTest,gt.viewport(it),gt.scissor(At),gt.setScissorTest(Ht),q=-1;return}else if(mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Xt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(mt.__boundDepthTexture!==$t){if($t!==null&&Bt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(w)}}const wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);const Dt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?O=Dt[U][W]:O=Dt[U],G=!0):w.samples>0&&Xt.useMultisampledRTT(w)===!1?O=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[W]:O=Dt,it.copy(w.viewport),At.copy(w.scissor),Ht=w.scissorTest}else it.copy(Gt).multiplyScalar(_t).floor(),At.copy(ee).multiplyScalar(_t).floor(),Ht=ae;if(W!==0&&(O=X),gt.bindFramebuffer(k.FRAMEBUFFER,O)&&gt.drawBuffers(w,O),gt.viewport(it),gt.scissor(At),gt.setScissorTest(Ht),G){const mt=Bt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,W)}else if(vt){const mt=U;for(let wt=0;wt<w.textures.length;wt++){const Dt=Bt.get(w.textures[wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,W,mt)}}else if(w!==null&&W!==0){const mt=Bt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,W)}q=-1};function Jl(w){const U=Bt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=be.textureFormatReadable(w.format),U.__typeReadable=be.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,O,G,vt,Ct,mt=0){if(!(w&&w.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct],Array.isArray(wt)&&(wt=wt[0])),wt){gt.bindFramebuffer(k.FRAMEBUFFER,wt);try{const Dt=w.textures[mt],$t=Dt.format,ce=Dt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);const Pt=Jl(Dt);if(Pt.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-O&&W>=0&&W<=w.height-G&&k.readPixels(U,W,O,G,ot.convert($t),ot.convert(ce),vt)}finally{const Dt=nt!==null?Bt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,O,G,vt,Ct,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=w.width-O&&W>=0&&W<=w.height-G){gt.bindFramebuffer(k.FRAMEBUFFER,wt);const Dt=w.textures[mt],$t=Dt.format,ce=Dt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);const Pt=Jl(Dt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,he),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(U,W,O,G,ot.convert($t),ot.convert(ce),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Be=nt!==null?Bt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Be);const Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await uu(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,he),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(he),k.deleteSync(Te),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const O=Math.pow(2,-W),G=Math.floor(w.image.width*O),vt=Math.floor(w.image.height*O),Ct=U!==null?U.x:0,mt=U!==null?U.y:0;Xt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Ct,mt,G,vt),gt.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,O=null,G=0,vt=0){let Ct,mt,wt,Dt,$t,ce,Pt,he,Be;const Te=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(W!==null)Ct=W.max.x-W.min.x,mt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,$t=W.min.y,ce=W.isBox3?W.min.z:0;else{const fe=Math.pow(2,-G);Ct=Math.floor(Te.width*fe),mt=Math.floor(Te.height*fe),w.isDataArrayTexture?wt=Te.depth:w.isData3DTexture?wt=Math.floor(Te.depth*fe):wt=1,Dt=0,$t=0,ce=0}O!==null?(Pt=O.x,he=O.y,Be=O.z):(Pt=0,he=0,Be=0);const Se=ot.convert(U.format),ri=ot.convert(U.type);let Lt;U.isData3DTexture?(Xt.setTexture3D(U,0),Lt=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xt.setTexture2DArray(U,0),Lt=k.TEXTURE_2D_ARRAY):(Xt.setTexture2D(U,0),Lt=k.TEXTURE_2D),gt.activeTexture(k.TEXTURE0),gt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),gt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),gt.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const mi=gt.getParameter(k.UNPACK_ROW_LENGTH),xe=gt.getParameter(k.UNPACK_IMAGE_HEIGHT),On=gt.getParameter(k.UNPACK_SKIP_PIXELS),oi=gt.getParameter(k.UNPACK_SKIP_ROWS),la=gt.getParameter(k.UNPACK_SKIP_IMAGES);gt.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),gt.pixelStorei(k.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,ce);const vn=w.isDataArrayTexture||w.isData3DTexture,Bn=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const fe=Bt.get(w),Ze=Bt.get(U),ki=Bt.get(fe.__renderTarget),Pe=Bt.get(Ze.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,ki.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let qe=0;qe<wt;qe++)vn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,G,ce+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,vt,Be+qe)),k.blitFramebuffer(Dt,$t,Dt+Ct,$t+mt,Pt,he,Pt+Ct,he+mt,k.DEPTH_BUFFER_BIT,k.NEAREST);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Bt.has(w)){const fe=Bt.get(w),Ze=Bt.get(U);gt.bindFramebuffer(k.READ_FRAMEBUFFER,N),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let ki=0;ki<wt;ki++)vn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.__webglTexture,G,ce+ki):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,G),Bn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,vt,Be+ki):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,vt),G!==0?k.blitFramebuffer(Dt,$t,Dt+Ct,$t+mt,Pt,he,Pt+Ct,he+mt,k.COLOR_BUFFER_BIT,k.NEAREST):Bn?k.copyTexSubImage3D(Lt,vt,Pt,he,Be+ki,Dt,$t,Ct,mt):k.copyTexSubImage2D(Lt,vt,Pt,he,Dt,$t,Ct,mt);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Bn?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Lt,vt,Pt,he,Be,Ct,mt,wt,Se,ri,Te.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,vt,Pt,he,Be,Ct,mt,wt,Se,Te.data):k.texSubImage3D(Lt,vt,Pt,he,Be,Ct,mt,wt,Se,ri,Te):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Pt,he,Ct,mt,Se,ri,Te.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Pt,he,Te.width,Te.height,Se,Te.data):k.texSubImage2D(k.TEXTURE_2D,vt,Pt,he,Ct,mt,Se,ri,Te);gt.pixelStorei(k.UNPACK_ROW_LENGTH,mi),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,On),gt.pixelStorei(k.UNPACK_SKIP_ROWS,oi),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,la),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xt.setTextureCube(w,0):w.isData3DTexture?Xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xt.setTexture2DArray(w,0):Xt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){$=0,B=0,nt=null,gt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Cx={quality:"high",shadows:!0,bloom:!0,resolution:1,particles:"high",destruction:"high",detail:"high",cameraShake:!0,sound:!0,music:!0,fpsLimit:60,hud:!0,motionBlur:!1,disableControl:!1},oo={low:{shadows:!1,bloom:!1,resolution:.7,particles:"low",destruction:"low",detail:"low",fpsLimit:30},medium:{shadows:!0,bloom:!0,resolution:.85,particles:"medium",destruction:"medium",detail:"medium",fpsLimit:60},high:{shadows:!0,bloom:!0,resolution:1,particles:"high",destruction:"high",detail:"high",fpsLimit:60},ultra:{shadows:!0,bloom:!0,resolution:1,particles:"ultra",destruction:"high",detail:"ultra",fpsLimit:0}};class Px{constructor(){this.data={...Cx,...this.load()},this.listeners=new Set,this.applyPresetDefaults()}load(){try{const t=localStorage.getItem("mvbox.settings.v1");return t?JSON.parse(t):{}}catch{return{}}}save(){try{localStorage.setItem("mvbox.settings.v1",JSON.stringify(this.data))}catch{}}applyPresetDefaults(){!this.data._presetApplied&&this.data.quality!=="high"&&(Object.assign(this.data,oo[this.data.quality]||{}),this.data._presetApplied=!0)}get(t){return this.data[t]}set(t,e,i=!1){this.data[t]=e,t==="quality"&&Object.assign(this.data,oo[e]||oo.high),this.save(),i||this.emit(t)}toggle(t){return this.set(t,!this.data[t]),this.data[t]}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t){for(const e of this.listeners)e(t,this.data)}get pixelRatio(){return Math.min(window.devicePixelRatio||1,this.data.quality==="low"?1:2)*(this.data.resolution||1)}get particleCount(){return{low:.35,medium:.65,high:1,ultra:1.5}[this.data.particles]||1}get destructionScale(){return{low:.35,medium:.65,high:1}[this.data.destruction]||1}}class Lx{constructor(t){this.settings=t,this.ctx=null,this.master=null,this.sfx=null,this.music=null,this.noiseBuffer=null,this.ambient=null,this.rain=null,this.weather="clear",this.started=!1,this.lastRoar=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-18,e.knee.value=18,e.ratio.value=5,e.attack.value=.004,e.release.value=.22,this.master=this.ctx.createGain(),this.master.gain.value=this.settings.get("sound")?.75:0,this.master.connect(e),e.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.music=this.ctx.createGain(),this.music.gain.value=this.settings.get("music")?.36:0,this.music.connect(this.master),this.noiseBuffer=this.makeNoise(3),this.started=!0,this.startAmbient()}catch(t){console.warn("audio unavailable",t)}}makeNoise(t){const e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=i.getChannelData(0);let a=0;for(let r=0;r<e;r++){const o=Math.random()*2-1;a=(a+.02*o)/1.02,s[r]=a*3.2}return i}setSound(t){this.master&&this.master.gain.setTargetAtTime(t?.75:0,this.ctx.currentTime,.05)}setMusic(t){this.music&&this.music.gain.setTargetAtTime(t?.36:0,this.ctx.currentTime,.2)}tone({freq:t=440,endFreq:e=null,type:i="sine",dur:s=.3,gain:a=.2,delay:r=0,attack:o=.01,release:l=null,detune:c=0,filter:h=null,q:d=1,dest:u=null,pan:f=0}){if(!this.ctx)return;const g=this.ctx.currentTime+r,M=this.ctx.createOscillator(),m=this.ctx.createGain(),p=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;M.type=i,M.frequency.setValueAtTime(Math.max(20,t),g),e&&M.frequency.exponentialRampToValueAtTime(Math.max(20,e),g+s),M.detune.value=c,m.gain.setValueAtTime(1e-4,g),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),g+o);const x=l??s*.5;m.gain.setValueAtTime(Math.max(2e-4,a),g+Math.max(o,s-x)),m.gain.exponentialRampToValueAtTime(1e-4,g+s);let _=M;if(h){const y=this.ctx.createBiquadFilter();y.type=h.type||"lowpass",y.frequency.setValueAtTime(h.freq||1200,g),h.endFreq&&y.frequency.exponentialRampToValueAtTime(Math.max(40,h.endFreq),g+s),y.Q.value=d,_.connect(y),_=y}_.connect(m),p?(p.pan.value=Math.max(-1,Math.min(1,f)),m.connect(p),p.connect(u||this.sfx)):m.connect(u||this.sfx),M.start(g),M.stop(g+s+.05)}noise({dur:t=.3,gain:e=.2,delay:i=0,filter:s="lowpass",freq:a=800,endFreq:r=null,q:o=.8,attack:l=.005,pan:c=0,dest:h=null,playbackRate:d=1}){if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx.currentTime+i,f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer,f.playbackRate.value=d;const g=this.ctx.createBiquadFilter();g.type=s,g.frequency.setValueAtTime(a,u),r&&g.frequency.exponentialRampToValueAtTime(Math.max(30,r),u+t),g.Q.value=o;const M=this.ctx.createGain();M.gain.setValueAtTime(1e-4,u),M.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),u+l),M.gain.exponentialRampToValueAtTime(1e-4,u+t),f.connect(g),g.connect(M);const m=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;m?(m.pan.value=Math.max(-1,Math.min(1,c)),M.connect(m),m.connect(h||this.sfx)):M.connect(h||this.sfx),f.start(u,Math.random()*1.2),f.stop(u+t+.05)}click(){this.tone({freq:680,endFreq:420,type:"triangle",dur:.07,gain:.07})}hover(){this.tone({freq:1100,endFreq:900,type:"sine",dur:.04,gain:.025})}confirm(){this.tone({freq:160,endFreq:240,type:"sawtooth",dur:.18,gain:.08,filter:{type:"lowpass",freq:900}}),this.tone({freq:320,endFreq:480,type:"triangle",dur:.3,gain:.06,delay:.05})}roar(t){if(!this.ctx||!this.settings.get("sound"))return;const e=performance.now();if(e-this.lastRoar<900)return;this.lastRoar=e;const i=t.family,s=(Math.random()-.5)*.6;if(i==="rodan")this.tone({freq:620,endFreq:240,type:"sawtooth",dur:1.1,gain:.15,filter:{type:"bandpass",freq:1600,endFreq:500},q:2,pan:s}),this.noise({dur:1.2,gain:.2,filter:"highpass",freq:900,endFreq:300,pan:s}),this.tone({freq:920,endFreq:380,type:"square",dur:.7,gain:.05,pan:s});else if(i==="mothra")this.tone({freq:520,endFreq:880,type:"sine",dur:1.4,gain:.1,pan:s}),this.tone({freq:784,endFreq:1174,type:"triangle",dur:1.6,gain:.06,delay:.1,pan:s}),this.tone({freq:1046,endFreq:1568,type:"sine",dur:1.2,gain:.04,delay:.22,pan:s}),this.noise({dur:1.6,gain:.06,filter:"highpass",freq:2400,pan:s});else if(i==="mecha")this.tone({freq:110,endFreq:70,type:"square",dur:.9,gain:.18,filter:{type:"lowpass",freq:500},pan:s}),this.tone({freq:880,endFreq:440,type:"sawtooth",dur:.5,gain:.08,pan:s}),this.noise({dur:.8,gain:.18,filter:"bandpass",freq:1400,q:3,pan:s}),this.tone({freq:1760,endFreq:1200,type:"sine",dur:.9,gain:.03,pan:s});else if(i==="ghidorah")this.tone({freq:210,endFreq:90,type:"sawtooth",dur:1.6,gain:.18,filter:{type:"bandpass",freq:900,endFreq:320},q:1.5,pan:s}),this.tone({freq:315,endFreq:150,type:"square",dur:1.4,gain:.07,detune:12,pan:s}),this.tone({freq:460,endFreq:220,type:"sawtooth",dur:1.2,gain:.05,detune:-18,delay:.08,pan:s}),this.noise({dur:1.7,gain:.12,filter:"bandpass",freq:1200,endFreq:400,q:1.4,pan:s});else if(i==="kong"){this.tone({freq:95,endFreq:58,type:"sawtooth",dur:1.5,gain:.22,filter:{type:"lowpass",freq:700,endFreq:220},q:2,pan:s}),this.tone({freq:142,endFreq:86,type:"square",dur:1.1,gain:.09,detune:8,pan:s}),this.noise({dur:1.5,gain:.16,filter:"bandpass",freq:520,endFreq:200,q:1.2,pan:s});for(let a=0;a<3;a++)this.tone({freq:55,endFreq:35,type:"sine",dur:.22,gain:.2,delay:.5+a*.22,pan:s})}else if(i==="shimo")this.tone({freq:62,endFreq:34,type:"sawtooth",dur:2,gain:.2,filter:{type:"lowpass",freq:420,endFreq:120},pan:s}),this.noise({dur:2.1,gain:.16,filter:"lowpass",freq:900,endFreq:180,pan:s}),this.tone({freq:180,endFreq:80,type:"sine",dur:1.8,gain:.06,pan:s});else if(i==="scylla"){this.tone({freq:300,endFreq:120,type:"sawtooth",dur:1.2,gain:.12,filter:{type:"bandpass",freq:1200,q:4},pan:s}),this.noise({dur:1.3,gain:.18,filter:"highpass",freq:1800,endFreq:600,pan:s});for(let a=0;a<5;a++)this.tone({freq:420+a*90,endFreq:300+a*60,type:"square",dur:.5,gain:.025,delay:a*.07,pan:s})}else if(i==="tiamat")this.tone({freq:70,endFreq:42,type:"sawtooth",dur:1.8,gain:.2,filter:{type:"lowpass",freq:600,endFreq:180},q:1.8,pan:s}),this.noise({dur:1.8,gain:.14,filter:"bandpass",freq:700,endFreq:220,q:1.2,pan:s}),this.tone({freq:230,endFreq:120,type:"triangle",dur:1.4,gain:.05,pan:s});else{const a=i==="godzilla"?58:62;this.tone({freq:a+18,endFreq:a-10,type:"sawtooth",dur:1.9,gain:.22,filter:{type:"lowpass",freq:900,endFreq:180},q:2.4,pan:s}),this.tone({freq:a*1.5,endFreq:a*.9,type:"square",dur:1.5,gain:.08,detune:9,pan:s}),this.tone({freq:a*.5,endFreq:a*.35,type:"sine",dur:2.2,gain:.12,pan:s}),this.noise({dur:1.8,gain:.14,filter:"bandpass",freq:600,endFreq:160,q:1.4,pan:s}),i==="godzilla"&&t.build?.evolved&&this.tone({freq:240,endFreq:120,type:"sawtooth",dur:1.5,gain:.05,delay:.15,pan:s})}}impact(t=1,e=0){const i=Math.max(.3,Math.min(2,t));this.tone({freq:120*i,endFreq:34,type:"sine",dur:.25+i*.15,gain:.18*i,pan:e}),this.noise({dur:.12+i*.08,gain:.14*i,filter:"lowpass",freq:1400,endFreq:240,pan:e}),i>.8&&this.noise({dur:.5,gain:.08*i,filter:"highpass",freq:2200,endFreq:600,pan:e})}stomp(t=1){this.tone({freq:48,endFreq:22,type:"sine",dur:.7,gain:.32*t}),this.tone({freq:90,endFreq:32,type:"sawtooth",dur:.5,gain:.1*t,filter:{type:"lowpass",freq:320}}),this.noise({dur:.65,gain:.2*t,filter:"lowpass",freq:700,endFreq:100})}explosion(t=1,e=0){this.noise({dur:1.2,gain:.28*t,filter:"lowpass",freq:2400,endFreq:90,pan:e}),this.tone({freq:70,endFreq:24,type:"sine",dur:1.1,gain:.25*t,pan:e}),this.tone({freq:160,endFreq:50,type:"sawtooth",dur:.7,gain:.1*t,filter:{type:"lowpass",freq:600},pan:e});for(let i=0;i<4;i++)this.noise({dur:.1,gain:.08,filter:"highpass",freq:1800,delay:.1+Math.random()*.6,pan:e})}glass(t=0){this.noise({dur:.5,gain:.09,filter:"highpass",freq:3200,endFreq:1800,pan:t});for(let e=0;e<7;e++)this.tone({freq:1600+Math.random()*2400,endFreq:900+Math.random()*1200,type:"sine",dur:.12+Math.random()*.2,gain:.015,delay:Math.random()*.25,pan:t})}whoosh(t=0){this.noise({dur:.35,gain:.12,filter:"bandpass",freq:600,endFreq:1800,q:1.4,pan:t})}beamStart(t,e=1.4){if(!this.ctx||!this.settings.get("sound"))return()=>{};const i=t.special,s=this.ctx.currentTime,a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.14,s+.08),a.gain.setValueAtTime(.14,s+e-.25),a.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(this.sfx);const r=this.ctx.createOscillator();r.type="sawtooth";const o=i.type==="freezeBeam"?280:i.type==="tripleBeam"?120:i.type==="godrays"?440:90;r.frequency.setValueAtTime(o,s),r.frequency.exponentialRampToValueAtTime(o*1.8,s+.15),r.frequency.exponentialRampToValueAtTime(o*.7,s+e);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i.type==="freezeBeam"?1800:700,l.Q.value=2.5,r.connect(l),l.connect(a);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.value=600;const d=this.ctx.createGain();d.gain.value=.07,c.connect(h),h.connect(d),d.connect(a);const u=this.ctx.createOscillator(),f=this.ctx.createGain();return u.frequency.value=11,f.gain.value=30,u.connect(f),f.connect(r.frequency),r.start(s),c.start(s),u.start(s),r.stop(s+e+.05),c.stop(s+e+.05),u.stop(s+e+.05),()=>{try{a.gain.cancelScheduledValues(this.ctx.currentTime),a.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05)}catch{}}}thunder(){this.noise({dur:2.4,gain:.18,filter:"lowpass",freq:600,endFreq:60,attack:.02}),this.tone({freq:52,endFreq:26,type:"sine",dur:1.8,gain:.12,delay:.15})}alert(){this.tone({freq:220,endFreq:220,type:"square",dur:.12,gain:.06}),this.tone({freq:330,endFreq:330,type:"square",dur:.12,gain:.05,delay:.16})}victory(){[130.8,164.8,196,261.6,329.6].forEach((e,i)=>{this.tone({freq:e,type:"triangle",dur:1.4,gain:.06,delay:i*.13,attack:.02}),this.tone({freq:e*.5,type:"sine",dur:1.6,gain:.05,delay:i*.13})}),this.noise({dur:1.8,gain:.05,filter:"highpass",freq:2e3,delay:.5})}defeat(){[110,98,82,55].forEach((t,e)=>this.tone({freq:t,endFreq:t*.8,type:"sawtooth",dur:1.1,gain:.07,delay:e*.25,filter:{type:"lowpass",freq:400}}))}startAmbient(){if(!this.ctx||this.ambient)return;const t=this.ctx.currentTime,e=this.ctx.createGain();e.gain.value=1e-4,e.gain.exponentialRampToValueAtTime(.09,t+3),e.connect(this.music);const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=41.2;const s=this.ctx.createOscillator();s.type="triangle",s.frequency.value=61.7;const a=this.ctx.createOscillator();a.type="sine",a.frequency.value=82.4,a.detune.value=-7;const r=this.ctx.createOscillator();r.frequency.value=.06;const o=this.ctx.createGain();o.gain.value=.035,r.connect(o),o.connect(e.gain);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=280,i.connect(l),s.connect(l),a.connect(l),l.connect(e),i.start(t),s.start(t),a.start(t),r.start(t),this.ambient={g:e,osc1:i,osc2:s,osc3:a,lfo:r}}setWeather(t){if(this.weather!==t&&(this.weather=t,!!this.ctx)){if(this.rain){try{this.rain.stop()}catch{}this.rain=null}if(t==="rain"||t==="storm"){const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=1200;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=7e3;const a=this.ctx.createGain();a.gain.value=t==="storm"?.16:.1,e.connect(i),i.connect(s),s.connect(a),a.connect(this.music),e.start(),this.rain={src:e,g:a}}}}setMaster(t){this.setSound(t)}}function Nl(n,t=64){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d");n(i,t);const s=new wi(e);return s.colorSpace=Ce,s}const lh=Nl((n,t)=>{const e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.8)"),e.addColorStop(.7,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)});Nl((n,t)=>{const e=n.createLinearGradient(0,0,0,t);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(t*.35,0,t*.3,t)});const ch=Nl((n,t)=>{const e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.9)"),e.addColorStop(.5,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)}),Dx=`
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
}`,Ix=`
uniform sampler2D map;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 t = texture2D(map, gl_PointCoord);
  if (t.a < 0.02) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class hh{constructor(t,e,i,s){this.max=e,this.items=[],this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e);const a=new Ae;a.setAttribute("position",new ui(this.positions,3)),a.setAttribute("color",new ui(this.colors,3)),a.setAttribute("aSize",new ui(this.sizes,1)),a.setAttribute("aAlpha",new ui(this.alphas,1)),a.setDrawRange(0,0);const r=new gn({uniforms:{map:{value:s}},vertexShader:Dx,fragmentShader:Ix,transparent:!0,depthWrite:!1,vertexColors:!0,blending:i?ti:gs});this.points=new Tl(a,r),this.points.frustumCulled=!1,this.points.renderOrder=i?4:2,t.add(this.points),this.geo=a}emit(t){this.items.length>=this.max&&this.items.shift(),this.items.push(t)}update(t){const e=this.items;let i=0;for(let s=0;s<e.length;s++){const a=e[s];if(a.life-=t,a.life<=0)continue;a.vy-=(a.gravity||0)*t;const r=Math.max(0,1-(a.drag||0)*t);a.vx*=r,a.vz*=r,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.4&&a.vy<0&&(a.y=.4,a.vy*=-.18,a.vx*=.7,a.vz*=.7);const o=a.life/a.maxLife,l=a.fade==="in"?Math.min(1,(1-o)*4)*o:o*(a.alpha??1),c=a.size*(a.grow?1+(1-o)*a.grow:1),h=i++;this.positions[h*3]=a.x,this.positions[h*3+1]=a.y,this.positions[h*3+2]=a.z,this.colors[h*3]=a.r,this.colors[h*3+1]=a.g,this.colors[h*3+2]=a.b,this.sizes[h]=c,this.alphas[h]=Math.max(0,Math.min(1,l)),i-1!==s&&(e[i-1]=a)}e.length=i,this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}clear(){this.items.length=0,this.geo.setDrawRange(0,0)}}function Nx(n){return{r:(n>>16&255)/255,g:(n>>8&255)/255,b:(n&255)/255}}class Ux{constructor(t,e){this.scene=t,this.settings=e;const i=e.particleCount;this.max=Math.floor(2200*i),this.additive=new hh(t,Math.floor(1200*i),!0,lh),this.normal=new hh(t,Math.floor(1600*i),!1,lh),this.debris=new kx(t,Math.floor(150*i)),this.beams=[],this.shockwaves=[],this.flashes=[],this.shake={amount:0,time:0,duration:0},this.lightPool=[],this.rain=new Fx(t,e),this.enabled=!0,this.tmp=new R}setQuality(){this.rain.setQuality(this.settings.get("particles"))}shakeCamera(t,e=.35){this.settings.get("cameraShake")&&(this.shake.amount=Math.max(this.shake.amount,t),this.shake.time=Math.max(this.shake.time,e),this.shake.duration=Math.max(this.shake.duration,e))}getShake(t){const e=this.shake;if(e.time<=0)return e.amount=0,{x:0,y:0};e.time-=t;const i=e.amount*Math.max(0,e.time/Math.max(.001,e.duration));return{x:(Math.random()-.5)*i,y:(Math.random()-.5)*i}}emit(t,e,i={}){const s=this.settings.particleCount,a=Math.max(1,Math.round((i.count??10)*s)),r=i.color??16755285,o=Nx(r),l=i.speed??8,c=i.spread??.6,h=i.size??2.2,d=i.life??1,u=i.gravity??0,f=i.drag??.4,g=i.grow??0,M=i.additive?this.additive:this.normal;for(let m=0;m<a;m++){const p=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1),_=l*(.35+Math.random()*.8),y=Math.sin(x)*Math.cos(p),S=Math.cos(x),T=Math.sin(x)*Math.sin(p);M.emit({x:e.x+y*c,y:Math.max(.4,e.y+S*c*.6),z:e.z+T*c,vx:y*_+(i.vx||0),vy:S*_*(i.up??1)+(i.vy||0),vz:T*_+(i.vz||0),life:d*(.6+Math.random()*.8),maxLife:d,size:h*(.6+Math.random()*.9),r:o.r,g:o.g,b:o.b,gravity:u,drag:f,grow:g,alpha:i.alpha??.9,fade:i.fade})}}dust(t,e=4,i=30,s=11049606){this.emit("dust",t,{count:i,color:s,speed:e*.8,spread:e*.5,size:e*.9,life:2.6,gravity:-1.8,drag:.7,grow:1.8,alpha:.42,up:.4}),this.emit("dust",t,{count:Math.round(i*.4),color:6971992,speed:e*.4,spread:e*.8,size:e*1.2,life:3.6,gravity:-.8,drag:.5,grow:2.4,alpha:.25,up:.2})}sparks(t,e=14,i=16761963,s=18){this.emit("sparks",t,{count:e,color:i,speed:s,spread:.4,size:1.5,life:.55,gravity:32,drag:.5,additive:!0,alpha:1})}glass(t,e=24){this.emit("glass",t,{count:e,color:12577023,speed:14,spread:1.2,size:1.2,life:1.2,gravity:26,drag:.15,additive:!0,alpha:.8})}fire(t,e=22,i=16742958,s=2.8){this.emit("fire",t,{count:e,color:i,speed:12,spread:1.2,size:s,life:.8,gravity:-7,drag:1.2,additive:!0,grow:.8,alpha:.9}),this.emit("smoke",t,{count:Math.round(e*.5),color:3354412,speed:6,spread:1.6,size:s*1.6,life:2.2,gravity:-3,drag:.8,grow:2,alpha:.35})}smoke(t,e=18,i=4933444){this.emit("smoke",t,{count:e,color:i,speed:5,spread:1.4,size:3.2,life:2.8,gravity:-2.5,drag:.8,grow:2.2,alpha:.3})}ice(t,e=24,i=12578815){this.emit("ice",t,{count:e,color:i,speed:14,spread:.9,size:1.8,life:1.3,gravity:12,drag:.4,additive:!0,alpha:.9}),this.emit("mist",t,{count:Math.round(e*.5),color:14678271,speed:5,spread:1.5,size:3,life:2.2,gravity:-1,drag:1,grow:2,alpha:.22})}acid(t,e=20,i=13041485){this.emit("acid",t,{count:e,color:i,speed:10,spread:1.1,size:2,life:1.4,gravity:18,drag:.4,additive:!0,alpha:.9}),this.emit("mist",t,{count:10,color:9437013,speed:4,spread:1.4,size:2.4,life:2,gravity:-1,drag:1,grow:1.5,alpha:.2})}blood(t,e=10){this.emit("dust",t,{count:e,color:5906207,speed:8,spread:.5,size:1.4,life:.9,gravity:22,drag:.2,alpha:.55})}explosion(t,e=1,i=16747069){this.fire(t,Math.round(35*e),i,3.2*e),this.sparks(t,Math.round(30*e),16765562,26*e),this.dust(t,8*e,30*e,9075304);const s=new Ws(new vs({map:ch,color:i,transparent:!0,opacity:.95,blending:ti,depthWrite:!1}));s.position.copy(t),s.scale.setScalar(8*e),this.scene.add(s);const a=new qn(i,220*e,120*e,2);a.position.copy(t),this.scene.add(a),this.flashes.push({sprite:s,light:a,life:.5,maxLife:.5,power:e}),this.shakeCamera(.7*e,.6)}shockwave(t,e,i=16761963){const s=new yr(.82,1,64,1),a=new Ge({color:i,transparent:!0,opacity:.75,side:Ke,blending:ti,depthWrite:!1}),r=new lt(s,a);r.rotation.x=-Math.PI/2,r.position.set(t.x,1.2,t.z),r.scale.setScalar(1),this.scene.add(r);const o=new lt(s,a.clone());o.material.opacity=.3,o.rotation.x=-Math.PI/2,o.position.set(t.x,.7,t.z),this.scene.add(o),this.shockwaves.push({ring:r,ring2:o,life:1.2,maxLife:1.2,radius:e,color:i}),this.dust(t,e*.28,Math.round(40*this.settings.particleCount),11838604)}beam(t){const e=new te,i=new Ge({color:t.color,transparent:!0,opacity:.95,blending:ti,depthWrite:!1}),s=new Ge({color:t.secondary??t.color,transparent:!0,opacity:.25,blending:ti,depthWrite:!1,side:Ke}),a=new lt(new ke(1,1,1,10,1,!0),i),r=new lt(new ke(1,1,1,12,1,!0),s);e.add(a,r);const o=new Ws(new vs({map:ch,color:t.color,transparent:!0,opacity:.9,blending:ti,depthWrite:!1}));o.scale.setScalar(10);const l=new qn(t.color,300,140,2);e.add(o,l),this.scene.add(e);const c={group:e,core:a,outer:r,impact:o,light:l,coreMat:i,outerMat:s,start:t.start.clone(),end:t.end.clone(),width:t.width??2.2,life:t.duration??1.2,maxLife:t.duration??1.2,color:t.color,secondary:t.secondary,sparkTimer:0,damageTick:0,updateStart:t.updateStart||null};return this.beams.push(c),c}updateBeam(t,e,i){t.updateStart&&t.updateStart(t.start);const s=this.tmp.subVectors(t.end,t.start),a=Math.max(.1,s.length());s.normalize();const r=new R().addVectors(t.start,t.end).multiplyScalar(.5);t.group.position.copy(r),t.group.quaternion.setFromUnitVectors(new R(0,1,0),s);const o=1+Math.sin(performance.now()*.04)*.18;t.core.scale.set(t.width*.55*o,a,t.width*.55*o),t.outer.scale.set(t.width*1.5*o,a,t.width*1.5*o),t.impact.position.copy(t.end).sub(r),t.impact.scale.setScalar((t.width*4+Math.sin(performance.now()*.05)*2)*o),t.light.position.copy(t.impact.position),t.light.intensity=200+Math.random()*120;const l=t.life/t.maxLife;return t.coreMat.opacity=Math.min(1,l*3)*.95,t.outerMat.opacity=Math.min(.4,l*2)*.35,t.impact.material.opacity=Math.min(1,l*4)*.9,t.life-=e,t.sparkTimer-=e,t.sparkTimer<=0&&t.life>0&&(t.sparkTimer=.06,this.sparks(t.end,3,t.color,16)),t.life<=0?(this.scene.remove(t.group),t.core.geometry.dispose(),t.outer.geometry.dispose(),t.coreMat.dispose(),t.outerMat.dispose(),t.impact.material.dispose(),!1):!0}update(t,e){this.additive.update(t),this.normal.update(t),this.debris.update(t);for(let i=this.beams.length-1;i>=0;i--)this.updateBeam(this.beams[i],t,e)||this.beams.splice(i,1);for(let i=this.shockwaves.length-1;i>=0;i--){const s=this.shockwaves[i];s.life-=t;const a=1-s.life/s.maxLife,r=1+a*s.radius;s.ring.scale.setScalar(r),s.ring2.scale.setScalar(r*.92),s.ring.material.opacity=(1-a)*.7,s.ring2.material.opacity=(1-a)*.25,s.life<=0&&(this.scene.remove(s.ring,s.ring2),s.ring.geometry.dispose(),s.ring.material.dispose(),s.ring2.material.dispose(),this.shockwaves.splice(i,1))}for(let i=this.flashes.length-1;i>=0;i--){const s=this.flashes[i];s.life-=t;const a=s.life/s.maxLife;s.sprite.scale.setScalar(8*s.power*(1+(1-a)*1.8)),s.sprite.material.opacity=a*.95,s.light.intensity=220*s.power*a,s.life<=0&&(this.scene.remove(s.sprite,s.light),s.sprite.material.dispose(),this.flashes.splice(i,1))}this.rain.update(t,e)}clear(){this.additive.clear(),this.normal.clear(),this.debris.clear();for(const t of this.beams)this.scene.remove(t.group),t.core.geometry.dispose(),t.outer.geometry.dispose(),t.coreMat.dispose(),t.outerMat.dispose(),t.impact.material.dispose();this.beams.length=0;for(const t of this.shockwaves)this.scene.remove(t.ring,t.ring2),t.ring.geometry.dispose(),t.ring.material.dispose(),t.ring2.material.dispose();this.shockwaves.length=0;for(const t of this.flashes)this.scene.remove(t.sprite,t.light),t.sprite.material.dispose();this.flashes.length=0,this.rain.clear()}}class kx{constructor(t,e){this.scene=t,this.max=e,this.items=[],this.geo=new ie(1,1,1),this.materials=[new jt({color:9078141,roughness:.9}),new jt({color:6973024,roughness:.95}),new jt({color:5065286,roughness:.9}),new jt({color:10919052,roughness:.92}),new jt({color:3815998,roughness:.7,metalness:.3}),new jt({color:8149824,roughness:.9})],this.meshes=[];for(let i=0;i<e;i++){const s=new lt(this.geo,this.materials[i%this.materials.length]);s.visible=!1,s.castShadow=!0,s.receiveShadow=!0,t.add(s),this.meshes.push(s)}this.cursor=0}spawn(t,e,i,s={}){const a=this.meshes[this.cursor];this.cursor=(this.cursor+1)%this.max;const r={mesh:a,size:e,life:s.life??20,vx:i?.x||0,vy:i?.y||0,vz:i?.z||0,ax:(Math.random()-.5)*(s.spin??5),ay:(Math.random()-.5)*(s.spin??5),az:(Math.random()-.5)*(s.spin??5),settled:!1,active:!0,bounces:0};if(a.material=s.material||this.materials[Math.floor(Math.random()*this.materials.length)],a.scale.set(e.x,e.y,e.z),a.position.copy(t),a.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),a.visible=!0,this.items.push(r),this.items.length>this.max){const o=this.items.shift();o.mesh.visible=!1,o.active=!1}return r}update(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];if(!i.active){this.items.splice(e,1);continue}if(i.life-=t,!i.settled){i.vy-=48*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.ax*t,i.mesh.rotation.y+=i.ay*t,i.mesh.rotation.z+=i.az*t;const s=Math.max(i.size.x,i.size.y,i.size.z)*.3;i.mesh.position.y<s&&(i.mesh.position.y=s,i.vy*=-.28,i.vx*=.68,i.vz*=.68,i.ax*=.7,i.ay*=.7,i.az*=.7,i.bounces++,(Math.abs(i.vy)<2||i.bounces>4)&&(i.vy=0,i.vx*=.4,i.vz*=.4,i.ax*=.2,i.ay*=.2,i.az*=.2,i.settled=!0)),Math.abs(i.vx)+Math.abs(i.vz)<.2&&(i.settled=!0)}i.life<=0&&(i.mesh.visible=!1,i.active=!1,this.items.splice(e,1))}}clear(){for(const t of this.items)t.mesh.visible=!1;this.items.length=0}}class Fx{constructor(t,e){this.scene=t,this.settings=e,this.max=1600,this.count=0,this.positions=new Float32Array(this.max*6),this.velocities=new Float32Array(this.max);const i=new Ae;i.setAttribute("position",new ui(this.positions,3));const s=new xr({color:11127016,transparent:!0,opacity:.32,depthWrite:!1});this.lines=new zu(i,s),this.lines.frustumCulled=!1,this.lines.visible=!1,t.add(this.lines),this.geo=i,this.intensity=0,this.wind=0,this.setQuality(e.get("particles"))}setQuality(t){this.max=t==="low"?450:t==="medium"?900:t==="ultra"?2400:1500,this.positions.length<this.max*6&&(this.positions=new Float32Array(this.max*6),this.velocities=new Float32Array(this.max),this.geo.setAttribute("position",new ui(this.positions,3)));for(let e=0;e<this.max;e++)this.velocities[e]||(this.velocities[e]=80+Math.random()*90);this.count=this.max,this.geo.setDrawRange(0,0)}setIntensity(t){this.intensity=t==="storm"?1:t==="rain"?.62:0,this.lines.visible=this.intensity>0,this.lines.material.opacity=t==="storm"?.42:.3,this.wind=t==="storm"?22:8}update(t,e){if(!this.intensity)return;const i=Math.floor(this.max*this.intensity),s=420,a=e?e.position.x:0,r=e?e.position.z:0;for(let o=0;o<i;o++){const l=o*6;let c=this.positions[l],h=this.positions[l+1],d=this.positions[l+2];(h<0||h>260||Math.abs(c-a)>s||Math.abs(d-r)>s)&&(c=a+(Math.random()-.5)*s*2,d=r+(Math.random()-.5)*s*2,h=120+Math.random()*140);const u=this.velocities[o];h-=u*t,c+=this.wind*t,this.positions[l]=c,this.positions[l+1]=h,this.positions[l+2]=d,this.positions[l+3]=c-this.wind*.04,this.positions[l+4]=h+3.5,this.positions[l+5]=d}this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,i*2)}clear(){this.lines.visible=!1,this.geo.setDrawRange(0,0)}}const hi={night:{top:264212,horizon:1055536,bottom:197898,sun:11126015,fog:660258,ambient:1778488,hemiSky:2374236,hemiGround:526864,sunInt:.22,hemiInt:.45,exposure:1,night:1,fogDensity:9e-4,cloud:1778742},dawn:{top:2308446,horizon:16747096,bottom:3877420,sun:16753256,fog:7035484,ambient:4471884,hemiSky:5925512,hemiGround:2759704,sunInt:1.25,hemiInt:.7,exposure:1.06,night:.42,fogDensity:75e-5,cloud:9071204},day:{top:3042484,horizon:11455456,bottom:6714749,sun:16773848,fog:10201526,ambient:6252916,hemiSky:9417944,hemiGround:4473406,sunInt:2.15,hemiInt:.95,exposure:1.02,night:0,fogDensity:5e-4,cloud:14213866},dusk:{top:1846094,horizon:15759954,bottom:3812404,sun:16756867,fog:7299176,ambient:4997192,hemiSky:7043738,hemiGround:2892324,sunInt:1.35,hemiInt:.8,exposure:1.08,night:.55,fogDensity:75e-5,cloud:9071208}};function Wn(n,t,e){return n+(t-n)*e}function Je(n,t,e){const i=new Yt(n),s=new Yt(t);return i.lerp(s,e),i.getHex()}function Ox(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),i=()=>Math.random();for(let a=0;a<38;a++){const r=40+i()*176,o=70+i()*116,l=18+i()*55,c=e.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,"rgba(255,255,255,0.5)"),c.addColorStop(.55,"rgba(255,255,255,0.18)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(r,o,l,0,Math.PI*2),e.fill()}const s=new wi(t);return s.colorSpace=Ce,s}const Bx=`
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,zx=`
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
}`;class Hx{constructor(t,e,i){this.scene=t,this.settings=e,this.effects=i,this.city=null,this.hour=19.2,this.targetHour=19.2,this.weather="clear",this.targetWeather="clear",this.timeSpeed=0,this.autoCycle=!1,this.renderer=null,this.current={...hi.dusk},this.target={...hi.dusk},this.map=null,this.mapTint=null,this.fogDensity=.0012,this.targetFog=.0012,this.flash=0,this.lightningTimer=4,this.lightning=null,this.clouds=[],this.moonSprite=null,this.sunSprite=null,this.skyMat=new gn({uniforms:{topColor:{value:new Yt(hi.dusk.top)},horizonColor:{value:new Yt(hi.dusk.horizon)},bottomColor:{value:new Yt(hi.dusk.bottom)},sunColor:{value:new Yt(hi.dusk.sun)},sunDir:{value:new R(.4,.3,-.8)},flash:{value:0}},vertexShader:Bx,fragmentShader:zx,side:Mi,depthWrite:!1,fog:!1}),this.sky=new lt(new Li(3e3,32,20),this.skyMat),this.sky.frustumCulled=!1,t.add(this.sky),this.hemi=new Pf(hi.dusk.hemiSky,hi.dusk.hemiGround,hi.dusk.hemiInt),t.add(this.hemi),this.ambient=new If(hi.dusk.ambient,.55),t.add(this.ambient),this.sun=new ja(hi.dusk.sun,hi.dusk.sunInt),this.sun.castShadow=e.get("shadows"),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-260,this.sun.shadow.camera.right=260,this.sun.shadow.camera.top=260,this.sun.shadow.camera.bottom=-260,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=1200,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=1.2,this.sun.position.set(300,500,200),this.sun.target.position.set(0,0,0),t.add(this.sun,this.sun.target),this.fill=new ja(10467032,.38),this.fill.position.set(-220,320,380),this.fill.target.position.set(0,40,0),t.add(this.fill,this.fill.target),this.lightningLight=new ja(14543615,0),this.lightningLight.position.set(-200,500,100),t.add(this.lightningLight);const s=new Ae,a=new Float32Array(900*3);for(let l=0;l<900;l++){const c=Math.random()*Math.PI*2,h=Math.random()*.85+.1,d=Math.sqrt(1-h*h);a[l*3]=Math.cos(c)*d*2600,a[l*3+1]=h*2600,a[l*3+2]=Math.sin(c)*d*2600}s.setAttribute("position",new ui(a,3)),this.stars=new Tl(s,new El({color:13491455,size:3.2,transparent:!0,opacity:0,sizeAttenuation:!0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const r=this.makeGlowTexture();this.sunSprite=new Ws(new vs({map:r,color:16770736,transparent:!0,opacity:.9,blending:ti,depthWrite:!1,fog:!1})),this.sunSprite.scale.setScalar(260),t.add(this.sunSprite),this.moonSprite=new Ws(new vs({map:r,color:14214399,transparent:!0,opacity:.8,blending:ti,depthWrite:!1,fog:!1})),this.moonSprite.scale.setScalar(150),t.add(this.moonSprite);const o=Ox();for(let l=0;l<16;l++){const c=new vs({map:o,color:9071204,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),h=new Ws(c),d=Math.random()*Math.PI*2,u=500+Math.random()*1400;h.position.set(Math.cos(d)*u,260+Math.random()*260,Math.sin(d)*u);const f=420+Math.random()*620;h.scale.set(f,f*.42,1),h.userData.speed=2+Math.random()*5,t.add(h),this.clouds.push(h)}this.scene.fog=new bl(hi.dusk.fog,this.fogDensity),this.lightningGroup=new te,this.lightningGroup.visible=!1,t.add(this.lightningGroup),this.lightningLife=0,this.applyHour(19.2,!0),this.setWeather("clear",!0)}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.15,"rgba(255,255,255,0.95)"),i.addColorStop(.4,"rgba(255,255,255,0.32)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new wi(t);return s.colorSpace=Ce,s}attachCity(t){this.city=t,this.applyCityState()}attachRenderer(t){this.renderer=t}setMapTheme(t){this.map=t||null,this.mapTint=t?{fog:t.fog,horizon:t.sky??t.fog,top:t.skyTop??t.sky??t.fog,ambient:t.accent,hemiSky:t.accent,ground:t.ground}:null,this.applyHour(this.hour,!1)}snapAtmosphere(){this.applyHour(this.hour,!0),this.fogDensity=this.targetFog,this.applyCityState(),this.applyAtmosphereNow()}applyAtmosphereNow(){const t=this.current;this.skyMat.uniforms.topColor.value.setHex(t.top),this.skyMat.uniforms.horizonColor.value.setHex(t.horizon),this.skyMat.uniforms.bottomColor.value.setHex(t.bottom),this.skyMat.uniforms.sunColor.value.setHex(t.sun),this.scene.fog.color.setHex(t.fog),this.scene.fog.density=this.fogDensity}setShadows(t){this.sun.castShadow=t,this.renderer&&(this.renderer.shadowMap.enabled=t,this.renderer.shadowMap.needsUpdate=!0)}setTimePreset(t){const e={night:.5,sunrise:6.2,dawn:6.2,day:12,noon:12,sunset:18.4,dusk:18.4};e[t]!==void 0&&this.setHour(e[t])}setHour(t){this.targetHour=(t%24+24)%24,this.hour=this.targetHour,this.applyHour(this.targetHour,!1)}samplePalette(t){const e=[[0,"night"],[5,"night"],[6.2,"dawn"],[8.5,"day"],[16.5,"day"],[18.4,"dusk"],[20,"night"],[24,"night"]];for(let i=0;i<e.length-1;i++){const[s,a]=e[i],[r,o]=e[i+1];if(t>=s&&t<=r){const l=(t-s)/Math.max(1e-4,r-s),c=hi[a],h=hi[o];return{top:Je(c.top,h.top,l),horizon:Je(c.horizon,h.horizon,l),bottom:Je(c.bottom,h.bottom,l),sun:Je(c.sun,h.sun,l),fog:Je(c.fog,h.fog,l),ambient:Je(c.ambient,h.ambient,l),hemiSky:Je(c.hemiSky,h.hemiSky,l),hemiGround:Je(c.hemiGround,h.hemiGround,l),sunInt:Wn(c.sunInt,h.sunInt,l),hemiInt:Wn(c.hemiInt,h.hemiInt,l),exposure:Wn(c.exposure,h.exposure,l),night:Wn(c.night,h.night,l),fogDensity:Wn(c.fogDensity,h.fogDensity,l),cloud:Je(c.cloud,h.cloud,l)}}}return{...hi.night}}applyHour(t,e=!1){this.hour=t;const i=this.samplePalette(t);this.mapTint&&(i.fog=Je(i.fog,this.mapTint.fog,.58),i.horizon=Je(i.horizon,this.mapTint.horizon,.42),i.top=Je(i.top,this.mapTint.top,.45),i.hemiSky=Je(i.hemiSky,this.mapTint.hemiSky,.3),i.ambient=Je(i.ambient,this.mapTint.ambient,.16),i.bottom=Je(i.bottom,this.mapTint.ground,.2),this.map?.id==="arctic"?(i.hemiInt*=1.4,i.ambient=Je(i.ambient,3828362,.34),i.exposure*=1.1):this.map?.id==="hollow"&&(i.hemiInt*=1.22,i.exposure*=1.05)),this.target=i,e&&(this.current={...i});const s=(t-6)/12*Math.PI;this.sunDir=new R(Math.cos(s)*.8,Math.sin(s),.35).normalize(),this.moonDir=this.sunDir.clone().multiplyScalar(-1),this.applyCityState()}applyCityState(){if(!this.city)return;const t=this.current.night??0;this.city.setNight(t),this.city.setFog(this.current.fog,this.fogDensity)}setWeather(t,e=!1){this.weather=t,this.targetWeather=t,this.effects&&this.effects.rain.setIntensity(t),t==="clear"&&(this.targetFog=this.current.fogDensity*.7),t==="rain"&&(this.targetFog=Math.max(7e-4,this.current.fogDensity*.95)),t==="storm"&&(this.targetFog=Math.max(.0011,this.current.fogDensity*1.25)),t==="fog"&&(this.targetFog=Math.max(.004,this.current.fogDensity*4.5)),e&&(this.fogDensity=this.targetFog),this.city&&this.city.setWetness(t==="rain"||t==="storm")}update(t,e){this.autoCycle&&(this.hour=(this.hour+t*.012)%24,this.applyHour(this.hour));const i=1-Math.exp(-t*1.2),s=this.current,a=this.target;for(const c of["sunInt","hemiInt","exposure","night","fogDensity"])s[c]=Wn(s[c],a[c],i);for(const c of["top","horizon","bottom","sun","fog","ambient","hemiSky","hemiGround","cloud"])s[c]=Je(s[c],a[c],i);this.fogDensity=Wn(this.fogDensity,this.targetFog,i),this.skyMat.uniforms.topColor.value.setHex(s.top),this.skyMat.uniforms.horizonColor.value.setHex(s.horizon),this.skyMat.uniforms.bottomColor.value.setHex(s.bottom),this.skyMat.uniforms.sunColor.value.setHex(s.sun),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.flash.value=this.flash;const r=Math.max(0,this.sunDir.y),o=s.night,l=this.weather==="storm"?.58:this.weather==="rain"?.78:this.weather==="fog"?.68:1;this.sun.position.copy(this.sunDir).multiplyScalar(600),this.sun.intensity=s.sunInt*l,this.sun.color.setHex(s.sun),this.hemi.intensity=s.hemiInt*(1.05+r*.25),this.hemi.color.setHex(s.hemiSky),this.hemi.groundColor.setHex(s.hemiGround),this.ambient.color.setHex(s.ambient),this.ambient.intensity=.5+o*.4,this.fill.intensity=(.42+o*.26)*l,this.fill.color.setHex(this.weather==="storm"?11125992:s.hemiSky),this.stars.material.opacity=Math.max(0,o-.15)*.9,this.stars.visible=this.stars.material.opacity>.02,this.sunSprite.position.copy(this.sunDir).multiplyScalar(2400),this.sunSprite.material.color.setHex(s.sun),this.sunSprite.material.opacity=Math.max(0,.85-o*.6)*(this.weather==="clear"?1:.3),this.moonSprite.position.copy(this.moonDir).multiplyScalar(2400),this.moonSprite.material.opacity=Math.max(0,o*.9-.05),this.scene.fog.color.setHex(s.fog),this.scene.fog.density=this.fogDensity,this.renderer&&(this.renderer.toneMappingExposure=s.exposure),this.applyCityState();for(const c of this.clouds)c.position.x+=c.userData.speed*t*(this.weather==="storm"?3:1),c.position.x>1900&&(c.position.x=-1900),c.material.color.setHex(s.cloud),c.material.opacity=(this.weather==="fog"?.2:this.weather==="storm"?.55:.32)*(.6+o*.4);if(this.weather==="storm"&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.triggerLightning(e),this.lightningTimer=2.2+Math.random()*5.5)),this.lightningLife>0){this.lightningLife-=t;const c=Math.max(0,this.lightningLife/.35);this.flash=c*.35,this.lightningLight.intensity=c*3.5,this.lightningGroup.visible=c>0,this.lightningLife<=0&&(this.lightningGroup.visible=!1,this.flash=0)}else this.lightningLight.intensity=0,this.flash=0}triggerLightning(t){const e=t?t.position.x:0,i=t?t.position.z:0,s=e+(Math.random()-.5)*500,a=i+(Math.random()-.5)*500;for(;this.lightningGroup.children.length;)this.lightningGroup.remove(this.lightningGroup.children[0]);const r=[];let o=s,l=500,c=a;for(let u=0;u<14;u++)r.push(new R(o,l,c)),o+=(Math.random()-.5)*35,l-=32+Math.random()*12,c+=(Math.random()-.5)*35;const h=new Ae().setFromPoints(r),d=new wl(h,new xr({color:13625087,transparent:!0,opacity:.95,blending:ti,depthWrite:!1}));this.lightningGroup.add(d),this.lightningGroup.visible=!0,this.lightningLife=.35,this.lightningLight.position.set(s,400,a),this.onThunder&&this.onThunder()}dispose(){this.scene.remove(this.sky,this.hemi,this.ambient,this.sun,this.sun.target,this.fill,this.fill.target,this.lightningLight,this.stars,this.sunSprite,this.moonSprite,this.lightningGroup);for(const t of this.clouds)this.scene.remove(t),t.material.dispose();this.sky.geometry.dispose(),this.skyMat.dispose()}}const Ul=[{id:"hongkong",name:"Hong Kong",short:"HONG KONG",region:"NEON RUINS",tagline:"A drowning metropolis beneath a storm of titans.",description:"Dense skyscrapers, harbor cranes and neon avenues. The classic MonsterVerse kill box.",weather:"storm",time:"sunset",accent:14136426,ground:2829616,fog:7299176,sky:15759954,skyTop:1846094},{id:"hollow",name:"Hollow Earth",short:"HOLLOW EARTH",region:"PRIMORDIAL WILDERNESS",tagline:"A lost world of titanic jungle and crystal light.",description:"Ancient stone temples, glowing crystal spires and a primordial canopy beneath a violet sky.",weather:"clear",time:"day",accent:8257456,ground:2702122,fog:5929576,sky:6982266,skyTop:2366016},{id:"arctic",name:"Arctic Outpost",short:"ARCTIC",region:"FROZEN FRONTIER",tagline:"The end of the world, lit by aurora and reactor fire.",description:"A frozen research outpost, shattered ice shelf and aurora-lit titan graveyard.",weather:"clear",time:"night",accent:9427199,ground:12113120,fog:10471644,sky:3107466,skyTop:530995}],Gx=Object.fromEntries(Ul.map(n=>[n.id,n]));function $s(n){return Gx[n]||Ul[0]}const Qe=Math.PI*2,de=(()=>{let n=1337;return()=>(n=n*1664525+1013904223>>>0)/4294967296})();function Wi(n,t=0,e=0,i=0,s=0,a=0,r=0){const o=new te;return o.position.set(t,e,i),o.rotation.set(s,a,r),n.add(o),o}function Ne(n,t,e,i=0,s=0,a=0,r=0,o=0,l=0){const c=new lt(t,e);return c.position.set(i,s,a),c.rotation.set(r,o,l),c.castShadow=!0,c.receiveShadow=!0,n.add(c),c}function Va(n,t,e){return new ie(n,t,e)}function dh(n,t,e,i=8){return new ke(n,t,e,i)}function uh(n,t,e=8){return new Ki(n,t,e)}function Vx(n,t,e,i,s,a,r,o,l=14,c=10){return Ne(n,new Li(1,l,c),t,e,i,s,0,0,0).scale.set(a,r,o)}function lo(n,t,e,i,s,a,r,o=0){const l=Wi(n,e,i,s,0,0,o),c=Ne(l,new Ki(a,r,5),t,0,r/2,0);return c.scale.z=.7,l}function Nn(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function Wx(){const n=Nn(512,512),t=n.getContext("2d");t.fillStyle="#2b2d30",t.fillRect(0,0,512,512);for(let i=0;i<9e3;i++){const s=30+Math.random()*40;t.fillStyle=`rgba(${s},${s},${s+2},${.2+Math.random()*.4})`,t.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}for(let i=0;i<18;i++){t.strokeStyle="rgba(12,12,14,0.55)",t.lineWidth=1+Math.random()*2;let s=Math.random()*512,a=Math.random()*512;t.beginPath(),t.moveTo(s,a);for(let r=0;r<5;r++)s+=(Math.random()-.5)*50,a+=(Math.random()-.5)*50,t.lineTo(s,a);t.stroke()}const e=new wi(n);return e.colorSpace=Ce,e.wrapS=e.wrapT=Hi,e.repeat.set(18,18),e}function Xx(){const n=Nn(256,256),t=n.getContext("2d");t.fillStyle="#6d6c68",t.fillRect(0,0,256,256);for(let i=0;i<4e3;i++){const s=70+Math.random()*70;t.fillStyle=`rgba(${s},${s},${s-3},0.25)`,t.fillRect(Math.random()*256,Math.random()*256,1,1)}t.strokeStyle="rgba(40,40,38,0.35)",t.lineWidth=1;for(let i=0;i<6;i++)t.beginPath(),t.moveTo(i*42,0),t.lineTo(i*42,256),t.stroke();const e=new wi(n);return e.colorSpace=Ce,e.wrapS=e.wrapT=Hi,e.repeat.set(5,5),e}function qx(n){const i=Nn(128,256),s=Nn(128,256),a=i.getContext("2d"),r=s.getContext("2d"),o=(()=>{let x=n*99991;return()=>(x=x*1664525+1013904223>>>0)/4294967296})(),l=[["#2b3038","#3a414c","#6f7885"],["#4a443c","#5b5348","#8b7d68"],["#34302f","#45403d","#76675b"],["#26343c","#33454f","#6e8790"],["#3c2f35","#4c3b43","#8c6c78"],["#30383a","#3d4749","#6e807f"]],c=l[Math.floor(o()*l.length)];a.fillStyle=c[0],a.fillRect(0,0,128,256),r.fillStyle="#000",r.fillRect(0,0,128,256);const h=5+Math.floor(o()*4),d=12+Math.floor(o()*8),u=7,f=5,g=(128-u*2)/h,M=(256-f*2)/d;for(let x=0;x<d;x++)for(let _=0;_<h;_++){const y=u+_*g+g*.14,S=f+x*M+M*.16,T=g*.72,v=M*.62,E=o()>.42,D=o()>.5?c[1]:c[2];if(a.fillStyle=D,a.fillRect(y,S,T,v),a.fillStyle="rgba(255,255,255,0.06)",a.fillRect(y+1,S+1,T*.4,v*.3),E){const C=o()>.32;r.fillStyle=C?`rgba(255,${190+o()*40},${110+o()*60},${.55+o()*.4})`:`rgba(${120+o()*60},${210+o()*40},255,${.5+o()*.4})`,r.fillRect(y,S,T,v),r.fillStyle="rgba(0,0,0,0.25)",r.fillRect(y+T*.5,S,1,v)}o()>.9&&(a.fillStyle="rgba(20,20,22,0.7)",a.fillRect(y-2,S+v+1,T+4,2))}if(o()>.5){a.fillStyle="rgba(0,0,0,0.25)";for(let x=0;x<h;x++)a.fillRect(u+x*g,0,1.5,256)}const m=new wi(i);m.colorSpace=Ce,m.wrapS=m.wrapT=Hi;const p=new wi(s);return p.colorSpace=Ce,p.wrapS=p.wrapT=Hi,{map:m,emissive:p,palette:c}}function Yx(){const n=Nn(128,128),t=n.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(18,16,14,0.92)",t.lineWidth=1.4;for(let i=0;i<7;i++){let s=64+(Math.random()-.5)*20,a=64+(Math.random()-.5)*20;t.beginPath(),t.moveTo(s,a);for(let r=0;r<7;r++)s+=(Math.random()-.5)*22,a+=(Math.random()-.5)*22,t.lineTo(s,a),Math.random()>.6&&t.moveTo(s,a);t.stroke()}const e=new wi(n);return e.colorSpace=Ce,e}function $x(n,t){const e=Nn(256,64),i=e.getContext("2d");i.clearRect(0,0,256,64),i.font='bold 40px "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor=t,i.shadowBlur=18,i.fillStyle=t,i.fillText(n,128,32),i.shadowBlur=0,i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=1.5,i.strokeText(n,128,32);const s=new wi(e);return s.colorSpace=Ce,s}function Kx(){const n=Nn(512,160),t=n.getContext("2d");t.clearRect(0,0,512,160);for(let i=0;i<46;i++){const s=Math.random()*512,a=8+Math.random()*34,r=60+Math.random()*100,o=t.createLinearGradient(0,160-r,0,160),l=150+Math.random()*70;o.addColorStop(0,`hsla(${l}, 90%, 70%, 0)`),o.addColorStop(.35,`hsla(${l}, 95%, 62%, ${.18+Math.random()*.2})`),o.addColorStop(.8,`hsla(${l+30}, 90%, 60%, ${.08+Math.random()*.12})`),o.addColorStop(1,`hsla(${l+60}, 90%, 55%, 0)`),t.fillStyle=o,t.fillRect(s,160-r,a,r)}const e=new wi(n);return e.colorSpace=Ce,e.wrapS=e.wrapT=Hi,e}function Zx(){const n=Nn(256,256),t=n.getContext("2d"),e=t.createImageData(256,256);for(let s=0;s<e.data.length;s+=4){const a=120+Math.random()*60;e.data[s]=a,e.data[s+1]=a,e.data[s+2]=255,e.data[s+3]=255}t.putImageData(e,0,0);const i=new wi(n);return i.wrapS=i.wrapT=Hi,i.repeat.set(24,24),i}class Wa{constructor(t,e,i,s){this.city=t,this.x=e,this.z=i,this.width=s.width,this.depth=s.depth,this.height=s.height,this.halfW=s.width/2,this.halfD=s.depth/2,this.style=s.style,this.maxHp=s.hp,this.hp=s.hp,this.sectionCount=s.sections,this.sectionHeight=s.height/s.sections,this.sections=[],this.destroyed=!1,this.burning=0,this.smokeTimer=0,this.group=new te,this.group.position.set(e,0,i),t.group.add(this.group),this.box=new Es,this.updateBox(),this.build(s)}build(t){const{width:e,depth:i,height:s,style:a}=t,r=this.city,o=a==="temple"||a==="ice";let l;if(o){const m=a==="temple"?r.templeMat:r.iceMat;l=m.clone(),l.map=m.map.clone(),l.map.needsUpdate=!0,l.map.repeat.set(Math.max(1,e/12),Math.max(1,s/12)),a==="temple"&&l.color.offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.08),this.themed=!0}else{const m=r.windowTextures[Math.floor(Math.random()*r.windowTextures.length)],p=m.map.clone(),x=m.emissive.clone();p.needsUpdate=!0,x.needsUpdate=!0,p.repeat.set(Math.max(1,e/7),Math.max(2,s/9)),x.repeat.copy(p.repeat),l=new jt({map:p,emissiveMap:x,emissive:16777215,emissiveIntensity:0,color:16777215,roughness:a==="glass"?.26:.72,metalness:a==="glass"?.42:.08,side:mn}),r.windowMaterials.push(l)}this.material=l;const c=r.concreteMat,h=new lt(new ie(e+3,2,i+3),c);h.position.y=1,h.castShadow=!0,h.receiveShadow=!0,this.group.add(h);const d=this.sectionCount;let u=e,f=i;for(let m=0;m<d;m++){const p=this.sectionHeight,x=2+m*p+p/2,_=new lt(r.boxGeo,l);_.position.set(0,x,0),_.scale.set(u,p,f),_.castShadow=!0,_.receiveShadow=!0,this.group.add(_);const y=this.maxHp/d*1.18;if(this.sections.push({mesh:_,hp:y,maxHp:y,y:x,height:p,width:u,depth:f,destroyed:!1,cracks:[]}),m>0){const S=new lt(new ie(u+.4,.5,f+.4),r.darkConcreteMat);S.position.y=x-p/2,S.castShadow=!1,S.receiveShadow=!0,this.group.add(S),this.sections[m].band=S}u*=.965,f*=.965}const g=2+s;this.roof=new te,this.roof.position.y=g,this.group.add(this.roof);const M=r.darkConcreteMat;if(a==="temple"){let m=e*.82,p=i*.82;for(let _=0;_<3;_++){const y=new lt(new ie(m,2.4,p),l);y.position.y=1.2+_*2.3,y.castShadow=!0,y.receiveShadow=!0,this.roof.add(y),m*=.72,p*=.72}const x=new lt(new Ki(1.3+Math.random()*1.4,7+Math.random()*10,5),r.crystalMat);x.position.y=10,x.castShadow=!0,this.roof.add(x),this.crownShard=x}else if(a==="ice"){const m=new lt(new ke(.22,.35,12+Math.random()*10,6),r.metalMat);m.position.set((Math.random()-.5)*e*.35,8,(Math.random()-.5)*i*.35),m.castShadow=!0,this.roof.add(m);const p=new lt(new Li(.7,7,5),r.crystalMat);p.position.copy(m.position),p.position.y+=m.geometry.parameters.height/2+.6,this.roof.add(p);const x=new lt(new ie(e*.4,.35,i*.24),r.metalMat);x.position.set(0,.4,0),x.rotation.z=.22,x.castShadow=!0,this.roof.add(x)}else{const m=new lt(new ke(e*.13,e*.13,4,10),M);m.position.set((Math.random()-.5)*e*.35,2,(Math.random()-.5)*i*.35),m.castShadow=!0,this.roof.add(m);const p=new lt(new ie(3,2,3),M);if(p.position.set((Math.random()-.5)*e*.5,1,(Math.random()-.5)*i*.5),p.castShadow=!0,this.roof.add(p),Math.random()>.35){const x=new lt(new ke(.18,.25,10+Math.random()*18,5),r.metalMat);x.position.set((Math.random()-.5)*e*.4,10,(Math.random()-.5)*i*.4),x.castShadow=!0,this.roof.add(x);const _=new lt(new Li(.55,6,5),r.redGlowMat);_.position.copy(x.position),_.position.y+=x.geometry.parameters.height/2,this.roof.add(_)}}if(o||a==="commercial"||Math.random()>.55){const m=a==="temple",p=a==="ice",x=m?["HOLLOW","PRIME","ANCIENT","TITAN","ECHO"]:p?["MONARCH","OUTPOST","SECTOR 7","ARCTIC","REACTOR"]:["九龍","HONG KONG","MONSTER","NIGHT MARKET","KAIJU","九龙城","APEX","TITAN"],_=m?["#7dffb0","#a8ffd8","#5fe8c0","#d8ffe8"]:p?["#8fd8ff","#cfefff","#6fb8e8","#d8f4ff"]:["#ff3b5c","#ffb23b","#3bffe8","#ff5cf0","#8dff5c"],y=x[Math.floor(Math.random()*x.length)],S=_[Math.floor(Math.random()*_.length)],T=$x(y,S),v=new lt(new je(m?16:12,m?4:3),new Ge({map:T,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ke}));v.position.set((Math.random()-.5)*e*.5,6+Math.random()*Math.max(4,s*.5),i/2+.15),this.group.add(v),this.neon=v,this.neonBaseOpacity=.95}if(s>90&&a!=="temple"&&a!=="ice"){const m=new lt(new Li(.8,6,5),r.redGlowMat);m.position.set(0,2+s+1.5,0),this.group.add(m),this.warningLight=m}this.updateBox()}updateBox(){this.box.min.set(this.x-this.halfW,0,this.z-this.halfD),this.box.max.set(this.x+this.halfW,this.height,this.z+this.halfD)}addCrack(t){if(!t||t.destroyed||t.cracks.length>=3)return;const e=new Ge({map:this.city.crackTex,transparent:!0,opacity:.72,depthWrite:!1,color:1118481,side:Ke,polygonOffset:!0,polygonOffsetFactor:-1}),i=new je(t.width*(.5+Math.random()*.4),t.height*(.45+Math.random()*.4)),s=new lt(i,e);Math.random()>.5?(s.position.set(t.width/2+.06,0,(Math.random()-.5)*t.depth*.5),s.rotation.y=Math.PI/2):s.position.set((Math.random()-.5)*t.width*.5,0,t.depth/2+.06),s.position.y=0,t.mesh.add(s),t.cracks.push(s)}damage(t,e,i={}){if(this.destroyed||t<=0)return 0;this.hp-=t;const s=this.sections.filter(o=>!o.destroyed);if(!s.length)return this.collapseFrom(0),t;let a=s[s.length-1];if(e){const o=e.y,l=s.find(c=>o>=c.y-c.height/2&&o<=c.y+c.height/2);l&&(a=l)}a.hp-=t,this.addCrack(a);const r=this.city;if(Math.random()<.8){const o=new R(this.x+(Math.random()-.5)*this.width*.9,a.y+(Math.random()-.5)*a.height,this.z+this.depth/2+.5);r.effects.glass(o,Math.floor(5+t*.18)),Math.random()<.4&&r.audio.glass()}if(Math.random()<.45&&r.effects.dust(new R(this.x+(Math.random()-.5)*this.width,a.y,this.z+this.depth/2),3,6,9406331),this.hp<this.maxHp*.55&&(this.burning=Math.max(this.burning,3)),a.hp<=0||this.hp<=0){const o=this.sections.indexOf(a);this.collapseFrom(o)}return t}collapseFrom(t){if(this.destroyed)return;const e=this.city,i=this.sections;t=Math.max(0,Math.min(t,i.length-1));let s=!1;for(let r=t;r<i.length;r++){const o=i[r];if(o.destroyed)continue;s=!0,o.destroyed=!0,o.mesh.visible=!1,o.band&&(o.band.visible=!1);const l=Math.max(2,Math.floor(3*e.settings.destructionScale));for(let c=0;c<l;c++){const h=new R(o.width*(.15+Math.random()*.28),Math.max(1.5,o.height*(.18+Math.random()*.3)),o.depth*(.15+Math.random()*.28)),d=new R(this.x+(Math.random()-.5)*o.width*.9,o.y+(Math.random()-.5)*o.height,this.z+(Math.random()-.5)*o.depth*.9);e.effects.debris.spawn(d,h,{x:(Math.random()-.5)*28,y:4+Math.random()*18,z:(Math.random()-.5)*28},{spin:4,life:18+Math.random()*14})}e.effects.dust(new R(this.x,Math.max(2,o.y-o.height/2),this.z),o.width*.45,24,10129280),e.effects.smoke(new R(this.x,o.y,this.z),8,5590084);for(let c=0;c<5;c++){const h=new lt(new ke(.08,.08,4+Math.random()*5,4),e.metalMat);h.position.set(this.x+(Math.random()-.5)*o.width,o.y-o.height/2,this.z+(Math.random()-.5)*o.depth),h.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),e.group.add(h)}}if(!s)return;const a=i.filter(r=>!r.destroyed);if(this.height=a.length?Math.max(2,a[a.length-1].y+a[a.length-1].height/2):0,this.updateBox(),this.height<4){this.destroyed=!0,this.burning=8;for(let r=0;r<8;r++){const o=new R(3+Math.random()*8,1+Math.random()*3,3+Math.random()*8);e.effects.debris.spawn(new R(this.x+(Math.random()-.5)*this.width,2,this.z+(Math.random()-.5)*this.depth),o,{x:0,y:2,z:0},{life:60,spin:.5})}}e.effects.shakeCamera(.4,.8),e.audio.explosion(.9),e.destructionCount++,e.onDestruction?.(this)}update(t){if(this.burning>0&&(this.burning-=t,this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=.35+Math.random()*.5;const e=4+Math.random()*Math.max(4,this.height);this.city.effects.fire(new R(this.x+(Math.random()-.5)*this.width,e,this.z+(Math.random()-.5)*this.depth),3,16742958,2.2),this.city.effects.smoke(new R(this.x+(Math.random()-.5)*this.width,e+3,this.z+(Math.random()-.5)*this.depth),4,3814448)}if(this.warningLight){const e=(performance.now()*.001+this.x)%2<.25;this.warningLight.visible=e}if(this.neon){const e=Math.sin(performance.now()*.002+this.z)>.96?.2:1;this.neon.material.opacity=(.4+this.city.night*.6)*e}}}class fh{constructor(t,e){this.city=t,this.road=e.road,this.axis=e.axis,this.lane=e.lane,this.dir=e.dir,this.speed=e.speed,this.pos=e.pos,this.type=e.type,this.group=new te,this.wreck=null,this.alive=!0,this.stopped=0,this.crushTimer=0,this.build(),t.group.add(this.group),this.place()}build(){const t=this.city,e=[11811378,3104670,15262422,2237995,14066990,4161367,9190002],i=e[Math.floor(Math.random()*e.length)],s=new jt({color:i,roughness:.35,metalness:.55}),a=t.vehicleDarkMat,r=this.type==="bus"?14:this.type==="truck"?11:7.5,o=this.type==="bus"?3.4:3.2,l=this.type==="bus"?4.2:2.4,c=new lt(new ie(o,l,r),s);c.position.y=1.4+l/2,c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const h=new lt(new ie(o*.9,l*.7,r*.4),a);h.position.set(0,1.4+l+l*.28,-r*.08),h.castShadow=!0,this.group.add(h),this.type==="bus"&&h.scale.set(1,.8,1.7);for(const f of[-1,1])for(const g of[-1,1]){const M=new lt(t.vehicleWheelGeo,a);M.position.set(f*o*.52,1.1,g*r*.3),M.rotation.z=Math.PI/2,M.castShadow=!0,this.group.add(M)}const d=new Ge({color:16773828,toneMapped:!1}),u=new Ge({color:16722474,toneMapped:!1});for(const f of[-1,1]){const g=new lt(new ie(.6,.3,.1),d);g.position.set(f*o*.3,1.8,-r/2-.05),this.group.add(g);const M=new lt(new ie(.5,.25,.1),u);M.position.set(f*o*.3,1.8,r/2+.05),this.group.add(M)}this.headMat=d,this.bodyMat=s,this.len=r,this.width=o}place(){this.axis==="x"?(this.group.position.set(this.pos,0,this.road+this.lane),this.group.rotation.y=this.dir>0?Math.PI/2:-Math.PI/2):(this.group.position.set(this.road+this.lane,0,this.pos),this.group.rotation.y=this.dir>0?0:Math.PI)}crush(t=1,e=null){this.alive&&(this.alive=!1,this.wreck={vx:(e?.x||Math.random()-.5)*22*t,vy:8+Math.random()*16*t,vz:(e?.z||Math.random()-.5)*22*t,ax:(Math.random()-.5)*8,ay:(Math.random()-.5)*8,az:(Math.random()-.5)*8,life:30},this.crushTimer=30,this.city.effects.sparks(this.group.position.clone().setY(4),12,16757575,20),this.city.effects.fire(this.group.position.clone().setY(4),8,16742958,2),this.city.audio.impact(1.2),Math.random()<.4&&this.city.audio.explosion(.6))}update(t,e){if(!this.alive){if(this.wreck){const a=this.wreck;a.vy-=42*t,this.group.position.x+=a.vx*t,this.group.position.y+=a.vy*t,this.group.position.z+=a.vz*t,this.group.rotation.x+=a.ax*t,this.group.rotation.y+=a.ay*t,this.group.rotation.z+=a.az*t,this.group.position.y<.6&&(this.group.position.y=.6,a.vy*=-.25,a.vx*=.6,a.vz*=.6,a.ax*=.6,a.az*=.6),a.life-=t,a.life<0&&(this.group.visible=!1,this.wreck=null)}return}let i=!1;for(const a of e)if(this.group.position.distanceTo(a.root.position)<55){i=!0;break}i?this.stopped=Math.min(1,this.stopped+t*4):this.stopped=Math.max(0,this.stopped-t*1.5),this.stopped<.4&&(this.pos+=this.dir*this.speed*t*(1-this.stopped));const s=260;this.pos>s&&(this.pos=-s),this.pos<-s&&(this.pos=s),this.place(),this.headMat&&this.headMat.color.setHex(this.city.night>.4?16773828:16775133)}}class ph{constructor(t,e,i){this.city=t,this.group=new te,this.group.position.set(e,0,i);const s=[14271392,9067076,4869976,3038074,9056058,4155983,14209736],a=s[Math.floor(Math.random()*s.length)],r=new jt({color:a,roughness:.8});this.body=new lt(new Xs(.42,1.15,4,6),r),this.body.position.y=1.9,this.body.castShadow=!0,this.group.add(this.body);const o=new lt(new Li(.34,8,6),new jt({color:13212274,roughness:.7}));o.position.y=3,o.castShadow=!0,this.group.add(o),this.legL=new lt(new Xs(.14,.9,3,5),new jt({color:2435118})),this.legL.position.set(-.22,.85,0),this.group.add(this.legL),this.legR=this.legL.clone(),this.legR.position.x=.22,this.group.add(this.legR),this.armL=new lt(new Xs(.11,.75,3,5),r),this.armL.position.set(-.55,2.1,0),this.group.add(this.armL),this.armR=this.armL.clone(),this.armR.position.x=.55,this.group.add(this.armR),this.alive=!0,this.speed=2.5+Math.random()*2,this.dir=Math.random()*Qe,this.panic=0,this.walk=Math.random()*Qe,this.turn=0,t.group.add(this.group)}kill(){this.alive&&(this.alive=!1,this.panic=0,this.group.rotation.z=Math.PI/2,this.group.position.y=.4,this.city.effects.dust(this.group.position.clone().setY(1),1.2,4,9075306))}update(t,e){if(!this.alive)return;let i=null,s=1e9;for(const r of e){const o=this.group.position.distanceTo(r.root.position);o<95&&o<s&&(i=r,s=o)}if(i){this.panic=Math.min(1,this.panic+t*2);const r=this.group.position.x-i.root.position.x,o=this.group.position.z-i.root.position.z;this.dir=Math.atan2(r,o),this.speed=12}else this.panic=Math.max(0,this.panic-t*.5),this.speed=2.5,this.turn-=t,this.turn<=0&&(this.turn=2+Math.random()*5,this.dir+=(Math.random()-.5)*1.2);this.group.position.x+=Math.sin(this.dir)*this.speed*t,this.group.position.z+=Math.cos(this.dir)*this.speed*t,Math.abs(this.group.position.x)>200&&(this.dir=Math.PI-this.dir),Math.abs(this.group.position.z)>200&&(this.dir=-this.dir),this.group.rotation.y=this.dir,this.walk+=t*(this.panic>.2?16:6);const a=Math.sin(this.walk)*(this.panic>.2?.9:.45);this.legL.rotation.x=a,this.legR.rotation.x=-a,this.armL.rotation.x=-a*.8,this.armR.rotation.x=a*.8,this.panic>.3&&(this.armL.rotation.z=.8,this.armR.rotation.z=-.8),this.group.position.y=Math.abs(Math.sin(this.walk))*.08}}class on{constructor(t,e,i,s){this.city=t,this.type=e,this.group=new te,this.group.position.set(i,0,s),this.alive=!0,this.vx=0,this.vz=0,this.vy=0,this.build(),t.group.add(this.group)}build(){const t=this.city;if(this.type==="tree"){const e=new lt(new ke(.3,.5,4,6),t.barkMat);e.position.y=2,e.castShadow=!0,this.group.add(e);for(let i=0;i<4;i++){const s=new lt(new Mr(2.4+Math.random()*1.6,1),t.leafMat);s.position.set((Math.random()-.5)*3,5+Math.random()*3,(Math.random()-.5)*3),s.castShadow=!0,this.group.add(s)}}else if(this.type==="streetlight"){const e=new lt(new ke(.14,.22,12,6),t.metalMat);e.position.y=6,e.castShadow=!0,this.group.add(e);const i=new lt(new ie(3.5,.2,.2),t.metalMat);i.position.set(1.5,12,0),this.group.add(i);const s=new lt(new Li(.35,8,6),t.streetGlowMat);s.position.set(3.2,11.8,0),this.group.add(s);const a=new lt(new Ki(4.5,9,16,1,!0),t.lightConeMat);a.position.set(3.2,7.5,0),this.group.add(a),this.cone=a}else if(this.type==="barrier"){const e=new lt(new ie(4,1.2,.6),t.barrierMat);e.position.y=.8,e.castShadow=!0,this.group.add(e);const i=new lt(new ie(4.1,.2,.62),t.yellowMat);i.position.y=1.1,this.group.add(i)}else if(this.type==="bench"){const e=new lt(new ie(3,.25,1),t.barkMat);e.position.y=1,this.group.add(e);for(const i of[-1,1]){const s=new lt(new ie(.2,1,.8),t.metalMat);s.position.set(i*1.1,.5,0),this.group.add(s)}}else if(this.type==="dumpster"){const e=new lt(new ie(3.4,2.4,2),t.greenMat);e.position.y=1.4,e.castShadow=!0,this.group.add(e)}}knock(t,e){this.alive&&(this.alive=!1,this.vx=(e?.x||Math.random()-.5)*t*12,this.vz=(e?.z||Math.random()-.5)*t*12,this.vy=5+Math.random()*8)}update(t){if(this.alive){this.type==="streetlight"&&this.cone&&(this.cone.material.opacity=this.city.night*.12);return}this.vy-=30*t,this.group.position.x+=this.vx*t,this.group.position.y+=this.vy*t,this.group.position.z+=this.vz*t,this.group.rotation.x+=this.vx*t*.05,this.group.rotation.z+=this.vz*t*.05,this.group.position.y<.5&&(this.group.position.y=.5,this.vy*=-.2,this.vx*=.7,this.vz*=.7,Math.abs(this.vy)<.5&&(this.vx=0,this.vz=0,this.vy=0))}}class Jx{constructor(t,e,i,s){this.scene=t,this.settings=e,this.effects=i,this.audio=s,this.map=$s("hongkong"),this.group=new te,t.add(this.group),this.buildings=[],this.vehicles=[],this.pedestrians=[],this.props=[],this.windowMaterials=[],this.puddles=[],this.streetLights=[],this.aurora=[],this.night=.5,this.destructionCount=0,this.onDestruction=null,this.boxGeo=new ie(1,1,1),this.vehicleWheelGeo=new ke(1.1,1.1,.5,10),this.crackTex=Yx(),this.windowTextures=[];for(let a=0;a<8;a++)this.windowTextures.push(qx(a+3));this.asphaltTex=Wx(),this.concreteTex=Xx(),this.materials(),this.buildWorld(),this.setNight(.5)}setMap(t,e=!0){const i=typeof t=="string"?$s(t):t||$s("hongkong"),s=!this.map||this.map.id!==i.id;return this.map=i,e&&s&&this.reset(),s}buildWorld(){const t=this.map.id;this.applyMapPalette(),this.buildGround(),this.buildRoads(),this.buildCity(),t==="hollow"?this.buildHollowWorld():t==="arctic"?this.buildArcticWorld():(this.buildHarbor(),this.buildBridge()),this.buildMountains(),this.buildPlaza(),this.spawnTraffic(),this.spawnCrowd(),this.spawnProps()}applyMapPalette(){const t=this.map.id,e=t==="hollow",i=t==="arctic";this.asphaltMat.color.setHex(e?4542778:i?13098471:this.wet?9079434:10132122),this.asphaltMat.roughness=this.wet?.32:i?.78:.92,this.asphaltMat.metalness=this.wet?.35:.05,this.concreteMat.color.setHex(e?7828574:i?12177113:11053220),this.concreteMat.roughness=this.wet?.55:i?.6:.9,this.darkConcreteMat.color.setHex(e?4145202:i?8164514:6184280),this.leafMat.color.setHex(e?3111496:i?5208680:3034410),this.barkMat.color.setHex(e?3811870:i?5917246:4863014),this.waterMat.color.setHex(e?870972:i?2845834:664882),this.waterMat.roughness=this.wet?.08:i?.06:.14,this.templeMat.color.setHex(e?10127962:i?12116208:10132106),this.iceMat.color.setHex(i?13167871:11065576),this.iceMat.emissive.setHex(i?2779786:1919590),this.iceMat.emissiveIntensity=i?.42:.24,this.crystalMat.color.setHex(e?7208880:i?10479871:8251647),this.crystalMat.emissive.setHex(e?2080626:i?3121112:2068415),this.crystalMat.emissiveIntensity=e?.9:i?.55:.4,this.boneMat.color.setHex(e?13352858:12110032),this.streetGlowMat.color.setHex(e?10354639:i?13627391:16767392),this.lightConeMat.color.setHex(e?10354639:i?13627391:16767392)}materials(){this.asphaltMat=new jt({map:this.asphaltTex,color:10132122,roughness:.92,metalness:.05}),this.concreteMat=new jt({map:this.concreteTex,color:11053220,roughness:.9,metalness:.02}),this.darkConcreteMat=new jt({map:this.concreteTex,color:6184280,roughness:.92}),this.metalMat=new jt({color:5922662,roughness:.35,metalness:.85}),this.vehicleDarkMat=new jt({color:1513757,roughness:.4,metalness:.5}),this.barkMat=new jt({color:4863014,roughness:.95}),this.leafMat=new jt({color:3034410,roughness:.9}),this.barrierMat=new jt({color:13654570,roughness:.7}),this.yellowMat=new jt({color:16763195,roughness:.5}),this.greenMat=new jt({color:2972221,roughness:.7,metalness:.2}),this.redGlowMat=new Ge({color:16722474,toneMapped:!1}),this.streetGlowMat=new Ge({color:16767392,toneMapped:!1}),this.lightConeMat=new Ge({color:16767392,transparent:!0,opacity:.06,side:Ke,depthWrite:!1,blending:ti}),this.puddleMat=new jt({color:1319982,roughness:.08,metalness:.85,transparent:!0,opacity:0}),this.lineMat=new Ge({color:14209725,transparent:!0,opacity:.55}),this.waterMat=new jt({color:664882,roughness:.14,metalness:.72,bumpMap:Zx(),bumpScale:.8}),this.templeMat=new jt({map:this.concreteTex,color:10129258,roughness:.94,metalness:.02}),this.iceMat=new jt({map:this.concreteTex,color:13167871,emissive:1919590,emissiveIntensity:.32,roughness:.2,metalness:.22,transparent:!0,opacity:.94}),this.crystalMat=new jt({color:8251647,emissive:2068415,emissiveIntensity:.6,roughness:.16,metalness:.35,transparent:!0,opacity:.9}),this.boneMat=new jt({color:13352858,roughness:.82,metalness:.02}),this.wet=!1,this.sharedMaterials=new Set([this.asphaltMat,this.concreteMat,this.darkConcreteMat,this.metalMat,this.vehicleDarkMat,this.barkMat,this.leafMat,this.barrierMat,this.yellowMat,this.greenMat,this.redGlowMat,this.streetGlowMat,this.lightConeMat,this.puddleMat,this.lineMat,this.waterMat,this.templeMat,this.iceMat,this.crystalMat,this.boneMat])}buildGround(){const t=new lt(new je(1600,1600),this.asphaltMat);t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.position.y=-.05,this.group.add(t),this.ground=t;const e=this.map.id,i=e==="hollow"?1845792:e==="arctic"?9417924:2106922,s=new lt(new je(4e3,4e3),new jt({color:i,roughness:.95}));s.rotation.x=-Math.PI/2,s.position.y=-.12,s.receiveShadow=!0,this.group.add(s),this.outerGround=s}buildRoads(){const t=[0,-86,86,-172,172],e=420;for(const s of t)for(const a of["x","z"]){const r=new lt(new je(24,e),this.asphaltMat);r.rotation.x=-Math.PI/2,a==="x"?(r.position.set(0,.02,s),r.rotation.z=Math.PI/2):r.position.set(s,.02,0),r.receiveShadow=!0,this.group.add(r);for(let o=-e/2;o<e/2;o+=13){if(Math.abs(o)<14)continue;const l=new lt(new je(.35,4.5),this.lineMat);l.rotation.x=-Math.PI/2,a==="x"?(l.position.set(o,.035,s),l.rotation.z=Math.PI/2):l.position.set(s,.035,o),this.group.add(l)}}for(const s of[-86,0,86])for(const a of[-86,0,86])for(let r=-5;r<=5;r++){const o=new lt(new je(1.3,7),this.lineMat);o.rotation.x=-Math.PI/2,o.position.set(s+r*2.1,.04,a+14),this.group.add(o);const l=o.clone();l.position.z=a-14,this.group.add(l)}const i=[-129,-43,43,129];for(const s of i)for(const a of i)for(const[r,o,l,c]of[[0,-33,68,1.2],[0,33,68,1.2],[-33,0,1.2,68],[33,0,1.2,68]]){const h=new lt(new ie(l,.55,c),this.concreteMat);h.position.set(s+r,.22,a+o),h.receiveShadow=!0,this.group.add(h)}}buildCity(){const t=[-129,-43,43,129],e=this.map.id,i=e==="hollow",s=e==="arctic",a=(r,o)=>Math.abs(r)<66&&o>-122&&o<232;for(const r of t)for(const o of t){if(Math.abs(r)<=43&&Math.abs(o)<=43)continue;const c=new lt(new ie(64,.35,64),i?this.templeMat:this.concreteMat);c.position.set(r,.17,o),c.receiveShadow=!0,this.group.add(c);const h=i?1+Math.floor(de()*2):2+Math.floor(de()*2),d=[];for(let u=0;u<h;u++){let f=(i?24:18)+de()*(i?22:16),g=(i?24:18)+de()*(i?22:16),M=r+(de()-.5)*(58-f),m=o+(de()-.5)*(58-g);if(a(M,m))continue;let p=0;for(;d.some(E=>Math.abs(E.x-M)<(E.w+f)/2+3&&Math.abs(E.z-m)<(E.d+g)/2+3)&&p++<20;)M=r+(de()-.5)*(58-f),m=o+(de()-.5)*(58-g);if(a(M,m)||d.some(E=>Math.abs(E.x-M)<(E.w+f)/2+2&&Math.abs(E.z-m)<(E.d+g)/2+2))continue;d.push({x:M,z:m,w:f,d:g});const x=Math.hypot(M,m),y=(i?x<130?40:x<200?32:24:s?x<130?92:x<200?70:48:x<130?110:x<200?80:55)+de()*(i?34:s?90:120)-(i?8:20),S=i?2+Math.floor(de()*3):4+Math.floor(de()*5),T=180+y*1.8,v=i?"temple":s?"ice":de()>.55?"glass":de()>.4?"commercial":"apartment";this.buildings.push(new Wa(this,M,m,{width:f,depth:g,height:Math.max(35,y),sections:S,hp:T,style:v}))}}for(let r=0;r<18;r++){const o=r/18*Qe+de()*.2,l=245+de()*90,c=Math.cos(o)*l,h=Math.sin(o)*l;if(Math.abs(c)<220&&Math.abs(h)<220||Math.abs(c)<90&&h>120)continue;const d=20+de()*25,u=20+de()*25,f=i?18+de()*24:30+de()*85;this.buildings.push(new Wa(this,c,h,{width:d,depth:u,height:f,sections:i?2:3+Math.floor(de()*3),hp:130+f*1.4,style:i?"temple":s?"ice":"apartment"}))}for(const[r,o,l,c,h]of[[-155,155,30,30,230],[155,-155,28,28,210],[-160,-160,26,26,190]])this.buildings.push(new Wa(this,r,o,{width:l,depth:c,height:i?h*.28:s?h*.8:h,sections:i?4:9,hp:520,style:i?"temple":s?"ice":"glass"}));i&&this.buildHollowLandmarks(),s&&this.buildArcticLandmarks()}buildHollowLandmarks(){const t=(()=>{let s=9871;return()=>(s=s*1664525+1013904223>>>0)/4294967296})();for(let s=0;s<7;s++){const a=s/7*Qe+.3,r=210+t()*120,o=Math.cos(a)*r,l=Math.sin(a)*r,c=70+t()*150,h=Wi(this.group,o,0,l);for(let u=0;u<4;u++){const f=c*(.45+t()*.55);lo(h,this.crystalMat,(t()-.5)*16,0,(t()-.5)*16,2.5+t()*5,f,t()*.4-.2)}const d=new qn(7208880,2.2,180,2);d.position.set(o,c*.55,l),this.group.add(d)}const e=this.boneMat;for(let s=0;s<7;s++){const a=-360+s*22,r=34+Math.sin(s*.8)*22,o=Ne(this.group,new dr(r*.8,1.6,6,16,Math.PI*.9),e,a,2,300,0,0,0);o.rotation.z=Math.PI*.05}const i=Wi(this.group,340,8,320);Vx(i,e,0,0,0,22,16,28,14,10);for(const s of[-1,1])Ne(i,uh(3,10,5),e,s*12,6,-14,-.4,0,s*.3)}buildArcticLandmarks(){const t=(()=>{let i=4211;return()=>(i=i*1664525+1013904223>>>0)/4294967296})();for(let i=0;i<4;i++){const s=-240+i*70,a=300,r=Wi(this.group,s,0,a);Ne(r,Va(26,10,20),this.darkConcreteMat,0,5,0),Ne(r,Va(20,8,14),this.iceMat,0,14,0);const o=Wi(r,0,22,0,-.6,0,0);Ne(o,dh(.6,2.2,2.4,8),this.metalMat,0,0,0),Ne(o,new Li(7,12,6,0,Math.PI*2,0,Math.PI*.45),this.metalMat,0,3.4,0,0,0,0);const l=new qn(10479871,2.4,140,2);l.position.set(s,26,a),this.group.add(l)}for(let i=0;i<22;i++){const s=t()*Qe,a=260+t()*200,r=Math.cos(s)*a,o=Math.sin(s)*a,l=8+t()*34,c=Ne(this.group,new Ki(8+t()*16,l,5+Math.floor(t()*3)),this.iceMat,r,l/2,o,(t()-.5)*.3,t()*Qe,(t()-.5)*.3);c.castShadow=!0}for(let i=0;i<6;i++){const s=-180+i*72,a=-330,r=new qn(8251647,1.8,200,2);r.position.set(s,40,a),this.group.add(r),Ne(this.group,uh(3,60,6),this.crystalMat,s,30,a)}const e=Kx();this.aurora=[];for(let i=0;i<4;i++){const s=new Ge({map:e,transparent:!0,opacity:.4,blending:ti,depthWrite:!1,side:Ke,toneMapped:!1,fog:!1}),a=new lt(new je(2200,460),s);a.position.set(-260+i*180,330+i*42,-880-i*55),a.rotation.z=(i-1.5)*.07,a.renderOrder=-1,this.group.add(a),this.aurora.push(a)}}buildHollowWorld(){const t=new lt(new je(760,2e3),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(520,.06,0),t.receiveShadow=!0,this.group.add(t),this.water=t;for(let r=0;r<9;r++){const o=-320+r*80,l=Ne(this.group,new dr(28+r%3*9,4.2,6,14,Math.PI),this.barkMat,300,2,o,0,Math.PI/2,0);l.castShadow=!0}for(let r=0;r<24;r++){const o=de()*Qe,l=150+de()*260,c=Math.cos(o)*l,h=Math.sin(o)*l,d=Wi(this.group,c,0,h),u=2+Math.floor(de()*4);for(let f=0;f<u;f++)lo(d,this.crystalMat,(de()-.5)*10,0,(de()-.5)*10,1.4+de()*3.2,8+de()*26,(de()-.5)*.5)}const e=320,i=new Float32Array(e*3);for(let r=0;r<e;r++)i[r*3]=(Math.random()-.5)*760,i[r*3+1]=4+Math.random()*190,i[r*3+2]=(Math.random()-.5)*760;const s=new Ae;s.setAttribute("position",new ui(i,3));const a=new El({color:8257456,size:2.1,transparent:!0,opacity:.72,depthWrite:!1,blending:ti,sizeAttenuation:!0});this.spores=new Tl(s,a),this.spores.frustumCulled=!1,this.group.add(this.spores)}buildArcticWorld(){const t=new lt(new je(1600,2e3),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(980,.04,0),t.receiveShadow=!0,this.group.add(t),this.water=t;for(let e=0;e<26;e++){const i=260+Math.random()*240,s=-340+Math.random()*680,a=24+Math.random()*70,r=24+Math.random()*70,o=Ne(this.group,Va(a,2+Math.random()*4,r),this.iceMat,i,.6,s,0,Math.random()*Qe,0);o.castShadow=!0,o.receiveShadow=!0}for(let e=0;e<44;e++){const i=Math.random()*Qe,s=140+Math.random()*320,a=Math.cos(i)*s,r=Math.sin(i)*s,o=Ne(this.group,new Li(1,10,6),this.iceMat,a,.2,r,0,Math.random()*Qe,0);o.scale.set(10+Math.random()*22,1.5+Math.random()*4,8+Math.random()*20),o.castShadow=!0,o.receiveShadow=!0}for(let e=0;e<18;e++){const i=Math.random()*Qe,s=170+Math.random()*240,a=Math.cos(i)*s,r=Math.sin(i)*s,o=Wi(this.group,a,0,r),l=2+Math.floor(Math.random()*4);for(let c=0;c<l;c++)lo(o,this.crystalMat,(Math.random()-.5)*9,0,(Math.random()-.5)*9,1.2+Math.random()*2.6,7+Math.random()*22,(Math.random()-.5)*.6)}}buildHarbor(){const t=new lt(new je(1500,1800),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(980,.06,0),t.receiveShadow=!0,this.group.add(t),this.water=t;const e=new lt(new ie(100,1.2,520),this.concreteMat);e.position.set(270,.6,0),e.receiveShadow=!0,this.group.add(e);for(let i=0;i<6;i++){const s=new lt(new ke(.7,.7,2.2,6),this.metalMat);s.position.set(315,1.2,-200+i*80),this.group.add(s)}for(let i=0;i<2;i++){const s=new te,a=new lt(new ie(55,12,220),new jt({color:3813162,roughness:.8}));a.position.y=4,a.castShadow=!0,s.add(a);const r=new lt(new ie(52,1,210),new jt({color:5984584,roughness:.8}));r.position.y=10,s.add(r);const o=[12728874,2779842,2794074,14196778,8006282];for(let c=0;c<32;c++){const h=new lt(new ie(9,6,18),new jt({color:o[c%o.length],roughness:.7,metalness:.3}));h.position.set((c%4-1.5)*11,14,-85+Math.floor(c/4)*20),h.castShadow=!0,s.add(h)}const l=new lt(new ie(20,18,24),new jt({color:14209732,roughness:.6}));l.position.set(0,19,90),s.add(l),s.position.set(430+i*220,0,-120+i*300),s.rotation.y=Math.PI/2+(i?.06:-.04),this.group.add(s)}for(let i=0;i<3;i++){const s=new te,a=this.metalMat;for(const[l,c]of[[-6,-6],[6,-6],[-6,6],[6,6]]){const h=new lt(new ie(1.4,34,1.4),a);h.position.set(l,17,c),h.castShadow=!0,s.add(h)}const r=new lt(new ie(50,1.6,4),a);r.position.set(10,34,0),s.add(r);const o=new lt(new ie(6,5,6),this.yellowMat);o.position.set(0,32,0),s.add(o),s.position.set(290,1,-180+i*160),this.group.add(s)}}buildBridge(){const t=new te,e=new jt({color:5593696,roughness:.7,metalness:.4}),i=new lt(new ie(650,3,18),e);i.position.set(600,28,-260),i.castShadow=!0,i.receiveShadow=!0,t.add(i);for(const s of[350,850]){const a=new te;for(const o of[-1,1]){const l=new lt(new ie(4,120,4),e);l.position.set(0,60,o*16),l.castShadow=!0,a.add(l)}const r=new lt(new ie(5,5,38),e);r.position.y=78,a.add(r),a.position.set(s,0,-260),t.add(a);for(let o=0;o<12;o++){const l=o/11,c=s+(l-.5)*300,h=78-Math.abs(l-.5)*52,d=new wl(new Ae().setFromPoints([new R(s,112,-260),new R(c,h,-260)]),new xr({color:10134445,transparent:!0,opacity:.7}));t.add(d)}}for(let s=0;s<6;s++){const a=new lt(new ie(8,28,8),this.concreteMat);a.position.set(320+s*100,14,-260),a.castShadow=!0,t.add(a)}this.group.add(t)}buildMountains(){const t=this.map.id,e=new Ge({color:t==="hollow"?2767658:t==="arctic"?11062492:2436661,fog:!1});for(let i=0;i<16;i++){const s=-Math.PI*.9+i/15*Math.PI*1.1,a=800+de()*450,r=180+de()*420,o=new Ki(220+de()*260,r,5+Math.floor(de()*3)),l=o.attributes.position;for(let h=0;h<l.count;h++)l.setX(h,l.getX(h)*(.75+de()*.5)),l.setZ(h,l.getZ(h)*(.75+de()*.5));o.computeVertexNormals();const c=new lt(o,e);c.position.set(Math.cos(s)*a,r/2-20,Math.sin(s)*a),c.rotation.y=de()*Qe,this.group.add(c)}}buildPlaza(){const t=new lt(new ie(124,.3,124),this.concreteMat);t.position.set(0,.15,0),t.receiveShadow=!0,this.group.add(t);const e=this.map.id;if(e==="hollow"){const i=Wi(this.group,0,0,-20);Ne(i,new ke(12,15,4,8),this.darkConcreteMat,0,2,0),Ne(i,new ke(5,8,10,6),this.templeMat,0,9,0);const s=Ne(i,new Ki(4.2,34,6),this.crystalMat,0,30,0);s.castShadow=!0;const a=new qn(8257456,4.5,240,2);a.position.set(0,34,-20),this.group.add(a);for(let r=0;r<8;r++){const o=r/8*Qe,l=Wi(this.group,Math.cos(o)*54,0,Math.sin(o)*54);Ne(l,new ke(2.2,3.2,18+r%3*5,6),this.templeMat,0,9,0,0,o,.04)}for(let r=0;r<16;r++){const o=r/16*Qe;this.props.push(new on(this,"tree",Math.cos(o)*46,Math.sin(o)*46))}}else if(e==="arctic"){const i=Wi(this.group,0,0,-20);Ne(i,new ke(14,16,3,8),this.darkConcreteMat,0,1.5,0),Ne(i,Va(20,9,14),this.iceMat,0,7,0),Ne(i,dh(.5,.9,26,6),this.metalMat,0,24,0),Ne(i,new Li(1.4,8,6),this.crystalMat,0,37,0);const s=new qn(10479871,3.4,220,2);s.position.set(0,38,-20),this.group.add(s);for(let a=0;a<8;a++){const r=a/8*Qe;this.props.push(new on(this,"bench",Math.cos(r)*38,Math.sin(r)*38))}}else{const i=new te,s=new lt(new ke(8,10,3,8),this.darkConcreteMat);s.position.y=1.5,i.add(s);const a=new lt(new ke(2,2.8,20,8),this.concreteMat);a.position.y=12,a.rotation.z=.12,i.add(a);const r=new lt(new Mr(3,0),this.darkConcreteMat);r.position.set(-1.5,23,0),i.add(r),i.position.set(0,0,-20),this.group.add(i);for(let o=0;o<12;o++){const l=o/12*Qe;this.props.push(new on(this,"tree",Math.cos(l)*48,Math.sin(l)*48)),o%3===0&&this.props.push(new on(this,"bench",Math.cos(l)*38,Math.sin(l)*38))}}for(let i=0;i<16;i++){const s=new lt(new Al(2+Math.random()*6,12),this.puddleMat);s.rotation.x=-Math.PI/2,s.position.set((Math.random()-.5)*380,.06,(Math.random()-.5)*380),s.scale.y=.4+Math.random()*.7,this.group.add(s),this.puddles.push(s)}}spawnTraffic(){const t=[-172,-86,0,86,172],e=["car","car","car","truck","bus"],i=this.map.id==="hollow"?0:this.map.id==="arctic"?10:22;for(let s=0;s<i;s++){const a=Math.random()>.5?"x":"z",r=t[Math.floor(Math.random()*t.length)],o=Math.random()>.5?1:-1,l=o>0?-5.5:5.5,c=(Math.random()-.5)*400;this.vehicles.push(new fh(this,{axis:a,road:r,lane:l,dir:o,pos:c,speed:14+Math.random()*12,type:e[Math.floor(Math.random()*e.length)]}))}}spawnCrowd(){const t=this.map.id,e=t==="hollow"?14:t==="arctic"?24:40;for(let i=0;i<e;i++){let s=(Math.random()-.5)*360,a=(Math.random()-.5)*360;(Math.abs(s)<20||Math.abs(a)<20)&&(s+=30),this.pedestrians.push(new ph(this,s,a))}}spawnProps(){const t=this.map.id;if(t==="hollow"){for(let s=0;s<14;s++){const a=Math.random()*Qe,r=120+Math.random()*180;this.props.push(new on(this,"tree",Math.cos(a)*r,Math.sin(a)*r))}return}const e=[-172,-86,0,86,172];for(const s of e)for(const a of e)Math.random()>(t==="arctic"?.55:.35)&&this.props.push(new on(this,"streetlight",s+14,a+14)),Math.random()>.7&&this.props.push(new on(this,"barrier",s-12,a+8));const i=t==="arctic"?6:14;for(let s=0;s<i;s++)this.props.push(new on(this,"dumpster",(Math.random()-.5)*300,(Math.random()-.5)*300))}setNight(t){this.night=t;for(const e of this.windowMaterials)e.emissiveIntensity=t*1.9;for(const e of this.puddles)e.material.opacity=this.wet?.65:0;this.water&&(this.water.material.emissive=new Yt(397850).multiplyScalar(t*.3));for(const e of this.vehicles)e.headMat&&e.headMat.color.setHex(t>.35?16773828:16775133);for(const e of this.props)e.cone&&(e.cone.material.opacity=t*.12)}setWetness(t){this.wet=t,this.applyMapPalette();for(const e of this.puddles)e.material.opacity=t?.62:0;this.water&&(this.water.material.roughness=t?.08:this.map.id==="arctic"?.06:.14)}setFog(t,e){}damageAt(t,e,i,s={}){let a=0;for(const r of this.buildings){if(r.destroyed)continue;const o=Math.max(r.box.min.x-t.x,0,t.x-r.box.max.x),l=Math.max(r.box.min.z-t.z,0,t.z-r.box.max.z),c=Math.hypot(o,l);if(c<=e){const h=1-c/Math.max(1,e);a+=r.damage(i*(.45+h*.75),t,s)}}for(const r of this.vehicles)r.alive&&r.group.position.distanceTo(t)<e+6&&(r.crush(1,new R().subVectors(r.group.position,t).normalize()),a++);for(const r of this.pedestrians)r.alive&&r.group.position.distanceTo(t)<e+3&&(Math.random()<.4?r.kill():r.panic=1,a++);for(const r of this.props)r.alive&&r.group.position.distanceTo(t)<e+4&&(r.knock(1,new R().subVectors(r.group.position,t).normalize()),a++);return a}raycastBuilding(t,e,i=300){const s=new sa(t,e.clone().normalize());let a=null;for(const r of this.buildings){if(r.destroyed)continue;const o=s.intersectBox(r.box,new R);if(o){const l=o.distanceTo(t);l<=i&&(!a||l<a.distance)&&(a={distance:l,point:o,building:r})}}return a}collideCircle(t,e,i){let s=0,a=0,r=null;for(const o of this.buildings){if(o.destroyed)continue;const l=o.box.min.x-i,c=o.box.max.x+i,h=o.box.min.z-i,d=o.box.max.z+i;if(t>l&&t<c&&e>h&&e<d){const u=t-l,f=c-t,g=e-h,M=d-e,m=Math.min(u,f,g,M);m===u?s-=u:m===f?s+=f:m===g?a-=g:a+=M,r=o}}return{pushX:s,pushZ:a,hit:r}}update(t,e,i){for(const a of this.buildings)a.update(t);for(const a of this.vehicles)a.update(t,i);for(const a of this.pedestrians)a.update(t,i);for(const a of this.props)a.update(t);if(this.water){const a=performance.now()*5e-5;this.waterMat.bumpMap.offset.set(a*.4,a)}if(this.spores&&(this.spores.rotation.y+=t*.008,this.spores.position.y=Math.sin(performance.now()*2e-4)*2),this.aurora.length){const a=performance.now()*.001;this.aurora.forEach((r,o)=>{r.material.opacity=.26+Math.sin(a*.28+o*1.7)*.12,r.position.x+=Math.sin(a*.12+o)*t*2.4})}const s=this.map.id==="hollow"?10:this.map.id==="arctic"?18:24;this.pedestrians.length<s&&this.spawnCrowd()}spawnVehicle(t="car",e=null){const i=e||new R((Math.random()-.5)*120,0,(Math.random()-.5)*120),s=new fh(this,{axis:"z",road:i.x,lane:0,dir:1,pos:i.z,speed:10,type:t});return this.vehicles.push(s),s}spawnNPC(t){const e=t||new R((Math.random()-.5)*100,0,(Math.random()-.5)*100),i=new ph(this,e.x,e.z);return this.pedestrians.push(i),i}spawnProp(t,e){const i=new on(this,t,e.x,e.z);return this.props.push(i),i}spawnBuilding(t,e,i=26,s=26,a=90){const r=Math.max(3,Math.min(10,Math.round(a/26))),o=Math.random()>.5?"glass":"commercial",l=new Wa(this,t,e,{width:i,depth:s,height:a,sections:r,hp:180+a*1.8,style:o});return this.buildings.push(l),this.setNight(this.night),this.setWetness(this.wet),l}reset(){this.dispose(),this.buildings=[],this.vehicles=[],this.pedestrians=[],this.props=[],this.windowMaterials=[],this.puddles=[],this.destructionCount=0,this.spores=null,this.water=null,this.aurora=[],this.group=new te,this.scene.add(this.group),this.buildWorld(),this.setNight(this.night),this.setWetness(this.wet)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry!==this.boxGeo&&t.geometry!==this.vehicleWheelGeo&&t.geometry.dispose?.(),t.material&&t.material!==this.asphaltMat&&t.material!==this.concreteMat&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose?.()):t.material.dispose?.())})}}function Qx(n){return 1-Math.pow(1-n,3)}function jx(n){return n*n*n}function _i(n){return n*n*(3-2*n)}function di(n){return Math.max(0,Math.min(1,n))}function tv(n,t){return n.bases.get(t)||{x:0,y:0,z:0}}function P(n,t,e=0,i=0,s=0){if(!t)return;const a=tv(n,t);t.rotation.set(a.x+e,a.y+i,a.z+s)}function ev(n){const t=[n.pelvis,n.torso,n.neck,n.head,n.jaw,n.armL?.root,n.armL?.upper,n.armL?.end,n.armR?.root,n.armR?.upper,n.armR?.end,n.legL?.root,n.legL?.upper,n.legL?.end,n.legR?.root,n.legR?.upper,n.legR?.end];for(const e of t)e&&P(n,e,0,0,0);for(const e of n.tail||[])P(n,e,0,0,0);for(const e of n.segments||[])P(n,e,0,0,0);for(const e of n.tentacles||[])for(const i of e)P(n,i,0,0,0);for(const e of n.necks||[]){for(const i of e.chain)P(n,i,0,0,0);P(n,e.head,0,0,0),P(n,e.jaw,0,0,0)}for(const e of[n.wingL,n.wingR])e&&P(n,e,0,0,0);for(const e of n.legs||[])P(n,e.base,0,0,0),P(n,e.limb.root,0,0,0),P(n,e.limb.upper,0,0,0);for(const e of Object.keys(n))/^leg[FLR]/.test(e)&&n[e]&&n[e].root&&(P(n,n[e].root,0,0,0),P(n,n[e].upper,0,0,0),P(n,n[e].end,0,0,0));n.axe&&P(n,n.axe,0,0,0),n.visual.position.set(0,0,0)}function pn(n,t,e=.05,i=1.3,s=0){(n.tail||[]).forEach((a,r)=>{P(n,a,0,Math.sin(t*i-r*.45+s)*e,0)})}function Fe(n,t,e=.1,i=1.2,s=0){const a=Math.sin(t*i)*e+s;n.wingL&&P(n,n.wingL,0,0,-a),n.wingR&&P(n,n.wingR,0,0,a)}function ln(n,t,e,i={}){const s=t.walkPhase||0,a=i.amp??.5,r=t.speed||0,o=t.running,l=Math.abs(Math.sin(s))*(o?.14:.09);n.visual.position.y=l;const c=Math.sin(s)*a*(o?1.25:1);P(n,n.legL?.root,c,0,0),P(n,n.legR?.root,-c,0,0),P(n,n.legL?.upper,Math.max(0,-Math.sin(s))*.7,0,0),P(n,n.legR?.upper,Math.max(0,Math.sin(s))*.7,0,0),P(n,n.legL?.end,-Math.max(0,-Math.sin(s))*.3,0,0),P(n,n.legR?.end,-Math.max(0,Math.sin(s))*.3,0,0);const h=Math.sin(s)*(i.armAmp??.35);return P(n,n.armL?.root,-h,0,i.armOut??0),P(n,n.armR?.root,h,0,-(i.armOut??0)),P(n,n.torso,.02*Math.sin(s*2),0,Math.sin(s)*.035),P(n,n.pelvis,0,0,Math.sin(s)*.03),P(n,n.neck,-.03*Math.sin(s*2),0,-Math.sin(s)*.02),P(n,n.head,.02*Math.sin(s*2+1),Math.sin(e*.7)*.05,0),pn(n,e,.07+r*.0015,1.5,s*.3),l}function cn(n,t,e){const i=Math.sin(e*1.15)*.02;n.visual.position.y=i,P(n,n.torso,i*.8,Math.sin(e*.35)*.025,Math.sin(e*.5)*.02),P(n,n.neck,-i,Math.sin(e*.45)*.06,0),P(n,n.head,Math.sin(e*.6)*.04,Math.sin(e*.38)*.18,0),P(n,n.armL?.root,Math.sin(e*.7)*.04,0,Math.sin(e*.5)*.03),P(n,n.armR?.root,Math.sin(e*.66+1)*.04,0,-Math.sin(e*.5)*.03),pn(n,e,.06,.8)}function Os(n,t,e,i={}){const s=t.walkPhase||0,a=i.amp??.42,r=["legFL","legFR","legBL","legBR"],o=i.phases||[0,Math.PI,Math.PI,0];for(let l=0;l<r.length;l++){const c=n[r[l]];if(!c)continue;const h=Math.sin(s+o[l])*a;P(n,c.root,h,0,0),P(n,c.upper,Math.max(0,-h)*.8,0,0),P(n,c.end,-Math.max(0,-h)*.25,0,0)}n.visual.position.y=Math.abs(Math.sin(s*2))*(i.bob??.06),P(n,n.torso,Math.sin(s*2)*.02,0,Math.sin(s)*.02),P(n,n.neck,-Math.sin(s*2)*.03,0,0),P(n,n.head,Math.sin(s*2+.6)*.02,Math.sin(e*.5)*.04,0),pn(n,e,i.tail??.07,1.4,s*.3)}function Bs(n,t,e={}){const i=Math.sin(t*(e.speed??1.05))*.02;n.visual.position.y=i,P(n,n.torso,i*.8,Math.sin(t*.35)*.02,Math.sin(t*.45)*.015),P(n,n.neck,-i+Math.sin(t*.55)*.03,Math.sin(t*.4)*.08,0),P(n,n.head,Math.sin(t*.6)*.04,Math.sin(t*.34)*.14,0),pn(n,t,e.tail??.06,.8)}function iv(n,t,e,i=!1){const s=_i(di(t/.32)),a=_i(di((t-.32)/.16)),r=_i(di((t-.55)/.45)),o=i?n.armR:n.armL,l=i?n.armL:n.armR;o&&(P(n,o.root,.7*s-1.9*a+1.2*r,0,.2*s),P(n,o.upper,-.4*s+.8*a-.4*r,0,0)),l&&P(n,l.root,.25*a,0,0),P(n,n.torso,-.1*s+.3*a,i?-.35*a:.35*a,0),P(n,n.neck,.08*a,0,0),e==="kong"&&(P(n,n.torso,-.15*s+.25*a,0,0),P(n,n.pelvis,0,i?-.18*a:.18*a,0))}function nv(n,t,e,i){const s=_i(di(t/.4)),a=_i(di((t-.4)/.15)),r=_i(di((t-.58)/.42));if(e==="godzilla"||e==="mecha")e==="godzilla"?(P(n,n.pelvis,0,-.55*s+.9*a-.35*r,0),(n.tail||[]).forEach((o,l)=>P(n,o,.05*s,-.2*s+.55*a*(1-l*.06),0)),P(n,n.torso,.1*s,.3*a,0)):(P(n,n.legR?.root,-.2*s-1.6*a+.6*r,0,0),P(n,n.legR?.upper,.3*s+1*a,0,0),P(n,n.torso,.3*s-.2*a,0,0));else if(e==="kong")P(n,n.armL?.root,1*s-2.7*a+1.4*r,0,.2),P(n,n.armR?.root,1*s-2.7*a+1.4*r,0,-.2),P(n,n.torso,-.35*s+.55*a-.2*r,0,0),P(n,n.neck,-.2*s+.3*a,0,0);else if(e==="ghidorah")(n.necks||[]).forEach((o,l)=>{o.chain.forEach((c,h)=>P(n,c,(l===1?-.4:-.2)*s+.6*a,0,(l-1)*.2*a))}),P(n,n.torso,-.2*s+.4*a,0,0),Fe(n,0,.25,0,.35*a);else if(e==="rodan"||e==="mothra")Fe(n,0,.6,0,.4*s-.5*a),P(n,n.torso,-.2*s+.3*a,0,0),P(n,n.neck,-.2*s+.5*a,0,0);else if(e==="shimo"){P(n,n.torso,-.2*s+.4*a,0,0),P(n,n.neck,-.25*s+.5*a,0,0);for(const o of["legFL","legFR","legBL","legBR"]){const l=n[o];l&&P(n,l.root,-.2*s+.3*a,0,0)}}else if(e==="scylla")(n.tentacles||[]).forEach((o,l)=>o.forEach((c,h)=>P(n,c,.2*s+.5*a,0,Math.sin(l+h)*.3*a))),P(n,n.torso,-.2*s+.3*a,0,0);else if(e==="tiamat")(n.segments||[]).forEach((o,l)=>P(n,o,-.2*s+.5*a,.2*a*Math.sin(l),0)),P(n,n.neck,0,0,0);else if(e==="behemoth"){P(n,n.torso,-.32*s+.6*a-.15*r,0,0),P(n,n.neck,-.3*s+.65*a,0,0),P(n,n.head,.2*s-.35*a,0,0);for(const o of["legFL","legFR"]){const l=n[o];l&&(P(n,l.root,-.25*s-.7*a,0,0),P(n,l.upper,.3*s+.5*a,0,0))}}else if(e==="methuselah"){P(n,n.pelvis,0,0,Math.sin(a*Math.PI)*.16),P(n,n.torso,.3*s-.5*a+.1*r,0,0),P(n,n.neck,.25*s-.5*a,0,0);for(const o of["legFL","legFR","legBL","legBR"]){const l=n[o];l&&P(n,l.root,.2*s+.35*a,0,0)}}else if(e==="muto")P(n,n.armL?.root,.6*s-2.2*a+.9*r,0,.2),P(n,n.armR?.root,.6*s-2.2*a+.9*r,0,-.2),P(n,n.torso,-.2*s+.35*a,0,0),P(n,n.neck,.2*s-.3*a,0,0),Fe(n,0,.3,0,.25*a);else if(e==="skullcrawler"){P(n,n.torso,-.25*s+.55*a,0,0),P(n,n.neck,.25*s-.55*a,0,0),P(n,n.head,.2*s-.35*a,0,0),P(n,n.jaw,.35*a,0,0);for(const o of["legFL","legFR"]){const l=n[o];l&&(P(n,l.root,-.5*a,0,0),P(n,l.upper,.5*a,0,0))}}else if(e==="warbat")(n.segments||[]).forEach((o,l)=>P(n,o,-.25*s+.45*a,.25*a*Math.sin(l*1.7),0)),P(n,n.neck,0,0,0),Fe(n,0,.5,0,.45*s-.5*a),P(n,n.jaw,.5*a,0,0);else if(e==="anguirus")P(n,n.pelvis,0,-.45*s+.75*a,0),(n.tail||[]).forEach((o,l)=>P(n,o,.05*s,-.25*s+.55*a*(1-l*.06),0)),P(n,n.torso,.15*s,.25*a,0),P(n,n.neck,.15*s,-.2*a,0);else if(e==="baragon"){P(n,n.torso,-.2*s+.35*a,0,0),P(n,n.neck,-.25*s+.5*a,0,0),P(n,n.head,.2*s-.4*a,0,0),P(n,n.jaw,.4*a,0,0);for(const o of["legFL","legFR"]){const l=n[o];l&&P(n,l.root,-.4*a,0,0)}}else e==="destoroyah"&&(P(n,n.armR?.root,.8*s-2.5*a+1.1*r,0,.25),P(n,n.armL?.root,.4*s-.9*a,0,-.2),P(n,n.torso,-.25*s+.45*a,-.35*a,0),P(n,n.neck,.2*s-.35*a,.25*a,0),Fe(n,0,.45,0,.4*s-.35*a),(n.tail||[]).forEach((o,l)=>P(n,o,.08*s,.35*a*(1-l*.05),0)))}function sv(n,t,e,i){const s=e.special.type,a=s==="beam"||s==="tripleBeam"||s==="freezeBeam"||s==="godrays";let r,o,l;if(a&&i){const h=i.t,d=Math.max(.5,i.dur),u=Math.min(.42,d*.35),f=Math.max(u+.15,d-.42);r=_i(di(h/u)),o=_i(di((h-u)/.12)),l=_i(di((h-f)/(d-f)))}else r=_i(di(t/.35)),o=_i(di((t-.35)/.15)),l=_i(di((t-.72)/.28));const c=Math.max(r*.7,o*.9)*(1-l*.4);P(n,n.jaw,c*.75,0,0),s==="beam"||s==="tripleBeam"||s==="freezeBeam"||s==="godrays"?(P(n,n.neck,.35*r-.55*o+.2*l,0,0),P(n,n.head,.2*r-.15*o,0,0),P(n,n.torso,-.12*r+.1*o,0,0),s==="tripleBeam"&&n.necks&&n.necks.forEach((h,d)=>{h.chain.forEach((u,f)=>P(n,u,(.15+f*.03)*r-.25*o,0,(d-1)*.16*o)),P(n,h.head,.1*r-.1*o,0,0),P(n,h.jaw,c*.8,0,0)}),s==="godrays"&&(Fe(n,0,.2,0,.55*r),P(n,n.neck,.4*r-.2*o,0,0))):s==="pulse"||s==="shockwave"||s==="acid"?(P(n,n.armL?.root,.4*r-1.3*o,0,-.5*r),P(n,n.armR?.root,.4*r-1.3*o,0,.5*r),P(n,n.torso,-.3*r+.5*o,0,0),P(n,n.neck,-.25*r+.45*o,0,0),n.visual.position.y=Math.max(0,Math.sin(t*Math.PI))*.16):(s==="cleave"||s==="firestorm")&&(P(n,n.armR?.root,.9*r-2.5*o+1*l,0,0),P(n,n.armL?.root,.4*r-.8*o,0,0),P(n,n.torso,-.35*r+.5*o,-.4*o,0),s==="firestorm"&&(Fe(n,0,.5,0,.4*r-.6*o),P(n,n.neck,.35*r-.5*o,0,0)))}function av(n,t,e){const i=_i(di(t/.25)),s=_i(di((t-.7)/.3)),a=i*(1-s*.6);P(n,n.jaw,.9*a,0,0),P(n,n.neck,.4*a,0,0),P(n,n.head,.25*a,0,0),P(n,n.torso,.12*a,0,0),P(n,n.armL?.root,.35*a,0,-.5*a),P(n,n.armR?.root,.35*a,0,.5*a),e==="kong"&&(P(n,n.armL?.root,-.6*a,0,-.5*a),P(n,n.armR?.root,-.6*a,0,.5*a),P(n,n.armL?.upper,1.2*a,0,0),P(n,n.armR?.upper,1.2*a,0,0)),n.wingL&&Fe(n,0,.2,0,.5*a),e==="ghidorah"&&n.necks?.forEach((r,o)=>{r.chain.forEach((l,c)=>P(n,l,.2*a,0,(o-1)*.15*a)),P(n,r.jaw,.8*a,0,0)})}function rv(n){P(n,n.armL?.root,-1.1,0,-.35),P(n,n.armR?.root,-1.1,0,.35),P(n,n.armL?.upper,1,0,0),P(n,n.armR?.upper,1,0,0),P(n,n.torso,.15,0,0),P(n,n.neck,.18,0,0)}function mh(n,t,e=1){const i=Math.sin(di(t)*Math.PI)*.45;P(n,n.torso,-.25*i,.15*i*e,.2*i*e),P(n,n.neck,-.35*i,0,.1*i),P(n,n.head,-.2*i,0,0),P(n,n.armL?.root,.3*i,0,-.2*i),P(n,n.armR?.root,.3*i,0,.2*i)}function ov(n,t,e){const i=e*1.4,s=Math.sin(i)*.4;P(n,n.armL?.root,.5+Math.sin(i*1.1)*.6,0,-.5+s*.4),P(n,n.armR?.root,.5+Math.cos(i*.9)*.6,0,.5-s*.4),P(n,n.armL?.upper,.5+Math.sin(i*1.3)*.5,0,0),P(n,n.armR?.upper,.5+Math.cos(i*1.2)*.5,0,0),P(n,n.legL?.root,.3+Math.sin(i*.8)*.4,0,-.1),P(n,n.legR?.root,.3+Math.cos(i*.85)*.4,0,.1),P(n,n.neck,-.15+Math.sin(i*.7)*.15,Math.sin(i*.5)*.2,0),P(n,n.head,Math.sin(i*.9)*.2,Math.sin(i*.6)*.2,0),P(n,n.jaw,.2+Math.sin(i*1.2)*.15,0,0),pn(n,e,.12,1.1),n.wingL&&Fe(n,e,.25,2,.1),n.necks&&n.necks.forEach((a,r)=>{a.chain.forEach((o,l)=>P(n,o,Math.sin(i+r+l)*.15,Math.sin(i*.8+r)*.15,0)),P(n,a.jaw,.3+Math.sin(i+r)*.2,0,0)}),n.legs&&n.legs.forEach((a,r)=>{P(n,a.limb.root,.3+Math.sin(i*.8+r)*.4,0,a.side*.2)}),n.segments&&n.segments.forEach((a,r)=>P(n,a,Math.sin(i*.7+r*.4)*.15,Math.sin(i*.5+r*.3)*.2,0)),n.tentacles&&n.tentacles.forEach((a,r)=>a.forEach((o,l)=>P(n,o,Math.sin(i*1.2+r+l)*.2,0,Math.sin(i+r+l)*.2)))}function lv(n,t,e,i){switch(t){case"godzilla":cn(n,e,i),pn(n,i,.1,.9);break;case"kong":cn(n,e,i),P(n,n.torso,.22,0,0),P(n,n.armL?.root,.15,0,-.12),P(n,n.armR?.root,.15,0,.12),P(n,n.neck,-.12,0,0);break;case"mecha":cn(n,e,i),P(n,n.torso,0,Math.sin(i*.4)*.02,0),P(n,n.head,0,Math.sin(i*.9)*.25,0);break;case"ghidorah":cn(n,e,i),Fe(n,i,.08,.8,.08),n.necks?.forEach((s,a)=>{s.chain.forEach((r,o)=>P(n,r,Math.sin(i*.8+a*1.3+o*.4)*.07,0,Math.sin(i*.6+a)*.06)),P(n,s.head,Math.sin(i*.9+a)*.06,Math.sin(i*.5+a*1.7)*.2,0),P(n,s.jaw,Math.max(0,Math.sin(i*.5+a))*.06,0,0)}),pn(n,i,.08,.7);break;case"rodan":cn(n,e,i),Fe(n,i,.16,1.1,.12),P(n,n.neck,.1,Math.sin(i*.5)*.2,0);break;case"mothra":cn(n,e,i),Fe(n,i,.22,1.6,.18),n.visual.position.y=Math.sin(i*1.4)*.08,P(n,n.neck,.1,Math.sin(i*.4)*.2,0);break;case"shimo":{const s=Math.sin(i*.8)*.02;n.visual.position.y=s,P(n,n.torso,s,0,Math.sin(i*.4)*.02),P(n,n.neck,Math.sin(i*.6)*.04,Math.sin(i*.4)*.12,0),pn(n,i,.08,.7);break}case"scylla":{const s=Math.sin(i*1.1)*.02;n.visual.position.y=s,P(n,n.torso,s,0,0),P(n,n.neck,Math.sin(i*.7)*.05,Math.sin(i*.5)*.12,0),n.legs?.forEach((a,r)=>{P(n,a.base,0,0,Math.sin(i*.9+r)*.04),P(n,a.limb.root,0,0,Math.sin(i*.8+r*.8)*.05)}),n.tentacles?.forEach((a,r)=>a.forEach((o,l)=>P(n,o,Math.sin(i*1.3+r+l)*.1,0,Math.sin(i+r*.7+l)*.12)));break}case"tiamat":{n.visual.position.y=Math.sin(i*1.2)*.04,n.segments?.forEach((s,a)=>P(n,s,Math.sin(i*.9+a*.45)*.05,Math.sin(i*.7+a*.35)*.09,0)),P(n,n.neck,0,0,0),P(n,n.head,Math.sin(i*.8)*.08,Math.sin(i*.5)*.25,0);break}case"behemoth":Bs(n,i,{speed:.85,tail:.05}),P(n,n.head,Math.sin(i*.5)*.05,Math.sin(i*.3)*.16,0);break;case"methuselah":Bs(n,i,{speed:.62,tail:.035}),P(n,n.neck,.08,Math.sin(i*.25)*.1,0);break;case"muto":cn(n,e,i),Fe(n,i,.1,2.4,.06),P(n,n.head,Math.sin(i*1.8)*.07,Math.sin(i*1.1)*.24,0),P(n,n.armL?.root,Math.sin(i*1.2)*.1,0,-.05),P(n,n.armR?.root,Math.sin(i*1.2+1)*.1,0,.05),P(n,n.jaw,Math.max(0,Math.sin(i*1.6))*.1,0,0);break;case"skullcrawler":Bs(n,i,{speed:1.35,tail:.1}),P(n,n.neck,.1,Math.sin(i*.9)*.16,0),P(n,n.head,0,Math.sin(i*.7)*.3,0),P(n,n.jaw,Math.max(0,Math.sin(i*.8))*.18,0,0);break;case"warbat":n.visual.position.y=Math.sin(i*1.4)*.06,n.segments?.forEach((s,a)=>P(n,s,Math.sin(i*1.1+a*.5)*.06,Math.sin(i*.8+a*.4)*.1,0)),Fe(n,i,.2,1.7,.14),P(n,n.head,Math.sin(i*.9)*.08,Math.sin(i*.6)*.24,0);break;case"anguirus":Bs(n,i,{speed:1,tail:.07}),P(n,n.head,Math.sin(i*.55)*.04,Math.sin(i*.4)*.18,0);break;case"baragon":Bs(n,i,{speed:1.5,tail:.09}),P(n,n.head,Math.sin(i*1.3)*.06,Math.sin(i*.8)*.3,0),P(n,n.jaw,Math.max(0,Math.sin(i*1.1))*.1,0,0);break;case"destoroyah":cn(n,e,i),Fe(n,i,.12,1,.08),P(n,n.head,Math.sin(i*.8)*.05,Math.sin(i*.5)*.2,0),P(n,n.armL?.root,.1+Math.sin(i*.7)*.05,0,-.06),P(n,n.armR?.root,.1+Math.sin(i*.7+1)*.05,0,.06);break;default:cn(n,e,i)}}function cv(n,t,e,i){switch(t){case"godzilla":ln(n,e,i,{amp:.48,armAmp:.3,armOut:.06});break;case"kong":ln(n,e,i,{amp:.38,armAmp:.6,armOut:.15}),P(n,n.torso,.32+Math.sin(e.walkPhase*2)*.03,0,0),P(n,n.neck,-.22,0,0);break;case"mecha":ln(n,e,i,{amp:.36,armAmp:.22,armOut:0}),P(n,n.torso,.04,0,0);break;case"ghidorah":ln(n,e,i,{amp:.42,armAmp:.1,armOut:.1}),Fe(n,i,.12,1.4,.15),n.necks?.forEach((s,a)=>s.chain.forEach((r,o)=>P(n,r,0,0,Math.sin(e.walkPhase+a+o*.4)*.05)));break;case"rodan":ln(n,e,i,{amp:.55,armAmp:.1,armOut:.1}),Fe(n,i,.2,2.2,.18);break;case"mothra":ln(n,e,i,{amp:.4,armAmp:.05,armOut:.1}),Fe(n,i,.3,3,.22);break;case"shimo":{const s=e.walkPhase||0,a=Math.abs(Math.sin(s))*.09;n.visual.position.y=a;const r=Math.sin(s)*.42;P(n,n.legFL.root,r,0,0),P(n,n.legBR.root,r,0,0),P(n,n.legFR.root,-r,0,0),P(n,n.legBL.root,-r,0,0),P(n,n.legFL.upper,Math.max(0,-r)*.7,0,0),P(n,n.legBR.upper,Math.max(0,-r)*.7,0,0),P(n,n.legFR.upper,Math.max(0,r)*.7,0,0),P(n,n.legBL.upper,Math.max(0,r)*.7,0,0),P(n,n.torso,Math.sin(s*2)*.025,0,Math.sin(s)*.02),P(n,n.neck,-Math.sin(s*2)*.03,0,0),pn(n,i,.08,1.5,s);break}case"scylla":{const s=e.walkPhase||0;n.visual.position.y=Math.abs(Math.sin(s))*.05,n.legs?.forEach((a,r)=>{const o=s+r*.8;P(n,a.base,0,Math.sin(o)*.1,0),P(n,a.limb.root,Math.sin(o)*.18,0,Math.sin(o)*.12),P(n,a.limb.upper,Math.max(0,Math.sin(o))*.3,0,0)}),n.tentacles?.forEach((a,r)=>a.forEach((o,l)=>P(n,o,Math.sin(s+r+l)*.08,0,Math.sin(s*.7+r+l)*.08)));break}case"tiamat":{const s=e.walkPhase||0;n.visual.position.y=Math.abs(Math.sin(s*.5))*.05,n.segments?.forEach((a,r)=>P(n,a,Math.sin(s+r*.4)*.05,Math.sin(s+r*.6)*.08,0));break}case"behemoth":Os(n,e,i,{amp:.4,bob:.08,tail:.06});break;case"methuselah":Os(n,e,i,{amp:.28,bob:.05,phases:[0,Math.PI,0,Math.PI],tail:.04});break;case"muto":ln(n,e,i,{amp:.45,armAmp:.45,armOut:.08}),Fe(n,i,.12,2.6,.1),P(n,n.neck,-.18,0,0);break;case"skullcrawler":Os(n,e,i,{amp:.55,bob:.05,tail:.1}),P(n,n.neck,.12,0,0);break;case"warbat":{const s=e.walkPhase||0;n.visual.position.y=Math.abs(Math.sin(s*.5))*.06,n.segments?.forEach((a,r)=>P(n,a,Math.sin(s+r*.4)*.07,Math.sin(s+r*.6)*.1,0)),Fe(n,i,.22,1.9,.16);break}case"anguirus":Os(n,e,i,{amp:.36,bob:.06,tail:.08});break;case"baragon":Os(n,e,i,{amp:.5,bob:.06,tail:.1});break;case"destoroyah":ln(n,e,i,{amp:.4,armAmp:.35,armOut:.1}),Fe(n,i,.14,1.4,.1);break;default:ln(n,e,i,{})}}function hv(n,t,e,i){ev(n);const s=n.family,a=t.dead,r=t.ragdoll;if(a||r){ov(n,t,e),t.hitPulse&&mh(n,t.hitPulse,t.hitDir||1),n.mouthGlow&&(n.mouthGlow.visible=!1);return}(t.speed||0)>.6&&t.grounded!==!1?cv(n,s,t,e):lv(n,s,t,e),t.block&&rv(n),t.hitPulse>0&&mh(n,t.hitPulse,t.hitDir||1);const c=t.attack;if(c){const h=di(c.t/c.dur);switch(c.kind){case"light":iv(n,h,s,c.alt);break;case"heavy":nv(n,h,s,n.def);break;case"special":sv(n,h,n.def,c);break;case"roar":av(n,h,s);break;case"bite":P(n,n.neck,-.35*Math.sin(h*Math.PI),0,0),P(n,n.head,-.25*Math.sin(h*Math.PI),0,0),P(n,n.jaw,.8*Math.sin(h*Math.PI),0,0);break;case"stomp":{const d=h<.4?Qx(h/.4):1-jx((h-.4)/.6);P(n,n.legR?.root,-1.2*d,0,0),P(n,n.legR?.upper,1.1*d,0,0),n.visual.position.y=-.08*(1-d);break}case"grab":P(n,n.armL?.root,-1.3*Math.sin(h*Math.PI),0,-.2),P(n,n.armR?.root,-1.3*Math.sin(h*Math.PI),0,.2),P(n,n.neck,-.2*Math.sin(h*Math.PI),0,0),P(n,n.jaw,.5*Math.sin(h*Math.PI),0,0);break;case"throw":{const d=Math.sin(h*Math.PI);P(n,n.armL?.root,-1.8*d,0,-.4*d),P(n,n.armR?.root,-1.8*d,0,.4*d),P(n,n.torso,-.4*d,0,0);break}case"dodge":n.visual.rotation.z=Math.sin(h*Math.PI)*.35,n.visual.position.y=-.1*Math.sin(h*Math.PI);break;case"axe":P(n,n.armR?.root,.9*Math.sin(h*Math.PI),0,0),P(n,n.armR?.upper,-1.8*Math.sin(h*Math.PI),0,0),P(n,n.torso,-.3*Math.sin(h*Math.PI),0,0);break}}if(n.glowParts){const h=n.def.build?.glow??.2,d=.65+Math.sin(e*2.2)*.15;for(const u of n.glowParts)u?.material?.emissiveIntensity!==void 0&&(u.material.emissiveIntensity=.4+h*d*2.2)}n.mouthGlow&&(n.mouthGlow.visible=!!(c&&(c.kind==="special"||c.kind==="roar"))),n.teamRing&&(n.teamRing.rotation.z+=i*.25)}function dv(n){return n.bases=new Map,n.visual.traverse(t=>{t&&t.isObject3D&&n.bases.set(t,{x:t.rotation.x,y:t.rotation.y,z:t.rotation.z})}),n}function uv(n,t){n.teamRingMat&&(n.teamRingMat.color.setHex(t),n.teamRingMat.opacity=.34)}const Ue=Math.PI*2,Yn=(n=0,t=0,e=0)=>new R(n,t,e);function na(n){return{r:n>>16&255,g:n>>8&255,b:n&255}}function fv(n,t,e,i=1){return`rgba(${Math.max(0,Math.min(255,n|0))},${Math.max(0,Math.min(255,t|0))},${Math.max(0,Math.min(255,e|0))},${i})`}function ve(n,t){const e=na(n);return fv(e.r+t,e.g+t,e.b+t)}function gh(n,t,e){const i=na(n),s=na(t);return Math.round(i.r+(s.r-i.r)*e)<<16|Math.round(i.g+(s.g-i.g)*e)<<8|Math.round(i.b+(s.b-i.b)*e)}function ni(n){let t=0;for(let e=0;e<n.length;e++)t=t*31+n.charCodeAt(e)>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ll(n=256){const t=document.createElement("canvas");return t.width=t.height=n,t}function cl(n,t,e,i){const s=n.getImageData(0,0,t,t),a=s.data;for(let r=0;r<a.length;r+=4){const o=(i()-.5)*e;a[r]=Math.max(0,Math.min(255,a[r]+o)),a[r+1]=Math.max(0,Math.min(255,a[r+1]+o)),a[r+2]=Math.max(0,Math.min(255,a[r+2]+o))}n.putImageData(s,0,0)}const co=new Map;function pv(n,t,e,i){const s=`${n}-${t}-${e}-${i}`;if(co.has(s))return co.get(s);const a=256,r=ll(a),o=ll(a),l=r.getContext("2d"),c=o.getContext("2d"),h=ni(s),d=na(e),u=na(i);l.fillStyle=ve(t,0),l.fillRect(0,0,a,a);const f=l.createLinearGradient(0,0,a,a);if(f.addColorStop(0,ve(t,14)),f.addColorStop(.55,ve(t,-6)),f.addColorStop(1,ve(e,6)),l.fillStyle=f,l.fillRect(0,0,a,a),c.fillStyle="#808080",c.fillRect(0,0,a,a),n==="fur"){for(let p=0;p<3400;p++){const x=h()*a,_=h()*a,y=4+h()*13,S=-1.3+h()*2.6;l.strokeStyle=h()>.45?ve(t,18+h()*22):ve(e,4+h()*12),l.lineWidth=.7+h()*1.2,l.beginPath(),l.moveTo(x,_),l.quadraticCurveTo(x+Math.cos(S)*y*.5,_+Math.sin(S)*y*.5,x+Math.cos(S)*y,_+Math.sin(S)*y),l.stroke(),c.strokeStyle=h()>.5?"#b8b8b8":"#5a5a5a",c.lineWidth=1,c.beginPath(),c.moveTo(x,_),c.lineTo(x+Math.cos(S)*y,_+Math.sin(S)*y),c.stroke()}for(let p=0;p<55;p++)l.fillStyle=ve(t,-18-h()*16),l.globalAlpha=.35,l.beginPath(),l.ellipse(h()*a,h()*a,5+h()*12,3+h()*8,h()*Ue,0,Ue),l.fill(),l.globalAlpha=1}else if(n==="metal"){for(let p=0;p<8;p++){l.strokeStyle=ve(e,0),l.lineWidth=2+h()*2;const x=p/8*a+h()*8;l.beginPath(),l.moveTo(0,x),l.lineTo(a,x),l.stroke(),c.strokeStyle="#4a4a4a",c.lineWidth=2,c.beginPath(),c.moveTo(0,x),c.lineTo(a,x),c.stroke()}for(let p=0;p<6;p++){const x=p/6*a+h()*10;l.strokeStyle=ve(e,4),l.lineWidth=1.5,l.beginPath(),l.moveTo(x,0),l.lineTo(x,a),l.stroke()}for(let p=0;p<70;p++){const x=h()*a,_=h()*a;l.fillStyle=ve(u,0),l.beginPath(),l.arc(x,_,1.2+h()*1.4,0,Ue),l.fill()}for(let p=0;p<36;p++){l.strokeStyle=ve(u,10+h()*20),l.globalAlpha=.35,l.lineWidth=.8;const x=h()*a,_=h()*a;l.beginPath(),l.moveTo(x,_),l.lineTo(x+8+h()*30,_+(h()-.5)*8),l.stroke()}l.globalAlpha=1;for(let p=0;p<24;p++)c.fillStyle=h()>.5?"#e0e0e0":"#3a3a3a",c.beginPath(),c.arc(h()*a,h()*a,1+h()*2,0,Ue),c.fill()}else if(n==="ice"){for(let p=0;p<90;p++){const x=h()*a,_=h()*a,y=4+h()*22;l.fillStyle=h()>.5?ve(i,10):ve(t,-14),l.globalAlpha=.25+h()*.35,l.beginPath();for(let S=0;S<5;S++){const T=S/5*Ue+h()*.5;l.lineTo(x+Math.cos(T)*y*(.5+h()*.5),_+Math.sin(T)*y*(.5+h()*.5))}l.closePath(),l.fill()}l.globalAlpha=1;for(let p=0;p<26;p++){l.strokeStyle=ve(i,25),l.globalAlpha=.6,l.lineWidth=.8+h();const x=h()*a,_=h()*a;l.beginPath(),l.moveTo(x,_),l.lineTo(x+(h()-.5)*60,_+(h()-.5)*60),l.stroke()}l.globalAlpha=1;for(let p=0;p<40;p++)c.fillStyle=h()>.5?"#d0d0d0":"#555",c.beginPath(),c.arc(h()*a,h()*a,1+h()*5,0,Ue),c.fill()}else{const p=n==="gold"?12:14;let x=0;for(let _=-8;_<a+12;_+=p*.68){for(let y=x%2?-p/2:0;y<a+p;y+=p){const S=p*(.48+h()*.12);l.beginPath(),l.ellipse(y+(h()-.5)*2,_+(h()-.5)*2,S,S*.66,0,0,Ue),l.fillStyle=h()>.5?ve(t,5+h()*14):ve(t,-12-h()*10),l.fill(),l.strokeStyle=ve(d,6),l.lineWidth=.9,l.stroke(),h()>.82&&(l.fillStyle=ve(u,10),l.globalAlpha=.55,l.beginPath(),l.ellipse(y-S*.15,_-S*.2,S*.4,S*.22,0,0,Ue),l.fill(),l.globalAlpha=1)}x++}if(n==="gold"){for(let _=0;_<50;_++)l.fillStyle=ve(i,30+h()*40),l.globalAlpha=.5,l.beginPath(),l.arc(h()*a,h()*a,.8+h()*2,0,Ue),l.fill();l.globalAlpha=1}for(let _=0;_<22;_++){l.strokeStyle=ve(e,0),l.globalAlpha=.5,l.lineWidth=.8;const y=h()*a,S=h()*a;l.beginPath(),l.moveTo(y,S),l.lineTo(y+10+h()*35,S+(h()-.5)*16),l.stroke()}l.globalAlpha=1;for(let _=0;_<40;_++)c.fillStyle=h()>.5?"#c8c8c8":"#505050",c.beginPath(),c.arc(h()*a,h()*a,1+h()*4,0,Ue),c.fill()}cl(l,a,n==="metal"?12:22,h),cl(c,a,45,h);const g=new wi(r);g.colorSpace=Ce,g.wrapS=g.wrapT=Hi,g.repeat.set(n==="fur"?2:1.4,n==="fur"?2:1.4),g.anisotropy=4;const M=new wi(o);M.wrapS=M.wrapT=Hi,M.repeat.copy(g.repeat);const m={map:g,bump:M};return co.set(s,m),m}const ho=new Map;function mv(n,t,e,i){const s=`${n}-${t}-${e}-${i}`;if(ho.has(s))return ho.get(s);const a=512,r=ll(a),o=r.getContext("2d"),l=ni(s),c=o.createLinearGradient(0,0,a,a);if(c.addColorStop(0,ve(e,0)),c.addColorStop(.5,ve(t,0)),c.addColorStop(1,ve(e,12)),o.fillStyle=c,o.fillRect(0,0,a,a),n==="moth"){o.fillStyle=ve(i,20),o.globalAlpha=.18;for(let d=0;d<14;d++)o.beginPath(),o.ellipse(l()*a,l()*a,18+l()*55,10+l()*30,l()*Ue,0,Ue),o.fill();o.globalAlpha=1;for(const[d,u,f]of[[140,250,56],[370,250,56],[110,120,30],[400,120,30]])o.fillStyle=ve(e,8),o.beginPath(),o.arc(d,u,f,0,Ue),o.fill(),o.strokeStyle=ve(i,35),o.lineWidth=5,o.stroke(),o.fillStyle=ve(i,20),o.globalAlpha=.8,o.beginPath(),o.arc(d,u,f*.55,0,Ue),o.fill(),o.globalAlpha=1,o.fillStyle=ve(e,-10),o.beginPath(),o.arc(d,u,f*.24,0,Ue),o.fill();o.strokeStyle=ve(e,-18),o.lineWidth=2.5,o.globalAlpha=.7;for(let d=0;d<26;d++){const u=l()*a,f=l()*a;o.beginPath(),o.moveTo(u,f),o.quadraticCurveTo(u+30,f+20,u+60,f+(l()-.5)*40),o.stroke()}o.globalAlpha=1}else{o.strokeStyle=ve(e,-22),o.globalAlpha=.85;for(let d=0;d<7;d++){const u=a*(.04+d*.14),f=20+l()*30;o.lineWidth=3.5,o.beginPath(),o.moveTo(u,f),o.quadraticCurveTo(u+60,220,u+20,a-10),o.stroke(),o.lineWidth=1.2;for(let g=0;g<4;g++){const M=.2+g*.18;o.beginPath(),o.moveTo(u+M*55,f+M*300),o.lineTo(u+M*55+50+l()*40,f+M*300+30+l()*40),o.stroke()}}o.globalAlpha=1;for(let d=0;d<26;d++){o.strokeStyle=ve(i,-30),o.globalAlpha=.18,o.lineWidth=1;const u=l()*a,f=l()*a;o.beginPath(),o.moveTo(u,f),o.lineTo(u+30+l()*60,f+(l()-.5)*20),o.stroke()}o.globalAlpha=1}cl(o,a,18,l);const h=new wi(r);return h.colorSpace=Ce,h.anisotropy=4,ho.set(s,h),h}function Xn(n,t,e,i,s={}){const{map:a,bump:r}=pv(n,t,e,i);return new jt({map:a,bumpMap:r,bumpScale:s.bumpScale??.07,color:s.color??16777215,roughness:s.roughness??(n==="metal"?.34:n==="ice"?.42:.72),metalness:s.metalness??(n==="metal"?.86:n==="ice"?.12:.04),emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??0,side:s.side??mn,transparent:!!s.transparent,opacity:s.opacity??1,flatShading:!!s.flatShading})}function si(n){const{primary:t,secondary:e,accent:i,eye:s,glow:a}=n.colors,r=n.style,o=n.build||{},l=Xn(r,t,e,i),c=Xn(r,gh(t,e,.55),e,i,{roughness:r==="metal"?.3:.78}),h=Xn(r,gh(t,i,.42),e,i,{roughness:.7}),d=o.glow??.2,u=Xn(r==="metal"?"metal":r==="ice"?"ice":"scales",i,e,t,{roughness:.5,metalness:r==="metal"?.8:.1,emissive:a,emissiveIntensity:d*.55}),f=new jt({color:a,emissive:a,emissiveIntensity:.6+d*2.2,roughness:.32,metalness:.2,toneMapped:!1}),g=new jt({color:s,emissive:s,emissiveIntensity:3.2,roughness:.15,toneMapped:!1}),M=Xn("scales",13352872,6182731,15261128,{roughness:.45,bumpScale:.03}),m=new jt({color:15261897,roughness:.4,metalness:.05}),p=new jt({color:2755853,roughness:.7,emissive:2752512,emissiveIntensity:.2}),x=new jt({color:1512722,roughness:.9}),_=Xn("metal",i,e,14213354,{roughness:.3,metalness:.92}),y=Xn("metal",e,t,i,{roughness:.38,metalness:.88}),S=new jt({map:mv(n.family==="mothra"?"moth":n.family==="ghidorah"?"gold":"bat",t,e,i),color:16777215,side:Ke,transparent:!0,opacity:.96,roughness:.62,metalness:.02,emissive:a,emissiveIntensity:d*.18}),T=new Ge({color:a,transparent:!0,opacity:.55,side:Ke,blending:ti,depthWrite:!1}),v=new Ge({color:a,transparent:!0,opacity:.8,blending:ti,depthWrite:!1});return{skin:l,dark:c,belly:h,plate:u,plateHot:f,eye:g,claw:M,teeth:m,mouth:p,scar:x,metal:_,metalDark:y,membrane:S,membraneGlow:T,beam:v,glow:a,glowStrength:d}}const uo=new Map;function wr(n,t){return uo.has(n)||uo.set(n,t()),uo.get(n)}const ge=(n,t=14,e=10)=>wr(`s${n}-${t}-${e}`,()=>new Li(n,t,e)),Wt=(n,t,e)=>wr(`b${n}-${t}-${e}`,()=>new ie(n,t,e)),we=(n,t,e,i=10)=>wr(`c${n}-${t}-${e}-${i}`,()=>new ke(n,t,e,i,1)),zt=(n,t,e=8)=>wr(`k${n}-${t}-${e}`,()=>new Ki(n,t,e));function H(n,t,e,i=0,s=0,a=0,r=0,o=0,l=0,c=1,h=1,d=1){const u=new lt(t,e);return u.position.set(i,s,a),u.rotation.set(r,o,l),u.scale.set(c,h,d),u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function Et(n,t=0,e=0,i=0,s=0,a=0,r=0){const o=new te;return o.position.set(t,e,i),o.rotation.set(s,a,r),n.add(o),o}function It(n,t,e,i,s,a,r,o,l=14,c=10){return H(n,ge(1,l,c),t,e,i,s,0,0,0,a,r,o)}function fr(n,t,e,i,s,a,r=8){const o=new R().subVectors(i,e),l=o.length(),c=H(n,we(a,s,l,r),t,(e.x+i.x)/2,(e.y+i.y)/2,(e.z+i.z)/2);return c.quaternion.setFromUnitVectors(new R(0,1,0),o.normalize()),c}function _e(n,t){const{x:e,y:i,z:s,upper:a,lower:r,r1:o=.32,r2:l=.24,r3:c=.18,mat:h,endMat:d,rot:u=[0,0,0]}=t,f=Et(n,e,i,s,u[0],u[1],u[2]);H(f,we(l,o,a,10),h,0,-a/2,0),H(f,ge(o*.95,10,8),h,0,0,0);const g=Et(f,0,-a,0);H(g,we(c,l,r,9),h,0,-r/2,0),H(g,ge(l,10,8),h,0,0,0);const M=Et(g,0,-r,0);return d&&H(M,ge(c*1.05,10,8),d,0,0,0),{root:f,upper:g,end:M,upperLen:a,lowerLen:r}}function yi(n,t,e=3,i=.16,s=.38,a=-.12,r=-.16){for(let o=0;o<e;o++){const l=(o/(e-1||1)-.5)*i*2;H(n,zt(.07,s,5),t,l,a,r,-Math.PI/2.5,0,0)}}function pr(n,t,e,i,s,a,r=.09,o=!1){for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*a;H(n,zt(r,r*2.4,4),t,c,i,s,o?Math.PI:0,0,0)}}function ai(n,t){const{mat:e,dark:i,eyeMat:s,teeth:a,mouth:r,claw:o,x:l=0,y:c=0,z:h=0,scale:d=1,snout:u=1,jaw:f=.34,horns:g=0,crest:M=!1,beak:m=!1,mech:p=!1,glowMat:x}=t,_=Et(n,l,c,h),y=It(_,e,0,0,0,.72*d,.6*d,.9*d,16,12);if(M&&(H(_,zt(.32*d,.85*d,5),i,0,.5*d,.35*d,-.25,0,0,1,1,.35),H(_,zt(.18*d,.55*d,5),e,0,.55*d,.05,-.1,0,0,1,1,.4)),g)for(const v of[-1,1])H(_,zt(.11*d,.75*d,5),o,v*.42*d,.35*d,.28*d,.7,0,v*.35);if(m){const v=Et(_,0,-.02*d,-.75*d);H(v,zt(.28*d,1.25*d,6),o,0,0,-.35*d,-Math.PI/2,0,0),H(v,zt(.18*d,.75*d,5),i,0,-.12*d,-.28*d,-Math.PI/2,0,0)}else{It(_,e,0,-.08*d,-.55*d,.55*d*u,.36*d,.72*d*u,14,10),H(_,Wt(.42*d,.12*d,.55*d),i,0,.2*d,-.52*d);for(const v of[-1,1])H(_,ge(.055*d,6,5),r,v*.18*d,.02*d,-1.14*d*u)}const S=p?.3:.34;for(const v of[-1,1])H(_,ge(.115*d,8,6),s,v*S*d,.2*d,-.6*d),H(_,ge(.06*d,6,5),r,v*S*d,.2*d,-.7*d),p&&H(_,Wt(.4*d,.08*d,.3*d),x||s,v*.16*d,.2*d,-.62*d);const T=Et(_,0,-.34*d,-.25*d);return It(T,i,0,-.02*d,-.42*d,.48*d,.16*d,.72*d,12,8),H(T,Wt(.42*d,.09*d,.6*d),r,0,.06*d,-.55*d),m||(pr(T,a,5,.08*d,-.86*d,.5*d,.055*d,!0),pr(_,a,5,-.18*d,-.88*d,.5*d,.055*d,!1)),{head:_,jaw:T,skull:y}}function pi(n,t){const{count:e=8,length:i=.9,r:s=.55,taper:a=.87,mat:r,plateMat:o,plateScale:l=1,x:c=0,y:h=0,z:d=0,droop:u=-.08,spikes:f=!0,side:g=0}=t,M=[];let m=Et(n,c,h,d);for(let p=0;p<e;p++){const x=s*Math.pow(a,p),_=Et(m);_.rotation.x=u,g&&(_.rotation.y=g);const y=H(_,we(x*a,x,i,9),r,0,0,i/2,Math.PI/2,0,0);y.scale.z=.92,f&&o&&H(_,zt(x*.42*l,x*1.1*l,4),o,0,x*.8,i*.5,.12,0,0,1,1,.42),M.push(_),m=Et(_,0,0,i)}return H(m,zt(s*.12,i*.9,6),r,0,0,i*.4,Math.PI/2,0,0),{segs:M,tip:m}}function Ui(n,t){const{side:e=1,span:i=6,mat:s,boneMat:a,glowMat:r,x:o=0,y:l=0,z:c=0,baseRot:h=[0,0,0],scallop:d=!0,fingers:u=4}=t,f=Et(n,o,l,c,h[0],h[1],h[2]);f.scale.x=e;const g=new vr;g.moveTo(0,.4),g.lineTo(i*.32,1.5),g.lineTo(i*.7,1.25),g.lineTo(i,.25),d?(g.lineTo(i*.9,-.8),g.lineTo(i*.72,-.25),g.lineTo(i*.6,-1.9),g.lineTo(i*.42,-.55),g.lineTo(i*.28,-2.1),g.lineTo(i*.14,-.65),g.lineTo(0,-1.3)):(g.lineTo(i*.85,-1.2),g.lineTo(i*.55,-.5),g.lineTo(i*.35,-1.7),g.lineTo(0,-1.3)),g.closePath();const M=new Dl(g,12),m=new lt(M,s);if(m.castShadow=!0,m.receiveShadow=!0,f.add(m),r){const x=new lt(new Hu(M),r);x.position.z=.02,f.add(x)}const p=[[i*.7,1.25],[i,.25],[i*.6,-1.9],[i*.28,-2.1]];for(let x=0;x<Math.min(u,p.length);x++){const[_,y]=p[x];fr(f,a,Yn(0,.1,0),Yn(_,y,0),.09,.035,6)}return fr(f,a,Yn(0,.1,0),Yn(i*.32,1.5,0),.14,.08,6),f}function Sd(n){const t=n.build||{},e=t.bulk||1,i=si(n),s=new te,a={family:"godzilla",def:n,mats:i,root:s,baseHeight:9.8},o=Et(s,0,4.05,0);a.pelvis=o,It(o,i.skin,0,0,0,1.22*e,.9,1.05,18,12),It(o,i.belly,0,-.1,-.55,.75*e,.55,.55,12,8);const l=Et(o,0,.62,0);a.torso=l,It(l,i.skin,0,1,0,1.35*e,1.55,1.02,18,14),It(l,i.belly,0,.9,-.62,.86*e,1.05,.5,14,10),It(l,i.skin,0,1.9,-.18,1.52*e,.9,1.05,16,10),It(l,i.dark,-1.25*e,2,0,.52,.5,.5,10,8),It(l,i.dark,1.25*e,2,0,.52,.5,.5,10,8),t.scars&&(H(l,Wt(.03,.5,.9),i.scar,-.45,1.15,-1,.2,0,-.25),H(l,Wt(.03,.35,.55),i.scar,.35,1.7,-1.02,.1,0,.2));const c=Et(l,0,2.45,-.35);a.neck=c,H(c,we(.55,.75,1.25,10),i.skin,0,.45,-.12,-.38,0,0);const h=ai(c,{mat:i.skin,dark:i.dark,eyeMat:i.eye,teeth:i.teeth,mouth:i.mouth,claw:i.claw,x:0,y:1.18,z:-.5,scale:t.head==="minus"?1.22:1.12,snout:t.head==="evolved"?1.05:t.head==="hell"?1.08:t.head==="minus"?1.24:1.18,crest:t.head==="evolved"||t.head==="hell",horns:t.head==="hell"?1:0,glowMat:i.plateHot});a.head=h.head,a.jaw=h.jaw,H(h.head,Wt(.4,.14,.55),i.plate,-.38,.36,-.55,.1,0,-.18),H(h.head,Wt(.4,.14,.55),i.plate,.38,.36,-.55,.1,0,.18),H(h.head,zt(.13,.5,5),i.plate,0,.42,.35,-.3,0,0);const d=_e(l,{x:-1.3*e,y:1.9,z:-.05,upper:1.45,lower:1.3,r1:.42,r2:.32,r3:.23,mat:i.skin,endMat:i.dark,rot:[.2,0,-.18]}),u=_e(l,{x:1.3*e,y:1.9,z:-.05,upper:1.45,lower:1.3,r1:.42,r2:.32,r3:.23,mat:i.skin,endMat:i.dark,rot:[.2,0,.18]});yi(d.end,i.claw,3,.13,.42,-.14,-.2),yi(u.end,i.claw,3,.13,.42,-.14,-.2),a.armL=d,a.armR=u;const f=_e(o,{x:-.68*e,y:-.15,z:0,upper:2.05,lower:1.75,r1:.62,r2:.46,r3:.36,mat:i.skin,endMat:i.dark,rot:[.02,0,-.03]}),g=_e(o,{x:.68*e,y:-.15,z:0,upper:2.05,lower:1.75,r1:.62,r2:.46,r3:.36,mat:i.skin,endMat:i.dark,rot:[.02,0,.03]});for(const y of[f,g])H(y.end,Wt(.7,.3,1.15),i.dark,0,-.16,-.28),yi(y.end,i.claw,3,.2,.42,-.22,-.72);a.legL=f,a.legR=g;const M=pi(o,{count:9,length:.82,r:.66*e,taper:.9,mat:i.skin,plateMat:i.plate,plateScale:t.plateScale||1,x:0,y:-.12,z:.95,droop:-.11});a.tail=M.segs,a.tailTip=M.tip;const m=t.plateScale||1,p=[[0,2.6,.9,.55],[0,2.1,.98,.85],[0,1.55,1.02,1],[0,.95,1.02,.9],[0,.35,.98,.72],[0,-.3,.92,.55]];for(const[y,S,T,v]of p){const E=H(l,zt(.32*v*m,1.5*v*m,4),i.plate,y,S,T,-.28,0,0,1,1,.34);t.evolved?H(E,Wt(.07,1.1*v,.5),i.plateHot,0,.2,.12,0,0,0):t.hell&&H(E,zt(.1*v*m,.95*v*m,4),i.plateHot,0,.16,.1,-.28,0,0,1,1,.34)}if(H(c,zt(.22*m,.9*m,4),i.plate,0,.7,.4,-.4,0,0,1,1,.3),H(c,zt(.17*m,.65*m,4),i.plate,0,.25,.5,-.4,0,0,1,1,.3),t.hell){const y=ni(n.id);for(let S=0;S<12;S++)H(l,Wt(.045,.26+y()*.62,.045),i.plateHot,(y()-.5)*1.1,.2+y()*1.35,-1.15,0,0,(y()-.5)*1.6);for(let S=0;S<7;S++){const T=S%2?1:-1;H(l,Wt(.045,.3+y()*.55,.045),i.plateHot,T*(.78+y()*.4),1.7+y()*.7,-.92,0,0,(y()-.5)*1.5)}for(let S=0;S<8;S++)H(o,Wt(.045,.22+y()*.42,.045),i.plateHot,(y()-.5)*1.4,(y()-.5)*.5,-1,0,0,(y()-.5)*1.7);for(const S of[d,u])H(S.root,Wt(.04,.8,.045),i.plateHot,0,-.72,-.4,0,0,.14),H(S.end,Wt(.035,.34,.04),i.plateHot,0,-.02,-.2,0,0,.25);for(const S of[f,g])H(S.root,Wt(.05,1.15,.05),i.plateHot,0,-1.05,-.56,0,0,.1),H(S.end,Wt(.04,.42,.045),i.plateHot,0,-.06,-.5,0,0,-.2);for(let S=0;S<6;S++)H(l,ge(.11,6,5),i.plateHot,0,.35+S*.45,1,0,0,0,1,1.7,.55);for(const S of[-1,1])H(h.head,zt(.1,.8,4),i.plate,S*.36,.46,.16,-.6,0,S*.6),H(h.head,zt(.055,.46,4),i.plateHot,S*.34,.52,.14,-.6,0,S*.6)}if(t.minus){const y=ni(n.id);for(let S=0;S<12;S++){const T=y()*Ue,v=.35+y()*.75;It(l,i.mouth,Math.cos(T)*v*e,.45+y()*1.65,-1-y()*.06,.08+y()*.15,.05+y()*.09,.035,6,5)}for(let S=0;S<6;S++)H(l,Wt(.04,.3+y()*.5,.05),i.scar,(y()-.5)*1.6*e,.7+y()*1.4,-1.06,0,0,(y()-.5)*.9);for(const S of[-1,1])H(l,zt(.13,.72,4),i.plate,S*1.2*e,2.28,.3,-.25,0,S*.45),H(c,zt(.11,.52,4),i.plate,S*.34,.88,.32,-.4,0,S*.4);for(const[S,T,v,E]of p)E<.8||H(l,Wt(.05,.95*E*m,.05),i.plateHot,S,T+.08,v+.08,-.28,0,0);pr(h.jaw,i.teeth,3,.1,-1,.45,.05,!0),pr(h.head,i.teeth,3,-.22,-1.02,.45,.05,!1)}const x=t.hell?-1.2:-.94,_=t.hell?1.35:1;return a.chestGlow=H(l,ge(.42,10,8),i.plateHot,0,1.15,x,0,0,0,_,1.4*_,.3*_),a.mouthGlow=H(h.jaw,ge(.16,8,6),i.plateHot,0,.06,-.72,0,0,0,1,.6,1.2),a.mouthGlow.visible=!1,a.glowParts=[a.chestGlow,a.mouthGlow],a.plateMats=[i.plate,i.plateHot],{group:s,rig:a,baseHeight:9.8}}function Ri(n,t,e,i,s,a=1){for(let r=0;r<e;r++){const o=s()*Ue,l=Math.sqrt(s()),c=Math.cos(o)*l*i[0],h=i[1]+(s()-.5)*i[3],d=Math.sin(o)*l*i[2],u=(.12+s()*.26)*a;H(n,zt(.055*a,u,4),s()>.5?t.dark:t.skin,c,h,d,s()*.5-.25,s()*Ue,s()*.5-.25)}}function gv(n){const t=n.build||{},e=si(n),i=new te,s={family:"kong",def:n,mats:e,root:i,baseHeight:9.1},a=ni(n.id),o=Et(i,0,3.55,0);s.pelvis=o,It(o,e.skin,0,0,0,1,.75,.9,16,12);const l=Et(o,0,.55,0);if(s.torso=l,It(l,e.skin,0,1,0,1.42,1.5,1.05,18,14),It(l,e.belly,0,.9,-.6,.85,1,.45,12,8),It(l,e.dark,-1.3,1.8,0,.55,.6,.6,10,8),It(l,e.dark,1.3,1.8,0,.55,.6,.6,10,8),Ri(l,e,90,[1.25,1.1,.8,1.7],a,1.25),Ri(o,e,35,[.9,0,.7,.8],a,1.1),t.scars)for(let p=0;p<3;p++)H(l,Wt(.025,.35+a()*.4,.55),e.scar,-.5+p*.4,1+a()*.6,-1.02,.2,0,-.3+a()*.6);const c=Et(l,0,2.15,-.3);s.neck=c,H(c,we(.55,.72,.85,10),e.skin,0,.2,0,-.2,0,0);const h=ai(c,{mat:e.skin,dark:e.dark,eyeMat:e.eye,teeth:e.teeth,mouth:e.mouth,claw:e.claw,x:0,y:.85,z:-.32,scale:1.35,snout:.95,crest:!1,horns:0});s.head=h.head,s.jaw=h.jaw,H(h.head,Wt(.95,.2,.55),e.dark,0,.35,-.5,.1,0,0);for(const p of[-1,1])It(h.head,e.dark,p*.75,.15,.05,.18,.3,.14,8,6),H(h.head,ge(.11,8,6),e.eye,p*.36,.18,-.62);H(h.head,Wt(.5,.25,.35),e.mouth,0,-.1,-.95),Ri(h.head,e,26,[.6,-.25,.4,.5],a,.9);const d=Et(h.head,0,-.3,-.3);H(d,zt(.3,.8+(t.beard||0)*.9,6),e.dark,0,-.3,-.3,Math.PI,0,0,1,1,.7),Ri(d,e,20,[.35,0,.3,.6],a,.9);const u=_e(l,{x:-1.32,y:1.75,z:0,upper:2.3,lower:2.05,r1:.58,r2:.42,r3:.3,mat:e.skin,endMat:e.dark,rot:[.1,0,-.12]}),f=_e(l,{x:1.32,y:1.75,z:0,upper:2.3,lower:2.05,r1:.58,r2:.42,r3:.3,mat:e.skin,endMat:e.dark,rot:[.1,0,.12]});for(const p of[u,f]){It(p.root,e.skin,0,-.75,0,.6,.9,.55,10,8),Ri(p.root,e,22,[.5,-.8,.4,1.2],a,1),Ri(p.upper,e,14,[.38,-.7,.3,1],a,.9),H(p.end,ge(.34,10,8),e.dark,0,-.05,0);for(let x=0;x<4;x++)H(p.end,we(.09,.11,.5,6),e.skin,(x-1.5)*.16,-.3,-.12,.2,0,0)}yi(u.end,e.claw,4,.14,.35,-.55,-.2),yi(f.end,e.claw,4,.14,.35,-.55,-.2),s.armL=u,s.armR=f;const g=_e(o,{x:-.6,y:-.1,z:0,upper:1.8,lower:1.6,r1:.62,r2:.48,r3:.38,mat:e.skin,endMat:e.dark,rot:[0,0,-.06]}),M=_e(o,{x:.6,y:-.1,z:0,upper:1.8,lower:1.6,r1:.62,r2:.48,r3:.38,mat:e.skin,endMat:e.dark,rot:[0,0,.06]});for(const p of[g,M])H(p.end,Wt(.75,.3,1.1),e.dark,0,-.15,-.3),yi(p.end,e.claw,4,.2,.3,-.18,-.7);s.legL=g,s.legR=M;const m=pi(o,{count:4,length:.5,r:.3,taper:.8,mat:e.skin,x:0,y:.1,z:.8,droop:-.25,spikes:!1});if(s.tail=m.segs,t.axe){const p=Et(f.end,0,-.25,-.05);H(p,we(.1,.13,3,8),e.metalDark,0,-.6,0);const x=new vr;x.moveTo(0,0),x.lineTo(.95,.35),x.lineTo(1.15,.85),x.lineTo(.95,1.35),x.lineTo(0,1.05),x.closePath();const _=new Ll(x,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.03,bevelSegments:1}),y=new lt(_,e.metal);y.position.set(.12,.35,-.08),y.rotation.y=Math.PI/2,y.castShadow=!0,p.add(y),H(p,Wt(.18,1.1,.3),e.plateHot,.55,1,0),t.armor&&(H(f.upper,we(.5,.55,.65,8),e.metal,0,-.45,0),H(u.upper,we(.5,.55,.65,8),e.metal,0,-.45,0),H(l,Wt(1.4,.25,.4),e.metalDark,0,1.7,-1)),s.axe=p}return s.headTop=9,{group:i,rig:s,baseHeight:9.1}}function xv(n){const t=si(n),e=new te,i={family:"mecha",def:n,mats:t,root:e,baseHeight:9.6},a=Et(e,0,4,0);i.pelvis=a,H(a,Wt(1.7,.8,1.2),t.metalDark,0,0,0),H(a,Wt(1.9,.16,1.35),t.plateHot,0,.25,-.1);const r=Et(a,0,.55,0);i.torso=r,H(r,Wt(2.4,2.5,1.4),t.metal,0,1.1,0),H(r,Wt(2.1,.18,1.5),t.metalDark,0,2.2,0),H(r,Wt(.18,1.4,.1),t.plateHot,0,1.2,-.73),H(r,ge(.34,10,8),t.plateHot,0,1.55,-.78),H(r,Wt(1.3,.55,.6),t.metalDark,0,.55,-.8),H(r,Wt(.9,.12,.2),t.plateHot,0,.55,-1.12);for(const g of[-1,1])H(r,Wt(.7,.8,.9),t.metalDark,g*1.5,2,0),H(r,we(.16,.2,.7,8),t.metal,g*1.55,2.45,.1,0,0,g*.2),H(r,zt(.12,.4,6),t.plateHot,g*1.55,2.9,.1);const o=Et(r,0,2.4,-.15);i.neck=o,H(o,we(.32,.4,.6,8),t.metalDark,0,.25,0);const l=ai(o,{mat:t.metal,dark:t.metalDark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.metal,x:0,y:.85,z:-.25,scale:1,snout:1.1,mech:!0,glowMat:t.plateHot});i.head=l.head,i.jaw=l.jaw,H(l.head,Wt(.95,.12,.55),t.plateHot,0,.22,-.6),H(l.head,Wt(.2,.5,.2),t.metal,0,.5,.3),H(l.head,zt(.1,.45,5),t.plateHot,0,.8,.3);const c=_e(r,{x:-1.35,y:1.8,z:0,upper:1.6,lower:1.45,r1:.4,r2:.32,r3:.26,mat:t.metal,endMat:t.metalDark,rot:[.1,0,-.14]}),h=_e(r,{x:1.35,y:1.8,z:0,upper:1.6,lower:1.45,r1:.4,r2:.32,r3:.26,mat:t.metal,endMat:t.metalDark,rot:[.1,0,.14]});for(const[g,M]of[[c,-1],[h,1]])H(g.upper,Wt(.5,.5,.6),t.metalDark,0,-.55,0),H(g.upper,Wt(.15,.5,.1),t.plateHot,M*.28,-.55,-.2),H(g.end,Wt(.5,.4,.55),t.metalDark,0,-.1,-.05),yi(g.end,t.metal,3,.14,.35,-.3,-.3);i.armL=c,i.armR=h;const d=_e(a,{x:-.75,y:-.2,z:0,upper:2,lower:1.8,r1:.45,r2:.36,r3:.3,mat:t.metal,endMat:t.metalDark,rot:[.03,0,-.03]}),u=_e(a,{x:.75,y:-.2,z:0,upper:2,lower:1.8,r1:.45,r2:.36,r3:.3,mat:t.metal,endMat:t.metalDark,rot:[.03,0,.03]});for(const[g,M]of[[d,-1],[u,1]])H(g.upper,Wt(.65,.7,.65),t.metalDark,0,-.65,0),H(g.upper,Wt(.16,.55,.1),t.plateHot,M*.34,-.65,-.15),H(g.end,Wt(.8,.35,1.25),t.metalDark,0,-.2,-.3),H(g.end,Wt(.5,.1,.3),t.plateHot,0,-.4,-.75);i.legL=d,i.legR=u;const f=pi(a,{count:8,length:.78,r:.42,taper:.88,mat:t.metal,plateMat:t.plateHot,plateScale:.6,x:0,y:0,z:.9,droop:-.08});i.tail=f.segs;for(let g=0;g<5;g++)H(r,Wt(.12,.9-g*.1,.6),t.metalDark,0,2.2-g*.42,.75+g*.03,-.3,0,0);return i.chestGlow=r.children.find(g=>g.material===t.plateHot),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:9.6}}function vv(n){const t=si(n),e=new te,i={family:"ghidorah",def:n,mats:t,root:e,baseHeight:12.4},a=Et(e,0,3.7,0);i.pelvis=a,It(a,t.skin,0,0,0,1.15,.8,1,16,12);const r=Et(a,0,.55,0);i.torso=r,It(r,t.skin,0,1,0,1.35,1.4,1,18,14),It(r,t.belly,0,.9,-.55,.8,.95,.45,12,8),Ri(r,t,20,[1.1,.9,.7,1.2],ni(n.id),.8);const o=Ui(r,{side:-1,span:7.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.9,y:1.9,z:.25,baseRot:[-1.15,.25,-.15]}),l=Ui(r,{side:1,span:7.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.9,y:1.9,z:.25,baseRot:[-1.15,-.25,.15]});i.wingL=o,i.wingR=l;const c=_e(a,{x:-.65,y:-.15,z:0,upper:1.9,lower:1.6,r1:.5,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,-.06]}),h=_e(a,{x:.65,y:-.15,z:0,upper:1.9,lower:1.6,r1:.5,r2:.38,r3:.28,mat:t.skin,endMat:t.dark,rot:[.05,0,.06]});for(const g of[c,h])H(g.end,Wt(.7,.3,1),t.dark,0,-.15,-.3),yi(g.end,t.claw,3,.18,.35,-.18,-.68);i.legL=c,i.legR=h;const d=[{x:-.62,y:1.8,z:-.35,out:-.75,len:.92,curve:.22,scale:.94},{x:0,y:2.1,z:-.55,out:0,len:1,curve:.05,scale:1.05},{x:.62,y:1.8,z:-.35,out:.75,len:.92,curve:-.22,scale:.94}];i.necks=[];for(const g of d){let M=Et(r,g.x,g.y,g.z);const m=[];for(let x=0;x<4;x++){const _=Et(M);_.rotation.x=-.28+x*.06,_.rotation.z=g.out*.22*(x===0?1:.5),H(_,we(.26-x*.025,.34-x*.02,g.len,8),t.skin,0,g.len/2,0);for(const y of[-1,1])H(_,zt(.08,.3,4),t.plate,y*.24,g.len*.5,.06,.2,0,y*1);m.push(_),M=Et(_,0,g.len,0)}const p=ai(M,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.25,z:-.35,scale:.95*g.scale,snout:1.05,horns:2,crest:!0});i.necks.push({chain:m,head:p.head,jaw:p.jaw,scale:g.scale})}i.head=i.necks[1].head,i.jaw=i.necks[1].jaw;const u=pi(a,{count:7,length:.7,r:.45,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.7,x:-.35,y:0,z:.85,droop:-.2,side:-.08}),f=pi(a,{count:7,length:.7,r:.45,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.7,x:.35,y:0,z:.85,droop:-.2,side:.08});return i.tail=[...u.segs,...f.segs],i.tailA=u.segs,i.tailB=f.segs,i.chestGlow=H(r,ge(.3,8,6),t.plateHot,0,1.3,-.85),i.glowParts=[i.chestGlow],i.heads=i.necks.map(g=>g.head),{group:e,rig:i,baseHeight:12.4}}function Mv(n){const t=si(n),e=new te,i={family:"rodan",def:n,mats:t,root:e,baseHeight:8.2},a=Et(e,0,3,0);i.pelvis=a,It(a,t.skin,0,0,0,.8,.7,1,14,10);const r=Et(a,0,.45,0);i.torso=r,It(r,t.skin,0,.65,-.2,.85,1,1.15,16,12),It(r,t.belly,0,.6,-.7,.55,.6,.4,10,8);const o=Ui(r,{side:-1,span:7.8,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.65,y:1.25,z:0,baseRot:[-1,.25,-.2]}),l=Ui(r,{side:1,span:7.8,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.65,y:1.25,z:0,baseRot:[-1,-.25,.2]});i.wingL=o,i.wingR=l;const c=Et(r,0,1.55,-.55);i.neck=c,H(c,we(.3,.42,.9,8),t.skin,0,.25,-.2,-.6,0,0);const h=ai(c,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.7,z:-.65,scale:.95,snout:.8,crest:!0,beak:!0});i.head=h.head,i.jaw=h.jaw,H(h.head,zt(.16,.9,5),t.plate,0,.55,.2,-.4,0,0,1,1,.35);const d=_e(a,{x:-.45,y:-.1,z:0,upper:1.55,lower:1.25,r1:.3,r2:.22,r3:.15,mat:t.skin,endMat:t.dark,rot:[.1,0,-.1]}),u=_e(a,{x:.45,y:-.1,z:0,upper:1.55,lower:1.25,r1:.3,r2:.22,r3:.15,mat:t.skin,endMat:t.dark,rot:[.1,0,.1]});for(const g of[d,u])H(g.end,Wt(.45,.18,.85),t.dark,0,-.1,-.3),yi(g.end,t.claw,3,.12,.32,-.12,-.62);i.legL=d,i.legR=u;const f=pi(a,{count:5,length:.55,r:.22,taper:.82,mat:t.skin,x:0,y:0,z:.75,droop:-.15,spikes:!1});return i.tail=f.segs,i.chestGlow=H(r,ge(.3,8,6),t.plateHot,0,.55,-.9,0,0,0,1,1.4,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:8.2}}function yv(n){const t=si(n),e=new te,i={family:"mothra",def:n,mats:t,root:e,baseHeight:7.6},a=Et(e,0,3.1,0);i.pelvis=a,It(a,t.skin,0,0,0,.6,.8,.8,12,10);const r=Et(a,0,.5,0);i.torso=r,It(r,t.skin,0,.55,0,.7,.85,.75,14,10),It(r,t.belly,0,.45,-.35,.5,.6,.4,10,8),Ri(r,t,45,[.6,.5,.55,.9],ni(n.id),.8);const o=Ui(r,{side:-1,span:7.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.5,y:1,z:.1,baseRot:[-.65,.35,-.15],scallop:!1,fingers:3}),l=Ui(r,{side:1,span:7.6,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.5,y:1,z:.1,baseRot:[-.65,-.35,.15],scallop:!1,fingers:3});i.wingL=o,i.wingR=l;const c=Et(r,0,1.35,-.2);i.neck=c,H(c,we(.3,.35,.45,8),t.skin,0,.2,0);const h=ai(c,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.55,z:-.2,scale:.75,snout:.7,crest:!0});i.head=h.head,i.jaw=h.jaw;for(const u of[-1,1]){const f=Et(h.head,u*.3,.45,.1);H(f,we(.035,.05,1.1,5),t.dark,0,.55,0,.25,0,u*.45),H(f,ge(.07,6,5),t.plateHot,0,1.1,.05)}for(let u=0;u<3;u++)for(const f of[-1,1]){const g=_e(a,{x:f*.35,y:-.1-u*.1,z:-.25+u*.3,upper:.9,lower:.8,r1:.1,r2:.08,r3:.05,mat:t.dark,endMat:t.dark,rot:[.2,f*.3,f*(.7+u*.1)]});i[`leg${f<0?"L":"R"}${u}`]=g}i.legL=i.legL0,i.legR=i.legR0;const d=pi(a,{count:4,length:.45,r:.2,taper:.8,mat:t.skin,x:0,y:0,z:.6,droop:-.2,spikes:!1});return i.tail=d.segs,i.chestGlow=H(r,ge(.22,8,6),t.plateHot,0,.5,-.45),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:7.6}}function _v(n){const t=si(n),e=new te,i={family:"shimo",def:n,mats:t,root:e,baseHeight:7.4},a=Et(e,0,3.35,.8);i.pelvis=a,It(a,t.skin,0,0,0,1.6,1.35,2,16,12),It(a,t.belly,0,-.5,-.3,1.2,.6,1.4,12,8);const r=Et(a,0,.15,-1.5);i.torso=r,It(r,t.skin,0,.1,-1,1.55,1.45,2.1,18,12),It(r,t.belly,0,-.45,-1,1.15,.7,1.5,12,8);const o=Et(r,0,.9,-2.5);i.neck=o,H(o,we(.7,.95,1.5,10),t.skin,0,.55,-.35,-.75,0,0);const l=ai(o,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:1.25,z:-1.05,scale:1.05,snout:1.25,crest:!0,horns:2});i.head=l.head,i.jaw=l.jaw,H(l.head,zt(.2,1.2,5),t.plate,0,.5,.4,-.5,0,0,1,1,.35),H(l.head,zt(.14,.8,5),t.plate,-.4,.45,.2,-.3,0,-.5),H(l.head,zt(.14,.8,5),t.plate,.4,.45,.2,-.3,0,.5);const c=[[-1.15,-2.1,"FL"],[1.15,-2.1,"FR"],[-1.15,1.7,"BL"],[1.15,1.7,"BR"]];for(const[u,f,g]of c){const M=g[0]==="F",m=_e(a,{x:u,y:-.4,z:f,upper:M?1.55:1.65,lower:M?1.35:1.4,r1:.42,r2:.32,r3:.24,mat:t.skin,endMat:t.dark,rot:[0,0,0]});H(m.end,Wt(.7,.3,1),t.dark,0,-.12,-.25),yi(m.end,t.claw,3,.18,.35,-.2,-.7),i[`leg${g}`]=m}i.legL=i.legFL,i.legR=i.legFR;const h=pi(a,{count:9,length:.72,r:.55,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:1,x:0,y:0,z:1.9,droop:-.05});i.tail=h.segs;const d=ni(n.id);for(let u=0;u<16;u++){const f=-3.2+d()*4.2,g=(d()-.5)*2.2,M=.5+d()*1.6;H(r,zt(.16+d()*.2,M,5),t.plate,g,1.25,f,(d()-.5)*.4,d()*Ue,(d()-.5)*.4)}for(const u of[-1,1])H(a,zt(.3,1.4,5),t.plate,u*1.2,1,.3,-.2,0,u*.35);return i.chestGlow=H(r,ge(.4,8,6),t.plateHot,0,.4,-2.7,0,0,0,1,1.3,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:7.4}}function bv(n){const t=si(n),e=new te,i={family:"scylla",def:n,mats:t,root:e,baseHeight:7.8},a=Et(e,0,4.2,0);i.pelvis=a,It(a,t.skin,0,0,0,1.4,1,1.6,16,12),It(a,t.belly,0,-.35,-.5,1,.55,1,12,8);const r=Et(a,0,.4,-.6);i.torso=r,It(r,t.skin,0,.2,-.6,1.15,1,1.4,14,10),Ri(r,t,15,[.9,.2,1,.9],ni(n.id),.7);const o=Et(r,0,.8,-1.3);i.neck=o,H(o,we(.35,.5,.8,8),t.skin,0,.2,-.35,-.7,0,0);const l=ai(o,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.65,z:-.85,scale:.9,snout:1,horns:2});i.head=l.head,i.jaw=l.jaw;for(let h=0;h<4;h++)H(l.head,ge(.07,6,5),t.eye,-.2+h%2*.4,.1+Math.floor(h/2)*.18,-.72);const c=[];for(let h=0;h<4;h++)for(const d of[-1,1]){const u=Et(a,d*1,-.1,-.6+h*.45);u.rotation.y=d*(.25+h*.18);const f=_e(u,{x:0,y:0,z:0,upper:2.3,lower:2.1,r1:.22,r2:.15,r3:.08,mat:t.skin,endMat:t.dark,rot:[.2,0,d*(.75+h*.06)]});f.root.rotation.z=d*(.7+h*.07),f.upper.rotation.x=-.25,H(f.end,zt(.1,.7,5),t.claw,0,-.25,0,Math.PI,0,0),c.push({base:u,limb:f,side:d,index:h})}i.legs=c,i.tentacles=[];for(let h=0;h<6;h++){const d=pi(r,{count:5,length:.5,r:.16,taper:.8,mat:t.skin,x:(h-2.5)*.24,y:0,z:-1.35,droop:.35+h*.02,spikes:!1,side:(h-2.5)*.15});i.tentacles.push(d.segs)}for(let h=0;h<5;h++)H(a,ge(.16,6,5),t.plateHot,(h-2)*.4,.55,.4,0,0,0,1,1.3,1);return i.chestGlow=H(r,ge(.3,8,6),t.plateHot,0,.3,-1.2),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:7.8}}function Sv(n){const t=si(n),e=new te,i={family:"tiamat",def:n,mats:t,root:e,baseHeight:9.4},s=Et(e,0,.45,1.8);i.pelvis=s;const a=[];let r=s;for(let l=0;l<11;l++){const c=Et(r);c.rotation.x=l===0?-.15:l<4?.22:-.16,c.rotation.z=Math.sin(l*.7)*.07;const h=.62*Math.pow(.9,l);H(c,we(h*.9,h,.86,10),t.skin,0,.43,0);for(const d of[-1,1])H(c,zt(h*.55,h*1.5,4),t.plate,d*h*.7,.45,0,0,0,d*(.9+.1*Math.sin(l)));H(c,zt(h*.35,h*1.4,4),t.plate,0,.42,-h*.5,-.2,0,0,1,1,.4),a.push(c),r=Et(c,0,.86,0)}i.segments=a,i.tail=a;const o=ai(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.2,z:-.35,scale:1.15,snout:1.2,horns:2,crest:!0});i.head=o.head,i.jaw=o.jaw,H(o.head,zt(.3,1.2,5),t.plate,0,.6,.35,-.5,0,0,1,1,.3);for(const l of[-1,1])H(o.head,zt(.15,.8,5),t.plate,l*.45,.45,.25,-.3,0,l*.7);for(const l of[-1,1]){const c=Et(a[3],l*.55,.3,0);H(c,zt(.35,1.6,4),t.membrane,0,-.5,0,0,0,l*1.1,1,1,.2)}return i.chestGlow=H(a[2],ge(.28,8,6),t.plateHot,0,.4,-.5),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:9.4}}function ra(n,t,e,i={}){const{frontZ:s=-1.7,backZ:a=1.55,x:r=1.1,y:o=-.25,frontUpper:l=1.65,frontLower:c=1.4,backUpper:h=1.85,backLower:d=1.55,r1:u=.42,r2:f=.32,r3:g=.24,clawScale:M=1}=i,m=[[-r,s,"FL"],[r,s,"FR"],[-r,a,"BL"],[r,a,"BR"]];for(const[p,x,_]of m){const y=_[0]==="F",S=_e(t,{x:p,y:o,z:x,upper:y?l:h,lower:y?c:d,r1:u,r2:f,r3:g,mat:e.skin,endMat:e.dark,rot:[0,0,0]});H(S.end,Wt(.72*M,.3*M,1*M),e.dark,0,-.12,-.28),yi(S.end,e.claw,3,.2,.36*M,-.2,-.72),n[`leg${_}`]=S}return n.legL=n.legFL,n.legR=n.legFR,n}function Zi(n,t,e,i,s,a=1){for(let r=0;r<e;r++){const o=s()*Ue,l=Math.sqrt(s()),c=Math.cos(o)*l*i[0],h=Math.sin(o)*l*i[2],d=(.35+s()*.9)*a;H(n,zt(.12*a+s()*.1*a,d,5),t.plate,c,i[1]+(s()-.5)*i[3],h,(s()-.5)*.6,s()*Ue,(s()-.5)*.6)}}function wv(n){const t=n.build||{},e=si(n),i=new te,s={family:"behemoth",def:n,mats:e,root:i,baseHeight:8.2},a=ni(n.id),o=Et(i,0,3.25,.9);s.pelvis=o,It(o,e.skin,0,0,0,1.55*(t.bulk||1),1.2,1.75,18,12);const l=Et(o,0,.2,-1.5);s.torso=l,It(l,e.skin,0,.1,-1,1.5,1.4,2,18,12),It(l,e.belly,0,-.5,-1,1.05,.7,1.45,12,8),Ri(l,e,120,[1.25,1,1.6,1.6],a,1.35),Ri(o,e,60,[1.25,0,1.4,1],a,1.2),Zi(l,e,16,[.9,1.55,1.5,.7],a,1.25),Zi(o,e,10,[.9,1.1,1.2,.5],a,1);const c=Et(l,0,1,-2.5);s.neck=c,H(c,we(.62,.9,1.1,10),e.skin,0,.35,-.45,-.8,0,0);const h=ai(c,{mat:e.skin,dark:e.dark,eyeMat:e.eye,teeth:e.teeth,mouth:e.mouth,claw:e.claw,x:0,y:.95,z:-1.2,scale:1.08,snout:1.15,horns:2,crest:!0});s.head=h.head,s.jaw=h.jaw;for(const u of[-1,1]){const f=Yn(u*.44,-.22,-.72),g=Yn(u*.78,-.35,-1.45),M=Yn(u*1.02,.4,-1.85);fr(h.head,e.claw,f,g,.16,.1,7),fr(h.head,e.claw,g,M,.1,.025,6)}H(h.head,zt(.18,.7,5),e.plate,0,.62,.3,-.4,0,0,1,1,.4),ra(s,o,e,{frontZ:-1.9,backZ:1.75,x:1.25,y:-.25,frontUpper:1.7,frontLower:1.45,backUpper:1.85,backLower:1.55,r1:.55,r2:.44,r3:.34,clawScale:1.3});const d=pi(o,{count:8,length:.78,r:.55,taper:.9,mat:e.skin,plateMat:e.plate,plateScale:1.1,x:0,y:0,z:1.65,droop:-.06});return s.tail=d.segs,Zi(l,e,8,[.6,1.5,.9,.5],a,1.4),s.chestGlow=H(l,ge(.4,8,6),e.plateHot,0,-.2,-2.55,0,0,0,1,1.4,.4),s.glowParts=[s.chestGlow],{group:i,rig:s,baseHeight:8.2}}function Ev(n){const t=si(n),e=new te,i={family:"methuselah",def:n,mats:t,root:e,baseHeight:8.4},s=ni(n.id),r=Et(e,0,3.35,.7);i.pelvis=r,It(r,t.skin,0,0,0,1.8,1.35,2.1,18,12);const o=Et(r,0,.1,-1.5);i.torso=o,It(o,t.skin,0,.1,-1,1.75,1.5,2.25,18,12),It(o,t.belly,0,-.55,-1,1.25,.7,1.6,12,8),It(o,t.dark,0,.95,0,2.1,.95,2.55,20,12),It(r,t.dark,0,.95,.1,1.9,.85,1.9,18,10),Zi(o,t,24,[1.9,1.45,2.2,.9],s,1.5),Zi(r,t,16,[1.6,1.35,1.7,.7],s,1.35),Ri(o,t,60,[1.75,.2,2,1.1],s,1.15),Ri(r,t,30,[1.5,.1,1.5,.8],s,1);const l=Et(o,0,.45,-2.9);i.neck=l,H(l,we(.7,1,1.1,10),t.skin,0,.15,-.5,-.95,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.45,z:-1.15,scale:1.18,snout:1.2,horns:2,crest:!0});i.head=c.head,i.jaw=c.jaw;for(const d of[-1,1])H(c.head,zt(.16,1,5),t.plate,d*.5,.45,.15,-.3,0,d*.6);ra(i,r,t,{frontZ:-2,backZ:1.8,x:1.35,y:-.3,frontUpper:1.75,frontLower:1.5,backUpper:1.95,backLower:1.65,r1:.6,r2:.5,r3:.4,clawScale:1.4});const h=pi(r,{count:8,length:.8,r:.62,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:1.3,x:0,y:0,z:1.8,droop:-.04});return i.tail=h.segs,i.chestGlow=H(o,ge(.38,8,6),t.plateHot,0,-.15,-2.7,0,0,0,1,1.5,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:8.4}}function Tv(n){const t=si(n),e=new te,i={family:"muto",def:n,mats:t,root:e,baseHeight:8.9},s=ni(n.id),r=Et(e,0,4,0);i.pelvis=r,It(r,t.skin,0,0,0,.72,.85,.9,14,10);const o=Et(r,0,.55,0);i.torso=o,It(o,t.skin,0,.95,-.1,.82,1.25,.85,16,12),It(o,t.belly,0,.8,-.6,.55,.8,.35,10,8);for(let p=0;p<8;p++)H(o,zt(.11,.6,4),t.plate,(s()-.5)*.9,.8+s()*1,.55,-.5,0,(s()-.5)*.4,1,1,.35);const l=Et(o,0,1.75,-.35);i.neck=l,H(l,we(.26,.42,.85,8),t.skin,0,.25,-.15,-.45,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.72,z:-.55,scale:.82,snout:1.35,crest:!0,horns:2});i.head=c.head,i.jaw=c.jaw;for(const p of[-1,1])H(c.head,zt(.12,1,5),t.plate,p*.28,.5,.15,-.55,0,p*.35);const h=_e(o,{x:-.85,y:1.25,z:-.1,upper:2.1,lower:2,r1:.2,r2:.15,r3:.09,mat:t.skin,endMat:t.dark,rot:[.15,0,-.18]}),d=_e(o,{x:.85,y:1.25,z:-.1,upper:2.1,lower:2,r1:.2,r2:.15,r3:.09,mat:t.skin,endMat:t.dark,rot:[.15,0,.18]});for(const[p,x]of[[h,-1],[d,1]])H(p.upper,zt(.09,.8,4),t.plate,x*.14,-1,.05,.1,0,x*.5),H(p.end,zt(.07,.55,4),t.claw,0,-.35,-.1,Math.PI,0,0),yi(p.end,t.claw,3,.1,.5,-.25,-.2);i.armL=h,i.armR=d;const u=_e(r,{x:-.48,y:-.1,z:0,upper:2.15,lower:1.8,r1:.3,r2:.22,r3:.14,mat:t.skin,endMat:t.dark,rot:[.1,0,-.06]}),f=_e(r,{x:.48,y:-.1,z:0,upper:2.15,lower:1.8,r1:.3,r2:.22,r3:.14,mat:t.skin,endMat:t.dark,rot:[.1,0,.06]});for(const p of[u,f])H(p.end,Wt(.42,.2,.95),t.dark,0,-.1,-.32),yi(p.end,t.claw,3,.12,.4,-.12,-.72);i.legL=u,i.legR=f;const g=Ui(o,{side:-1,span:3,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.6,y:1.5,z:.2,baseRot:[-1.35,.35,-.2],fingers:3}),M=Ui(o,{side:1,span:3,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.6,y:1.5,z:.2,baseRot:[-1.35,-.35,.2],fingers:3});i.wingL=g,i.wingR=M;const m=pi(r,{count:9,length:.55,r:.3,taper:.86,mat:t.skin,plateMat:t.plate,plateScale:.6,x:0,y:0,z:.7,droop:-.12});return i.tail=m.segs,i.chestGlow=H(o,ge(.24,8,6),t.plateHot,0,.65,-.72,0,0,0,1,1.5,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:8.9}}function Av(n){const t=si(n),e=new te,i={family:"skullcrawler",def:n,mats:t,root:e,baseHeight:7},s=ni(n.id),r=Et(e,0,2.45,1.05);i.pelvis=r,It(r,t.skin,0,0,0,.95,.85,1.5,16,12);const o=Et(r,0,.05,-1.35);i.torso=o,It(o,t.skin,0,.05,-.8,1,.9,1.45,16,12),It(o,t.belly,0,-.35,-.8,.72,.5,1,10,8),Zi(o,t,12,[.75,.7,1.1,.4],s,.8);const l=Et(o,0,.15,-1.85);i.neck=l,H(l,we(.4,.55,.7,8),t.skin,0,.15,-.3,-.55,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.35,z:-.75,scale:1.45,snout:1.6,crest:!1});i.head=c.head,i.jaw=c.jaw,It(c.head,t.dark,0,.28,-.1,.75,.22,.85,12,8);for(const d of[-1,1])H(c.head,zt(.12,.7,4),t.plate,d*.5,.38,.15,-.2,0,d*.8);ra(i,r,t,{frontZ:-1.7,backZ:1.55,x:1.05,y:-.2,frontUpper:1.5,frontLower:1.3,backUpper:1.65,backLower:1.4,r1:.38,r2:.28,r3:.18,clawScale:1.15});for(const d of["legFL","legFR"]){const u=i[d];u&&u.upper.scale.setScalar(1.15)}const h=pi(r,{count:10,length:.72,r:.48,taper:.9,mat:t.skin,plateMat:t.plate,plateScale:.7,x:0,y:0,z:1.35,droop:-.05});return i.tail=h.segs,i.chestGlow=H(o,ge(.26,8,6),t.plateHot,0,.2,-1.7,0,0,0,1,1.3,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:7}}function Rv(n){const t=si(n),e=new te,i={family:"warbat",def:n,mats:t,root:e,baseHeight:8.8};ni(n.id);const s=Et(e,0,.7,2.6);i.pelvis=s;const a=[];let r=s;for(let h=0;h<10;h++){const d=Et(r);d.rotation.x=h<3?-.08:h<6?.14:-.1;const u=.62*Math.pow(.91,h);H(d,we(u*.92,u,.8,9),t.skin,0,.4,0),H(d,zt(u*.4,u*1.6,4),t.plate,0,.35,-u*.4,-.3,0,0,1,1,.35);for(const f of[-1,1])H(d,zt(u*.3,u*1.2,4),t.plate,f*u*.6,.4,0,0,0,f*1.1);a.push(d),r=Et(d,0,.8,0)}i.segments=a,i.tail=a;const o=Ui(a[3],{side:-1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:-.5,y:.35,z:0,baseRot:[-1,.3,-.25],fingers:4}),l=Ui(a[3],{side:1,span:6.2,mat:t.membrane,boneMat:t.dark,glowMat:t.membraneGlow,x:.5,y:.35,z:0,baseRot:[-1,-.3,.25],fingers:4});i.wingL=o,i.wingR=l;const c=ai(r,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.25,z:-.35,scale:1,snout:1.15,horns:2,crest:!0});i.head=c.head,i.jaw=c.jaw;for(const h of[-1,1])H(c.head,zt(.1,.9,5),t.plate,h*.36,.5,.2,-.4,0,h*.5);for(let h=0;h<5;h++)H(a[h+2],ge(.14,6,5),t.plateHot,0,.5,.18,0,0,0,1,1.2,1);return i.chestGlow=H(a[2],ge(.24,8,6),t.plateHot,0,.55,-.5),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:8.8}}function Cv(n){const t=si(n),e=new te,i={family:"anguirus",def:n,mats:t,root:e,baseHeight:7.2},s=ni(n.id),r=Et(e,0,2.75,.9);i.pelvis=r,It(r,t.skin,0,0,0,1.2,.9,1.45,16,12);const o=Et(r,0,.05,-1.35);i.torso=o,It(o,t.skin,0,.05,-.8,1.25,1,1.7,16,12),It(o,t.belly,0,-.4,-.8,.9,.55,1.15,10,8),It(o,t.dark,0,.65,.1,1.45,.7,1.85,18,10),It(r,t.dark,0,.65,0,1.35,.65,1.4,16,10),Zi(o,t,30,[1.25,1,1.6,.5],s,1.15),Zi(r,t,18,[1.1,.95,1.2,.4],s,1);const l=Et(o,0,.35,-2.1);i.neck=l,H(l,we(.42,.6,.9,8),t.skin,0,.2,-.4,-.8,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.6,z:-.95,scale:1,snout:1.15,horns:2,crest:!0});i.head=c.head,i.jaw=c.jaw;for(const d of[-1,1])H(c.head,zt(.12,1.1,5),t.plate,d*.32,.5,.2,-.35,0,d*.4);ra(i,r,t,{frontZ:-1.65,backZ:1.5,x:1.05,y:-.2,frontUpper:1.45,frontLower:1.25,backUpper:1.55,backLower:1.35,r1:.42,r2:.34,r3:.24,clawScale:1.1});const h=pi(r,{count:8,length:.68,r:.42,taper:.88,mat:t.skin,plateMat:t.plate,plateScale:.9,x:0,y:0,z:1.35,droop:-.06});return i.tail=h.segs,H(h.tip,ge(.55,10,8),t.dark,0,0,.2,0,0,0,1,1,1.3),Zi(h.tip,t,10,[.45,.1,.5,.3],s,.9),i.chestGlow=H(o,ge(.26,8,6),t.plateHot,0,.1,-2.25,0,0,0,1,1.3,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:7.2}}function Pv(n){const t=si(n),e=new te,i={family:"baragon",def:n,mats:t,root:e,baseHeight:6.7},s=ni(n.id),r=Et(e,0,2.45,.8);i.pelvis=r,It(r,t.skin,0,0,0,1,.82,1.2,14,10);const o=Et(r,0,.05,-1.15);i.torso=o,It(o,t.skin,0,.05,-.7,1.05,.92,1.4,16,12),It(o,t.belly,0,-.35,-.7,.78,.5,.95,10,8),Zi(o,t,10,[.85,.85,1.1,.4],s,.7);const l=Et(o,0,.4,-1.8);i.neck=l,H(l,we(.36,.5,.75,8),t.skin,0,.2,-.3,-.7,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.55,z:-.8,scale:.92,snout:1.05,crest:!0});i.head=c.head,i.jaw=c.jaw,H(c.head,zt(.16,1.25,6),t.plate,0,.62,-.25,-.35,0,0);for(const d of[-1,1]){const u=Et(c.head,d*.52,.35,.15,.1,0,d*.65);H(u,zt(.28,1.1,4),t.membrane,0,.35,0,0,0,0,1,1,.18)}ra(i,r,t,{frontZ:-1.45,backZ:1.3,x:.9,y:-.18,frontUpper:1.3,frontLower:1.15,backUpper:1.45,backLower:1.25,r1:.34,r2:.27,r3:.18,clawScale:1});const h=pi(r,{count:7,length:.62,r:.36,taper:.87,mat:t.skin,plateMat:t.plate,plateScale:.7,x:0,y:0,z:1.2,droop:-.08});return i.tail=h.segs,i.chestGlow=H(o,ge(.32,8,6),t.plateHot,0,0,-1.85,0,0,0,1.2,1.5,.5),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:6.7}}function Lv(n){const t=si(n),e=new te,i={family:"destoroyah",def:n,mats:t,root:e,baseHeight:10},s=ni(n.id),r=Et(e,0,4.1,0);i.pelvis=r,It(r,t.skin,0,0,0,1.15,.9,1,16,12);const o=Et(r,0,.55,0);i.torso=o,It(o,t.skin,0,1.1,0,1.32,1.5,1,18,14),It(o,t.belly,0,1,-.55,.8,1,.42,12,8);for(let p=0;p<9;p++)H(o,zt(.16+s()*.12,1.1+s()*.9,5),t.plate,0,2.1-p*.22,.72+p*.02,-.35,0,0,1,1,.4);const l=Et(o,0,2.35,-.2);i.neck=l,H(l,we(.34,.48,.8,8),t.skin,0,.3,-.1,-.3,0,0);const c=ai(l,{mat:t.skin,dark:t.dark,eyeMat:t.eye,teeth:t.teeth,mouth:t.mouth,claw:t.claw,x:0,y:.9,z:-.3,scale:1.12,snout:1.2,horns:2,crest:!0});i.head=c.head,i.jaw=c.jaw,H(c.head,zt(.2,1.75,6),t.plate,0,.7,.2,-.5,0,0);for(const p of[-1,1])H(c.head,zt(.11,1.05,5),t.plate,p*.4,.48,.28,-.35,0,p*.5);const h=Ui(o,{side:-1,span:6.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:-.9,y:1.8,z:.3,baseRot:[-1.1,.3,-.2],fingers:4}),d=Ui(o,{side:1,span:6.4,mat:t.membrane,boneMat:t.plate,glowMat:t.membraneGlow,x:.9,y:1.8,z:.3,baseRot:[-1.1,-.3,.2],fingers:4});i.wingL=h,i.wingR=d;const u=_e(o,{x:-1.25,y:1.8,z:0,upper:1.85,lower:1.7,r1:.34,r2:.26,r3:.18,mat:t.skin,endMat:t.dark,rot:[.1,0,-.18]}),f=_e(o,{x:1.25,y:1.8,z:0,upper:1.85,lower:1.7,r1:.34,r2:.26,r3:.18,mat:t.skin,endMat:t.dark,rot:[.1,0,.18]});for(const[p,x]of[[u,-1],[f,1]])H(p.upper,zt(.1,.9,5),t.plate,x*.22,-.9,.1,0,0,x*.7),yi(p.end,t.claw,3,.16,.55,-.22,-.25);i.armL=u,i.armR=f;const g=_e(r,{x:-.68,y:-.15,z:0,upper:2.05,lower:1.85,r1:.44,r2:.34,r3:.25,mat:t.skin,endMat:t.dark,rot:[.05,0,-.05]}),M=_e(r,{x:.68,y:-.15,z:0,upper:2.05,lower:1.85,r1:.44,r2:.34,r3:.25,mat:t.skin,endMat:t.dark,rot:[.05,0,.05]});for(const p of[g,M])H(p.end,Wt(.65,.3,1.05),t.dark,0,-.15,-.3),yi(p.end,t.claw,3,.18,.42,-.18,-.72);i.legL=g,i.legR=M;const m=pi(r,{count:9,length:.72,r:.48,taper:.89,mat:t.skin,plateMat:t.plate,plateScale:1,x:0,y:0,z:.85,droop:-.1});return i.tail=m.segs,i.chestGlow=H(o,ge(.4,8,6),t.plateHot,0,1.1,-.82,0,0,0,1.1,1.5,.4),i.glowParts=[i.chestGlow],{group:e,rig:i,baseHeight:10}}const Dv={godzilla:Sd,kong:gv,mecha:xv,ghidorah:vv,rodan:Mv,mothra:yv,shimo:_v,scylla:bv,tiamat:Sv,behemoth:wv,methuselah:Ev,muto:Tv,skullcrawler:Av,warbat:Rv,anguirus:Cv,baragon:Pv,destoroyah:Lv};function Iv(n){const e=(Dv[n.family]||Sd)(n),i=new te,s=e.group,a=n.height/e.baseHeight;s.scale.setScalar(a),i.add(s);const r=e.rig;r.def=n,r.scale=a,r.visual=s,r.outer=i,r.height=n.height,dv(r);const o=new yr(n.height*.55,n.height*.62,40),l=new Ge({color:5227519,transparent:!0,opacity:.32,side:Ke,depthWrite:!1,blending:ti}),c=new lt(o,l);return c.rotation.x=-Math.PI/2,c.position.y=.15,i.add(c),r.teamRing=c,r.teamRingMat=l,i.userData.monsterId=n.id,i.userData.rig=r,{group:i,rig:r,scale:a}}const Ai=[{id:"godzilla2014",name:"Godzilla 2014",short:"GODZILLA",era:"2014",family:"godzilla",tagline:"The King of the Monsters awakens.",bio:"A primordial apex predator, awakened by mankind's reckless tampering with nature. Broad, scarred and impossibly heavy, this Godzilla fights with raw mass and ancient instinct.",colors:{primary:4869447,secondary:2895659,accent:8226170,eye:16757854,glow:8378623},height:108,mass:9e4,speed:20,runSpeed:35,health:1250,stamina:100,attack:72,defense:82,speedStat:55,power:88,style:"scales",build:{bulk:1.12,plateScale:1,head:"broad",glow:.15,scars:!0},abilities:{light:"Claw Swipe",heavy:"Tail Slam",special:"Atomic Breath",grab:"Jaw Lock",roar:"Alpha Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:40,cooldown:9,range:290,color:9431039,secondary:3112191,desc:"A sustained torrent of nuclear plasma that burns through anything in its path.",beamDuration:4,beamWidth:2.1,beamTick:.11,beamDamage:.32,beamBuilding:2.4,beamSplashRadius:16,beamSplash:1.1,beamShake:.16,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzilla2019",name:"Godzilla 2019",short:"GODZILLA",era:"2019",family:"godzilla",tagline:"The alpha titan. The balance of nature.",bio:"Risen from the deep and crowned by the titans, this Godzilla is larger, more powerful and more aggressive. His dorsal plates burn with a hotter, brighter nuclear fire.",colors:{primary:4014400,secondary:2304039,accent:7240308,eye:16762477,glow:6737151},height:118,mass:99634,speed:21,runSpeed:37,health:1380,stamina:100,attack:80,defense:86,speedStat:58,power:94,style:"scales",build:{bulk:1.16,plateScale:1.18,head:"broad",glow:.28,scars:!1},abilities:{light:"Claw Swipe",heavy:"Tail Whip",special:"Atomic Breath",grab:"Jaw Lock",roar:"Alpha Call",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:44,cooldown:10,range:305,color:9431039,secondary:3112191,desc:"A colossal atomic torrent that floods the battlefield with nuclear fire.",beamDuration:4.15,beamWidth:2.15,beamTick:.105,beamDamage:.32,beamBuilding:2.5,beamSplashRadius:17,beamSplash:1.15,beamShake:.17,beamStatus:"burn"},combo:["light","heavy","light"]},{id:"godzilla2021",name:"Godzilla 2021",short:"GODZILLA",era:"2021",family:"godzilla",tagline:"A force of nature. An unstoppable will.",bio:"Scarred by war and driven by instinct, this Godzilla is a battle-hardened king. Every step shakes the earth; every breath cuts through steel and stone.",colors:{primary:3488572,secondary:1975333,accent:8162701,eye:16765562,glow:6279935},height:120,mass:102e3,speed:22,runSpeed:38,health:1420,stamina:105,attack:84,defense:87,speedStat:60,power:97,style:"scales",build:{bulk:1.18,plateScale:1.24,head:"broad",glow:.34,scars:!0},abilities:{light:"Claw Swipe",heavy:"Tail Slam",special:"Atomic Breath",grab:"Jaw Lock",roar:"King's Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:46,cooldown:9,range:320,color:10481407,secondary:3112191,desc:"Superheated atomic plasma, held on target until steel and stone give way.",beamDuration:4.3,beamWidth:2.25,beamTick:.105,beamDamage:.32,beamBuilding:2.6,beamSplashRadius:19,beamSplash:1.2,beamShake:.18,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaEvolved",name:"Godzilla Evolved",short:"EVOLVED",era:"2024",family:"godzilla",tagline:"Evolution perfected by nuclear fire.",bio:"A new form forged in the fires of Hollow Earth. Leaner, faster and charged with crimson energy, the Evolved King is the most dangerous Godzilla ever recorded.",colors:{primary:2895667,secondary:1448478,accent:9060178,eye:16730723,glow:16727416},height:124,mass:105e3,speed:25,runSpeed:43,health:1460,stamina:115,attack:92,defense:84,speedStat:70,power:100,style:"scales",build:{bulk:1.08,plateScale:1.38,head:"evolved",glow:.72,scars:!1,evolved:!0},abilities:{light:"Rending Claw",heavy:"Tail Cleave",special:"Spiral Breath",grab:"Jaw Lock",roar:"Evolution Roar",dodge:"Blink Step",jump:"Seismic Stomp"},special:{type:"beam",name:"Spiral Atomic Breath",damage:56,cooldown:12,range:350,color:16743080,secondary:11869183,desc:"A spiraling column of unstable nuclear energy that keeps boring through its target.",beamDuration:4.6,beamWidth:2.45,beamTick:.1,beamDamage:.33,beamBuilding:2.8,beamSplashRadius:22,beamSplash:1.3,beamShake:.22,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaInHell",name:"Godzilla in Hell",short:"IN HELL",era:"2015",family:"godzilla",tagline:"Damnation has a king.",bio:"Dragged into the infernal pit, the King of the Monsters clawed his way through every circle of Hell and came back charred in its fire. His hide is cracked basalt, his dorsal plates run molten, and his breath burns with the fury of the damned.",colors:{primary:1774610,secondary:591366,accent:4856850,eye:16742954,glow:16726538},height:126,mass:108e3,speed:23,runSpeed:40,health:1490,stamina:112,attack:94,defense:86,speedStat:64,power:101,style:"scales",build:{bulk:1.14,plateScale:1.5,head:"hell",glow:1,scars:!0,hell:!0},abilities:{light:"Hellclaw",heavy:"Infernal Tail",special:"Hellfire Breath",grab:"Abyssal Maw",roar:"Damnation Roar",dodge:"Cinder Step",jump:"Hell Drop"},special:{type:"beam",name:"Hellfire Breath",damage:58,cooldown:12,range:345,color:16742954,secondary:11538432,desc:"A roaring column of infernal plasma that scorches the earth and leaves only ash.",beamDuration:4.7,beamWidth:2.5,beamTick:.1,beamDamage:.34,beamBuilding:2.9,beamSplashRadius:23,beamSplash:1.35,beamShake:.24,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"godzillaMinusZero",name:"Godzilla Minus Zero",short:"MINUS ZERO",era:"2026",family:"godzilla",tagline:"Zero is not an option.",bio:"Two years after Japan was reduced to zero, the monster returned fully regenerated — larger, angrier and harder to kill than ever. This Godzilla regrows torn flesh mid-battle, charges its overgrown dorsal plates with atomic fire and unleashes a heat ray meant to end the world.",colors:{primary:3487027,secondary:1381653,accent:7171430,eye:16764778,glow:15267583},height:130,mass:112e3,speed:19,runSpeed:34,health:1520,stamina:106,attack:99,defense:84,speedStat:56,power:104,style:"scales",build:{bulk:1.08,plateScale:1.72,head:"minus",glow:.95,scars:!0,minus:!0,regen:2.6},abilities:{light:"Regenerating Claw",heavy:"Dorsal Tail",special:"Atomic Breath",grab:"Jaw Lock",roar:"Minus Zero Roar",dodge:"Weight Shift",jump:"Seismic Stomp"},special:{type:"beam",name:"Atomic Breath",damage:62,cooldown:12,range:365,color:15267583,secondary:4161023,desc:"An overcharged heat ray fed by every dorsal plate, hot enough to erase a city block.",beamDuration:5,beamWidth:2.6,beamTick:.09,beamDamage:.35,beamBuilding:3.1,beamSplashRadius:28,beamSplash:1.45,beamShake:.28,beamStatus:"burn"},combo:["light","light","heavy"]},{id:"kong2017",name:"King Kong 2017",short:"KONG",era:"2017",family:"kong",tagline:"The king of Skull Island.",bio:"A titanic silverback raised in a world of monsters. Kong is fast, cunning and brutally strong, fighting with fists, grapples and a protector's fury.",colors:{primary:3812130,secondary:1906193,accent:7033408,eye:14266986,glow:16757086},height:96,mass:55e3,speed:28,runSpeed:48,health:1180,stamina:120,attack:78,defense:72,speedStat:78,power:86,style:"fur",build:{bulk:1.05,beard:.3,axe:!1,armor:!1,scars:!0},abilities:{light:"Hammer Fist",heavy:"Overhead Smash",special:"Ground Slam",grab:"Grapple",roar:"Island Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"shockwave",name:"Ground Slam",damage:36,cooldown:8,range:44,color:14133099,secondary:8015138,desc:"A thunderous two-fisted slam that buckles the earth."},combo:["light","light","heavy"]},{id:"kong2021",name:"King Kong 2021",short:"KONG",era:"2021",family:"kong",tagline:"The axe. The king. The challenger.",bio:"Older, scarred and armed with a battle-axe carved from a Godzilla dorsal plate, Kong is ready to challenge the throne of the titans.",colors:{primary:4404007,secondary:2365970,accent:8151113,eye:14728566,glow:16761446},height:112,mass:62e3,speed:29,runSpeed:50,health:1280,stamina:125,attack:86,defense:76,speedStat:80,power:92,style:"fur",build:{bulk:1.1,beard:.62,axe:!0,armor:!1,scars:!0},abilities:{light:"Axe Feint",heavy:"Axe Cleave",special:"Thunder Axe",grab:"Grapple",roar:"Kong Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"cleave",name:"Thunder Axe",damage:44,cooldown:10,range:40,color:16761963,secondary:16742958,desc:"A charged axe strike that detonates on impact."},combo:["light","heavy","heavy"]},{id:"kong2024",name:"King Kong 2024",short:"KONG",era:"2024",family:"kong",tagline:"The protector of Hollow Earth.",bio:"Armored, wiser and stronger than ever, Kong has become the guardian of a hidden world. His thunder-charged axe and battle gauntlet make him a match for any titan.",colors:{primary:4864043,secondary:2365971,accent:9071440,eye:16765562,glow:16765803},height:118,mass:68e3,speed:30,runSpeed:52,health:1340,stamina:130,attack:90,defense:82,speedStat:83,power:95,style:"fur",build:{bulk:1.15,beard:.72,axe:!0,armor:!0,scars:!0},abilities:{light:"Gauntlet Jab",heavy:"Axe Cleave",special:"Thunder Axe",grab:"Grapple",roar:"Hollow Earth Roar",dodge:"Knuckle Roll",jump:"Leap Slam"},special:{type:"cleave",name:"Thunder Axe",damage:46,cooldown:10,range:42,color:16765803,secondary:16747054,desc:"A Hollow Earth-charged axe blow that tears through buildings."},combo:["light","heavy","heavy"]},{id:"mechagodzilla",name:"Mechagodzilla",short:"MECHAGODZILLA",era:"2021",family:"mecha",tagline:"The apex of human destruction.",bio:"A weapon built by humanity to kill gods. Faster and more precise than any living titan, Mechagodzilla is driven by a malevolent artificial intelligence.",colors:{primary:5988456,secondary:2303789,accent:10134445,eye:16723261,glow:16720435},height:116,mass:12e4,speed:26,runSpeed:46,health:1320,stamina:95,attack:89,defense:90,speedStat:72,power:93,style:"metal",build:{bulk:1,plateScale:1.1,head:"mech",glow:1,scars:!1,mech:!0},abilities:{light:"Piston Punch",heavy:"Rocket Kick",special:"Proton Scream",grab:"Tractor Grip",roar:"System Override",dodge:"Thruster Dash",jump:"Rocket Stomp"},special:{type:"beam",name:"Proton Scream",damage:40,cooldown:8,range:240,color:16730719,secondary:16715792,desc:"A red proton laser that cuts through anything in its path."},combo:["light","light","heavy"]},{id:"ghidorah",name:"King Ghidorah",short:"GHIDORAH",era:"2019",family:"ghidorah",tagline:"The golden death. The false king.",bio:"A three-headed hydra from beyond the stars. Ghidorah is a living extinction event, commanding storms and firing gravity beams from each of his three maws.",colors:{primary:10123826,secondary:4864536,accent:14203226,eye:16771466,glow:16765773},height:145,mass:141056,speed:24,runSpeed:42,health:1580,stamina:120,attack:95,defense:80,speedStat:66,power:100,style:"gold",build:{bulk:1,wingSpan:2.4,glow:.5,necks:3},abilities:{light:"Talon Rake",heavy:"Tail Lash",special:"Gravity Beams",grab:"Triple Bite",roar:"Titan Call",dodge:"Wing Gust",jump:"Wing Slam"},special:{type:"tripleBeam",name:"Gravity Beams",damage:52,cooldown:10,range:330,color:16769658,secondary:16757504,desc:"Three sustained gravity beams that hammer the target from all three heads.",beamDuration:4.4,beamWidth:1.75,beamTick:.11,beamDamage:.12,beamPerBeamTick:!0,beamBuilding:2.2,beamSplashRadius:20,beamSplash:1.2,beamShake:.2},combo:["light","heavy","light"]},{id:"rodan",name:"Rodan",short:"RODAN",era:"2019",family:"rodan",tagline:"The fire demon of the volcano.",bio:"A volcanic pterosaur whose wingbeats ignite the sky. Rodan is a living hurricane, dive-bombing foes in a trail of molten rock and ash.",colors:{primary:7220769,secondary:3347472,accent:12082235,eye:16757575,glow:16739118},height:76,mass:39e3,speed:36,runSpeed:62,health:980,stamina:135,attack:82,defense:62,speedStat:95,power:84,style:"scales",build:{bulk:.86,wingSpan:2.8,glow:.45,crest:!0},abilities:{light:"Beak Strike",heavy:"Wing Buffet",special:"Firestorm Dive",grab:"Talon Grab",roar:"Volcanic Screech",dodge:"Aerial Roll",jump:"Take Flight"},special:{type:"firestorm",name:"Firestorm Dive",damage:40,cooldown:9,range:80,color:16751165,secondary:16726784,desc:"A blazing dive that carpets the ground in fire."},combo:["light","light","heavy"]},{id:"mothra",name:"Mothra",short:"MOTHRA",era:"2019",family:"mothra",tagline:"The queen of the monsters.",bio:"A radiant guardian of life, Mothra fights with divine light and selfless courage. Her wings scatter healing scales and searing god rays across the battlefield.",colors:{primary:9075804,secondary:4011046,accent:16049832,eye:8388577,glow:8388577},height:62,mass:18e3,speed:34,runSpeed:58,health:900,stamina:145,attack:74,defense:60,speedStat:92,power:80,style:"fur",build:{bulk:.8,wingSpan:3.2,glow:.9,antennae:!0},abilities:{light:"Claw Flurry",heavy:"Wing Gale",special:"God Rays",grab:"Silk Bind",roar:"Queen's Song",dodge:"Scale Drift",jump:"Hover"},special:{type:"godrays",name:"God Rays",damage:30,cooldown:9,range:220,color:11075561,secondary:3790591,desc:"Piercing beams of divine light that sear titan flesh."},combo:["light","light","heavy"]},{id:"shimo",name:"Shimo",short:"SHIMO",era:"2024",family:"shimo",tagline:"The first titan. The ice age made flesh.",bio:"An ancient quadruped titan whose breath can freeze continents. Shimo is slow to anger and utterly relentless once roused, armored in glacial crystal.",colors:{primary:10467528,secondary:5400698,accent:15005695,eye:10481919,glow:7068927},height:94,mass:13e4,speed:18,runSpeed:32,health:1520,stamina:110,attack:84,defense:95,speedStat:50,power:96,style:"ice",build:{bulk:1.3,spikes:1.3,glow:.6},abilities:{light:"Crystal Ram",heavy:"Glacial Tail",special:"Absolute Zero",grab:"Frost Bite",roar:"Ancient Call",dodge:"Ice Slide",jump:"Glacier Stomp"},special:{type:"freezeBeam",name:"Absolute Zero Breath",damage:34,cooldown:9,range:220,color:12449535,secondary:5228799,desc:"A beam of absolute cold that freezes everything it touches."},combo:["light","heavy","light"]},{id:"scylla",name:"Scylla",short:"SCYLLA",era:"2019",family:"scylla",tagline:"The many-legged terror of the deep.",bio:"A colossal arachnid titan with a nest of writhing tentacles. Scylla poisons the earth and drains the life from everything in her path.",colors:{primary:4865362,secondary:2234921,accent:9202336,eye:12815359,glow:11623679},height:82,mass:72e3,speed:25,runSpeed:40,health:1080,stamina:115,attack:80,defense:74,speedStat:72,power:83,style:"scales",build:{bulk:1.1,legs:8,glow:.5},abilities:{light:"Leg Skewer",heavy:"Tentacle Slam",special:"Acid Spray",grab:"Tentacle Coil",roar:"Chitin Screech",dodge:"Skitter",jump:"Leg Launch"},special:{type:"acid",name:"Acid Spray",damage:32,cooldown:8,range:70,color:14090078,secondary:8257326,desc:"A corrosive spray that melts steel and stone."},combo:["light","light","heavy"]},{id:"tiamat",name:"Tiamat",short:"TIAMAT",era:"2021",family:"tiamat",tagline:"The serpent beneath the waves.",bio:"A colossal sea serpent that coils through sunken temples and storm-tossed waters. Tiamat strikes with blinding speed and crushing constriction.",colors:{primary:2378328,secondary:1059379,accent:5151912,eye:8388584,glow:3991762},height:86,mass:76e3,speed:31,runSpeed:48,health:1120,stamina:125,attack:83,defense:70,speedStat:84,power:86,style:"scales",build:{bulk:.95,fins:1.2,glow:.4},abilities:{light:"Fang Lunge",heavy:"Coil Slam",special:"Abyssal Torrent",grab:"Constrict",roar:"Abyss Roar",dodge:"Wave Slip",jump:"Breach"},special:{type:"beam",name:"Abyssal Torrent",damage:37,cooldown:9,range:235,color:8388592,secondary:43208,desc:"A pressurized jet of abyssal water that punches through concrete."},combo:["light","heavy","light"]},{id:"behemoth",name:"Behemoth",short:"BEHEMOTH",era:"2019",family:"behemoth",tagline:"The mountain that walks.",bio:"A living landslide of muscle, fur and crystal. Behemoth tears through the earth with tusks the size of buildings and a roar that cracks bedrock.",colors:{primary:5916209,secondary:2957592,accent:10193506,eye:16757575,glow:8257487},height:108,mass:86e3,speed:19,runSpeed:33,health:1520,stamina:118,attack:84,defense:94,speedStat:48,power:91,style:"fur",build:{bulk:1.34,beard:.9,tusks:1.25,crystal:1.1,glow:.38,scars:!0},abilities:{light:"Tusk Gore",heavy:"Mountain Slam",special:"Tundra Quake",grab:"Crushing Embrace",roar:"Bedrock Bellow",dodge:"Earth Shrug",jump:"Glacier Stomp"},special:{type:"shockwave",name:"Tundra Quake",damage:46,cooldown:9,range:66,color:8257487,secondary:3051380,desc:"A seismic hammer that lifts the battlefield and shatters everything nearby."},combo:["light","heavy","light"]},{id:"methuselah",name:"Methuselah",short:"METHUSELAH",era:"2019",family:"methuselah",tagline:"A mountain range with a heartbeat.",bio:"The oldest living fortress. Methuselah carries an entire ecosystem on a shell of stone and root, and grinds armies to dust beneath it.",colors:{primary:6118218,secondary:2828834,accent:9411448,eye:16765562,glow:10354570},height:116,mass:168e3,speed:14,runSpeed:26,health:1760,stamina:130,attack:78,defense:100,speedStat:40,power:93,style:"scales",build:{bulk:1.5,shell:1.35,moss:!0,glow:.3},abilities:{light:"Stone Ram",heavy:"Shell Crush",special:"Cataclysm Shell",grab:"Root Bind",roar:"Epoch Call",dodge:"Tectonic Shift",jump:"Mountain Fall"},special:{type:"pulse",name:"Cataclysm Shell",damage:44,cooldown:10,range:74,color:10354570,secondary:4028994,desc:"The shell splits open and releases a radial shockwave of ancient seismic force."},combo:["light","heavy","heavy"]},{id:"muto",name:"MUTO",short:"MUTO",era:"2014",family:"muto",tagline:"The parasite that feeds on gods.",bio:"A nightmare of chitin and needle-limbs. The MUTO drains nuclear energy from titans and cities alike, moving in bursts too fast for the eye.",colors:{primary:4011056,secondary:1578002,accent:9062966,eye:16735037,glow:16727342},height:92,mass:62e3,speed:31,runSpeed:54,health:1060,stamina:132,attack:84,defense:64,speedStat:84,power:86,style:"scales",build:{bulk:.82,legs:4,claws:1.4,glow:.65,insect:!0},abilities:{light:"Needle Rake",heavy:"Wing Spike",special:"EMP Burst",grab:"Energy Drain",roar:"Chitin Screech",dodge:"Skitter Dash",jump:"Hive Leap"},special:{type:"pulse",name:"EMP Burst",damage:38,cooldown:8,range:70,color:16738877,secondary:8003071,desc:"A radial electromagnetic detonation that fries circuitry and titan nerves."},combo:["light","light","heavy"]},{id:"skullcrawler",name:"Skullcrawler",short:"SKULLCRAWLER",era:"2017",family:"skullcrawler",tagline:"The hunger beneath the island.",bio:"A burrowing horror with a skull too large for its body. Skullcrawlers hunt in packs, stripping carcasses and cities down to the bone.",colors:{primary:7037522,secondary:3025443,accent:12167557,eye:16765803,glow:16756782},height:74,mass:42e3,speed:35,runSpeed:60,health:980,stamina:138,attack:87,defense:60,speedStat:90,power:83,style:"scales",build:{bulk:.88,skull:1.5,tail:1.25,glow:.34,burrower:!0},abilities:{light:"Bone Bite",heavy:"Skull Charge",special:"Bonebreaker Rush",grab:"Devour",roar:"Hollow Screech",dodge:"Burrow Slip",jump:"Pounce"},special:{type:"cleave",name:"Bonebreaker Rush",damage:40,cooldown:8,range:54,color:16756782,secondary:9063698,desc:"A low, unstoppable charge that tears through foundations and bone."},combo:["light","light","heavy"]},{id:"warbat",name:"Warbat",short:"WARBAT",era:"2021",family:"warbat",tagline:"The serpent of the storm canopy.",bio:"A winged constrictor that rides hurricane winds and strikes from above. Its venom burns like acid and its coils can crush a titan's ribs.",colors:{primary:4861272,secondary:2167595,accent:10968271,eye:16743167,glow:13917439},height:88,mass:46e3,speed:33,runSpeed:56,health:1040,stamina:140,attack:81,defense:63,speedStat:87,power:85,style:"scales",build:{bulk:.86,wingSpan:2.6,coils:1.2,glow:.55,venom:!0},abilities:{light:"Fang Lunge",heavy:"Coil Whip",special:"Venom Gale",grab:"Constrict",roar:"Storm Shriek",dodge:"Wing Slip",jump:"Sky Drop"},special:{type:"firestorm",name:"Venom Gale",damage:39,cooldown:9,range:82,color:13917439,secondary:6036106,desc:"A hurricane of corrosive venom that strips armor and scorches the ground."},combo:["light","heavy","light"]},{id:"anguirus",name:"Anguirus",short:"ANGUIRUS",era:"1955",family:"anguirus",tagline:"The spiked guardian of the old world.",bio:"A loyal and stubborn war beast wrapped in a shell of interlocking spikes. Anguirus rolls into a living cannonball and bowls through entire city blocks.",colors:{primary:5200440,secondary:2435864,accent:10201706,eye:16765803,glow:16756782},height:80,mass:74e3,speed:23,runSpeed:38,health:1420,stamina:120,attack:78,defense:99,speedStat:54,power:88,style:"scales",build:{bulk:1.28,shell:1.5,spikes:1.6,glow:.28,clubTail:!0},abilities:{light:"Spike Ram",heavy:"Club Tail",special:"Spike Ball",grab:"Shell Lock",roar:"Guardian Roar",dodge:"Shell Roll",jump:"Spike Drop"},special:{type:"shockwave",name:"Spike Ball",damage:42,cooldown:9,range:58,color:16756782,secondary:7035418,desc:"Anguirus curls into a spiked wrecking ball and detonates the ground on impact."},combo:["light","heavy","light"]},{id:"baragon",name:"Baragon",short:"BARAGON",era:"1965",family:"baragon",tagline:"The horn that splits the earth.",bio:"A burrowing kaiju with a furnace in its chest. Baragon erupts from below in a spray of magma, then vanishes before the smoke clears.",colors:{primary:7028014,secondary:3020562,accent:11889219,eye:16764779,glow:16734751},height:70,mass:38e3,speed:30,runSpeed:52,health:960,stamina:136,attack:79,defense:67,speedStat:82,power:81,style:"scales",build:{bulk:1,horn:1.2,ears:1.4,glow:.62,burrower:!0},abilities:{light:"Horn Gore",heavy:"Magma Claw",special:"Magma Burrow",grab:"Burrow Drag",roar:"Furnace Roar",dodge:"Tunnel Dash",jump:"Eruption Leap"},special:{type:"firestorm",name:"Magma Burrow",damage:36,cooldown:8,range:68,color:16734751,secondary:9051392,desc:"Baragon tunnels beneath the target and erupts in a ring of molten rock."},combo:["light","light","heavy"]},{id:"destoroyah",name:"Destoroyah",short:"DESTOROYAH",era:"1995",family:"destoroyah",tagline:"The oxygen destroyer made flesh.",bio:"A demon of micro-oxygen and rage. Destoroyah is the final predator, a winged executioner whose ray unmakes matter at the molecular level.",colors:{primary:4854808,secondary:1837066,accent:11743548,eye:16722493,glow:16719677},height:132,mass:112e3,speed:28,runSpeed:46,health:1540,stamina:124,attack:97,defense:82,speedStat:72,power:100,style:"scales",build:{bulk:1.08,wingSpan:2.2,horn:1.5,glow:.9,demon:!0},abilities:{light:"Claw Reap",heavy:"Tail Guillotine",special:"Micro-Oxygen Ray",grab:"Oxygen Grip",roar:"Destroyer Scream",dodge:"Wing Flick",jump:"Hell Drop"},special:{type:"beam",name:"Micro-Oxygen Ray",damage:50,cooldown:11,range:310,color:16730730,secondary:9044016,desc:"A screaming beam of micro-oxygen that disintegrates steel, stone and flesh.",beamDuration:4.2,beamWidth:2,beamTick:.105,beamDamage:.31,beamBuilding:2.7,beamSplashRadius:18,beamSplash:1.25,beamShake:.2,beamStatus:"burn"},combo:["light","heavy","light"]}],Nv=Object.fromEntries(Ai.map(n=>[n.id,n])),fo=[5227519,16731486,16765773,9109370],po=["ALPHA","OMEGA","GAMMA","DELTA"];function An(n){return Nv[n]||Ai[0]}const hl=Math.PI*2,$e=(n,t,e)=>Math.max(t,Math.min(e,n)),wn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Uv=new Set(["beam","tripleBeam","freezeBeam","godrays"]),wd=n=>Uv.has(n?.type),kv=n=>n?.beamDuration??(wd(n)?1.8:1.15);function Fv(n){const t=n.attack/100,e=n.height;return{light:{dur:.52,hit:.28,range:e*.44,arc:.95,damage:9+t*11,force:6+t*7,stamina:4,cd:.04},heavy:{dur:.94,hit:.5,range:e*.56,arc:.8,damage:18+t*19,force:14+t*12,stamina:12,cd:.35},tail:{dur:.82,hit:.4,range:e*.72,arc:1.85,damage:14+t*13,force:12+t*9,stamina:10,cd:.25},bite:{dur:.62,hit:.3,range:e*.36,arc:.62,damage:12+t*15,force:8+t*7,stamina:5,cd:.08},stomp:{dur:.82,hit:.56,range:e*.46,arc:hl,damage:14+t*13,force:16+t*11,stamina:10,cd:.4,aoe:!0},grab:{dur:1.5,hit:.34,range:e*.34,arc:.7,damage:6,force:10,stamina:14,cd:3},roar:{dur:1.5,hit:.18,range:0,arc:hl,damage:0,force:0,stamina:4,cd:4.5},axe:{dur:1,hit:.52,range:e*.55,arc:.8,damage:22+t*20,force:18+t*12,stamina:14,cd:.6}}}class mo{constructor(t){this.m=t,this.think=0,this.target=null,this.blockTimer=0,this.strafe=Math.random()>.5?1:-1,this.strafeTimer=0,this.rampage=!1,this.attackCooldown=0,this.specialWish=0}update(t){const e=this.m;if(e.dead||e.state.grabbed||(this.think-=t,this.attackCooldown-=t,this.blockTimer-=t,this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=1.5+Math.random()*2.5,this.strafe*=-1),this.think>0))return;this.think=.18+Math.random()*.18;const i=e.game.monsters.filter(g=>g!==e&&!g.dead&&g.team!==e.team);let s=null,a=1e9;for(const g of i){const M=e.root.position.distanceTo(g.root.position);M<a&&(a=M,s=g)}!s&&e.game.mode==="battle"&&e.game.player&&e.game.player.team!==e.team&&!e.game.player.dead&&(s=e.game.player,a=e.root.position.distanceTo(s.root.position)),this.target=s,e.target=s;const r=e.intent;if(r.moveX=0,r.moveZ=0,r.run=!1,r.block=!1,r.attack=null,r.special=!1,r.dodge=!1,r.jump=!1,r.grab=!1,r.roar=!1,e.state.ragdoll)return;if(!s){const g=e.game.city.buildings.filter(y=>!y.destroyed);if(!g.length)return;let M=null,m=1e9;for(const y of g){const S=Math.hypot(y.x-e.root.position.x,y.z-e.root.position.z);S<m&&(m=S,M=y)}if(!M)return;const p=M.x-e.root.position.x,x=M.z-e.root.position.z,_=Math.hypot(p,x);_>Math.max(M.width,M.depth)*.7+e.radius+8?(r.moveX=p/(_||1),r.moveZ=x/(_||1),r.run=_>90):(r.aimYaw=Math.atan2(-p,-x),this.attackCooldown<=0&&(r.attack=Math.random()>.55?"heavy":"light",this.attackCooldown=.9+Math.random()*.8));return}const o=s.root.position.x-e.root.position.x,l=s.root.position.z-e.root.position.z,c=Math.hypot(o,l),h=e.attackDefs.light.range+e.radius*.5,d=e.attackDefs.heavy.range+e.radius*.4;r.aimYaw=Math.atan2(-o,-l),r.faceTarget=s,s.state.attack&&c<h*1.7&&(s.state.attack.kind==="heavy"&&Math.random()<.3?r.dodge=!0:Math.random()<.26&&(r.block=!0,this.blockTimer=.5)),this.blockTimer>0&&(r.block=!0),e.hp<e.maxHp*.28&&Math.random()<.15&&(r.roar=!0);const u=e.def.special,f=wd(u)?u.range*.7:u.range;if(e.cooldowns.special<=0&&e.stamina>28&&c<f&&Math.random()<.5&&(r.special=!0),c>h*1.05){let g=o/(c||1),M=l/(c||1);c<h*2.6&&Math.random()<.35&&(g+=-l/(c||1)*.35*this.strafe,M+=o/(c||1)*.35*this.strafe);const m=Math.hypot(g,M)||1;r.moveX=g/m,r.moveZ=M/m,r.run=c>h*2.4,e.blockedTimer>.45&&this.attackCooldown<=0&&(r.attack="heavy",this.attackCooldown=1.1),c<d&&this.attackCooldown<=0&&Math.random()<.35&&(r.attack="heavy",this.attackCooldown=1.2+Math.random()*.6)}else{if(this.attackCooldown<=0&&!e.state.attack&&!e.state.ragdoll){const g=Math.random();g<.55?r.attack="light":g<.78?r.attack="heavy":g<.88?r.attack="bite":g<.95?r.attack="tail":r.grab=!0,this.attackCooldown=.7+Math.random()*.9}c<h*.45&&Math.random()<.4&&(r.moveX=-o/(c||1)*.4,r.moveZ=-l/(c||1)*.4)}s.state.ragdoll&&c<d&&this.attackCooldown<=0&&(r.attack="heavy",this.attackCooldown=1.4),s.state.attack?.kind==="special"&&Math.random()<.2&&(r.dodge=!0),e.hp<e.maxHp*.35&&Math.random()<.25&&(r.dodge=!0)}}class Ov{constructor(t,e,i={}){this.game=t,this.def=e,this.team=i.team??0,this.isPlayer=!!i.player,this.name=e.name,this.height=e.height,this.radius=e.height*.135,this.maxHp=e.health,this.hp=this.maxHp,this.maxStamina=e.stamina,this.stamina=this.maxStamina,this.mass=e.mass,this.attackDefs=Fv(e),this.cooldowns={special:0,grab:0,dodge:0,roar:0,jump:0},this.state={speed:0,running:!1,walkPhase:Math.random()*hl,grounded:!0,attack:null,block:!1,hitPulse:0,hitDir:1,ragdoll:!1,dead:!1,grabbed:!1,dodge:0,jumpY:0,jumpVel:0,burn:0,freeze:0,shock:0,specialTick:0,recovery:0,flying:!1},this.intent={moveX:0,moveZ:0,run:!1,block:!1,attack:null,special:!1,dodge:!1,jump:!1,grab:!1,roar:!1,aimYaw:null,faceTarget:null},this.velocity=new R,this.yaw=i.yaw??0,this.target=null,this.balance=100,this.maxBalance=100,this.ragdollTime=0,this.ragdollTotal=0,this.fallPitch=0,this.fallRoll=0,this.grabTarget=null,this.grabbedBy=null,this.dead=!1,this.activeBeams=[],this.beamStop=null,this.invuln=0,this.blockedTimer=0,this.stepTimer=0,this.deathTimer=0,this.statusTimer=0,this.combo=0,this.queued=null,this.spawnPoint=new R(i.x??0,0,i.z??0),this.root=new te;const{group:s,rig:a}=Iv(e);this.rig=a,this.model=s,this.root.add(s),this.root.position.copy(this.spawnPoint),this.root.rotation.y=this.yaw,t.scene.add(this.root),uv(a,fo[this.team]??16777215),a.teamRingMat.opacity=this.isPlayer?.45:.28,this.visual=a.visual,this.baseY=0,this.createHealthBar(),this.ai=i.ai===!1?null:new mo(this),this.state.hitFlash=0,this.audioStepTimer=0,this.lastDamageTime=0,this.game.hud?.onMonsterSpawn?.(this)}createHealthBar(){const t=this.height*.6,e=this.height*.028,i=new te,s=new lt(new je(t,e),new Ge({color:592653,transparent:!0,opacity:.82,depthTest:!1,depthWrite:!1}));s.renderOrder=20,i.add(s);const a=new lt(new je(t,e*.72),new Ge({color:fo[this.team]??5227519,depthTest:!1,depthWrite:!1,toneMapped:!1}));a.position.z=.01,a.renderOrder=21,i.add(a),i.position.y=this.height*1.12,this.game.scene.add(i),this.healthBar=i,this.healthFill=a,this.healthWidth=t}setPlayer(t){this.isPlayer=t,this.rig.teamRingMat.opacity=t?.45:.28,t?(this.ai=null,this.intent.attack=null):this.ai||(this.ai=new mo(this)),this.healthBar.visible=!t}setAI(t){t?this.ai||(this.ai=new mo(this)):(this.ai=null,this.intent.moveX=0,this.intent.moveZ=0,this.intent.attack=null,this.intent.special=!1)}get forward(){return new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get forwardFlat(){return new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get right(){return new R(Math.cos(this.yaw),0,-Math.sin(this.yaw))}headWorld(t=new R){return this.rig.head?this.rig.head.getWorldPosition(t):t.copy(this.root.position).add(new R(0,this.height*.8,0)),t}canAct(){return!this.dead&&!this.state.ragdoll&&!this.state.grabbed}update(t){this.invuln=Math.max(0,this.invuln-t),this.blockedTimer=Math.max(0,this.blockedTimer-t),this.state.hitPulse=Math.max(0,this.state.hitPulse-t*4),this.state.hitFlash=Math.max(0,this.state.hitFlash-t*7);for(const i of Object.keys(this.cooldowns))this.cooldowns[i]=Math.max(0,this.cooldowns[i]-t);if(this.stamina=Math.min(this.maxStamina,this.stamina+t*(this.state.block?2:14)),this.state.block&&(this.stamina=Math.max(0,this.stamina-t*9)),this.balance=Math.min(this.maxBalance,this.balance+t*(this.state.ragdoll?0:9)),this.statusUpdate(t),this.def.build?.regen&&!this.state.ragdoll&&!this.state.grabbed&&(this.hp=Math.min(this.maxHp,this.hp+this.def.build.regen*t)),this.state.grabbed){this.followGrab(t),this.updateVisual(t);return}if(this.dead){this.updateRagdoll(t,!0),this.updateVisual(t);return}if(this.state.ragdoll){this.updateRagdoll(t,!1),this.updateVisual(t);return}this.ai&&this.ai.update(t);const e=this.intent;if(this.state.block=!!e.block&&this.stamina>0,this.state.block&&(this.state.attack=null),this.state.dodge>0){this.state.dodge-=t,this.root.position.addScaledVector(this.velocity,t),this.resolveCollisions(t,!0),this.updateVisual(t);return}e.dodge&&this.cooldowns.dodge<=0&&this.stamina>12&&this.canAct()&&this.startDodge(e),e.jump&&this.cooldowns.jump<=0&&this.canAct()&&this.startJump(),e.attack&&this.canAct()&&!this.state.attack&&(this.startAttack(e.attack,e.aimYaw),this.intent.attack=null),e.special&&this.canAct()&&!this.state.attack&&this.cooldowns.special<=0&&this.stamina>24&&(this.startSpecial(e.aimYaw),this.intent.special=!1),e.grab&&this.canAct()&&!this.state.attack&&this.cooldowns.grab<=0&&this.stamina>12&&(this.startAttack("grab",e.aimYaw),this.intent.grab=!1),e.roar&&this.canAct()&&!this.state.attack&&this.cooldowns.roar<=0&&(this.startAttack("roar",e.aimYaw),this.intent.roar=!1),this.state.attack?this.updateAttack(t):this.updateMovement(t,e),(this.state.jumpVel!==0||this.state.jumpY>0)&&(this.state.jumpVel-=42*t,this.state.jumpY+=this.state.jumpVel*t,this.state.jumpY<=0&&(this.state.jumpY=0,this.state.jumpVel<-4&&this.land(),this.state.jumpVel=0)),this.root.position.y=this.state.jumpY,this.updateVisual(t)}updateMovement(t,e){let i=e.moveX||0,s=e.moveZ||0;const a=Math.hypot(i,s);let r=0;if(a>.05&&!this.state.block){i/=a,s/=a,r=(e.run?this.def.runSpeed:this.def.speed)*(this.state.freeze>0?.55:1),this.state.block&&(r*=.25);const h=Math.atan2(-i,-s);this.yaw=wn(this.yaw,h,8,t)}else if(e.faceTarget&&!this.state.attack){const h=e.faceTarget.root.position.x-this.root.position.x,d=e.faceTarget.root.position.z-this.root.position.z;this.yaw=wn(this.yaw,Math.atan2(-h,-d),5,t)}this.state.block&&(r=0);const o=r>0?22:30,l=Math.sin(this.yaw)*-r,c=Math.cos(this.yaw)*-r;this.velocity.x=wn(this.velocity.x,l,o/8,t),this.velocity.z=wn(this.velocity.z,c,o/8,t),a<.05&&!this.state.attack&&(this.velocity.x=wn(this.velocity.x,0,4,t),this.velocity.z=wn(this.velocity.z,0,4,t)),this.root.position.x+=this.velocity.x*t,this.root.position.z+=this.velocity.z*t,this.state.speed=Math.hypot(this.velocity.x,this.velocity.z),this.state.running=e.run&&this.state.speed>this.def.speed*.7,this.state.speed>.3&&(this.state.walkPhase+=t*(this.state.running?2.1:1.15)*(.7+this.state.speed/60)),this.resolveCollisions(t,!1),this.root.rotation.y=this.yaw,this.stepTimer-=t*(.4+this.state.speed/30),this.stepTimer<=0&&this.state.speed>1&&(this.stepTimer=this.state.running?.28:.5,this.footstep()),this.root.position.x=$e(this.root.position.x,-420,420),this.root.position.z=$e(this.root.position.z,-420,420)}footstep(){const t=this.forward,e=this.root.position.clone().add(new R(t.z*this.radius*.5,.5,-t.x*this.radius*.5));this.game.effects.dust(e,this.radius*.4,4,11049606),(this.isPlayer||this.game.camera.position.distanceTo(e)<220)&&(this.audioStepTimer-=1,this.audioStepTimer<=0&&(this.game.audio.stomp(.55),this.audioStepTimer=2,this.game.effects.shakeCamera(.08,.2)))}resolveCollisions(t,e){const i=this.game.city.collideCircle(this.root.position.x,this.root.position.z,this.radius);if(i.pushX||i.pushZ){this.root.position.x+=i.pushX,this.root.position.z+=i.pushZ,this.blockedTimer=.5;const s=Math.hypot(this.velocity.x,this.velocity.z);if(s>8&&i.hit){const a=s*this.mass/25e4*(e?.4:1);i.hit.damage(a,this.root.position.clone().setY(this.height*.5),{source:this}),this.velocity.multiplyScalar(.55),this.game.effects.dust(this.root.position.clone().setY(this.height*.3),this.radius,8,10129280),this.game.audio.impact(.6)}}}startAttack(t,e=null){if(!this.canAct())return;if(t==="grab"&&this.grabTarget){this.throwGrabbed();return}const i=this.attackDefs[t]||this.attackDefs.light;if(this.stamina<i.stamina){this.isPlayer&&this.game.hud?.toast("NOT ENOUGH STAMINA","warn");return}t==="grab"&&this.cooldowns.grab>0||(e!=null&&(this.yaw=e),this.stamina-=i.stamina,this.state.attack={kind:t,t:0,dur:i.dur,hit:i.hit,hitDone:!1,alt:this.combo%2===1,stats:i,aimYaw:e},this.combo++,t==="roar"&&(this.cooldowns.roar=i.cd,this.game.audio.roar(this.def),this.game.roarWave?.(this)),t==="grab"&&(this.cooldowns.grab=i.cd),this.isPlayer&&this.game.hud?.onAction(t))}startSpecial(t=null){if(!this.canAct()||this.cooldowns.special>0)return;const e=this.def.special;t!=null&&(this.yaw=t),this.stamina-=24,this.cooldowns.special=e.cooldown,this.state.attack={kind:"special",t:0,dur:kv(e),hit:.42,hitDone:!1,special:e,stats:{damage:e.damage,range:e.range,force:20},aimYaw:t},this.game.audio.roar(this.def),this.game.hud?.onAction("special"),this.isPlayer&&this.game.hud?.setSpecialName(e.name)}startDodge(t){this.stamina-=12,this.cooldowns.dodge=1.4,this.invuln=.45,this.state.dodge=.38,this.state.attack=null;const e=this.forward;let i=t.moveX||0,s=t.moveZ||0;Math.hypot(i,s)<.1&&(i=-e.x,s=-e.z);const a=Math.hypot(i,s)||1;this.velocity.set(i/a*this.def.runSpeed*1.8,0,s/a*this.def.runSpeed*1.8),this.game.effects.dust(this.root.position.clone(),this.radius*.7,12,11049606),this.game.audio.whoosh()}startJump(){this.stamina-=8,this.cooldowns.jump=1.8,this.state.jumpVel=this.def.family==="rodan"||this.def.family==="mothra"?34:20,this.state.jumpY=.1,this.game.effects.dust(this.root.position.clone(),this.radius,10,11049606)}land(){const t=this.radius*2.4;this.game.effects.dust(this.root.position.clone(),t,26,11049606),this.game.effects.shakeCamera(.5,.5),this.game.audio.stomp(1.2),this.game.aoe(this,this.root.position,t,8+this.def.attack*.08,12,"impact",{shake:!0})}updateAttack(t){const e=this.state.attack;e.t+=t;const i=e.t/e.dur;if(e.kind!=="special"&&e.kind!=="roar"){const s=Math.sin($e(i,0,1)*Math.PI)*(e.kind==="heavy"?5:3),a=this.forward;this.root.position.x+=a.x*s*t,this.root.position.z+=a.z*s*t,this.resolveCollisions(t,!1)}!e.hitDone&&e.t>=e.hit&&(e.hitDone=!0,this.executeHit(e)),e.kind==="special"&&e.special&&this.updateSpecial(t,e),e.t>=e.dur&&(this.state.attack=null,this.state.speed=0,this.activeBeams.length&&this.endBeams()),this.state.speed=0,this.root.rotation.y=this.yaw,this.state.walkPhase+=t*.4}executeHit(t){const e=t.stats;if(t.kind==="roar"){this.game.roarWave?.(this),this.game.effects.shockwave(this.root.position,this.height*.6,this.def.colors.glow);return}if(t.kind==="grab"){const s=this.game.findGrabTarget(this);s&&(this.grabTarget=s,s.grabbedBy=this,s.state.grabbed=!0,s.state.attack=null,s.state.ragdoll=!1,s.velocity.set(0,0,0),this.game.audio.impact(1.1),this.game.hud?.toast(`${s.name} GRABBED`,"info"));return}if(t.kind==="special"){this.fireSpecial(t);return}e.damage*(1+(this.state.burn>0?.08:0));const i=this.game.melee(this,t.kind,e);t.kind==="stomp"&&(this.game.effects.shockwave(this.root.position,this.height*.7,this.def.colors.glow),this.game.effects.dust(this.root.position.clone(),this.height*.4,32,11049606),this.game.effects.shakeCamera(.55,.5),this.game.audio.stomp(1.1)),i.hit&&this.game.effects.shakeCamera(this.isPlayer?.24:.12,.28)}fireSpecial(t){const e=t.special,i=this.headWorld(new R),s=this.findBeamAim(e.range),a=s?s.root.position.clone().setY(s.root.position.y+s.height*.55):null,r=l=>a?a.clone().sub(l).normalize():this.forward,o=r(i);if(t.beamAim=s,e.type==="beam"||e.type==="freezeBeam"){const l=e.beamHold??e.beamDuration??(this.isPlayer?2.6:2.2),c=this.game.spawnBeam(this,i,o,e,e.beamWidth??1.25,l);this.activeBeams.push(c),this.beamStop=this.game.audio.beamStart(this.def,e.beamDuration??1.4),this.game.effects.explosion(i,.35,e.color),this.game.hud?.cinematic(this,1)}else if(e.type==="tripleBeam"){const l=[];if(this.rig.necks)for(const h of this.rig.necks){const d=new R;h.head.getWorldPosition(d),l.push(d)}else l.push(i);const c=e.beamHold??e.beamDuration??1.6;for(const h of l)this.activeBeams.push(this.game.spawnBeam(this,h,r(h),e,e.beamWidth??1.15,c,.4));this.beamStop=this.game.audio.beamStart(this.def,e.beamDuration??1.4),this.game.hud?.cinematic(this,1)}else if(e.type==="godrays"){const l=[i.clone().add(new R(-this.height*.18,0,0)),i,i.clone().add(new R(this.height*.18,0,0))];for(const c of l)this.activeBeams.push(this.game.spawnBeam(this,c,r(c),e,1,1.1,.35));this.beamStop=this.game.audio.beamStart(this.def,1.2),this.game.hud?.cinematic(this,1)}else if(e.type==="pulse"||e.type==="shockwave"||e.type==="cleave"||e.type==="firestorm"||e.type==="acid"){const l=this.root.position.clone().addScaledVector(o,this.height*.28),c=e.range;this.game.aoe(this,l,c,e.damage,26,e.type,{building:!0,color:e.color}),this.game.effects.shockwave(this.root.position,c,e.color),e.type==="firestorm"&&this.game.effects.fire(l,60,e.color,5),e.type==="acid"&&this.game.effects.acid(l,50,e.color),e.type==="cleave"&&this.game.effects.sparks(l,40,e.color,30),this.game.effects.explosion(l,e.type==="pulse"?1.3:.8,e.color),this.game.audio.explosion(1.2),this.game.effects.shakeCamera(.9,.8)}}findBeamAim(t){let e=null,i=t;for(const s of this.game.monsters){if(s===this||s.dead||s.team===this.team)continue;const a=s.root.position.distanceTo(this.root.position);a<i&&(i=a,e=s)}return e}updateSpecial(t,e){const i=e.special;if(!this.activeBeams.length)return;const s=!!i.beamPerBeamTick;s||(e.tick=(e.tick||0)-t);const a=this.headWorld(new R);for(const r of this.activeBeams){if(r.dead)continue;const o=r.start||a;let l=this.forward;e.beamAim&&!e.beamAim.dead&&(l=e.beamAim.root.position.clone().setY(e.beamAim.root.position.y+e.beamAim.height*.55).sub(o).normalize());const c=this.game.beamTarget(this,o,l,i.range);r.target=c,r.effect.end.copy(c.point),r.effect.start.copy(o),r.effect.updateStart=h=>{h.copy(o)},s?(r.tick=(r.tick??0)-t,r.tick<=0&&(r.tick=i.beamTick??.12,this.game.beamDamage(this,c,i,r))):e.tick<=0&&(e.tick=i.beamTick??.12,this.game.beamDamage(this,c,i,r))}}endBeams(){for(const t of this.activeBeams)t.effect&&(t.effect.life=Math.min(t.effect.life,.08)),t.dead=!0;this.activeBeams=[];try{this.beamStop?.()}catch{}this.beamStop=null}followGrab(t){const e=this.grabbedBy;if(!e||e.dead){this.releaseGrab();return}const i=e.forward,s=e.root.position.clone().addScaledVector(i,e.radius+this.radius*.8);s.y=Math.max(0,e.state.jumpY+this.height*.08),this.root.position.lerp(s,1-Math.exp(-t*12)),this.yaw=e.yaw+Math.PI,this.root.rotation.y=this.yaw,this.state.speed=0,this.velocity.set(0,0,0),this.balance=0,e.state.attack?.kind!=="grab"&&this.releaseGrab()}releaseGrab(){this.grabbedBy=null,this.state.grabbed=!1,this.balance=30,this.invuln=.3}throwGrabbed(){const t=this.grabTarget;if(!t)return;const e=this.forward;t.releaseGrab(),t.velocity.copy(e).multiplyScalar(42).add(new R(0,12,0)),t.knockdown(e,24),this.grabTarget=null,this.game.effects.shockwave(this.root.position,this.height*.5,this.def.colors.glow),this.game.audio.impact(1.6),this.game.effects.shakeCamera(.7,.6)}takeDamage(t,e,i,s=10,a="impact"){if(this.dead||this.invuln>0)return 0;this.state.grabbed&&(t*=.7);let r=t,o=!1;this.state.block&&e&&e.root.position.clone().sub(this.root.position).setY(0).normalize().dot(this.forward)>-.1&&(r*=.28,o=!0,this.stamina=Math.max(0,this.stamina-t*.7),this.game.effects.sparks(i||this.root.position.clone().setY(this.height*.55),10,10475775,12),this.game.audio.impact(.5),this.stamina<=0&&(this.state.block=!1,this.stagger(e))),this.hp-=r,this.state.hitPulse=1,this.state.hitFlash=1,this.state.hitDir=Math.random()>.5?1:-1,this.balance-=s*(o?.25:1.2);const l=i||this.root.position.clone().setY(this.height*.55);if(this.game.effects.sparks(l,Math.round(6+r*.3),a==="freeze"?10480383:a==="acid"?13041485:16761963,12+s),r>12&&this.game.effects.blood(l,Math.round(4+r*.12)),this.game.audio.impact($e(r/18,.4,1.6)),this.isPlayer&&this.game.effects.shakeCamera($e(r/30,.12,.5),.35),e){const c=this.root.position.clone().sub(e.root.position).setY(0).normalize();o||this.velocity.addScaledVector(c,s*(1.4-this.mass/25e4)),a==="burn"&&(this.state.burn=Math.max(this.state.burn,4)),a==="freeze"&&(this.state.freeze=Math.max(this.state.freeze,4)),a==="acid"&&(this.state.shock=Math.max(this.state.shock,4))}if(!o&&this.balance<=0&&!this.state.ragdoll){const c=e?this.root.position.clone().sub(e.root.position).setY(0).normalize():this.forward.clone().negate();this.knockdown(c,s+8)}return this.lastDamageTime=0,this.hp<=0&&this.die(e),this.game.hud?.onDamage?.(this,r,o),r}stagger(t){if(t){const e=this.root.position.clone().sub(t.root.position).setY(0).normalize();this.velocity.addScaledVector(e,8)}this.state.hitPulse=1}knockdown(t,e){if(this.dead)return;this.state.ragdoll=!0,this.state.attack=null,this.state.block=!1,this.state.dodge=0,this.ragdollTime=2.3+Math.random()*.8,this.ragdollTotal=this.ragdollTime,this.balance=0;const i=t.clone().setY(0).normalize();this.velocity.addScaledVector(i,Math.min(30,e*1.1));const s=this.forward,a=i.dot(this.right),r=i.dot(s);this.fallPitch=$e(-r*1.35,-1.35,1.35),this.fallRoll=$e(a*1.3,-1.3,1.3),Math.abs(this.fallPitch)<.2&&Math.abs(this.fallRoll)<.2&&(this.fallPitch=1.2),this.game.effects.dust(this.root.position.clone(),this.height*.3,20,11049606),this.game.effects.shakeCamera(.45,.5),this.game.audio.impact(1.4),this.game.hud?.toast(`${this.name} DOWN`,"warn")}updateRagdoll(t,e){this.state.ragdoll=!0,e||this.ragdollTime,this.velocity.x=wn(this.velocity.x,0,2.2,t),this.velocity.z=wn(this.velocity.z,0,2.2,t),this.root.position.x+=this.velocity.x*t,this.root.position.z+=this.velocity.z*t;const i=Math.hypot(this.velocity.x,this.velocity.z),s=this.game.city.collideCircle(this.root.position.x,this.root.position.z,this.radius*.85);if((s.pushX||s.pushZ)&&(this.root.position.x+=s.pushX,this.root.position.z+=s.pushZ,s.hit&&i>5&&(s.hit.damage(i*3,this.root.position.clone().setY(this.height*.25),{source:this}),this.game.effects.dust(this.root.position.clone(),this.radius,12,10129280),this.game.audio.impact(1)),this.velocity.multiplyScalar(.4)),this.root.position.x=$e(this.root.position.x,-420,420),this.root.position.z=$e(this.root.position.z,-420,420),i>4&&Math.random()<.15&&this.game.effects.dust(this.root.position.clone(),this.radius*.8,3,11049606),e){this.deathTimer+=t;const a=1-Math.pow(1-$e(this.deathTimer/.8,0,1),3);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a,this.healthBar.visible=!1}else if(this.ragdollTime-=t,this.ragdollTime>.55){const a=$e(1-this.ragdollTime/.4,0,1),r=1-Math.pow(1-a,3);this.visual.rotation.x=this.fallPitch*r,this.visual.rotation.z=this.fallRoll*r}else{const a=$e(this.ragdollTime/.55,0,1);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a,this.ragdollTime<=0&&(this.state.ragdoll=!1,this.state.recovery=.4,this.balance=55,this.invuln=.55,this.visual.rotation.set(0,0,0),this.velocity.set(0,0,0),this.game.hud?.toast(`${this.name} RECOVERS`,"info"))}this.root.rotation.y=this.yaw}die(t){if(this.dead)return;this.dead=!0,this.state.dead=!0,this.state.ragdoll=!0,this.state.attack=null,this.state.block=!1,this.hp=0,this.deathTimer=0,this.healthBar.visible=!1,this.rig.teamRingMat.opacity=.05,this.endBeams(),this.grabbedBy&&(this.grabbedBy.grabTarget=null,this.grabbedBy=null,this.state.grabbed=!1),this.grabTarget&&(this.grabTarget.releaseGrab(),this.grabTarget=null);const e=t?this.root.position.clone().sub(t.root.position).setY(0).normalize():this.forward.clone().negate(),i=e.dot(this.right),s=e.dot(this.forward);this.fallPitch=$e(-s*1.35,-1.35,1.35),this.fallRoll=$e(i*1.3,-1.3,1.3),Math.abs(this.fallPitch)<.2&&Math.abs(this.fallRoll)<.2&&(this.fallPitch=1.2),this.velocity.addScaledVector(e,20),this.game.effects.explosion(this.root.position.clone().setY(this.height*.4),1.1,this.def.colors.glow),this.game.audio.explosion(1.2),this.game.onMonsterDeath?.(this,t),this.game.hud?.toast(`${this.name} DEFEATED`,"kill")}statusUpdate(t){this.state.burn>0&&(this.state.burn-=t,this.hp-=t*5,Math.random()<t*8&&this.game.effects.fire(this.root.position.clone().setY(this.height*(.3+Math.random()*.5)),2,16738862,1.6),this.hp<=0&&this.die(null)),this.state.freeze>0&&(this.state.freeze-=t,Math.random()<t*4&&this.game.effects.ice(this.root.position.clone().setY(this.height*.4),2)),this.state.shock>0&&(this.state.shock-=t,this.hp-=t*3,Math.random()<t*5&&this.game.effects.sparks(this.root.position.clone().setY(this.height*.5),2,13041485,10),this.hp<=0&&this.die(null))}updateVisual(t){const e=this.rig.mats?.skin;if(e){const s=this.state.hitFlash;this.state.freeze>0?(e.emissive.setHex(2780303),e.emissiveIntensity=.5):this.state.burn>0?(e.emissive.setHex(6954504),e.emissiveIntensity=.6):s>0?(e.emissive.setHex(6167058),e.emissiveIntensity=s*.45):e.emissiveIntensity=0}if(hv(this.rig,this.state,this.game.time,t),this.state.ragdoll||this.state.dead){if(this.state.dead){const s=1-Math.pow(1-$e(this.deathTimer/.8,0,1),3);this.visual.rotation.x=this.fallPitch*s,this.visual.rotation.z=this.fallRoll*s}else{const s=this.ragdollTime;if(s>.55){const a=$e(1-s/.4,0,1),r=1-Math.pow(1-a,3);this.visual.rotation.x=this.fallPitch*r,this.visual.rotation.z=this.fallRoll*r}else{const a=$e(s/.55,0,1);this.visual.rotation.x=this.fallPitch*a,this.visual.rotation.z=this.fallRoll*a}}this.visual.position.y=0}else this.visual.rotation.x=0,this.visual.rotation.z=0;const i=this.game.camera;if(this.healthBar){this.healthBar.position.copy(this.root.position),this.healthBar.position.y+=this.height*(this.state.ragdoll?.55:1.12),this.healthBar.quaternion.copy(i.quaternion);const s=i.position.distanceTo(this.root.position),a=this.game.ui?.menu&&!this.game.ui.menu.classList.contains("hidden");if(this.healthBar.visible=!this.isPlayer&&!this.dead&&!a&&s<700,this.healthBar.visible){const r=$e(this.hp/this.maxHp,0,1);this.healthFill.scale.x=Math.max(.001,r),this.healthFill.position.x=-(this.healthWidth/2)*(1-r),this.healthFill.material.color.setHex(r>.5?fo[this.team]??5227519:r>.22?16757575:16726861)}}this.rig.teamRing&&(this.rig.teamRingMat.opacity=this.isPlayer?.3+Math.sin(this.game.time*3)*.08:.22)}dispose(){this.endBeams(),this.game.scene.remove(this.root),this.game.scene.remove(this.healthBar),this.root.traverse(t=>{t.geometry&&t.geometry.dispose?.(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose?.()):t.material.dispose?.())}),this.healthBar.traverse(t=>{t.geometry&&t.geometry.dispose?.(),t.material&&t.material.dispose?.()})}}const Bv={KeyJ:"light",KeyK:"heavy",KeyF:"tail",KeyB:"bite",KeyH:"stomp",KeyE:"special",KeyG:"grab",KeyR:"roar",KeyQ:"dodge",Space:"jump"};class zv{constructor(t,e){this.renderer=t,this.settings=e,this.keys=new Set,this.actions=[],this.dragging=!1,this.dragMoved=0,this.dragButton=0,this.lastX=0,this.lastY=0,this.yaw=0,this.pitch=.24,this.distance=195,this.zoomTarget=195,this.joystick={x:0,y:0,active:!1,pointerId:null},this.touchCamera={active:!1,id:null,x:0,y:0},this.enabled=!1,this.onAction=null,this.el=t.domElement,this.bind()}bind(){window.addEventListener("keydown",e=>{if(!this.enabled||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const i=Bv[e.code];i&&(e.preventDefault(),e.repeat||this.trigger(i)),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&e.preventDefault(),e.code==="KeyC"&&e.preventDefault(),this.keys.add(e.code)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.joystick.active=!1,this.joystick.x=this.joystick.y=0}),this.el.addEventListener("contextmenu",e=>e.preventDefault()),this.el.addEventListener("pointerdown",e=>{if(this.enabled){if(e.pointerType==="touch"){e.clientX>window.innerWidth*.5&&(this.touchCamera.active=!0,this.touchCamera.id=e.pointerId,this.touchCamera.x=e.clientX,this.touchCamera.y=e.clientY,this.el.setPointerCapture?.(e.pointerId),e.preventDefault());return}this.dragging=!0,this.dragButton=e.button,this.dragMoved=0,this.lastX=e.clientX,this.lastY=e.clientY,this.el.setPointerCapture?.(e.pointerId),e.preventDefault()}}),this.el.addEventListener("pointermove",e=>{if(e.pointerType==="touch"&&this.touchCamera.active&&e.pointerId===this.touchCamera.id){const a=e.clientX-this.touchCamera.x,r=e.clientY-this.touchCamera.y;this.touchCamera.x=e.clientX,this.touchCamera.y=e.clientY,this.yaw-=a*.006,this.pitch=Math.max(-.25,Math.min(.95,this.pitch+r*.005));return}if(!this.dragging)return;const i=e.clientX-this.lastX,s=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.dragMoved+=Math.abs(i)+Math.abs(s),this.yaw-=i*.0045,this.pitch=Math.max(-.3,Math.min(1.05,this.pitch+s*.0038))});const t=e=>{if(e.pointerType==="touch"){e.pointerId===this.touchCamera.id&&(this.touchCamera.active=!1);return}if(!this.dragging)return;const i=this.dragMoved,s=this.dragButton;this.dragging=!1,i<6&&this.trigger(s===2?"heavy":"light")};this.el.addEventListener("pointerup",t),this.el.addEventListener("pointercancel",e=>{e.pointerType==="touch"?this.touchCamera.active=!1:this.dragging=!1}),this.el.addEventListener("wheel",e=>{this.enabled&&(this.zoomTarget=Math.max(90,Math.min(520,this.zoomTarget+e.deltaY*.35)),e.preventDefault())},{passive:!1})}attachJoystick(t,e){this.joystickEl=t,this.joystickKnob=e;const i=a=>{const r=t.getBoundingClientRect(),o=r.left+r.width/2,l=r.top+r.height/2;let c=a.clientX-o,h=a.clientY-l;const d=r.width*.38,u=Math.hypot(c,h);u>d&&(c=c/u*d,h=h/u*d),this.joystick.x=c/d,this.joystick.y=h/d,e.style.transform=`translate(${c}px, ${h}px)`};t.addEventListener("pointerdown",a=>{this.enabled&&(a.preventDefault(),a.stopPropagation(),this.joystick.active=!0,this.joystick.pointerId=a.pointerId,t.setPointerCapture?.(a.pointerId),i(a))}),t.addEventListener("pointermove",a=>{!this.joystick.active||a.pointerId!==this.joystick.pointerId||(a.preventDefault(),a.stopPropagation(),i(a))});const s=a=>{a.pointerId===this.joystick.pointerId&&(this.joystick.active=!1,this.joystick.pointerId=null,this.joystick.x=this.joystick.y=0,e.style.transform="translate(0px, 0px)")};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}trigger(t){this.actions.push(t),this.onAction?.(t)}get block(){return this.keys.has("KeyC")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.mobileBlock}get run(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.mobileRun}getMove(t){let e=0,i=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),this.joystick.active&&(e+=this.joystick.x,i+=-this.joystick.y);const s=Math.hypot(e,i);if(s>1&&(e/=s,i/=s),s<.05)return{x:0,z:0,active:!1};const a=-Math.sin(t),r=-Math.cos(t),o=Math.cos(t),l=-Math.sin(t);return{x:a*i+o*e,z:r*i+l*e,active:!0}}consumeActions(){const t=this.actions;return this.actions=[],t}reset(){this.keys.clear(),this.actions=[],this.dragging=!1,this.joystick.active=!1,this.joystick.x=this.joystick.y=0,this.mobileBlock=!1,this.mobileRun=!1}}class Hv{constructor(t,e,i){this.camera=t,this.settings=e,this.effects=i,this.position=new R(0,100,260),this.look=new R(0,50,0),this.target=new R,this.currentDistance=240,this.currentYaw=0,this.currentPitch=.2,this.intro=0,this.introDuration=0,this.introFrom=new R,this.introFromLook=new R,this.cinematic=0,this.cinematicFocus=null,this.spectate=!1,this.spectateAngle=0,this.tmp=new R}snapTo(t,e){this.target.copy(t.root.position),this.currentYaw=e.yaw,this.currentPitch=e.pitch,this.currentDistance=e.zoomTarget||e.distance;const i=this.offset(this.currentYaw,this.currentPitch,this.currentDistance,t);this.position.copy(t.root.position).add(i),this.look.copy(t.root.position).add(new R(0,t.height*.55,0)),this.camera.position.copy(this.position),this.camera.lookAt(this.look)}offset(t,e,i,s){const a=s.height,r=this.camera?.aspect||1,o=r<1?Math.min(1.32,1+(1-r)*.55):1,l=i*o;return new R(Math.sin(t)*Math.cos(e)*l,Math.sin(e)*l+a*.3,Math.cos(t)*Math.cos(e)*l)}startIntro(t=2.2){this.intro=t,this.introDuration=t,this.introFrom.copy(this.camera.position),this.introFromLook.copy(this.look)}update(t,e,i,s=[]){const a=this.effects.getShake(t);if(this.cinematic=Math.max(0,this.cinematic-t),this.intro>0){this.intro-=t;const h=1-Math.max(0,this.intro)/this.introDuration,d=1-Math.pow(1-h,3),u=this.offset(i.yaw,i.pitch,i.distance,e),f=e.root.position.clone().add(u),g=e.root.position.clone().add(new R(0,e.height*.55,0)),M=this.introFrom,m=this.introFromLook;this.camera.position.lerpVectors(M,f,d),this.look.lerpVectors(m,g,d),this.camera.lookAt(this.look);return}if(this.spectate){this.spectateAngle+=t*.12;const h=new R;let d=0;for(const f of s)f.dead||(h.add(f.root.position),d++);d?h.divideScalar(d):h.set(0,0,0);const u=205;this.camera.position.set(h.x+Math.sin(this.spectateAngle)*u,126+Math.sin(this.spectateAngle*.7)*28,h.z+Math.cos(this.spectateAngle)*u),this.look.set(h.x,62,h.z),this.camera.lookAt(this.look);return}this.target.lerp(e.root.position,1-Math.exp(-t*8)),this.currentYaw=i.yaw,this.currentPitch=i.pitch,this.currentDistance+=(i.zoomTarget-this.currentDistance)*(1-Math.exp(-t*6));const r=this.offset(this.currentYaw,this.currentPitch,this.currentDistance,e),o=this.target.clone().add(new R(0,e.height*.55,0)),l=this.target.clone().add(r);if(l.y=Math.max(l.y,12),this.city){const h=l.clone().sub(o),d=h.length();if(d>1){const u=this.city.raycastBuilding(o,h.clone().normalize(),d);u&&u.distance<d-2&&(l.copy(o).addScaledVector(h.normalize(),Math.max(24,u.distance-6)),l.y=Math.max(l.y,o.y+3))}}this.position.lerp(l,1-Math.exp(-t*6));const c=this.target.clone().add(new R(0,e.height*(.5+Math.sin(this.currentPitch)*.12),0));this.look.lerp(c,1-Math.exp(-t*9)),this.camera.position.copy(this.position),this.camera.position.x+=a.x*4,this.camera.position.y+=a.y*4,this.camera.lookAt(this.look)}cinematicPush(t,e=1){this.cinematic=.8*e,this.cinematicFocus=t}}const xh=(n,t,e)=>Math.max(t,Math.min(e,n)),Gv=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-3*i)),vh={mode:"battle",playerId:"godzilla2019",enemies:["ghidorah"],allies:[],map:"hongkong",weather:"rain",time:"sunset",intro:!0,title:"GODZILLA VS KING GHIDORAH"};class Vv{constructor({renderer:t,settings:e,audio:i,ui:s,onExit:a}){this.renderer=t,this.settings=e,this.audio=i,this.ui=s,this.onExit=a,this.scene=new Cu,this.camera=new Ni(56,window.innerWidth/window.innerHeight,1,4500),this.camera.position.set(220,180,380),this.time=0,this.active=!1,this.paused=!1,this.mode="battle",this.config=null,this.monsters=[],this.player=null,this.introTimer=0,this.resultPending=0,this.resultShown=!1,this.stats={damageDealt:0,damageTaken:0,kills:0,startTime:0},this.spectate=!1,this.hasStarted=!1,this.objective="",this.subObjective="",this.tmp=new R,this.effects=new Ux(this.scene,e),this.environment=new Hx(this.scene,e,this.effects),this.environment.attachRenderer(t),this.environment.onThunder=()=>this.audio.thunder(),this.heroLight=new ja(14083327,.95),this.heroLight.position.set(0,240,360),this.heroLight.target.position.set(0,60,0),this.scene.add(this.heroLight,this.heroLight.target),this.heroOffset=new R,this.city=new Jx(this.scene,e,this.effects,i),this.environment.attachCity(this.city),this.environment.setMapTheme(this.city.map),this.city.onDestruction=()=>{this.ui&&this.ui.toast("STRUCTURE COLLAPSED","info")},this.input=new zv(t,e),this.cameraRig=new Hv(this.camera,e,this.effects),this.cameraRig.city=this.city,this.input.enabled=!1,this.input.onAction=r=>this.ui?.flashAction?.(r),this.bindUi(),this.setWeather("rain",!0),this.environment.setTimePreset("sunset"),this.city.setWetness(!0)}bindUi(){this.ui&&(this.ui.game=this,this.ui.onGameAction=(t,e)=>this.handleUiAction(t,e))}handleUiAction(t,e){switch(t){case"pause":this.pause();break;case"resume":this.resume();break;case"restart":this.restart();break;case"menu":this.exitToMenu();break;case"switch-monster":this.switchPlayer();break;case"weather":this.cycleWeather();break;case"time":this.cycleTime();break;case"set-weather":this.setWeather(e);break;case"set-time":this.setTime(e);break;case"spawn-monster":this.spawnSandboxMonster(e);break;case"spawn-vehicle":this.spawnSandboxVehicle(e);break;case"spawn-npc":this.spawnSandboxNPC();break;case"spawn-prop":this.spawnSandboxProp(e);break;case"spawn-building":this.spawnSandboxBuilding();break;case"toggle-ai":this.setAI(e);break;case"possess":this.switchPlayer(e);break;case"reset-world":this.resetWorld();break;case"spectate":this.setSpectate(e);break;case"rematch":this.restart();break;case"sandbox":this.start({...this.config,mode:"sandbox",title:"SANDBOX"});break}}start(t=vh){this.config=JSON.parse(JSON.stringify(t)),this.mode=t.mode||"battle",this.spectate=!!t.spectate,this.resultPending=0,this.resultShown=!1,this.stats={damageDealt:0,damageTaken:0,kills:0,startTime:this.time},this.ui?.hideMenu(),this.ui?.closeOverlays(),this.clearMonsters(),this.effects.clear(),this.city.setMap(t.map||"hongkong",!1),this.environment.setMapTheme(this.city.map),this.city.reset(),this.city.setWetness(t.weather==="rain"||t.weather==="storm"),this.setWeather(t.weather||"clear",!0),this.setTime(t.time||"sunset"),this.environment.snapAtmosphere(),this.paused=!1,this.input.reset(),this.input.enabled=!0,this.input.yaw=0,this.input.pitch=.3,this.input.zoomTarget=this.mode==="battle"?185:205,this.introTimer=t.intro?2.4:0;const e=[];if(this.spectate){e.push({id:t.playerId||"godzilla2019",team:0,ai:!0,x:0,z:80,yaw:0});let s=0;for(const a of t.allies||[])e.push({id:a,team:0,ai:!0,x:-80+s*80,z:110,yaw:0}),s++;s=0;for(const a of t.enemies||[])e.push({id:a,team:1,ai:!0,x:Math.sin(Math.PI+s*.4)*-70,z:-90,yaw:Math.PI}),s++}else{e.push({id:t.playerId||"godzilla2019",team:0,ai:!1,x:0,z:90,yaw:0});let s=0;for(const a of t.allies||[])e.push({id:a,team:0,ai:!0,x:-90+s*90,z:130,yaw:0}),s++;s=0;for(const a of t.enemies||[]){const r=Math.PI+(s-((t.enemies||[]).length-1)/2)*.35;e.push({id:a,team:1,ai:!0,x:Math.sin(r)*-70,z:-90,yaw:Math.PI}),s++}}if(this.mode==="battle")for(const s of e)s.team===0&&!s.ai&&(s.x=0,s.z=48,s.yaw=0),s.team===1&&(s.x=(Math.random()-.5)*36,s.z=-74-Math.random()*16,s.yaw=Math.PI);for(const s of e){const a=this.addMonster(s.id,{team:s.team,x:s.x,z:s.z,yaw:s.yaw,ai:s.ai});s.ai===!1&&(this.player=a)}this.spectate&&(this.player=null),!this.player&&!this.spectate&&(this.player=this.monsters[0]||null),this.player&&this.player.setPlayer(!0),this.spectate?this.cameraRig.spectate=!0:this.cameraRig.spectate=!1;const i=this.player||this.monsters[0];i&&(this.mode==="battle"&&t.intro?(this.camera.position.set(215,165,315),this.cameraRig.look.set(0,55,10),this.camera.lookAt(this.cameraRig.look),this.cameraRig.startIntro(2.4),this.ui?.showVersus?.(this.player,this.monsters.filter(s=>s.team!==(this.player?.team??0)))):this.cameraRig.snapTo(i,this.input)),this.introTimer=this.cameraRig.intro,this.active=!0,this.hasStarted=!0,this.ui?.showHUD(this),this.ui?.closeOverlays(),this.updateObjective(),this.ui?.toast(this.mode==="battle"?"BATTLE START":this.mode==="sandbox"?"SANDBOX ONLINE":"FREE ROAM","info"),this.audio.setWeather(this.mode==="battle"?t.weather||"rain":t.weather||"clear"),this.mode==="battle"&&t.title&&this.ui?.showTitle?.(t.title),setTimeout(()=>{this.active&&this.player&&!this.player.dead&&this.audio.roar(this.player.def)},1200)}addMonster(t,e){const i=An(t),s=new Ov(this,i,e);return this.monsters.push(s),s}clearMonsters(){for(const t of this.monsters)t.dispose();this.monsters=[],this.player=null}update(t){if(!this.active||this.paused)return;t=Math.min(t,.05),this.time+=t,this.environment.update(t,this.camera),this.city.update(t,this.camera,this.monsters);const e=this.player;if(e&&!e.dead&&!this.spectate){const r=this.input.getMove(this.input.yaw);e.intent.moveX=r.x,e.intent.moveZ=r.z,e.intent.run=this.input.run&&!this.input.block,e.intent.block=this.input.block,e.intent.attack=null,e.intent.special=!1,e.intent.dodge=!1,e.intent.jump=!1,e.intent.grab=!1,e.intent.roar=!1,e.intent.aimYaw=this.input.yaw;let o=null,l=1e9;const c=new R(-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw));for(const d of this.monsters){if(d===e||d.dead||d.team===e.team)continue;const u=d.root.position.clone().sub(e.root.position).setY(0),f=u.length();f<e.height*2.2&&f<l&&(u.normalize(),u.dot(c)>.1&&(o=d,l=f))}const h=this.input.consumeActions();for(const d of h)d==="light"||d==="heavy"||d==="tail"||d==="bite"||d==="stomp"?(o&&(e.intent.aimYaw=Math.atan2(-(o.root.position.x-e.root.position.x),-(o.root.position.z-e.root.position.z))),e.intent.attack=d):d==="special"?(e.intent.special=!0,o&&(e.intent.aimYaw=Math.atan2(-(o.root.position.x-e.root.position.x),-(o.root.position.z-e.root.position.z)))):d==="grab"?e.intent.grab=!0:d==="roar"?e.intent.roar=!0:d==="dodge"?e.intent.dodge=!0:d==="jump"&&(e.intent.jump=!0);e.state.grabbed&&this.input.keys.has("KeyG")&&e.throwGrabbed?.()}else e&&(e.intent.moveX=e.intent.moveZ=0,e.intent.attack=null,e.intent.special=!1,this.input.consumeActions());for(const r of this.monsters)r.update(t);this.effects.update(t,this.camera);const i=this.player&&!this.player.dead?this.player:this.monsters.find(r=>!r.dead)||null;i&&(this.spectate&&(this.cameraRig.spectate=!0),this.cameraRig.update(t,i,this.input,this.monsters),this.heroLight.position.copy(this.camera.position).add(this.heroOffset.set(0,60,0)),this.heroLight.target.position.set(i.root.position.x,i.root.position.y+i.height*.55,i.root.position.z),this.heroLight.target.updateMatrixWorld());const s=this.camera.aspect||1,a=this.cameraRig.cinematic>0?46:s<.8?66:s<1.1?60:56;this.camera.fov=Gv(this.camera.fov,a,3,t),this.camera.updateProjectionMatrix(),this.introTimer>0&&(this.introTimer-=t,this.introTimer<=0&&this.ui?.hideVersus?.()),this.checkEnd(t),this.updateObjective(),this.ui?.updateHUD?.(this,t)}updateObjective(){if(this.mode==="battle"){const t=this.monsters.filter(i=>i.team!==(this.player?.team??0)&&!i.dead),e=t.map(i=>i.name.toUpperCase()).join(" + ");this.objective=t.length?`SLAY ${e}`:"HOSTILES ELIMINATED",this.subObjective=`${this.city.map.short} // ${this.environment.weather.toUpperCase()} // ${this.environment.hour.toFixed(1).padStart(4,"0")}:00`}else this.mode==="sandbox"?(this.objective="SANDBOX",this.subObjective="SPAWN, POSSESS, DESTROY"):(this.objective="FREE ROAM",this.subObjective=`${this.city.destructionCount} STRUCTURES DESTROYED`)}checkEnd(t){if(this.mode!=="battle"||this.resultShown||this.spectate||!this.player)return;const e=this.monsters.filter(r=>r.team!==this.player.team),i=this.monsters.filter(r=>r.team===this.player.team),s=e.some(r=>!r.dead),a=i.some(r=>!r.dead);!s&&e.length?(this.resultPending+=t,this.resultPending>1.5&&this.showResult(!0)):a||(this.resultPending+=t,this.resultPending>1.5&&this.showResult(!1))}showResult(t){if(this.resultShown)return;this.resultShown=!0,this.paused=!0,t?(this.audio.victory(),this.cameraRig.cinematic=2):this.audio.defeat();const e={time:Math.max(1,Math.round(this.time-this.stats.startTime)),destroyed:this.city.destructionCount,damage:Math.round(this.stats.damageDealt),kills:this.stats.kills};this.ui?.showResult?.(t,e)}onMonsterDeath(t,e){e===this.player&&this.stats.kills++,t===this.player&&(this.stats.damageTaken=Math.round(t.maxHp)),this.mode==="battle"&&!this.spectate&&(this.resultPending=0)}melee(t,e,i){const s=t.forward;t.root.position.clone().addScaledVector(s,t.radius*.5);const a=t.root.position.y+t.height*.52,r=i.range+t.radius*.45;let o=0;for(const d of this.monsters){if(d===t||d.dead||d.team===t.team&&this.mode!=="sandbox")continue;const u=d.root.position.clone().sub(t.root.position).setY(0),f=u.length();if(f>r+d.radius||(u.normalize(),u.dot(s)<Math.cos(Math.min(Math.PI,i.arc)/2)))continue;const M=d.root.position.clone().setY(a+(Math.random()-.5)*d.height*.2),m=i.damage*(1-Math.max(0,f-t.radius)/(r*2.2)),p=d.takeDamage(m,t,M,i.force,"impact");t===this.player&&(this.stats.damageDealt+=p),this.effects.sparks(M,10,16765578,18),this.effects.blood(M,4),o++}const l=t.root.position.clone().addScaledVector(s,i.range*.55).setY(Math.max(2,a*.7)),c=Math.max(t.radius,i.range*.65),h=this.city.destructionCount;return this.city.damageAt(l,c,i.damage*.9,{source:t}),this.city.destructionCount>h&&this.effects.shakeCamera(.35,.5),this.effects.dust(l,t.radius*.5,6,10129280),{hit:o,point:l}}aoe(t,e,i,s,a,r="impact",o={}){let l=0;for(const c of this.monsters){if(c===t||c.dead||c.team===t.team)continue;const h=c.root.position.distanceTo(e);if(h>i+c.radius)continue;const d=1-h/(i+c.radius);c.root.position.clone().sub(e).setY(0).normalize();const u=r==="firestorm"?"burn":r==="acid"?"acid":r==="freezeBeam"?"freeze":"impact",f=c.takeDamage(s*(.45+d*.75),t,e.clone(),a*(.5+d),u);t===this.player&&(this.stats.damageDealt+=f),l++}return o.building!==!1&&this.city.damageAt(e,i,s*.8,{source:t}),o.color&&this.effects.shockwave(e,i,o.color),this.effects.shakeCamera(.3+i/100,.5),l}roarWave(t){const e=t.root.position;this.effects.shockwave(e,t.height*.9,t.def.colors.glow),this.effects.dust(e.clone(),t.radius*1.2,24,10129280),this.effects.shakeCamera(.3,.7),this.cameraRig.cinematic=Math.max(this.cameraRig.cinematic,.5);for(const i of this.monsters){if(i===t||i.dead)continue;if(i.root.position.distanceTo(e)<t.height*2.6)if(i.team===t.team)i.stamina=Math.min(i.maxStamina,i.stamina+18);else{i.balance-=12;const a=i.root.position.clone().sub(e).setY(0).normalize();i.velocity.addScaledVector(a,5),i.balance<=0&&i.knockdown(a,6)}}for(const i of this.city.pedestrians)i.group.position.distanceTo(e)<220&&(i.panic=1)}findGrabTarget(t){const e=t.forward;let i=null,s=1e9;for(const a of this.monsters){if(a===t||a.dead||a.team===t.team)continue;const r=a.root.position.clone().sub(t.root.position).setY(0),o=r.length();o>t.radius+a.radius+t.height*.22||(r.normalize(),!(r.dot(e)<.15)&&o<s&&(s=o,i=a))}return i}beamTarget(t,e,i,s){const a=new sa(e,i.clone().normalize());let r={point:e.clone().addScaledVector(i,s),distance:s,monster:null,building:null};for(const l of this.monsters){if(l===t||l.dead||l.team===t.team)continue;const c=l.root.position.clone().add(new R(0,l.height*.55,0)),h=new Ts(c,l.height*.32),d=a.intersectSphere(h,new R);if(d){const u=d.distanceTo(e);u<r.distance&&(r={point:d,distance:u,monster:l,building:null})}}const o=this.city.raycastBuilding(e,i,Math.min(s,r.distance));if(o&&(r={point:o.point,distance:o.distance,monster:null,building:o.building}),i.y<-.02){const l=-e.y/i.y;l>0&&l<r.distance&&(r={point:e.clone().addScaledVector(i,l).setY(.6),distance:l,monster:null,building:null})}return r}spawnBeam(t,e,i,s,a,r,o=0){const l=e.clone();o&&l.add(new R((Math.random()-.5)*o,(Math.random()-.5)*o,(Math.random()-.5)*o));const c=this.beamTarget(t,l,i,s.range),h=this.effects.beam({start:l,end:c.point,color:s.color,secondary:s.secondary,width:a,duration:r});return{start:l,effect:h,target:c,dead:!1}}beamDamage(t,e,i,s){const a=i.damage*(i.beamDamage??.28),r=i.beamStatus??(i.type==="freezeBeam"?"freeze":"impact");if(e.monster){e.monster.root.position.clone().sub(t.root.position).setY(0).normalize();const o=e.monster.takeDamage(a,t,e.point,i.beamForce??6,r);t===this.player&&(this.stats.damageDealt+=o),this.effects.sparks(e.point,Math.round(6+(i.beamWidth??1)*2),i.color,12)}else e.building?(e.building.damage(a*(i.beamBuilding??1.5),e.point,{source:t}),this.effects.glass(e.point,5),this.effects.dust(e.point,3,4,10129280),r==="burn"&&this.effects.fire(e.point,3,i.color,1.4)):(this.city.damageAt(e.point,i.beamSplashRadius??9,a*(i.beamSplash??.8),{source:t}),this.effects.dust(e.point,5,4,10129280),r==="burn"&&this.effects.fire(e.point,2,i.color,1.2));i.type==="freezeBeam"&&this.effects.ice(e.point,5),t===this.player&&this.effects.shakeCamera(i.beamShake??.1,.2)}cycleWeather(){const t=["clear","rain","storm","fog"],e=t.indexOf(this.environment.weather);this.setWeather(t[(e+1)%t.length])}setWeather(t,e=!1){this.environment.setWeather(t,!0),this.audio.setWeather(t),this.city.setWetness(t==="rain"||t==="storm"),this.ui?.setWeatherLabel?.(t),e||this.ui?.toast(`WEATHER // ${t.toUpperCase()}`,"info")}cycleTime(){const t=["sunrise","day","sunset","night"],e=this.environment.hour;let i=e<8?0:e<16.5?1:e<20?2:3;this.setTime(t[(i+1)%t.length])}setTime(t){this.environment.setTimePreset(t),this.ui?.setTimeLabel?.(t),this.ui?.toast(`TIME // ${t.toUpperCase()}`,"info")}pause(){!this.active||this.resultShown||(this.paused=!0,this.ui?.openPause?.())}resume(){this.paused=!1,this.ui?.closeOverlays()}restart(){const t=JSON.parse(JSON.stringify(this.config||vh));this.resultShown=!1,this.start(t)}exitToMenu(){this.active=!1,this.paused=!1,this.input.enabled=!1,this.input.reset(),this.ui?.hideHUD?.(),this.ui?.closeOverlays(),this.ui?.showMenu?.(),this.clearMonsters(),this.effects.clear(),this.onExit?.()}switchPlayer(t=null){const e=this.monsters.filter(s=>!s.dead);if(!e.length)return;let i;if(typeof t=="number"&&this.monsters[t]&&!this.monsters[t].dead)i=this.monsters[t];else{const s=this.player?e.indexOf(this.player):-1;i=e[(s+1)%e.length]}i===this.player&&!this.spectate||(this.player&&this.player.setPlayer(!1),this.player=i,this.spectate=!1,this.settings.set("disableControl",!1,!0),i.setPlayer(!0),this.cameraRig.spectate=!1,this.cameraRig.snapTo(i,this.input),this.ui?.applySettingsView?.(),this.ui?.toast(`NOW CONTROLLING ${i.name.toUpperCase()}`,"info"),this.updateObjective())}setSpectate(t){if(this.spectate=!!t,this.cameraRig.spectate=this.spectate,this.spectate){this.player&&this.player.setPlayer(!1),this.player=null;for(const e of this.monsters)e.setAI(!0)}else if(this.player)this.player.setPlayer(!0);else{const e=this.monsters.find(i=>!i.dead);e&&(this.player=e,e.setPlayer(!0),this.cameraRig.snapTo(e,this.input))}this.ui?.toast(this.spectate?"SPECTATOR MODE":"CONTROL RESTORED","info")}setAI(t){for(const e of this.monsters)e!==this.player&&e.setAI(t);this.ui?.toast(`AI ${t?"ENABLED":"DISABLED"}`,"info")}spawnSandboxMonster(t,e={}){if(!t)return;const i=this.spawnPoint(130),s=e.team??1,a=this.spectate||e.ai!==!1,r=this.addMonster(t,{team:s,x:i.x,z:i.z,yaw:Math.atan2(-(this.player?.root.position.x-i.x||0),-(this.player?.root.position.z-i.z||-1)),ai:a});return this.effects.dust(r.root.position.clone(),r.radius,20,11049606),this.ui?.toast(`${r.name.toUpperCase()} SPAWNED`,"info"),this.ui?.refreshSandbox&&this.ui.refreshSandbox(this),r}spawnSandboxVehicle(t="car"){const e=this.spawnPoint(80),i=this.city.spawnVehicle(t,e);return this.ui?.toast("VEHICLE DEPLOYED","info"),i}spawnSandboxNPC(){const t=this.spawnPoint(70),e=this.city.spawnNPC(t);return this.ui?.toast("CIVILIAN DEPLOYED","info"),e}spawnSandboxProp(t="tree"){const e=this.spawnPoint(90),i=this.city.spawnProp(t,e);return this.ui?.toast("PROP DEPLOYED","info"),i}spawnSandboxBuilding(){const t=this.spawnPoint(150),e=this.city.spawnBuilding(t.x,t.z,24+Math.random()*18,24+Math.random()*18,60+Math.random()*120);return this.ui?.toast("STRUCTURE DEPLOYED","info"),e}spawnPoint(t=100){const e=this.player?this.player.root.position:this.camera.position,i=new R(-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw)),s=e.clone().addScaledVector(i,t);s.y=0,s.x=xh(s.x,-380,380),s.z=xh(s.z,-380,380);const a=this.city.collideCircle(s.x,s.z,20);return s.x+=a.pushX,s.z+=a.pushZ,s}resetWorld(){this.city.reset(),this.effects.clear(),this.ui?.toast("WORLD RESET","info")}setWeatherLabel(){}}const er=(n,t,e)=>Math.max(t,Math.min(e,n)),En=n=>"#"+n.toString(16).padStart(6,"0");function Tn(n,t=""){const e=`<svg class="titan-svg ${t}" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">`,i="</svg>";switch(n){case"kong":return`${e}<path d="M42 34c-6-6-15-4-17 4-2 9 4 15 9 17l-3 16c-2 12 4 22 8 25l-8 14h12l6-10h8l6 10h12l-8-14c4-3 10-13 8-25l-3-16c5-2 11-8 9-17-2-8-11-10-17-4-4 4-8 6-12 6s-8-2-12-6Z" fill="currentColor" fill-opacity=".13"/><path d="M48 44h24M44 52c4 4 10 5 16 5s12-1 16-5"/><circle cx="51" cy="37" r="2.2" fill="currentColor"/><circle cx="69" cy="37" r="2.2" fill="currentColor"/><path d="M30 70c-8 3-14 10-15 20M90 70c8 3 14 10 15 20"/>${i}`;case"ghidorah":return`${e}<path d="M60 108c-8-18-6-32 0-44 6 12 8 26 0 44Z" fill="currentColor" fill-opacity=".13"/><path d="M60 66C50 54 38 45 28 34c-7-8-2-18 6-16 8 2 12 10 17 18M60 66c10-12 22-21 32-32 7-8 2-18-6-16-8 2-12 10-17 18M60 70c-4-14-4-26 0-38 4 12 4 24 0 38Z"/><path d="M20 18l-5-7 8 2 2-8 5 8M100 18l5-7-8 2-2-8-5 8"/><path d="M44 48c-4 6-4 10 0 14M76 48c4 6 4 10 0 14"/><path d="M38 84c-8-4-14-10-16-18M82 84c8-4 14-10 16-18"/>${i}`;case"mecha":return`${e}<path d="M60 12 38 22v18l8 8v16l-8 6v18l10 10h24l10-10V70l-8-6V48l8-8V22L60 12Z" fill="currentColor" fill-opacity=".13"/><path d="M46 34h28M46 42h28M44 66h32M44 76h32"/><path d="M50 26l10-6 10 6-10 6-10-6Z"/><path d="M36 54 20 70l4 10 12-14M84 54l16 16-4 10-12-14"/><path d="M48 92l-4 16M72 92l4 16"/>${i}`;case"rodan":return`${e}<path d="M60 44c-8 0-14 8-14 18 0 10 6 18 14 18s14-8 14-18c0-10-6-18-14-18Z" fill="currentColor" fill-opacity=".13"/><path d="M50 52 12 30l18 30-14 8 26 4M70 52l38-22-18 30 14 8-26 4"/><path d="M60 80l-8 24 8-8 8 8-8-24Z"/><path d="M54 38c2-8 10-8 12 0"/><path d="M52 50h16"/><path d="M56 58c3 2 5 2 8 0"/>${i}`;case"mothra":return`${e}<path d="M60 40c-10-18-30-28-44-20-10 6-8 24 2 38 8 12 22 22 34 26M60 40c10-18 30-28 44-20 10 6 8 24-2 38-8 12-22 22-34 26" fill="currentColor" fill-opacity=".13"/><path d="M60 40v56M60 52c-8-6-14-10-22-12M60 52c8-6 14-10 22-12M60 68c-6-4-12-6-18-6M60 68c6-4 12-6 18-6"/><path d="M54 30c-4-8-2-14 4-16M66 30c4-8 2-14-4-16"/><circle cx="60" cy="36" r="4"/>${i}`;case"shimo":return`${e}<path d="M20 72c4-18 20-28 40-28s36 10 40 28c2 10-4 20-14 22H34c-10-2-16-12-14-22Z" fill="currentColor" fill-opacity=".13"/><path d="M38 46l-8-18 14 12 8-20 6 18 8-20 6 20 14-12-8 18M28 96v12M44 96v12M76 96v12M92 96v12"/><path d="M26 70c-8-4-12-10-14-18M100 68c8-4 12-10 14-18"/><circle cx="44" cy="58" r="2.2" fill="currentColor"/><circle cx="76" cy="58" r="2.2" fill="currentColor"/><path d="M50 68h20"/>${i}`;case"scylla":return`${e}<path d="M60 42c-9 0-16 8-16 18s7 18 16 18 16-8 16-18-7-18-16-18Z" fill="currentColor" fill-opacity=".13"/><path d="M48 48 20 30l12 24-18 6 22 8M72 48l28-18-12 24 18 6-22 8M44 72 16 84l18 10 12-14M76 72l28 12-18 10-12-14M52 76 40 104M68 76l12 28"/><path d="M50 38c-6-10-2-18 4-22M70 38c6-10 2-18-4-22"/><circle cx="55" cy="55" r="2" fill="currentColor"/><circle cx="65" cy="55" r="2" fill="currentColor"/>${i}`;case"tiamat":return`${e}<path d="M60 14c14 8 20 22 16 36-4 14-16 22-16 36 0 8 4 14 10 18M60 14c-14 8-20 22-16 36 4 14 16 22 16 36 0 8-4 14-10 18" fill="currentColor" fill-opacity=".13"/><path d="M60 20v70M60 30c-8 4-12 10-12 16M60 30c8 4 12 10 12 16M60 60c-10 4-14 12-14 20M60 60c10 4 14 12 14 20"/><path d="M48 24 36 16l2 14M72 24l12-8-2 14M44 42 30 38l8 12M76 42l14-4-8 12"/><circle cx="60" cy="22" r="4"/>${i}`;case"behemoth":return`${e}<path d="M18 68c2-14 14-24 30-24h24c16 0 28 10 30 24 2 12-6 22-18 22H36c-12 0-20-10-18-22Z" fill="currentColor" fill-opacity=".13"/><path d="M30 46 20 28l16 10 6-16 8 16 8-16 6 16 16-10-10 18"/><path d="M42 64c8-6 28-6 36 0M36 88v14M52 88v14M68 88v14M84 88v14"/><path d="M28 60c-10 4-16 12-16 22M92 60c10 4 16 12 16 22"/><circle cx="48" cy="56" r="2.2" fill="currentColor"/><circle cx="72" cy="56" r="2.2" fill="currentColor"/>${i}`;case"methuselah":return`${e}<path d="M14 72c4-20 22-34 46-34s42 14 46 34c2 12-8 22-22 22H36c-14 0-24-10-22-22Z" fill="currentColor" fill-opacity=".13"/><path d="M26 56 18 30l16 12 10-24 10 22 12-24 8 24 16-12-10 28"/><path d="M34 84v16M50 84v16M70 84v16M86 84v16"/><path d="M24 66c-8 2-14 8-16 16M96 66c8 2 14 8 16 16"/><circle cx="48" cy="60" r="2.2" fill="currentColor"/><circle cx="72" cy="60" r="2.2" fill="currentColor"/>${i}`;case"muto":return`${e}<path d="M60 30c-8 0-14 8-14 18s6 18 14 18 14-8 14-18-6-18-14-18Z" fill="currentColor" fill-opacity=".13"/><path d="M50 36 34 16l6 20-16 4 18 10M70 36l16-20-6 20 16 4-18 10"/><path d="M48 64 28 82l14 10M72 64l20 18-14 10M52 66 44 104M68 66l8 38"/><path d="M54 28l-6-16M66 28l6-16"/><circle cx="55" cy="46" r="2" fill="currentColor"/><circle cx="65" cy="46" r="2" fill="currentColor"/>${i}`;case"skullcrawler":return`${e}<path d="M20 58c0-14 14-24 34-24h16c18 0 30 10 30 22 0 14-14 24-32 24H46c-16 0-26-8-26-22Z" fill="currentColor" fill-opacity=".13"/><path d="M30 44 18 30l16 2 4-14 10 14M60 34 70 18l4 16 14-4-10 16"/><path d="M36 80 22 100l18-6M84 80l14 20-18-6"/><path d="M38 62h44M44 70c8 6 24 6 32 0"/><circle cx="44" cy="52" r="2.2" fill="currentColor"/><circle cx="76" cy="52" r="2.2" fill="currentColor"/>${i}`;case"warbat":return`${e}<path d="M60 104c-10-18-8-34 0-48 8 14 10 30 0 48Z" fill="currentColor" fill-opacity=".13"/><path d="M60 56C48 44 34 36 22 26c-6-6-2-16 6-14 10 2 16 10 24 20M60 56c12-12 26-20 38-30 6-6 2-16-6-14-10 2-16 10-24 20"/><path d="M60 62c-6-10-6-20 0-30 6 10 6 20 0 30Z"/><path d="M24 20l-4-8 8 2 2-8 4 8M96 20l4-8-8 2-2-8-4 8"/><path d="M46 72c-6 6-6 12 0 16M74 72c6 6 6 12 0 16"/><circle cx="54" cy="46" r="2" fill="currentColor"/><circle cx="66" cy="46" r="2" fill="currentColor"/>${i}`;case"anguirus":return`${e}<path d="M16 70c2-16 18-28 44-28s42 12 44 28c2 12-8 22-22 22H38c-14 0-24-10-22-22Z" fill="currentColor" fill-opacity=".13"/><path d="M24 54 14 34l18 10 6-18 10 16 12-20 10 20 10-16 6 18 18-10-10 20"/><path d="M34 86v16M50 86v16M70 86v16M86 86v16"/><path d="M30 62c-8 4-12 10-14 18M90 62c8 4 12 10 14 18"/><path d="M100 78l10 4-8 8"/><circle cx="46" cy="60" r="2.2" fill="currentColor"/><circle cx="74" cy="60" r="2.2" fill="currentColor"/>${i}`;case"baragon":return`${e}<path d="M20 68c2-14 16-24 38-24h8c20 0 34 10 36 24 2 12-8 22-22 22H40c-14 0-22-10-20-22Z" fill="currentColor" fill-opacity=".13"/><path d="M44 46 36 26l14 10 4-18 8 16 10-14 2 18 14-10-8 20"/><path d="M36 86v16M52 86v16M68 86v16M84 86v16"/><path d="M28 60c-10 2-16 10-16 20M92 60c10 2 16 10 16 20"/><path d="M28 44 18 32l14 2M92 44l10-12-14 2"/><circle cx="48" cy="60" r="2.2" fill="currentColor"/><circle cx="72" cy="60" r="2.2" fill="currentColor"/>${i}`;case"destoroyah":return`${e}<path d="M60 24c-10 0-18 10-18 24 0 12 6 22 18 22s18-10 18-22c0-14-8-24-18-24Z" fill="currentColor" fill-opacity=".13"/><path d="M60 8 48 0l8 14M60 8l12-8-8 14"/><path d="M42 48 10 30l20 30-16 8 30 4M78 48l32-18-20 30 16 8-30 4"/><path d="M48 68 36 104l12-10 12 10-8-36M72 68l12 36-12-10-12 10 8-36"/><path d="M34 44 16 40l10 12M86 44l18-4-10 12"/><circle cx="52" cy="38" r="2.2" fill="currentColor"/><circle cx="68" cy="38" r="2.2" fill="currentColor"/>${i}`;default:return`${e}<path d="M60 20c-12 0-20 10-18 24l4 22c-10 6-16 18-14 32 1 8 6 14 12 16l-4 12h12l6-10h8l6 10h12l-4-12c6-2 11-8 12-16 2-14-4-26-14-32l4-22c2-14-6-24-18-24Z" fill="currentColor" fill-opacity=".13"/><path d="M60 20 48 2l8 16M60 20l12-18-8 16M50 34c-8-10-16-14-24-14l10 14M70 34c8-10 16-14 24-14l-10 14M44 48l16 8 16-8M52 64h16M52 74h16"/><circle cx="52" cy="38" r="2.2" fill="currentColor"/><circle cx="68" cy="38" r="2.2" fill="currentColor"/><path d="M30 96c8 4 20 6 30 6s22-2 30-6"/>${i}`}}function Xa(n,t,e=100){return`<div class="stat-row"><span>${n}</span><div class="stat-track"><i style="width:${er(t/e*100,3,100)}%"></i></div><b>${Math.round(t)}</b></div>`}function Wv(n){return n<5?"NIGHT":n<8?"SUNRISE":n<17?"DAY":n<20?"SUNSET":"NIGHT"}class Xv{constructor({settings:t,audio:e}){this.settings=t,this.audio=e,this.game=null,this.selectedId="godzilla2019",this.opponentId="ghidorah",this.mode="battle",this.map="hongkong",this.weather="storm",this.time="sunset",this.force="duel",this.sandboxTeam=1,this.returnToPause=!1,this.toastCount=0,this.minimapTimer=0,this.lastHud={},this.timers={},this.root=document.getElementById("ui"),this.root.innerHTML=this.template(),this.cache(),this.buildRoster(),this.buildRivals(),this.buildSandboxRoster(),this.bind(),this.selectMonster(this.selectedId,!0),this.setMode("battle",!0),this.applySettingsView(),this.applyHudVisibility()}template(){return`
    <div id="loading" class="loading">
      <div class="load-emblem">${Tn("godzilla")}</div>
      <div class="load-title">TITAN<span>BOX</span></div>
      <div class="load-bar"><i></i></div>
      <div class="load-copy">CALIBRATING TITAN SIGNATURES</div>
    </div>

    <section id="menu" class="screen menu">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${Tn("godzilla")}</div>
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
              <div><b id="stat-titans">${Ai.length}</b><span>TITANS</span></div>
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
              ${Ul.map(t=>`<button class="chip${t.id==="hongkong"?" active":""}" data-map="${t.id}">${t.short}</button>`).join("")}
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
          <div class="about-mark">${Tn("ghidorah")}</div>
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
    `}cache(){const t=e=>this.root.querySelector(e);this.loading=t("#loading"),this.menu=t("#menu"),this.hud=t("#hud"),this.overlay=t("#overlay"),this.toasts=t("#toasts"),this.launch=t("#launch"),this.launchLabel=t("#launch-label"),this.launchSummary=t("#launch-summary"),this.menuRegion=t("#menu-region"),this.dossier=t("#dossier"),this.menuPortrait=t("#menu-portrait"),this.menuName=t("#menu-name"),this.menuEra=t("#menu-era"),this.menuFamily=t("#menu-family"),this.menuTagline=t("#menu-tagline"),this.menuStats=t("#menu-stats"),this.menuAbilities=t("#menu-abilities"),this.dossierIndex=t("#dossier-index"),this.roster=t("#roster"),this.opponentChips=t("#opponent-chips"),this.rivalName=t("#rival-name"),this.playerCard=t("#player-card"),this.playerName=t("#player-name"),this.playerTeam=t("#player-team"),this.playerHp=t("#player-hp"),this.playerHpLabel=t("#player-hp-label"),this.playerStamina=t("#player-stamina"),this.playerStatus=t("#player-status"),this.specialName=t("#special-name"),this.specialCooldown=t("#special-cooldown"),this.abilitySpecial=t("#ability-special"),this.hudMode=t("#hud-mode"),this.hudObjective=t("#hud-objective"),this.hudSub=t("#hud-sub"),this.hudClock=t("#hud-clock"),this.hudWeather=t("#hud-weather"),this.hudTime=t("#hud-time"),this.minimap=t("#minimap"),this.minimapCount=t("#minimap-count"),this.minimapMap=t("#minimap-map"),this.sandboxPanel=t("#sandbox-panel"),this.sandboxRoster=t("#sandbox-roster"),this.sandboxCount=t("#sandbox-count"),this.mobileControls=t("#mobile-controls"),this.joystick=t("#joystick"),this.joystickKnob=t("#joystick-knob"),this.versus=t("#versus"),this.versusPlayer=t("#versus-player"),this.versusEnemy=t("#versus-enemy"),this.titleSplash=t("#title-splash"),this.actionFlash=t("#action-flash"),this.cinematicBars=t("#cinematic"),this.damageFlash=document.getElementById("damage-flash"),this.resultKicker=t("#result-kicker"),this.resultTitle=t("#result-title"),this.resultStats=t("#result-stats"),this.minimapCtx=this.minimap?.getContext("2d")}setGame(t){this.game=t,t.hud=this,t.input&&this.joystick&&t.input.attachJoystick(this.joystick,this.joystickKnob),this.refreshSandbox(t),this.menu&&!this.menu.classList.contains("hidden")&&this.showMenu()}buildRoster(){this.roster.innerHTML=Ai.map((e,i)=>`
      <button class="titan-card" data-titan="${e.id}" style="--titan:${En(e.colors.glow)}">
        <span class="titan-index">${String(i+1).padStart(2,"0")}</span>
        <span class="titan-glyph">${Tn(e.family)}</span>
        <span class="titan-card-copy"><b>${e.short}</b><small>${e.era} // ${e.family.toUpperCase()}</small></span>
        <span class="titan-power">${e.power}</span>
      </button>
    `).join(""),this.root.querySelector("#roster-count").textContent=`${Ai.length} SIGNATURES`;const t=this.root.querySelector("#stat-titans");t&&(t.textContent=Ai.length)}buildRivals(){An(this.selectedId),this.opponentChips.innerHTML=Ai.filter(e=>e.id!==this.selectedId).map(e=>`
      <button class="chip rival ${e.id===this.opponentId?"active":""}" data-rival="${e.id}" style="--titan:${En(e.colors.glow)}">${e.short} <em>${e.era}</em></button>
    `).join("");const t=An(this.opponentId);this.rivalName.textContent=t?t.name.toUpperCase():"—"}buildSandboxRoster(){this.sandboxRoster.innerHTML=Ai.map(t=>`
      <button class="sandbox-titan" data-spawn-id="${t.id}" style="--titan:${En(t.colors.glow)}" title="Spawn ${t.name}">
        ${Tn(t.family)}<span>${t.short}</span>
      </button>
    `).join("")}selectMonster(t,e=!1){const i=An(t);if(!i)return;if(this.selectedId=i.id,this.opponentId===i.id){const a=Ai.find(r=>r.id!==i.id);this.opponentId=a.id}this.menu.style.setProperty("--titan",En(i.colors.glow)),this.menu.style.setProperty("--titan-soft",En(i.colors.accent)),this.menuPortrait.innerHTML=`${Tn(i.family,"portrait-svg")}<div class="portrait-glow"></div>`,this.menuName.textContent=i.name,this.menuEra.textContent=i.era,this.menuFamily.textContent=i.family.toUpperCase(),this.menuTagline.textContent=i.tagline;const s=Ai.findIndex(a=>a.id===i.id);this.dossierIndex.textContent=`${String(s+1).padStart(2,"0")} / ${Ai.length}`,this.menuStats.innerHTML=[Xa("POWER",i.power),Xa("ATTACK",i.attack),Xa("DEFENSE",i.defense),Xa("SPEED",i.speedStat)].join(""),this.menuAbilities.innerHTML=`
      <div><span>LIGHT</span><b>${i.abilities.light}</b></div>
      <div><span>HEAVY</span><b>${i.abilities.heavy}</b></div>
      <div class="special"><span>SPECIAL</span><b>${i.abilities.special}</b></div>
      <div><span>HEIGHT</span><b>${i.height} M</b></div>
    `,this.root.querySelectorAll(".titan-card").forEach(a=>a.classList.toggle("active",a.dataset.titan===i.id)),this.buildRivals(),this.updateLaunchSummary(),e||this.audio?.click?.()}setMode(t,e=!1){this.mode=t,this.root.querySelectorAll(".mode-card").forEach(a=>a.classList.toggle("active",a.dataset.mode===t));const i={battle:"DEPLOY",roam:"ENTER CITY",sandbox:"OPEN SANDBOX"};this.launchLabel.textContent=i[t]||"DEPLOY";const s=t==="battle";this.root.querySelectorAll("#force-chips, #opponent-chips").forEach(a=>{a.classList.toggle("disabled",!s)}),this.root.querySelectorAll("#force-chips .chip, #opponent-chips .chip").forEach(a=>{a.disabled=!s}),e||this.audio?.click?.(),this.updateLaunchSummary()}setChip(t,e,i,s){this.root.querySelectorAll(`${t} ${e}`).forEach(a=>a.classList.toggle("active",a.dataset[i]===s))}updateLaunchSummary(){if(!this.launchSummary)return;const t=An(this.selectedId),e=An(this.opponentId),i=$s(this.map);if(this.menuRegion&&(this.menuRegion.textContent=i.short),this.menu?.style.setProperty("--map-accent",En(i.accent)),this.mode==="battle"){const s={duel:"DUEL",assault:"ASSAULT",gauntlet:"GAUNTLET",war:"WAR"}[this.force];this.launchSummary.textContent=`${t.name.toUpperCase()} // ${s} // ${i.short} // ${this.weather.toUpperCase()} // ${this.time.toUpperCase()}`,this.launchSummary.dataset.rival=e?.name||""}else this.mode==="roam"?this.launchSummary.textContent=`${t.name.toUpperCase()} // ${i.short} // FREE ROAM // ${this.weather.toUpperCase()}`:this.launchSummary.textContent=`${t.name.toUpperCase()} // ${i.short} // TITAN SANDBOX // UNLIMITED SPAWNS`}launchConfig(){const t=this.selectedId,e=An(t),i=[],s=[];if(this.mode==="battle"){i.push(this.opponentId);const a=Ai.filter(l=>l.id!==t&&l.id!==this.opponentId),r=()=>a.splice(Math.floor(Math.random()*a.length),1)[0]?.id;(this.force==="assault"||this.force==="gauntlet"||this.force==="war")&&i.push(r()),this.force==="gauntlet"&&i.push(r()),this.force==="war"&&s.push(r());const o=An(this.opponentId);return{mode:"battle",playerId:t,enemies:i.filter(Boolean),allies:s.filter(Boolean),map:this.map,weather:this.weather,time:this.time,intro:!0,spectate:!!this.settings.get("disableControl"),title:`${e.short} VS ${o.short}`}}return{mode:this.mode,playerId:t,enemies:[],allies:[],map:this.map,weather:this.weather,time:this.time,intro:!1,spectate:!!this.settings.get("disableControl"),title:this.mode==="sandbox"?"SANDBOX":""}}bind(){this.root.addEventListener("click",i=>{const s=i.target.closest("[data-titan]");if(s){this.selectMonster(s.dataset.titan);return}const a=i.target.closest("[data-rival]");if(a&&!a.disabled){this.opponentId=a.dataset.rival,this.buildRivals(),this.updateLaunchSummary(),this.audio?.click?.();return}const r=i.target.closest("[data-mode]");if(r){this.setMode(r.dataset.mode);return}const o=i.target.closest("[data-map]");if(o){const T=$s(o.dataset.map);this.map=T.id,this.weather=T.weather,this.time=T.time,this.setChip("#map-chips",".chip","map",this.map),this.setChip("#weather-chips",".chip","weather",this.weather),this.setChip("#time-chips",".chip","time",this.time),this.updateLaunchSummary(),this.audio?.click?.();return}const l=i.target.closest("[data-weather]");if(l){this.weather=l.dataset.weather,this.setChip("#weather-chips",".chip","weather",this.weather),this.updateLaunchSummary(),this.audio?.click?.();return}const c=i.target.closest("[data-time]");if(c){this.time=c.dataset.time,this.setChip("#time-chips",".chip","time",this.time),this.updateLaunchSummary(),this.audio?.click?.();return}const h=i.target.closest("[data-force]");if(h&&!h.disabled){this.force=h.dataset.force,this.setChip("#force-chips",".chip","force",this.force),this.updateLaunchSummary(),this.audio?.click?.();return}const d=i.target.closest("[data-open]");if(d){this.openOverlay(d.dataset.open),this.audio?.click?.();return}const u=i.target.closest("[data-scroll]");if(u){document.getElementById(u.dataset.scroll)?.scrollIntoView({behavior:"smooth",block:"start"}),this.audio?.click?.();return}if(i.target.closest("[data-close]")){this.closeCurrent(),this.audio?.click?.();return}const g=i.target.closest("[data-quality]");if(g){this.settings.set("quality",g.dataset.quality),this.applySettingsView(),this.onSettingsChange?.("quality"),this.audio?.click?.();return}const M=i.target.closest("[data-sandbox-tab]");if(M){this.root.querySelectorAll("[data-sandbox-tab]").forEach(T=>T.classList.toggle("active",T===M)),this.root.querySelectorAll("[data-sandbox-pane]").forEach(T=>T.classList.toggle("hidden",T.dataset.sandboxPane!==M.dataset.sandboxTab));return}const m=i.target.closest("[data-sandbox-team]");if(m){this.sandboxTeam=Number(m.dataset.sandboxTeam),this.setChip("#sandbox-team",".chip","sandboxTeam",m.dataset.sandboxTeam);return}const p=i.target.closest("[data-spawn-id]");if(p&&this.game){this.game.spawnSandboxMonster(p.dataset.spawnId,{team:this.sandboxTeam}),this.audio?.confirm?.();return}const x=i.target.closest("[data-spawn-type]");if(x&&this.game){const T=x.dataset.spawnType;["car","truck","bus"].includes(T)?this.game.spawnSandboxVehicle(T):T==="npc"?this.game.spawnSandboxNPC():T==="building"?this.game.spawnSandboxBuilding():this.game.spawnSandboxProp(T),this.audio?.click?.();return}const _=i.target.closest("[data-sandbox-weather]");if(_&&this.game){this.game.setWeather(_.dataset.sandboxWeather);return}const y=i.target.closest("[data-game]");if(y){this.handleGameAction(y.dataset.game);return}const S=i.target.closest("[data-action]");if(S){if(S.dataset.action==="block")return;this.game?.input&&this.game.input.trigger(S.dataset.action),this.flashAction(S.dataset.action),this.audio?.click?.()}}),this.launch.addEventListener("click",()=>this.doLaunch()),this.root.querySelectorAll("[data-setting]").forEach(i=>{const s=()=>{const a=i.dataset.setting;let r;i.type==="checkbox"?r=i.checked:a==="resolution"?r=Number(i.value)/100:a==="fpsLimit"?r=Number(i.value):r=i.value,this.settings.set(a,r),this.applySettingsView(),this.onSettingsChange?.(a)};i.addEventListener(i.type==="range"?"input":"change",s)}),this.root.querySelectorAll("[data-mobile-hold]").forEach(i=>{const s=i.dataset.mobileHold,a=o=>{o.preventDefault(),o.stopPropagation(),this.game?.input&&(s==="block"&&(this.game.input.mobileBlock=!0),s==="run"&&(this.game.input.mobileRun=!0),i.classList.add("active"))},r=o=>{o.preventDefault(),this.game?.input&&(s==="block"&&(this.game.input.mobileBlock=!1),s==="run"&&(this.game.input.mobileRun=!1),i.classList.remove("active"))};i.addEventListener("pointerdown",a),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("pointerleave",r)}),window.addEventListener("keydown",i=>{if(!(i.target&&/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))){if(i.code==="Enter"&&!this.menu.classList.contains("hidden")&&this.overlay.classList.contains("hidden")){i.preventDefault(),this.doLaunch();return}if(i.code==="Escape"){this.overlay.classList.contains("hidden")?this.game?.active&&!this.game.resultShown&&this.game.pause():this.closeCurrent();return}i.code==="KeyP"&&this.game?.active&&!this.game.resultShown&&(this.game.paused?this.game.resume():this.game.pause())}}),(window.matchMedia("(pointer: coarse)").matches||window.innerWidth<=760)&&this.mobileControls.classList.add("visible");const t=window.matchMedia("(pointer: coarse)"),e=()=>this.mobileControls.classList.toggle("visible",t.matches||window.innerWidth<=760);t.addEventListener?.("change",e),window.addEventListener("resize",e)}handleGameAction(t){if(this.audio?.click?.(),!!this.game)switch(t){case"pause":this.game.pause();break;case"resume":this.game.resume();break;case"restart":this.game.restart();break;case"switch-monster":this.game.switchPlayer(),this.closeOverlays();break;case"spectate":this.game.setSpectate(!this.game.spectate),this.closeOverlays();break;case"menu":this.onQuit?.();break;case"rematch":this.game.restart();break;case"toggle-ai":this.game.setAI(!this.game.monsters.some(e=>e.ai&&e!==this.game.player));break;case"reset-world":this.game.resetWorld();break;case"toggle-sandbox":this.sandboxPanel.classList.toggle("hidden");break}}doLaunch(){const t=this.launchConfig();this.onLaunch?.(t)}openOverlay(t){this.overlay.classList.remove("hidden"),this.root.querySelectorAll(".modal").forEach(i=>i.classList.add("hidden"));const e=this.root.querySelector(`#${t}-modal`);e&&e.classList.remove("hidden"),this.returnToPause=!!this.game?.paused&&t!=="pause"&&t!=="result"}closeCurrent(){if([...this.root.querySelectorAll(".modal")].find(i=>!i.classList.contains("hidden"))?.id==="settings-modal"&&this.returnToPause&&this.game?.paused){this.openOverlay("pause");return}this.closeOverlays()}closeOverlays(){this.overlay.classList.add("hidden"),this.root.querySelectorAll(".modal").forEach(t=>t.classList.add("hidden")),this.returnToPause=!1}openPause(){this.openOverlay("pause")}hideMenu(){this.menu.classList.add("hidden"),this.root.classList.add("in-game"),this.root.classList.remove("in-menu"),this.closeOverlays()}showMenu(){this.menu.classList.remove("hidden"),this.hud.classList.add("hidden"),this.sandboxPanel.classList.add("hidden"),this.root.classList.remove("in-game"),this.root.classList.add("in-menu"),this.closeOverlays()}showHUD(t){if(this.hud.classList.remove("hidden"),this.sandboxPanel.classList.toggle("hidden",t?.mode!=="sandbox"),t){const e=t.player;e&&(this.playerName.textContent=e.name.toUpperCase(),this.playerTeam.textContent=po[e.team]||"ALPHA",this.specialName.textContent=e.def.special.name.toUpperCase(),this.abilitySpecial.textContent=e.def.special.name.toUpperCase()),this.hudMode.textContent=t.mode==="battle"?"QUICK BATTLE":t.mode==="sandbox"?"TITAN SANDBOX":"FREE ROAM"}this.applyHudVisibility()}hideHUD(){this.hud.classList.add("hidden"),this.sandboxPanel.classList.add("hidden")}updateHUD(t,e){const i=t.player;if(!i)return;const s=er(i.hp/i.maxHp,0,1),a=er(i.stamina/i.maxStamina,0,1);this.playerHp.style.transform=`scaleX(${s})`,this.playerStamina.style.transform=`scaleX(${a})`,this.playerHpLabel.textContent=`${Math.max(0,Math.ceil(i.hp))} / ${i.maxHp}`,this.playerCard.classList.toggle("low",s<.3),this.playerCard.classList.toggle("dead",i.dead);let r="READY";i.dead?r="DOWN":i.state.ragdoll?r="KNOCKED DOWN":i.state.grabbed?r="GRABBED":i.state.burn>0?r="BURNING":i.state.freeze>0?r="FROZEN":i.state.shock>0?r="CORRODING":i.state.block?r="GUARDING":i.state.attack?r=i.state.attack.kind.toUpperCase():i.state.speed>1&&(r=i.state.running?"CHARGING":"MOVING"),this.playerStatus.textContent=r;const o=i.cooldowns.special,l=Math.max(.001,i.def.special.cooldown);this.specialCooldown.style.transform=`scaleX(${er(1-o/l,0,1)})`,this.specialCooldown.parentElement.classList.toggle("ready",o<=0),this.hudObjective.textContent=t.objective||"",this.hudSub.textContent=t.subObjective||"";const c=Math.max(0,t.time-t.stats.startTime),h=Math.floor(c/60),d=Math.floor(c%60),u=`${String(h).padStart(2,"0")}:${String(d).padStart(2,"0")}`;this.lastHud.clock!==u&&(this.hudClock.textContent=u,this.lastHud.clock=u);const f=(t.environment?.weather||"clear").toUpperCase();this.lastHud.weather!==f&&(this.hudWeather.textContent=f,this.lastHud.weather=f);const g=Wv(t.environment?.hour??19);this.lastHud.time!==g&&(this.hudTime.textContent=g,this.lastHud.time=g),this.minimapTimer-=e,this.minimapTimer<=0&&(this.minimapTimer=.12,this.drawMinimap(t))}drawMinimap(t){const e=this.minimapCtx;if(!e)return;const i=this.minimap.width,a=i/(440*2),r=i/2,o=i/2;e.clearRect(0,0,i,i),e.fillStyle="rgba(5,9,13,0.78)",e.fillRect(0,0,i,i),e.strokeStyle="rgba(120,170,190,0.16)",e.lineWidth=1;for(let c=1;c<4;c++)e.beginPath(),e.moveTo(i/4*c,0),e.lineTo(i/4*c,i),e.moveTo(0,i/4*c),e.lineTo(i,i/4*c),e.stroke();e.fillStyle="rgba(90,105,112,0.55)";for(const c of t.city.buildings){if(c.destroyed)continue;const h=r+c.x*a,d=o+c.z*a;e.fillRect(h-c.width*a*.5,d-c.depth*a*.5,Math.max(1,c.width*a),Math.max(1,c.depth*a))}for(const c of t.monsters){if(c.dead)continue;const h=r+c.root.position.x*a,d=o+c.root.position.z*a,u=c===t.player;e.beginPath(),e.arc(h,d,u?4.2:3,0,Math.PI*2),e.fillStyle=u?"#f4dfa2":c.team===0?"#4fc3ff":"#ff4d5e",e.fill(),u&&(e.strokeStyle="rgba(244,223,162,0.55)",e.lineWidth=2,e.beginPath(),e.arc(h,d,8+Math.sin(t.time*4)*2,0,Math.PI*2),e.stroke())}e.strokeStyle="rgba(215,180,106,0.7)",e.lineWidth=1.5,e.strokeRect(.5,.5,i-1,i-1);const l=t.monsters.filter(c=>!c.dead).length;this.minimapCount.textContent=`${l} TITAN${l===1?"":"S"}`,this.minimapMap&&t.city?.map&&(this.minimapMap.textContent=t.city.map.short)}toast(t,e="info"){if(!t)return;const i=document.createElement("div");for(i.className=`toast ${e}`,i.innerHTML=`<span class="toast-mark"></span><b>${t}</b>`,this.toasts.appendChild(i);this.toasts.children.length>4;)this.toasts.firstElementChild.remove();requestAnimationFrame(()=>i.classList.add("show")),setTimeout(()=>{i.classList.remove("show"),setTimeout(()=>i.remove(),320)},e==="kill"?3200:2400)}flashAction(t){this.root.querySelectorAll(`[data-action="${t}"]`).forEach(i=>{i.classList.remove("flash"),i.offsetWidth,i.classList.add("flash"),setTimeout(()=>i.classList.remove("flash"),260)})}onAction(t){this.flashAction(t)}onMonsterSpawn(){this.game&&this.refreshSandbox(this.game)}onDamage(t,e,i){t?.isPlayer&&(this.damageFlash.classList.remove("active","blocked"),this.damageFlash.offsetWidth,this.damageFlash.classList.add("active"),i&&this.damageFlash.classList.add("blocked"),clearTimeout(this.timers.damage),this.timers.damage=setTimeout(()=>this.damageFlash.classList.remove("active","blocked"),180))}setSpecialName(t){this.specialName.textContent=t.toUpperCase()}cinematic(t,e=1){this.cinematicBars.classList.add("active"),clearTimeout(this.timers.cinematic),this.timers.cinematic=setTimeout(()=>this.cinematicBars.classList.remove("active"),1e3*e),this.game?.cameraRig?.cinematicPush?.(t,e)}showVersus(t,e){if(!t)return;const i=e?.[0];this.versusPlayer.innerHTML=`<div class="vs-glyph" style="color:${En(t.def.colors.glow)}">${Tn(t.def.family)}</div><span>${po[t.team]||"ALPHA"}</span><b>${t.name.toUpperCase()}</b><em>${t.def.era} // ${t.def.family.toUpperCase()}</em>`,this.versusEnemy.innerHTML=i?`<div class="vs-glyph" style="color:${En(i.def.colors.glow)}">${Tn(i.def.family)}</div><span>${po[i.team]||"OMEGA"}</span><b>${i.name.toUpperCase()}</b><em>${i.def.era} // ${i.def.family.toUpperCase()}</em>`:'<div class="vs-glyph">?</div><span>OMEGA</span><b>UNKNOWN</b><em>SIGNAL LOST</em>',this.versus.classList.remove("hidden"),clearTimeout(this.timers.versus),this.timers.versus=setTimeout(()=>this.hideVersus(),3e3)}hideVersus(){this.versus.classList.add("hidden")}showTitle(t){t&&(this.titleSplash.textContent=t,this.titleSplash.classList.remove("hidden"),this.titleSplash.classList.remove("show"),this.titleSplash.offsetWidth,this.titleSplash.classList.add("show"),clearTimeout(this.timers.title),this.timers.title=setTimeout(()=>{this.titleSplash.classList.remove("show"),setTimeout(()=>this.titleSplash.classList.add("hidden"),500)},2600))}showResult(t,e){this.resultKicker.textContent=t?"VICTORY":"DEFEAT",this.resultKicker.classList.toggle("lose",!t),this.resultTitle.textContent=t?"THE KING STANDS":"THE CITY FALLS";const i=[["TIME",`${e.time}s`],["DAMAGE",e.damage],["KILLS",e.kills],["DESTROYED",e.destroyed]];this.resultStats.innerHTML=i.map(([s,a])=>`<div><span>${s}</span><b>${a}</b></div>`).join(""),this.openOverlay("result")}setWeatherLabel(t){this.hudWeather.textContent=(t||"clear").toUpperCase()}setTimeLabel(t){this.hudTime.textContent=(t||"sunset").toUpperCase()}refreshSandbox(t){if(!t)return;const e=t.monsters.filter(i=>!i.dead).length;this.sandboxCount&&(this.sandboxCount.textContent=`${e} ACTIVE`)}applySettingsView(){this.root&&(this.root.querySelectorAll("[data-quality]").forEach(t=>t.classList.toggle("active",t.dataset.quality===this.settings.get("quality"))),this.root.querySelectorAll("[data-setting]").forEach(t=>{const e=t.dataset.setting;if(e==="resolution"){const i=Math.round((this.settings.get("resolution")||1)*100);t.value=i;const s=this.root.querySelector("#resolution-out");s&&(s.textContent=`${i}%`);return}t.type==="checkbox"?t.checked=!!this.settings.get(e):t.value=String(this.settings.get(e))}),this.applyHudVisibility())}applyHudVisibility(){this.root.classList.toggle("hud-off",!this.settings.get("hud"))}ready(){this._ready||(this._ready=!0,this.loading.classList.add("done"),setTimeout(()=>this.loading.classList.add("gone"),900))}fatal(t){const e=this.root.querySelector("#fatal-modal"),i=this.root.querySelector("#fatal-message");i&&(i.textContent=t),e&&(this.overlay.classList.remove("hidden"),this.root.querySelectorAll(".modal").forEach(s=>s.classList.add("hidden")),e.classList.remove("hidden"))}}const qv=document.getElementById("game"),vi=new Px,Zn=new Lx(vi),Si=new Rx({canvas:qv,antialias:vi.get("quality")!=="low",powerPreference:"high-performance",stencil:!1});Si.outputColorSpace=Ce;Si.toneMapping=pl;Si.toneMappingExposure=1;Si.shadowMap.enabled=vi.get("shadows");Si.shadowMap.type=Vs;Si.setPixelRatio(vi.pixelRatio);Si.setSize(window.innerWidth,window.innerHeight,!1);const Di=new Xv({settings:vi,audio:Zn});let ei,kl=!0,dl=0;function Fl(){const n=Ai.map(a=>a.id),t=["godzilla2019","godzilla2021","godzillaEvolved","godzillaInHell","godzillaMinusZero","kong2021","ghidorah","mechagodzilla"],e=t[Math.floor(Math.random()*t.length)];let i=n[Math.floor(Math.random()*n.length)];for(;i===e;)i=n[Math.floor(Math.random()*n.length)];const s=Math.random()>.5?"storm":"rain";kl=!0,dl=0,ei.start({mode:"battle",playerId:e,enemies:[i],allies:[],weather:s,time:"sunset",intro:!1,spectate:!0,title:""}),ei.paused=!1,Di.showMenu()}ei=new Vv({renderer:Si,settings:vi,audio:Zn,ui:Di,onExit:()=>{Fl()}});Di.setGame(ei);window.__game=ei;window.__settings=vi;Di.onLaunch=n=>{Zn.unlock(),Zn.confirm(),kl=!1,ei.start(n),Di.hideMenu()};Di.onQuit=()=>{ei.exitToMenu()};function Yv(n){Si.setPixelRatio(vi.pixelRatio),Si.setSize(window.innerWidth,window.innerHeight,!1),Si.shadowMap.enabled=vi.get("shadows"),ei.environment.setShadows(vi.get("shadows")),ei.effects.setQuality(),Zn.setSound(vi.get("sound")),Zn.setMusic(vi.get("music")),n==="hud"&&Di.applyHudVisibility(),n==="quality"&&Di.applySettingsView(),n==="disableControl"&&ei.setSpectate(vi.get("disableControl"))}Di.onSettingsChange=n=>Yv(n);window.addEventListener("resize",()=>{const n=window.innerWidth,t=window.innerHeight;Si.setPixelRatio(vi.pixelRatio),Si.setSize(n,t,!1),ei.camera.aspect=n/t,ei.camera.updateProjectionMatrix()});function Ed(){Zn.unlock()}window.addEventListener("pointerdown",Ed,{once:!0});window.addEventListener("keydown",Ed,{once:!0});window.addEventListener("error",n=>{console.error(n.error||n.message),Di.toast("RUNTIME WARNING // SEE CONSOLE","warn")});window.addEventListener("unhandledrejection",n=>{console.error(n.reason),Di.toast("RUNTIME WARNING // SEE CONSOLE","warn")});Fl();Di.ready();let ul=performance.now(),qa=0,Mh=!0;function Td(n){requestAnimationFrame(Td);const t=Math.min(.1,(n-ul)/1e3);ul=n;const e=Number(vi.get("fpsLimit"))||0;if(e>0){if(qa+=t,qa<1/e)return;const i=Math.min(qa,.05);qa=0,yh(i)}else yh(Math.min(t,.05));Mh&&(Mh=!1,Di.ready(),document.body.classList.add("booted"))}function yh(n){kl&&ei.active&&(dl+=n,(!ei.monsters.some(e=>!e.dead)||dl>75)&&Fl()),ei.update(n),Si.render(ei.scene,ei.camera)}document.addEventListener("visibilitychange",()=>{ul=performance.now()});requestAnimationFrame(Td);
