import{a as or,b as va,c as un,d as P,e as ms,f as ou,h as ec,l as Ci,m as lr,p as lu,r as cu}from"./chunk-7URTDOJU.js";var Ku=0,Gc=1,Ju=2;var as=1,$u=2,qs=3,Jn=0,$t=1,Qt=2,Si=0,Ys=1,Gi=2,Vc=3,Wc=4,Fo=5;var os=100,Qu=101,ju=102,ef=103,tf=104,nf=200,Oo=201,sf=202,rf=203,Xc=204,Hr=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,io=0,so=1,ro=2,Is=3,ao=4,oo=5,lo=6,co=7,Bo=0,mf=1,gf=2,li=0,Gr=1,Vr=2,Wr=3,ls=4,Xr=5,qr=6,Yr=7,Rc="attached",xf="detached",qc=300,wi=301,Vi=302,Zr=303,Kr=304,Ls=1e3,ni=1001,ho=1002,St=1003,ko=1004;var Yc=1005;var Kt=1006,_f=1007;var Ti=1008;var mn=1009,Zc=1010,Kc=1011,Zs=1012,zo=1013,$n=1014,gn=1015,Bt=1016,Ho=1017,Go=1018,cs=1020,Jc=35902,$c=35899,Qc=1021,jc=1022,xn=1023,si=1026,ci=1027,Vo=1028,Wo=1029,Wi=1030,Xo=1031;var qo=1033,Jr=33776,$r=33777,Qr=33778,jr=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,$o=36196,Qo=37492,jo=37496,el=37488,tl=37489,ea=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,vl=36495,bl=36283,yl=36284,ta=36285,Ml=36286;var _r=2300,uo=2301,eo=2302,Cc=2303,Pc=2400,Ic=2401,Lc=2402;var vf=3200;var Sl=0,bf=1,Ei="",fn="srgb",vr="srgb-linear",br="linear",st="srgb";var to=7680;var yf=519,Mf=512,Sf=513,wf=514,eh=515,Tf=516,Ef=517,th=518,nh=519,Af=35044;var ih="300 es",Ln=2e3,Ds=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=yr("canvas");return i.style.display="block",i}var hu={},Ns=null;function sh(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function Cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Cf(i);let e="THREE."+i.shift();if(Ns)Ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=Cf(i);let e="THREE."+i.shift();if(Ns)Ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in hu||(hu[e]=!0,De(...i))}function Pf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var If={[io]:io,[ro]:lo,[ao]:ao,[Is]:oo,[so]:so,[lo]:ro,[co]:co,[oo]:Is},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,fo=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function tc(i,e,t){return(1-t)*i+t*e}function wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var hh=class hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var Ee=hh,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-o*d,e[t+2]=l*p+h*d+o*u-c*f,e[t+3]=h*p-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var U=uh,nc=new U,uu=new an,fh=class fh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],w=s[4],y=s[7],b=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+c*b,r[3]=a*m+o*w+c*M,r[6]=a*g+o*y+c*v,r[1]=l*x+h*_+f*b,r[4]=l*m+h*w+f*M,r[7]=l*g+h*y+f*v,r[2]=u*x+d*_+p*b,r[5]=u*m+d*w+p*M,r[8]=u*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var Ge=fh,ic=new Ge,fu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:st,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var Qe=qd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=yr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Zd=0,rc=new U,dn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=Kt,a=Ti,o=xn,c=mn,l=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ks(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=qc;dn.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,b=(g+1)/2,M=(h+u)/4,v=(f+x)/4,S=(p+m)/4;return w>y&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=v/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var je=dh,mo=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ts=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uo=class Uo{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Jd)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),ba.crossVectors(Mn,Pi),s[0]=Pi.x,s[4]=ba.x,s[8]=Mn.x,s[1]=Pi.y,s[5]=ba.y,s[9]=Mn.y,s[2]=Pi.z,s[6]=ba.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],w=n[7],y=n[11],b=n[15],M=s[0],v=s[4],S=s[8],R=s[12],A=s[1],D=s[5],O=s[9],L=s[13],B=s[2],H=s[6],q=s[10],V=s[14],$=s[3],X=s[7],j=s[11],se=s[15];return r[0]=a*M+o*A+c*B+l*$,r[4]=a*v+o*D+c*H+l*X,r[8]=a*S+o*O+c*q+l*j,r[12]=a*R+o*L+c*V+l*se,r[1]=h*M+f*A+u*B+d*$,r[5]=h*v+f*D+u*H+d*X,r[9]=h*S+f*O+u*q+d*j,r[13]=h*R+f*L+u*V+d*se,r[2]=p*M+x*A+m*B+g*$,r[6]=p*v+x*D+m*H+g*X,r[10]=p*S+x*O+m*q+g*j,r[14]=p*R+x*L+m*V+g*se,r[3]=_*M+w*A+y*B+b*$,r[7]=_*v+w*D+y*H+b*X,r[11]=_*S+w*O+y*q+b*j,r[15]=_*R+w*L+y*V+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=c*d-l*u,w=o*d-l*f,y=o*u-c*f,b=a*d-l*h,M=a*u-c*h,v=a*f-o*h;return t*(x*_-m*w+g*y)-n*(p*_-m*b+g*M)+s*(p*w-x*b+g*v)-r*(p*y-x*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*o-n*a,w=t*c-s*a,y=t*l-r*a,b=n*c-s*o,M=n*l-r*o,v=s*l-r*c,S=h*x-f*p,R=h*m-u*p,A=h*g-d*p,D=f*m-u*x,O=f*g-d*x,L=u*g-d*m,B=_*L-w*O+y*D+b*A-M*R+v*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(o*L-c*O+l*D)*H,e[1]=(s*O-n*L-r*D)*H,e[2]=(x*v-m*M+g*b)*H,e[3]=(u*M-f*v-d*b)*H,e[4]=(c*A-a*L-l*R)*H,e[5]=(t*L-s*A+r*R)*H,e[6]=(m*y-p*v-g*w)*H,e[7]=(h*v-u*y+d*w)*H,e[8]=(a*O-o*A+l*S)*H,e[9]=(n*A-t*O-r*S)*H,e[10]=(p*M-x*y+g*_)*H,e[11]=(f*y-h*M-d*_)*H,e[12]=(o*R-a*D-c*S)*H,e[13]=(t*D-n*R+s*S)*H,e[14]=(x*w-p*b-m*_)*H,e[15]=(h*b-f*w+u*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,_=c*l,w=c*h,y=c*f,b=n.x,M=n.y,v=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+y)*b,s[2]=(p-w)*b,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+w)*v,s[9]=(m-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let l=1/a,h=1/o,f=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ds)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Ln)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ds)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Uo.prototype.isMatrix4=!0;var He=Uo,xs=new U,Wn=new He,Kd=new U(0,0,0),Jd=new U(1,1,1),Pi=new U,ba=new U,Mn=new U,pu=new He,mu=new an,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,gu=new U,_s=new an,pi=new He,ya=new U,cr=new U,Qd=new U,jd=new an,xu=new U(1,0,0),_u=new U(0,1,0),vu=new U(0,0,1),bu={type:"added"},ep={type:"removed"},vs={type:"childadded",child:null},ac={type:"childremoved",child:null},oc=!0,lc=!0,Jt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new pn,n=new an,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Ge}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(cr,ya,this.up):pi.lookAt(ya,cr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(pi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),vs.child=e,this.dispatchEvent(vs),vs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=e}};Jt.DEFAULT_UP=new U(0,1,0);var wn=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Vd(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cc(a,r,e+1/3),this.g=cc(a,r,e),this.b=cc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Qe.workingToColorSpace(sn.copy(this),e),Math.round(nt(sn.r*255,0,255))*65536+Math.round(nt(sn.g*255,0,255))*256+Math.round(nt(sn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=fn){Qe.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Ji),Xn.s===0&&(Xn.h=Ji.h),Ji.s===0&&(Ji.h=Xn.h);let n=tc(Xn.h,Ji.h,t),s=tc(Xn.s,Ji.s,t),r=tc(Xn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ae;Ae.NAMES=Lf;var Sr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new U,mi=new U,hc=new U,gi=new U,bs=new U,ys=new U,yu=new U,uc=new U,fc=new U,dc=new U,pc=new je,mc=new je,gc=new je,Os=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),mi.subVectors(n,t),hc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(mi),c=qn.dot(hc),l=mi.dot(mi),h=mi.dot(hc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),mi.subVectors(e,t),qn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),ys.subVectors(r,n),uc.subVectors(e,n);let c=bs.dot(uc),l=ys.dot(uc);if(c<=0&&l<=0)return t.copy(n);fc.subVectors(e,s);let h=bs.dot(fc),f=ys.dot(fc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(bs,a);dc.subVectors(e,r);let d=bs.dot(dc),p=ys.dot(dc);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(ys,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return yu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(yu,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(bs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hr),Sa.subVectors(this.max,hr),Ms.subVectors(e.a,hr),Ss.subVectors(e.b,hr),ws.subVectors(e.c,hr),!xc(np,Ms,Ss,ws,Sa)))return!1;Ii.subVectors(Ss,Ms),Li.subVectors(ws,Ss),$i.subVectors(Ms,ws);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-$i.z,$i.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,$i.z,0,-$i.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-$i.y,$i.x,0];return xc(t,Ms,Ss,ws,Sa)?(wa.crossVectors(Ii,Li),t=[wa.x,wa.y,wa.z],xc(t,Ms,Ss,ws,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,Ma=new Kn,Ms=new U,Ss=new U,ws=new U,Ii=new U,Li=new U,$i=new U,hr=new U,Sa=new U,wa=new U,Qi=new U,np=[1,0,0,0,1,0,0,0,1];function xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Pt=new U,Ta=new Ee,ip=0,Vt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xd(e,this.array)}};var wr=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sp=new Kn,ur=new U,_c=new U,Dn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(_c)),this.expandByPoint(ur.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rp=0,In=new He,vc=new Jt,Ts=new U,Sn=new Kn,fr=new Kn,ei=new U,Ea=new U,Aa=new U,_t=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Tr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,Sn.min),Aa.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ea.addVectors(Sn.min,fr.min),Aa.addVectors(Sn.max,fr.max),Sn.expandByPoint(Ea),Sn.expandByPoint(Aa)):(Sn.expandByPoint(fr.min),Sn.expandByPoint(fr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ei.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),ei.add(Ts)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,c[R]=new U;let h=new U,f=new U,u=new U,d=new Ee,p=new Ee,x=new Ee,m=new U,g=new U;function _(R,A,D){l[R]=l[A]=l[D]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),o[R].add(m),o[A].add(m),o[D].add(m),c[R].add(g),c[A].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,A=w.length;R<A;++R){let D=w[R],O=D.start,L=D.count;for(let B=O,H=Math.min(e.count,O+L);B<H;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new U,b=new U,M=new U,v=new U;function S(R){M.fromBufferAttribute(s,R),v.copy(M);let A=o[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),b.crossVectors(v,A);let O=b.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,A=n.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,f=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Vt(u,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bc=new U,ap=new U,op=new Ge,Zn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||op.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Ys,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=Hr,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _i=new U,yc=new U,Ra=new U,Ca=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),c=-Ca.dot(Ra),l=Ca.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(Ra,u),d}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,y=Math.abs(c),b=Math.abs(l),M=Math.abs(h),v,S,R,A,D,O,L,B,H,q,V,$;if(y>=b&&y>=M?(R=c,O=f,H=p,$=g,c>=0?(v=l,S=h,A=u,D=d,L=x,B=m,q=_,V=w):(v=h,S=l,A=d,D=u,L=m,B=x,q=w,V=_)):b>=M?(R=l,O=u,H=x,$=_,l>=0?(v=h,S=c,A=d,D=f,L=m,B=p,q=w,V=g):(v=c,S=h,A=f,D=d,L=p,B=m,q=g,V=w)):(R=h,O=d,H=m,$=w,h>=0?(v=c,S=l,A=f,D=u,L=p,B=x,q=g,V=_):(v=l,S=c,A=u,D=f,L=x,B=p,q=_,V=g)),R===0)return null;let X=v/R,j=S/R,se=1/R,xe=A-X*O,ze=D-j*O,K=L-X*H,ue=B-j*H,ye=q-X*$,Ce=V-j*$,de=ye*ue-Ce*K,Xe=xe*Ce-ze*ye,Rt=K*ze-ue*xe;if(s){if(de<0||Xe<0||Rt<0)return null}else if((de<0||Xe<0||Rt<0)&&(de>0||Xe>0||Rt>0))return null;let Ue=de+Xe+Rt;if(Ue===0)return null;let lt=se*(de*O+Xe*H+Rt*$);return(Ue>0?lt<0:lt>0)?null:this.at(lt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mu=new He,ji=new ns,Pa=new Dn,Su=new U,Ia=new U,La=new U,Da=new U,wu=new U,Tu=new U,Eu=new U,Na=new Ee,Ua=new Ee,Fa=new Ee,Mc=new je,Oa=new je,Au=new U,Ba=new U,ht=class extends Jt{constructor(e=new _t,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Oa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Mc.fromBufferAttribute(a[l],t),o?Oa.addScaledVector(Mc,f):Oa.addScaledVector(Mc.sub(n),f))}n.add(Oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Pa.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Pa,Su)===null||ji.origin.distanceToSquared(Su)>(e.far-e.near)**2))&&(Mu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=w;y<b;y+=3){let M=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=ka(this,g,e,n,l,h,f,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=ka(this,a,e,n,l,h,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=w;y<b;y+=3){let M=y,v=y+1,S=y+2;s=ka(this,g,e,n,l,h,f,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,w=m+1,y=m+2;s=ka(this,a,e,n,l,h,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cp(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Jn,o),c===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ba);return l<t.near||l>t.far?null:{distance:l,point:Ba.clone(),object:i}}function ka(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ia),i.getVertexAttribute("position",c,La),i.getVertexAttribute("position",l,Da);let h=cp(i,e,t,n,Ia,La,Da,Au);if(h){let f=new U;Os.getBarycoord(Au,Ia,La,Da,f),s&&(i.getVertexAttribute("uv",o,Na),i.getVertexAttribute("uv",c,Ua),i.getVertexAttribute("uv",l,Fa),h.uv=new Ee().addScaledVector(Na,f.x).addScaledVector(Ua,f.y).addScaledVector(Fa,f.z)),r&&(i.getVertexAttribute("uv1",o,Na),i.getVertexAttribute("uv1",c,Ua),i.getVertexAttribute("uv1",l,Fa),h.uv1=new Ee().addScaledVector(Na,f.x).addScaledVector(Ua,f.y).addScaledVector(Fa,f.z)),a&&(i.getVertexAttribute("normal",o,wu),i.getVertexAttribute("normal",c,Tu),i.getVertexAttribute("normal",l,Eu),h.normal=new U().addScaledVector(wu,f.x).addScaledVector(Tu,f.y).addScaledVector(Eu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};Os.getNormal(Ia,La,Da,u.normal),h.face=u,h.barycoord=f}return h}var dr=new je,Ru=new je,Cu=new je,Pu=new je,pr=new je,za=new U,Sc=new Dn,Iu=new He,wc=new ns,Er=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(s),e.ray.intersectsSphere(Sc)!==!1&&(Iu.copy(s).invert(),wc.copy(e.ray).applyMatrix4(Iu),!(this.boundingBox!==null&&wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(pr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pr),n.x=pr.x,n.y=pr.y,n.z=pr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ru.fromBufferAttribute(s.attributes.skinIndex,e),Cu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(dr.copy(t),t.set(0,0,0,0)):(dr.set(t.x,t.y,t.z,1),t.set(0,0,0)),dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cu.getComponent(r);if(a!==0){let o=Ru.getComponent(r);Pu.copy(dr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Pu,a)}}return t.isVector4&&(t.w=dr.w),t.applyMatrix4(this.bindMatrixInverse)}},Bs=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends dn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=St,h=St,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lu=new He,hp=new He,Ar=class i{constructor(e=[],t=[]){this.uuid=Ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:hp;Lu.multiplyMatrices(o,t[r]),Lu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ks(t,e,e,xn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new Bs),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ui=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new He,Du=new He,Ha=[],Nu=new Kn,up=new He,mr=new ht,gr=new Dn,Fi=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Nu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),gr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Du.multiplyMatrices(n,Es),mr.matrixWorld=Du,mr.raycast(e,Ha);for(let a=0,o=Ha.length;a<o;a++){let c=Ha[a];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Vo,gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new Dn,fp=new Ee(.5,.5),Ga=new U,Oi=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],w=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-a,d-h,g-p,b-_).normalize(),s[1].setComponents(l+a,d+h,g+p,b+_).normalize(),s[2].setComponents(l+o,d+f,g+x,b+w).normalize(),s[3].setComponents(l-o,d-f,g-x,b-w).normalize(),n)s[4].setComponents(c,u,m,y).normalize(),s[5].setComponents(l-c,d-u,g-m,b-y).normalize();else if(s[4].setComponents(l-c,d-u,g-m,b-y).normalize(),t===Ln)s[5].setComponents(l+c,d+u,g+m,b+y).normalize();else if(t===Ds)s[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=fp.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new He,xo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _o=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vo=new U,bo=new U,Fu=new He,xr=new ns,Va=new Dn,Tc=new U,Ou=new U,yo=class extends Jt{constructor(e=new _t,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vo.fromBufferAttribute(t,s-1),bo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vo.distanceTo(bo);e.setAttribute("lineDistance",new We(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Fu.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Fu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=h.getX(x),_=h.getX(x+1),w=Wa(this,e,xr,c,g,_,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Wa(this,e,xr,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Wa(this,e,xr,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Wa(this,e,xr,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),bo.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,bo,Tc,Ou)>n)return;Tc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tc);if(!(l<e.near||l>e.far))return{distance:l,point:Ou.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bu=new U,ku=new U,Dc=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bu.fromBufferAttribute(t,s),ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bu.distanceTo(ku);e.setAttribute("lineDistance",new We(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new He,Nc=new ns,Xa=new Dn,qa=new U,Rr=class extends Jt{constructor(e=new _t,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;zu.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(zu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=l.getX(p);qa.fromBufferAttribute(f,m),Hu(qa,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)qa.fromBufferAttribute(f,p),Hu(qa,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(i,e,t,n,s,r,a){let o=Nc.distanceSqToPoint(i);if(o<t){let c=new U;Nc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends dn{constructor(e=[],t=wi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uc=class extends dn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends dn{constructor(e,t,n=$n,s,r,a,o=St,c=St,l,h=si,f=1){if(h!==si&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends bi{constructor(e,t=$n,n=wi,s,r,a=St,o=St,c,l=si){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function p(x,m,g,_,w,y,b,M,v,S,R){let A=y/v,D=b/S,O=y/2,L=b/2,B=M/2,H=v+1,q=S+1,V=0,$=0,X=new U;for(let j=0;j<q;j++){let se=j*D-L;for(let xe=0;xe<H;xe++){let ze=xe*A-O;X[x]=ze*_,X[m]=se*w,X[g]=B,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),f.push(xe/v),f.push(1-j/S),V+=1}}for(let j=0;j<S;j++)for(let se=0;se<v;se++){let xe=u+se+H*j,ze=u+se+H*(j+1),K=u+(se+1)+H*(j+1),ue=u+(se+1)+H*j;c.push(xe,ze,ue),c.push(ze,K,ue),$+=6}o.addGroup(d,$,R),d+=$,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hs=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(d,2));function _(){let y=new U,b=new U,M=0,v=(t-e)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,D=A*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,B=L*c+o,H=Math.sin(B),q=Math.cos(B);b.x=D*H,b.y=-A*n+m,b.z=D*q,f.push(b.x,b.y,b.z),y.set(H,v,q).normalize(),u.push(y.x,y.y,y.z),d.push(L,1-A),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],D=x[R+1][S],O=x[R+1][S+1],L=x[R][S+1];(e>0||R!==0)&&(h.push(A,D,L),M+=3),(t>0||R!==r-1)&&(h.push(D,O,L),M+=3)}l.addGroup(g,M,0),g+=M}function w(y){let b=p,M=new Ee,v=new U,S=0,R=y===!0?e:t,A=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let B=O/s*c+o,H=Math.cos(B),q=Math.sin(B);v.x=R*q,v.y=m*A,v.z=R*H,f.push(v.x,v.y,v.z),u.push(0,A,0),M.x=H*.5+.5,M.y=q*.5*A+.5,d.push(M.x,M.y),p++}for(let O=0;O<s;O++){let L=b+O,B=D+O;y===!0?h.push(B,B+1,L):h.push(B+1,B,L),S+=3}l.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new U,y=new U,b=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],w),d(t[M+1],y),d(t[M+2],b),c(w,y,b,_)}function c(_,w,y,b){let M=b+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let R=_.clone().lerp(y,S/M),A=w.clone().lerp(y,S/M),D=M-S;for(let O=0;O<=D;O++)O===0&&S===M?v[S][O]=R:v[S][O]=R.clone().lerp(A,O/D)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(u(v[S][A+1]),u(v[S+1][A]),u(v[S][A])):(u(v[S][A+1]),u(v[S+1][A+1]),u(v[S+1][A]))}}function l(_){let w=new U;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let _=new U;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;a.push(y,1-b)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let w=a[_+0],y=a[_+2],b=a[_+4],M=Math.max(w,y,b),v=Math.min(w,y,b);M>.9&&v<.1&&(w<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){let _=new U,w=new U,y=new U,b=new U,M=new Ee,v=new Ee,S=new Ee;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),b.copy(_).add(w).add(y).divideScalar(3);let D=m(b);x(M,A+0,_,D),x(v,A+2,w,D),x(S,A+4,y,D)}}function x(_,w,y,b){b<0&&_.x===1&&(a[w]=_.x-1),y.x===0&&y.z===0&&(a[w]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ya=new U,Za=new U,Ec=new U,Ka=new Os,Fc=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(no*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:m,c:g}=Ka;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Ka.getNormal(Ec),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let w=(_+1)%3,y=f[_],b=f[w],M=Ka[h[_]],v=Ka[h[w]],S=`${y}_${b}`,R=`${b}_${y}`,A=u.get(R);A?(Ec.dot(A.normal)<=r&&(d.push(M.x,M.y,M.z),d.push(v.x,v.y,v.z)),u.set(R,null)):u.has(S)||u.set(S,{index0:l[_],index1:l[w],normal:Ec.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Ya.fromBufferAttribute(o,x),Za.fromBufferAttribute(o,m),d.push(Ya.x,Ya.y,Ya.z),d.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new We(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var is=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bi=class i extends Lr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ss=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<l;w++){let y=w*f-r;p.push(y,-_,0),x.push(0,0,1),m.push(w/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let w=_+l*g,y=_+l*(g+1),b=_+1+l*(g+1),M=_+1+l*g;d.push(w,y,M),d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var oi=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new U,u=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],w=g/n,y=a+w*o,b=e*Math.cos(y),M=Math.sqrt(e*e-b*b),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let R=S/t,A=s+R*r;f.x=-M*Math.cos(A),f.y=b,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(R+v,1-w),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let w=h[g][_+1],y=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&d.push(w,y,M),(g!==n-1||c<Math.PI)&&d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dr=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new U,d=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,w,y)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gu(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ai={clone:hs,merge:on},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gs=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mi=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vs=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,o=2*t-n;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,c=2*n-t;break;case Lc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+_*a[l+b]+w*a[c+b]+y*a[f+b];return r}},To=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Eo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*u+p*2,_=f[g],w=f[g+1],y=e*u+p*2,b=h[y],M=h[y+1],v=xp(n,t,_,b,s);r[p]=Df(v,x,w,M,m)}return r}};function Df(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Df(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=gp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ja(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case Cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ja(this.settings)&&(Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ja(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Gd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=uo;var zi=class extends Tn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=_r;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Po=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},Nr=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=_r;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Lo,Do=class{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ur=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ac=new He,Xu=new U,qu=new U,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xu),qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new U,Qa=new an,ti=new U,Or=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Qa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($a,Qa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new U,Yu=new Ee,Zu=new Ee,rn=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Oc=class extends Fr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Bc=class extends Ws{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends Fr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var kr=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Cs=1,Xs=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new rn(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new rn(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new rn(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let c=new rn(Rs,Cs,e,t);c.layers=this.layers,this.add(c);let l=new rn(Rs,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},No=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_p.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _p(){this._document.hidden===!1&&this.reset()}var oh="\\[\\]\\.:\\/",vp=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",bp="[^"+oh.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Mp=/(WCOD+)?/.source.replace("WCOD",bp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Tp=new RegExp("^"+yp+Mp+Sp+wp+"$"),Ep=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],zc=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ep.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(t.objectIndex)||ja.includes(s)||ja.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=zc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var ph=class ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var Hc=ph;function ch(i,e,t,n){let s=Ap(n);switch(t){case Qc:return i*e;case Vo:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case Xo:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case qo:return i*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Jo:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Ko:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Qo:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case ea:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case _l:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ta:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ap(i){switch(i){case mn:case Zc:return{byteLength:1,components:1};case Zs:case Kc:case Bt:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case $n:case zo:case gn:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cp(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Pp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:kp,begin_vertex:zp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:Kp,color_pars_fragment:Jp,color_pars_vertex:$p,color_vertex:Qp,common:jp,defaultnormal_vertex:em,displacementmap_pars_vertex:tm,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:ym,envmap_vertex:um,fog_vertex:fm,fog_pars_vertex:dm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:vm,lights_pars_begin:bm,lights_toon_fragment:Mm,lights_toon_pars_fragment:Sm,lights_phong_fragment:wm,lights_phong_pars_fragment:Tm,lights_physical_fragment:Em,lights_physical_pars_fragment:Am,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,lightprobes_pars_fragment:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:km,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Vm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Zm,normal_pars_fragment:Km,normal_pars_vertex:Jm,normal_vertex:$m,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:b0,tonemapping_fragment:y0,tonemapping_pars_fragment:M0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:k0,equirect_frag:z0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:K0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:eg,meshtoon_vert:tg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},sa=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Si});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Kt),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new ht(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,e,t){return new sa(i,{minFilter:Ti,generateMipmaps:e,type:Bt,colorSpace:vr,depthBuffer:t})}function $s(i,e,t){return new mt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:$t,blending:Si,depthTest:!1,depthWrite:!1})}function Uf(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,Of=256,hg=512,xh=class{constructor(e){this._cubeMapGenerator=new Al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),cg),o=Math.min(2*a,Of),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rl(a,!1,!1),n.texture.minFilter=Kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ug());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wl(s),Of),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ug(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ge={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ui={basic:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([ge.points,ge.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([ge.common,ge.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([ge.sprite,ge.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:on([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:on([ge.lights,ge.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:on([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Tl={r:0,b:0,g:0},fg=new He,id=new Ge;id.set(-1,0,0,0,1,0,0,0,1);function dg(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function x(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=M.mapping;(v===wi||v===Vi||v===Zr||v===Kr)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=e.get(M)}return M}function m(b){let M=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let S=b.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new xh(i)),v.renderTarget=p.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(b){let M=!1,v=x(b);v===null?w(a,o):v&&v.isColor&&(w(v,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new ht(new zs(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:hs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(id),l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==st,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ht(new ss(2,2),new mt({name:"BackgroundMaterial",uniforms:hs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function w(b,M){b.getRGB(Tl,ah(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:g,addToRenderList:_,dispose:y}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,L,B,H){let q=!1,V=f(D,B,L,O);r!==V&&(r=V,l(r.object)),q=d(D,B,L,H),q&&p(D,B,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(D,O,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,L,B){let H=B.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let V=D.isInstancedMesh===!0?D.id:0,$=q[V];$===void 0&&($={},q[V]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let j=X[H];return j===void 0&&(j=u(c()),X[H]=j),j}function u(D){let O=[],L=[],B=[];for(let H=0;H<t;H++)O[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,O,L,B){let H=r.attributes,q=O.attributes,V=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let se=H[X],xe=q[X];if(xe===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor)),se===void 0||se.attribute!==xe||xe&&se.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function p(D,O,L,B){let H={},q=O.attributes,V=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let se=q[X];se===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let xe={};xe.attribute=se,se&&se.data&&(xe.data=se.data),H[X]=xe,V++}r.attributes=H,r.attributesNum=V,r.index=B}function x(){let D=r.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==D[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function w(D,O,L,B,H,q,V){V===!0?i.vertexAttribIPointer(D,O,L,H,q):i.vertexAttribPointer(D,O,L,B,H,q)}function y(D,O,L,B){x();let H=B.attributes,q=L.getAttributes(),V=O.defaultAttributeValues;for(let $ in q){let X=q[$];if(X.location>=0){let j=H[$];if(j===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let se=j.normalized,xe=j.itemSize,ze=e.get(j);if(ze===void 0)continue;let K=ze.buffer,ue=ze.type,ye=ze.bytesPerElement,Ce=ue===i.INT||ue===i.UNSIGNED_INT||j.gpuType===zo;if(j.isInterleavedBufferAttribute){let de=j.data,Xe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Rt=j.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue,de.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ue=0;Ue<X.locationSize;Ue++)w(X.location+Ue,xe/X.locationSize,ue,se,Xe*ye,(Rt+xe/X.locationSize*Ue)*ye,Ce)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)g(X.location+de,j.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<X.locationSize;de++)m(X.location+de);i.bindBuffer(i.ARRAY_BUFFER,K);for(let de=0;de<X.locationSize;de++)w(X.location+de,xe/X.locationSize,ue,se,xe*ye,xe/X.locationSize*de*ye,Ce)}}else if(V!==void 0){let se=V[$];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(X.location,se);break;case 3:i.vertexAttrib3fv(X.location,se);break;case 4:i.vertexAttrib4fv(X.location,se);break;default:i.vertexAttrib1fv(X.location,se)}}}}_()}function b(){R();for(let D in n){let O=n[D];for(let L in O){let B=O[L];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let L in O){let B=O[L];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D.id]}function v(D){for(let O in n){let L=n[O];for(let B in L){let H=L[B];if(H[D.id]===void 0)continue;let q=H[D.id];for(let V in q)h(q[V].object),delete q[V];delete H[D.id]}}}function S(D){for(let O in n){let L=n[O],B=D.isInstancedMesh===!0?D.id:0,H=L[B];if(H!==void 0){for(let q in H){let V=H[q];for(let $ in V)h(V[$].object),delete V[$];delete H[q]}delete L[B],Object.keys(L).length===0&&delete n[O]}}}function R(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function mg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mn&&v!==gn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(De("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:M}}function xg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,w=_*4,y=g.clippingState||null;c.value=y,y=h(p,u,w,d);for(let b=0;b!==w;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=d;w!==x;++w,y+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Bf=256,_g=3,vg=20,sd=256,rd=16,bg=3,yg=new U,Mg=new Ae,Cl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Mg));let m=new Xs(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,wl(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Vi?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rl(e,!1,!1),n=Math.log2(e)-_g;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=wg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sg(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function wg(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function Tg(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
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
	`)}function Eg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Zr||d===Kr)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new sa(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Zr||d===Kr,x=d===wi||d===Vi;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Cl(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Cl(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Zr?u.mapping=wi:d===Kr&&(u.mapping=Vi),u}function c(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,w=m.count>=65535?Tr:wr,y=new w(Math.ceil(_/3)*6,1),b=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let A=v[S+0],D=v[S+1],O=v[S+2];b[R++]=A,b[R++]=D,b[R++]=D,b[R++]=O,b[R++]=O,b[R++]=A}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let R=v+0,A=v+1,D=v+2;b[S++]=R,b[S++]=A,b[S++]=A,b[S++]=D,b[S++]=D,b[S++]=R}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Cg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,e,t){let n=new WeakMap,s=new je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*f),v=new ts(M,y,b,f);v.type=gn,v.needsUpdate=!0;let S=w*4;for(let A=0;A<f;A++){let D=m[A],O=g[A],L=_[A],B=y*b*4*A;for(let H=0;H<D.count;H++){let q=H*S;d===!0&&(s.fromBufferAttribute(D,H),M[B+q+0]=s.x,M[B+q+1]=s.y,M[B+q+2]=s.z,M[B+q+3]=0),p===!0&&(s.fromBufferAttribute(O,H),M[B+q+4]=s.x,M[B+q+5]=s.y,M[B+q+6]=s.z,M[B+q+7]=0),x===!0&&(s.fromBufferAttribute(L,H),M[B+q+8]=s.x,M[B+q+9]=s.y,M[B+q+10]=s.z,M[B+q+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Ee(y,b)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Lg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Dg={[Gr]:"LINEAR_TONE_MAPPING",[Vr]:"REINHARD_TONE_MAPPING",[Wr]:"CINEON_TONE_MAPPING",[ls]:"ACES_FILMIC_TONE_MAPPING",[qr]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[Xr]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new _t;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new Gs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(h,f),d=new rs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,w=[],y=!1,b=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let S=0;S<w.length;S++){let R=w[S];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let v=a.width,S=a.height;w.length>0&&o===null&&(o=new At(v,S,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),c=new At(v,S,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new bi(v,S),r===!0&&(l.format=ci,l.type=cs)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(v,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,v){if(m||M.toneMapping===li&&w.length===0)return!1;if(_=v,v!==null){let S=v.width,R=v.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),S=(v-b)/1e3;b=v;let R=a,A=o;for(let D=0;D<w.length;D++){let O=w[D];O.enabled!==!1&&(O.render(M,A,R,S),O.needsSwap!==!1&&(R=A,A=A===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,f.defines={},Qe.getTransfer(p)===st&&(f.defines.SRGB_TRANSFER="");let D=Dg[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ad=new dn,od=new bi(1,1),ld=new Pr(1),cd=new ts,hd=new go,ud=new Cr,kf=[],zf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),zt(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),zt(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),zt(t,n)}}function Gg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Ll(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(od):r=ad,t.setTexture2D(e||r,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hd,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(ld):r=ud,t.setTextureCube(e||r,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cd,s)}function ex(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return kg;case 35675:return zg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return jg}}function tx(i,e){i.uniform1fv(this.addr,e)}function nx(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function ix(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function sx(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function rx(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ax(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ox(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lx(i,e){i.uniform1iv(this.addr,e)}function cx(i,e){i.uniform2iv(this.addr,e)}function hx(i,e){i.uniform3iv(this.addr,e)}function ux(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function dx(i,e){i.uniform2uiv(this.addr,e)}function px(i,e){i.uniform3uiv(this.addr,e)}function mx(i,e){i.uniform4uiv(this.addr,e)}function gx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ll(od):a=ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hd,r[a])}function _x(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ll(ld):a=ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cd,r[a])}function bx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ex(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wf(t,l===void 0?new _h(o,i,e):new vh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new bh(o),Wf(t,f)),t=f}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);yx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mx=37297,Sx=0;function wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qf=new Ge;function Tx(i){Qe._getMatrix(qf,Qe.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(e),o)}else return r}function Ex(i,e){let t=Tx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ax={[Gr]:"Linear",[Vr]:"Reinhard",[Wr]:"Cineon",[ls]:"ACESFilmic",[qr]:"AgX",[Yr]:"Neutral",[Xr]:"Custom"};function Rx(i,e){let t=Ax[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new U;function Cx(){Qe.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ia(i){return i!==""}function Zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(Dx,Nx)}function Nx(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(Ux,Fx)}function Fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ox={[as]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Bx(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[Vi]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Vx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Bx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(t),f=Gx(t),u=Px(t),d=Ix(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(x=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Ke.tonemapping_pars_fragment:"",t.toneMapping!==li?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),a=yh(a),a=Zf(a,t),a=Kf(a,t),o=yh(o),o=Zf(o,t),o=Kf(o,t),a=Jf(a),o=Jf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,w=g+m+o,y=Xf(s,s.VERTEX_SHADER,_),b=Xf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",B=D.trim(),H=O.trim(),q=L.trim(),V=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{let X=Yf(s,y,"vertex"),j=Yf(s,b,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+X+`
`+j)}else B!==""?De("WebGLProgram: Program Info Log:",B):(H===""||q==="")&&($=!1);$&&(A.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(b),v=new Js(s,p),S=Lx(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Mx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var Wx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(i){return i===Wi||i===ea||i===ta}function qx(i,e,t,n,s,r){let a=new Mr,o=new Mh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,R,A,D,O){let L=A.fog,B=D.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||H,q),$=u[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&De("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=j!==void 0?j.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let ze,K,ue,ye;if($){let me=ui[$];ze=me.vertexShader,K=me.fragmentShader}else{ze=v.vertexShader,K=v.fragmentShader;let me=o.getVertexShaderStage(v),Ze=o.getFragmentShaderStage(v);o.update(v,me,Ze),ue=me.id,ye=Ze.id}let Ce=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Xe=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,Ue=!!v.map,lt=!!v.matcap,vt=!!V,et=vt&&V.isPMREMTexture===!0,Yt=!!v.aoMap,wt=!!v.lightMap,An=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,Hn=!!v.displacementMap,Zt=!!v.emissiveMap,yn=!!v.metalnessMap,Rn=!!v.roughnessMap,Cn=v.anisotropy>0,F=v.clearcoat>0,Pn=v.diffuseRoughness>0,yt=v.dispersion>0,Mt=v.retroreflectivity>0,oe=v.iridescence>0,Ft=v.sheen>0,Fe=v.transmission>0,Ve=Cn&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,ee=Pn&&!!v.diffuseRoughnessMap,Q=oe&&!!v.iridescenceMap,re=oe&&!!v.iridescenceThicknessMap,le=Ft&&!!v.sheenColorMap,Z=Ft&&!!v.sheenRoughnessMap,J=!!v.specularMap,ae=!!v.specularColorMap,Se=!!v.specularIntensityMap,I=Fe&&!!v.transmissionMap,Y=Fe&&!!v.thicknessMap,te=!!v.gradientMap,ie=!!v.alphaMap,fe=v.alphaTest>0,pe=!!v.alphaHash,Oe=!!v.extensions,ne=li;v.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ye=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pe={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:K,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&D.instanceColor!==null,instancingMorph:Xe&&D.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:lt,envMap:vt,envMapMode:vt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Ye.length-1:null,envMapSize:et?Ye[0].width:null,aoMap:Yt,lightMap:wt,bumpMap:An,normalMap:bt,displacementMap:Hn,emissiveMap:Zt,normalMapObjectSpace:bt&&v.normalMapType===bf,normalMapTangentSpace:bt&&v.normalMapType===Sl,packedNormalMap:bt&&v.normalMapType===Sl&&Xx(v.normalMap.format),metalnessMap:yn,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:Ve,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Pn,diffuseRoughnessMap:ee,dispersion:yt,retroreflection:Mt,iridescence:oe,iridescenceMap:Q,iridescenceThicknessMap:re,sheen:Ft,sheenColorMap:le,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ae,specularIntensityMap:Se,transmission:Fe,transmissionMap:I,thicknessMap:Y,gradientMap:te,opaque:v.transparent===!1&&v.blending===Ys&&v.alphaToCoverage===!1,alphaMap:ie,alphaTest:fe,alphaHash:pe,combine:v.combine,mapUv:Ue&&d(v.map.channel),aoMapUv:Yt&&d(v.aoMap.channel),lightMapUv:wt&&d(v.lightMap.channel),bumpMapUv:An&&d(v.bumpMap.channel),normalMapUv:bt&&d(v.normalMap.channel),displacementMapUv:Hn&&d(v.displacementMap.channel),emissiveMapUv:Zt&&d(v.emissiveMap.channel),metalnessMapUv:yn&&d(v.metalnessMap.channel),roughnessMapUv:Rn&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(v.sheenRoughnessMap.channel),specularMapUv:J&&d(v.specularMap.channel),specularColorMapUv:ae&&d(v.specularColorMap.channel),specularIntensityMapUv:Se&&d(v.specularIntensityMap.channel),transmissionMapUv:I&&d(v.transmissionMap.channel),thicknessMapUv:Y&&d(v.thicknessMap.channel),alphaMapUv:ie&&d(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||Cn),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ue||ie),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===st,decodeVideoTextureEmissive:Zt&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===st,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qt,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],R;if(S){let A=ui[S];R=Ai.clone(A.uniforms)}else R=v.uniforms;return R}function w(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Vx(i,S,v,s),l.push(R),h.set(S,R)),R}function y(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:l,dispose:M}}function Yx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),e++,_}function c(u,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(u,d,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(u,d,p,x,m,g){let _=o(u,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||Zx),n.length>1&&n.sort(d||Qf),s.length>1&&s.sort(d||Qf)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Kx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ae};break;case"SpotLight":t={position:new U,direction:new U,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new Jx,t=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new He,a=new He;function o(l){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,_=0,w=0,y=0,b=0,M=0,v=0,S=0,R=0;l.sort(jx);for(let D=0,O=l.length;D<O;D++){let L=l[D],B=L.color,H=L.intensity,q=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=V;let se=X.getViewportCount();for(let xe=0;xe<se;xe++)n.sunShadowMatrix[x+xe]=X.getMatrix(xe),n.sunShadowCascade[x+xe]=X._cascadeData[xe];x+=se,p++}n.sun[d]=$,d++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(B).multiplyScalar(H),$.distance=q,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=V,v++}_++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(B).multiplyScalar(H),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=$,w++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(H),$.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[y]=$,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=S,n.version=Qx++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let y=l[_];if(y.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function ed(i){let e=new e_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function t_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],r_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],td=new He,na=new U,gh=new U;function a_(i,e,t){let n=new Oi,s=new Ee,r=new Ee,a=new je,o=new Vs,c=new So,l={},h=t.maxTextureSize,f={[Jn]:$t,[$t]:Jn,[Qt]:Qt},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===$u&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=M.length;B<H;B++){let q=M[B],V=q.shadow;if(V===void 0){De("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===qs){if(q.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new At(s.x,s.y,{format:Wi,type:Bt,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new bi(s.x,s.y,gn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=si,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St}else q.isPointLight?(V.map=new sa(s.x),V.map.depthTexture=new Pr(s.x,$n)):(V.map=new At(s.x,s.y),V.map.depthTexture=new bi(s.x,s.y,$n)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=si,this.type===as?(V.map.depthTexture.compareFunction=X?th:eh,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,S);let se=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let xe=0;xe<j;xe++){let ze=V.getCamera(xe);if(q.isPointLight){let K=V.camera,ue=V.matrix,ye=q.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),na.setFromMatrixPosition(q.matrixWorld),K.position.copy(na),gh.copy(K.position),gh.add(s_[xe]),K.up.copy(r_[xe]),K.lookAt(gh),K.updateMatrixWorld(),ue.makeTranslation(-na.x,-na.y,-na.z),td.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(td,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(xe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=V.getFrustum(xe),y(v,S,ze,q,se,this.type)}V.isPointLightShadow!==!0&&this.type===qs&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,D)};function _(M,v){let S=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new At(s.x,s.y,{format:Wi,type:Bt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function w(M,v,S,R){let A=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=A.uuid,L=v.uuid,B=l[O];B===void 0&&(B={},l[O]=B);let H=B[L];H===void 0&&(H=A.clone(),B[L]=H,v.addEventListener("dispose",b)),A=H}if(A.visible=v.visible,A.wireframe=v.wireframe,R===qs?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function y(M,v,S,R,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===qs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),H=M.material;if(Array.isArray(H)){let q=B.groups;for(let V=0,$=q.length;V<$;V++){let X=q[V],j=H[X.materialIndex];if(j&&j.visible){let se=w(M,j,R,D);M.onBeforeShadow(i,M,v,S,B,se,X),i.renderBufferDirect(S,null,B,se,M,X),M.onAfterShadow(i,M,v,S,B,se,X)}}}else if(H.visible){let q=w(M,H,R,D);M.onBeforeShadow(i,M,v,S,B,q,null),i.renderBufferDirect(S,null,B,q,M,null),M.onAfterShadow(i,M,v,S,B,q,null)}}let L=M.children;for(let B=0,H=L.length;B<H;B++)y(L[B],v,S,R,A,D)}function b(M){M.target.removeEventListener("dispose",b);for(let S in l){let R=l[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function o_(i,e){function t(){let I=!1,Y=new je,te=null,ie=new je(0,0,0,0);return{setMask:function(fe){te!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),te=fe)},setLocked:function(fe){I=fe},setClear:function(fe,pe,Oe,ne,Ye){Ye===!0&&(fe*=ne,pe*=ne,Oe*=ne),Y.set(fe,pe,Oe,ne),ie.equals(Y)===!1&&(i.clearColor(fe,pe,Oe,ne),ie.copy(Y))},reset:function(){I=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,te=null,ie=null,fe=null;return{setReversed:function(pe){if(Y!==pe){let Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Y=pe;let ne=fe;fe=null,this.setClear(ne)}},getReversed:function(){return Y},setTest:function(pe){pe?de(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){te!==pe&&!I&&(i.depthMask(pe),te=pe)},setFunc:function(pe){if(Y&&(pe=If[pe]),ie!==pe){switch(pe){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=pe}},setLocked:function(pe){I=pe},setClear:function(pe){fe!==pe&&(fe=pe,Y&&(pe=1-pe),i.clearDepth(pe))},reset:function(){I=!1,te=null,ie=null,fe=null,Y=!1}}}function s(){let I=!1,Y=null,te=null,ie=null,fe=null,pe=null,Oe=null,ne=null,Ye=null;return{setTest:function(Pe){I||(Pe?de(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!I&&(i.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,me,Ze){(te!==Pe||ie!==me||fe!==Ze)&&(i.stencilFunc(Pe,me,Ze),te=Pe,ie=me,fe=Ze)},setOp:function(Pe,me,Ze){(pe!==Pe||Oe!==me||ne!==Ze)&&(i.stencilOp(Pe,me,Ze),pe=Pe,Oe=me,ne=Ze)},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ye!==Pe&&(i.clearStencil(Pe),Ye=Pe)},reset:function(){I=!1,Y=null,te=null,ie=null,fe=null,pe=null,Oe=null,ne=null,Ye=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,w=null,y=null,b=null,M=null,v=null,S=new Ae(0,0,0),R=0,A=!1,D=null,O=null,L=null,B=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=$>=2);let j=null,se={},xe=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),K=new je().fromArray(xe),ue=new je().fromArray(ze);function ye(I,Y,te,ie){let fe=new Uint8Array(4),pe=i.createTexture();i.bindTexture(I,pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<te;Oe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Y+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return pe}let Ce={};Ce[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Is),bt(!1),Hn(Gc),de(i.CULL_FACE),wt(Si);function de(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Rt(I,Y){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(i.bindFramebuffer(I,Y),u[I]=Y,!0)}function Ue(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function lt(I,Y){let te=p,ie=!1;if(I){te=d.get(Y),te===void 0&&(te=[],d.set(Y,te));let fe=I.textures;if(te.length!==fe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Oe=fe.length;pe<Oe;pe++)te[pe]=i.COLOR_ATTACHMENT0+pe;te.length=fe.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function vt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let et={[os]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};et[ef]=i.MIN,et[tf]=i.MAX;let Yt={[nf]:i.ZERO,[Oo]:i.ONE,[sf]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(I,Y,te,ie,fe,pe,Oe,ne,Ye,Pe){if(I===Si){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),I!==Fo){if(I!==g||Pe!==A){if((_!==os||b!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,b=os),Pe)switch(I){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",I);break}w=null,y=null,M=null,v=null,S.set(0,0,0),R=0,g=I,A=Pe}return}fe=fe||Y,pe=pe||te,Oe=Oe||ie,(Y!==_||fe!==b)&&(i.blendEquationSeparate(et[Y],et[fe]),_=Y,b=fe),(te!==w||ie!==y||pe!==M||Oe!==v)&&(i.blendFuncSeparate(Yt[te],Yt[ie],Yt[pe],Yt[Oe]),w=te,y=ie,M=pe,v=Oe),(ne.equals(S)===!1||Ye!==R)&&(i.blendColor(ne.r,ne.g,ne.b,Ye),S.copy(ne),R=Ye),g=I,A=!1}function An(I,Y){I.side===Qt?Xe(i.CULL_FACE):de(i.CULL_FACE);let te=I.side===$t;Y&&(te=!te),bt(te),I.blending===Ys&&I.transparent===!1?wt(Si):wt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ie=I.stencilWrite;o.setTest(ie),ie&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Hn(I){I!==Ku?(de(i.CULL_FACE),I!==O&&(I===Gc?i.cullFace(i.BACK):I===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),O=I}function Zt(I){I!==L&&(V&&i.lineWidth(I),L=I)}function yn(I,Y,te){I?(de(i.POLYGON_OFFSET_FILL),(B!==Y||H!==te)&&(B=Y,H=te,a.getReversed()&&(Y=-Y,te=-te),i.polygonOffset(Y,te))):Xe(i.POLYGON_OFFSET_FILL)}function Rn(I){I?de(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Cn(I){I===void 0&&(I=i.TEXTURE0+q-1),j!==I&&(i.activeTexture(I),j=I)}function F(I,Y,te){te===void 0&&(j===null?te=i.TEXTURE0+q-1:te=j);let ie=se[te];ie===void 0&&(ie={type:void 0,texture:void 0},se[te]=ie),(ie.type!==I||ie.texture!==Y)&&(j!==te&&(i.activeTexture(te),j=te),i.bindTexture(I,Y||Ce[I]),ie.type=I,ie.texture=Y)}function Pn(){let I=se[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function oe(){try{i.texSubImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function ee(){try{i.texImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function re(I,Y){f[I]!==Y&&(i.pixelStorei(I,Y),f[I]=Y)}function le(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Z(I){ue.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ue.copy(I))}function J(I,Y){let te=l.get(Y);te===void 0&&(te=new WeakMap,l.set(Y,te));let ie=te.get(I);ie===void 0&&(ie=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,ie,ie),te.set(I,ie))}function ae(I,Y,te){let fe=l.get(Y).get(I);c[fe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,te),c[fe]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,se={},u={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,w=null,y=null,b=null,M=null,v=null,S=new Ae(0,0,0),R=0,A=!1,D=null,O=null,L=null,B=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Xe,bindFramebuffer:Rt,getBoundFramebuffer:Ue,drawBuffers:lt,useProgram:vt,setBlending:wt,setMaterial:An,setFlipSided:bt,setCullFace:Hn,setLineWidth:Zt,setPolygonOffset:yn,setScissorTest:Rn,activeTexture:Cn,bindTexture:F,unbindTexture:Pn,compressedTexImage2D:yt,compressedTexImage3D:Mt,texImage2D:k,texImage3D:ee,pixelStorei:re,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ae,texStorage2D:C,texStorage3D:T,texSubImage2D:oe,texSubImage3D:Ft,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ve,scissor:le,viewport:Z,reset:Se}}function l_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):yr("canvas")}function _(C,T,k){let ee=1,Q=Ve(C);if((Q.width>k||Q.height>k)&&(ee=k/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(ee*Q.width),le=Math.floor(ee*Q.height);u===void 0&&(u=g(re,le));let Z=T?g(re,le):u;return Z.width=re,Z.height=le,Z.getContext("2d").drawImage(C,0,0,re,le),De("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+le+")."),Z}else return"data"in C&&De("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function w(C){return C.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,k,ee,Q,re=!1){if(C!==null){if(i[C]!==void 0)return i[C];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),k===i.SHORT&&le&&(Z=le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),T===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),k===i.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),k===i.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){let J=re?br:Qe.getTransfer(Q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=J===st?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),k===i.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,T){let k;return C?T===null||T===$n||T===cs?k=i.DEPTH24_STENCIL8:T===gn?k=i.DEPTH32F_STENCIL8:T===Zs&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===cs?k=i.DEPTH_COMPONENT24:T===gn?k=i.DEPTH_COMPONENT32F:T===Zs&&(k=i.DEPTH_COMPONENT16),k}function S(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==St&&C.minFilter!==Kt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(C){L(C.target)}function O(C){B(C.target)}function L(C){C.removeEventListener("dispose",D),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",O),A(C),$(C)}function H(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}p.clear(),f.clear()}function q(C){let T=n.get(C);if(T.__webglInit===void 0)return;let k=C.source,ee=d.get(k);if(ee){let Q=ee[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(C),Object.keys(ee).length===0&&d.delete(k)}n.remove(C)}function V(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let k=C.source,ee=d.get(k);delete ee[T.__cacheKey],a.memory.textures--}function $(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&L(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let re=0;re<T.__webglFramebuffer[Q].length;re++)i.deleteFramebuffer(T.__webglFramebuffer[Q][re]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=C.textures;for(let Q=0,re=ee.length;Q<re;Q++){let le=n.get(ee[Q]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[Q])}n.remove(C)}let X=0;function j(){X=0}function se(){return X}function xe(C){X=C}function ze(){let C=X;return C>=s.maxTextures&&De("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ue(C,T){let k=n.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let ee=C.image;if(ee===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function ye(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){wt(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Ce(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){wt(k,C,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function de(C,T){let k=n.get(C);if(C.version>0&&k.__version!==C.version){An(k,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Xe={[Ls]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Rt={[St]:i.NEAREST,[ko]:i.NEAREST_MIPMAP_NEAREST,[Yc]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[_f]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Ue={[Mf]:i.NEVER,[nh]:i.ALWAYS,[Sf]:i.LESS,[eh]:i.LEQUAL,[wf]:i.EQUAL,[th]:i.GEQUAL,[Tf]:i.GREATER,[Ef]:i.NOTEQUAL};function lt(C,T){let k=T.magFilter,ee=T.minFilter;if(T.type===gn&&T.format!==si&&T.format!==ci&&e.has("OES_texture_float_linear")===!1&&((k!==St||ee!==St&&ee!==ko)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=St,ee=ee!==St&&ee!==Kt&&T.mipmaps.length>0?ko:St),i.texParameteri(C,i.TEXTURE_WRAP_S,Xe[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xe[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xe[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Rt[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Rt[ee]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===St||T.minFilter!==Yc&&T.minFilter!==Ti||T.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function vt(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),R(T));let ee=T.source,Q=d.get(ee);Q===void 0&&(Q={},d.set(ee,Q));let re=K(T);if(re!==C.__cacheKey){Q[re]===void 0&&(Q[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[re].usedTimes++;let le=Q[C.__cacheKey];le!==void 0&&(Q[C.__cacheKey].usedTimes--,le.usedTimes===0&&V(T)),C.__cacheKey=re,C.__webglTexture=Q[re].texture}return k}function et(C,T,k){return Math.floor(Math.floor(C/k)/T)}function Yt(C,T,k,ee){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,ee,T.data);else{re.sort((Se,I)=>Se.start-I.start);let le=0;for(let Se=1;Se<re.length;Se++){let I=re[le],Y=re[Se],te=I.start+I.count,ie=et(Y.start,T.width,4),fe=et(I.start,T.width,4);Y.start<=te+1&&ie===fe&&et(Y.start+Y.count-1,T.width,4)===ie?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++le,re[le]=Y)}re.length=le+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Se=0,I=re.length;Se<I;Se++){let Y=re[Se],te=Math.floor(Y.start/4),ie=Math.ceil(Y.count/4),fe=te%T.width,pe=Math.floor(te/T.width),Oe=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,fe,pe,Oe,ne,k,ee,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function wt(C,T,k){let ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=i.TEXTURE_3D);let Q=vt(C,T),re=T.source;t.bindTexture(ee,C.__webglTexture,i.TEXTURE0+k);let le=n.get(re);if(re.version!==le.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=Qe.getPrimaries(Qe.workingColorSpace),Ye=T.colorSpace===Ei?null:Qe.getPrimaries(T.colorSpace),Pe=T.colorSpace===Ei||ne===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=_(T.image,!1,s.maxTextureSize);J=Fe(T,J);let ae=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),I=M(T.internalFormat,ae,Se,T.normalized,T.colorSpace,T.isVideoTexture);lt(ee,T);let Y,te=T.mipmaps,ie=T.isVideoTexture!==!0,fe=le.__version===void 0||Q===!0,pe=re.dataReady,Oe=S(T,J);if(T.isDepthTexture)I=v(T.format===ci,T.type),fe&&(ie?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ae,Se,null));else if(T.isDataTexture)if(te.length>0){ie&&fe&&t.texStorage2D(i.TEXTURE_2D,Oe,I,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Se,Y.data):t.texImage2D(i.TEXTURE_2D,ne,I,Y.width,Y.height,0,ae,Se,Y.data);T.generateMipmaps=!1}else ie?(fe&&t.texStorage2D(i.TEXTURE_2D,Oe,I,J.width,J.height),pe&&Yt(T,J,ae,Se)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ae,Se,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ie&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,I,te[0].width,te[0].height,J.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(Y=te[ne],T.format!==xn)if(ae!==null)if(ie){if(pe)if(T.layerUpdates.size>0){let Pe=ch(Y.width,Y.height,T.format,T.type);for(let me of T.layerUpdates){let Ze=Y.data.subarray(me*Pe/Y.data.BYTES_PER_ELEMENT,(me+1)*Pe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,me,Y.width,Y.height,1,ae,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,J.depth,ae,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,J.depth,ae,Se,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,I,Y.width,Y.height,J.depth,0,ae,Se,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ie&&fe&&t.texStorage2D(i.TEXTURE_2D,Oe,I,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],T.format!==xn?ae!==null?ie?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,I,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Se,Y.data):t.texImage2D(i.TEXTURE_2D,ne,I,Y.width,Y.height,0,ae,Se,Y.data)}else if(T.isDataArrayTexture)if(ie){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,I,J.width,J.height,J.depth),pe)if(T.layerUpdates.size>0){let ne=ch(J.width,J.height,T.format,T.type);for(let Ye of T.layerUpdates){let Pe=J.data.subarray(Ye*ne/J.data.BYTES_PER_ELEMENT,(Ye+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,J.width,J.height,1,ae,Se,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,Se,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ae,Se,J.data);else if(T.isData3DTexture)ie?(fe&&t.texStorage3D(i.TEXTURE_3D,Oe,I,J.width,J.height,J.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,Se,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ae,Se,J.data);else if(T.isFramebufferTexture){if(fe)if(ie)t.texStorage2D(i.TEXTURE_2D,Oe,I,J.width,J.height);else{let ne=J.width,Ye=J.height;for(let Pe=0;Pe<Oe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,I,ne,Ye,0,ae,Se,null),ne>>=1,Ye>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),f.add(T),ne.onpaint=Ze=>{let Ct=Ze.changedElements;for(let Gn of f)Ct.includes(Gn.image)&&(Gn.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(J)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ne.requestPaint();return}let Pe=Math.ceil(Ye.width),me=Math.ceil(Ye.height);if(Pe===0||me===0)return;(fe||C.__width!==Pe||C.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,me,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Pe,C.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pe,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&fe){let ne=Ve(te[0]);t.texStorage2D(i.TEXTURE_2D,Oe,I,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,Se,Y):t.texImage2D(i.TEXTURE_2D,ne,I,ae,Se,Y);T.generateMipmaps=!1}else if(ie){if(fe){let ne=Ve(J);t.texStorage2D(i.TEXTURE_2D,Oe,I,ne.width,ne.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Se,J)}else t.texImage2D(i.TEXTURE_2D,0,I,ae,Se,J);w(T)&&T.mipmapsAutoUpdate===!0&&y(ee),le.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function An(C,T,k){if(T.image.length!==6)return;let ee=vt(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let re=n.get(Q);if(Q.version!==re.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let le=Qe.getPrimaries(Qe.workingColorSpace),Z=T.colorSpace===Ei?null:Qe.getPrimaries(T.colorSpace),J=T.colorSpace===Ei||le===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,I=[];for(let me=0;me<6;me++)!ae&&!Se?I[me]=_(T.image[me],!0,s.maxCubemapSize):I[me]=Se?T.image[me].image:T.image[me],I[me]=Fe(T,I[me]);let Y=I[0],te=r.convert(T.format,T.colorSpace),ie=r.convert(T.type),fe=M(T.internalFormat,te,ie,T.normalized,T.colorSpace),pe=T.isVideoTexture!==!0,Oe=re.__version===void 0||ee===!0,ne=Q.dataReady,Ye=S(T,Y);lt(i.TEXTURE_CUBE_MAP,T);let Pe;if(T.isDepthTexture){if(fe=v(T.format===ci,T.type),Oe)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,Y.width,Y.height,0,te,ie,null)}else if(ae){pe&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,fe,Y.width,Y.height);for(let me=0;me<6;me++){Pe=I[me].mipmaps;for(let Ze=0;Ze<Pe.length;Ze++){let Ct=Pe[Ze];T.format!==xn?te!==null?pe?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,0,0,Ct.width,Ct.height,te,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,fe,Ct.width,Ct.height,0,Ct.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,0,0,Ct.width,Ct.height,te,ie,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze,fe,Ct.width,Ct.height,0,te,ie,Ct.data)}}}else{if(Pe=T.mipmaps,pe&&Oe){Pe.length>0&&Ye++;let me=Ve(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,fe,me.width,me.height)}for(let me=0;me<6;me++)if(Se){pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,I[me].width,I[me].height,te,ie,I[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,I[me].width,I[me].height,0,te,ie,I[me].data);for(let Ze=0;Ze<Pe.length;Ze++){let Gn=Pe[Ze].image[me].image;pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,0,0,Gn.width,Gn.height,te,ie,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,fe,Gn.width,Gn.height,0,te,ie,Gn.data)}}else{pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te,ie,I[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,te,ie,I[me]);for(let Ze=0;Ze<Pe.length;Ze++){let Ct=Pe[Ze];pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,0,0,te,ie,Ct.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ze+1,fe,te,ie,Ct.image[me])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),re.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function bt(C,T,k,ee,Q,re){let le=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),J=M(k.internalFormat,le,Z,k.normalized,k.colorSpace),ae=n.get(T),Se=n.get(k);if(Se.__renderTarget=T,!ae.__hasExternalTextures){let I=Math.max(1,T.width>>re),Y=Math.max(1,T.height>>re);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,J,I,Y,T.depth,0,le,Z,null):t.texImage2D(Q,re,J,I,Y,0,le,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Q,Se.__webglTexture,0,Mt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Q,Se.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Hn(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ee=T.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,re=v(T.stencilBuffer,Q),le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),re,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}else{let ee=T.textures;for(let Q=0;Q<ee.length;Q++){let re=ee[Q],le=r.convert(re.format,re.colorSpace),Z=r.convert(re.type),J=M(re.internalFormat,le,Z,re.normalized,re.colorSpace);oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),J,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(C,T,k){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let re=ee?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||re.width!==T.width||re.height!==T.height)&&(re.width=T.width,re.height=T.height,T.depthTexture.needsUpdate=!0),ee?de(T.depthTexture,0):ue(T.depthTexture,0);let le=Q.__webglTexture,Z=Mt(T),J=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ae=T.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===si)oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,le,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,le,0);else if(T.depthTexture.format===ci)oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,le,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(C){let T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ee=0;ee<6;ee++)Zt(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],C,0):Zt(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=i.createRenderbuffer(),Hn(T.__webglDepthbuffer[ee],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Hn(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(C,T,k){let ee=n.get(C);T!==void 0&&bt(ee.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&yn(C)}function Cn(C){let T=C.texture,k=n.get(C),ee=n.get(T);C.addEventListener("dispose",O),R(C);let Q=C.textures,re=C.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=T.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<T.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(le)for(let Z=0,J=Q.length;Z<J;Z++){let ae=n.get(Q[Z]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ae=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),I=M(J.internalFormat,ae,Se,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=Mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Hn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),lt(i.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)bt(k.__webglFramebuffer[Z][J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else bt(k.__webglFramebuffer[Z],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Z=0,J=Q.length;Z<J;Z++){let ae=Q[Z],Se=n.get(ae),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Se.__webglTexture),lt(I,ae),bt(k.__webglFramebuffer,C,ae,i.COLOR_ATTACHMENT0+Z,I,0),w(ae)&&y(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ee.__webglTexture),lt(Z,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)bt(k.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,Z,J);else bt(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,Z,0);w(T)?y(Z):T.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&yn(C)}function F(C){let T=C.textures;for(let k=0,ee=T.length;k<ee;k++){let Q=T[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let re=b(C),le=n.get(Q).__webglTexture;t.bindTexture(re,le),y(re),t.unbindTexture()}}}let Pn=[];function yt(C){if(C.samples>0){if(oe(C)===!1){let T=C.textures,k=C.width,ee=C.height,Q=i.COLOR_BUFFER_BIT,re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(C),Z=T.length>1;if(Z)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let Se=n.get(T[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,k,ee,0,0,k,ee,Q,i.NEAREST),c===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Pn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let Se=n.get(T[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Fe(C,T){let k=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==vr&&k!==Ei&&(Qe.getTransfer(k)===st?(ee!==xn||Q!==mn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",k)),T}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ze,this.resetTextureUnits=j,this.getTextureUnits=se,this.setTextureUnits=xe,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=de,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=oe,this.dispose=H}function c_(i,e){function t(n,s=Ei){let r,a=Qe.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Bt)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===xn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===Qr||n===jr)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Ko||n===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Qo||n===jo||n===el||n===tl||n===ea||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Qo)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===yl||n===ta||n===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new wh,g={},_=t.getContextAttributes(),w=null,y=null,b=[],M=[],v=new Ee,S=null,R=null,A=new rn;A.viewport=new je;let D=new rn;D.viewport=new je;let O=[A,D],L=new No,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=b[K];return ue===void 0&&(ue=new Fs,b[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=b[K];return ue===void 0&&(ue=new Fs,b[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=b[K];return ue===void 0&&(ue=new Fs,b[K]=ue),ue.getHandSpace()};function q(K){let ue=M.indexOf(K.inputSource);if(ue===-1)return;let ye=b[ue];ye!==void 0&&(ye.update(K.inputSource,K.frame,l||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let K=0;K<b.length;K++){let ue=M[K];ue!==null&&(M[K]=null,b[K].disconnect(ue))}B=null,H=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),d=null,u=null,f=null,s=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?ci:si,Ce=_.stencil?cs:$n);let Xe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new At(u.textureWidth,u.textureHeight,{format:xn,type:mn,depthTexture:new bi(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new At(d.framebufferWidth,d.framebufferHeight,{format:xn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let ue=0;ue<K.removed.length;ue++){let ye=K.removed[ue],Ce=M.indexOf(ye);Ce>=0&&(M[Ce]=null,b[Ce].disconnect(ye))}for(let ue=0;ue<K.added.length;ue++){let ye=K.added[ue],Ce=M.indexOf(ye);if(Ce===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=M.length){M.push(ye),Ce=Xe;break}else if(M[Xe]===null){M[Xe]=ye,Ce=Xe;break}if(Ce===-1)break}let de=b[Ce];de&&de.connect(ye)}}function X(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ue=K.near,ye=K.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),L.near=D.near=A.near=ue,L.far=D.far=A.far=ye,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Ce=K.parent,de=L.cameras;X(L,Ce);for(let Xe=0;Xe<de.length;Xe++)X(de[Xe],Ce);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),j(K,L,Ce)};function j(K,ue,ye){ye===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let se=null;function xe(K,ue){if(h=ue.getViewerPose(l||a),p=ue,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let Ue=0;Ue<ye.length;Ue++){let lt=ye[Ue],vt=null;if(d!==null)vt=d.getViewport(lt);else{let Yt=f.getViewSubImage(u,lt);vt=Yt.viewport,Ue===0&&(e.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(y))}let et=O[Ue];et===void 0&&(et=new rn,et.layers.enable(Ue),et.viewport=new je,O[Ue]=et),et.matrix.fromArray(lt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(lt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(vt.x,vt.y,vt.width,vt.height),Ue===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(et)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ue=f.getDepthInformation(ye[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<ye.length;Ue++){let lt=ye[Ue].camera;if(lt){let vt=g[lt];vt||(vt=new Ir,g[lt]=vt);let et=f.getCameraImage(lt);vt.sourceTexture=et}}}}for(let ye=0;ye<b.length;ye++){let Ce=M[ye],de=b[ye];Ce!==null&&de!==void 0&&de.update(Ce,ue,l||a)}se&&se(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let ze=new nd;ze.setAnimationLoop(xe),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},f_=new He,fd=new Ge;fd.set(-1,0,0,0,1,0,0,0,1);function d_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ah(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$t&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$t&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={};function a(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,w){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(_,b);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let w=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,v=y.length;M<v;M++){let S=y[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,b);else h(S,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,y,b){if(u(_,w,y,b)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){let A=v[R],D=x(A,!0);f(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function u(_,w,y,b){let M=_.value,v=w+"_"+y;if(Array.isArray(M)){b[v]===void 0&&(b[v]=[]);let S=b[v],R=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(R=!0);return R}return d(M,b,v)}function d(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let b=w[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,b=16;for(let v=0,S=w.length;v<S;v++){let R=Array.isArray(w[v])?w[v]:[w[v]];for(let A=0,D=R.length;A<D;A++){let O=R[A],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(w[v])||Array.isArray(O.value),H=y;for(let V=0,$=L.length;V<$;V++){let X=L[V],j=x(X,B),se=y%b,xe=se%j.boundary,ze=se+xe;y+=xe,ze!==0&&b-ze<j.storage&&(y+=b-ze),V===0&&(H=y),y+=j.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((y-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=y%b;return M>0&&(y+=b-M),_.__size=y,_.__cache={},this}function x(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):De("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function g_(){return hi===null&&(hi=new ks(m_,16,16,Wi,Bt),hi.name="DFG_LUT",hi.minFilter=Kt,hi.magFilter=Kt,hi.wrapS=ni,hi.wrapT=ni,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Pl=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([qo,Xo,Wo]),g=new Set([mn,$n,Zs,cs,Ho,Go]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,v=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,O=null,L=null,B=null,H=null;this._outputColorSpace=fn;let q=0,V=0,$=null,X=-1,j=null,se=new je,xe=new je,ze=null,K=new Ae(0),ue=0,ye=t.width,Ce=t.height,de=1,Xe=null,Rt=null,Ue=new je(0,0,ye,Ce),lt=new je(0,0,ye,Ce),vt=!1,et=new Oi,Yt=new xo,wt=!1,An=!1,bt=new He,Hn=new U,Zt=new je,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Cn(){return $===null?de:1}let F=n;function Pn(E,N){return t.getContext(E,N)}let yt,Mt,oe,Ft,Fe,Ve,C,T,k,ee,Q,re,le,Z,J,ae,Se,I,Y,te,ie,fe,pe;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let N="webgl2";if(F=Pn(N,E),F===null)throw Pn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(E){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Be("WebGLRenderer: "+E.message),E}function Oe(){yt=new Ag(F),yt.init(),ie=new c_(F,yt),Mt=new gg(F,yt,e,ie),oe=new o_(F,yt),Mt.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),H=F.createFramebuffer(),Ft=new Pg(F),Fe=new Yx,Ve=new l_(F,yt,oe,Fe,Mt,ie,Ft),C=new Eg(A),T=new Cp(F),fe=new pg(F,T),k=new Rg(F,T,Ft,fe),ee=new Lg(F,k,T,fe,Ft),I=new Ig(F,Mt,Ve),J=new xg(Fe),Q=new qx(A,C,yt,Mt,fe,J),re=new d_(A,Fe),le=new Kx,Z=new t_(yt),Se=new dg(A,C,oe,ee,p,c),ae=new a_(A,ee,Mt),pe=new p_(F,Ft,Mt,oe),Y=new mg(F,yt,Ft),te=new Cg(F,yt,Ft),Ft.programs=Q.programs,A.capabilities=Mt,A.extensions=yt,A.properties=Fe,A.renderLists=le,A.shadowMap=ae,A.state=oe,A.info=Ft}x!==mn&&(R=new Ng(x,t.width,t.height,o,s,r));let ne=new Th(A,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(E){E===void 0||E===de||(de=E,this.setSize(ye,Ce,!1))},this.getSize=function(E){return E.set(ye,Ce)},this.setSize=function(E,N,W=!0){if(ne.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=E,Ce=N,t.width=Math.floor(E*de),t.height=Math.floor(N*de),W===!0&&(t.style.width=E+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(ye*de,Ce*de).floor()},this.setDrawingBufferSize=function(E,N,W){ye=E,Ce=N,de=W,t.width=Math.floor(E*W),t.height=Math.floor(N*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===mn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(Ue)},this.setViewport=function(E,N,W,z){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,N,W,z),oe.viewport(se.copy(Ue).multiplyScalar(Cn()).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,N,W,z){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,N,W,z),oe.scissor(xe.copy(lt).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){oe.setScissorTest(vt=E)},this.setOpaqueSort=function(E){Xe=E},this.setTransparentSort=function(E){Rt=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let z=0;if(E){let G=!1;if($!==null){let ce=$.texture.format;G=m.has(ce)}if(G){let ce=$.texture.type,we=g.has(ce),he=Se.getClearColor(),_e=Se.getClearAlpha(),Le=he.r,ke=he.g,tt=he.b;we?(_[0]=Le,_[1]=ke,_[2]=tt,_[3]=_e,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Le,w[1]=ke,w[2]=tt,w[3]=_e,F.clearBufferiv(F.COLOR,0,w))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),R!==null&&R.dispose(),Se.dispose(),le.dispose(),Z.dispose(),Ve.dispose(),Fe.dispose(),C.dispose(),ee.dispose(),k.dispose(),fe.dispose(),pe.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",$h),ne.removeEventListener("sessionend",Qh),Yi.stop()};function Ye(E){E.preventDefault(),sh("WebGLRenderer: Context Lost."),D=!0}function Pe(){sh("WebGLRenderer: Context Restored."),D=!1;let E=Ft.autoReset,N=ae.enabled,W=ae.autoUpdate,z=ae.needsUpdate,G=ae.type;Oe(),Ft.autoReset=E,ae.enabled=N,ae.autoUpdate=W,ae.needsUpdate=z,ae.type=G}function me(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let N=E.target;N.removeEventListener("dispose",Ze),Ct(N)}function Ct(E){Gn(E),Fe.remove(E)}function Gn(E){let N=Fe.get(E).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,z,G,ce){N===null&&(N=yn);let we=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=Od(E,N,W,z,G);oe.setMaterial(z,we);let _e=W.index,Le=1;if(z.wireframe===!0){if(_e=k.getWireframeAttribute(W),_e===void 0)return;Le=2}let ke=W.drawRange,tt=W.attributes.position,Re=ke.start*Le,$e=(ke.start+ke.count)*Le;ce!==null&&(Re=Math.max(Re,ce.start*Le),$e=Math.min($e,(ce.start+ce.count)*Le)),_e!==null?(Re=Math.max(Re,0),$e=Math.min($e,_e.count)):tt!=null&&(Re=Math.max(Re,0),$e=Math.min($e,tt.count));let Tt=$e-Re;if(Tt<0||Tt===1/0)return;fe.setup(G,z,he,W,_e);let pt,ft=Y;if(_e!==null&&(pt=T.get(_e),ft=te,ft.setIndex(pt)),G.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*Cn()),ft.setMode(F.LINES)):ft.setMode(F.TRIANGLES);else if(G.isLine){let en=z.linewidth;en===void 0&&(en=1),oe.setLineWidth(en*Cn()),G.isLineSegments?ft.setMode(F.LINES):G.isLineLoop?ft.setMode(F.LINE_LOOP):ft.setMode(F.LINE_STRIP)}else G.isPoints?ft.setMode(F.POINTS):G.isSprite&&ft.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ft.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let en=G._multiDrawStarts,Te=G._multiDrawCounts,hn=G._multiDrawCount,at=_e?T.get(_e).bytesPerElement:1,Zi=Fe.get(z).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)Zi.setValue(F,"_gl_DrawID",tn),ft.render(en[tn]/at,Te[tn])}else if(G.isInstancedMesh)ft.renderInstances(Re,Tt,G.count);else if(W.isInstancedBufferGeometry){let en=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,en);ft.renderInstances(Re,Tt,Te)}else ft.render(Re,Tt)};function Jh(E,N,W,z){O!==null&&E.isNodeMaterial&&O.setObject(z,E),wt===!0&&J.setState(E,W,!1),E.transparent===!0&&E.side===Qt&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,ar(E,N,z),E.side=Jn,E.needsUpdate=!0,ar(E,N,z),E.side=Qt):ar(E,N,z)}this.compile=function(E,N,W=null){W===null&&(W=E),O!==null&&O.renderStart(E,N,W),M=Z.get(W),M.init(N),S.push(M),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),E!==W&&E.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),An=this.localClippingEnabled,wt=J.init(this.clippingPlanes,An),wt===!0&&J.setGlobalState(this.clippingPlanes,N),O!==null&&ae.render(M.state.shadowsArray,W,N);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ce=G.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let he=ce[we];Jh(he,W,N,G),z.add(he)}else Jh(ce,W,N,G),z.add(ce)}),M=S.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(E,N,W=null){let z=this.compile(E,N,W);return new Promise(G=>{function ce(){if(z.forEach(function(we){let _e=Fe.get(we).currentProgram;(_e===void 0||_e.isReady())&&z.delete(we)}),z.size===0){G(E);return}setTimeout(ce,10)}yt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ql=null;function Ud(E){Ql&&Ql(E)}function $h(){Yi.stop()}function Qh(){Yi.start()}let Yi=new nd;Yi.setAnimationLoop(Ud),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(E){Ql=E,ne.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},ne.addEventListener("sessionstart",$h),ne.addEventListener("sessionend",Qh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(E,N);let W=ne.enabled===!0&&ne.isPresenting===!0,z=R!==null&&($===null||W)&&R.begin(A,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,$),M=Z.get(E,S.length),M.init(N),M.state.textureUnits=Ve.getTextureUnits(),S.push(M),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Yt.setFromArrayCamera(N):et.setFromProjectionMatrix(bt,Ln,N.reversedDepth),An=this.localClippingEnabled,wt=J.init(this.clippingPlanes,An),b=le.get(E,v.length),b.init(),v.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&jl(we,N,-1/0,A.sortObjects)}jl(E,N,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(Xe,Rt),Rn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Rn&&Se.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),wt===!0&&J.beginShadows();let G=M.state.shadowsArray;if(ae.render(G,E,N),wt===!0&&J.endShadows(),(z&&R.hasRenderPass())===!1){let we=b.opaque,he=b.transmissive;if(M.setupLights(),N.isArrayCamera){let _e=N.cameras;if(he.length>0)for(let Le=0,ke=_e.length;Le<ke;Le++){let tt=_e[Le];eu(we,he,E,tt)}Rn&&Se.render(E);for(let Le=0,ke=_e.length;Le<ke;Le++){let tt=_e[Le];jh(b,E,tt,tt.viewport)}}else he.length>0&&eu(we,he,E,N),Rn&&Se.render(E),jh(b,E,N)}$!==null&&V===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),z&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),fe.resetDefaultState(),X=-1,j=null,S.pop(),S.length>0?(M=S[S.length-1],Ve.setTextureUnits(M.state.textureUnits),wt===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,O!==null&&O.renderEnd()};function jl(E,N,W,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let we=N.isArrayCamera?Yt:et;if(!E.frustumCulled||E.intersectsFrustum(we)){z&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let he=ee.update(E),_e=E.material;_e.visible&&b.push(E,he,_e,W,Zt.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let we=N.isArrayCamera?Yt:et;if(!E.frustumCulled||E.intersectsFrustum(we)){let he=ee.update(E),_e=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Zt.copy(he.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(_e)){let Le=he.groups;for(let ke=0,tt=Le.length;ke<tt;ke++){let Re=Le[ke],$e=_e[Re.materialIndex];$e&&$e.visible&&b.push(E,he,$e,W,Zt.z,Re,N)}}else _e.visible&&b.push(E,he,_e,W,Zt.z,null,N)}}}let ce=E.children;for(let we=0,he=ce.length;we<he;we++)jl(ce[we],N,W,z)}function jh(E,N,W,z){let{opaque:G,transmissive:ce,transparent:we}=E;M.setupLightsView(W),wt===!0&&J.setGlobalState(A.clippingPlanes,W),z&&oe.viewport(se.copy(z)),G.length>0&&xa(G,N,W),ce.length>0&&xa(ce,N,W),we.length>0&&xa(we,N,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function eu(E,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Re=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new At(1,1,{generateMipmaps:!0,type:Re?Bt:mn,minFilter:Ti,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ce=M.state.transmissionRenderTarget[z.id],we=z.viewport||se;ce.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let he=A.getRenderTarget(),_e=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(ce),A.getClearColor(K),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),Rn&&Se.render(W);let ke=A.toneMapping;A.toneMapping=li;let tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),wt===!0&&J.setGlobalState(A.clippingPlanes,z),xa(E,W,z),Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,Tt=N.length;$e<Tt;$e++){let pt=N[$e],{object:ft,geometry:en,material:Te,group:hn}=pt;if(Te.side===Qt&&ft.layers.test(z.layers)){let at=Te.side;Te.side=$t,Te.needsUpdate=!0,tu(ft,W,z,en,Te,hn),Te.side=at,Te.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce))}A.setRenderTarget(he,_e,Le),A.setClearColor(K,ue),tt!==void 0&&(z.viewport=tt),A.toneMapping=ke}function xa(E,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ce=E.length;G<ce;G++){let we=E[G],{object:he,geometry:_e,group:Le}=we,ke=we.material;ke.allowOverride===!0&&z!==null&&(ke=z),he.layers.test(W.layers)&&tu(he,N,W,_e,ke,Le)}}function tu(E,N,W,z,G,ce){O!==null&&G.isNodeMaterial&&O.setObject(E,G),E.onBeforeRender(A,N,W,z,G,ce),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,N,W,z,E,ce),G.transparent===!0&&G.side===Qt&&G.forceSinglePass===!1?(G.side=$t,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,E,ce),G.side=Jn,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,E,ce),G.side=Qt):A.renderBufferDirect(W,N,z,G,E,ce),E.onAfterRender(A,N,W,z,G,ce)}function nu(E){let N=0;for(let W of E)W.texture!==null&&N++;return N}function ar(E,N,W){N.isScene!==!0&&(N=yn);let z=Fe.get(E),G=M.state.lights,ce=M.state.shadowsArray,we=G.state.version,he=Q.getParameters(E,G.state,ce,N,W,M.state.lightProbeGridArray),_e=Q.getProgramCacheKey(he),Le=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=C.get(E.envMap||z.environment,ke),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Ze),Le=new Map,z.programs=Le,z.programVariants=new Map);let tt=Le.get(_e);if(tt!==void 0){if(z.currentProgram===tt&&z.lightsStateVersion===we)return su(E,he),tt}else he.uniforms=Q.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,W,he),E.onBeforeCompile(he,A),tt=Q.acquireProgram(he,_e),Le.set(_e,tt),z.uniforms=he.uniforms;let Re=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=J.uniform),su(E,he),z.needsLights=kd(E),z.lightsStateVersion=we,z.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.sunLights.value=G.state.sun,Re.sunLightShadows.value=G.state.sunShadow,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.sunShadowMatrix.value=G.state.sunShadowMatrix,Re.sunShadowCascade.value=G.state.sunShadowCascade,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=nu(M.state.lightProbeGridArray),z.currentProgram=tt,z.uniformsList=null,tt}function Fd(E,N,W,z,G){let ce=Fe.get(E),we=ce.currentProgram.id+","+z+","+G,he=ce.programVariants.get(we);return he===void 0?(he=ar(E,N,W),ce.programVariants.set(we,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=z,ce.toneMapping=G),he}function iu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Js.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function su(E,N){let W=Fe.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Od(E,N,W,z,G){N.isScene!==!0&&(N=yn),Ve.resetTextureUnits();let ce=N.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,he=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Qe.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Le=C.get(z.envMap||we,_e),ke=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,tt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,pt=li;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=A.toneMapping);let ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,en=ft!==void 0?ft.length:0,Te=Fe.get(z),hn=M.state.lights;if(wt===!0&&(An===!0||E!==j)){let gt=E===j&&z.id===X;J.setState(z,E,gt)}let at=!1,Zi=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==hn.state.version||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==Le||z.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==tt||Te.morphTargets!==Re||Te.morphNormals!==$e||Te.morphColors!==Tt||Te.morphTargetsCount!==en||Te.numLightProbeGrids!==nu(M.state.lightProbeGridArray)?at=!0:(Te.outputColorSpace!==he||Te.toneMapping!==pt)&&(Zi=!0):(at=!0,Te.__version=z.version);let tn=Te.currentProgram;(at===!0||Zi===!0)&&(tn=Zi===!0?Fd(z,N,G,he,pt):ar(z,N,G),O&&z.isNodeMaterial&&O.onUpdateProgram(z,tn,Te));let _a=!1,Ri=!1,Ki=!1,it=tn.getUniforms(),Gt=Te.uniforms;if(oe.useProgram(tn.program)&&(_a=!0,Ri=!0,Ki=!0),z.id!==X&&(X=z.id,Ri=!0),_a||j!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),it.setValue(F,"projectionMatrix",E.projectionMatrix),it.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ot=it.map.cameraPosition;Ot!==void 0&&Ot.setValue(F,Hn.setFromMatrixPosition(E.matrixWorld)),Mt.logarithmicDepthBuffer&&it.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Ri=!0,Ki=!0)}if(Te.needsLights&&(hn.state.sunShadowMap.length>0&&it.setValue(F,"sunShadowMap",hn.state.sunShadowMap,Ve),hn.state.directionalShadowMap.length>0&&it.setValue(F,"directionalShadowMap",hn.state.directionalShadowMap,Ve),hn.state.spotShadowMap.length>0&&it.setValue(F,"spotShadowMap",hn.state.spotShadowMap,Ve),hn.state.pointShadowMap.length>0&&it.setValue(F,"pointShadowMap",hn.state.pointShadowMap,Ve)),G.isSkinnedMesh){it.setOptional(F,G,"bindMatrix"),it.setOptional(F,G,"bindMatrixInverse");let gt=G.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),it.setValue(F,"boneTexture",gt.boneTexture,Ve))}G.isBatchedMesh&&(it.setOptional(F,G,"batchingTexture"),it.setValue(F,"batchingTexture",G._matricesTexture,Ve),it.setOptional(F,G,"batchingIdTexture"),it.setValue(F,"batchingIdTexture",G._indirectTexture,Ve),it.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&it.setValue(F,"batchingColorTexture",G._colorsTexture,Ve));let Vn=W.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&I.update(G,W,tn),(Ri||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,it.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Gt.envMapIntensity.value=N.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=g_()),Ri){if(it.setValue(F,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&Bd(Gt,Ki),ce&&z.fog===!0&&re.refreshFogUniforms(Gt,ce),re.refreshMaterialUniforms(Gt,z,de,Ce,M.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){let gt=y,Ot=0;for(let jn of M.state.lightProbeGridArray)jn.texture!==null&&(gt.textures[Ot]=jn.texture,gt.min[Ot]=jn.boundingBox.min,gt.max[Ot]=jn.boundingBox.max,gt.resolution[Ot]=jn.resolution,gt.intensity[Ot]=jn.intensity,Ot++);for(let jn in gt)gt[jn].length=Ot;Gt.probesSH.value=gt.textures,Gt.probesMin.value=gt.min,Gt.probesMax.value=gt.max,Gt.probesResolution.value=gt.resolution,Gt.probesIntensity.value=gt.intensity}Js.upload(F,iu(Te),Gt,Ve)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Js.upload(F,iu(Te),Gt,Ve),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(F,"center",G.center),it.setValue(F,"modelViewMatrix",G.modelViewMatrix),it.setValue(F,"normalMatrix",G.normalMatrix),it.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let gt=z.uniformsGroups;for(let Ot=0,jn=gt.length;Ot<jn;Ot++){let au=gt[Ot];pe.update(au,tn),pe.bind(au,tn)}}return tn}function Bd(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,N,W){let z=Fe.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=N,Fe.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let W=Fe.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){$=E,q=N,V=W;let z=null,G=!1,ce=!1;if(E){let he=Fe.get(E);if(he.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),se.copy(E.viewport),xe.copy(E.scissor),ze=E.scissorTest,oe.viewport(se),oe.scissor(xe),oe.setScissorTest(ze),X=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(he.__hasExternalTextures)Ve.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(he.__boundDepthTexture!==ke){if(ke!==null&&Fe.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);let Le=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?z=Le[N][W]:z=Le[N],G=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?z=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[W]:z=Le,se.copy(E.viewport),xe.copy(E.scissor),ze=E.scissorTest}else se.copy(Ue).multiplyScalar(de).round(),xe.copy(lt).multiplyScalar(de).round(),ze=vt;if(W!==0&&(z=L),oe.bindFramebuffer(F.FRAMEBUFFER,z)&&oe.drawBuffers(E,z),oe.viewport(se),oe.scissor(xe),oe.setScissorTest(ze),G){let he=Fe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,he.__webglTexture,W)}else if(ce){let he=N;for(let _e=0;_e<E.textures.length;_e++){let Le=Fe.get(E.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Le.__webglTexture,W,he)}}else if(E!==null&&W!==0){let he=Fe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,W)}X=-1};function ru(E){let N=Fe.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=Mt.textureFormatReadable(E.format),N.__typeReadable=Mt.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,W,z,G,ce,we,he=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we]),Array.isArray(_e)&&(_e=_e[0]),_e){let Le=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,_e);try{let ke=E.textures[he],tt=ke.format,Re=ke.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let $e=ru(ke);if($e.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&W>=0&&W<=E.height-G&&F.readPixels(N,W,z,G,ie.convert(tt),ie.convert(Re),ce)}finally{oe.bindFramebuffer(F.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,z,G,ce,we,he=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we]),Array.isArray(_e)&&(_e=_e[0]),_e)if(N>=0&&N<=E.width-z&&W>=0&&W<=E.height-G){let Le=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,_e);let ke=E.textures[he],tt=ke.format,Re=ke.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let $e=ru(ke);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(N,W,z,G,ie.convert(tt),ie.convert(Re),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pf(F,pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Tt),F.deleteSync(pt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){let z=Math.pow(2,-W),G=Math.floor(E.image.width*z),ce=Math.floor(E.image.height*z),we=N!==null?N.x:0,he=N!==null?N.y:0;Ve.setTexture2D(E,0),oe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,we,he,G,ce),oe.unbindTexture()},this.copyTextureToTexture=function(E,N,W=null,z=null,G=0,ce=0){let we,he,_e,Le,ke,tt,Re,$e,Tt,pt=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(W!==null)we=W.max.x-W.min.x,he=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,ke=W.min.y,tt=W.isBox3?W.min.z:0;else{let it=Math.pow(2,-G);we=Math.floor(E.width*it),he=Math.floor(E.height*it),E.isDataArrayTexture?_e=pt.depth:E.isData3DTexture?_e=Math.floor(pt.depth*it):_e=1,Le=0,ke=0,tt=0}z!==null?(Re=z.x,$e=z.y,Tt=z.z):(Re=0,$e=0,Tt=0);let ft=ie.convert(N.format),en=ie.convert(N.type),Te;N.isData3DTexture?(Ve.setTexture3D(N,0),Te=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),Te=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),Te=F.TEXTURE_2D),oe.activeTexture(F.TEXTURE0),oe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),oe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),oe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let hn=oe.getParameter(F.UNPACK_ROW_LENGTH),at=oe.getParameter(F.UNPACK_IMAGE_HEIGHT),Zi=oe.getParameter(F.UNPACK_SKIP_PIXELS),tn=oe.getParameter(F.UNPACK_SKIP_ROWS),_a=oe.getParameter(F.UNPACK_SKIP_IMAGES);oe.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),oe.pixelStorei(F.UNPACK_SKIP_ROWS,ke),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);let Ri=E.isDataArrayTexture||E.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let it=Fe.get(E),Gt=Fe.get(N),Vn=Fe.get(it.__renderTarget),gt=Fe.get(Gt.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,Vn.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Ot=0;Ot<_e;Ot++)Ri&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,G,tt+Ot),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,ce,Tt+Ot)),F.blitFramebuffer(Le,ke,Le+we,ke+he,Re,$e,Re+we,$e+he,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Fe.has(E)){let it=Fe.get(E),Gt=Fe.get(N);oe.bindFramebuffer(F.READ_FRAMEBUFFER,B),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Vn=0;Vn<_e;Vn++)Ri?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,it.__webglTexture,G,tt+Vn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,it.__webglTexture,G),Ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,ce,Tt+Vn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,ce),G!==0?F.blitFramebuffer(Le,ke,Le+we,ke+he,Re,$e,Re+we,$e+he,F.COLOR_BUFFER_BIT,F.NEAREST):Ki?F.copyTexSubImage3D(Te,ce,Re,$e,Tt+Vn,Le,ke,we,he):F.copyTexSubImage2D(Te,ce,Re,$e,Le,ke,we,he);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ki?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Te,ce,Re,$e,Tt,we,he,_e,ft,en,pt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,ce,Re,$e,Tt,pt.width,pt.height,_e,ft,pt.data):F.texSubImage3D(Te,ce,Re,$e,Tt,we,he,_e,ft,en,pt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,Re,$e,we,he,ft,en,pt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,Re,$e,pt.width,pt.height,ft,pt.data):F.texSubImage2D(F.TEXTURE_2D,ce,Re,$e,we,he,ft,en,pt);oe.pixelStorei(F.UNPACK_ROW_LENGTH,hn),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,Zi),oe.pixelStorei(F.UNPACK_SKIP_ROWS,tn),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,_a),ce===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),oe.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){q=0,V=0,$=null,oe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Ht={uTime:{value:0},uSun:{value:new U(0,1,0)},uSunCol:{value:new Ae(1,1,1)},uFog:{value:new Ae(.6,.75,.95)},uFogSun:{value:new Ae(1,.8,.6)},uFogR:{value:new je(60,140,0,0)},uSky:{value:new Ae(.4,.6,1)},uHand:{value:new je(0,0,0,0)},uWet:{value:0},uWind:{value:1},uMin:{value:.035},uLodNear:{value:80},uDanger:{value:0},uCam:{value:new U}},Ah=`
uniform vec3 uFog,uFogSun,uSun,uSky,uCam;uniform vec4 uFogR,uHand;uniform float uTime,uWet,uMin,uDanger;
varying vec3 vWp;
vec3 dblFog(vec3 c){vec3 d=vWp-uCam;float r=length(d.xz),l=length(d);vec3 v=d/max(l,.001);float f=smoothstep(uFogR.x,uFogR.y,r);f=max(f,1.-exp(-l*uFogR.z));float s=pow(max(dot(v,uSun),0.),6.);vec3 fc=mix(uFog,uFogSun,s*.75);
 float hz=exp(-max(vWp.y-46.,0.)*.045)*(1.-exp(-r*.0032))*uFogR.w;f=max(f,hz);return mix(c,fc,clamp(f,0.,1.));}
`,gd=`
 { float skyL=vLt.y,ao=vLt.x;float sk=pow(skyL,1.6);reflectedLight.indirectDiffuse*=ao*sk;reflectedLight.directDiffuse*=smoothstep(.3,.8,skyL)*(.55+.45*ao);
  float bl=pow(vLt.z,2.1);vec3 blk=mix(vec3(1.,.42,.12),vec3(1.,.82,.58),bl)*bl*1.45;
  float hd=distance(vWp,uHand.xyz);float hl=uHand.w*pow(max(0.,1.-hd/11.),2.)*1.25;blk+=vec3(1.,.7,.4)*hl;
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*(blk*(.35+.65*ao)+uMin*(.5+.5*ao)); }
`,dd=`
attribute vec4 aA;attribute vec4 aB;varying vec3 vUvL;varying vec3 vLt;varying vec3 vWp;varying float vFc;uniform float uTime,uWind;
const vec3 FN[7]=vec3[7](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,1,0));
`,pd=`
 float fcode=mod(aA.y,8.);float sway=mod(floor(aA.y/16.),4.);float topv=step(64.,aA.y);vec3 lp=position/16.;vec3 wp=lp+modelMatrix[3].xyz;vec3 ofs=vec3(0.);
 #ifndef NO_SWAY
 if(sway>1.5){float w=uTime*1.7+wp.x*.55+wp.z*.4;float g=sin(uTime*.6+wp.x*.06+wp.z*.05)*.5+.7;ofs.x=topv*(sin(w)*.07+sin(w*2.3)*.03)*g*uWind;ofs.z=topv*cos(w*.8+1.)*.05*g*uWind;}
 else if(sway>.5){ofs=vec3(sin(uTime*1.3+wp.x*1.7+wp.y),sin(uTime*1.1+wp.z*1.9)*.6,cos(uTime*1.2+wp.z*1.6+wp.y))*.028*uWind;}
 #endif
 if(abs(aA.x-WATER_L)<.5&&fract(lp.y)>.01){ofs.y+=(sin(uTime*1.4+wp.x*.9+wp.z*.35)+sin(uTime*1.9-wp.z*.8+wp.x*.3))*.028-.02;}
 vec3 transformed=position+ofs*16.;vWp=wp+ofs;
`,md=`
 vec2 tuv;if(fcode<.5)tuv=vec2(-lp.z,-lp.y);else if(fcode<1.5)tuv=vec2(lp.z,-lp.y);else if(fcode<3.5)tuv=vec2(lp.x,lp.z);else if(fcode<4.5)tuv=vec2(lp.x,-lp.y);else if(fcode<5.5)tuv=vec2(-lp.x,-lp.y);else tuv=vec2(mod(aA.z,2.),1.-floor(aA.z/2.));
 vUvL=vec3(tuv,aA.x);vLt=aB.xyz;vFc=fcode;
`,Eh=or.indexOf("water")+".",x_=or.indexOf("lava")+".",__=or.indexOf("portal")+".";function vy(i,e){let t=r=>{let a=new Mi({transparent:r===2,depthWrite:r!==2,side:r===2?Qt:Jn,fog:!1});return a.defines={HAS_NORMAL:"",WATER_L:Eh,...e.sway?{}:{NO_SWAY:""},...e.normal?{NMAP:""}:{},...r===1?{CUT:""}:{},...r===2?{TRN:""}:{}},a.onBeforeCompile=o=>{Object.assign(o.uniforms,Ht,{uAlb:{value:i.alb},uNrm:{value:i.nrm}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+dd).replace("#include <beginnormal_vertex>","vec3 objectNormal=FN[int(mod(aA.y,8.)+.5)];").replace("#include <begin_vertex>",pd+md),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uAlb,uNrm;varying vec3 vUvL;varying vec3 vLt;varying float vFc;`+Ah).replace("#include <map_fragment>",`
 float lay=floor(vUvL.z+.5);vec2 tuv=vUvL.xy;bool isW=abs(lay-${Eh})<.5;bool isL=abs(lay-${x_})<.5;
 if(isL)tuv+=vec2(sin(uTime*.25+vWp.z*.5)*.12,uTime*.035);
 #ifdef TRN
 if(isW)tuv=vWp.xz*.35+vec2(uTime*.03,uTime*.022);if(abs(lay-${__})<.5){vec2 c=vWp.xy*.35;tuv=c+vec2(sin(uTime*.7+c.y*3.),cos(uTime*.6+c.x*3.))*.12;}
 #endif
 vec4 tx=texture(uAlb,vec3(tuv,lay));vec4 nt=texture(uNrm,vec3(tuv,lay));float emi=1.-nt.a;
 #ifdef CUT
 if(tx.a<.42)discard;
 #endif
 // tekrar k\u0131r\u0131c\u0131: geni\u015F \xF6l\xE7ekli ton de\u011Fi\u015Fimi
 float mv=sin(vWp.x*.21+sin(vWp.z*.13)*2.)*sin(vWp.z*.17+vWp.y*.1);tx.rgb*=1.+mv*.055;
 diffuseColor.rgb*=tx.rgb;
 #ifdef TRN
 diffuseColor.a=tx.a;
 #endif
`).replace("#include <normal_fragment_maps>",`
 vec3 wN=vFc<.5?vec3(1,0,0):vFc<1.5?vec3(-1,0,0):vFc<2.5?vec3(0,1,0):vFc<3.5?vec3(0,-1,0):vFc<4.5?vec3(0,0,1):vFc<5.5?vec3(0,0,-1):vec3(0,1,0);
 #ifdef NMAP
 if(vFc<5.5){vec3 wT=vFc<.5?vec3(0,0,-1):vFc<1.5?vec3(0,0,1):vFc<3.5?vec3(1,0,0):vFc<4.5?vec3(1,0,0):vec3(-1,0,0);vec3 wB=(vFc>1.5&&vFc<3.5)?vec3(0,0,-1):vec3(0,1,0);vec3 tn=vec3(nt.xy*2.-1.,1.);tn.xy*=1.5*exp(-length(vWp-uCam)*.02);wN=normalize(wT*tn.x+wB*tn.y+wN*tn.z);}
 #endif
 #ifdef TRN
 if(isW&&vFc<2.5&&vFc>1.5){vec2 p=vWp.xz;float t=uTime;wN=normalize(vec3(cos(p.x*1.3+t*1.2)*.07+cos(p.x*3.1-p.y*2.1+t*2.)*.05+cos(p.y*5.3+p.x*4.+t*2.7)*.03,1.,cos(p.y*1.1-t*1.1)*.07+cos(p.y*2.7+p.x*1.9+t*1.7)*.05+sin(p.x*5.9-p.y*3.7+t*2.9)*.03));}
 #endif
 normal=normalize((viewMatrix*vec4(wN,0.)).xyz);
`).replace("#include <aomap_fragment>",gd+`
 { vec3 V=normalize(uCam-vWp);float up=max(wN.y,0.);float wet=uWet*up*smoothstep(.8,1.,vLt.y);float sp=max(nt.b,wet*.75);diffuseColor.rgb*=1.;reflectedLight.indirectDiffuse*=1.-wet*.22;reflectedLight.directDiffuse*=1.-wet*.22;
  #if NUM_DIR_LIGHTS>0
  vec3 H=normalize(V+uSun);float lit=clamp(length(reflectedLight.directDiffuse)*2.5,0.,1.);float sg=pow(max(dot(wN,H),0.),mix(12.,140.,sp))*sp*sp*1.6;totalEmissiveRadiance+=directionalLights[0].color*sg*lit*.35;
  #endif
  float fr=pow(1.-max(dot(wN,V),0.),4.);totalEmissiveRadiance+=uSky*fr*sp*.55*pow(vLt.y,2.);
  #ifdef TRN
  if(isW){float f2=.08+.92*pow(1.-max(dot(wN,V),0.),3.2);vec3 wc=mix(vec3(.03,.16,.24),vec3(.05,.3,.38),max(wN.y,0.));float lum=max(vLt.y*vLt.y*(.25+dot(uFog,vec3(.33))),vLt.z*.5);reflectedLight.directDiffuse*=.16;reflectedLight.indirectDiffuse=wc*lum*1.25;totalEmissiveRadiance+=uSky*f2*.75*vLt.y*vLt.y;
   #if NUM_DIR_LIGHTS>0
   totalEmissiveRadiance+=directionalLights[0].color*pow(max(dot(wN,H),0.),260.)*1.1*step(.5,vLt.y);
   #endif
   diffuseColor.a=mix(.62,.93,f2);}
  #endif
  float pul=.88+.12*sin(uTime*2.+vWp.x*.7+vWp.z*.6);totalEmissiveRadiance+=tx.rgb*emi*(isL?1.9:1.55)*pul; }
`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=dblFog(gl_FragColor.rgb);`)},a.customProgramCacheKey=()=>"ter"+r+JSON.stringify(a.defines),a},n=r=>{let a=new Vs;return a.defines={WATER_L:Eh,...e.sway?{}:{NO_SWAY:""}},a.onBeforeCompile=o=>{Object.assign(o.uniforms,Ht,{uAlb:{value:i.alb}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+dd).replace("#include <begin_vertex>",pd+md),r===1&&(o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uAlb;varying vec3 vUvL;`).replace("#include <map_fragment>","if(texture(uAlb,vec3(vUvL.xy,floor(vUvL.z+.5))).a<.42)discard;"))},a.customProgramCacheKey=()=>"dep"+r+e.sway,a},s=new Mi({vertexColors:!0,flatShading:!0,fog:!1});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,Ht),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;varying float vWa;uniform float uLodNear;`).replace("#include <begin_vertex>","vec3 transformed=position;vWp=position;vWa=color.a;transformed.y-=1.4;"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLodNear;varying float vWa;`+Ah).replace("#include <map_fragment>","vec2 dd=abs(vWp.xz-uCam.xz);if(length(dd)<uLodNear)discard;").replace("#include <aomap_fragment>","if(vWa>.5){vec3 V=normalize(uCam-vWp);totalEmissiveRadiance+=uSky*(.12+.7*pow(1.-max(V.y,0.),4.));reflectedLight.directDiffuse*=.4;}").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=dblFog(gl_FragColor.rgb);`)},{terrain:[t(0),t(1),t(2)],depth:[n(0),n(1),null],lod:s}}function ln(i={}){let e=new Mi({vertexColors:!0,fog:!1,transparent:!!i.transparent,opacity:i.opacity??1,side:i.double?Qt:Jn,depthWrite:i.depthWrite??!0}),t={uLit:{value:new Ee(1,0)},uFlash:{value:new je(1,1,1,0)},uGlow:{value:1},uDis:{value:0},uRim:{value:new je(0,0,0,0)}};return e.userData.u=t,e.defines={HAS_NORMAL:"",...i.fp?{FP:""}:{}},e.onBeforeCompile=n=>{Object.assign(n.uniforms,Ht,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aE;varying float vE;varying vec3 vWp;varying vec3 vOp;`).replace("#include <project_vertex>",`#include <project_vertex>
vE=aE;vOp=position;vWp=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vE;varying vec3 vOp;uniform vec2 uLit;uniform vec4 uFlash,uRim;uniform float uGlow,uDis;`+Ah+`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}`).replace("#include <map_fragment>",`
 float gr=h31(floor(vOp*2.+.01));diffuseColor.rgb*=.94+.12*gr;
 if(uDis>0.){float n=h31(floor(vOp*1.2));if(n<uDis)discard;if(n<uDis+.12)totalEmissiveRadiance+=vec3(1.4,.5,1.8);}`).replace("#include <aomap_fragment>","vec3 vLt=vec3(1.,uLit);"+gd+`
 {vec3 V=normalize(vViewPosition);float fr=pow(1.-max(dot(normal,V),0.),3.);totalEmissiveRadiance+=uSky*fr*.28*uLit.x*uLit.x+uRim.rgb*fr*uRim.w;totalEmissiveRadiance+=diffuseColor.rgb*vE*uGlow;}`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);
#include <opaque_fragment>
#ifndef FP
 gl_FragColor.rgb=dblFog(gl_FragColor.rgb);
#endif`)},e.customProgramCacheKey=()=>"ent"+(i.fp?1:0)+(i.transparent?1:0),e}async function by(i,e,t){let n=async m=>{let g=await fetch(i+"tex/"+m+".webp");if(!g.ok)throw new Error("doku "+m);return createImageBitmap(await g.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})},[s,r,a]=await Promise.all([n("albedo"),n("normal"),n("emissive")]),o=or.length,c=256,l=new Uint8Array(e*e*4*o),h=new Uint8Array(e*e*4*o),f=document.createElement("canvas");f.width=f.height=e;let u=f.getContext("2d",{willReadFrequently:!0});u.imageSmoothingQuality="high";let d=[],p=(m,g)=>{let _=g%16*c,w=(g/16|0)*c;return u.clearRect(0,0,e,e),u.drawImage(m,_,w,c,c,0,0,e,e),u.getImageData(0,0,e,e).data};for(let m=0;m<o;m++){let g=m*e*e*4,_=p(s,m);l.set(_,g);let w=document.createElement("canvas");w.width=w.height=64,w.getContext("2d").drawImage(s,m%16*c,(m/16|0)*c,c,c,0,0,64,64),d.push(w);let y=p(r,m);h.set(y,g);let b=p(a,m);for(let M=0;M<e*e;M++)h[g+M*4+3]=255-(b[M*4]<9?0:b[M*4]);m%24===23&&await new Promise(M=>setTimeout(M))}s.close(),r.close(),a.close();let x=(m,g)=>{let _=new ts(m,e,e,o);return _.format=xn,_.wrapS=_.wrapT=Ls,_.magFilter=Kt,_.minFilter=Ti,_.generateMipmaps=!0,_.anisotropy=t,g&&(_.colorSpace=fn),_.needsUpdate=!0,_.onUpdate=()=>{_.image.data=null,_.onUpdate=null},_};return{alb:x(l,!0),nrm:x(h,!1),icons:d}}var us=(i,e,t)=>i<e?e:i>t?t:i,Nn=(i,e,t)=>i+(e-i)*t,Un=(i,e,t)=>{let n=us((t-i)/(e-i),0,1);return n*n*(3-2*n)},Et=Math.PI*2;function ut(i,e,t=0){let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,607000170)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),n^=n>>>13,(n>>>0)/4294967296}function Wt(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function My(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var Sy=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4),v_=(i,e)=>{let t=(e-i)%Et;return t>Math.PI&&(t-=Et),t<-Math.PI&&(t+=Et),t},wy=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ty=(i,e,t,n)=>i+v_(i,e)*(1-Math.exp(-t*n)),Xi=class{constructor(e){let t=Wt(e),n=new Uint8Array(512),s=[...Array(256).keys()];for(let r=255;r>0;r--){let a=t()*(r+1)|0;[s[r],s[a]]=[s[a],s[r]]}for(let r=0;r<512;r++)n[r]=s[r&255];this.p=n}n2(e,t){let n=this.p,s=Math.floor(e),r=Math.floor(t);e-=s,t-=r;let a=s&255,o=r&255,c=e*e*e*(e*(e*6-15)+10),l=t*t*t*(t*(t*6-15)+10),h=(_,w,y)=>{switch(_&7){case 0:return w+y;case 1:return w-y;case 2:return-w+y;case 3:return-w-y;case 4:return w*1.414;case 5:return-w*1.414;case 6:return y*1.414;default:return-y*1.414}},f=n[a]+o,u=n[a+1]+o,d=h(n[f],e,t),p=h(n[u],e-1,t),x=h(n[f+1],e,t-1),m=h(n[u+1],e-1,t-1),g=d+(p-d)*c;return(g+(x+(m-x)*c-g)*l)*.9}n3(e,t,n){let s=this.p,r=Math.floor(e),a=Math.floor(t),o=Math.floor(n);e-=r,t-=a,n-=o;let c=r&255,l=a&255,h=o&255,f=e*e*e*(e*(e*6-15)+10),u=t*t*t*(t*(t*6-15)+10),d=n*n*n*(n*(n*6-15)+10),p=s[c]+l,x=s[c+1]+l,m=s[p]+h,g=s[p+1]+h,_=s[x]+h,w=s[x+1]+h,y=(M,v,S,R)=>{M&=15;let A=M<8?v:S,D=M<4?S:M===12||M===14?v:R;return(M&1?-A:A)+(M&2?-D:D)},b=(M,v,S)=>v+M*(S-v);return b(d,b(u,b(f,y(s[m],e,t,n),y(s[_],e-1,t,n)),b(f,y(s[g],e,t-1,n),y(s[w],e-1,t-1,n))),b(u,b(f,y(s[m+1],e,t,n-1),y(s[_+1],e-1,t,n-1)),b(f,y(s[g+1],e,t-1,n-1),y(s[w+1],e-1,t-1,n-1))))}fbm(e,t,n=4,s=2,r=.5){let a=1,o=0,c=0;for(let l=0;l<n;l++)o+=a*this.n2(e,t),c+=a,a*=r,e=e*s+17.3,t=t*s-9.1;return o/c}};var Dl=new Ae,b_=new He,js=new pn,Rh=new an,xd=new U,y_=new U(1,1,1),Fn=class{constructor(){this.p=[],this.n=[],this.c=[],this.e=[],this.s=[],this.bone=0,this.k=0}tri(e,t,n,s,r,a,o){let c=[e,t,n].map(w=>xd.set(...w).applyMatrix4(s).toArray()),l=c[1][0]-c[0][0],h=c[1][1]-c[0][1],f=c[1][2]-c[0][2],u=c[2][0]-c[0][0],d=c[2][1]-c[0][1],p=c[2][2]-c[0][2],x=h*p-f*d,m=f*u-l*p,g=l*d-h*u,_=Math.hypot(x,m,g)||1;x/=_,m/=_,g/=_,[e,t,n].forEach((w,y)=>{this.p.push(...c[y]),this.n.push(x,m,g);let b=o?o(w):1;this.c.push(r.r*b,r.g*b,r.b*b),this.e.push(a),this.s.push(this.bone)})}mat(e,t){return js.set(...e.r||[0,0,0]),b_.compose(xd.set(...t),Rh.setFromEuler(js),e.s?new U(...e.s):y_).clone()}box(e,t,n,s={}){this.k++,Dl.set(n);let r=1+(ut(this.k,t[0]*10|0,3)-.5)*.07,a=Dl.clone().multiplyScalar(r),o=this.mat(s,e),c=Math.min(s.b??.45,Math.min(...t)*.35),l=t.map(_=>_/2),h=s.e||0,f=s.t??1,u=s.tz??f,d=s.g??.16,p=_=>1-d*.5+d*(_[1]/t[1]+.5),x=(_,w,y,b)=>{let M=[_*(l[0]-(b===0?0:c)),w*(l[1]-(b===1?0:c)),y*(l[2]-(b===2?0:c))];return w>0&&(M[0]*=f,M[2]*=u),M},m=(_,w,y)=>{let b=[w[0]-_[0],w[1]-_[1],w[2]-_[2]],M=[y[0]-_[0],y[1]-_[1],y[2]-_[2]];(b[1]*M[2]-b[2]*M[1])*(_[0]+w[0]+y[0])+(b[2]*M[0]-b[0]*M[2])*(_[1]+w[1]+y[1])+(b[0]*M[1]-b[1]*M[0])*(_[2]+w[2]+y[2])>=0?this.tri(_,w,y,o,a,h,p):this.tri(y,w,_,o,a,h,p)},g=(_,w,y,b)=>{m(_,w,y),m(_,y,b)};for(let _ of[1,-1]){let w=(y,b)=>{_>0?g(...b):g(b[3],b[2],b[1],b[0])};w(0,[x(_,-1,1,0),x(_,-1,-1,0),x(_,1,-1,0),x(_,1,1,0)]),w(1,[x(-1,_,1,1),x(1,_,1,1),x(1,_,-1,1),x(-1,_,-1,1)]),w(2,[x(-1,-1,_,2),x(1,-1,_,2),x(1,1,_,2),x(-1,1,_,2)])}if(c>.01){for(let _ of[1,-1])for(let w of[1,-1]){let y=_*w>0,b=M=>y?g(...M):g(M[3],M[2],M[1],M[0]);b([x(_,w,1,0),x(_,w,-1,0),x(_,w,-1,1),x(_,w,1,1)]),b([x(_,1,w,2),x(_,-1,w,2),x(_,-1,w,0),x(_,1,w,0)].reverse().map(M=>M)),b([x(1,_,w,1),x(-1,_,w,1),x(-1,_,w,2),x(1,_,w,2)].reverse())}for(let _ of[1,-1])for(let w of[1,-1])for(let y of[1,-1]){let b=[x(_,w,y,0),x(_,w,y,1),x(_,w,y,2)];_*w*y>0?m(...b):m(b[2],b[1],b[0])}}return this}geo(e,t,n,s={}){this.k++,Dl.set(n);let r=Dl.clone(),a=this.mat(s,t);e.index&&(e=e.toNonIndexed());let o=e.attributes.position;e.computeBoundingBox();let c=e.boundingBox.min.y,l=e.boundingBox.max.y-c||1,h=s.g??.2,f=u=>1-h*.5+h*(u[1]-c)/l;for(let u=0;u<o.count;u+=3)this.tri([o.getX(u),o.getY(u),o.getZ(u)],[o.getX(u+1),o.getY(u+1),o.getZ(u+1)],[o.getX(u+2),o.getY(u+2),o.getZ(u+2)],a,r,s.e||0,f);return this}cone(e,t,n,s,r={}){return this.geo(new yi(t,n,r.n||7),e,s,r)}cyl(e,t,n,s,r,a={}){return this.geo(new It(n,t,s,a.n||8),e,r,a)}ball(e,t,n,s={}){return this.geo(new is(t,s.d??1),e,n,s)}torus(e,t,n,s,r={}){return this.geo(new Dr(t,n,r.n||5,r.m||14,r.arc||Math.PI*2),e,s,r)}beam(e,t,n,s,r={}){let a=new U(...t).sub(new U(...e)),o=a.length();Rh.setFromUnitVectors(new U(0,1,0),a.normalize()),js.setFromQuaternion(Rh);let c=[js.x,js.y,js.z];return this.box([(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],[n,o,r.d||n],s,{...r,r:c})}build(e){let t=new _t;if(t.setAttribute("position",new We(this.p,3)),t.setAttribute("normal",new We(this.n,3)),t.setAttribute("color",new We(this.c,3)),t.setAttribute("aE",new We(this.e,1)),e){let n=this.s.length,s=new Uint16Array(n*4),r=new Float32Array(n*4);for(let a=0;a<n;a++)s[a*4]=this.s[a],r[a*4]=1;t.setAttribute("skinIndex",new Vt(s,4)),t.setAttribute("skinWeight",new Vt(r,4))}return t.computeBoundingSphere(),t}},Xt=class{constructor(e=1){this.bones=[],this.map={},this.mb=new Fn,this.scale=e/16}part(e,t,n,s){let r=this.bones.length,a=t?this.map[t]:-1,o=a<0?n.slice():this.bones[a].abs.map((c,l)=>c+n[l]);if(this.bones.push({name:e,p:a,pivot:n,abs:o}),this.map[e]=r,s){let c=new Fn;c.k=r*37,s(c),c.bone=r;let l=this.mb;for(let h=0;h<c.p.length;h+=3)l.p.push(c.p[h]+o[0],c.p[h+1]+o[1],c.p[h+2]+o[2]);l.n.push(...c.n),l.c.push(...c.c),l.e.push(...c.e);for(let h=0;h<c.s.length;h++)l.s.push(r)}return this}done(){return this.geo=this.mb.build(!0),this.mb=null,this.inv=this.bones.map(e=>new He().makeTranslation(-e.abs[0],-e.abs[1],-e.abs[2])),this}make(e){let t=new wn,n={},s=this.bones.map(a=>{let o=new Bs;return o.name=a.name,o.position.set(...a.pivot),o.userData.r=a.pivot,n[a.name]=o,o});this.bones.forEach((a,o)=>{a.p>=0&&s[a.p].add(s[o])}),e=e||ln();let r=new Er(this.geo,e);return s.forEach((a,o)=>{this.bones[o].p<0&&r.add(a)}),r.scale.setScalar(this.scale),r.bind(new Ar(s,this.inv),new He),r.frustumCulled=!1,r.castShadow=!0,r.receiveShadow=!1,t.add(r),{root:t,b:n,mesh:r,mat:e,scale:this.scale}}};var ct=Math.sin,fs=Math.cos,On=Math.PI,vd={},cn=(i,e)=>vd[i]=e,Nl=(i,e,t,n,s,r,a,o=1.6)=>{for(let c of[-1,1])i.box([c*e,t,n],[s,r,.5],a,{e:o,b:.1})};function aa(i){let e=new Xt(i.sc||1),{skin:t,sk2:n,cloth:s,pant:r}=i;e.part("hips",null,[0,12,0],a=>{a.box([0,.4,0],[7,3,4.2],r),i.hips&&i.hips(a)}),e.part("torso","hips",[0,1.6,0],a=>{i.torso?i.torso(a):a.box([0,5,0],[8,9.6,4.4],s,{t:1.08})}),e.part("head","torso",[0,10,.3],a=>i.head(a)),e.part("jaw","head",i.jawP||[0,1.6,.6],a=>i.jaw&&i.jaw(a));for(let a of[1,-1]){let o=a>0?"R":"L",c=-a;e.part("arm"+o,"torso",[c*5.6,8,0],l=>i.arm?i.arm(l,c):(l.box([0,-2.4,0],[3.3,6,3.4],s),l.box([0,-5.6,0],[2.8,2,2.9],t))),e.part("fore"+o,"arm"+o,[0,-5.8,0],l=>i.fore?i.fore(l,c):(l.box([0,-2,0],[2.9,4.6,3],t),l.box([0,-4.8,.2],[3,2,3.2],n),[0,1,2].forEach(h=>l.box([(h-1)*1,-6.2,1],[.6,1.8,.7],"#e9e2c8",{r:[-.3,0,0]})))),e.part("hand"+o,"fore"+o,[0,-4.8,.4]),e.part("leg"+o,"hips",[c*2,-.6,0],l=>i.leg?i.leg(l,c):l.box([0,-2.6,0],[3.5,6,3.8],r)),e.part("shin"+o,"leg"+o,[0,-5.4,0],l=>i.shin?i.shin(l,c):(l.box([0,-2.2,0],[3.1,5,3.4],r),l.box([0,-5,.7],[3.4,1.8,5],n)))}return e.done()}cn("zombie",()=>aa({skin:"#6f9a55",sk2:"#547a41",cloth:"#2f6a78",pant:"#3a3560",torso:i=>{i.box([0,5,0],[8,9.6,4.4],"#2f6a78",{t:1.08}),i.box([1.8,5.2,2.1],[3,4,.6],"#6f9a55");for(let e=0;e<3;e++)i.box([1.8,4+e*1.3,2.5],[2.6,.5,.4],"#e9e2c8");i.box([-2.4,3,2.2],[2.4,3,.5],"#254f5a",{r:[0,0,.3]}),i.box([0,.6,0],[8.2,1.2,4.8],"#4a3222"),i.box([3.6,8.6,0],[3,2,4.6],"#285b67",{r:[0,0,.35]})},head:i=>{i.box([0,4.4,0],[7.6,6.4,7.4],"#7aa860",{b:.8}),i.box([0,7.9,-.6],[7.8,1.4,6.6],"#33402b",{b:.5});for(let e=0;e<5;e++)i.box([-3+e*1.5,7.4,3.2],[1.2,1.6+e%2,.8],"#2a3524",{r:[.2,0,(e-2)*.2]});i.box([0,5.7,3.5],[7,1.1,1.1],"#547a41"),Nl(i,1.8,4.6,3.75,1.7,1.4,"#ff2a1a",1.8),i.box([0,3.2,3.8],[1.3,1.4,.8],"#547a41"),i.box([2.9,2.8,3.6],[1.6,1.8,.5],"#8c2f2a",{r:[0,0,.4]}),i.box([-2.6,7,2],[2,1.4,2.6],"#c45a55")},jaw:i=>{i.box([0,-.6,1],[6.2,1.8,5.4],"#6b9253");for(let e=0;e<5;e++)i.box([-2+e,.5,3.3],[.6,1,.5],"#e9e2c8")}}));cn("skeleton",()=>aa({skin:"#e8e4d6",sk2:"#cfc9b8",cloth:"#d8d3c4",pant:"#cfc9b8",hips:i=>{i.box([0,-1.4,1.8],[4.6,3.6,.6],"#5b2a2a",{r:[-.1,0,0]})},torso:i=>{i.box([0,4.8,-1],[1.6,10,1.6],"#e8e4d6");for(let e=0;e<4;e++)i.box([0,8.6-e*1.9,.2],[7.6-e*.7,.9,4.2-e*.2],e%2?"#d8d3c4":"#f2eee1",{b:.3}),i.box([0,8.6-e*1.9,.1],[6-e*.7,.95,3],"#2a2730");i.box([0,9.6,0],[9,1.3,2.2],"#f2eee1"),i.box([0,5.5,.2],[2,2.4,2],"#7d2cff",{e:.9})},head:i=>{i.box([0,4.8,0],[7,6,7],"#f2eee1",{b:.9}),i.box([0,2,-.4],[5,1.6,5],"#d8d3c4");for(let e of[-1,1])i.box([e*1.7,4.7,3.35],[2.1,2.1,.6],"#17131f"),i.box([e*1.7,4.7,3.75],[.8,.8,.3],"#c06bff",{e:2.2,b:.1});i.box([0,3.1,3.5],[1,1.2,.4],"#17131f");for(let e=0;e<5;e++)i.box([-2+e,1.6,3.2],[.7,1.2,.6],"#fffbe8");i.cyl([0,8.2,0],4.1,3.7,1.4,"#6d7887",{n:8});for(let e=0;e<6;e++)i.cone([ct(e)*3.7,9.6,fs(e)*3.7],.7,2,"#8d99a8",{n:4})},jaw:i=>{i.box([0,-1,1],[4.8,1.1,4.8],"#e0dbca");for(let e=0;e<5;e++)i.box([-1.8+e*.9,-.1,3.1],[.6,.9,.5],"#fffbe8")},arm:i=>{i.box([0,-2.6,0],[1.5,6.4,1.5],"#e8e4d6"),i.ball([0,-.2,0],1.4,"#f2eee1"),i.ball([0,-5.8,0],1.1,"#cfc9b8")},fore:i=>{i.box([0,-2.4,0],[1.3,5,1.3],"#e8e4d6"),i.box([0,-5,.2],[2,1.6,2],"#f2eee1")},leg:i=>{i.box([0,-2.6,0],[1.8,6,1.8],"#e8e4d6"),i.ball([0,-5.4,0],1.3,"#cfc9b8")},shin:i=>{i.box([0,-2.4,0],[1.5,5,1.5],"#e8e4d6"),i.box([0,-5,.9],[2.6,1.3,4.4],"#cfc9b8")}}));cn("mummy",()=>aa({sc:1.1,skin:"#d9c69a",sk2:"#b59f70",cloth:"#d9c69a",pant:"#cdb98a",torso:i=>{i.box([0,5,0],[8.6,9.6,5],"#d9c69a",{t:1.1});for(let e=0;e<6;e++)i.box([0,.9+e*1.7,0],[9+e*.12,.7,5.4],e%2?"#efdfb8":"#b59f70",{r:[0,0,(e%2?1:-1)*.12]});i.box([0,8,2.9],[7,2.2,.7],"#e5a92a",{e:.15}),i.box([0,8,3.4],[1.6,1.6,.5],"#22c3ff",{e:1.2,r:[0,0,.785]})},head:i=>{i.box([0,4.2,0],[7.4,7.4,7.2],"#d9c69a",{b:.8});for(let e=0;e<4;e++)i.box([0,1.6+e*2,0],[7.7,.6,7.6],e%2?"#efdfb8":"#b59f70",{r:[0,0,e%2?.14:-.1]});i.box([0,4.7,3.6],[6,1.8,.5],"#201a12"),Nl(i,1.6,4.7,3.95,1.2,1,"#27e0ff",2.2),i.box([0,8,0],[8.4,1.2,8.2],"#e5a92a");for(let e of[-1,1])i.box([e*4.4,3.4,-.6],[1.3,8.6,6],(e>0,"#e5a92a"),{t:.8});i.cone([0,9.6,3.6],1,3,"#e5a92a",{r:[.6,0,0],n:5})}}));cn("wraith",()=>aa({sc:1.05,skin:"#9fd8ff",sk2:"#5fa6d8",cloth:"#3b6f9c",pant:"#2c5680",torso:i=>{i.box([0,5,0],[8,9.6,4.4],"#4d8dbd",{t:1.12});for(let e=0;e<7;e++)i.cone([(e-3)*1.5,9.8,-1],.9,3.5+e%3,"#dff6ff",{r:[-.4,0,(e-3)*-.18],n:5,e:.25});i.box([0,5,2.5],[2,2,.8],"#aef0ff",{e:1.5,r:[0,0,.785]})},head:i=>{i.box([0,4.4,0],[7,7,6.8],"#bfe8ff",{b:1}),Nl(i,1.7,4.5,3.5,1.7,.9,"#2bf0ff",2.2);for(let e=0;e<7;e++)i.cone([(e-3)*1.2,9,-1+Math.abs(e-3)*.3],.8,4.5-Math.abs(e-3)*.7,"#eefaff",{n:5,e:.2,r:[-.2,0,(e-3)*-.14]});for(let e=0;e<4;e++)i.cone([-2+e*1.35,-.4,3],.6,3,"#dff6ff",{r:[On,0,0],n:4})},leg:i=>i.box([0,-2.6,0],[3,6,3.2],"#2c5680",{t:1.2}),shin:i=>{i.cone([0,-2.4,0],1.7,7,"#9fd8ff",{r:[On,0,0],n:5,e:.3})}}));cn("puffer",()=>{let i=new Xt(1),e=Wt(41);return i.part("hips",null,[0,5,0],t=>{t.ball([0,1.6,0],3.4,"#e9d3ae",{d:1,s:[1.1,.8,1.1]})}),i.part("torso","hips",[0,1.6,0],t=>{t.cyl([0,1.4,0],3,3.8,4.6,"#f3e2c2",{n:8});for(let n of[-1,1])t.ball([n*1.7,2.2,3.1],1.05,"#ffffff",{d:1}),t.ball([n*1.6,2.2,3.9],.6,"#3a1020",{d:1}),t.box([n*1.8,3.7,3.5],[2.2,.6,.7],"#8a4a2a",{r:[0,0,n*.35]});t.box([0,.2,3.5],[2.6,.9,.7],"#5a1626",{b:.2});for(let n of[-1,1])t.cone([n*.7,.4,3.9],.35,.9,"#fff",{n:4,r:[Math.PI,0,0]})}),i.part("head","torso",[0,3.4,0],t=>{t.ball([0,2.6,0],6,"#c8324a",{d:2,s:[1.15,.78,1.15]}),t.cyl([0,.4,0],6.2,5,1.4,"#f6c8a0",{n:12});for(let n=0;n<13;n++){let s=e()*Math.PI*2,r=.25+e()*1.05;t.ball([Math.cos(s)*6.5*Math.cos(r),2.6+4.6*Math.sin(r),Math.sin(s)*6.5*Math.cos(r)],.7+e()*.8,n%3?"#ffd9a0":"#ffae3a",{d:1,...n%3?{}:{e:1.5}})}t.cyl([0,8,0],.5,.9,2.4,"#7a2436"),t.ball([0,9.8,0],1.1,"#ffb03a",{e:2.1,d:1})}),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([t,n],s)=>i.part("l"+s,"hips",[t*2,0,n*2],r=>{r.cyl([0,-2,0],1,1.3,4.4,"#e9d3ae",{n:6}),r.ball([0,-4.2,n*.3],1.6,"#c8324a",{d:1,s:[1,.6,1.2]})})),i.done()});function bd(i){let e=new Xt(1),t=i?"#2b0d1c":"#2a2230",n=i?"#5c1236":"#443a50",s=i?"#ff2f6d":"#ff2222";e.part("hips",null,[0,9,0],r=>{r.box([0,0,1],[7,5,7],t,{b:1.2}),r.box([0,2.4,1],[4.6,1.4,5],n)}),e.part("abd","hips",[0,1,-2.4],r=>{r.ball([0,2.4,-6.6],7,t,{d:1,s:[1,.86,1.15]}),r.ball([0,5.6,-6.8],4.6,n,{d:1,s:[1,.7,1.2]});for(let a=0;a<4;a++)r.box([0,8-a*.35,-4.4-a*2.1],[3.4-a*.5,.8,.9],s,{e:1.3});r.box([0,6,-12.6],[2,2.2,2],s,{e:.8});for(let a=0;a<14;a++){let o=Wt(a*7+2),c=o()*6.28;r.cone([ct(c)*6*o(),6+o()*2,-6.6+fs(c)*6],.3,2.4,"#6e5f80",{n:4,r:[o()-.5,0,o()-.5]})}if(i)for(let a=0;a<7;a++)r.cone([(a-3)*1.7,9.4-Math.abs(a-3)*.6,-6],.9,6-Math.abs(a-3),"#ff7aa6",{n:5,e:.5,r:[-.3,0,(a-3)*-.18]})}),e.part("head","hips",[0,.4,4.4],r=>{r.box([0,.4,2.2],[6.4,4.8,5],n,{b:1});for(let[a,o,c]of[[1.1,1.4,1.4],[2.6,1.9,1],[1.9,2.9,.8],[.6,2.9,.7]])for(let l of[-1,1])r.box([l*a,o,4.6],[c,c,.6],s,{e:2.4,b:.2});if(i){r.torus([0,3.8,1.6],3,.5,"#ffcf4a",{r:[On/2,0,0],e:.3});for(let a=0;a<7;a++){let o=a/7*6.28;r.cone([ct(o)*3,5.4,1.6+fs(o)*3],.6,3,"#ffcf4a",{n:4,e:.4})}}});for(let r of[-1,1])e.part("fang"+(r>0?"L":"R"),"head",[r*1.6,-1.2,4.4],a=>{a.box([0,-.6,.6],[1.6,2.4,1.6],t),a.cone([-r*.2,-2.6,.9],.7,3.2,i?"#ffd9e6":"#efe8d8",{r:[On,0,0],n:5})});for(let r=0;r<8;r++){let a=r<4?1:-1,o=r%4,c=(o-1.5)*.5;e.part("la"+r,"hips",[a*3,.4,3-o*1.7],l=>{l.beam([0,0,0],[a*7.4,5.4,0],1.5,n),l.ball([a*7.4,5.4,0],1.2,t,{d:0}),l.box([a*3.6,3.4,0],[2.4,.6,1.7],s,{e:.4,r:[0,0,a*.63]})}),e.part("lb"+r,"la"+r,[a*7.4,5.4,0],l=>{l.beam([0,0,0],[a*5,-10,0],1.1,t),l.beam([a*5,-10,0],[a*6,-14,0],.6,"#6e5f80")})}return e.done()}cn("spider",()=>bd(!1));cn("queen",()=>bd(!0));function Ul(i){let e=new Xt(i.sc||1);e.part("hips",null,[0,i.h,0],s=>i.body(s)),e.part("head","hips",i.hp,s=>i.head(s)),e.part("tail","hips",i.tp||[0,2,-7],s=>i.tail&&i.tail(s));let t=i.legs||[[2.4,5],[2.4,-5]],n=0;for(let[s,r]of t)for(let a of[-1,1])e.part("l"+n++,"hips",[a*s,i.ly??-1,r],o=>i.leg(o,a,r>0));return e.done()}cn("wolf",()=>Ul({h:8,hp:[0,2.4,6.4],tp:[0,2,-6.4],ly:-.6,legs:[[2,4.6],[2,-4.6]],body:i=>{i.box([0,.6,3],[6.4,6.6,7],"#b9c8d6",{b:1.2}),i.box([0,.4,-3],[5,5,7.6],"#8ea2b5",{b:1});for(let e=0;e<8;e++)i.cone([(e%2?1:-1)*1,4+e%3*.3,5-e*1.5],1,3,"#e4eff8",{n:4,r:[-.7,0,0]})},head:i=>{i.box([0,.8,1.6],[5.4,5,5],"#c9d6e2",{b:.9}),i.box([0,-.4,5],[2.8,2.4,4],"#e4eff8"),i.box([0,.6,6.9],[1.3,1,.6],"#1b1e27");for(let e of[-1,1])i.box([e*1.4,1.4,4.1],[1.2,.8,.4],"#35d8ff",{e:2.3,b:.1}),i.cone([e*1.8,4.2,1],1.1,3.2,"#8ea2b5",{n:4}),i.box([e*.9,-1.7,6],[.4,1.4,.4],"#ffffff")},tail:i=>{i.box([0,.4,-3],[2.4,2.4,6.6],"#b9c8d6",{r:[.4,0,0],b:.8})},leg:(i,e)=>{i.box([0,-2,0],[2.1,5,2.6],"#8ea2b5"),i.box([0,-5.4,.1],[1.6,3.4,1.8],"#b9c8d6"),i.box([0,-7,.6],[2,1.1,2.8],"#e4eff8")}}));cn("cow",()=>Ul({h:12,hp:[0,3,8],tp:[0,4,-8],ly:-2,legs:[[3,5.6],[3,-5.6]],body:i=>{i.box([0,1.4,0],[9.4,9,16],"#5b3a26",{b:1.3}),i.box([2.6,3,3],[4.6,6.2,6],"#f3ede2",{b:1}),i.box([-3,1,-4],[4,6,5.4],"#f3ede2",{b:1}),i.box([0,-3.4,-4],[4,1.6,4],"#f0a8a8")},head:i=>{i.box([0,1,2.4],[6.4,6.6,6],"#6b462f",{b:.9}),i.box([0,-1,5.8],[5.2,3.4,2],"#f0c4b4"),i.box([0,2.6,5.3],[2.2,4,.6],"#f3ede2");for(let e of[-1,1])i.box([e*2.6,2,5.2],[1.1,1.3,.5],"#15110e"),i.box([e*4.2,2.6,1.4],[2.6,1.4,.8],"#5b3a26"),i.cone([e*2.8,5.4,2],.7,3.2,"#efe6cf",{r:[0,0,-e*.5],n:5}),i.box([e*1.2,-1,6.9],[.6,.8,.2],"#8f4d46")},tail:i=>{i.box([0,-3,-.6],[.9,7,.9],"#5b3a26",{r:[.2,0,0]}),i.box([0,-6.6,-1.4],[1.6,2,1.6],"#2c1b12")},leg:i=>{i.box([0,-3.6,0],[3,7.6,3.2],"#5b3a26"),i.box([0,-8.6,0],[2.8,3,3],"#f3ede2"),i.box([0,-9.6,0],[3,1.2,3.3],"#2c1b12")}}));cn("pig",()=>Ul({h:8,hp:[0,1.4,6.6],tp:[0,2,-6.8],ly:-1.6,legs:[[2.4,4.4],[2.4,-4.4]],body:i=>{i.box([0,1,0],[8,7.4,13.4],"#f2a3a8",{b:1.5}),i.box([0,4.6,0],[4,.8,10],"#e88b93")},head:i=>{i.box([0,1,2],[6.6,6,5.6],"#f7b3b7",{b:1.1}),i.box([0,-.2,5.4],[3.4,2.6,1.6],"#ea8a92");for(let e of[-1,1])i.box([e*.8,-.2,6.3],[.7,.9,.2],"#a3545c"),i.box([e*2.3,1.9,4.9],[1,1.1,.4],"#15110e"),i.box([e*2.6,4.4,2],[2.2,2.4,.9],"#e88b93",{r:[.4,0,-e*.3]})},tail:i=>i.torus([0,1,-.8],1,.35,"#ea8a92",{r:[0,On/2,0]}),leg:i=>{i.box([0,-3,0],[2.8,5.6,3],"#f2a3a8"),i.box([0,-5.8,0],[2.9,1.2,3.1],"#8f4d46")}}));cn("sheep",()=>Ul({h:10,hp:[0,3,6.4],tp:[0,2.6,-7],ly:-2,legs:[[2.4,4.4],[2.4,-4.4]],body:i=>{i.box([0,1.4,0],[9,8.4,13],"#f1efe8",{b:1.8});let e=Wt(5);for(let t=0;t<46;t++){let n=e()*6.28,s=(e()-.5)*12;i.ball([ct(n)*4.4,1.6+fs(n)*4,s],1.7+e()*.8,e()<.5?"#ffffff":"#e6e2d6",{d:0})}},head:i=>{i.box([0,.6,2.4],[4.8,5.4,5.4],"#3a3431",{b:.9}),i.ball([0,3.6,1.4],2.8,"#ffffff",{d:1});for(let e of[-1,1])i.box([e*1.9,1.4,4.9],[1.1,1.1,.5],"#f5d36a",{e:.3}),i.box([e*1.9,1.4,5.15],[.4,.9,.2],"#111"),i.box([e*3.4,1.6,1.6],[2.4,1.2,1],"#3a3431",{r:[0,0,-e*.3]})},tail:i=>i.ball([0,0,-.4],1.7,"#ffffff",{d:0}),leg:i=>{i.box([0,-2,0],[2.8,3.4,3],"#f1efe8"),i.box([0,-5.4,0],[1.9,5.4,2.1],"#3a3431")}}));cn("chicken",()=>{let i=new Xt(1);return i.part("hips",null,[0,5.6,0],e=>{e.box([0,1,0],[5,4.6,6.6],"#ffffff",{b:1.2});for(let t=0;t<4;t++)e.box([(t-1.5)*1,3.2,-4],[.9,3.6,1.2],t%2?"#fff":"#e9e4da",{r:[-.6,0,(t-1.5)*-.2]});e.box([0,.6,3],[4,3.4,1.6],"#f6f2ea",{b:.7})}),i.part("head","hips",[0,3,2.8],e=>{e.box([0,2,.4],[2.8,4.4,3],"#ffffff",{b:.6}),e.box([0,2.4,2.4],[1.6,1,1.6],"#ffab2e"),e.box([0,1.1,2.1],[1,1.6,.8],"#e23a3a");for(let t=0;t<3;t++)e.box([0,4.6+(t===1?.4:0),1-t*1.1],[.7,1.6,.9],"#e23a3a");for(let t of[-1,1])e.box([t*1.4,2.9,1.2],[.3,.7,.7],"#15110e")}),i.part("wL","hips",[2.6,2.4,.4],e=>e.box([.3,-1.4,0],[.8,3.4,5],"#efeae0")),i.part("wR","hips",[-2.6,2.4,.4],e=>e.box([-.3,-1.4,0],[.8,3.4,5],"#efeae0")),i.part("l0","hips",[-1.2,-1,0],e=>{e.box([0,-2.2,0],[.6,4.4,.6],"#ffab2e"),e.box([0,-4.4,.8],[2,.5,2.6],"#ffab2e")}),i.part("l1","hips",[1.2,-1,0],e=>{e.box([0,-2.2,0],[.6,4.4,.6],"#ffab2e"),e.box([0,-4.4,.8],[2,.5,2.6],"#ffab2e")}),i.done()});cn("slime",()=>{let i=new Xt(1);return i.part("hips",null,[0,0,0],e=>{e.box([0,6,0],[12,12,12],"#49d6a4",{b:2.4,g:.4}),e.box([0,6,0],[12.4,5,12.4],"#7df5cb",{b:1}),e.box([0,12.2,0],[6,.8,6],"#b6ffe4",{b:.3});for(let t of[-1,1])e.box([t*2.6,7.4,6.1],[2.4,3,.7],"#0c3b2d"),e.box([t*2.3,8,6.5],[.9,.9,.3],"#ffffff",{e:1});e.box([0,4.4,6.2],[4,1.1,.6],"#0c3b2d")}),i.done()});cn("moonling",()=>{let i=new Xt(1);i.part("hips",null,[0,8,0],e=>{e.box([0,0,0],[5,4,4],"#8d86a8",{b:1})}),i.part("torso","hips",[0,1.4,0],e=>{e.box([0,2.6,0],[6,5.4,4.6],"#a9a2c6",{b:1.2}),e.box([0,2.8,2.4],[2,2.6,.5],"#ff2233",{e:1})}),i.part("head","torso",[0,5,.4],e=>{e.ball([0,4.6,0],5.8,"#d9d4e8",{d:2});for(let[t,n,s,r]of[[-3,8,2,1.2],[3.4,7,-2.6,1.6],[-2,3,-5,1.5],[4.6,3.4,2,1]])e.ball([t,n,s],r,"#a39cbd",{d:1});for(let t of[-1,1])e.box([t*2,5.6,4.7],[2.2,1.5,1],"#ff1522",{e:2.6,r:[0,0,t*.4]}),e.box([t*2.1,7,4.6],[3,.9,1.2],"#8d86a8",{r:[0,0,t*.45]});e.box([0,2.6,4.8],[5.4,1.4,1],"#1a0508");for(let t=0;t<6;t++)e.cone([-2.4+t*.95,2.9,5.3],.45,1.3,"#ffffff",{r:[On,0,0],n:4}),e.cone([-2+t*.8,2.1,5.3],.4,1.1,"#ffffff",{n:4})});for(let e of[1,-1]){let t=e>0?"R":"L",n=-e;i.part("arm"+t,"torso",[n*3.4,4.4,0],s=>{s.box([n*.3,-2.6,0],[1.8,6,1.9],"#8d86a8")}),i.part("fore"+t,"arm"+t,[n*.3,-5.4,0],s=>{s.box([0,-2.4,0],[1.6,5.4,1.6],"#a9a2c6");for(let r=0;r<3;r++)s.cone([(r-1)*.9,-6.2,.4],.45,3.2,"#f4f0ff",{r:[On,0,0],n:4,e:.2})}),i.part("leg"+t,"hips",[n*1.5,-1,0],s=>{s.box([0,-2,0],[2,4.6,2.2],"#8d86a8")}),i.part("shin"+t,"leg"+t,[0,-4,0],s=>{s.box([0,-1.4,0],[1.7,3.4,1.8],"#a9a2c6"),s.box([0,-3,.8],[2.4,1.2,3.6],"#6f688c")})}return i.done()});cn("imp",()=>aa({sc:.85,skin:"#5a2320",sk2:"#3a1614",cloth:"#5a2320",pant:"#2c1110",torso:i=>{i.box([0,5,0],[7.4,9,4.6],"#4a1d1a",{t:1.2});for(let e=0;e<4;e++)i.box([e%2?1.6:-1.6,2.4+e*1.8,2.6],[2.6,.7,.5],"#ff7a1a",{e:1.7,r:[0,0,e%2?.4:-.4]});for(let e=0;e<4;e++)i.cone([0,2+e*2.4,-3],.9,3,"#2a1210",{r:[-1.4,0,0],n:4})},head:i=>{i.box([0,4,0],[7,6.6,6.6],"#6b2a25",{b:.9}),Nl(i,1.7,4.4,3.4,1.8,1.2,"#ffc21a",2.4);for(let e of[-1,1])i.beam([e*2.8,7,0],[e*5,10,1],1.4,"#2a1210"),i.beam([e*5,10,1],[e*4,13,2.4],.9,"#ff7a1a",{e:.8});for(let e=0;e<5;e++)i.cone([-2+e,1.6,3.5],.4,1.2,"#fff3d0",{r:[On,0,0],n:4})}}));cn("dummy",()=>{let i=new Xt(1);return i.part("hips",null,[0,0,0],e=>{e.box([0,8,0],[2,16,2],"#6b4426"),e.box([0,16,0],[14,2,2],"#6b4426"),e.box([0,14,0],[7.6,10,5.4],"#e0b13a",{b:1}),e.box([0,22,0],[6.4,6.4,6.4],"#e8c674",{b:1});for(let t=0;t<3;t++)e.torus([0,14,2.9],3-t,.35,t%2?"#fff":"#c0392b")}),i.done()});var Dy={zombie:{n:"Zombi",hp:32,dmg:5,spd:2.5,xp:14,w:.35,h:1.9,ai:"melee",night:1,lvl:1,drop:[["bone",.5],["raw_iron",.12],["bandage",.12],["gold_coin",.9,3]]},skeleton:{n:"\u0130skelet Ok\xE7u",hp:26,dmg:5,spd:2.7,xp:18,w:.35,h:1.95,ai:"ranged",shot:"arrow",night:1,lvl:2,drop:[["bone",.9,2],["arrow",.7,4],["gold_coin",.9,4]]},spider:{n:"Ma\u011Fara \xD6r\xFCmce\u011Fi",hp:24,dmg:4,spd:3.6,xp:15,w:.7,h:1,ai:"leap",night:1,lvl:1,drop:[["string",.9,2],["spider_eye",.3],["gold_coin",.8,3]]},puffer:{n:"Patlanga\xE7",hp:24,dmg:26,spd:2.6,xp:22,w:.35,h:1.6,ai:"bomb",night:1,lvl:3,drop:[["gunpowder",.9,2],["gold_coin",.9,4]]},mummy:{n:"Lahit Bek\xE7isi",hp:46,dmg:7,spd:2.2,xp:28,w:.4,h:2.1,ai:"melee",lvl:5,biome:["desert"],drop:[["raw_gold",.3],["bandage",.6,2],["gold_coin",1,7]]},wraith:{n:"Buz Hortla\u011F\u0131",hp:40,dmg:6,spd:2.8,xp:28,w:.4,h:2,ai:"ranged",shot:"ice",lvl:5,biome:["snow"],drop:[["crystal",.5],["frost_core",.12],["gold_coin",1,7]]},wolf:{n:"Ayaz Kurdu",hp:30,dmg:6,spd:4.6,xp:20,w:.45,h:1,ai:"leap",lvl:4,biome:["snow","mountain"],drop:[["leather",.8,2],["gold_coin",.6,4]]},slime:{n:"J\xF6le",hp:22,dmg:3,spd:2.2,xp:10,w:.45,h:.8,ai:"hop",lvl:1,biome:["rain","meadow","crystal"],drop:[["slime_ball",.9,2],["gold_coin",.6,2]]},imp:{n:"Kor \u0130blisi",hp:44,dmg:8,spd:3.4,xp:34,w:.35,h:1.7,ai:"ranged",shot:"fire",lvl:7,biome:["ash"],drop:[["ember",.6],["coal",.5,3],["gold_coin",1,9]]},moonling:{n:"Ay Yavrusu",hp:38,dmg:7,spd:4,xp:34,w:.35,h:1.5,ai:"leap",lvl:6,moon:1,drop:[["moon_shard",.3],["gold_coin",1,9]]},cow:{n:"\u0130nek",hp:16,spd:1.3,xp:4,w:.5,h:1.4,ai:"passive",lvl:1,biome:["meadow","forest","autumn"],drop:[["raw_beef",1,2],["leather",.7]]},pig:{n:"Domuz",hp:14,spd:1.4,xp:4,w:.45,h:1,ai:"passive",lvl:1,biome:["meadow","forest","rain"],drop:[["raw_beef",1,2]]},sheep:{n:"Koyun",hp:14,spd:1.3,xp:4,w:.45,h:1.2,ai:"passive",lvl:1,biome:["meadow","cherry","mountain","snow"],drop:[["wool_white",1],["raw_beef",.7]]},chicken:{n:"Tavuk",hp:8,spd:1.6,xp:3,w:.25,h:.8,ai:"passive",lvl:1,biome:["meadow","cherry","autumn","rain"],drop:[["feather",1,2],["raw_chicken",1]]},dummy:{n:"Talim Kuklas\u0131",hp:9999,spd:0,xp:0,w:.4,h:1.6,ai:"static",lvl:1,drop:[]}},_d={};function Ch(i){return _d[i]||(_d[i]=vd[i]())}function Ny(i){let e=Ch(i).make(ln());return e.k=i,e.st={t:Math.random()*9,w:0,sp:0,atk:-1,hurt:0,hop:0,fuse:0},e}function yd(i,e,t){let n=i.st,s=i.b;n.t+=e,n.sp+=(t.speed-n.sp)*Math.min(1,e*10);let r=i.k,a=n.t;n.w+=n.sp*e*(r==="chicken"?5:r==="cow"?2.6:3.2);let o=n.w,c=Math.min(1,n.sp/2.2);n.atk>=0&&(n.atk+=e/(t.atkDur||.55),n.atk>=1&&(n.atk=-1));let l=n.atk>=0?n.atk<.45?-ct(n.atk/.45*On/2):Math.cos((n.atk-.45)/.55*On/2)*1:0,h=n.atk>=.4?Math.max(0,1-(n.atk-.4)/.6):0;n.hurt>0&&(n.hurt-=e*4);let f=Math.max(0,n.hurt);if(r==="slime"){let p=t.ground===!1?1.18:1-.12*Math.abs(ct(a*3))-h*.2;i.mesh.scale.set(i.scale/Math.sqrt(p),i.scale*p,i.scale/Math.sqrt(p));return}if(r==="spider"||r==="queen"){for(let p=0;p<8;p++){let x=p<4?1:-1,m=p%4,g=o*2.6+(p+(p>3?1:0))%2*On,_=Math.max(0,ct(g))*c;s["la"+p].rotation.set(0,x*((m-1.5)*.42)+x*fs(g)*.32*c,x*(_*.4+ct(a*2+p)*.02+(m===0?h*.8:0))),s["lb"+p].rotation.z=-x*_*.35}s.hips.position.y=9+ct(o*5)*.35*c+h*2,s.hips.rotation.x=-h*.35-f*.2,s.abd.rotation.x=ct(a*2.2)*.05,s.head.rotation.x=-l*.4,s.fangL.rotation.z=.2+ct(a*4)*.08+h*.4,s.fangR.rotation.z=-s.fangL.rotation.z;return}if(s.l0){let p=r==="puffer"?.7:.75;for(let x=0;x<4;x++)s["l"+x]&&(s["l"+x].rotation.x=ct(o*2.2+(x===0||x===3?0:On))*p*c);if(s.head.rotation.x=(t.pitch||0)+(t.graze?1:0)*.9+ct(a*1.4)*.04-l*.5-f*.4,s.head.rotation.y=t.headYaw||0,s.tail&&s.tail.rotation.set(ct(a*2)*.08,ct(a*(r==="wolf"?7:2.4))*.3,0),s.wL){let x=t.ground===!1?ct(a*30)*1.1+1.1:h;s.wL.rotation.z=x,s.wR.rotation.z=-x}if(s.hips.rotation.x=-l*.18,r==="puffer"){let x=1+n.fuse*.28*(1+ct(a*40)*.18);i.mesh.scale.setScalar(i.scale*x)}return}if(!s.armR)return;let u=ct(o*2)*.7*c;s.hips.rotation.x=0,s.hips.position.y=s.hips.userData.r[1]+Math.abs(ct(o*2))*.5*c,s.legR.rotation.x=u,s.legL.rotation.x=-u,s.shinR.rotation.x=Math.max(0,-fs(o*2))*.7*c,s.shinL.rotation.x=Math.max(0,fs(o*2))*.7*c,s.torso.rotation.set(.1*c+(r==="zombie"?.12:0)+l*.25-f*.4,ct(o*2)*.14*c+(r==="zombie"?ct(a*1.3)*.06:0),r==="zombie"?ct(a*.9)*.05:0),s.head.rotation.set((t.pitch||0)-f*.35,t.headYaw||0,r==="zombie"?ct(a*1.1)*.16:0),s.jaw&&(s.jaw.rotation.x=.12+Math.abs(ct(a*1.7))*.12+Math.max(0,l)*.5);let d=r==="zombie"||r==="mummy"?-1.35:r==="moonling"?-.5:0;t.aim?(s.armL.rotation.set(-1.5,.5,0),s.armR.rotation.set(-1.4,.2,0),s.foreR.rotation.x=-1.4,s.foreL.rotation.x=0,s.torso.rotation.y-=.5,s.head.rotation.y+=.5):(s.armR.rotation.set(d-u*.5+ct(a*1.6)*.06-l*1.5*(l<0?-1:-.6),0,-.1-(r==="wraith"?.4+ct(a*2)*.1:0)),s.armL.rotation.set(d+u*.5+ct(a*1.6+1)*.06-l*1.2*(l<0?-1:-.6),0,.1+(r==="wraith"?.4+ct(a*2)*.1:0)),s.foreR.rotation.x=s.foreL.rotation.x=-.25-(r==="moonling"?.5:0)),r==="wraith"&&(s.hips.position.y+=2+ct(a*2.4)*1.2)}var Me=Math.sin,ot=Math.cos,rt=Math.PI,Fh=(i,e,t)=>new U(i,e,t),zy={storm:{n:"Karabora",t:"F\u0131rt\u0131nalar\u0131n Efendisi",hp:5200,lvl:25,xp:2600,col:"#2fe6c0",w:9,h:26,music:"boss_storm",drop:[["storm_core",1],["storm_blade",1],["storm_brick",1,32],["diamond",1,8],["gold_coin",1,900]]},moon:{n:"Ay Canavar\u0131",t:"Gecenin Di\u015Fleri",hp:4200,lvl:22,xp:2200,col:"#ff2b3d",w:12,h:24,music:"boss_moon",drop:[["moon_fang",1],["moon_shard",1,14],["eagle_wings",.6],["gold_coin",1,700]]},dragon:{n:"Ayazkanat",t:"K\u0131\u015F\u0131n Son Ejderi",hp:3e3,lvl:16,xp:1500,col:"#58d8ff",w:4,h:6,music:"boss_beast",drop:[["frost_core",1,3],["frost_bow",1],["diamond",1,5],["gold_coin",1,480]]},worm:{n:"Kum Yutan",t:"\xC7\xF6l\xFCn Midesi",hp:2400,lvl:12,xp:1100,col:"#ffb52e",w:3.4,h:7,music:"boss_beast",drop:[["worm_tooth",1,3],["sun_spear",1],["gold_ingot",1,10],["gold_coin",1,360]]},spider:{n:"A\u011F Ana",t:"Sekiz G\xF6zl\xFC Krali\xE7e",hp:1700,lvl:8,xp:800,col:"#ff2f6d",w:3.6,h:4.4,music:"boss_beast",drop:[["queen_silk",1,3],["venom_dagger",1],["ruby",1,5],["gold_coin",1,240]]},golem:{n:"Kor Dev",t:"Yanarda\u011F\u0131n Kalbi",hp:3400,lvl:18,xp:1700,col:"#ff6a1a",w:3,h:9,music:"boss_storm",drop:[["ember",1,5],["magma_hammer",1],["ruby",1,8],["gold_coin",1,540]]}},Ph=null,Bl=9;function M_(){if(Ph)return Ph;let i=new Xt(5.2),e=Wt(777),t=["#2c3a52","#3a4c69","#4d6285","#6b83a6"],n="#b9772f",s="#e0a34c",r="#6d4219",a="#2fe6c0",o="#d6fff4",c=()=>t[e()*t.length|0];i.part("hips",null,[0,34,0],()=>{});for(let l=0;l<Bl;l++){let h=l/(Bl-1),f=2.4+Math.pow(h,1.35)*11.5,u=-31+l*3.7;i.part("ring"+l,"hips",[0,u,0],d=>{let p=Math.round(9+f*1.5);for(let m=0;m<p;m++){let g=m/p*Et+e()*.3,_=2.6+f*.24*(.7+e()*.6);d.box([ot(g)*f,(e()-.5)*2.4,Me(g)*f],[_*1.7,2.6+e()*1.8,_*.8],c(),{b:.5,r:[(e()-.5)*.25,-g+rt/2,.16+(e()-.5)*.2]})}d.cyl([0,0,0],f*.82,f*.7,4,"#1c2638",{n:10});let x=l*2.4%Et;for(let m=0;m<3;m++){let g=x+m*.24;d.box([ot(g)*(f+.9),m*.5-.5,Me(g)*(f+.9)],[f*.26,.7,.6],a,{e:1.7,b:.1,r:[0,-g+rt/2,.2]})}})}i.part("chest","hips",[0,2,0],l=>{l.ball([0,3,0],12,"#1c2638",{d:1,s:[1.15,.75,.8]});for(let h=0;h<46;h++){let f=e()*Et,u=-3+e()*9;l.box([ot(f)*12.5,u,Me(f)*8.6],[5,3.4,4],c(),{b:.6,r:[e()*.3,-f,e()*.3]})}l.box([0,3.4,9.4],[15,10,2.4],n,{b:1}),l.box([0,8.6,9.6],[18,2,3],s,{b:.6});for(let h of[-1,1]){l.box([h*6.2,3,10.9],[1.5,8.6,1],s),l.box([h*3.6,-2.6,10.4],[5,1.6,1.6],r,{r:[0,0,h*.35]});for(let f=0;f<3;f++)l.box([h*(13.6+f*1.5),8.6-f*2.5,0],[8-f,2.6,12-f*1.6],f%2?r:n,{b:.9,r:[0,0,-h*(.24+f*.2)]});l.cone([h*15.5,13.5,-1],2.2,8,s,{n:5,r:[0,0,-h*.45]})}l.torus&&l.torus([0,3.4,10.8],3.7,.7,s),l.ball([0,3.4,10.4],2.9,a,{e:2,d:1,s:[1,1,.45]}),l.ball([0,3.4,11.4],1.3,o,{e:2.6,d:1,s:[1,1,.4]})}),i.part("neckC","chest",[0,9,3],l=>{for(let h=0;h<4;h++)l.cyl([0,h*1.7,0],4.2-h*.3,4.6-h*.3,1.5,h%2?"#1c2638":"#3a4c69",{n:8})}),i.part("headC","neckC",[0,7,1],l=>{l.box([0,5,0],[11,11,10],"#24304a",{b:1.6}),l.box([0,6,5],[12.4,11.4,2.2],n,{b:1.2}),l.box([0,11.6,3.6],[13.6,2.6,5],s,{b:.8});for(let h of[-1,1]){l.box([h*3.3,7.2,6.4],[5,1.6,.8],"#07131a",{r:[0,0,h*.32]}),l.box([h*3.3,7.2,6.9],[4.2,.9,.5],a,{e:2.5,b:.1,r:[0,0,h*.32]}),l.box([h*3.4,9,6.6],[6,1.4,1.6],r,{r:[0,0,h*.36]}),l.box([h*5.4,3,5.6],[2.2,6.4,2.4],s,{r:[0,0,-h*.18]});for(let f=0;f<5;f++)l.cone([h*(6+f*1.7),11.5+f*1.1,-1-f*.7],1.5-f*.12,9-f*.7,f%2?s:r,{n:4,r:[-.2,0,-h*(.35+f*.26)]});l.box([h*6.6,7.6,0],[1.2,1.2,7],a,{e:1.2})}l.cone([0,3.6,8.6],2.5,7,s,{n:4,r:[rt-.95,0,0]}),l.box([0,6.2,7],[1.6,4.4,1.6],s,{b:.4}),l.cone([0,17.5,.5],1.8,10,n,{n:4,r:[-.12,0,0]}),l.ball([0,12,5.6],1.2,a,{e:2.4,d:1})}),i.part("jawC","headC",[0,.6,2],l=>{l.box([0,-1.6,2.6],[8.4,3,4.4],r,{b:.8}),l.box([0,-2,5],[3.4,3.6,1.6],n);for(let h=0;h<5;h++)l.cone([(h-2)*1.7,-4.6,3.6],1,5+h%2*2-Math.abs(h-2),"#6b83a6",{n:4,r:[rt,0,0]})});for(let[l,h]of[["L",1],["R",-1]]){i.part("head"+l,"hips",[h*27,-2,9],f=>{f.box([0,0,0],[9,4,9],"#3a4c69",{b:1}),f.box([0,2.4,-.6],[9.8,1.8,7],n,{b:.6}),f.box([0,3.6,-.6],[4,1,4],s),f.ball([0,-2.4,.4],2.4,a,{e:2.2,d:1,s:[1,.5,1]}),f.cyl([0,.4,-6],4.4,5.2,4,n,{n:8,r:[rt/2,0,0]}),f.cyl([0,.4,-8.6],5.6,5,1.4,s,{n:8,r:[rt/2,0,0]});for(let u=0;u<12;u++){let d=u/12*Et;f.box([ot(d)*(4-u*.1),Me(d)*4,-11-e()*5],[2.8,2.8,4],c(),{r:[e(),e(),e()]})}});for(let f=0;f<5;f++){let u=f===4,d=u?-h*5:(f-1.5)*2.5,p=u?0:4.6;i.part(`f${l}${f}`,"head"+l,[d,0,p],x=>{x.box([0,0,2.2],[2,2.6,4.8],f%2?"#4d6285":"#3a4c69",{b:.5}),x.box([0,.9,2.2],[2.3,1.1,2.6],n)}),i.part(`g${l}${f}`,`f${l}${f}`,[0,0,4.4],x=>{x.box([0,-.1,1.8],[1.7,2.1,4],"#3a4c69",{b:.4}),x.cone([0,-.2,4.9],1,3.4,s,{n:4,r:[rt/2,0,0]})})}}return Ph=i.done()}function S_(){let i=M_().make(ln());i.k="storm",i.st={t:0};let e=new Fn;e.box([0,0,0],[1,1,1],"#ffffff",{b:.1});let t=96,n=new Fi(e.build(),ln(),t),s=Wt(5),r=["#6b83a6","#8fa6c4","#4d6285"];i.deb=[];for(let a=0;a<t;a++){let o=a<14;n.setColorAt(a,new Ae(o?"#e0a34c":r[s()*3|0])),i.deb.push(o?{run:1,a:a/14*Et}:{a:s()*Et,h:s(),s:.5+s()*1.1,v:1+s()*1.4,r:s()*9})}return n.frustumCulled=!1,i.root.add(n),i.im=n,i.im.material.userData.u.uGlow.value=0,i.beams=["C","L","R"].map(()=>{let a=w_("#5affdc");return a.visible=!1,i.root.add(a),a}),i}function w_(i){let e=new ht(new It(.35,1,1,20,1,!0).translate(0,.5,0),new mt({transparent:!0,depthWrite:!1,side:Qt,blending:Gi,uniforms:{t:{value:0},c:{value:new Ae(i)},o:{value:1}},vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 n,v;uniform float t,o;uniform vec3 c;void main(){float r=pow(abs(dot(normalize(n),normalize(v))),1.3);float s=.55+.45*sin(u.y*60.-t*14.+sin(u.x*12.566+t*3.)*2.);gl_FragColor=vec4(c*(1.2+s)*r,r*o*(.35+.4*s));}"}));return e.frustumCulled=!1,e}var oa=Fh(),T_=Fh(),Md=new He,Sd=new an,Ih=new pn,Fl=Fh();function E_(i,e,t){let n=i.st,s=i.b;n.t+=e;let r=n.t,a=t.phase||0,o=1+a*.45,c=t.roar||0;s.hips.position.y=34+Me(r*.7)*2.4,s.hips.rotation.set(Me(r*.45)*.05,Me(r*.3)*.07,ot(r*.5)*.045),n.w=(n.w||0)+e*o*(1+c*.8);for(let u=0;u<Bl;u++){let d=s["ring"+u],p=1-u/(Bl-1);d.rotation.y=-n.w*(1.3+p*2.6),d.position.x=Me(r*1.1*o+u*.75)*p*5,d.position.z=ot(r*.9*o+u*.75)*p*4;let x=1+Me(r*2.2+u)*.05;d.scale.set(x,1,x)}s.chest.rotation.set(-c*.18+Me(r*.8)*.03,Me(r*.5)*.08,0),s.neckC.rotation.set(.1+Me(r*.9)*.06,Me(r*.6)*.12,Me(r*.7)*.05),s.headC.rotation.set((t.pitch||.35)*.7+Me(r*1.1)*.05-c*.35,(t.headYaw||0)+Me(r*.7)*.1,0),s.jawC.rotation.x=.05+Math.abs(Me(r*1.2))*.08+c*.55+(t.beam&&t.beam[0]?.35:0);let l=t.slam>=0?t.slam%2:-1,h=t.slamT||0;["L","R"].forEach((u,d)=>{let p=d?-1:1,x=s["head"+u],m=t.beam&&t.beam[d+1],g=l===d?h:0;x.position.set(p*(27+Me(r*.8+d*2)*2-g*6),-2+Me(r*1.15+d*2.4)*3+(m?7:0)-g*(g>0?26:20),9+ot(r*.9+d)*3+Math.max(0,g)*9),x.rotation.set((m?-.5:.25)+g*.6+Me(r+d)*.1,-p*.3+Me(r*.6+d)*.12,p*(.2+Me(r*.9+d)*.1));let _=m?-.15:.3+.25*Me(r*1.4+d)+Math.max(0,g)*.5;for(let w=0;w<5;w++)s["f"+u+w].rotation.set(_+Me(r*1.7+w*.6)*.1,w===4?-p*.9:(w-1.5)*.1,0),s["g"+u+w].rotation.x=_*1.3});let f=i.scale||5.2/16;for(let u=0;u<i.deb.length;u++){let d=i.deb[u];if(d.run){let p=d.a+r*.35*o,x=5.4;oa.set(ot(p)*x,34*f+8.6+Me(p)*x+Me(r*.7)*.7,-1.6),Ih.set(0,0,p),Fl.set(.55,1.25,.3)}else{d.a-=e*d.v*o;let p=1.4+Math.pow(d.h,1.35)*5.2;oa.set(ot(d.a)*p,.8+d.h*11+Me(r+d.r)*.4,Me(d.a)*p),Ih.set(0,-d.a+rt/2,0),Fl.set(d.s*1.7,d.s*.5,d.s*.7)}Sd.setFromEuler(Ih),Md.compose(oa,Sd,Fl),i.im.setMatrixAt(u,Md)}i.im.instanceMatrix.needsUpdate=!0,i.root.updateMatrixWorld(!0),["C","L","R"].forEach((u,d)=>{let p=i.beams[d],x=t.beam&&t.beam[d];p.visible=!!x,x&&(s["head"+u].localToWorld(oa.set(0,u==="C"?5:-3,u==="C"?9:0)),A_(p,oa,T_.set(x[0],x[1],x[2]),i.root,x[3]||3,r))})}function A_(i,e,t,n,s,r){let a=n?n.worldToLocal(e.clone()):e.clone(),c=(n?n.worldToLocal(t.clone()):t.clone()).sub(a),l=c.length();i.position.copy(a),i.quaternion.setFromUnitVectors(Fl.set(0,1,0),c.normalize()),i.scale.set(s,l,s),i.material.uniforms.t.value=r}var Lh=null;function R_(){if(Lh)return Lh;let i=new Xi(42),e=60,t=[],n=Wt(9);for(let u=0;u<46;u++){let d=n()*2-1,p=n()*Et,x=Math.sqrt(1-d*d);t.push([x*ot(p),d,x*Me(p),.07+n()*n()*.26])}let s=(u,d,p)=>{let x=i.n3(u*2.2,d*2.2,p*2.2)*.035+i.n3(u*6,d*6,p*6)*.018+i.n3(u*15,d*15,p*15)*.007,m=0;for(let g of t){let _=Math.acos(Math.min(1,u*g[0]+d*g[1]+p*g[2]))/g[3];if(_<1.25){let w=_<1?-(1-_*_)*.05*(.5+g[3]*3)+Math.pow(_,8)*.022:.022*(1-(_-1)*4);x+=w,m+=_<1?-(1-_*.7)*.42:.16}}return[x,m]},r=-.17,a=u=>{let d=new Fn,p=112,x=u?26:62,m=[],g=[],_=u?Math.acos(r):0,w=u?rt:Math.acos(r);for(let y=0;y<=x;y++)for(let b=0;b<=p;b++){let M=b/p*Et,v=Math.max(0,ot(M)),S=_+(w-_)*y/x,R=0,A=S,D=ot(A),O=Me(A),L=O*Me(M),B=O*ot(M),[H,q]=s(L,D,B),V=u?y/x:1-y/x,$=Math.exp(-V*26)*.02*v,X=e*(1+H+$);m.push([L*X,D*X,B*X]);let j=.6+q*.5+i.n3(L*9,D*9,B*9)*.14,se=[j*.9,j*.88,j*.98],xe=Math.abs(i.n3(L*4.2,D*4.2,B*4.2)),ze=Math.exp(-V*7)*Math.max(0,v);ze>.12&&(se=[se[0]*(1+ze*.25),se[1]*(1-ze*.45),se[2]*(1-ze*.42)]),g.push(se,xe<.028?Math.max(0,(.028-xe)/.028)*(.35+.65*v):0)}for(let y=0;y<x;y++)for(let b=0;b<p;b++){let M=y*(p+1)+b,v=M+p+1;for(let[S,R,A]of[[M,v,M+1],[M+1,v,v+1]]){let D=m[S],O=m[R],L=m[A],B=O[0]-D[0],H=O[1]-D[1],q=O[2]-D[2],V=L[0]-D[0],$=L[1]-D[1],X=L[2]-D[2],j=H*X-q*$,se=q*V-B*X,xe=B*$-H*V,ze=Math.hypot(j,se,xe)||1;for(let K of[S,R,A]){let ue=m[K],ye=Math.hypot(...ue);d.p.push(...ue),d.n.push(j/ze*.55+ue[0]/ye*.45,se/ze*.55+ue[1]/ye*.45,xe/ze*.55+ue[2]/ye*.45);let Ce=g[K*2+1],de=g[K*2];d.c.push(de[0]*(1-Ce)+Ce*1,de[1]*(1-Ce)+Ce*.05,de[2]*(1-Ce)+Ce*.05),d.e.push(Ce*1.7)}}}return d},o=a(!1),c=a(!0),l=e*Math.sqrt(1-r*r),h=e*r,f=(u,d,p,x,m,g)=>{let _=Wt(m);for(let w=0;w<x;w++){let y=(w-(x-1)/2)/(x-1)*2.5,b=(w%3===1?1.55:1)*(1-Math.abs(y)*.18)*(.85+_()*.35),M=13*b,v=3.1*(.85+_()*.3),S=Me(y)*l*g,R=ot(y)*l*g;u.k++,u.geo(new yi(v,M,6,3),[S,d+p*M*.42,R],"#f6efdc",{r:[p<0?rt:0,y*(p<0?-1:1),0],e:.12,g:.5}),u.geo(new yi(v*1.25,M*.32,6),[S,d+p*M*.05,R],"#7c1420",{r:[p<0?rt:0,y,0],e:.15})}for(let w=0;w<x-2;w++){let y=(w-(x-3)/2)/(x-3)*2.2,b=7+_()*4,M=Me(y)*l*(g-.085),v=ot(y)*l*(g-.085);u.geo(new yi(2.1,b,5),[M,d+p*b*.45,v],"#d9c9a8",{r:[p<0?rt:0,y,0],e:.08})}};f(o,h,-1,15,3,.95),f(c,h,1,14,4,.9),o.geo(new Hs(l*.985,48),[0,h+.4,0],"#2a0308",{r:[rt/2,0,0],e:.5,g:0});for(let u=0;u<7;u++)o.torus([0,h+.2-u*.05,4+u],l*(.3+u*.09),1,u%2?"#5a0a14":"#7a101c",{r:[rt/2,0,0],m:30,n:4,e:.4});c.geo(new Hs(l*.985,48),[0,h-.4,0],"#360409",{r:[-rt/2,0,0],e:.55,g:0}),c.geo(new oi(16,18,10),[0,h-1,24],"#b3182a",{s:[1,.34,1.9],e:.55});for(let u of[-1,1]){let d=u*22,p=16,x=51.5;o.geo(new oi(12.4,20,14),[d,p,x-5],"#120205",{s:[1.18,.86,.62],r:[-.25,u*.4,-u*-.38]}),o.geo(new oi(9.6,20,14),[d,p-.4,x-1.6],"#ff0a14",{s:[1.12,.66,.6],r:[-.25,u*.4,u*.38],e:1.25,g:.35}),o.geo(new oi(5,14,10),[d-u*.6,p-.9,x+2.6],"#ff5a1a",{s:[.8,.95,.5],e:1.9,r:[-.2,u*.35,0]}),o.geo(new oi(4,12,8),[d-u*.8,p-1,x+4.2],"#100003",{s:[.34,1.12,.5],r:[-.2,u*.35,0]});for(let m=0;m<5;m++)o.ball([d+u*(-13+m*6.3),p+7.2+m*2.6,x+2.4-m*2.5],5.6-Math.abs(m-1.6)*.6,"#8b85a0",{d:1,s:[1.2,.72,.95],r:[0,0,u*.38]});for(let m=0;m<4;m++)o.ball([d+u*(-9+m*6),p-10.5+m*.8,x-.8-m*1.7],3.6,"#7d7793",{d:1,s:[1.3,.6,.8]});for(let m=0;m<3;m++)o.beam([d+u*(6+m*3),p-8-m*2,x-3-m*3],[d+u*(9+m*4),p-22-m*3,x-5-m*5],.9,"#ff1a2a",{e:1.6})}return o.ball([0,3,59],4.6,"#6f6985",{d:1,s:[1,1.1,.6]}),o.ball([-3,0,60.6],1.7,"#0a0204",{d:1}),o.ball([3,0,60.6],1.7,"#0a0204",{d:1}),Lh={up:o.build(),lo:c.build()}}function Oh(i){let e=R_(),t=ln({fp:i}),n=new wn,s=new wn,r=new wn,a=new ht(e.up,t),o=new ht(e.lo,t);a.frustumCulled=o.frustumCulled=!1,r.position.set(0,-10.2,-20),o.position.set(0,10.2,20),r.add(o),s.add(a,r),n.add(s);let c=new ht(new oi(43,24,16),new Ni({color:"#4a0410",fog:!1}));c.position.set(0,-10,-8),c.scale.set(1,.9,.9),s.add(c);let l=new ht(new ss(1,1),new mt({transparent:!0,depthWrite:!1,blending:Gi,uniforms:{c:{value:new Ae("#ff2233")},o:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float o;void main(){float d=length(u);float g=exp(-pow(max(d-.40,0.)*4.2,1.15))*smoothstep(1.,.6,d);gl_FragColor=vec4(c*g*o,g*o);}"}));return l.scale.setScalar(300),l.position.z=-30,l.frustumCulled=!1,n.add(l),{root:n,head:s,jaw:r,mat:t,halo:l,k:"moon",st:{t:0,open:.1},mesh:a,scale:1,b:{}}}function Bh(i,e,t){let n=i.st;n.t+=e;let s=n.t;n.open+=((t.open??.15)-n.open)*Math.min(1,e*3.2);let r=t.chomp?Math.abs(Me(s*7))*.35:0;i.jaw.rotation.x=.03+n.open*(.85+Me(s*2.1)*.08)+r,i.head.rotation.set(-n.open*.26+Me(s*.5)*.03,Me(s*.37)*.07,Me(s*.43)*.05),i.halo.material.uniforms.o.value=(t.glow??.5)*(.85+.15*Me(s*3)),i.mat.userData.u.uGlow.value=(t.eye??1)*(.86+.14*Me(s*5.3)*Me(s*2.1))}var Dh=null;function C_(){if(Dh)return Dh;let i=new Xt(2.6),e="#2e7fc2",t="#1c4f86",n="#dff6ff",s="#9fdcff";i.part("hips",null,[0,18,0],o=>{o.box([0,0,2],[10,10,16],e,{b:2,t:.8}),o.box([0,-3.6,2],[7.4,4,15],s,{b:1}),o.box([0,.4,-8],[8,8,8],t,{b:1.6});for(let c=0;c<8;c++)o.cone([0,6.6-Math.abs(c-2)*.3,8-c*2.6],1.4,6.4-Math.abs(c-2)*.6,n,{n:4,r:[-.6,0,0],e:.35});for(let c of[-1,1])for(let l=0;l<9;l++)o.box([c*(4.7-l%2*.3),2-l%3*2.4,7-l*1.7],[1,2.3,2.4],l%2?t:"#4aa0e0",{r:[0,0,c*.25]})});let r="hips",a=[0,2,9];for(let o=0;o<5;o++)i.part("n"+o,r,a,c=>{let l=6.6-o*.6;c.box([0,0,2.4],[l,l,6.4],o%2?e:t,{b:1.2}),c.box([0,-l*.42,2.4],[l*.7,1.6,6],s),c.cone([0,l*.62,2],1,4,n,{n:4,r:[-.6,0,0],e:.35})}),r="n"+o,a=[0,.3,4.8];i.part("head",r,[0,.4,4.8],o=>{o.box([0,1.4,3],[7.4,5.4,7],e,{b:1.2}),o.box([0,.9,9.4],[5,3.4,8],e,{b:1,t:.85}),o.box([0,2.7,8.6],[3,1.2,7],t);for(let c of[-1,1]){o.box([c*2.9,2.8,6],[1.6,1.5,2.2],"#7df6ff",{e:2.5,r:[0,c*.3,c*.3]}),o.box([c*3,4,5.4],[2,1,3.6],t,{r:[.2,0,c*.3]}),o.beam([c*2.6,4,0],[c*5,8,-6],1.7,n,{e:.25}),o.beam([c*5,8,-6],[c*4.4,11,-11],1,n,{e:.4}),o.cone([c*4.4,1,-1],1.1,6,s,{n:4,r:[-1.9,0,-c*.7]}),o.box([c*1.4,2.2,13.4],[.8,.8,.5],"#0c2036");for(let l=0;l<6;l++)o.cone([c*2.1,-1.2,12.6-l*1.5],.5,1.9+(l===0?1:0),"#ffffff",{r:[rt,0,0],n:4})}}),i.part("jaw","head",[0,-.6,2.4],o=>{o.box([0,-1,5.4],[4.6,1.8,10],t,{b:.7}),o.box([0,0,5],[3,.5,8],"#7fd8ff",{e:.7});for(let c of[-1,1])for(let l=0;l<5;l++)o.cone([c*1.8,.5,9.6-l*1.6],.42,1.6,"#ffffff",{n:4})}),r="hips",a=[0,.6,-11];for(let o=0;o<7;o++)i.part("tl"+o,r,a,c=>{let l=6.4-o*.8;if(c.box([0,0,-2.6],[l,l*.9,6.4],o%2?e:t,{b:1}),c.cone([0,l*.6,-2.4],.9,3.6,n,{n:4,r:[-.7,0,0],e:.35}),o===6)for(let h=0;h<5;h++)c.cone([(h-2)*1.2,0,-6],1,7,n,{n:4,r:[-rt/2,0,(h-2)*.4],e:.6})}),r="tl"+o,a=[0,0,-5.2];for(let o of[-1,1]){let c=o>0?"L":"R";i.part("w"+c,"hips",[o*4.4,4,6],l=>{l.beam([0,0,0],[o*18,3,-1],2.4,e),l.cone([o*18,4.6,0],1,5,n,{n:4,e:.4}),l.box([o*9,1,-7],[17,.5,13],"#7fc8f2",{b:.1,r:[0,o*-.05,o*.16],e:.12});for(let h=0;h<3;h++)l.beam([o*(4+h*6),1+h*.9,-1],[o*(3+h*5.4),0+h*.6,-13.4],.7,t)}),i.part("x"+c,"w"+c,[o*18,3,-1],l=>{l.beam([0,0,0],[o*20,-1,-5],1.8,e),l.beam([0,0,0],[o*17,-1,-15],1.1,t),l.beam([0,0,0],[o*9,-1,-17],1,t),l.box([o*9,-.6,-7.4],[17,.45,12],"#8fd4fa",{b:.1,r:[0,o*.28,0],e:.14,t:1}),l.cone([o*20.6,-1,-5.4],.8,4,n,{n:4,r:[0,0,-o*1.57],e:.5})})}for(let[o,c]of[["f",7],["b",-6]])for(let l of[-1,1])i.part("l"+o+(l>0?"L":"R"),"hips",[l*4.4,-3,c],h=>{h.box([l*.6,-3,0],[3.8,8,4.8],t,{b:1}),h.box([l*.8,-9.6,.6],[2.8,7,3],e),h.box([l*.8,-13.4,2],[4.4,2,6],t);for(let f=0;f<3;f++)h.cone([l*.8+(f-1)*1.4,-13.6,5.6],.6,2.6,n,{r:[rt/2,0,0],n:4})});return Dh=i.done()}function P_(i,e,t){let n=i.st,s=i.b;n.t+=e;let r=n.t,a=t.fly??1,o=Me(r*(t.flap||4.2));s.hips.position.y=18+a*(-o*1.6),s.hips.rotation.set((t.pitch||0)*.6,0,t.bank||0);for(let[l,h]of[["L",1],["R",-1]])s["w"+l].rotation.set(0,h*(1-a)*.9,h*(a*(o*.62+.12)+(1-a)*.7)),s["x"+l].rotation.set(0,h*(1-a)*-1.9,h*(a*Me(r*(t.flap||4.2)-.9)*.6-(1-a)*1.1));for(let l=0;l<5;l++)s["n"+l].rotation.set(-.22*(1-a)-.06+Me(r*1.4-l*.5)*.05+(l>2?.16:0),Me(r*.9-l*.4)*.08+(t.headYaw||0)*.2,0);s.head.rotation.set((t.pitch||0)*.4+.2,(t.headYaw||0)*.25,0),s.jaw.rotation.x=.08+(t.roar||0)*.7+Math.abs(Me(r*1.3))*.07;for(let l=0;l<7;l++)s["tl"+l].rotation.set(Me(r*1.5-l*.55)*.09+.02,ot(r*1.2-l*.5)*.16,0);let c=(1-a)*(t.speed||0);for(let[l,h]of[["lfL",0],["lfR",rt],["lbL",rt],["lbR",0]])s[l].rotation.x=a*.9*(l[1]==="b"?1:.6)+Me(r*5+h)*.5*Math.min(1,c)}var Nh=null,Ol=14;function I_(){if(Nh)return Nh;let i=new Xt(3.4),e=null,t=[0,0,0];for(let n=0;n<Ol;n++){let s=10.5*(n===0?1:1-Math.pow(n/Ol,2)*.72);i.part("s"+n,e,t,r=>{r.cyl([0,0,-3.6],s*.5,s*.56,8,n%2?"#b9803f":"#a06a30",{n:12,r:[rt/2,0,0]}),r.torus([0,0,-1],s*.53,1.1,"#7a4a1e",{m:14,n:5});for(let a=0;a<7;a++){let o=a/7*Et+n*.4;r.cone([ot(o)*s*.56,Me(o)*s*.56,-3.6],1,3.6,"#e9d3a0",{n:4,r:[0,0,o-rt/2]}),a%2&&r.box([ot(o+.4)*s*.52,Me(o+.4)*s*.52,-4.4],[1.7,1.7,3],"#ff9d1f",{e:.8,r:[0,0,o]})}if(n===0){r.cyl([0,0,.7],s*.44,s*.5,2,"#4a1216",{n:14,r:[rt/2,0,0],e:.2});for(let a=0;a<3;a++)for(let o=0;o<11-a*2;o++){let c=o/(11-a*2)*Et+a*.3,l=s*(.44-a*.12);r.cone([ot(c)*l,Me(c)*l,1.8-a*.6],.8,3.4,"#fff4d6",{n:4,r:[ot(rt/2-c)*0+rt/2-0,0,0]})}r.ball([0,0,-1],s*.2,"#ff5a1f",{e:1.6})}n===Ol-1&&r.cone([0,0,-10],s*.5,8,"#e9d3a0",{r:[-rt/2,0,0],n:6})}),e="s"+n,t=[0,0,-7.2]}for(let n=0;n<5;n++){let s=n/5*Et+rt/2;i.part("p"+n,"s0",[ot(s)*5,Me(s)*5,1],r=>{r.box([0,0,4.4],[5,2,9],"#b9803f",{r:[0,0,s-rt/2],b:.8,t:.9}),r.box([ot(s)*-.8,Me(s)*-.8,4.2],[3.6,1.2,7.6],"#8f2430",{r:[0,0,s-rt/2],e:.35}),r.cone([ot(s)*-.4,Me(s)*-.4,10.4],1.5,5.4,"#fff4d6",{r:[rt/2,0,0],n:4});for(let a=0;a<3;a++)r.cone([ot(s)*-2,Me(s)*-2,2.4+a*2.4],.6,2.6,"#fff4d6",{n:4,r:[0,0,s+rt/2]})})}return Nh=i.done()}function L_(i,e,t){let n=i.st,s=i.b;n.t+=e;let r=n.t,a=.35+(t.roar||0)*.9+Me(r*2)*.08;for(let c=0;c<5;c++){let l=c/5*Et+rt/2;s["p"+c].rotation.set(-Me(l)*a,ot(l)*a,0)}let o=t.up??1;s.s0.rotation.set(0,0,0);for(let c=1;c<Ol;c++)s["s"+c].rotation.set((c<5?.27:c<9?.03:0)*o+Me(r*2-c*.6)*.05,Me(r*1.6-c*.5)*.1,0)}var Uh=null;function D_(){if(Uh)return Uh;let i=new Xt(4.4),e=Wt(31),t=["#1f1b1f","#2f282b","#3d3336","#4b3d3d"],n="#ff6a14",s=()=>t[e()*4|0],r=(a,o,c,l,h,f,u,d,p,x=.25)=>{for(let m=0;m<o;m++){let g=e()*Et,_=e()*2-1,w=Math.sqrt(1-_*_),y=p*(.7+e()*.7),b=[c+ot(g)*w*f,l+_*u,h+Me(g)*w*d];e()<x&&a.box(b,[y*1.05,y*.3,y*1.05],n,{e:2,r:[e(),e(),e()]}),a.box(b,[y,y*.9,y],s(),{r:[(e()-.5)*.7,e()*2,(e()-.5)*.7],b:.4})}};i.part("hips",null,[0,13,0],a=>{a.box([0,0,0],[9,5,7],t[1],{b:1}),r(a,12,0,0,0,4.6,2.6,3.6,3.4)}),i.part("torso","hips",[0,3,0],a=>{a.box([0,6,0],[14,12,9],t[0],{b:1.6,t:1.25}),r(a,46,0,6.4,0,8,6.4,5,4.4),a.ball([0,6.6,4.6],3.7,"#ffb21f",{e:2.4,d:1}),a.torus([0,6.6,5.4],4.3,1,"#2f282b",{m:9});for(let o=0;o<6;o++){let c=o/6*Et;a.beam([ot(c)*4,6.6+Me(c)*4,5.2],[ot(c)*7.4,6.6+Me(c)*6.4,4.2],.8,n,{e:1.9})}for(let o=0;o<5;o++)a.cone([(o-2)*3,14,-3],1.8,7+o%2*3,t[2],{n:5,r:[-.5,0,(o-2)*-.2]});for(let o=0;o<4;o++)a.cone([(o-1.5)*3,15,-3.4],.8,4,n,{n:4,r:[-.5,0,0],e:1.8})}),i.part("head","torso",[0,12.4,3],a=>{a.box([0,2.4,1],[7,6,6.4],t[1],{b:1}),a.box([0,4.8,3.6],[7.6,1.8,2.4],t[0]);for(let o of[-1,1])a.box([o*1.8,3,4.4],[2.2,1.3,.8],"#ffd21f",{e:2.7,r:[0,0,o*.2]}),a.beam([o*3,5,1],[o*6.6,8.4,2],1.8,t[2]),a.beam([o*6.6,8.4,2],[o*6,12.4,4],1.1,n,{e:1.4});a.box([0,5.6,0],[4,1,5],n,{e:1.5})}),i.part("jaw","head",[0,.6,1.4],a=>{a.box([0,-1,2.2],[6,2.2,5],t[2]),a.box([0,.2,2],[4.6,.7,4.4],n,{e:2.1});for(let o=0;o<5;o++)a.cone([-2+o,.7,4.4],.5,1.7,t[3],{n:4})});for(let a of[1,-1]){let o=a>0?"R":"L",c=-a;i.part("arm"+o,"torso",[c*10,9.6,0],l=>{l.box([c*.6,-3,0],[5.4,9,5.6],t[0],{b:1}),r(l,14,c*.8,-1.6,0,3.4,4,3.2,3.6);for(let h=0;h<3;h++)l.cone([c*(2+h),2.6-h,(h-1)*2],1.2,5,t[3],{n:5,r:[0,0,-c*.7]})}),i.part("fore"+o,"arm"+o,[c*1,-8,0],l=>{l.box([0,-3.4,0],[6.4,8.6,6.6],t[1],{b:1,t:.8}),l.box([0,-3.4,0],[6.8,.8,7],n,{e:1.9}),l.box([0,-9.4,.4],[8.4,6.6,8.4],t[0],{b:1.4}),r(l,10,0,-9,0,4,3,4,3.4,.4);for(let h=0;h<4;h++)l.box([(h-1.5)*2,-11.6,3.6],[1.7,3,2.4],t[2])}),i.part("leg"+o,"hips",[c*4,-1,0],l=>{l.box([0,-3,0],[5,7,5.6],t[1],{b:1}),r(l,6,0,-3,0,2.6,3,2.8,2.8)}),i.part("shin"+o,"leg"+o,[0,-6,0],l=>{l.box([0,-2.4,0],[5.6,6,6],t[0],{b:1}),l.box([0,-1,0],[6,.8,6.4],n,{e:1.8}),l.box([0,-5,1],[6.8,2.6,8],t[2],{b:.8})})}return Uh=i.done()}function N_(i,e,t){let n=i.st,s=i.b;n.t+=e;let r=n.t,a=Math.min(1,(t.speed||0)/1.6);n.w=(n.w||0)+(t.speed||0)*e*.9;let o=n.w*2,c=Me(o)*.55*a;s.hips.position.y=13+Math.abs(ot(o))*.9*a,s.hips.rotation.y=c*.2,s.legR.rotation.x=c,s.legL.rotation.x=-c,s.shinR.rotation.x=Math.max(0,-ot(o))*.6*a,s.shinL.rotation.x=Math.max(0,ot(o))*.6*a;let l=t.slamT||0,h=t.charge||0;s.torso.rotation.set(.08+Me(r*1.2)*.03+l*.55-h*.35,-c*.3,0),s.head.rotation.set((t.pitch||0)*.5-l*.3,t.headYaw||0,0),s.jaw.rotation.x=.1+(t.roar||0)*.6,s.armR.rotation.set(-c*.7-h*2.7+l*-1.1,0,-.18-h*.1),s.armL.rotation.set(c*.7-h*2.7+l*-1.1,0,.18+h*.1),s.foreR.rotation.x=s.foreL.rotation.x=-.35-h*.3+l*.2,i.mat.userData.u.uGlow.value=1+.25*Me(r*3)+h*.8}function Hy(i){let e;return i==="storm"?S_():i==="moon"?(e=Oh(!1),e.root.scale.setScalar(.2),e):i==="spider"?(e=Ch("queen").make(ln()),e.k="queen",e.st={t:0,w:0,sp:0,atk:-1,hurt:0},e.mesh.scale.setScalar(e.scale=.26),e):(e={dragon:C_,worm:I_,golem:D_}[i]().make(ln()),e.k=i,e.st={t:Math.random()*5},e)}function Gy(i,e,t,n){i==="storm"?E_(e,t,n):i==="moon"?Bh(e,t,n):i==="spider"?yd(e,t,n):i==="dragon"?P_(e,t,n):i==="worm"?L_(e,t,n):N_(e,t,n)}var er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U_=new rs(-1,1,1,-1,0,1),kh=class extends _t{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},F_=new kh,qi=class{constructor(e){this._mesh=new ht(F_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var kl=class extends En{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var la=class extends En{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends En{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kl(er),this.copyPass.material.blending=Si,this.timer=new zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}la!==void 0&&(a instanceof la?n=!0:a instanceof zl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gl=class extends En{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var wd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var tr=class i extends En{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new At(r,a,{type:Bt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new At(r,a,{type:Bt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new At(r,a,{type:Bt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=wd;this.highPassUniforms=Ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(er.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:er.vertexShader,fragmentShader:er.fragmentShader,premultipliedAlpha:!0,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Ni,this._fsQuad=new qi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};tr.BlurDirectionX=new Ee(1,0);tr.BlurDirectionY=new Ee(0,1);var ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vl=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(ca.uniforms),this.material=new Gs({name:ca.name,uniforms:this.uniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader}),this._fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Hh=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,EM={low:{dist:4,lod:3,tex:64,shadow:0,normal:!1,sway:!1,bloom:!1,pr:.8,parts:.4,clouds:90,aa:!1},medium:{dist:6,lod:4,tex:128,shadow:1024,normal:!0,sway:!0,bloom:!1,pr:1.15,parts:.7,clouds:170,aa:!0},high:{dist:8,lod:5,tex:128,shadow:1536,normal:!0,sway:!0,bloom:!0,pr:1.5,parts:1,clouds:260,aa:!0},ultra:{dist:12,lod:6,tex:256,shadow:2048,normal:!0,sway:!0,bloom:!0,pr:2,parts:1.4,clouds:340,aa:!0}};function AM(){let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return Hh?i>=8&&e>=8?"medium":i<=3?"low":"medium":e>=8?"high":"medium"}var jt=i=>new Ae(i),zh=[[0,"#050817","#131d3a","#8fa8ff",.42,.62,"#5a74c8","#1a1c2c"],[.19,"#0b1130","#27305a","#8fa8ff",.38,.62,"#5a74c8","#1c1d30"],[.245,"#38529c","#ff9d6b","#ff9c5a",1.7,1.15,"#9db4ff","#5a4640"],[.3,"#3d86dd","#ffdcae","#ffd29a",2.6,1.6,"#b9d6ff","#77684e"],[.42,"#2f86e8","#bfe3ff","#fff0d2",3.25,1.8,"#bfdcff","#85785a"],[.58,"#2f86e8","#bfe3ff","#fff0d2",3.25,1.8,"#bfdcff","#85785a"],[.7,"#3c7fd6","#ffd7a0","#ffc887",2.9,1.7,"#b9ccff","#77624a"],[.755,"#3a3f8f","#ff7a4a","#ff7d42",1.6,1.1,"#a490e0","#5a3d3a"],[.81,"#10132f","#3a2550","#8fa0ff",.4,.62,"#5f6cc0","#1c1a2c"],[1,"#050817","#131d3a","#8fa8ff",.42,.62,"#5a74c8","#1a1c2c"]].map(i=>[i[0],jt(i[1]),jt(i[2]),jt(i[3]),i[4],i[5],jt(i[6]),jt(i[7])]),RM=1200,ds=.6,O_=i=>i<ds?.23+i/ds*.54:(.77+(i-ds)/(1-ds)*.46)%1,B_=i=>i<ds?-1:(i-ds)/(1-ds),Td=class{constructor(e,t){this.q=t;let n=this.r=new Pl({canvas:e,antialias:t.aa&&!t.bloom,powerPreference:"high-performance",stencil:!1});if(n.toneMapping=ls,n.toneMappingExposure=1,n.shadowMap.enabled=!!t.shadow,n.shadowMap.type=as,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,this.scene=new Sr,this.cam=new rn(72,1,.06,1400),this.cam.rotation.order="YXZ",this.scene.add(this.cam),this.sun=new Br("#fff",3),this.sun.castShadow=!!t.shadow,t.shadow){let s=this.sun.shadow;s.mapSize.set(t.shadow,t.shadow);let r=t.dist>8?58:t.dist>5?44:34;Object.assign(s.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:260}),s.camera.updateProjectionMatrix(),s.bias=-6e-4,s.normalBias=.06,s.radius=1.6,this.shD=r}if(this.hemi=new Ur("#fff","#888",2),this.scene.add(this.sun,this.sun.target,this.hemi),this.pr=Math.min(devicePixelRatio||1,t.pr),this.dyn=1,this.sky=k_(),this.scene.add(this.sky),this.clouds=z_(t.clouds),this.scene.add(this.clouds),this.moon=Oh(!0),this.moon.root.visible=!1,this.scene.add(this.moon.root),this.weather=H_(Math.round((Hh?900:1800)*t.parts)),this.scene.add(this.weather),this.cubes=new Gh(this.scene,Math.round(420*t.parts+80)),this.glow=new Vh(this.scene,Math.round(700*t.parts+120)),this.t=0,this.shT=0,this.shP=new U(1e9,0,0),this.shake=0,this.wx={rain:0,snow:0,dust:0,glow:0,petal:0,ember:0},this.cave=0,this.flash=0,this.danger=0,this.boost=1,t.bloom){let s=new At(4,4,{type:Bt,samples:4});this.comp=new Hl(n,s),this.comp.addPass(new Gl(this.scene,this.cam)),this.bloom=new tr(new Ee(4,4),.42,.55,.92),this.comp.addPass(this.bloom),this.comp.addPass(new Vl)}this.resize(),this._rs=()=>this.resize(),addEventListener("resize",this._rs)}resize(){let e=innerWidth,t=innerHeight,n=this.pr*this.dyn;this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.comp&&(this.comp.setPixelRatio(n),this.comp.setSize(e,t)),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}dispose(){removeEventListener("resize",this._rs),this.comp&&this.comp.dispose(),this.r.dispose()}setTime(e,t,n){let s=O_(e),r=B_(e),a=0;for(;zh[a+1][0]<s;)a++;let o=zh[a],c=zh[a+1],l=(s-o[0])/(c[0]-o[0]),h=this._a||(this._a=jt("#000")),f=this._b||(this._b=jt("#000")),u=this._c||(this._c=jt("#000"));h.lerpColors(o[1],c[1],l),f.lerpColors(o[2],c[2],l),u.lerpColors(o[3],c[3],l);let d=Nn(o[4],c[4],l),p=Nn(o[5],c[5],l),x=(s-.25)*Et,m=s>.232&&s<.768,g=Ht.uSun.value;m?g.set(Math.cos(x),Math.sin(x)*.95+.08,.42).normalize():g.set(.35,.72,.5).normalize();let _=this.wx;for(let H in _)_[H]+=((t.weather===H?1:0)-_[H])*Math.min(1,n*.5);let w=Math.max(_.rain,_.snow*.7,_.dust*.8,_.ember*.4),y=(f.r+f.g+f.b)/3;h.lerp(_n.setRGB(y*.42,y*.46,y*.55),_.rain*.8),f.lerp(_n.setRGB(y*.6,y*.66,y*.74),_.rain*.75),_.snow>.01&&(f.lerp(_n.setRGB(y*.95,y,y*1.06),_.snow*.6),h.lerp(f,_.snow*.4)),_.dust>.01&&(f.lerp(_n.setRGB(y*1.15,y*.85,y*.5),_.dust*.85),h.lerp(f,_.dust*.6)),_.ember>.01&&(f.lerp(_n.setRGB(y*.62+.03,y*.36,y*.3),_.ember*.75),h.lerp(_n.setRGB(y*.3,y*.2,y*.2),_.ember*.6)),_.glow>.01&&f.lerp(_n.setRGB(y*.95,y*.72,y*1.3),_.glow*.4),_.petal>.01&&f.lerp(_n.setRGB(y*1.2,y*.92,y*1.02),_.petal*.3),d*=1-w*.62,p*=1-w*.18,this.danger+=((t.danger||0)-this.danger)*Math.min(1,n*.8);let b=this.danger;f.lerp(_n.setRGB(.26,.03,.06),b*.7),h.lerp(_n.setRGB(.05,.004,.02),b*.6),m||(u.lerp(_n.set("#ff5a66"),b*.75),d*=1.25+b*.8,p*=1.6),this.cave+=(t.cave-this.cave)*Math.min(1,n*2.5);let M=this.cave;if(this.flash>0){this.flash=Math.max(0,this.flash-n*3.2);let H=this.flash*this.flash;f.lerp(_n.set("#cfe0ff"),H*.8),h.lerp(_n.set("#a9c4ff"),H*.8),p+=H*3}this.sun.color.copy(u),this.sun.intensity=d,this.hemi.color.lerpColors(o[6],c[6],l),this.hemi.groundColor.lerpColors(o[7],c[7],l),this.hemi.intensity=p,Ht.uSunCol.value.copy(u),Ht.uSky.value.copy(h).lerp(f,.55);let v=(this.q.lod?this.q.lod*128*.86:this.q.dist*16*.92)*(1-w*.42),S=Ht.uFog.value;S.copy(f);let R=v*.42,A=v,D=0,O=.34+w*.45;t.water===1?(S.set("#0b3a5c"),R=0,A=34,D=.05,O=0):t.water===2?(S.set("#c23a05"),R=0,A=6,D=.5,O=0):M>.01&&(S.lerp(_n.set("#07080d"),M),R=Nn(R,14,M),A=Nn(A,95,M)),Ht.uFogR.value.set(R,A,D,O),Ht.uFogSun.value.copy(u).lerp(f,.35),m||Ht.uFogSun.value.copy(f);let L=this.sky.material.uniforms;L.top.value.copy(h),L.hor.value.copy(f),L.sunC.value.copy(u),L.sd.value.copy(m?g:Ed.set(0,-1,0)),L.star.value=Un(.28,.18,s<.5?s:1-s)*(1-w*.9),L.cave.value=M,L.fog.value.copy(S),L.wat.value=t.water?1:0,L.time.value=this.t,Ht.uWet.value=_.rain,Ht.uWind.value=1+w*1.6,this.day=m,this.t01=s;let B=this.moon;if(r>=0&&!t.hideMoon){B.root.visible=!0;let H=Un(0,.14,r),q=Un(.08,.8,r),V=Un(.93,1,r),$=Nn(-.35,.62-.24*q,H)-V*1.1,X=2.2+r*1.1,j=Nn(34,205,Math.pow(q,1.5)),se=560;B.root.position.set(Math.cos($)*Math.sin(X)*se,Math.sin($)*se,Math.cos($)*Math.cos(X)*se).add(this.cam.position),B.root.scale.setScalar(j/60),B.root.lookAt(this.cam.position);let xe=t.bite||0;Bh(B,n,{open:.1+q*.42+xe*.5+(Math.sin(this.t*.23)>.8?.35:0),glow:.25+q*.75,eye:.8+q*.8,chomp:xe>.5}),B.mat.userData.u.uLit.value.set(1,0),B.mat.color.setScalar(Nn(1.9,1.35,q)),this.moonApp=q*(1-V)}else B.root.visible=!1,this.moonApp=0}update(e,t){this.t+=e,Ht.uTime.value=this.t;let n=this.cam;Ht.uCam.value.copy(n.position),this.sky.position.copy(n.position),this.clouds.userData.upd(n.position,this.t,Ht.uFog.value,this.day?this.hemi.intensity:this.hemi.intensity*.12,this.cave);let r=this.weather;r.material.uniforms.t.value=this.t,r.material.uniforms.cp.value.copy(n.position);let a=this.wx,o=0,c=0,l=0;for(let h of["rain","snow","dust","glow","petal","ember"])a[h]>c&&(c=a[h],o=l),l++;if(r.visible=c>.03&&this.cave<.6,r.material.uniforms.m.value=o,r.material.uniforms.a.value=c*(1-this.cave),r.material.uniforms.lt.value=us(this.hemi.intensity/2,.25,1),this.cubes.update(e),this.glow.update(e,this.r.getPixelRatio()*innerHeight),this.q.shadow){this.shT-=e;let h=Ht.uSun.value;if(this.shT<=0||t.distanceToSquared(this.shP)>36){this.shT=Hh?.09:.033;let f=this.shD*2/this.q.shadow;this.shP.copy(t),this.sun.position.copy(t).addScaledVector(h,120),this.sun.target.position.copy(t),this.sun.updateMatrixWorld(),this.sun.target.updateMatrixWorld(),this.r.shadowMap.needsUpdate=this.sun.intensity>.5||this.shT0!==1,this.shT0=1}}else this.sun.position.copy(t).addScaledVector(Ht.uSun.value,120),this.sun.target.position.copy(t);if(this.shake>0){this.shake=Math.max(0,this.shake-e*2.6*Math.max(.5,this.shake));let h=this.shake*this.shake*.16;n.position.x+=(Math.random()-.5)*h,n.position.y+=(Math.random()-.5)*h,n.rotation.z+=(Math.random()-.5)*h*.14}}render(){this.r.info.reset(),this.comp?this.comp.render():this.r.render(this.scene,this.cam)}adapt(e,t){let n=this.dyn;e<t*.78?this.dyn=Math.max(.55,this.dyn-.1):e>t*.97&&(this.dyn=Math.min(1,this.dyn+.05)),Math.abs(n-this.dyn)>.04?this.resize():this.dyn=n}},_n=jt("#000"),Ed=new U;function k_(){let i=new ht(new is(900,4),new mt({side:$t,depthTest:!1,depthWrite:!1,uniforms:{top:{value:jt("#2f86e8")},hor:{value:jt("#bfe3ff")},sunC:{value:jt("#fff")},sd:{value:new U},star:{value:0},cave:{value:0},fog:{value:jt("#fff")},wat:{value:0},time:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,fog;uniform float star,cave,wat,time;
 float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));float s=max(dot(v,sd),0.);c+=sunC*(pow(s,7.)*.20+pow(s,48.)*.36);vec3 q=v;float disk=smoothstep(.9986,.99905,s);c=mix(c,sunC*5.5+1.5,disk);
 if(star>.01){vec3 p=v*230.;vec3 i=floor(p);float r=h(i+3.);if(r>.9965){float g=length(fract(p)-.5);float tw=.6+.4*sin(time*(1.+r*3.)+r*900.);c+=mix(vec3(.7,.82,1.),vec3(1.,.85,.7),fract(r*777.))*smoothstep(.42,.05,g)*tw*star*1.7*smoothstep(0.,.18,v.y);}
  float mw=exp(-pow(abs(dot(v,normalize(vec3(.6,.35,-.7))))*4.2,2.));float nb=n(v*5.+2.)*.6+n(v*12.)*.4;c+=(vec3(.16,.13,.34)*nb+vec3(.05,.16,.24)*n(v*3.+9.))*mw*star*.9*smoothstep(0.,.3,v.y);
  float au=n(vec3(v.x*3.+time*.03,v.z*3.,time*.05));float band=smoothstep(.12,.34,v.y)*smoothstep(.75,.4,v.y)*pow(au,3.)*step(v.z,.25);c+=mix(vec3(.05,.9,.55),vec3(.45,.2,.95),v.y*1.6)*band*star*.5;}
 c=mix(c,fog,clamp(cave+wat,0.,1.));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));return i.renderOrder=-10,i.frustumCulled=!1,i}function z_(i){let e=new Fn;e.box([0,0,0],[1,1,1],"#ffffff",{b:0,g:.35});let t=new mt({transparent:!0,depthWrite:!0,uniforms:{f:{value:jt("#fff")},l:{value:1},cv:{value:0},R:{value:520}},vertexShader:"attribute vec3 color;varying vec3 vC,vN,vP;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz-cameraPosition;vN=normal;vC=color;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vC,vN,vP;uniform vec3 f;uniform float l,cv,R;void main(){float up=vN.y*.5+.5;vec3 c=mix(vec3(.70,.76,.88),vec3(1.),up)*vC*(.08+.76*l);float d=length(vP.xz);float a=.86*smoothstep(R,R*.45,d)*(1.-cv);c=mix(c,f,smoothstep(R*.15,R,d)*.75);if(a<.02)discard;gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n=new Fi(e.build(),t,i);n.frustumCulled=!1,n.renderOrder=4;let s=new Xi(88),r=[],a=44,o=26;for(let h=0;h<a;h++)for(let f=0;f<a;f++){let u=s.fbm(h*.21,f*.21,3);u>.1&&r.push([h*o,f*o,u])}r.sort((h,f)=>f[2]-h[2]),r.length=Math.min(r.length,i),n.count=r.length;let c=new He,l=a*o;return n.userData.upd=(h,f,u,d,p)=>{n.visible=p<.98,t.uniforms.f.value.copy(u),t.uniforms.l.value=d/2,t.uniforms.cv.value=p;let x=f*1.6;for(let m=0;m<r.length;m++){let g=r[m],_=((g[0]+x-h.x)%l+l*1.5)%l-l/2,w=((g[1]-h.z)%l+l*1.5)%l-l/2,y=5+g[2]*22;c.makeScale(o+.5,y,o+.5),c.setPosition(h.x+_,136+y*.35,h.z+w),n.setMatrixAt(m,c)}n.instanceMatrix.needsUpdate=!0},n}function H_(i){let e=new kr;e.setAttribute("position",new We([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=new Float32Array(i*4),n=Wt(4);for(let r=0;r<i*4;r++)t[r]=n();e.setAttribute("s",new Ui(t,4)),e.instanceCount=i;let s=new ht(e,new mt({transparent:!0,depthWrite:!1,side:Qt,uniforms:{t:{value:0},cp:{value:new U},m:{value:0},a:{value:0},lt:{value:1}},vertexShader:`attribute vec4 s;uniform float t,m;uniform vec3 cp;varying vec2 u;varying float k,sd;varying float vd;
 void main(){u=uv0();}`.replace("u=uv0();",`u=vec2(position.x+.5,position.y);sd=s.w;vec3 B=vec3(34.,26.,34.);vec3 v=m<.5?vec3(-1.6,-26.,.6):m<1.5?vec3(-1.4,-2.6,.8):m<2.5?vec3(-17.,-1.5,3.):m<3.5?vec3(.3,.5,.2):m<4.5?vec3(-1.6,-1.3,.7):vec3(.8,1.5,.3);
  vec3 p=s.xyz*B+v*t*(.8+.4*s.w);if(m>.5&&m<1.5||m>2.5){p.x+=sin(t*(.7+s.w)+s.x*40.)*.8;p.z+=cos(t*(.6+s.y)+s.z*40.)*.8;}p=mod(p-cp,B)-B*.5;vec3 w=p+cp;vec3 dir=normalize(p);vec3 rt=normalize(cross(dir,vec3(0.,1.,0.)));vec2 z=m<.5?vec2(.022,.85+s.w*.5):m<1.5?vec2(.07+s.w*.07):m<2.5?vec2(.9*s.w+.05,.035):m<3.5?vec2(.07+.06*s.w):m<4.5?vec2(.15,.12):vec2(.06+.05*s.w);
  float ro=(m>3.5&&m<4.5)?t*(1.+s.w*2.)+s.x*9.:0.;vec2 q=vec2(position.x,position.y-.5);q=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q;vec3 up=m<.5?normalize(v)*-1.:vec3(0.,1.,0.);w+=rt*q.x*z.x+up*q.y*z.y;vd=length(p);k=smoothstep(17.,11.,vd)*smoothstep(.6,2.,vd);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);`),fragmentShader:`varying vec2 u;varying float k,sd,vd;uniform float m,a,lt,t;void main(){float r=length(u-.5)*2.;vec4 c;if(m<.5)c=vec4(.72,.84,1.,.42*u.y);else if(m<1.5)c=vec4(1.,1.,1.,smoothstep(1.,.3,r)*.95);else if(m<2.5)c=vec4(1.,.82,.52,.22*(1.-abs(u.x-.5)*2.));else if(m<3.5)c=vec4(mix(vec3(.5,1.,.95),vec3(.85,.6,1.),sd)*2.2,smoothstep(1.,.0,r)*(.5+.5*sin(t*2.+sd*40.)));else if(m<4.5)c=vec4(mix(vec3(1.,.72,.84),vec3(1.,.9,.95),sd),step(r*(.75+.35*abs(u.x-.5)),.8));else c=vec4(mix(vec3(2.6,.7,.15),vec3(3.,1.5,.4),sd),smoothstep(1.,.2,r)*(.6+.4*sin(t*6.+sd*60.)));float g=(m>2.5&&m<3.5||m>4.5)?1.:lt;c.a*=k*a;if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*g,c.a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));return s.frustumCulled=!1,s.renderOrder=8,s.visible=!1,s}var Gh=class{constructor(e,t){let n=new Fn;n.box([0,0,0],[1,1,1],"#ffffff",{b:.1}),this.n=t,this.im=new Fi(n.build(),ln(),t),this.im.frustumCulled=!1,this.im.count=0,this.im.setColorAt(0,jt("#fff")),this.im.instanceColor=new Ui(new Float32Array(t*3),3),e.add(this.im),this.p=[],this.M=new He,this.Q=new an,this.E=new pn,this.S=new U,this.ground=null}emit(e,t,n,s,r,a={}){let o=jt(s);for(let c=0;c<r;c++){this.p.length>=this.n&&this.p.shift();let l=a.spd||3,h=Math.random()*Et,f=Math.random(),u=.75+Math.random()*.5;this.p.push({x:e+(Math.random()-.5)*(a.sp??.6),y:t+(Math.random()-.5)*(a.sp??.6),z:n+(Math.random()-.5)*(a.sp??.6),vx:Math.cos(h)*l*f+(a.dx||0),vy:(a.up??2.5)*(.4+Math.random())+(a.dy||0),vz:Math.sin(h)*l*f+(a.dz||0),l:(a.life||.8)*(.6+Math.random()*.7),s:(a.size||.1)*(.5+Math.random()),r:Math.random()*9,g:a.g??14,c:[o.r*u,o.g*u,o.b*u]})}}update(e){let t=this.p,n=this.im,s=0;for(let r=0;r<t.length;r++){let a=t[r];if(a.l-=e,a.l<=0)continue;a.vy-=a.g*e,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,this.ground&&a.vy<0&&this.ground(a.x,a.y,a.z)&&(a.vy*=-.3,a.vx*=.6,a.vz*=.6,a.y+=.05),t[s]=a;let o=a.s*Math.min(1,a.l*4);this.E.set(a.r+a.l*5,a.r,a.l*4),this.Q.setFromEuler(this.E),this.M.compose(Ed.set(a.x,a.y,a.z),this.Q,this.S.setScalar(o)),n.setMatrixAt(s,this.M),n.instanceColor.setXYZ(s,...a.c),s++}t.length=s,n.count=s,n.visible=s>0,s&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)}},Vh=class{constructor(e,t){this.n=t,this.p=[];let n=new _t;this.a=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),n.setAttribute("position",new Vt(this.a,3)),n.setAttribute("col",new Vt(this.c,4)),n.setAttribute("sz",new Vt(this.s,1)),this.m=new Rr(n,new mt({transparent:!0,depthWrite:!1,blending:Fo,blendSrc:Oo,blendDst:Hr,uniforms:{h:{value:900}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/-p.z*.8,h*.4);}",fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,r);a*=a;if(a<.01)discard;gl_FragColor=vec4(c.rgb*(a+pow(a,6.)*1.5),a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=9,e.add(this.m)}emit(e,t,n,s,r,a={}){let o=jt(s);for(let c=0;c<r;c++){this.p.length>=this.n&&this.p.shift();let l=Math.random()*Et,h=Math.acos(Math.random()*2-1),f=(a.spd??2)*(.3+Math.random()*.9),u=a.sp??.2;this.p.push({x:e+(Math.random()-.5)*u,y:t+(Math.random()-.5)*(a.spy??u),z:n+(Math.random()-.5)*u,vx:Math.sin(h)*Math.cos(l)*f+(a.dx||0),vy:Math.cos(h)*f*(a.flat?.1:1)+(a.up||0),vz:Math.sin(h)*Math.sin(l)*f+(a.dz||0),l:(a.life||.6)*(.6+Math.random()*.8),L:a.life||.6,s:(a.size||.25)*(.6+Math.random()*.8),g:a.g||0,d:a.drag??1.5,gr:a.grow||0,k:a.smoke||0,c:[o.r,o.g,o.b],i:a.int??1.6})}}update(e,t){let n=this.p;this.m.material.uniforms.h.value=t;let s=0;for(let a=0;a<n.length;a++){let o=n[a];if(o.l-=e,o.l<=0)continue;let c=Math.exp(-o.d*e);o.vx*=c,o.vy=o.vy*c-o.g*e,o.vz*=c,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.s+=o.gr*e,n[s]=o;let l=Math.min(1,o.l/o.L*1.6);this.a[s*3]=o.x,this.a[s*3+1]=o.y,this.a[s*3+2]=o.z;let h=o.k?1:o.i;this.c[s*4]=o.c[0]*l*h,this.c[s*4+1]=o.c[1]*l*h,this.c[s*4+2]=o.c[2]*l*h,this.c[s*4+3]=o.k*l,this.s[s]=o.s*(o.k?1:.5+.5*l),s++}n.length=s;let r=this.m.geometry;if(r.setDrawRange(0,s),this.m.visible=s>0,s)for(let a of["position","col","sz"])r.attributes[a].needsUpdate=!0}};var Ad={savasci:{n:"Muhaf\u0131z",t:"Demir Yemin",d:"A\u011F\u0131r z\u0131rhl\u0131 \xF6n saf sava\u015F\xE7\u0131s\u0131. Y\xFCksek can, kalkan duvar\u0131 ve yer sarsan darbe.",main:"#c0392b",hair:"#4a2c17",skin:"#e0ac82",hp:130,atk:1.12,spd:.97,mana:60,w:"iron_sword",sk:["whirl","slam","wall"]},okcu:{n:"Orman Ok\xE7usu",t:"Yaprak F\u0131s\u0131lt\u0131s\u0131",d:"Uzaktan \xF6l\xFCmc\xFCl. Ok ya\u011Fmuru ve r\xFCzg\xE2r ad\u0131m\u0131yla d\xFC\u015Fmana yakla\u015Fma \u015Fans\u0131 vermez.",main:"#2e8b57",hair:"#b5651d",skin:"#f0c39a",hp:95,atk:1.1,spd:1.08,mana:80,w:"bow",sk:["volley","dash","trap"]},buyucu:{n:"Y\u0131ld\u0131z B\xFCy\xFCc\xFCs\xFC",t:"G\xF6ksel Alev",d:"Ate\u015F, buz ve y\u0131ld\u0131z b\xFCy\xFCleri. Narin ama y\u0131k\u0131c\u0131 alan hasar\u0131.",main:"#6c3bd1",hair:"#dfe6f0",skin:"#f2cfb0",hp:85,atk:1.25,spd:1,mana:140,w:"fire_staff",sk:["meteor","frost","blink"]},golge:{n:"G\xF6lge Han\xE7eri",t:"Sessiz Ay",d:"\xC7evik suikast\xE7\u0131. Kritik vuru\u015Flar, g\xF6lge at\u0131l\u0131m\u0131 ve zehirli b\u0131\xE7ak yelpazesi.",main:"#1fb6c9",hair:"#15161d",skin:"#d9a57c",hp:90,atk:1.18,spd:1.14,mana:90,w:"iron_dagger",sk:["shadow","fan","smoke"]},saman:{n:"Kurt \u015Eaman",t:"Eski Ruhlar",d:"Do\u011Fan\u0131n g\xFCc\xFCyle iyile\u015Ftirir, ruh kurdu \xE7a\u011F\u0131r\u0131r, y\u0131ld\u0131r\u0131m totemi diker.",main:"#d98a2b",hair:"#7a3b1d",skin:"#b9805a",hp:105,atk:1.05,spd:1.02,mana:120,w:"storm_staff",sk:["heal","bolt","totem"]},kartal:{n:"Kartal \u015E\xF6valyesi",t:"G\xF6klerin Miras\u0131",d:"DrabornEagle\u2019\u0131n se\xE7ilmi\u015Fi. Kanatl\u0131 pelerin, g\xF6kten dal\u0131\u015F ve kutsal \u0131\u015F\u0131k.",main:"#e8b23a",hair:"#f3d27a",skin:"#eebf95",hp:112,atk:1.14,spd:1.05,mana:90,w:"iron_spear",sk:["dive","feather","aura"]}},Bn=(i,e)=>{let t=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(s*e)));return"#"+(1<<24|n(t>>16)<<16|n(t>>8&255)<<8|n(t&255)).toString(16).slice(1)},Wh=new Map;function G_(i,e={}){let t=Ad[i]||Ad.savasci,n=e.main||t.main,s=e.hair||t.hair,r=e.skin||t.skin,a=[i,n,s,r,e.npc||""].join();if(Wh.has(a))return Wh.get(a);let o=new Xt(1),c="#b9c3d1",l="#6d7887",h="#f0bb3c",f="#6b4426",u="#432a18",d=Bn(n,.62),p=Bn(n,1.3),x=e.npc,m=i==="buyucu"||x==="ayrahibi"||x==="aksakal",g=i==="savasci"||i==="kartal"||x==="demirci",_=m?n:i==="golge"?"#23252f":i==="okcu"?"#5b4a2f":i==="saman"?"#7c5a3a":"#3c4353";o.part("hips",null,[0,12,0],b=>{if(b.box([0,.6,0],[7.6,3,4.6],g?l:Bn(_,.8)),b.box([0,1.6,0],[8.2,1.3,5.1],u),b.box([0,1.6,2.7],[2.2,1.7,.7],h,{e:.1}),b.box([3.4,.7,2.1],[1.8,2.2,1.4],f),b.box([-3.4,.5,2.1],[1.6,1.9,1.3],f),m){for(let M=0;M<8;M++){let v=M/8*6.283;b.box([Math.sin(v)*3.7,-4.4,Math.cos(v)*2.9],[3.5,10,1],M%2?n:d,{r:[Math.cos(v)*-.13,v,0],t:.72})}b.box([0,-4.4,3.35],[1.7,9.8,.7],p),b.box([0,-9,0],[9.6,.8,7.4],h)}else if(g){for(let M of[-1,1])b.box([M*2.9,-1.6,1.9],[3,4,1.1],c,{r:[-.12,0,M*.12]}),b.box([M*3.9,-1.6,0],[1.1,4,3.6],l,{r:[0,0,M*.14]});b.box([0,-2.6,2.5],[2.6,6,.6],n),b.box([0,-2.4,2.85],[1.2,3,.3],h)}else if(i==="saman")for(let M=0;M<7;M++){let v=M/7*6.283;b.box([Math.sin(v)*3.8,-1.8,Math.cos(v)*2.6],[2.8,4.6,1],M%2?"#c9a173":"#8a6440",{r:[0,v,0],t:.8})}else b.box([0,-1.8,2.3],[4.2,4.2,.8],n,{t:1.1}),b.box([0,-1.8,-2.3],[5.6,5,.8],d)}),o.part("torso","hips",[0,2.2,0],b=>{if(b.box([0,4.6,0],[8.4,8.6,4.9],_,{t:1.08}),g){b.box([0,6,.4],[9,5.6,5.2],c,{b:.8,t:1.04}),b.box([0,2.4,.3],[7.6,2,4.9],l),b.box([0,.9,.3],[7.2,1.3,4.8],c),b.box([0,6.2,3.1],[2.6,3.4,.6],h),b.box([0,6.3,3.45],[1.3,1.8,.4],n,{e:.35});for(let M of[-1,1])b.box([M*2.7,6.7,3],[1.8,3,.5],"#d6dee8",{r:[0,0,M*.2]})}else if(m){b.box([0,5,.3],[8.8,7.6,5],n,{t:1.05}),b.box([0,4.6,2.85],[2.2,8,.6],p);for(let M=0;M<3;M++)b.box([0,2.2+M*2.4,3.25],[.8,.8,.4],h,{e:.4});b.box([0,8.7,0],[9.6,1.6,6],h),b.box([0,7.6,3.1],[1.8,1.8,.7],"#8df3ff",{e:1.1,r:[0,0,.785]})}else if(i==="golge"){b.box([0,5.2,.4],[8.7,6.8,5],"#2e313e"),b.box([-1,5,3],[1.3,8.4,.5],f,{r:[0,0,.55]}),b.box([1,5,3],[1.3,8.4,.5],f,{r:[0,0,-.55]}),b.box([0,5,3.35],[1.8,1.8,.5],n,{e:.8});for(let M of[-1,1])b.box([M*3.2,2.4,2.7],[1,2.6,.6],c)}else if(i==="saman"){b.box([0,5.2,.3],[8.8,6.6,5],"#8a6440");for(let M=0;M<6;M++)b.box([(M-2.5)*1.5,8.2,2.7],[1.2,2.4,1.2],"#d8c4a0",{r:[.25,0,(M-2.5)*.1]});b.box([0,4.4,3],[.6,5,.5],"#f5ead2");for(let M=-2;M<=2;M++)b.box([M*1.3,6-Math.abs(M)*.4,3.1],[.5,1.6,.5],"#fff5e0");b.box([0,4,3.3],[1.4,1.4,.5],"#4dffd2",{e:.9})}else{b.box([0,5.2,.35],[8.7,6.6,5],n,{t:1.03}),b.box([0,5,3],[1.2,6.6,.4],f);for(let M=0;M<3;M++)b.box([0,2.8+M*2,3.2],[2.6,.5,.4],u);b.box([1.5,5,2.9],[1.1,9,.5],u,{r:[0,0,-.6]})}if(b.box([0,9.1,0],[3.2,1.4,3],r),i==="okcu"){b.box([-1.6,6,-3.9],[3.2,9.5,3],f,{r:[0,0,.32]});for(let M=0;M<5;M++)b.box([-3.4+M*.6,11.6,-3.4-M%2*.8],[.35,3.4,.35],"#c9a36b",{r:[0,0,.32]}),b.box([-3.9+M*.6,13,-3.4-M%2*.8],[.9,1.6,.3],M%2?"#ff6b57":"#f6f0dd",{r:[0,0,.32]})}if(i==="saman"){b.box([0,8.4,-1.4],[10.4,3.4,5.4],"#6f6a68",{b:1.1});for(let M=0;M<7;M++)b.cone([(M-3)*1.5,6.6,-3.8],.8,3,"#8d8784",{r:[2.9,0,0],n:5})}}),o.part("head","torso",[0,9.8,0],b=>{b.box([0,3.9,0],[7.4,7.6,7.2],r,{b:.7,g:.1}),b.box([0,.5,1.6],[4.6,1.2,3.6],Bn(r,.93));for(let S of[-1,1])b.box([S*1.75,4,3.55],[1.9,1.7,.35],"#ffffff",{e:.12,b:.2}),b.box([S*1.6,3.95,3.75],[1.05,1.45,.25],i==="golge"?"#23d6ea":i==="buyucu"?"#8b5cff":i==="kartal"?"#e39a18":"#2b6cb0",{e:.3,b:.1}),b.box([S*1.6,3.95,3.88],[.5,.85,.15],"#10131a",{b:.05}),b.box([S*1.35,4.45,3.93],[.35,.35,.12],"#ffffff",{e:.6,b:0}),b.box([S*1.8,5.4,3.65],[2.2,.55,.5],Bn(s,.8),{r:[0,0,S*-.1]}),b.box([S*3.85,3.7,.2],[.6,2,1.6],Bn(r,.94));b.box([0,2.9,3.85],[1,1.5,.9],Bn(r,.96)),b.box([0,1.55,3.6],[2.2,.45,.3],"#a8504a");let M=Bn(s,1),v=Bn(s,.78);if(i!=="golge"||x){b.box([0,7.6,-.3],[8,2,7.8],M,{b:.8}),b.box([0,4.8,-3.4],[7.9,6,1.7],v,{b:.7});for(let S of[-1,1])b.box([S*3.75,5.4,-.8],[1,4,5],v);for(let S=0;S<4;S++)b.box([-2.6+S*1.75,7.1,3.4],[1.9,1.9+S%2*.8,1.1],S%2?M:v,{r:[.25,0,(S-1.5)*.16]})}if(i==="savasci"&&!x){b.box([0,7.7,-.2],[8.7,2.7,8.5],c,{b:.9}),b.box([0,6.7,4.1],[8.9,1,1],h),b.box([0,4.4,-4.2],[8,5.2,.9],c,{b:.4}),b.box([0,4.4,-4.75],[1.5,5,.4],h),b.box([0,2,-4.4],[8.4,.9,1],l);for(let S of[-1,1])b.box([S*4.15,4.5,-.2],[.9,5.4,6.4],c),b.box([S*3.3,3.2,3.9],[1.5,3.6,.7],l),b.cone([S*5.4,8.4,0],1,4.2,"#f2ead8",{r:[0,0,-S*1.05],n:6}),b.cone([S*7.1,10.2,0],.7,3,"#fffdf4",{r:[0,0,-S*.25],n:6});b.box([0,6,4.5],[1,3.6,.6],h);for(let S=0;S<6;S++)b.box([0,10+Math.sin(S*.6)*1.2,3-S*1.5],[1.3,3.4,1.8],S%2?n:p,{r:[-.2*S,0,0]})}if(i==="okcu"){b.box([0,7.4,-.7],[8.8,3,8.6],n,{b:1.1}),b.box([0,4.2,-3.7],[8.8,7.6,2.2],d,{b:.9});for(let S of[-1,1])b.box([S*4.1,4.6,-.9],[1.1,6.8,6.6],n);b.cone([0,7.6,-5.2],2.6,5,d,{r:[-2.1,0,0],n:6}),b.box([3.4,9.3,-1],[.4,5,1.5],"#ff7a59",{r:[-.6,0,-.35]})}if(i==="buyucu"&&(b.cyl([0,8,0],8.2,7.6,.9,d,{n:12}),b.cyl([0,8.9,0],5,4.7,1.6,h,{n:12,e:.15}),b.cyl([0,11,-.2],4.7,3.2,3.6,n,{n:10}),b.cyl([0,14,-.8],3.3,1.9,3.6,n,{n:9,r:[-.2,0,0]}),b.cone([0,17,-2.2],2,5,p,{n:8,r:[-.6,0,.15]}),b.ball([.2,18.9,-4],.9,"#ffe27a",{e:1.6,d:0}),b.box([0,9,4.9],[1.8,1.8,.6],"#8df3ff",{e:1.2,r:[0,0,.785]}),b.box([0,.2,3.6],[4.4,3,1.2],s,{t:.9}),b.cone([0,-2.4,3.6],1.9,4,s,{r:[Math.PI,0,0],n:6})),i==="golge"&&!x){b.box([0,7.3,-.4],[8.4,3,8.3],"#1c1e28",{b:1}),b.box([0,4.4,-3.5],[8.3,7.4,1.9],"#16171f");for(let S of[-1,1])b.box([S*3.95,4,-.6],[1,7,6.6],"#1c1e28");b.box([0,1.7,2.4],[8,3.4,4],"#262937",{b:.6}),b.box([0,1.9,4.45],[1.4,.5,.3],n,{e:1}),b.box([0,6,3.9],[8,1.1,.7],n,{e:.25}),b.box([0,-.3,-.2],[9,2.2,8],n,{b:.9})}if(i==="saman"){for(let S of[-1,1])b.beam([S*2.6,7.8,0],[S*6,12,-1],1.1,"#efe2c4"),b.beam([S*6,12,-1],[S*5.4,16.4,0],.9,"#fff6df"),b.beam([S*4.6,10.4,-.6],[S*8.6,12.6,1.4],.8,"#efe2c4"),b.beam([S*5.9,13,-.8],[S*9,15.8,-1.6],.7,"#fff6df"),b.box([S*2.9,3,3.8],[1.6,.5,.3],"#4dffd2",{e:.8}),b.box([S*2.9,2.1,3.75],[1.2,.4,.3],"#4dffd2",{e:.8});b.box([0,8.2,2.2],[7.8,2,4],"#5d5856",{b:.9}),b.box([0,7.8,4.7],[3,1.7,2.2],"#4b4745"),b.box([0,7.9,5.9],[1.1,.8,.5],"#17130f")}if(i==="kartal"){b.box([0,7.7,-.5],[8.6,2.9,8.5],"#f7f3ea",{b:1}),b.box([0,4.6,-3.8],[8.5,6.6,1.8],"#e9e2d2");for(let S of[-1,1]){b.box([S*4.1,4.6,-.9],[1,5.6,6],"#f7f3ea");for(let R=0;R<4;R++)b.box([S*(4.9+R*.45),6.6+R*1.1,-2.2-R*1.2],[.7,1.5,5.2],R%2?h:"#ffffff",{r:[.35,S*.32,0]});b.box([S*2.2,7,4.3],[1.1,.8,.5],"#ff9d1f",{e:1.2,r:[0,0,-S*.3]})}b.box([0,7.4,4.6],[2.5,2,2.4],h,{b:.6}),b.cone([0,6.3,6.2],1.1,3,"#d98f12",{r:[2.5,0,0],n:4})}if(x==="aksakal"&&(b.box([0,.4,3.7],[5.4,3.6,1.6],"#f2f4f8"),b.box([0,-3,3.6],[4,5,1.3],"#ffffff",{t:1.2}),b.cone([0,-6.6,3.5],1.9,3,"#f2f4f8",{r:[Math.PI,0,0]}),b.box([0,2.2,4],[3.8,.8,.8],"#ffffff"),b.cyl([0,8.7,0],4.6,3.6,3,n,{n:10}),b.cyl([0,7.4,0],5,5,1.4,"#f2ead8",{n:12})),x==="demirci"&&(b.box([0,.6,3.4],[6.8,3.4,2],s,{b:.8}),b.box([0,2.2,4],[4,.8,.8],s),b.box([0,7,0],[8.1,1.1,7.9],"#a33a2a")),x==="tuccar"&&(b.cyl([0,8,0],5.2,5.6,2,"#e9e2d2",{n:12}),b.ball([0,9.6,0],4.4,n,{d:1,s:[1,.7,1]}),b.box([0,9,4.7],[1.4,2,.7],"#ff3b6b",{e:.7}),b.box([0,2.2,4],[4.6,.7,.8],"#2a1a10")),x==="ayrahibi"){b.torus([0,9.5,-3.4],5,.45,"#cbb8ff",{e:1.1,m:20}),b.box([0,7,4],[1.5,1.5,.5],"#cbb8ff",{e:1.4,r:[0,0,.785]});for(let S of[-1,1])b.box([S*4,.5,-1.5],[1.4,11,3],M,{t:1.1})}x==="ciftci"&&(b.cyl([0,7.9,0],8,7.6,.7,"#dcb35a",{n:14}),b.cyl([0,9.6,0],4.8,4,3,"#e8c674",{n:12}),b.cyl([0,8.6,0],4.95,4.9,.9,"#b0402c",{n:12})),x==="avci"&&(b.box([0,8,0],[8.8,2.6,8.6],"#5c4632",{b:.9}),b.box([0,7.2,4.9],[6,.8,2],"#4b3828"),b.box([1.8,4,3.95],[2.7,2.2,.35],"#17181d"),b.box([0,5.4,3.9],[7.6,.5,.3],"#17181d",{r:[0,0,.2]}))});for(let b of[1,-1]){let M=b>0?"R":"L",v=-b;o.part("arm"+M,"torso",[v*5.6,7.8,0],S=>{if(S.box([v*.2,-2.1,0],[3.5,5.4,3.6],g?l:m?n:i==="saman"?r:_),g){if(S.box([v*.8,.6,0],[5,3.6,5.2],c,{b:1}),S.box([v*1.2,2.1,0],[4,1.3,4.4],i==="kartal"?h:n),S.box([v*1.4,-1,0],[4,1.2,4.8],l),i==="kartal")for(let R=0;R<4;R++)S.box([v*(2.6+R*.5),1.3-R*.7,-1.4-R*.7],[.8,1.4,4],R%2?h:"#fff",{r:[.3,v*.4,0]})}else i==="golge"?(S.box([v*.6,.3,0],[4.2,2.6,4.4],"#2e313e"),S.cone([v*2.4,1.6,0],.8,2.6,c,{r:[0,0,-v*.9],n:4})):i==="saman"?(S.box([v*.8,.8,0],[5,3,5.2],"#6f6a68",{b:1.1}),S.box([v*.2,-3.3,0],[3.8,.7,3.9],"#4dffd2",{e:.5})):S.box([v*.3,.2,0],[4,2.6,4.2],m?p:d)}),o.part("fore"+M,"arm"+M,[v*.2,-4.7,0],S=>{S.box([0,-1.7,0],[3.2,4.4,3.3],i==="saman"||x==="demirci"?r:m?n:g?l:_),m?S.box([0,-3,0],[4.8,2.6,4.9],d,{t:.75}):S.box([0,-2.1,0],[3.9,2.9,4],g?c:f),i==="golge"&&S.box([v*1.9,-2.2,0],[.5,3,1.6],c),S.box([0,-4.6,.1],[2.9,2.4,3],g?l:i==="okcu"||i==="golge"?u:r,{b:.6}),S.box([-v*1.4,-4.3,1],[1,1.5,1.1],g?l:r)}),o.part("hand"+M,"fore"+M,[0,-4.7,.4]),o.part("leg"+M,"hips",[v*2.05,-.4,0],S=>{S.box([0,-2.6,0],[3.7,6,4],g?"#454d5c":Bn(_,.85)),g&&S.box([v*.3,-2,1.6],[3.6,4,1.2],c)}),o.part("shin"+M,"leg"+M,[0,-5.6,0],S=>{S.box([0,-2.3,0],[3.3,5,3.6],g?l:Bn(_,.8)),S.box([0,-3.4,.1],[4,4.2,4.2],g?c:f,{b:.6}),g&&(S.box([0,.2,1.9],[3.2,2.2,1.3],c),S.box([0,.3,2.5],[1.4,1.3,.5],h)),S.box([0,-1.2,0],[4.3,.9,4.5],g?h:u),S.box([0,-5.3,.9],[4,1.7,6],g?l:u,{b:.6})})}let w=i==="savasci"||i==="kartal"||i==="buyucu"||i==="golge"||x==="tuccar";o.part("cape1","torso",[0,8.4,-3],b=>{if(!w)return;let M=i==="golge"?5:9;if(b.box([0,-2.6,0],[M,5.6,.7],n,{t:.94}),i==="kartal")for(let v=0;v<5;v++)b.box([(v-2)*1.9,-2.4,-.5],[1.7,5.6,.5],v%2?"#fff":h);M>5&&b.box([0,.2,.2],[M+.8,1.2,1.4],h)}),o.part("cape2","cape1",[0,-5.2,0],b=>{if(!w)return;let M=i==="golge"?4.2:9.8;if(b.box([0,-2.6,0],[M,5.6,.7],Bn(n,.88),{t:.95}),i==="kartal")for(let v=0;v<5;v++)b.box([(v-2)*2.1,-2.8,-.5],[1.9,6.4,.5],v%2?h:"#fff")}),o.part("cape3","cape2",[0,-5.2,0],b=>{if(!w)return;let M=i==="golge"?3.4:10.4;if(b.box([0,-2.4,0],[M,5.2,.7],d,{t:.96}),i==="kartal")for(let v=0;v<5;v++)b.cone([(v-2)*2.2,-4.6,-.4],1.1,5,v%2?"#fff":h,{r:[Math.PI,0,0],n:4,s:[1,1,.4]});else M>5&&b.box([0,-4.6,0],[M,.8,.9],h)}),o.part("wingL","torso",[2.4,7.5,-3.4],b=>y(b,1)),o.part("wingR","torso",[-2.4,7.5,-3.4],b=>y(b,-1));function y(b,M){b.beam([0,0,0],[M*9,5,-1],1.4,"#e9a51f"),b.beam([M*9,5,-1],[M*21,4,-2],1.1,"#ffcf5a");for(let v=0;v<11;v++){let S=2+v*1.85,R=v<5?v*.95:5-(v-5)*.18,A=7+Math.sin(v/10*3.1)*6+v*.35;b.box([M*S,R-A/2,-1.2-v%2*.4],[2.1,A,.4],v>7?"#ffffff":v%2?"#c98414":"#f0bb3c",{r:[0,0,M*(.06+v*.055)],t:1.15,e:.12}),b.box([M*S,R-2.2,-.8],[1.9,4,.4],"#fff3d0",{r:[0,0,M*v*.05]})}}return o.done(),Wh.set(a,o),o}var Lt=(i,e,t)=>i+(e-i)*t,vn=Math.sin,Rd=Math.PI;function LM(i,e){let t=G_(i,e).make(ln());return t.st={t:0,walk:0,sp:0,atk:-1,atkT:0,atkDur:.4,kind:"sword",combo:0,air:0,bow:0,hurt:0,sneak:0,glide:0,swim:0},t.b.wingL.scale.setScalar(.001),t.b.wingR.scale.setScalar(.001),t}function V_(i,e,t){let n=t<.28?-Math.pow(t/.28,.6):t<.5?-1+2*Math.pow((t-.28)/.22,1.6):1-(t-.5)/.5*1,s=t<.5?1:1-(t-.5)/.5;switch(i){case"dagger":{let r=e%2,a=t<.2?-t/.2:t<.42?-1+2*(t-.2)/.22:1-(t-.42)/.58;return{a:[-1.35-a*.35,r?.7*a:-.2,-.2],tw:r?-a*.4:a*.45,f:-.9+Math.max(0,a)*.9,L:r?[-1.5-a*.3,0,.3]:null,lunge:Math.max(0,a)*.25}}case"spear":{let r=t<.3?-t/.3:t<.48?-1+2*(t-.3)/.18:1-(t-.48)/.52;return{a:[-1.45,0,-.1],tw:.5-r*.5,f:-1.1+Math.max(0,r)*1.1-Math.min(0,r)*-.3,L:[-1.2,.2,.5],lunge:Math.max(0,r)*.45,thrust:r}}case"hammer":{let r=t<.42?-Math.pow(t/.42,.6):t<.58?-1+2*Math.pow((t-.42)/.16,2):1-(t-.58)/.42;return{a:[-1.5+r*1.4,0,.1],tw:0,f:-.35,L:[-1.5+r*1.4,0,-.25],bend:r*.35,lunge:Math.max(0,r)*.2}}case"axe":case"pick":return{a:[-1.45+n*1.15,.25*n,.1],tw:-n*.35,f:-.35,bend:Math.max(0,n)*.18,lunge:Math.max(0,n)*.1};case"staff":{let r=vn(Math.min(1,t*1.5)*Rd);return{a:[-1.2-r*.9,0,.1],tw:-r*.2,f:-.3,L:[-1.2*r,0,.2],bend:-r*.12}}case"fist":{let r=vn(t*Rd);return{a:[-1.5*r,0,0],tw:e%2?r*.3:-r*.3,f:-1.2*(1-r)}}default:{let r=e%3;if(r===2)return{a:[-1.6+n*1.5,0,.05],tw:-n*.15,f:-.3,bend:Math.max(0,n)*.3,lunge:Math.max(0,n)*.3};let a=r?-1:1;return{a:[-1.35+n*.25,a*n*1.15,a*-.35*n],tw:-a*n*.75,f:-.35-Math.max(0,-n)*.5,bend:.08*s,lunge:Math.max(0,n)*.18}}}}function DM(i,e,t){let n=i.st,s=i.b;n.t+=e;let r=n.t;n.sp=Lt(n.sp,t.speed||0,1-Math.exp(-12*e)),n.walk+=n.sp*e*2.35,n.air=Lt(n.air,t.ground===!1?1:0,1-Math.exp(-10*e)),n.sneak=Lt(n.sneak,t.sneak?1:0,1-Math.exp(-12*e)),n.glide=Lt(n.glide,t.glide?1:0,1-Math.exp(-7*e)),n.swim=Lt(n.swim,t.swim?1:0,1-Math.exp(-6*e)),n.bow=Lt(n.bow,t.bow?1:0,1-Math.exp(-14*e));let a=Math.min(1,n.sp/4.3),o=Math.max(0,Math.min(1,(n.sp-4.6)/2)),c=n.walk*2,l=vn(c)*(.72*a+.28*o),h=vn(r*1.9)*.03;s.hips.position.set(0,12+Math.abs(vn(c))*.6*a-n.sneak*2.6-(1-Math.abs(vn(c)))*.3*a,0),s.hips.rotation.set(n.swim*1.35+n.glide*1.15,0,0),s.torso.rotation.set(.05*a+o*.2+n.sneak*.5+h*.5,vn(c)*.1*a,0),s.head.rotation.set((t.pitch||0)*.8-s.torso.rotation.x*.8-(n.swim*1.1+n.glide*1),t.headYaw||0,0),s.legR.rotation.set(l-n.air*.35+n.sneak*-.3,0,-.02),s.legL.rotation.set(-l+n.air*.25+n.sneak*-.3,0,.02),s.shinR.rotation.x=Math.max(0,-Math.cos(c))*(.8*a+.5*o)+n.air*.7+n.sneak*.6,s.shinL.rotation.x=Math.max(0,Math.cos(c))*(.8*a+.5*o)+n.air*.35+n.sneak*.6;let f=.05+h;if(s.armR.rotation.set(-l*.8+(t.held?-.18:0),0,-f-.04),s.armL.rotation.set(l*.8,0,f+.04),s.foreR.rotation.set(-.18-a*.35-o*.5-(t.held?.25:0),0,0),s.foreL.rotation.set(-.18-a*.35-o*.5,0,0),n.air>.02&&(s.armR.rotation.z-=n.air*.5,s.armL.rotation.z+=n.air*.5),n.glide>.02&&(s.armR.rotation.set(-.2*n.glide,0,-1.35*n.glide),s.armL.rotation.set(-.2*n.glide,0,1.35*n.glide)),n.swim>.02){let x=vn(r*4);s.armR.rotation.x=Lt(s.armR.rotation.x,-2.6+x*.9,n.swim),s.armL.rotation.x=Lt(s.armL.rotation.x,-2.6-x*.9,n.swim),s.legR.rotation.x=Lt(s.legR.rotation.x,vn(r*9)*.4,n.swim),s.legL.rotation.x=Lt(s.legL.rotation.x,-vn(r*9)*.4,n.swim)}if(n.bow>.02){let x=t.pitch||0;s.torso.rotation.y+=-.75*n.bow,s.head.rotation.y+=.75*n.bow,s.armL.rotation.set(Lt(s.armL.rotation.x,-1.5+x,n.bow),Lt(0,.75,n.bow),0),s.foreL.rotation.x*=1-n.bow,s.armR.rotation.set(Lt(s.armR.rotation.x,-1.45+x,n.bow),Lt(0,.35,n.bow),0),s.foreR.rotation.set(Lt(s.foreR.rotation.x,-1.5-(t.draw||0)*.6,n.bow),0,0)}if(n.atk>=0)if(n.atk+=e/n.atkDur,n.atk>=1)n.atk=-1;else{let x=V_(n.kind,n.combo,n.atk),m=(t.pitch||0)*.5,g=Math.min(1,n.atk*8,(1-n.atk)*4),_=(w,y)=>{w.rotation.set(Lt(w.rotation.x,y[0],g),Lt(w.rotation.y,y[1],g),Lt(w.rotation.z,y[2],g))};_(s.armR,[x.a[0]+m,x.a[1],x.a[2]]),s.foreR.rotation.x=Lt(s.foreR.rotation.x,x.f,g),x.L&&_(s.armL,[x.L[0]+m,x.L[1],x.L[2]]),s.torso.rotation.y+=(x.tw||0)*g,s.torso.rotation.x+=(x.bend||0)*g,s.head.rotation.y-=(x.tw||0)*.7*g,s.hips.position.z=(x.lunge||0)*4*g}if(n.hurt>0){n.hurt-=e*3.5;let x=Math.max(0,n.hurt);s.torso.rotation.x-=x*.35,s.head.rotation.x-=x*.3}let u=.12+a*.35+o*.35+n.air*.5+vn(r*2.1)*.04;s.cape1.rotation.x=Lt(u,.3,n.glide),s.cape2.rotation.x=u*.4+vn(r*3+1)*.05*(1+a*2),s.cape3.rotation.x=u*.35+vn(r*3.6)*.07*(1+a*2);let d=Math.max(.001,n.glide);s.wingL.scale.setScalar(d),s.wingR.scale.setScalar(d);let p=vn(r*(t.flap?11:2.2))*(t.flap?.5:.09);s.wingL.rotation.set(-1.15*n.glide,0,p),s.wingR.rotation.set(-1.15*n.glide,0,-p)}function NM(i,e,t,n){let s=i.st;s.kind=e,s.combo=t,s.atkDur=n,s.atk=0}var qt=Math.PI,bn=Math.sin,Qn=Math.cos,nr="#7a4f2b",ha="#5a381d",Nt="#e9b53a",ql="#5b3522",Xh=i=>{let e=lr[i],t=lu[e.tier]||{};return{c:e.c||t.c||"#dfe6f0",d:e.c2||t.c2||"#8b96a8",e:t.e||(e.r>=4?.7:0),r:e.r}};function qh(i,e=7,t=1.3){i.box([0,-e/2+1,0],[t,e,t],ql,{b:.3});for(let n=0;n<3;n++)i.box([0,-e+2.2+n*e*.3,0],[t+.3,.5,t+.3],Nt,{b:.1})}var Wl={sword(i,e,t){qh(i,6),i.ball([0,-5.6,0],1.2,e.r>1?e.c:Nt,{e:e.r>1?.8:0});let n=e.r>=4?1.25:1,s=19*n;i.box([0,2.2,0],[8*n,1.5,2],e.r>=4?e.d:Nt,{b:.4});for(let r of[-1,1])i.box([r*4.2*n,2.8,0],[1.6,2.6,1.6],e.r>=4?e.d:Nt,{r:[0,0,r*-.5],b:.4});if(i.box([0,2.3,1.1],[1.8,1.8,.6],e.c,{e:1.1}),i.box([0,3+s/2,0],[2.6*n,s,.8],e.c,{b:.25,e:e.e*.5,g:.3}),i.box([0,3+s*.46,0],[.8,s*.86,1.15],e.d,{e:e.e*1.6,b:.1}),i.cone([0,3+s+1.7,0],1.3*n,3.6,e.c,{n:4,s:[1.2,1,.35],r:[0,qt/4*0,0],e:e.e*.5}),e.r>=3)for(let r=0;r<4;r++)for(let a of[-1,1])i.cone([a*1.9*n,6+r*4*n,0],.7,2.6,e.c,{n:4,r:[0,0,-a*1],e:e.e});if(t==="storm_blade"){for(let r=0;r<5;r++)i.box([(r%2?1:-1)*2.6,8+r*3.6,0],[1.5,1.5,1.5],r%2?"#2fe6c0":"#16302f",{r:[r,r*2,r],e:r%2?1.6:0});i.box([0,2.3,1.4],[2.6,2.2,.8],"#ff7dff",{e:2.4})}if(t==="eagle_sword")for(let r of[-1,1])for(let a=0;a<3;a++)i.box([r*(3.6+a*1.2),4+a*1.3,0],[1,4.6-a*.8,.7],a%2?"#fff":"#ffd76a",{r:[0,0,-r*(.7-a*.12)]})},dagger(i,e){if(qh(i,5,1.2),i.box([0,1.7,0],[5,1.2,1.6],e.r>=4?e.d:Nt,{b:.3}),i.box([0,6.6,0],[2,9,.7],e.c,{b:.2,e:e.e*.5}),i.box([0,6,0],[.7,7.4,1],e.d,{e:e.e*1.4,b:.1}),i.cone([0,12.2,0],1.1,2.8,e.c,{n:4,s:[1.1,1,.4],e:e.e*.5}),i.ball([0,-4.4,0],1,e.c,{e:.7}),e.r>=4)for(let t of[-1,1])i.cone([t*1.6,4,0],.6,3.4,e.d,{n:4,r:[0,0,-t*.6],e:1})},spear(i,e){i.box([0,2,0],[1.3,34,1.3],e.r>=4?e.d:nr,{b:.3});for(let t of[-13,-2,8,17])i.box([0,t,0],[1.8,1.1,1.8],Nt,{b:.2});i.cone([0,-16.4,0],1,3,e.c,{n:5,r:[qt,0,0]}),i.box([0,21,0],[2.6,5.6,.9],e.c,{b:.2,e:e.e*.5}),i.cone([0,26.4,0],1.8,5.6,e.c,{n:4,s:[1,1,.35],e:e.e*.5});for(let t of[-1,1])i.cone([t*2.4,20,0],.8,4.4,e.c,{n:4,r:[0,0,-t*.75],s:[1,1,.5]});i.box([0,21,0],[.8,7,1.3],e.d,{e:.4+e.e}),i.box([0,16,.9],[2.4,3.4,.4],"#c0392b",{r:[.2,0,.1]}),e.r>=4&&i.torus([0,19,0],3.4,.45,e.c,{e:1.6})},hammer(i,e){qh(i,8,1.5),i.box([0,8,0],[1.6,14,1.6],e.r>=4?e.d:ha,{b:.3}),i.box([0,17,0],[6.4,6.4,10],e.d,{b:1});for(let t of[-1,1])i.box([0,17,t*5.2],[7.6,7.6,2],e.c,{b:.7,e:e.e*.4}),i.box([t*3.4,17,0],[.6,3,5],e.c,{e:.5+e.e,b:.1});if(i.box([0,21,0],[2.4,1.8,2.4],Nt),e.r>=4){for(let t=0;t<6;t++)i.box([bn(t)*3.4,17+Qn(t*2)*2,(t-2.5)*2],[1.2,1.2,1.2],"#ffb03a",{e:2.2,r:[t,t,0]});for(let t of[-1,1])i.cone([0,21.6,t*4],1,3.6,e.c,{n:4,e:1.2})}},axe(i,e,t){if(i.box([0,4,0],[1.4,22,1.4],e.r>=4?e.d:nr,{b:.3}),t==="moon_reaper"){for(let n=0;n<9;n++){let s=n/8*2.1;i.box([0,15+bn(s)*5.5-n*.35,1+n*1.55],[.7,4.6-n*.38,2.4],n%3===1?"#fff":e.c,{r:[s*.55-.3,0,0],e:1.1,b:.15})}i.ball([0,15,0],2.1,"#d9d4e8",{e:.4}),i.box([0,15,1.8],[1,1,.6],"#ff1522",{e:2.6});return}i.box([0,11.6,1.6],[1.7,5,3.4],e.d,{b:.3}),i.box([0,11.6,4.2],[1.2,7.6,2.8],e.c,{b:.35,e:e.e*.5}),i.box([0,11.6,5.8],[.5,8.8,1],"#ffffff",{b:.1}),i.box([0,11.8,-1.6],[1.4,3,2],e.d,{b:.3}),i.box([0,-6,0],[1.8,1.6,1.8],Nt,{b:.3})},pick(i,e){i.box([0,4,0],[1.4,22,1.4],nr,{b:.3}),i.box([0,13.6,0],[2,2.6,3.4],e.d,{b:.3});for(let t of[-1,1])i.box([0,13.6,t*3.8],[1.5,2.2,4.8],e.c,{r:[t*.22,0,0],b:.3,e:e.e*.5}),i.cone([0,12.4,t*7.4],.95,4.2,e.c,{n:4,r:[t*1.9,0,0],e:e.e*.5});i.box([0,-6,0],[1.8,1.6,1.8],Nt,{b:.3})},shovel(i,e){i.box([0,4,0],[1.3,22,1.3],nr,{b:.3}),i.box([0,16.4,0],[4.4,6.4,1],e.c,{b:.4,e:e.e*.5}),i.cone([0,20.4,0],2.6,3,e.c,{n:4,r:[0,qt/4,0],s:[1.1,1,.28]}),i.box([0,12.6,0],[2,2,1.7],e.d,{b:.3}),i.box([0,-6.6,0],[4,1.3,1.3],ha)},hoe(i,e){i.box([0,4,0],[1.3,22,1.3],nr,{b:.3}),i.box([0,14.4,2.4],[1.6,1.7,5],e.d,{b:.3}),i.box([0,12.8,4.6],[4,3.4,.9],e.c,{b:.2,r:[.2,0,0]})},bow(i,e){for(let t of[-1,1]){let n=1.6*t,s=0;for(let r=0;r<5;r++){let a=.16+r*.17,o=n+t*Qn(a)*2.7,c=s+(r<4?-bn(a)*2.2:.9);i.beam([0,n,s],[0,o,c],1.5-r*.16,r%2?e.d:e.c,{e:e.r>=3?.35:0}),n=o,s=c}i.cone([0,n+t*.8,s],.8,2.4,e.r>=3?e.c:Nt,{n:4,r:[t>0?0:qt,0,0],e:e.r>=3?1.2:0})}i.box([0,0,0],[1.9,4.2,1.9],ql,{b:.4}),i.box([0,0,1.1],[1,1,.5],e.c,{e:1.4})},staff(i,e,t){i.box([0,2,0],[1.3,30,1.3],e.r>=4?"#3a2f6b":ha,{b:.3});for(let n of[-11,4,14])i.box([0,n,0],[1.9,1,1.9],Nt,{b:.2});for(let n=0;n<4;n++){let s=n*qt/2;i.beam([bn(s)*.6,16.6,Qn(s)*.6],[bn(s)*2.9,19.6,Qn(s)*2.9],.8,Nt),i.beam([bn(s)*2.9,19.6,Qn(s)*2.9],[bn(s)*1.7,24,Qn(s)*1.7],.7,Nt)}if(i.ball([0,20.4,0],2.3,e.c,{e:2.2,d:1}),t==="star_staff")for(let n=0;n<5;n++)i.cone([bn(n*1.257)*4,20.4+Qn(n*1.257)*4,0],.9,3.4,"#ffe9a0",{n:4,r:[0,0,-n*1.257],e:1.8});e.r>=2&&i.torus([0,20.4,0],3.9,.3,e.c,{r:[1.2,.4,0],e:1.4})}},Dt=(i,e)=>"#"+new Ae(i).multiplyScalar(e).getHexString(),Cd={stick:(i,e)=>i.box([0,0,0],[1.6,15,1.6],e,{r:[0,0,.5]}),lump:(i,e)=>{i.ball([0,0,0],4.4,e,{d:0,s:[1.1,.9,1]}),i.ball([3,-1.4,1],2.8,Dt(e,.8),{d:0}),i.ball([-2.6,-1.8,1.6],2.6,Dt(e,1.15),{d:0})},ingot:(i,e,t)=>{i.box([-2,-1.6,0],[5,3.4,10],e,{t:.75,b:.4,e:t*.5}),i.box([3,-1.6,.6],[5,3.4,10],Dt(e,.85),{t:.75,b:.4,r:[0,.12,0],e:t*.5}),i.box([.4,1.9,0],[5,3.4,10],Dt(e,1.1),{t:.75,b:.4,r:[0,-.2,0],e:t*.5})},gem:(i,e)=>{i.cone([0,-3,0],5.2,7,e,{n:6,r:[qt,0,0],e:.45}),i.geo(new It(3.2,5.2,2.6,6),[0,1.8,0],Dt(e,1.25),{e:.6})},shard:(i,e)=>{i.geo(new Bi(3.4),[0,.6,0],e,{s:[.8,2,.8],r:[0,0,.2],e:.8}),i.geo(new Bi(2.3),[3.2,-2,1],Dt(e,.8),{s:[.8,1.8,.8],r:[0,0,-.4],e:.8}),i.geo(new Bi(2),[-3,-2.4,1],Dt(e,1.1),{s:[.8,1.7,.8],r:[0,0,.6],e:.8})},bone:(i,e)=>{i.box([0,0,0],[2,10,2],e,{r:[0,0,.6]});for(let t of[-1,1])for(let n of[-1,1])i.ball([-t*3+n*1.2,t*4.6+n*.8,0],1.7,e)},string:(i,e)=>{for(let t=0;t<4;t++)i.torus([0,-2+t*1.4,0],3.6-Math.abs(t-1.5)*.5,.8,t%2?Dt(e,.85):e,{r:[qt/2+.1*t,.1,0],m:12})},ball:(i,e)=>{i.ball([0,0,0],4.6,e,{d:2}),i.ball([1.2,1.4,3],1.7,"#ffffff",{d:1})},dust:(i,e)=>{i.cone([0,-1.6,0],6,5,e,{n:9});for(let t=0;t<8;t++)i.box([bn(t*2)*5,-3.4,e==="x"?0:Math.cos(t*2)*5],[1,1,1],Dt(e,1.2))},sheet:(i,e)=>{i.box([0,0,0],[10,11,1.2],e,{r:[0,.3,.1],b:.4}),i.box([0,0,.8],[7,8,.5],Dt(e,1.2),{r:[0,.3,.1]})},feather:(i,e)=>{for(let t=0;t<7;t++)i.box([0,-3+t*1.7,0],[4.6-Math.abs(t-3)*.9,1.8,.5],t%2?e:Dt(e,.85),{r:[0,0,.35]});i.box([0,0,.1],[.5,15,.6],"#c9b79a")},core:(i,e)=>{i.ball([0,0,0],3.6,e,{d:2,e:1.8});for(let t=0;t<3;t++)i.torus([0,0,0],5.4,.6,t?Dt(e,.5):Nt,{r:[t*1.05,t*.9,0],e:.4})},fang:(i,e)=>{i.cone([0,1,0],2.8,12,e,{n:7,r:[.2,0,.35]}),i.box([-1.9,-4.6,0],[6,2.6,5],"#8a2030",{b:.7})},coin:(i,e)=>{i.geo(new It(5,5,1.4,18),[0,0,0],e,{r:[qt/2,0,0],e:.15}),i.geo(new It(3.7,3.7,1.8,18),[0,0,0],Dt(e,.82),{r:[qt/2,0,0]}),i.cone([0,.4,1],2.2,3.6,e,{n:3,s:[1,1,.3],e:.4})},arrow:(i,e)=>{i.box([0,0,0],[.9,15,.9],nr),i.cone([0,8.6,0],1.5,3.6,e,{n:4});for(let t of[0,qt/2])i.box([0,-6.4,0],[3.6,3.6,.4],"#fff",{r:[0,t,0]})},plant:(i,e)=>{for(let t=0;t<5;t++)i.box([(t-2)*1.6,-2,0],[.6,11,.6],Dt(e,.8),{r:[0,0,(t-2)*-.09]}),i.box([(t-2)*1.9,4.4,0],[1.5,5,1.5],e,{r:[0,0,(t-2)*-.12]})},seed:(i,e)=>{for(let t=0;t<7;t++)i.ball([bn(t*2.4)*3.4,e.length*0-1+Math.cos(t*1.7)*2.6,Math.cos(t*2.4)*2],1.3,t%2?e:Dt(e,.8),{s:[.7,1.2,.7]})},bomb:(i,e)=>{i.ball([0,-1,0],5,e,{d:2}),i.box([0,4,0],[2.4,2,2.4],"#8b96a8"),i.box([.6,6.4,0],[.7,4,.7],"#c9b79a",{r:[0,0,-.3]}),i.ball([1.4,8.6,0],1.1,"#ffb52e",{e:2.6})}},kn={berries:i=>{for(let e=0;e<7;e++)i.ball([bn(e*2.2)*2.8,-1+Qn(e*1.3)*2.4,Qn(e*2.2)*2.2],1.8,e%2?"#5b2a8f":"#7b35b8",{d:1});i.box([0,3.8,0],[4.6,.7,2],"#4a9a3c",{r:[0,.4,.2]})},apple:(i,e)=>{i.ball([0,0,0],4.4,e?"#ffd24a":"#d8313a",{d:2,s:[1.05,.95,1.05],e:e?.4:0}),i.box([0,4.6,0],[.7,2.6,.7],ha),i.box([1.8,5.2,0],[3,.6,1.6],"#55b545",{r:[0,0,.4]})},meat:(i,e,t)=>{i.ball([0,1,0],4.8,e,{d:1,s:[1,1.15,.7]}),i.ball([.6,1.4,2.2],2.5,t,{d:1,s:[1,1.2,.5]}),i.box([-1.6,-6,0],[1.6,5,1.6],"#f2ecdc",{r:[0,0,-.3]}),i.ball([-2.4,-8.2,0],1.6,"#f2ecdc")},bread:i=>{i.box([0,0,0],[12,4.8,5.4],"#c98a3e",{b:1.4});for(let e=0;e<3;e++)i.box([-3.4+e*3.4,2.2,0],[1,.9,4.4],"#f0cf8e",{r:[0,.4,0]})},melon:i=>{i.box([0,-1.6,0],[10,2,3],"#2f8f3c",{b:.6}),i.box([0,.6,0],[9,3,2.6],"#ff4d55",{t:.8}),i.box([0,3.4,0],[6,3,2.4],"#ff6168",{t:.6});for(let e=0;e<4;e++)i.box([-2.6+e*1.8,1+e%2*2,1.4],[.6,1,.3],"#1b1013")},bowl:(i,e)=>{i.geo(new It(5.6,3.2,4.4,10),[0,-1.4,0],"#8a5a30"),i.geo(new It(4.9,4.9,.6,10),[0,.8,0],e,{e:.1});for(let t=0;t<5;t++)i.ball([bn(t*1.3)*2.8,1.4,e.length*0+Math.cos(t*1.3)*2.8],1.1,t%2?"#d8313a":"#f5e3b5")},pie:i=>{i.geo(new It(6,5,3,12),[0,-.6,0],"#c98a3e"),i.geo(new It(5.2,5.2,.8,12),[0,1.1,0],"#e8812a",{e:.1}),i.ball([0,2.4,0],1.6,"#fff")}},W_={apple:i=>kn.apple(i),gold_apple:i=>kn.apple(i,1),berries:kn.berries,raw_beef:i=>kn.meat(i,"#c43c48","#f09aa0"),cooked_beef:i=>kn.meat(i,"#7c3f1e","#b9703a"),raw_chicken:i=>kn.meat(i,"#f0b9a6","#ffe0d2"),cooked_chicken:i=>kn.meat(i,"#c9772c","#f0b060"),bread:kn.bread,melon_slice:kn.melon,mushroom_stew:i=>kn.bowl(i,"#a5673a"),pumpkin_pie:kn.pie,eagle_feast:i=>{kn.pie(i),i.ball([0,4,0],2.6,"#ffd24a",{e:.6});for(let e of[-1,1])i.box([e*4,4,0],[1,6,2],"#fff",{r:[0,0,-e*.6]})}},X_={helmet:(i,e,t)=>{i.box([0,2,0],[10,8,10],e,{b:1.3,e:t*.2}),i.box([0,-2.4,-1],[10.4,4,8.4],Dt(e,.75),{b:.7}),i.box([0,3.4,5],[2,6,1.2],Nt),i.box([0,-.6,5.2],[7,1.7,.6],"#0c0f18"),i.box([0,7,0],[1.6,2.4,9],t?e:"#c0392b",{e:t})},chest:(i,e,t)=>{i.box([0,0,0],[11,12,6],e,{b:1.2,e:t*.2});for(let n of[-1,1])i.box([n*7,4,0],[5,5,6.6],Dt(e,.82),{b:1.1});i.box([0,2,3.2],[8,5,.9],Dt(e,1.15),{b:.4}),i.box([0,2,3.9],[2,2.6,.6],Nt,{e:.4+t}),i.box([0,-5,0],[11.4,1.6,6.4],ql)},legs:(i,e,t)=>{i.box([0,5,0],[10,3,5.6],ql);for(let n of[-1,1])i.box([n*2.7,-1.4,0],[4.6,10,5],e,{b:.8,e:t*.2}),i.box([n*2.7,-1,2.6],[3.6,3.6,1],Dt(e,1.15),{b:.4});i.box([0,5,3],[2.4,2.4,.6],Nt)},boots:(i,e,t)=>{for(let n of[-1,1])i.box([n*3.2,0,-1],[4.6,8,5],e,{b:.8,e:t*.2}),i.box([n*3.2,-3,1.6],[5,3.4,8],Dt(e,.8),{b:.8}),i.box([n*3.2,3.6,-1],[5.2,1.4,5.6],Nt,{b:.3})}};function q_(i,e){let t=lr[e];if(Wl[e])return Wl[e](i,Xh(e),e);if(t.t==="weapon")return Wl[t.kind](i,Xh(e),e);if(t.t==="tool")return Wl[t.tool](i,Xh(e),e);if(t.t==="armor")return X_[t.part](i,t.c,cu[t.set].e||0);if(t.t==="wing"){let n=e==="eagle_wings";for(let s of[-1,1])for(let r=0;r<6;r++)i.box([s*(2+r*1.9),2-r*1.1,-r*.2],[2.2,11-r*1.1,.8],n?r%2?"#ffd76a":"#fff":r%2?"#a5683a":"#c98a4e",{r:[0,0,s*(.2+r*.13)],b:.2,e:n?.2:0});i.box([0,3,0],[2.4,6,2.4],n?Nt:ha);return}if(t.t==="food")return W_[e](i);if(t.t==="call"){i.box([0,-4,0],[8,2,8],"#2a2438",{b:.5}),i.geo(new Bi(4.4),[0,2.2,0],t.c,{s:[.9,1.4,.9],e:1.6});for(let n=0;n<4;n++)i.cone([bn(n*qt/2+.78)*4.4,-.6,Qn(n*qt/2+.78)*4.4],.9,6,"#e9e2d0",{n:4,r:[Qn(n*qt/2+.78)*-.3,0,bn(n*qt/2+.78)*.3]});return}if(t.t==="potion"){if(e==="bandage"){i.geo(new It(4.2,4.2,6,14),[0,0,0],"#f4efe4",{r:[qt/2,0,.3]}),i.geo(new It(1.5,1.5,6.3,10),[0,0,0],"#b9ab8c",{r:[qt/2,0,.3]}),i.box([0,0,3.2],[1.4,4.6,.5],"#e03a46"),i.box([0,0,3.2],[4.6,1.4,.5],"#e03a46");return}let n=t.c||"#ff3d5a",s=e==="potion_big"?1.25:1;i.ball([0,-1.6,0],4.6*s,n,{d:2,e:.9}),i.geo(new It(1.5,1.7,4.4,9),[0,4*s,0],"#cfe6f5"),i.geo(new It(1.8,1.5,1.8,9),[0,6.8*s,0],"#8a5a30"),i.torus([0,2.4*s,0],1.9,.5,Nt,{r:[qt/2,0,0]}),i.ball([-1.7,.4,3.4],1,"#ffffff",{e:1});return}(Cd[t.sh]||Cd.ball)(i,t.c||"#fff",t.e||0)}function Y_(i,e){let t=new _t,n=[],s=[],r=[],a=[],o=i.shape===2?i.boxes:[[0,0,0,16,16,16]],c=(h,f,u,d,p,x,m)=>{let g=n.length/3;for(let _ of[h,f,u,d])n.push(_[0]-8,_[1]-8,_[2]-8);for(let _=0;_<4;_++)s.push(...p),a.push(m);for(let _ of x)r.push(_[0]/16,_[1]/16);l.push(g,g+1,g+2,g,g+2,g+3)},l=[];if(i.shape===1)for(let[h,f]of[[[0,0],[16,16]],[[16,0],[0,16]]])for(let u of[0,1]){let d=u?f:h,p=u?h:f;c([d[0],0,d[1]],[p[0],0,p[1]],[p[0],16,p[1]],[d[0],16,d[1]],[0,1,0],[[0,0],[16,0],[16,16],[0,16]],i.tex[0])}else for(let[h,f,u,d,p,x]of o){let[m,g,_]=i.tex,w=i.front>=0?i.front:m;c([h,f,x],[d,f,x],[d,p,x],[h,p,x],[0,0,1],[[h,f],[d,f],[d,p],[h,p]],w),c([d,f,u],[h,f,u],[h,p,u],[d,p,u],[0,0,-1],[[h,f],[d,f],[d,p],[h,p]],m),c([d,f,x],[d,f,u],[d,p,u],[d,p,x],[1,0,0],[[u,f],[x,f],[x,p],[u,p]],m),c([h,f,u],[h,f,x],[h,p,x],[h,p,u],[-1,0,0],[[u,f],[x,f],[x,p],[u,p]],m),c([h,p,x],[d,p,x],[d,p,u],[h,p,u],[0,1,0],[[h,u],[d,u],[d,x],[h,x]],g),c([h,f,u],[d,f,u],[d,f,x],[h,f,x],[0,-1,0],[[h,u],[d,u],[d,x],[h,x]],_)}return t.setAttribute("position",new We(n,3)),t.setAttribute("normal",new We(s,3)),t.setAttribute("uv",new We(r,2)),t.setAttribute("aT",new We(a,1)),t.setIndex(l),t}var Yh=null;function GM(i){Yh=i}function Z_(){let i=new Mi({fog:!1,alphaTest:.4}),e={uA:{value:Yh.alb},uE:{value:Yh.nrm},uLit:{value:new Ee(1,0)}};return i.userData.u=e,i.defines={USE_UV:""},i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aT;varying float vT;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT;vQ=uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uA,uE;uniform vec2 uLit;varying float vT;varying vec2 vQ;`).replace("#include <map_fragment>","vec3 tc=vec3(vQ.x,1.-vQ.y,floor(vT+.5));diffuseColor*=texture(uA,tc);if(diffuseColor.a<.4)discard;diffuseColor.a=1.;float em=1.-texture(uE,tc).a;").replace("#include <aomap_fragment>","float lq=max(uLit.x,uLit.y);reflectedLight.directDiffuse*=uLit.x;reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*uLit.x+diffuseColor.rgb*(vec3(1.,.72,.42)*uLit.y*uLit.y*.9+.03);totalEmissiveRadiance+=diffuseColor.rgb*em*1.8;")},i.customProgramCacheKey=()=>"blkitem",i}var Xl=new Map;function VM(i,e=!0){let t=lr[i];if(!t)return null;if(t.t==="block"){let r=Xl.get(i);r||Xl.set(i,r=Y_(ms[t.b],i));let a=new ht(r,Z_());return a.scale.setScalar(1/16),a.userData.block=!0,a.castShadow=!0,a}let n=Xl.get(i);if(!n){let r=new Fn;q_(r,i),Xl.set(i,n=r.build(!1))}let s=new ht(n,ln());return s.scale.setScalar(1/16),s.castShadow=!0,s}function WM(i,e){let t=lr[e];return i.scale.setScalar(1),i.position.set(0,0,0),i.rotation.set(0,0,0),t.t==="block"?(i.scale.setScalar(ms[t.b].shape===1?.55:.42),i.position.set(0,-1.5,4),i.rotation.set(0,.78,0)):t.t==="weapon"||t.t==="tool"?(i.rotation.set(1.45,0,0),t.kind==="bow"?(i.rotation.set(qt/2,0,0),i.position.set(0,-1,1.5)):t.kind==="spear"?i.position.set(0,-1,4):t.kind==="staff"?(i.rotation.x=.5,i.position.set(0,0,1)):i.position.set(0,-1,1)):(i.scale.setScalar(.55),i.position.set(0,-2,3),i.rotation.set(.3,.5,0)),i}var ua=[{k:"ocean",n:"Mavi Derinlik",c:[38,98,168],top:"sand",fill:"sand",p:[30,6,0],w:"rain"},{k:"beach",n:"Kumsal",c:[236,212,150],top:"sand",fill:"sand",p:[49,2,0],w:"rain"},{k:"meadow",n:"Yaz \xC7ay\u0131r\u0131",c:[112,186,62],top:"grass",fill:"dirt",p:[56,6,0],w:"rain"},{k:"forest",n:"F\u0131s\u0131lt\u0131 Orman\u0131",c:[64,140,46],top:"grass",fill:"dirt",p:[59,10,0],w:"rain"},{k:"autumn",n:"K\u0131z\u0131lg\xFCz Korulu\u011Fu",c:[214,120,38],top:"autumn_grass",fill:"dirt",p:[60,12,0],w:"rain"},{k:"desert",n:"Kavruk \xC7\xF6l",c:[232,196,122],top:"sand",fill:"sandstone",p:[57,8,0],w:"dust"},{k:"snow",n:"K\u0131\u015F Diyar\u0131",c:[232,243,252],top:"snow_grass",fill:"dirt",p:[63,14,5],w:"snow"},{k:"rain",n:"Ya\u011Fmur Orman\u0131",c:[34,128,52],top:"jungle_grass",fill:"dirt",p:[54,11,0],w:"storm"},{k:"mountain",n:"Kartal Doruklar\u0131",c:[140,146,158],top:"grass",fill:"stone",p:[70,14,34],w:"snow"},{k:"crystal",n:"Kristal Vadi",c:[146,104,232],top:"crystal_grass",fill:"dirt",p:[59,13,0],w:"glow"},{k:"cherry",n:"Kiraz Vadisi",c:[246,164,202],top:"cherry_grass",fill:"dirt",p:[62,15,5],w:"petal"},{k:"ash",n:"K\xFCl Diyar\u0131",c:[78,64,66],top:"ash",fill:"basalt",p:[62,12,22],w:"ember"}];P.grass_top=P.grass;var K_={jungle_grass:P.jungle_grass,crystal_grass:null,autumn_grass:P.autumn_grass,cherry_grass:P.cherry_grass},J_=ms.find(i=>i.name==="Kristal \xC7imi").id;for(let i of ua)i.topId=i.k==="crystal"?J_:K_[i.top]||P[i.top],i.fillId=P[i.fill];var Ie={};ua.forEach((i,e)=>Ie[i.k]=e);var $_=[["storm","mountain","Karabora"],["dragon","snow","Ayazkanat"],["worm","desert","Kum Yutan"],["spider","rain","A\u011F Ana"],["golem","ash","Kor Dev"],["moon","crystal","Ay Canavar\u0131"]],Yl=230,Pd=class{constructor(e){this.seed=e;let t=c=>new Xi(e*7+c*1013);this.a=t(1),this.b=t(2),this.c=t(3),this.d=t(4),this.e=t(5),this.f=t(6);let n=Wt(e^20973),s=["forest","desert","snow","rain","mountain","crystal","cherry","ash"],r=["forest","rain","cherry","snow","mountain","crystal","ash","desert"],a=n()*8|0,o=n()<.5;this.ring={},[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]].forEach((c,l)=>{this.ring[c]=Ie[r[((o?8-l:l)+a)%8]]}),this.flats=[{x:0,z:0,r:52,y:57}],this.sites=[],this.cc=new Map;for(let[c,l,h]of $_){let f=null,u=Ie[l];for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)if(this.ring[[p,x]]===u){let m=this.cell(p,x);f={x:Math.round(m.x),z:Math.round(m.z)}}let d=us(Math.round(this.col(f.x,f.z).h),un+5,92);f.y=d,this.sites.push({k:c,name:h,...f,r:22})}for(let c of this.sites)this.flats.push({x:c.x,z:c.z,r:c.r,y:c.y});this.colCache=new Map,this.villageOps=null}cell(e,t){let n=e+","+t,s=this.cc.get(n);if(s)return s;let r=this.seed,a;if(!e&&!t)a=Ie.meadow;else if(this.ring[n]!==void 0)a=this.ring[n];else{let c=ut(e,t,r+5),l=["ocean","meadow","forest","autumn","desert","snow","rain","mountain","crystal","cherry","ash","ocean","meadow","autumn"];a=Ie[l[c*l.length|0]]}let o=!e&&!t?0:.52;return s={x:(e+(ut(e,t,r+1)-.5)*o)*Yl,z:(t+(ut(e,t,r+2)-.5)*o)*Yl,b:a},this.cc.size>4e3&&this.cc.clear(),this.cc.set(n,s),s}col(e,t){let n=e+this.a.fbm(e/130,t/130,3)*62,s=t+this.b.fbm(e/130,t/130,3)*62,r=Math.round(n/Yl),a=Math.round(s/Yl),o=1e9,c=2,l=[];for(let _=-1;_<=1;_++)for(let w=-1;w<=1;w++){let y=this.cell(r+_,a+w),b=Math.hypot(n-y.x,s-y.z);l.push(b,y.b),b<o&&(o=b,c=y.b)}let h=0,f=0,u=0,d=0,p=0;for(let _=0;_<l.length;_+=2){let w=1-(l[_]-o)/52;if(w<=0)continue;w*=w;let y=ua[l[_+1]].p;h+=y[0]*w,f+=y[1]*w,u+=y[2]*w,d+=w,l[_+1]===0&&(p+=w)}h/=d,f/=d,u/=d,p/=d;let x=h+this.c.fbm(e/95,t/95,4)*f*1.7+this.d.n2(e/28,t/28)*f*.13;if(u>.5){let _=1-Math.abs(this.e.fbm(e/120,t/120,4)*1.9);x+=Math.pow(us(_,0,1),2.4)*u*1.25-u*.18}if(c===Ie.desert&&(x+=Math.pow(1-Math.abs(this.d.n2(e/46+this.c.n2(e/80,t/80),t/26)),2)*4.5),c===Ie.crystal||c===Ie.cherry){let _=x/6;x=Nn(x,(Math.floor(_)+Un(.35,.75,_-Math.floor(_)))*6,.62)}let m=0;if(p<.4){let _=Math.abs(this.f.fbm(e/310,t/310,3)+.02);m=1-Un(.012,.055,_),m>0&&x>un-4&&(x=Nn(x,un-4.5,m*(1-Un(74,92,x)*.85)))}for(let _ of this.flats){let w=e-_.x,y=t-_.z,b=w*w+y*y,M=_.r+26;if(b<M*M){let v=Un(M,_.r,Math.sqrt(b));x=Nn(x,_.y,v),v>.6&&(m=0,c===0&&(c=2))}}x=us(x,8,112);let g=c;return x<un+1.6&&c!==Ie.ash&&c!==Ie.crystal&&c!==Ie.snow&&c!==Ie.rain&&(g=x<un-1?Ie.ocean:Ie.beach),{h:x,b:g,b0:c,river:m}}hcol(e,t){let n=e+","+t,s=this.colCache.get(n);return s||(s=this.col(e,t),this.colCache.size>9e3&&this.colCache.clear(),this.colCache.set(n,s)),s}topBlock(e,t,n){let s=Math.floor(e.h),r=ua[e.b];return e.b===Ie.mountain?s>84+this.d.n2(t/9,n/9)*4?P.snow:s>74+this.c.n2(t/12,n/12)*5?P.stone:P.grass:s<un&&e.b0!==0&&e.b!==Ie.desert?e.b===Ie.snow?P.gravel:e.b===Ie.rain?P.mud:e.b===Ie.ash?P.basalt:this.d.n2(t/7,n/7)>.15?P.gravel:P.sand:e.b===Ie.ash&&this.d.n2(t/11,n/11)>.42?P.magma:r.topId}chunk(e,t){let n=new Uint8Array(256*va),s=e*16,r=t*16,a=new Int16Array(256),o=new Uint8Array(256),c=[];for(let p=0;p<16;p++)for(let x=0;x<16;x++){let m=this.col(s+x,r+p);c.push(m),a[p*16+x]=Math.floor(m.h),o[p*16+x]=m.b}let l=new Float32Array(825),h=new Float32Array(825),f=new Float32Array(825);for(let p=0;p<5;p++)for(let x=0;x<5;x++)for(let m=0;m<33;m++){let g=s+p*4,_=r+x*4,w=m*4,y=m*25+x*5+p;l[y]=this.a.n3(g/38,w/26,_/38),h[y]=this.b.n3(g/38+50,w/26,_/38-70),f[y]=this.c.n3(g/64,w/34,_/64)}let u=(p,x,m,g)=>{let _=x>>2,w=m>>2,y=g>>2,b=(x&3)/4,M=(m&3)/4,v=(g&3)/4,S=w*25+y*5+_,R=p[S]+(p[S+1]-p[S])*b,A=p[S+5]+(p[S+6]-p[S+5])*b,D=p[S+25]+(p[S+26]-p[S+25])*b,O=p[S+30]+(p[S+31]-p[S+30])*b,L=R+(A-R)*v,B=D+(O-D)*v;return L+(B-L)*M};for(let p=0;p<16;p++)for(let x=0;x<16;x++){let m=c[p*16+x],g=a[p*16+x],_=s+x,w=r+p,y=ua[m.b],b=this.topBlock(m,_,w),M=m.b===Ie.desert?6:m.b===Ie.mountain?1:3+(ut(_,w,7)*2|0),v=this.flats.some(R=>Math.abs(_-R.x)<R.r+6&&Math.abs(w-R.z)<R.r+6),S=g<=un+1;for(let R=0;R<=g;R++){let A=R===0||R<3&&ut(_,w,R)<.5?P.bedrock:R===g?b:R>g-M?y.fillId:R<18+this.d.n2(_/20,w/20)*5?P.basalt:P.stone;if(m.b===Ie.desert&&R<g-3&&R>g-12&&A===P.stone&&(A=P.sandstone),R>2){let D=g-R;if(!((S||v)&&D<(v?16:6))){let O=u(l,x,R,p),L=u(h,x,R,p),B=.0075+.006*Un(60,14,R),H=O*O+L*L<B*(D<5?.75:1);!H&&R<44&&D>8&&(H=u(f,x,R,p)>.4-.06*Un(30,12,R)),H&&(A=R<9?P.lava:0)}}n[Ci(x,R,p)]=A}if(g<un)for(let R=g+1;R<=un;R++)n[Ci(x,R,p)]=R===un&&m.b0===Ie.snow&&ut(_>>1,w>>1,3)<.86?P.ice:m.b0===Ie.ash?P.lava:P.water}this.ores(n,e,t),this.decor(n,e,t,c,a);let d=(p,x,m,g,_)=>{if(p-=s,m-=r,p<0||m<0||p>15||m>15||x<1||x>=va)return;let w=Ci(p,x,m);if(_){let y=n[w];if(y&&ec[y]||_===2&&y)return}n[w]=g};return this.trees(e,t,d),this.pois(e,t,d,n),this.builds(e,t,d),{D:n,Bm:o}}ores(e,t,n){let s=Wt(ut(t,n,this.seed+77)*4294967295>>>0),r=(a,o,c,l,h)=>{for(let f=0;f<o;f++){let u=s()*16|0,d=c+(s()*(l-c)|0),p=s()*16|0;for(let x=0;x<h;x++){if(u>=0&&u<16&&p>=0&&p<16&&d>1&&d<va){let g=Ci(u,d,p),_=e[g];(_===P.stone||_===P.basalt)&&(e[g]=a)}let m=s()*6|0;m===0?u++:m===1?u--:m===2?d++:m===3?d--:m===4?p++:p--}}};r(P.coal_ore,13,8,96,8),r(P.iron_ore,11,6,66,6),r(P.gold_ore,4,5,36,5),r(P.diamond_ore,2,4,20,5),r(P.ruby_ore,2,4,26,4),r(P.moon_ore,1,3,16,4),r(P.gravel,4,8,70,16),r(P.dirt,4,12,60,14),ut(t,n,9)<.35&&r(P.glowstone,2,8,34,7)}decor(e,t,n,s,r){let a=t*16,o=n*16;for(let c=0;c<16;c++)for(let l=0;l<16;l++){let h=c*16+l,f=r[h],u=s[h],d=a+l,p=o+c,x=ut(d,p,this.seed+11),m=Ci(l,f+1,c);if(f>=un&&!e[m]&&Math.abs(d)+Math.abs(p)>8){let g=e[Ci(l,f,c)],_=this.d.n2(d/14,p/14),w=ut(d,p,99),y=0;if(g)switch(u.b){case Ie.meadow:y=x<.3+_*.25?P.tall_grass:x>.965?[P.flower_yellow,P.flower_red,P.flower_blue][w*3|0]:_>.35&&x>.8?P.flower_yellow:0;break;case Ie.forest:y=x<.2+_*.2?P.tall_grass:x<.27?P.fern:x>.985?P.mushroom:x>.975?P.berry:x>.965?P.flower_blue:0;break;case Ie.autumn:y=x<.26+_*.2?P.dry_grass:x>.985?P.mushroom:x>.978?P.pumpkin:x>.965?P.berry:0;break;case Ie.desert:y=x<.012?P.dead_bush:0;break;case Ie.snow:y=x<.02?P.ice_spike:x>.985?P.fern:x>.978?P.berry:0;break;case Ie.rain:y=x<.34?P.fern:x<.5?P.tall_grass:x>.985?P.melon:x>.97?P.flower_red:0;break;case Ie.mountain:y=g===P.grass&&x<.14?P.tall_grass:g===P.grass&&x>.98?P.flower_blue:0;break;case Ie.crystal:y=x<.3?P.crystal_grass_p:x<.325?P.crystal_cluster:x>.96?P.flower_moon:0;break;case Ie.cherry:y=x<.3+_*.2?P.tall_grass:x>.95?[P.flower_red,P.flower_moon,P.flower_blue][w*3|0]:0;break;case Ie.ash:y=x<.015?P.dead_bush:x>.992?P.crystal_cluster:0}y&&g!==P.magma&&g!==P.stone&&(e[m]=y)}else f<un-2&&e[m]===P.water&&x<.1&&u.b0!==Ie.ash&&(e[m]=P.seaweed);for(let g=10;g<f-6;g++){let _=Ci(l,g,c);if(!e[_]&&ec[e[_-256]]&&e[_-256]!==P.bedrock){let w=ut(d*3+g,p*5-g,this.seed);w<.014?e[_]=P.glow_mushroom:w<.02&&g<40?e[_]=P.crystal_cluster:w<.026&&(e[_]=P.mushroom)}}}}treesOf(e,t){let n=Wt(ut(e,t,this.seed+33)*4294967295>>>0),s=[],r=11;for(let a=0;a<r;a++){let o=e*16+(n()*16|0),c=t*16+(n()*16|0),l=n(),h=n()*1e9|0;if(s.some(p=>Math.abs(p.x-o)<4&&Math.abs(p.z-c)<4)||this.flats.some(p=>(o-p.x)**2+(c-p.z)**2<(p.r+3)**2))continue;let f=this.hcol(o,c),u=Math.floor(f.h);if(u<un+1||f.river>.55)continue;let d=[0,.03,.16,.75,.62,.14,.42,.86,.2,.42,.45,.2][f.b];l>d||f.b===Ie.mountain&&u>72||s.push({x:o,z:c,h:u,b:f.b,s:h})}return s}trees(e,t,n){for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++)for(let a of this.treesOf(e+s,t+r))this.tree(a,n)}tree({x:e,z:t,h:n,b:s,s:r},a){let o=Wt(r),c=n+1,l=(u,d)=>u+(o()*(d-u+1)|0),h=(u,d,p,x,m,g,_=.35)=>{for(let w=-Math.ceil(x);w<=x;w++)for(let y=-Math.ceil(m);y<=m;y++)for(let b=-Math.ceil(x);b<=x;b++)(w*w+b*b)/(x*x)+y*y/(m*m)<=1-_*ut(e+w*7+y,t+b*13-y,r&255)&&a(u+w,d+y,p+b,g,1)},f=(u,d,p)=>{for(let x=-1;x<u;x++)a(e,c+x,t,d),p&&(a(e+1,c+x,t,d),a(e,c+x,t+1,d),a(e+1,c+x,t+1,d))};switch(s){case Ie.meadow:case Ie.beach:case Ie.mountain:if(s===Ie.mountain||s===Ie.beach){if(s===Ie.beach){let u=l(6,9),d=o()<.5?1:-1,p=e;for(let x=0;x<u;x++)(x===3||x===5)&&(p+=d),a(p,c+x,t,P.jungle_log);for(let[x,m]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])for(let g=1;g<=4;g++)a(p+x*g,c+u-(g>2?g-2:0),t+m*g,P.jungle_leaves,1);a(p,c+u,t,P.jungle_leaves,1);break}return this.pine(e,c,t,l(7,11),o,a,!1)}{let u=l(5,7);f(u,P.oak_log),h(e,c+u,t,l(2,3)+.4,2.4,P.oak_leaves),o()<.4&&h(e+l(-2,2),c+u-1,t+l(-2,2),2.2,1.8,P.oak_leaves)}break;case Ie.forest:if(o()<.33){let u=l(8,11);f(u,P.birch_log),h(e,c+u-1,t,2.4,3.6,P.birch_leaves)}else if(o()<.3){let u=l(9,12);f(u,P.oak_log,1);for(let d=0;d<4;d++){let p=o()*6.28,x=l(3,4),m=e+Math.round(Math.cos(p)*x),g=t+Math.round(Math.sin(p)*x),_=c+u-l(1,4);for(let w=0;w<x;w++)a(e+Math.round(Math.cos(p)*w),_-1,t+Math.round(Math.sin(p)*w),P.oak_log);h(m,_,g,2.8,2.2,P.oak_leaves)}h(e,c+u+1,t,4.2,3,P.oak_leaves)}else{let u=l(6,8);f(u,P.oak_log),h(e,c+u,t,3.3,2.7,P.oak_leaves)}break;case Ie.autumn:{let u=l(6,9),d=o()<.72?P.autumn_leaves:P.birch_leaves,p=o()<.3?P.birch_log:P.oak_log;f(u,p),h(e,c+u,t,3.4,3,d),o()<.5&&h(e+l(-2,2),c+u-3,t+l(-2,2),2,1.5,d)}break;case Ie.desert:if(o()<.86){let u=l(2,5);for(let d=0;d<u;d++)a(e,c+d,t,P.cactus);u>3&&o()<.7&&(a(e+1,c+1,t,P.cactus),a(e+1,c+2,t,P.cactus))}else{let u=l(4,6);for(let d=0;d<u;d++)a(e,c+d,t,P.sandstone)}break;case Ie.snow:if(o()<.1){let u=l(9,18);for(let d=0;d<u;d++){let p=2.4*(1-d/u);for(let x=-2;x<=2;x++)for(let m=-2;m<=2;m++)x*x+m*m<=p*p&&a(e+x,c+d-1,t+m,d%5===4?P.ice:P.packed_ice)}}else this.pine(e,c,t,l(8,13),o,a,!0);break;case Ie.rain:if(o()<.35){let u=l(15,22);f(u,P.jungle_log,1);for(let d=0;d<4;d++){let p=d*1.57+o(),x=4,m=e+Math.round(Math.cos(p)*x),g=t+Math.round(Math.sin(p)*x);for(let _=1;_<x;_++)a(e+Math.round(Math.cos(p)*_),c+u-3,t+Math.round(Math.sin(p)*_),P.jungle_log);h(m,c+u-2,g,3.4,1.8,P.jungle_leaves,.3)}h(e,c+u+1,t,5,2.4,P.jungle_leaves,.3);for(let d=0;d<9;d++){let p=e+l(-5,5),x=t+l(-5,5),m=l(2,6);for(let g=0;g<m;g++)a(p,c+u-3-g,x,P.jungle_leaves,2)}}else{let u=l(6,10);f(u,P.jungle_log),h(e,c+u,t,3.3,2.2,P.jungle_leaves,.3)}break;case Ie.crystal:if(o()<.75){let u=l(8,14),d=e,p=t,x=o()*6.28;for(let m=-1;m<u;m++){let g=m/u;d=e+Math.round(Math.cos(x+g*4)*g*2.4),p=t+Math.round(Math.sin(x+g*4)*g*2.4),a(d,c+m,p,P.moon_log),a(d,c+m,p+(m&1),P.moon_log)}h(d,c+u,p,3.4,2.6,P.moon_leaves,.45);for(let m=0;m<6;m++){let g=d+l(-3,3),_=p+l(-3,3);for(let w=0;w<l(1,4);w++)a(g,c+u-2-w,_,P.moon_leaves,2)}}else{let u=l(4,11);for(let d=-1;d<u;d++){let p=1.8*(1-d/u);for(let x=-2;x<=2;x++)for(let m=-2;m<=2;m++)Math.abs(x)+Math.abs(m)<=p&&a(e+x+(d/4|0),c+d,t+m,d>u-3?P.glowstone:P.glass_purple)}}break;case Ie.cherry:{let u=l(5,8),d=o()*6.28;f(u,P.cherry_log);for(let p=0;p<3;p++){let x=d+p*2.1,m=l(3,5),g=e,_=t,w=c+u-2;for(let y=1;y<=m;y++)g=e+Math.round(Math.cos(x)*y),_=t+Math.round(Math.sin(x)*y),w=c+u-2+(y>>1),a(g,w,_,P.cherry_log);h(g,w+1,_,3.3,1.9,P.cherry_leaves,.3)}h(e,c+u+1,t,3.6,2.1,P.cherry_leaves,.3)}break;case Ie.ash:if(o()<.5){let u=l(4,8);f(u,P.basalt),a(e+1,c+u-2,t,P.basalt),a(e-1,c+u-3,t,P.basalt),a(e-2,c+u-3,t,P.basalt)}else{let u=l(3,13);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=u-((Math.abs(d)+Math.abs(p))*2.2+o()*2);for(let m=-2;m<x;m++)a(e+d,c+m,t+p,m>x-1.5&&o()<.3?P.magma:P.basalt)}}}}pine(e,t,n,s,r,a,o){for(let l=-1;l<s-1;l++)a(e,t+l,n,P.pine_log);let c=1;for(let l=s;l>=2;l--){let h=s-l,f=h===0?0:h%3*.8+h*.24+.5;for(let u=-4;u<=4;u++)for(let d=-4;d<=4;d++){let p=Math.hypot(u,d);p<=f+.1&&p<4.4&&(a(e+u,t+l,n+d,P.pine_leaves,1),o&&h%3===0&&p>f-1.2&&a(e+u,t+l+1,n+d,P.snow_layer,2))}}a(e,t+s,n,P.pine_leaves,1),o&&a(e,t+s+1,n,P.snow_layer,2)}pois(e,t,n,s){for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){let o=e+r,c=t+a,l=ut(o,c,this.seed+501);if(l<.05){let h=14+(ut(o,c,502)*22|0),f=o*16+8,u=c*16+8;for(let d=-5;d<=5;d++)for(let p=-5;p<=5;p++)for(let x=-1;x<=5;x++){let m=Math.abs(d)===5||Math.abs(p)===5||x===-1||x===5;n(f+d,h+x,u+p,m?ut(f+d*3+x,u+p*5,4)<.5?P.mossy_brick:P.stone_brick:0)}n(f,h,u,P.spawner),n(f+4,h,u+4,P.chest),n(f-4,h,u-4,P.chest);for(let[d,p]of[[-4,4],[4,-4]])n(f+d,h+3,u+p,P.lantern)}else if(l>.972){let h=o*16+8,f=c*16+8,u=this.hcol(h,f),d=Math.floor(u.h);if(d<=un+1||d>86||this.flats.some(g=>Math.hypot(h-g.x,f-g.z)<g.r+20))continue;let p=u.b===Ie.desert?P.sandstone:u.b===Ie.snow?P.packed_ice:u.b===Ie.ash?P.basalt:P.stone_brick,x=u.b===Ie.desert?P.sandstone:P.mossy_brick;if(ut(o,c,503)<.5){for(let g=-3;g<=3;g++)for(let _=-3;_<=3;_++){let w=Math.max(Math.abs(g),Math.abs(_))===3;for(let y=-5;y<15;y++)y<=0?n(h+g,d+y,f+_,p):w?(y===13?(g+_&1)===0:y<13)&&n(h+g,d+y,f+_,(y===2||y===3)&&g===0&&_===3?0:y===8&&(g===0||_===0)?P.glass:ut(h+g*5+y,f+_*3,8)<.25?x:p):n(h+g,d+y,f+_,y===6||y===12?P.oak_planks:0)}for(let g=1;g<=12;g++)n(h-2,d+g,f+2,P.ladder);n(h+2,d+13,f-2,P.chest),n(h,d+5,f,P.lantern),n(h+3,d+14,f+3,P.lantern),n(h+2,d+1,f-2,P.chest)}else for(let g=-6;g<=6;g++)for(let _=-6;_<=6;_++){let w=Math.max(Math.abs(g),Math.abs(_))===6,y=ut(h+g,f+_,17);if(n(h+g,d,f+_,y<.6?p:x),w){let b=1+y*5;for(let M=1;M<b;M++)n(h+g,d+M,f+_,y<.5?p:x)}if(!g&&!_&&n(h,d+1,f,P.chest),Math.abs(g)===3&&Math.abs(_)===3)for(let b=1;b<4+y*3;b++)n(h+g,d+b,f+_,P.marble)}}}}builds(e,t,n){let s=e*16,r=t*16,a=(o,c,l)=>s+16>o-l&&s<o+l&&r+16>c-l&&r<c+l;if(a(0,0,60)){this.villageOps||(this.villageOps=Q_(57));for(let o of this.villageOps)o[0]>=s&&o[0]<s+16&&o[2]>=r&&o[2]<r+16&&n(o[0],o[1],o[2],o[3])}for(let o of this.sites)if(a(o.x,o.z,o.r+4)){o.ops||(o.ops=j_(o));for(let c of o.ops)c[0]>=s&&c[0]<s+16&&c[2]>=r&&c[2]<r+16&&n(c[0],c[1],c[2],c[3])}}};P.crystal_grass_p=ms.find(i=>i.name==="Kristal Ot").id;P.snow_layer=P.carpet_white;var JM=[{k:"aksakal",x:3.5,z:9.5,ry:Math.PI},{k:"demirci",x:-19.5,z:9.5,ry:Math.PI/2},{k:"tuccar",x:18.5,z:7.5,ry:-Math.PI/2},{k:"avci",x:-15.5,z:-14.5,ry:.8},{k:"ayrahibi",x:14.5,z:-16.5,ry:-.6},{k:"ciftci",x:26.5,z:25.5,ry:-2.4}],$M={x:.5,y:58.05,z:15.5};function Q_(i){let e=[],t=(l,h,f,u)=>e.push([l,h,f,u]),n=(l,h,f,u,d,p,x)=>{for(let m=Math.min(l,u);m<=Math.max(l,u);m++)for(let g=Math.min(h,d);g<=Math.max(h,d);g++)for(let _=Math.min(f,p);_<=Math.max(f,p);_++)t(m,g,_,typeof x=="function"?x(m,g,_):x)},s=(l,h)=>ou[P[l+"_stairs"]][h],r=i+1;for(let l=-46;l<=46;l++)for(let h=-46;h<=46;h++){let f=Math.hypot(l,h),u=ut(l,h,5),d=0;f<13.5?d=f>12&&f<13.5||f>6&&f<7.2?P.stone_brick:u<.12?P.marble:P.path:(Math.abs(l)<=2||Math.abs(h)<=2)&&f<47?d=u<.1?P.cobble:P.path:Math.abs(f-27)<1.4&&(d=P.path),d&&(t(l,i,h,d),t(l,r,h,0))}for(let l=-5;l<=5;l++)for(let h=-5;h<=5;h++){let f=Math.hypot(l,h);f<5.4&&(t(l,i,h,P.marble),f>4.3?t(l,r,h,P.marble):f>1.8?t(l,r,h,P.water):n(l,r,h,l,r+3,h,P.marble))}n(-1,r+4,-1,1,r+4,1,P.gold_block),n(0,r+5,0,0,r+8,0,P.gold_brick),n(-1,r+6,0,1,r+7,0,P.gold_brick),t(0,r+9,0,P.gold_block),t(0,r+9,1,P.gold_block),t(0,r+10,0,P.wool_white),t(0,r+9,2,P.glowstone),t(0,r+6,-1,P.gold_brick),t(0,r+5,-2,P.gold_brick);for(let l of[-1,1])for(let h=2;h<=6;h++){let f=r+7+Math.round(Math.sin(h*.55)*1.6);t(l*h,f,0,P.gold_brick),t(l*h,f-1,0,h<5?P.gold_brick:P.wool_white),h<6&&t(l*h,f-2,0,P.wool_white),h<4&&t(l*h,f-3,0,P.wool_white)}let a=44;for(let l=-a;l<=a;l++)for(let h of[-a,a])o(l,h);for(let l=-a+1;l<a;l++)for(let h of[-a,a])o(h,l);function o(l,h){let f=Math.abs(l)<=2&&Math.abs(h)===a||Math.abs(h)<=2&&Math.abs(l)===a,u=Math.abs(l)===a?h:l;for(let d=-3;d<=6;d++)f&&d>=1&&d<=4||t(l,i+d,h,d===6?u&1?P.stone_brick:0:ut(l*3+d,h,3)<.18?P.mossy_brick:d===5?P.cobble:P.stone_brick);!f&&u%8===0&&t(l,i+7,h,P.lantern)}for(let l of[-a,a])for(let h of[-a,a]){for(let f=-3;f<=3;f++)for(let u=-3;u<=3;u++){let d=Math.max(Math.abs(f),Math.abs(u))===3;for(let p=-3;p<=12;p++)d||p<=0||p===8?t(l+f,i+p,h+u,p===12?f+u&1?P.stone_brick:0:p===9&&(f===0||u===0)?P.glass_gold:P.stone_brick):t(l+f,i+p,h+u,0)}for(let f=0;f<5;f++)for(let u=-3+f;u<=3-f;u++)for(let d=-3+f;d<=3-f;d++)t(l+u,i+13+f,h+d,f===4?P.glowstone:P.wool_blue)}for(let[l,h]of[[4,a],[-4,a],[4,-a],[-4,-a],[a,4],[a,-4],[-a,4],[-a,-4]])n(l,r,h,l,r+8,h,P.gold_brick),t(l,r+9,h,P.lantern);let c=(l,h,f,u,d,p,x,m,g)=>{let _=l+f-1,w=h+u-1,y=5;n(l,i-2,h,_,i,w,P.cobble),n(l+1,i,h+1,_-1,i,w-1,P.oak_planks);for(let S=r;S<r+y;S++)for(let R=l;R<=_;R++)for(let A=h;A<=w;A++){let D=R===l||R===_,O=A===h||A===w;if(D&&O)t(R,S,A,P[x]);else if(D||O){let L=D?A-h:R-l;t(R,S,A,S===r+y-1?P[x]:(S===r+1||S===r+2)&&L%3===2&&L>0?P.glass:P[d])}else t(R,S,A,0)}let b=l+(f>>1),M=m?h:w;t(b,r,M,P.door_oak),t(b,r+1,M,P.door_oak+1),t(b,r+2,M,P[x]),t(b,i,M+(m?-1:1),P.path),t(b+1,r+2,M+(m?-1:1),P.lantern);let v=Math.ceil(u/2)+1;for(let S=0;S<v;S++){let R=r+y+S-1;for(let A=l-1;A<=_+1;A++)t(A,R,h-1+S,s(p,0)),t(A,R,w+1-S,s(p,2));if(h-1+S<w+1-S)for(let A of[l,_])for(let D=h+S;D<=w-S;D++)t(A,R,D,D===h+(u>>1)&&S===1?P.glass_gold:P[d])}if(u%2)for(let S=l-1;S<=_+1;S++)t(S,r+y+v-1,h+(u>>1),P[p+"_slab"]);t(l+1,r,h+1,P.bed),t(_-1,r,h+1,P.bookshelf),t(_-1,r+1,h+1,P.bookshelf),t(b,r+y-1,h+(u>>1),P.lantern),g&&g(l,h,_,w)};c(-27,6,9,9,"brick","stone_brick","oak_log",0,(l,h,f,u)=>{t(l+1,r,u-1,P.furnace),t(l+2,r,u-1,P.furnace),t(f-1,r,u-2,P.anvil),t(f-1,r,u-1,P.chest)}),c(17,11,9,9,"birch_planks","oak_planks","pine_log",1,(l,h,f,u)=>{t(l+1,r,u-1,P.chest),t(l+2,r,u-1,P.chest),t(f-1,r,u-1,P.craft)}),c(-24,-26,9,9,"pine_planks","pine_planks","oak_log",0,(l,h,f,u)=>{t(f-1,r,u-1,P.craft),t(l+1,r,u-1,P.hay)}),c(15,-30,11,11,"marble","moon_planks","moon_log",0,(l,h,f,u)=>{t(l+1,r,u-1,P.anvil),t(f-1,r,u-1,P.crystal_cluster),n(l+4,i,h+4,l+6,i,h+6,P.moon_block)}),c(-13,24,9,7,"oak_planks","brick","birch_log",1),c(6,25,9,7,"cherry_planks","brick","cherry_log",1),c(-34,-12,7,9,"oak_planks","stone_brick","oak_log",0),c(30,-13,7,9,"birch_planks","brick","birch_log",0);for(let[l,h,f]of[[14,5,"red"],[14,-7,"blue"],[-17,-7,"gold"]]){let u=f==="gold"?"yellow":f;n(l,r,h,l+3,r,h,P.oak_planks_slab);for(let[d,p]of[[0,0],[3,0],[0,2],[3,2]])n(l+d,r,h+p,l+d,r+2,h+p,P.oak_planks_fence);for(let d=-1;d<=4;d++)for(let p=-1;p<=3;p++)t(l+d,r+3,h+p,d&1?P["wool_"+u]:P.wool_white);t(l+1,r+1,h,P.lantern),t(l+2,r,h+2,P.chest)}for(let l=22;l<=34;l++)for(let h=20;h<=32;h++)l===22||l===34||h===20||h===32?l===22&&h===26||t(l,r,h,P.oak_planks_fence):l===28?t(l,i,h,P.water):(t(l,i,h,P.farmland),t(l,r,h,ut(l,h,2)<.5?P.wheat2:P.wheat1));n(35,r,21,36,r+1,23,P.hay);for(let l=-36;l<=-26;l++)for(let h=22;h<=33;h++)t(l,i,h,P.sand);for(let l of[24,28,32])t(-35,r,l,P.hay),t(-35,r+1,l,P.pumpkin);for(let[l,h,f,u]of[[-10,16,"cherry_leaves","cherry_log"],[10,-11,"moon_leaves","moon_log"],[-11,-11,"autumn_leaves","oak_log"],[11,17,"cherry_leaves","cherry_log"],[-38,36,"oak_leaves","oak_log"],[38,-34,"birch_leaves","birch_log"],[-37,-36,"pine_leaves","pine_log"]]){n(l,r,h,l,r+4,h,P[u]);for(let d=-3;d<=3;d++)for(let p=-2;p<=2;p++)for(let x=-3;x<=3;x++)(d*d+x*x)/9.5+p*p/4.5<1-.3*ut(l+d+p,h+x,7)&&t(l+d,r+5+p,h+x,P[f]);n(l-1,i,h-1,l+1,i,h+1,P.grass)}for(let l=0;l<8;l++){let h=l*Math.PI/4+.39,f=Math.round(Math.cos(h)*15),u=Math.round(Math.sin(h)*15);n(f,r,u,f,r+2,u,P.stone_brick_fence),t(f,r+3,u,P.lantern)}n(-1,i,19,1,i,21,P.marble),t(0,r,20,P.waystone);for(let[l,h]of[[-7,-9],[7,-9]])n(l,r,h,l,r+1,h,P.marble);n(-3,i,-22,3,i,-20,P.obsidian);for(let l=0;l<=6;l++)t(-3,r+l,-21,l%2?P.moon_block:P.obsidian),t(3,r+l,-21,l%2?P.moon_block:P.obsidian);return n(-3,r+6,-21,3,r+6,-21,P.obsidian),t(0,r+7,-21,P.moon_block),n(-2,r,-21,2,r+5,-21,P.portal),e}function j_(i){let e=[],{x:t,z:n,y:s,k:r}=i,a=(h,f,u,d)=>e.push([t+h,s+f,n+u,d]),o={storm:["obsidian","storm_brick","purple"],dragon:["packed_ice","ice","blue"],worm:["sandstone","gold_brick","gold"],spider:["mossy_brick","mossy_cobble","red"],golem:["basalt","magma","red"],moon:["marble","moon_block","purple"]}[r],c=P[o[0]],l=P[o[1]];for(let h=-21;h<=21;h++)for(let f=-21;f<=21;f++){let u=Math.hypot(h,f);if(u<21.5){for(let d=1;d<14;d++)a(h,d,f,0);a(h,0,f,u>19.6||Math.abs(u-11)<.7||Math.abs(u-5)<.6||u>5&&u<19&&Math.abs(Math.atan2(f,h)/Math.PI*4%1)<.045?l:ut(h,f,6)<.2?P.cobble:c),a(h,-1,f,c),a(h,-2,f,c)}}for(let h=0;h<8;h++){let f=h*Math.PI/4+Math.PI/8,u=Math.round(Math.cos(f)*18),d=Math.round(Math.sin(f)*18),p=h%2?9:6;for(let x=1;x<=p;x++)for(let[m,g]of[[0,0],[1,0],[0,1],[1,1]])a(u+m,x,d+g,x%4===0?l:c);if(a(u,p+1,d,P.lantern),r==="spider")for(let x=2;x<p;x++)for(let m=1;m<4;m++)ut(u+m,x+h,3)<.5&&a(u-Math.sign(u)*m,x,d,P.wool_white);r==="worm"&&h%2&&a(u,p+2,d,P.gold_block)}for(let h=-2;h<=2;h++)for(let f=-2;f<=2;f++)a(h,1,f,Math.max(Math.abs(h),Math.abs(f))===2?P[o[0]==="sandstone"?"sandstone_slab":"stone_brick_slab"]:l);a(0,2,0,P.altar);for(let[h,f]of[[-2,-2],[2,2],[-2,2],[2,-2]])a(h,1,f,l),a(h,2,f,P.lantern);return e}var jM={aksakal:{n:"Bilge Aksakal",cls:"saman",c:"#3c6fb0",t:"Ana hik\xE2ye",hi:"Ho\u015F geldin evlat. Ay her gece biraz daha yakla\u015F\u0131yor\u2026"},demirci:{n:"Demirci Boran",cls:"savasci",c:"#8a4b2a",t:"Demirci \xB7 D\xFCkk\xE2n",hi:"\xC7eli\u011Fin sesini duyuyor musun? Sana iyi bir silah gerek!",shop:1},tuccar:{n:"T\xFCccar Lale",cls:"okcu",c:"#8e2fb5",t:"D\xFCkk\xE2n",hi:"D\xFCnyan\u0131n d\xF6rt yan\u0131ndan mallar! Bak bakal\u0131m.",shop:1},avci:{n:"Avc\u0131 Kara Murat",cls:"golge",c:"#4d6b3a",t:"Av g\xF6revleri",hi:"Boss izleri toplad\u0131m. Cesaretin varsa konu\u015Fal\u0131m."},ayrahibi:{n:"Ay Rahibesi Selene",cls:"buyucu",c:"#5b45c9",t:"Ay s\u0131rlar\u0131",hi:"K\u0131z\u0131l g\xF6zleri g\xF6rd\xFCn m\xFC? O da seni g\xF6rd\xFC\u2026"},ciftci:{n:"\xC7ift\xE7i Emine",cls:"okcu",c:"#c9862f",t:"Tar\u0131m",hi:"Topra\u011Fa iyi bakarsan seni doyurur."}},e1=[{id:"a1",npc:"aksakal",n:"Kartal Kalesi\u2019ne Ho\u015F Geldin",x:"Hayatta kalman\u0131n ilk kural\u0131: odun topla ve bir \xFCretim masas\u0131 yap. Kap\u0131n\u0131n d\u0131\u015F\u0131ndaki a\u011Fa\xE7lar i\u015Fini g\xF6r\xFCr.",g:[["collect","log",6],["craft","craft",1]],r:{xp:60,gold:30,i:{bread:4,torch:8}}},{id:"a2",npc:"aksakal",n:"Ta\u015F\u0131n Sesi",x:"Tahta kazmanla ta\u015F k\u0131r, daha sa\u011Flam aletler \xFCret.",g:[["collect","cobble",16],["craft","stone_pick",1]],r:{xp:80,gold:40,i:{coal:6}},q:"a1"},{id:"a3",npc:"aksakal",n:"Gece Bek\xE7isi",x:"Gece olunca \xF6l\xFCler y\xFCr\xFCr. Surlar\u0131 koru: zombi ve iskeletleri temizle.",g:[["kill","zombie",5],["kill","skeleton",3]],r:{xp:160,gold:80,i:{potion_hp:3}},q:"a2"},{id:"a4",npc:"aksakal",n:"K\u0131z\u0131l G\xF6zler",x:"Ay Canavar\u0131 ak\u015Fam do\u011Far, gece boyunca yakla\u015F\u0131r. Bu gece onun yavrular\u0131n\u0131 avla ve bana Ay K\u0131r\u0131\u011F\u0131 getir.",g:[["kill","moonling",4],["have","moon_shard",2]],r:{xp:320,gold:150,i:{potion_str:2,crystal:6}},q:"a3",l:4},{id:"a5",npc:"aksakal",n:"F\u0131rt\u0131nan\u0131n Kehaneti",x:"Da\u011Flar\u0131n tepesindeki sunakta Karabora uyuyor. Uyand\u0131r\u2026 ve d\xFCnyay\u0131 kurtar.",g:[["boss","storm",1]],r:{xp:3e3,gold:1500,i:{eagle_wings:1,moon_ingot:6}},q:"a4",l:15},{id:"d1",npc:"demirci",n:"Kara Ekmek",x:"Oca\u011F\u0131m s\xF6nd\xFC. Bana k\xF6m\xFCr getir.",g:[["have","coal",10]],r:{xp:70,gold:50,i:{iron_ingot:3}}},{id:"d2",npc:"demirci",n:"Demir \xC7a\u011F\u0131",x:"F\u0131r\u0131nda demir erit ve kendine demir bir z\u0131rh par\xE7as\u0131 d\xF6v.",g:[["craft","iron_ingot",8],["craft","iron_chest",1]],r:{xp:220,gold:120,i:{iron_hammer:1}},q:"d1"},{id:"d3",npc:"demirci",n:"Ay \xD6rs\xFC",x:"Ay \xD6rs\xFC silahlar\u0131 g\xFC\xE7lendirir. Bir silah\u0131n\u0131 +3 seviyesine \xE7\u0131kar.",g:[["upgrade","any",3]],r:{xp:400,gold:260,i:{diamond:3}},q:"d2",l:5},{id:"d4",npc:"demirci",n:"Yanarda\u011F\u0131n Kalbi",x:"K\xFCl Diyar\u0131\u2019ndaki Kor Dev\u2019in \xE7ekirde\u011Fiyle efsane bir \xE7elik d\xF6kece\u011Fim.",g:[["boss","golem",1]],r:{xp:1600,gold:800,i:{ruby:8}},q:"d3",l:12},{id:"v1",npc:"avci",n:"Sekiz Bacak",x:"Ma\u011Fara \xF6r\xFCmcekleri \xE7o\u011Fald\u0131. K\xF6k\xFCn\xFC kaz\u0131.",g:[["kill","spider",6]],r:{xp:130,gold:70,i:{string:8,bow:1,arrow:24}}},{id:"v2",npc:"avci",n:"A\u011F Ana\u2019n\u0131n Yuvas\u0131",x:"Ya\u011Fmur Orman\u0131\u2019ndaki krali\xE7eyi devir. Yumurtayla suna\u011F\u0131na \xE7a\u011F\u0131rabilirsin.",g:[["boss","spider",1]],r:{xp:900,gold:350,i:{ruby:4}},q:"v1",l:5},{id:"v3",npc:"avci",n:"\xC7\xF6l\xFCn Midesi",x:"Kavruk \xC7\xF6l\u2019de Kum Yutan kervanlar\u0131 yutuyor. Boruyu \xE7al, onu y\xFCzeye \xE7ek.",g:[["kill","mummy",4],["boss","worm",1]],r:{xp:1200,gold:500,i:{diamond:5}},q:"v2",l:8},{id:"v4",npc:"avci",n:"K\u0131\u015F\u0131n Son Ejderi",x:"Ayazkanat K\u0131\u015F Diyar\u0131\u2019nda d\xF6n\xFCyor. Yan\u0131na ok al!",g:[["kill","wolf",5],["boss","dragon",1]],r:{xp:1700,gold:750,i:{potion_big:4}},q:"v3",l:11},{id:"s1",npc:"ayrahibi",n:"I\u015F\u0131ldayan Vadi",x:"Kristal Vadi\u2019yi bul ve kristal topla. Haritadaki mor b\xF6lge.",g:[["visit","crystal",1],["have","crystal",8]],r:{xp:180,gold:90,i:{potion_mp:4}}},{id:"s2",npc:"ayrahibi",n:"Diyar Gezgini",x:"Be\u015F farkl\u0131 diyar\u0131 gez. Her biri sana bir \u015Fey f\u0131s\u0131ldayacak.",g:[["biomes","any",5]],r:{xp:260,gold:140,i:{glider:1}},q:"s1"},{id:"s3",npc:"ayrahibi",n:"Gecenin Di\u015Fleri",x:"Kanl\u0131 Ay Aynas\u0131\u2019yla Ay Canavar\u0131\u2019n\u0131 yery\xFCz\xFCne indir ve di\u015Fini s\xF6k.",g:[["boss","moon",1]],r:{xp:2400,gold:1200,i:{star_staff:1}},q:"s2",l:14},{id:"c1",npc:"ciftci",n:"\u0130lk Hasat",x:"\xC7apayla topra\u011F\u0131 s\xFCr, tohum ek, bu\u011Fday bi\xE7.",g:[["collect","wheat",9]],r:{xp:90,gold:60,i:{bread:6,wheat_seed:8}}},{id:"c2",npc:"ciftci",n:"K\xF6y \u015E\xF6leni",x:"\u015E\xF6len i\xE7in \u0131zgara et ve balkaba\u011F\u0131 tatl\u0131s\u0131 gerek.",g:[["have","cooked_beef",6],["have","pumpkin_pie",2]],r:{xp:200,gold:130,i:{eagle_feast:2}},q:"c1"},{id:"t1",npc:"tuccar",n:"Kay\u0131p Sand\u0131klar",x:"Harabelerde ve zindanlarda eski sand\u0131klar var. \xDC\xE7\xFCn\xFC a\xE7.",g:[["chest","any",3]],r:{xp:180,gold:200,i:{potion_speed:2}}}],eS=Object.fromEntries(e1.map(i=>[i.id,i])),Id=[["zombie",8],["skeleton",7],["spider",8],["puffer",5],["slime",8],["mummy",6],["wraith",6],["wolf",7],["imp",6],["moonling",6]];function tS(i,e){let t=(e*7+i*3)%Math.min(Id.length,4+Math.floor(i/2)),n=Id[t];return{id:"h"+e,npc:"avci",n:"Av \u0130lan\u0131 #"+(e+1),x:"K\xF6y meclisinin \xF6d\xFCll\xFC av ilan\u0131.",g:[["kill",n[0],n[1]+Math.min(8,i/3|0)]],r:{xp:90+i*26,gold:60+i*14,i:{potion_hp:1}},rep:1}}var qe=Math.PI*2,ve=Math.exp,be=Math.sin,Ne=()=>Math.random()*2-1,dt=null,Zl=null,sr=null,rr=null,Ld={},pa={sfx:.8,music:.6},Je=i=>{let e=0;return t=>e+=(t-e)*i},Zh=i=>{let e=0;return t=>(e+=(t-e)*i,t-e)},zn=i=>{let e=0;return(t,n)=>(e+=i(t)/n,be(qe*e))},Kl=i=>i>0?1:-1,fa=(i,e,t=.4)=>[.05+4/e,()=>n=>{let s=0;return i.forEach((r,a)=>{let o=n-(r[1]||0);o>0&&(s+=be(qe*r[0]*o)*ve(-o*e)*(1+0*a)+.3*be(qe*r[0]*2*o)*ve(-o*e*1.8))}),s*t}],fi=(i,e,t,n=1,s=3)=>[i,()=>{let r=Je(e);return a=>{let o=Math.floor(a/i*s),c=a-o*i/s;return r(Ne())*ve(-c*t)*n*(1-a/i*.4)}}],t1={step_grass:fi(.13,.22,34,1.1,2),step_dirt:fi(.12,.12,38,1.5,1),step_stone:[.09,()=>{let i=Je(.5);return e=>i(Ne())*ve(-e*70)*.7+be(qe*240*e)*ve(-e*80)*.25}],step_sand:fi(.16,.34,26,.6,2),step_snow:[.17,()=>{let i=Je(.3);return e=>i(Ne())*(.5+.5*Kl(be(qe*90*e)))*ve(-e*20)*.8}],step_wood:[.12,()=>{let i=Je(.2);return e=>i(Ne())*ve(-e*60)+be(qe*170*e)*ve(-e*45)*.5}],step_water:fi(.22,.18,14,1,3),dig_stone:[.14,()=>{let i=Je(.55);return e=>i(Ne())*ve(-e*48)*.9+be(qe*520*e)*ve(-e*70)*.3}],dig_wood:[.15,()=>{let i=Je(.24);return e=>i(Ne())*ve(-e*42)*1.2+be(qe*210*e)*ve(-e*38)*.6}],dig_dirt:fi(.17,.16,28,1.6,2),dig_leaf:fi(.17,.5,22,.7,3),dig_glass:[.2,()=>i=>(be(qe*2400*i)+be(qe*3310*i))*ve(-i*40)*.25+Ne()*ve(-i*90)*.3],dig_metal:[.35,()=>i=>(be(qe*980*i)+.7*be(qe*1560*i)+.4*be(qe*2730*i))*ve(-i*14)*.28],dig_wool:fi(.13,.08,30,2,1),break_stone:fi(.32,.4,20,1.5,5),break_wood:fi(.3,.2,20,2.2,4),break_dirt:fi(.28,.14,18,2.4,4),break_glass:[.6,()=>{let i=[];for(let e=0;e<9;e++)i.push([Math.random()*.25,1800+Math.random()*4200]);return e=>{let t=Ne()*ve(-e*40)*.5;for(let[n,s]of i)e>n&&(t+=be(qe*s*(e-n))*ve(-(e-n)*22)*.2);return t}}],place:[.12,()=>{let i=Je(.2);return e=>i(Ne())*ve(-e*50)*1.2+be(qe*(150+90*ve(-e*40))*e)*ve(-e*36)*.8}],swing:[.24,()=>{let i=0,e=0;return t=>{let n=.05+.42*be(Math.PI*Math.min(1,t/.2))**2;return i+=(Ne()-i)*n,e+=(i-e)*.08,(i-e)*be(Math.PI*Math.min(1,t/.24))*1.5}}],heavy:[.42,()=>{let i=0,e=0;return t=>{let n=.02+.16*be(Math.PI*Math.min(1,t/.36))**2;return i+=(Ne()-i)*n,e+=(i-e)*.03,(i-e)*be(Math.PI*Math.min(1,t/.42))*3}}],hit:[.26,()=>{let i=Je(.32),e=zn(t=>60+190*ve(-t*34));return(t,n)=>i(Ne())*ve(-t*46)*1.7+e(t,n)*ve(-t*17)*.95}],crit:[.5,()=>{let i=Je(.6),e=zn(t=>50+260*ve(-t*26));return(t,n)=>i(Ne())*ve(-t*34)*1.5+e(t,n)*ve(-t*11)+(be(qe*1870*t)+be(qe*2790*t))*ve(-t*13)*.2}],slash:[.3,()=>{let i=Zh(.35);return e=>i(Ne())*ve(-e*22)*.9*(e<.02?e/.02:1)+be(qe*(3200-4e3*e)*e)*ve(-e*20)*.12}],clang:[.5,()=>i=>(be(qe*1240*i)+.8*be(qe*1893*i)+.6*be(qe*2920*i)+.4*be(qe*4177*i))*ve(-i*10)*.22+Ne()*ve(-i*120)*.4],hurt:[.3,()=>{let i=zn(t=>330-520*t),e=Je(.3);return(t,n)=>(i(t,n)*.5+Kl(i(0,n))*.12+e(Ne())*.5)*ve(-t*11)}],die:[.9,()=>{let i=zn(t=>260*ve(-t*2.2)),e=Je(.12);return(t,n)=>(i(t,n)*.6+e(Ne())*1.4)*ve(-t*4)}],bow:[.3,()=>{let i=zn(t=>120+260*ve(-t*40)),e=Je(.3);return(t,n)=>i(t,n)*ve(-t*20)*.8+e(Ne())*ve(-t*30)*.6}],arrow:[.18,()=>{let i=Je(.3);return e=>i(Ne())*ve(-e*60)*1.2+be(qe*310*e)*ve(-e*34)*.6*(1+be(qe*42*e))}],fire:[.7,()=>{let i=Je(.12),e=Je(.4);return t=>(i(Ne())*2.4+e(Ne())*.35)*Math.min(1,t*30)*ve(-t*5)}],ice:[.7,()=>i=>[2100,2790,3530,4460].reduce((e,t,n)=>e+(i>n*.05?be(qe*t*(i-n*.05))*ve(-(i-n*.05)*9):0),0)*.17+Ne()*ve(-i*24)*.35],bolt:[.55,()=>{let i=Je(.7),e=1;return t=>(Math.random()<.02&&(e=Math.random()),i(Ne())*e*ve(-t*7)*1.1+Kl(be(qe*(110+Math.random()*30)*t))*ve(-t*9)*.22)}],star:[.8,()=>{let i=zn(e=>1500-1e3*e);return(e,t)=>(i(e,t)*.35+be(qe*2637*e)*.2+be(qe*1975*e)*.2)*ve(-e*5)}],explode:[1.6,()=>{let i=Je(.06),e=Je(.3),t=zn(n=>28+70*ve(-n*9));return(n,s)=>Math.tanh((i(Ne())*5+e(Ne())*ve(-n*16)*1.6)*ve(-n*3)+t(n,s)*ve(-n*3.2)*1.3)}],thunder:[3.2,()=>{let i=Je(.03),e=Je(.5),t=1;return n=>(Math.random()<4e-4&&(t=.4+Math.random()),Math.tanh(i(Ne())*9*t*ve(-n*1.2)+e(Ne())*ve(-n*18)*1.2))}],level:fa([[523,0],[659,.09],[784,.18],[1047,.27],[1319,.4],[1568,.5]],3.2,.2),quest:fa([[587,0],[880,.13],[1175,.26]],3.4,.26),coin:fa([[1568,0],[2093,.06]],12,.2),pick:[.13,()=>{let i=zn(e=>520+2600*e);return(e,t)=>i(e,t)*ve(-e*26)*.4}],ui:[.07,()=>i=>be(qe*(880+600*ve(-i*90))*i)*ve(-i*60)*.3],open:[.22,()=>{let i=zn(t=>280+900*t),e=Je(.3);return(t,n)=>(i(t,n)*.3+e(Ne())*.25)*be(Math.PI*Math.min(1,t/.22))}],bad:fa([[196,0],[155,.1]],9,.3),eat:[.42,()=>{let i=Je(.3);return e=>{let t=e%.14;return i(Ne())*ve(-t*42)*1.3}}],drink:[.6,()=>i=>{let e=i%.15;return be(qe*(300+e*1700)*e)*ve(-e*22)*.45}],heal:fa([[660,0],[830,.1],[990,.2],[1320,.3]],3,.17),craft:[.5,()=>{let i=Je(.4);return e=>{let t=e%.17;return(i(Ne())*ve(-t*50)+be(qe*620*t)*ve(-t*40)*.5)*(e<.5?1:0)}}],anvil:[1.1,()=>i=>(be(qe*1410*i)+.7*be(qe*2230*i)+.5*be(qe*3390*i)+.3*be(qe*705*i))*ve(-i*4.5)*.26+Ne()*ve(-i*100)*.6],jump:[.14,()=>{let i=Je(.18);return e=>i(Ne())*be(Math.PI*e/.14)*.7}],land:[.2,()=>{let i=Je(.09);return e=>i(Ne())*ve(-e*26)*3}],wing:[.4,()=>{let i=Je(.07);return e=>i(Ne())*be(Math.PI*Math.min(1,e/.4))**2*3.2}],splash:[.7,()=>{let i=Je(.22);return e=>i(Ne())*ve(-e*6)*1.6*(.6+.4*be(qe*17*e))}],portal:[1.4,()=>{let i=zn(e=>200+be(e*24)*70+500*e);return(e,t)=>(i(e,t)*.35+be(qe*880*e)*.08)*be(Math.PI*e/1.4)}],door:[.3,()=>{let i=Je(.2);return e=>i(Ne())*ve(-e*26)*1.6+Kl(be(qe*(95+e*60)*e))*ve(-e*14)*.12}],chest:[.5,()=>{let i=Je(.15);return e=>i(Ne())*ve(-e*14)*1.6+be(qe*(120+240*e)*e)*ve(-e*7)*.25}],fuse:[1.4,()=>{let i=Zh(.3);return e=>i(Ne())*.5*Math.min(1,e*4)}],zombie:[.95,()=>{let i=Je(.18),e=0;return(t,n)=>(e+=(92+be(t*9)*16-t*22)/n,i((e%1*2-1)*.9+Ne()*.5)*be(Math.PI*t/.95)*1.1)}],skeleton:[.4,()=>{let i=Je(.6);return e=>{let t=e%.075;return i(Ne())*ve(-t*120)*.8+be(qe*1100*t)*ve(-t*110)*.4}}],hiss:[.7,()=>{let i=Zh(.45);return e=>i(Ne())*be(Math.PI*e/.7)*(.7+.3*be(qe*31*e))*.7}],growl:[.8,()=>{let i=Je(.2),e=0;return(t,n)=>(e+=(64+Ne()*20)/n,i(e%1*2-1+Ne()*.4)*be(Math.PI*t/.8)*1.2)}],squish:[.3,()=>{let i=zn(e=>180+500*be(e*22));return(e,t)=>i(e,t)*ve(-e*11)*.5}],moo:[1.1,()=>{let i=Je(.12),e=0;return(t,n)=>(e+=(138-t*22+be(t*30)*2)/n,i(e%1*2-1)*be(Math.PI*t/1.1)*1.6)}],oink:[.35,()=>{let i=Je(.3),e=0;return(t,n)=>(e+=(170+be(t*60)*50)/n,i(e%1*2-1+Ne()*.5)*be(Math.PI*t/.35)*.7)}],baa:[.8,()=>{let i=Je(.3),e=0;return(t,n)=>(e+=(330+be(qe*11*t)*26)/n,i(e%1*2-1)*be(Math.PI*t/.8)*.7)}],cluck:[.22,()=>{let i=zn(e=>700+500*be(e*40));return(e,t)=>i(e,t)*ve(-e*18)*.35}],roar:[2.4,()=>{let i=Je(.13),e=Je(.05),t=0,n=0;return(s,r)=>{let a=Math.min(1,s*7)*ve(-Math.max(0,s-.9)*2.2);return t+=(58+22*be(s*4)+Ne()*26)/r,n+=(87+Ne()*30-s*14)/r,Math.tanh((i((t%1*2-1)*1.3+(n%1*2-1)+Ne()*.9)*1.7+e(Ne())*3)*a)}}],moonroar:[3,()=>{let i=Je(.2),e=0,t=0,n=0;return(s,r)=>{let a=Math.min(1,s*3)*ve(-Math.max(0,s-1.6)*2);return e+=(210+260*be(s*1.7)**2+Ne()*60)/r,t+=(46+Ne()*18)/r,n+=(640+500*be(s*2.3)+Ne()*160)/r,Math.tanh(i((e%1*2-1)*.7+(t%1*2-1)*1.4+be(qe*n)*.35+Ne()*.4)*1.9*a)}}],beam:[1.6,()=>{let i=0,e=Je(.25);return(t,n)=>(i+=(70+be(t*50)*12)/n,e(i%1*2-1+(i*2.01%1*2-1)*.6)*be(Math.PI*t/1.6)*.7)}]};function iS(){if(dt){dt.resume();return}try{dt=new(window.AudioContext||window.webkitAudioContext)}catch{return}Zl=dt.createDynamicsCompressor(),Zl.connect(dt.destination),sr=dt.createGain(),sr.gain.value=pa.sfx,sr.connect(Zl),rr=dt.createGain(),rr.gain.value=0;let i=dt.createConvolver(),e=dt.sampleRate*1.6|0,t=dt.createBuffer(2,e,dt.sampleRate);for(let n=0;n<2;n++){let s=t.getChannelData(n);for(let r=0;r<e;r++)s[r]=Ne()*ve(-r/e*6)*.5}i.buffer=t,rr.connect(i),i.connect(Zl),dt.resume(),Nd()}var sS=i=>{rr&&rr.gain.setTargetAtTime(i*.5,dt.currentTime,.4)};function n1(i){let e=Ld[i];if(e)return e;let t=t1[i];if(!t)return null;let n=dt.sampleRate>32e3?dt.sampleRate/2:dt.sampleRate,s=t[0]*n|0;e=dt.createBuffer(1,s,n);let r=e.getChannelData(0),a=t[1]();for(let o=0;o<s;o++){let c=a(o/n,n);r[o]=Math.max(-1,Math.min(1,c))*(o>s-200?(s-o)/200:1)}return Ld[i]=e}var di={x:0,y:0,z:0,yaw:0},rS=(i,e)=>{di.x=i.x,di.y=i.y,di.z=i.z,di.yaw=e},Kh={};function Ut(i,e={}){if(!dt||pa.sfx<=0)return;let t=dt.currentTime;if(Kh[i]&&t-Kh[i]<.035)return;let n=e.v??1,s=0;if(e.x!==void 0){let l=e.x-di.x,h=(e.y??di.y)-di.y,f=e.z-di.z,u=Math.hypot(l,h,f),d=e.far||34;if(u>d)return;n*=Math.pow(1-u/d,1.6),u>1&&(s=Math.max(-.8,Math.min(.8,(l*-Math.cos(di.yaw)+f*Math.sin(di.yaw))/u)))}if(n<.01)return;Kh[i]=t;let r=n1(i);if(!r)return;let a=dt.createBufferSource();a.buffer=r,a.playbackRate.value=(e.r||1)*(.94+Math.random()*.12);let o=dt.createGain();o.gain.value=n,a.connect(o);let c=o;dt.createStereoPanner&&s&&(c=dt.createStereoPanner(),c.pan.value=s,o.connect(c)),c.connect(sr),c.connect(rr),a.start()}function aS(i,e){pa[i]=e,i==="sfx"&&sr&&(sr.gain.value=e)}var ps=null,ir=null,Dd="./",da=[],oS=i=>Dd=i;function lS(i){i!==ir&&(ir=i,Nd())}function Nd(){if(!dt||!ir||ps&&ps.k===ir)return;let i=new Audio(Dd+"music/"+ir+".mp3");i.loop=!0,i.volume=0,i.play().catch(()=>{}),ps={k:ir,a:i,v:0},da.push(ps)}function cS(i,e=1){for(let t=da.length-1;t>=0;t--){let n=da[t],s=n===ps?1:0;n.v+=(s-n.v)*Math.min(1,i*(s?1.1:1.9)),n.a.volume=Math.max(0,Math.min(1,n.v*pa.music*e)),!s&&n.v<.02?(n.a.pause(),n.a.removeAttribute("src"),da.splice(t,1)):s&&n.a.paused&&pa.music>0&&!document.hidden&&n.a.play().catch(()=>{})}}document.addEventListener("visibilitychange",()=>{dt&&(document.hidden?(da.forEach(i=>i.a.pause()),dt.suspend()):(dt.resume(),ps&&ps.a.play().catch(()=>{})))});var ma=Math.sin,ga=Math.cos,i1=Math.PI*2,Jl=(i,e,t,n,s,r,a={})=>{let o=0;for(let c of i.mobs.m.values()){if(c.dead)continue;let l=c.p.x-e,h=c.p.z-n,f=Math.hypot(l,h);f<s+c.w&&t>c.p.y+c.oy-4&&t<c.p.y+c.oy+c.h+4&&(i.strike(c,r,{dx:l/(f||1),dz:h/(f||1),kb:6,...a}),o++)}return o},$l=i=>({x:ma(i.me.yaw),z:ga(i.me.yaw)}),fS={whirl:{n:"Kas\u0131rga",ic:"\u{1F300}",mp:18,cd:7,d:"D\xF6nerek \xE7evrendeki herkese 3 kez vurursun.",f(i){for(let e=0;e<3;e++)i.after(e*.2,()=>{i.swingAnim("sword",e,.26),i.wave(i.me.p,4.4,"#ffd9a0"),Ut("heavy"),Jl(i,i.me.p.x,i.me.p.y,i.me.p.z,4.2,i.pow()*.85)});i.spin=.62}},slam:{n:"Yer Sarsan",ic:"\u{1F528}",mp:24,cd:11,d:"S\u0131\xE7ray\u0131p yere iner, d\xFC\u015Fmanlar\u0131 sersemletirsin.",f(i){let e=i.me,t=$l(i);e.v.y=9.5,e.imp.x=t.x*7,e.imp.z=t.z*7,i.swingAnim("hammer",0,.8),i.onLand=()=>{i.wave(e.p,6,"#ffb052"),i.eng.shake=1.4,Ut("explode",{v:.8}),i.dust(e.p.x,e.p.y,e.p.z,"#b9a88a",30),Jl(i,e.p.x,e.p.y,e.p.z,6,i.pow()*2.1,{stun:1.6,kb:10})}}},wall:{n:"Demir Duvar",ic:"\u{1F6E1}\uFE0F",mp:20,cd:18,d:"6 sn boyunca ald\u0131\u011F\u0131n hasar %70 azal\u0131r.",f(i){i.buff("wall",6),i.wave(i.me.p,3,"#a9d4ff"),Ut("clang")}},volley:{n:"Ok Ya\u011Fmuru",ic:"\u{1F3F9}",mp:24,cd:10,d:"Hedef b\xF6lgeye ok ya\u011Fd\u0131r\u0131r.",f(i){let e=i.aimPoint(30);i.fx.ring({x:e.x,y:e.y,z:e.z,r:4.6,t:.5,c:"#7dff9a"});for(let t=0;t<16;t++)i.after(.35+t*.055,()=>{let n=e.x+(Math.random()-.5)*8,s=e.z+(Math.random()-.5)*8;i.mobs.shoot({k:"arrow",x:n,y:e.y+15,z:s,dx:.2,dy:-3,dz:.1,own:!0,dmg:i.pow()*.75,glow:"#7dff9a"}),t%3===0&&Ut("bow",{v:.5})})}},dash:{n:"R\xFCzg\xE2r Ad\u0131m\u0131",ic:"\u{1F4A8}",mp:12,cd:4,d:"Hareket y\xF6n\xFCne h\u0131zla at\u0131l\u0131rs\u0131n, hasar almazs\u0131n.",f(i){let e=i.me,t=i.moveDir();e.imp.x=t.x*21,e.imp.z=t.z*21,e.iframe=.45,e.v.y=Math.max(e.v.y,2),Ut("wing"),i.trailGlow("#9affd0",.4)}},trap:{n:"Ay\u0131 Kapan\u0131",ic:"\u{1FAA4}",mp:16,cd:9,d:"\xD6n\xFCne kapan kurar; basan sersemler ve hasar al\u0131r.",f(i){let e={...i.me.p},t=$l(i);e.x+=t.x*2.4,e.z+=t.z*2.4,i.zone({x:e.x,y:e.y,z:e.z,r:1.9,T:12,c:"#ffb352",iv:.2,once:1,hit:n=>i.strike(n,i.pow()*2.2,{stun:2.6,kb:0})}),Ut("clang")}},meteor:{n:"Meteor",ic:"\u2604\uFE0F",mp:36,cd:9,d:"G\xF6kten alevli bir meteor \xE7a\u011F\u0131r\u0131r.",f(i){let e=i.aimPoint(34);i.fx.ring({x:e.x,y:e.y,z:e.z,r:5.2,t:.9,c:"#ff8a3a"}),i.after(.35,()=>i.mobs.shoot({k:"meteor",x:e.x-9,y:e.y+19,z:e.z-5,dx:9,dy:-19,dz:5,own:!0,dmg:i.pow()*3.2,fx:"burn"})),Ut("fire")}},frost:{n:"Buz Halkas\u0131",ic:"\u2744\uFE0F",mp:24,cd:11,d:"\xC7evrendeki d\xFC\u015Fmanlar\u0131 dondurup yava\u015Flat\u0131r.",f(i){let e=i.me;i.wave(e.p,7,"#8fe8ff"),Ut("ice",{v:1.2}),i.eng.glow.emit(e.p.x,e.p.y+.5,e.p.z,"#a9f0ff",50,{spd:12,size:.5,life:.7,flat:1}),Jl(i,e.p.x,e.p.y,e.p.z,7,i.pow()*1.3,{fx:"slow",stun:1.3,kb:3})}},blink:{n:"Y\u0131ld\u0131z Kap\u0131s\u0131",ic:"\u2728",mp:16,cd:5,d:"Bakt\u0131\u011F\u0131n y\xF6ne \u0131\u015F\u0131nlan\u0131rs\u0131n.",f(i){i.blink(11,"#c79bff")}},shadow:{n:"G\xF6lge At\u0131l\u0131m\u0131",ic:"\u{1F5E1}\uFE0F",mp:18,cd:6,d:"D\xFC\u015Fmanlar\u0131n i\xE7inden ge\xE7ip kritik vurursun.",f(i){let e=i.me,t=$l(i),n={...e.p};e.iframe=.4,i.blink(8,"#1fe0d0",!0);let s=e.p;for(let r of i.mobs.m.values()){if(r.dead)continue;let a=Math.hypot(s.x-n.x,s.z-n.z)||1,o=Math.max(0,Math.min(1,((r.p.x-n.x)*(s.x-n.x)+(r.p.z-n.z)*(s.z-n.z))/(a*a)));Math.hypot(n.x+(s.x-n.x)*o-r.p.x,n.z+(s.z-n.z)*o-r.p.z)<2+r.w&&Math.abs(r.p.y+r.oy-n.y)<5+r.h&&i.strike(r,i.pow()*2,{crit:!0,kb:2,dx:t.x,dz:t.z})}Ut("slash")}},fan:{n:"B\u0131\xE7ak Yelpazesi",ic:"\u{1F52A}",mp:18,cd:6,d:"Zehirli b\u0131\xE7aklar f\u0131rlat\u0131r.",f(i){let e=i.me;i.swingAnim("dagger",1,.3);for(let t=-3;t<=3;t++){let n=e.yaw+t*.13,s=Math.cos(e.pitch);i.mobs.shoot({k:"knife",x:e.p.x+ma(n)*.6,y:e.p.y+1.4,z:e.p.z+ga(n)*.6,dx:ma(n)*s,dy:Math.sin(e.pitch)+.03,dz:ga(n)*s,own:!0,dmg:i.pow()*.9,fx:"poison"})}Ut("swing")}},smoke:{n:"Duman Perdesi",ic:"\u{1F32B}\uFE0F",mp:20,cd:16,d:"5 sn g\xF6r\xFCnmez olur ve h\u0131zlan\u0131rs\u0131n.",f(i){let e=i.me;e.invis=5,i.buff("speed",5),i.eng.glow.emit(e.p.x,e.p.y+1,e.p.z,"#3a4358",40,{spd:4,size:1.6,life:1.4,smoke:.7,grow:1}),Ut("hiss")}},heal:{n:"Ruh \u015Eifas\u0131",ic:"\u{1F49A}",mp:30,cd:10,d:"Kendini ve yak\u0131ndaki dostlar\u0131n\u0131 iyile\u015Ftirir.",f(i){let e=Math.round(34+i.me.lvl*3+i.me.st.int*4);i.heal(e),i.send({t:"heal",x:i.me.p.x,z:i.me.p.z,r:10,v:e}),i.wave(i.me.p,6,"#7dffa0"),Ut("heal")}},bolt:{n:"Zincir \u015Eim\u015Fek",ic:"\u26A1",mp:26,cd:7,d:"D\xFC\u015Fmandan d\xFC\u015Fmana s\u0131\xE7rayan y\u0131ld\u0131r\u0131m.",f(i){let e=i.aimMob(24,.5);if(!e)return Ut("bad"),!1;i.eng.flash=.5;let t=i.handPos();i.fx.bolt(t,i.mid(e),"#ffe98a",3),i.send({t:"zap",a:[t.x,t.y,t.z],b:i.mid(e).toArray(),c:"#ffe98a"}),Ut("bolt",{v:1.2}),i.strike(e,i.pow()*2,{fx:"chain",kb:3}),i.chain(e,i.pow()*1.3,5)}},totem:{n:"F\u0131rt\u0131na Totemi",ic:"\u{1FAB5}",mp:32,cd:18,d:"10 sn \xE7evresini \xE7arpan bir totem diker.",f(i){let e={...i.me.p},t=$l(i);e.x+=t.x*1.6,e.z+=t.z*1.6,i.zone({x:e.x,y:e.y,z:e.z,r:7,T:10,c:"#ffe14a",iv:.9,mesh:1,hit:n=>{i.fx.bolt(i.v3(e.x,e.y+2.2,e.z),i.mid(n),"#ffe14a",1),i.strike(n,i.pow()*.7,{kb:1,stun:.2})}}),Ut("place")}},dive:{n:"Kartal Dal\u0131\u015F\u0131",ic:"\u{1F985}",mp:22,cd:9,d:"G\xF6\u011Fe y\xFCkselip hedefe \xE7ak\u0131l\u0131rs\u0131n.",f(i){let e=i.me;e.v.y=15,e.iframe=.5,Ut("wing"),i.after(.55,()=>{let t=i.aimPoint(22),n=t.x-e.p.x,s=t.z-e.p.z;e.v.y=-26,e.imp.x=n*3.2,e.imp.z=s*3.2,e.iframe=1,i.trailGlow("#ffe08a",.6),i.onLand=()=>{e.imp.x=e.imp.z=0,i.wave(e.p,5.6,"#ffd76a"),i.eng.shake=1.3,Ut("explode",{v:.7}),Jl(i,e.p.x,e.p.y,e.p.z,5.6,i.pow()*2.4,{stun:.8,kb:11})}})}},feather:{n:"T\xFCy F\u0131rt\u0131nas\u0131",ic:"\u{1FAB6}",mp:22,cd:8,d:"D\xF6rt yana kutsal t\xFCyler sa\xE7ar.",f(i){let e=i.me;for(let t=0;t<18;t++){let n=t/18*i1;i.mobs.shoot({k:"feather",x:e.p.x+ma(n)*.7,y:e.p.y+1.2,z:e.p.z+ga(n)*.7,dx:ma(n),dy:.02,dz:ga(n),own:!0,dmg:i.pow()*1.1,pierce:2})}Ut("wing",{v:1.3})}},aura:{n:"G\xF6klerin Nuru",ic:"\u{1F31F}",mp:34,cd:22,d:"10 sn sald\u0131r\u0131 g\xFCc\xFC artar, can\u0131n yenilenir. Dostlar\u0131 da etkiler.",f(i){i.buff("str",10),i.buff("regen",10),i.send({t:"bless",x:i.me.p.x,z:i.me.p.z,r:12}),i.wave(i.me.p,7,"#ffe9a0"),Ut("level",{v:.6})}}},dS=[1,3,6];export{Qt as a,Gi as b,vr as c,U as d,wn as e,Ae as f,Kn as g,Vt as h,We as i,Dn as j,_t as k,Ni as l,ht as m,_o as n,Dc as o,Uc as p,zs as q,Fc as r,ss as s,mt as t,Bc as u,Ht as v,vy as w,ln as x,by as y,us as z,Nn as A,Un as B,Et as C,ut as D,Wt as E,My as F,Sy as G,v_ as H,wy as I,Ty as J,Xi as K,Fn as L,Dy as M,Ny as N,yd as O,zy as P,w_ as Q,A_ as R,Oh as S,Bh as T,Hy as U,Gy as V,Hh as W,EM as X,AM as Y,RM as Z,O_ as _,B_ as $,Td as aa,Ad as ba,LM as ca,DM as da,NM as ea,GM as fa,VM as ga,WM as ha,ua as ia,$_ as ja,Pd as ka,JM as la,$M as ma,jM as na,e1 as oa,eS as pa,tS as qa,iS as ra,sS as sa,rS as ta,Ut as ua,aS as va,oS as wa,lS as xa,cS as ya,fS as za,dS as Aa};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
