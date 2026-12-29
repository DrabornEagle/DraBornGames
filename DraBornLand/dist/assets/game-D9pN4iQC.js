import{i as nn,e as en,$ as Jt,l as hu,p as du,a as pu,t as Ln,m as $o,n as Ee,o as Un,s as mu,b as Nr,d as Ko,c as je,f as Ta,g as In,q as ni,h as Fr,j as gu,r as Or,k as _u,u as vu,v as ve,w as xu,x as rr,y as jo,z as Zo,A as gc,B as Jo,C as Mu,D as yu,E as Qo}from"./index-CuVoIbxZ.js";const Mo="180",Su=0,tl=1,Eu=2,_c=1,bu=2,Tn=3,jn=0,Fe=1,rn=2,Yn=0,Wi=1,Aa=2,el=3,nl=4,Tu=5,fi=100,Au=101,wu=102,Ru=103,Cu=104,Pu=200,Du=201,Lu=202,Uu=203,wa=204,Ra=205,Iu=206,Nu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Hu=213,Gu=214,Ca=0,Pa=1,Da=2,Yi=3,La=4,Ua=5,Ia=6,Na=7,yo=0,Vu=1,Wu=2,$n=0,Xu=1,qu=2,Yu=3,$u=4,Ku=5,ju=6,Zu=7,vc=300,$i=301,Ki=302,Fa=303,Oa=304,Ds=306,Ba=1e3,di=1001,za=1002,ke=1003,Ju=1004,xr=1005,dn=1006,Os=1007,pi=1008,_n=1009,xc=1010,Mc=1011,br=1012,So=1013,_i=1014,pn=1015,Dr=1016,Eo=1017,bo=1018,Tr=1020,yc=35902,Sc=35899,Ec=1021,bc=1022,sn=1023,Ar=1026,wr=1027,To=1028,Ao=1029,Tc=1030,wo=1031,Ro=1033,ms=33776,gs=33777,_s=33778,vs=33779,ka=35840,Ha=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Ka=37810,ja=37811,Za=37812,Ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,ro=37819,so=37820,ao=37821,oo=36492,lo=36494,co=36495,uo=36283,fo=36284,ho=36285,po=36286,Qu=3200,tf=3201,Ac=0,ef=1,Wn="",ze="srgb",ji="srgb-linear",Ss="linear",re="srgb",yi=7680,il=519,nf=512,rf=513,sf=514,wc=515,af=516,of=517,lf=518,cf=519,mo=35044,rl="300 es",mn=2e3,Es=2001;class tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xs=Math.PI/180,go=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function uf(i,t){return(i%t+t)%t}function Bs(i,t,e){return(1-e)*i+e*t}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],m=n[r+2],p=n[r+3];const g=s[a+0],f=s[a+1],_=s[a+2],h=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=m,t[e+3]=p;return}if(o===1){t[e+0]=g,t[e+1]=f,t[e+2]=_,t[e+3]=h;return}if(p!==h||c!==g||l!==f||m!==_){let d=1-o;const u=c*g+l*f+m*_+p*h,x=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const w=Math.sqrt(M),A=Math.atan2(w,u*x);d=Math.sin(d*A)/w,o=Math.sin(o*A)/w}const v=o*x;if(c=c*d+g*v,l=l*d+f*v,m=m*d+_*v,p=p*d+h*v,d===1-o){const w=1/Math.sqrt(c*c+l*l+m*m+p*p);c*=w,l*=w,m*=w,p*=w}}t[e]=c,t[e+1]=l,t[e+2]=m,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],m=n[r+3],p=s[a],g=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+m*p+c*f-l*g,t[e+1]=c*_+m*g+l*p-o*f,t[e+2]=l*_+m*f+o*g-c*p,t[e+3]=m*_-o*p-c*g-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),m=o(r/2),p=o(s/2),g=c(n/2),f=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=g*m*p+l*f*_,this._y=l*f*p-g*m*_,this._z=l*m*_+g*f*p,this._w=l*m*p-g*f*_;break;case"YXZ":this._x=g*m*p+l*f*_,this._y=l*f*p-g*m*_,this._z=l*m*_-g*f*p,this._w=l*m*p+g*f*_;break;case"ZXY":this._x=g*m*p-l*f*_,this._y=l*f*p+g*m*_,this._z=l*m*_+g*f*p,this._w=l*m*p-g*f*_;break;case"ZYX":this._x=g*m*p-l*f*_,this._y=l*f*p+g*m*_,this._z=l*m*_-g*f*p,this._w=l*m*p+g*f*_;break;case"YZX":this._x=g*m*p+l*f*_,this._y=l*f*p+g*m*_,this._z=l*m*_-g*f*p,this._w=l*m*p-g*f*_;break;case"XZY":this._x=g*m*p-l*f*_,this._y=l*f*p-g*m*_,this._z=l*m*_+g*f*p,this._w=l*m*p+g*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],m=e[6],p=e[10],g=n+o+p;if(g>0){const f=.5/Math.sqrt(g+1);this._w=.25/f,this._x=(m-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>p){const f=2*Math.sqrt(1+n-o-p);this._w=(m-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>p){const f=2*Math.sqrt(1+o-n-p);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+m)/f}else{const f=2*Math.sqrt(1+p-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+m)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,m=e._w;return this._x=n*m+a*o+r*l-s*c,this._y=r*m+a*c+s*o-n*l,this._z=s*m+a*l+n*c-r*o,this._w=a*m-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),m=Math.atan2(l,o),p=Math.sin((1-e)*m)/l,g=Math.sin(e*m)/l;return this._w=a*p+this._w*g,this._x=n*p+this._x*g,this._y=r*p+this._y*g,this._z=s*p+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),m=2*(o*e-s*r),p=2*(s*n-a*e);return this.x=e+c*l+a*p-o*m,this.y=n+c*m+o*l-s*p,this.z=r+c*p+s*m-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zs.copy(this).projectOnVector(t),this.sub(zs)}reflect(t){return this.sub(zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zs=new B,sl=new Lr;class Wt{constructor(t,e,n,r,s,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){const m=this.elements;return m[0]=t,m[1]=r,m[2]=o,m[3]=e,m[4]=s,m[5]=c,m[6]=n,m[7]=a,m[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],m=n[4],p=n[7],g=n[2],f=n[5],_=n[8],h=r[0],d=r[3],u=r[6],x=r[1],M=r[4],v=r[7],w=r[2],A=r[5],R=r[8];return s[0]=a*h+o*x+c*w,s[3]=a*d+o*M+c*A,s[6]=a*u+o*v+c*R,s[1]=l*h+m*x+p*w,s[4]=l*d+m*M+p*A,s[7]=l*u+m*v+p*R,s[2]=g*h+f*x+_*w,s[5]=g*d+f*M+_*A,s[8]=g*u+f*v+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],m=t[8];return e*a*m-e*o*l-n*s*m+n*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],m=t[8],p=m*a-o*l,g=o*c-m*s,f=l*s-a*c,_=e*p+n*g+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const h=1/_;return t[0]=p*h,t[1]=(r*l-m*n)*h,t[2]=(o*n-r*a)*h,t[3]=g*h,t[4]=(m*e-r*c)*h,t[5]=(r*s-o*e)*h,t[6]=f*h,t[7]=(n*c-l*e)*h,t[8]=(a*e-n*s)*h,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ks.makeScale(t,e)),this}rotate(t){return this.premultiply(ks.makeRotation(-t)),this}translate(t,e){return this.premultiply(ks.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ks=new Wt;function Rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){const i=bs("canvas");return i.style.display="block",i}const al={};function Rr(i){i in al||(al[i]=!0,console.warn(i))}function hf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ol=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){const i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===re&&(r.r=Rn(r.r),r.g=Rn(r.g),r.b=Rn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wn?Ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:Ss,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:re,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const Qt=df();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=bs("canvas")),Si.width=t.width,Si.height=t.height;const r=Si.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class Co{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hs(r[a].image)):s.push(Hs(r[a]))}else s=Hs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Hs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;const Gs=new B;class Le extends tr{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=di,r=di,s=dn,a=pi,o=sn,c=_n,l=Le.DEFAULT_ANISOTROPY,m=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Kn(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=vc;Le.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,r=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],m=c[4],p=c[8],g=c[1],f=c[5],_=c[9],h=c[2],d=c[6],u=c[10];if(Math.abs(m-g)<.01&&Math.abs(p-h)<.01&&Math.abs(_-d)<.01){if(Math.abs(m+g)<.1&&Math.abs(p+h)<.1&&Math.abs(_+d)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,w=(u+1)/2,A=(m+g)/4,R=(p+h)/4,I=(_+d)/4;return M>v&&M>w?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=R/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=I/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=R/s,r=I/s),this.set(n,r,s,e),this}let x=Math.sqrt((d-_)*(d-_)+(p-h)*(p-h)+(g-m)*(g-m));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(p-h)/x,this.z=(g-m)/x,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends tr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Le(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends _f{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cc extends Le{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends Le{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(s,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),zr.subVectors(this.max,sr),Ei.subVectors(t.a,sr),bi.subVectors(t.b,sr),Ti.subVectors(t.c,sr),Nn.subVectors(bi,Ei),Fn.subVectors(Ti,bi),ii.subVectors(Ei,Ti);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-ii.z,ii.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,ii.z,0,-ii.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-ii.y,ii.x,0];return!Vs(e,Ei,bi,Ti,zr)||(e=[1,0,0,0,1,0,0,0,1],!Vs(e,Ei,bi,Ti,zr))?!1:(kr.crossVectors(Nn,Fn),e=[kr.x,kr.y,kr.z],Vs(e,Ei,bi,Ti,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xn=[new B,new B,new B,new B,new B,new B,new B,new B],Je=new B,Br=new Jn,Ei=new B,bi=new B,Ti=new B,Nn=new B,Fn=new B,ii=new B,sr=new B,zr=new B,kr=new B,ri=new B;function Vs(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ri.fromArray(i,s);const o=r.x*Math.abs(ri.x)+r.y*Math.abs(ri.y)+r.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),m=n.dot(ri);if(Math.max(-Math.max(c,l,m),Math.min(c,l,m))>o)return!1}return!0}const xf=new Jn,ar=new B,Ws=new B;class xi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);const e=ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ar,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ws.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Ws)),this.expandByPoint(ar.copy(t.center).sub(Ws))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Mn=new B,Xs=new B,Hr=new B,On=new B,qs=new B,Gr=new B,Ys=new B;class Ls{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Xs.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Xs);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=On.dot(this.direction),c=-On.dot(Hr),l=On.lengthSq(),m=Math.abs(1-a*a);let p,g,f,_;if(m>0)if(p=a*c-o,g=a*o-c,_=s*m,p>=0)if(g>=-_)if(g<=_){const h=1/m;p*=h,g*=h,f=p*(p+a*g+2*o)+g*(a*p+g+2*c)+l}else g=s,p=Math.max(0,-(a*g+o)),f=-p*p+g*(g+2*c)+l;else g=-s,p=Math.max(0,-(a*g+o)),f=-p*p+g*(g+2*c)+l;else g<=-_?(p=Math.max(0,-(-a*s+o)),g=p>0?-s:Math.min(Math.max(-s,-c),s),f=-p*p+g*(g+2*c)+l):g<=_?(p=0,g=Math.min(Math.max(-s,-c),s),f=g*(g+2*c)+l):(p=Math.max(0,-(a*s+o)),g=p>0?s:Math.min(Math.max(-s,-c),s),f=-p*p+g*(g+2*c)+l);else g=a>0?-s:s,p=Math.max(0,-(a*g+o)),f=-p*p+g*(g+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Xs).addScaledVector(Hr,g),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const l=1/this.direction.x,m=1/this.direction.y,p=1/this.direction.z,g=this.origin;return l>=0?(n=(t.min.x-g.x)*l,r=(t.max.x-g.x)*l):(n=(t.max.x-g.x)*l,r=(t.min.x-g.x)*l),m>=0?(s=(t.min.y-g.y)*m,a=(t.max.y-g.y)*m):(s=(t.max.y-g.y)*m,a=(t.min.y-g.y)*m),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(t.min.z-g.z)*p,c=(t.max.z-g.z)*p):(o=(t.max.z-g.z)*p,c=(t.min.z-g.z)*p),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,r,s){qs.subVectors(e,t),Gr.subVectors(n,t),Ys.crossVectors(qs,Gr);let a=this.direction.dot(Ys),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const c=o*this.direction.dot(Gr.crossVectors(On,Gr));if(c<0)return null;const l=o*this.direction.dot(qs.cross(On));if(l<0||c+l>a)return null;const m=-o*On.dot(Ys);return m<0?null:this.at(m/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,r,s,a,o,c,l,m,p,g,f,_,h,d){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,m,p,g,f,_,h,d)}set(t,e,n,r,s,a,o,c,l,m,p,g,f,_,h,d){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=m,u[10]=p,u[14]=g,u[3]=f,u[7]=_,u[11]=h,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Ai.setFromMatrixColumn(t,0).length(),s=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),m=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const g=a*m,f=a*p,_=o*m,h=o*p;e[0]=c*m,e[4]=-c*p,e[8]=l,e[1]=f+_*l,e[5]=g-h*l,e[9]=-o*c,e[2]=h-g*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){const g=c*m,f=c*p,_=l*m,h=l*p;e[0]=g+h*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*p,e[5]=a*m,e[9]=-o,e[2]=f*o-_,e[6]=h+g*o,e[10]=a*c}else if(t.order==="ZXY"){const g=c*m,f=c*p,_=l*m,h=l*p;e[0]=g-h*o,e[4]=-a*p,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*m,e[9]=h-g*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const g=a*m,f=a*p,_=o*m,h=o*p;e[0]=c*m,e[4]=_*l-f,e[8]=g*l+h,e[1]=c*p,e[5]=h*l+g,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const g=a*c,f=a*l,_=o*c,h=o*l;e[0]=c*m,e[4]=h-g*p,e[8]=_*p+f,e[1]=p,e[5]=a*m,e[9]=-o*m,e[2]=-l*m,e[6]=f*p+_,e[10]=g-h*p}else if(t.order==="XZY"){const g=a*c,f=a*l,_=o*c,h=o*l;e[0]=c*m,e[4]=-p,e[8]=l*m,e[1]=g*p+h,e[5]=a*m,e[9]=f*p-_,e[2]=_*p-f,e[6]=o*m,e[10]=h*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,yf)}lookAt(t,e,n){const r=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Bn.crossVectors(n,We),Bn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Bn.crossVectors(n,We)),Bn.normalize(),Vr.crossVectors(We,Bn),r[0]=Bn.x,r[4]=Vr.x,r[8]=We.x,r[1]=Bn.y,r[5]=Vr.y,r[9]=We.y,r[2]=Bn.z,r[6]=Vr.z,r[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],m=n[1],p=n[5],g=n[9],f=n[13],_=n[2],h=n[6],d=n[10],u=n[14],x=n[3],M=n[7],v=n[11],w=n[15],A=r[0],R=r[4],I=r[8],E=r[12],S=r[1],L=r[5],O=r[9],q=r[13],j=r[2],Y=r[6],T=r[10],F=r[14],D=r[3],W=r[7],P=r[11],z=r[15];return s[0]=a*A+o*S+c*j+l*D,s[4]=a*R+o*L+c*Y+l*W,s[8]=a*I+o*O+c*T+l*P,s[12]=a*E+o*q+c*F+l*z,s[1]=m*A+p*S+g*j+f*D,s[5]=m*R+p*L+g*Y+f*W,s[9]=m*I+p*O+g*T+f*P,s[13]=m*E+p*q+g*F+f*z,s[2]=_*A+h*S+d*j+u*D,s[6]=_*R+h*L+d*Y+u*W,s[10]=_*I+h*O+d*T+u*P,s[14]=_*E+h*q+d*F+u*z,s[3]=x*A+M*S+v*j+w*D,s[7]=x*R+M*L+v*Y+w*W,s[11]=x*I+M*O+v*T+w*P,s[15]=x*E+M*q+v*F+w*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],m=t[2],p=t[6],g=t[10],f=t[14],_=t[3],h=t[7],d=t[11],u=t[15];return _*(+s*c*p-r*l*p-s*o*g+n*l*g+r*o*f-n*c*f)+h*(+e*c*f-e*l*g+s*a*g-r*a*f+r*l*m-s*c*m)+d*(+e*l*p-e*o*f-s*a*p+n*a*f+s*o*m-n*l*m)+u*(-r*o*m-e*c*p+e*o*g+r*a*p-n*a*g+n*c*m)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],m=t[8],p=t[9],g=t[10],f=t[11],_=t[12],h=t[13],d=t[14],u=t[15],x=p*d*l-h*g*l+h*c*f-o*d*f-p*c*u+o*g*u,M=_*g*l-m*d*l-_*c*f+a*d*f+m*c*u-a*g*u,v=m*h*l-_*p*l+_*o*f-a*h*f-m*o*u+a*p*u,w=_*p*c-m*h*c-_*o*g+a*h*g+m*o*d-a*p*d,A=e*x+n*M+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=x*R,t[1]=(h*g*s-p*d*s-h*r*f+n*d*f+p*r*u-n*g*u)*R,t[2]=(o*d*s-h*c*s+h*r*l-n*d*l-o*r*u+n*c*u)*R,t[3]=(p*c*s-o*g*s-p*r*l+n*g*l+o*r*f-n*c*f)*R,t[4]=M*R,t[5]=(m*d*s-_*g*s+_*r*f-e*d*f-m*r*u+e*g*u)*R,t[6]=(_*c*s-a*d*s-_*r*l+e*d*l+a*r*u-e*c*u)*R,t[7]=(a*g*s-m*c*s+m*r*l-e*g*l-a*r*f+e*c*f)*R,t[8]=v*R,t[9]=(_*p*s-m*h*s-_*n*f+e*h*f+m*n*u-e*p*u)*R,t[10]=(a*h*s-_*o*s+_*n*l-e*h*l-a*n*u+e*o*u)*R,t[11]=(m*o*s-a*p*s-m*n*l+e*p*l+a*n*f-e*o*f)*R,t[12]=w*R,t[13]=(m*h*r-_*p*r+_*n*g-e*h*g-m*n*d+e*p*d)*R,t[14]=(_*o*r-a*h*r-_*n*c+e*h*c+a*n*d-e*o*d)*R,t[15]=(a*p*r-m*o*r+m*n*c-e*p*c-a*n*g+e*o*g)*R,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,m=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,m*o+n,m*c-r*a,0,l*c-r*o,m*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,m=a+a,p=o+o,g=s*l,f=s*m,_=s*p,h=a*m,d=a*p,u=o*p,x=c*l,M=c*m,v=c*p,w=n.x,A=n.y,R=n.z;return r[0]=(1-(h+u))*w,r[1]=(f+v)*w,r[2]=(_-M)*w,r[3]=0,r[4]=(f-v)*A,r[5]=(1-(g+u))*A,r[6]=(d+x)*A,r[7]=0,r[8]=(_+M)*R,r[9]=(d-x)*R,r[10]=(1-(g+h))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const a=Ai.set(r[4],r[5],r[6]).length(),o=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Qe.copy(this);const l=1/s,m=1/a,p=1/o;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=m,Qe.elements[5]*=m,Qe.elements[6]*=m,Qe.elements[8]*=p,Qe.elements[9]*=p,Qe.elements[10]*=p,e.setFromRotationMatrix(Qe),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=mn,c=!1){const l=this.elements,m=2*s/(e-t),p=2*s/(n-r),g=(e+t)/(e-t),f=(n+r)/(n-r);let _,h;if(c)_=s/(a-s),h=a*s/(a-s);else if(o===mn)_=-(a+s)/(a-s),h=-2*a*s/(a-s);else if(o===Es)_=-a/(a-s),h=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=m,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=mn,c=!1){const l=this.elements,m=2/(e-t),p=2/(n-r),g=-(e+t)/(e-t),f=-(n+r)/(n-r);let _,h;if(c)_=1/(a-s),h=a/(a-s);else if(o===mn)_=-2/(a-s),h=-(a+s)/(a-s);else if(o===Es)_=-1/(a-s),h=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=m,l[4]=0,l[8]=0,l[12]=g,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new B,Qe=new le,Mf=new B(0,0,0),yf=new B(1,1,1),Bn=new B,Vr=new B,We=new B,cl=new le,ul=new Lr;class on{constructor(t=0,e=0,n=0,r=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],m=r[9],p=r[2],g=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-m,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-m,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sf=0;const fl=new B,wi=new Lr,yn=new le,Wr=new B,or=new B,Ef=new B,bf=new Lr,hl=new B(1,0,0),dl=new B(0,1,0),pl=new B(0,0,1),ml={type:"added"},Tf={type:"removed"},Ri={type:"childadded",child:null},$s={type:"childremoved",child:null};class ge extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new B,e=new on,n=new Lr,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new Wt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(hl,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(pl,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hl,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(or,Wr,this.up):yn.lookAt(Wr,or,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),wi.setFromRotationMatrix(yn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ml),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),$s.child=t,this.dispatchEvent($s),$s.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ml),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,m=c.length;l<m;l++){const p=c[l];s(t.shapes,p)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),m=a(t.images),p=a(t.shapes),g=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),m.length>0&&(n.images=m),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const c=[];for(const l in o){const m=o[l];delete m.metadata,c.push(m)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}ge.DEFAULT_UP=new B(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new B,Sn=new B,Ks=new B,En=new B,Ci=new B,Pi=new B,gl=new B,js=new B,Zs=new B,Js=new B,Qs=new oe,ta=new oe,ea=new oe;class Ye{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),tn.subVectors(t,e),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){tn.subVectors(r,e),Sn.subVectors(n,e),Ks.subVectors(t,e);const a=tn.dot(tn),o=tn.dot(Sn),c=tn.dot(Ks),l=Sn.dot(Sn),m=Sn.dot(Ks),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const g=1/p,f=(l*c-o*m)*g,_=(a*m-o*c)*g;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,En.x),c.addScaledVector(a,En.y),c.addScaledVector(o,En.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Qs.setScalar(0),ta.setScalar(0),ea.setScalar(0),Qs.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,n),ea.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Qs,s.x),a.addScaledVector(ta,s.y),a.addScaledVector(ea,s.z),a}static isFrontFacing(t,e,n,r){return tn.subVectors(n,e),Sn.subVectors(t,e),tn.cross(Sn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),tn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ye.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Ci.subVectors(r,n),Pi.subVectors(s,n),js.subVectors(t,n);const c=Ci.dot(js),l=Pi.dot(js);if(c<=0&&l<=0)return e.copy(n);Zs.subVectors(t,r);const m=Ci.dot(Zs),p=Pi.dot(Zs);if(m>=0&&p<=m)return e.copy(r);const g=c*p-m*l;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ci,a);Js.subVectors(t,s);const f=Ci.dot(Js),_=Pi.dot(Js);if(_>=0&&f<=_)return e.copy(s);const h=f*l-c*_;if(h<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Pi,o);const d=m*_-f*p;if(d<=0&&p-m>=0&&f-_>=0)return gl.subVectors(s,r),o=(p-m)/(p-m+(f-_)),e.copy(r).addScaledVector(gl,o);const u=1/(d+h+g);return a=h*u,o=g*u,e.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function na(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Qt.workingColorSpace){if(t=uf(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=na(a,s,t+1/3),this.g=na(a,s,t),this.b=na(a,s,t-1/3)}return Qt.colorSpaceToWorking(this,r),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Dc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Qt.workingToColorSpace(Ce.copy(this),t),Math.round(Kt(Ce.r*255,0,255))*65536+Math.round(Kt(Ce.g*255,0,255))*256+Math.round(Kt(Ce.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ce.copy(this),e);const n=Ce.r,r=Ce.g,s=Ce.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const m=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=m<=.5?p/(a+o):p/(2-a-o),a){case n:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-n)/p+2;break;case s:c=(n-r)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=m,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=ze){Qt.workingToColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,r=Ce.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Xr);const n=Bs(zn.h,Xr.h,e),r=Bs(zn.s,Xr.s,e),s=Bs(zn.l,Xr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Xt;Xt.NAMES=Dc;let Af=0;class Qn extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Wi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ra,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Zn extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new B,qr=new Vt;let wf=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=un(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=un(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=un(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}}class Lc extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uc extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rf=0;const Ze=new le,ia=new ge,Di=new B,Xe=new Jn,lr=new Jn,be=new B;class Ae extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Uc:Lc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ia.lookAt(t),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Xe.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Xe.min,lr.min),Xe.expandByPoint(be),be.addVectors(Xe.max,lr.max),Xe.expandByPoint(be)):(Xe.expandByPoint(lr.min),Xe.expandByPoint(lr.max))}Xe.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,m=o.count;l<m;l++)be.fromBufferAttribute(o,l),c&&(Di.fromBufferAttribute(t,l),be.add(Di)),r=Math.max(r,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new B,c[I]=new B;const l=new B,m=new B,p=new B,g=new Vt,f=new Vt,_=new Vt,h=new B,d=new B;function u(I,E,S){l.fromBufferAttribute(n,I),m.fromBufferAttribute(n,E),p.fromBufferAttribute(n,S),g.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),_.fromBufferAttribute(s,S),m.sub(l),p.sub(l),f.sub(g),_.sub(g);const L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(h.copy(m).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(L),d.copy(p).multiplyScalar(f.x).addScaledVector(m,-_.x).multiplyScalar(L),o[I].add(h),o[E].add(h),o[S].add(h),c[I].add(d),c[E].add(d),c[S].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,E=x.length;I<E;++I){const S=x[I],L=S.start,O=S.count;for(let q=L,j=L+O;q<j;q+=3)u(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const M=new B,v=new B,w=new B,A=new B;function R(I){w.fromBufferAttribute(r,I),A.copy(w);const E=o[I];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(A,E);const L=v.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,E=x.length;I<E;++I){const S=x[I],L=S.start,O=S.count;for(let q=L,j=L+O;q<j;q+=3)R(t.getX(q+0)),R(t.getX(q+1)),R(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,f=n.count;g<f;g++)n.setXYZ(g,0,0,0);const r=new B,s=new B,a=new B,o=new B,c=new B,l=new B,m=new B,p=new B;if(t)for(let g=0,f=t.count;g<f;g+=3){const _=t.getX(g+0),h=t.getX(g+1),d=t.getX(g+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,h),a.fromBufferAttribute(e,d),m.subVectors(a,s),p.subVectors(r,s),m.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,h),l.fromBufferAttribute(n,d),o.add(m),c.add(m),l.add(m),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(h,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let g=0,f=e.count;g<f;g+=3)r.fromBufferAttribute(e,g+0),s.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),m.subVectors(a,s),p.subVectors(r,s),m.cross(p),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,c){const l=o.array,m=o.itemSize,p=o.normalized,g=new l.constructor(c.length*m);let f=0,_=0;for(let h=0,d=c.length;h<d;h++){o.isInterleavedBufferAttribute?f=c[h]*o.data.stride+o.offset:f=c[h]*m;for(let u=0;u<m;u++)g[_++]=l[f++]}return new He(g,m,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let m=0,p=l.length;m<p;m++){const g=l[m],f=t(g,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],m=[];for(let p=0,g=l.length;p<g;p++){const f=l[p];m.push(f.toJSON(t.data))}m.length>0&&(r[c]=m,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const m=r[l];this.setAttribute(l,m.clone(e))}const s=t.morphAttributes;for(const l in s){const m=[],p=s[l];for(let g=0,f=p.length;g<f;g++)m.push(p[g].clone(e));this.morphAttributes[l]=m}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,m=a.length;l<m;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _l=new le,si=new Ls,Yr=new xi,vl=new B,$r=new B,Kr=new B,jr=new B,ra=new B,Zr=new B,xl=new B,Jr=new B;class De extends ge{constructor(t=new Ae,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Zr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const m=o[c],p=s[c];m!==0&&(ra.fromBufferAttribute(p,t),a?Zr.addScaledVector(ra,m):Zr.addScaledVector(ra.sub(e),m))}e.add(Zr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),si.copy(t.ray).recast(t.near),!(Yr.containsPoint(si.origin)===!1&&(si.intersectSphere(Yr,vl)===null||si.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(_l.copy(s).invert(),si.copy(t.ray).applyMatrix4(_l),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,m=s.attributes.uv1,p=s.attributes.normal,g=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,h=g.length;_<h;_++){const d=g[_],u=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const A=o.getX(v),R=o.getX(v+1),I=o.getX(v+2);r=Qr(this,u,t,n,l,m,p,A,R,I),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,f.start),h=Math.min(o.count,f.start+f.count);for(let d=_,u=h;d<u;d+=3){const x=o.getX(d),M=o.getX(d+1),v=o.getX(d+2);r=Qr(this,a,t,n,l,m,p,x,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,h=g.length;_<h;_++){const d=g[_],u=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(c.count,Math.min(d.start+d.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const A=v,R=v+1,I=v+2;r=Qr(this,u,t,n,l,m,p,A,R,I),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,f.start),h=Math.min(c.count,f.start+f.count);for(let d=_,u=h;d<u;d+=3){const x=d,M=d+1,v=d+2;r=Qr(this,a,t,n,l,m,p,x,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function Cf(i,t,e,n,r,s,a,o){let c;if(t.side===Fe?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===jn,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Jr);return l<e.near||l>e.far?null:{distance:l,point:Jr.clone(),object:i}}function Qr(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,$r),i.getVertexPosition(c,Kr),i.getVertexPosition(l,jr);const m=Cf(i,t,e,n,$r,Kr,jr,xl);if(m){const p=new B;Ye.getBarycoord(xl,$r,Kr,jr,p),r&&(m.uv=Ye.getInterpolatedAttribute(r,o,c,l,p,new Vt)),s&&(m.uv1=Ye.getInterpolatedAttribute(s,o,c,l,p,new Vt)),a&&(m.normal=Ye.getInterpolatedAttribute(a,o,c,l,p,new B),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));const g={a:o,b:c,c:l,normal:new B,materialIndex:0};Ye.getNormal($r,Kr,jr,g.normal),m.face=g,m.barycoord=p}return m}class Dn extends Ae{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],m=[],p=[];let g=0,f=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(m,3)),this.setAttribute("uv",new pe(p,2));function _(h,d,u,x,M,v,w,A,R,I,E){const S=v/R,L=w/I,O=v/2,q=w/2,j=A/2,Y=R+1,T=I+1;let F=0,D=0;const W=new B;for(let P=0;P<T;P++){const z=P*L-q;for(let et=0;et<Y;et++){const mt=et*S-O;W[h]=mt*x,W[d]=z*M,W[u]=j,l.push(W.x,W.y,W.z),W[h]=0,W[d]=0,W[u]=A>0?1:-1,m.push(W.x,W.y,W.z),p.push(et/R),p.push(1-P/I),F+=1}}for(let P=0;P<I;P++)for(let z=0;z<R;z++){const et=g+z+Y*P,mt=g+z+Y*(P+1),xt=g+(z+1)+Y*(P+1),Et=g+(z+1)+Y*P;c.push(et,mt,Et),c.push(mt,xt,Et),D+=6}o.addGroup(f,D,E),f+=D,g+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=Zi(i[e]);for(const r in n)t[r]=n[r]}return t}function Pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ic(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Df={clone:Zi,merge:Ne};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cn extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nc extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new B,Ml=new Vt,yl=new Vt;class qe extends Nc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,yl),e.subVectors(yl,Ml)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ui=1;class If extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qe(Li,Ui,t,e);r.layers=this.layers,this.add(r);const s=new qe(Li,Ui,t,e);s.layers=this.layers,this.add(s);const a=new qe(Li,Ui,t,e);a.layers=this.layers,this.add(a);const o=new qe(Li,Ui,t,e);o.layers=this.layers,this.add(o);const c=new qe(Li,Ui,t,e);c.layers=this.layers,this.add(c);const l=new qe(Li,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,m]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const h=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=h,t.setRenderTarget(n,5,r),t.render(e,m),t.setRenderTarget(p,g,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Fc extends Le{constructor(t=[],e=$i,n,r,s,a,o,c,l,m){super(t,e,n,r,s,a,o,c,l,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nf extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Fc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Dn(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Yn});s.uniforms.tEquirect.value=e;const a=new De(r,s),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=dn),new If(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Hi extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ff={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const h of t.hand.values()){const d=e.getJointPose(h,n),u=this._getHandJoint(l,h);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}const m=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],g=m.position.distanceTo(p.position),f=.02,_=.005;l.inputState.pinching&&g>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Po{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Po(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Of extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new B;class Ts{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ts(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oc extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ii;const cr=new B,Ni=new B,Fi=new B,Oi=new Vt,ur=new Vt,Bc=new le,ts=new B,fr=new B,es=new B,Sl=new Vt,aa=new Vt,El=new Vt;class zf extends ge{constructor(t=new Oc){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bf(e,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Ts(n,3,0,!1)),Ii.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=Ii,this.material=t,this.center=new Vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Bc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;ns(ts.set(-.5,-.5,0),Fi,a,Ni,r,s),ns(fr.set(.5,-.5,0),Fi,a,Ni,r,s),ns(es.set(.5,.5,0),Fi,a,Ni,r,s),Sl.set(0,0),aa.set(1,0),El.set(1,1);let o=t.ray.intersectTriangle(ts,fr,es,!1,cr);if(o===null&&(ns(fr.set(-.5,.5,0),Fi,a,Ni,r,s),aa.set(0,1),o=t.ray.intersectTriangle(ts,es,fr,!1,cr),o===null))return;const c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:Ye.getInterpolation(cr,ts,fr,es,Sl,aa,El,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ns(i,t,e,n,r,s){Oi.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ur.x=s*Oi.x-r*Oi.y,ur.y=r*Oi.x+s*Oi.y):ur.copy(Oi),i.copy(t),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Bc)}class kf extends Le{constructor(t=null,e=1,n=1,r,s,a,o,c,l=ke,m=ke,p,g){super(null,a,o,c,l,m,r,s,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends He{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new le,Tl=new le,is=[],Al=new Jn,Hf=new le,hr=new De,dr=new xi;class zc extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Al.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Al)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),dr.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bi),Tl.multiplyMatrices(n,Bi),hr.matrixWorld=Tl,hr.raycast(t,is);for(let a=0,o=is.length;a<o;a++){const c=is[a];c.instanceId=s,c.object=this,e.push(c)}is.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kf(new Float32Array(r*this.count),r,this.count,To,pn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oa=new B,Gf=new B,Vf=new Wt;class ci{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=oa.subVectors(n,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vf.getNormalMatrix(t),r=this.coplanarPoint(oa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new xi,Wf=new Vt(.5,.5),rs=new B;class Do{constructor(t=new ci,e=new ci,n=new ci,r=new ci,s=new ci,a=new ci){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],m=s[4],p=s[5],g=s[6],f=s[7],_=s[8],h=s[9],d=s[10],u=s[11],x=s[12],M=s[13],v=s[14],w=s[15];if(r[0].setComponents(l-a,f-m,u-_,w-x).normalize(),r[1].setComponents(l+a,f+m,u+_,w+x).normalize(),r[2].setComponents(l+o,f+p,u+h,w+M).normalize(),r[3].setComponents(l-o,f-p,u-h,w-M).normalize(),n)r[4].setComponents(c,g,d,v).normalize(),r[5].setComponents(l-c,f-g,u-d,w-v).normalize();else if(r[4].setComponents(l-c,f-g,u-d,w-v).normalize(),e===mn)r[5].setComponents(l+c,f+g,u+d,w+v).normalize();else if(e===Es)r[5].setComponents(c,g,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);const e=Wf.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(rs.x=r.normal.x>0?t.max.x:t.min.x,rs.y=r.normal.y>0?t.max.y:t.min.y,rs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const As=new B,ws=new B,wl=new le,pr=new Ls,ss=new xi,la=new B,Rl=new B;class Xf extends ge{constructor(t=new Ae,e=new kc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)As.fromBufferAttribute(e,r-1),ws.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=As.distanceTo(ws);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(r),ss.radius+=s,t.ray.intersectsSphere(ss)===!1)return;wl.copy(r).invert(),pr.copy(t.ray).applyMatrix4(wl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let h=f,d=_-1;h<d;h+=l){const u=m.getX(h),x=m.getX(h+1),M=as(this,t,pr,c,u,x,h);M&&e.push(M)}if(this.isLineLoop){const h=m.getX(_-1),d=m.getX(f),u=as(this,t,pr,c,h,d,_-1);u&&e.push(u)}}else{const f=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let h=f,d=_-1;h<d;h+=l){const u=as(this,t,pr,c,h,h+1,h);u&&e.push(u)}if(this.isLineLoop){const h=as(this,t,pr,c,_-1,f,_-1);h&&e.push(h)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function as(i,t,e,n,r,s,a){const o=i.geometry.attributes.position;if(As.fromBufferAttribute(o,r),ws.fromBufferAttribute(o,s),e.distanceSqToSegment(As,ws,la,Rl)>n)return;la.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(la);if(!(l<t.near||l>t.far))return{distance:l,point:Rl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Cl=new B,Pl=new B;class qf extends Xf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Cl.fromBufferAttribute(e,r),Pl.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Cl.distanceTo(Pl);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lo extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dl=new le,_o=new Ls,os=new xi,ls=new B;class Hc extends ge{constructor(t=new Ae,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(r),os.radius+=s,t.ray.intersectsSphere(os)===!1)return;Dl.copy(r).invert(),_o.copy(t.ray).applyMatrix4(Dl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,p=n.attributes.position;if(l!==null){const g=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=g,h=f;_<h;_++){const d=l.getX(_);ls.fromBufferAttribute(p,d),Ll(ls,d,c,r,t,e,this)}}else{const g=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let _=g,h=f;_<h;_++)ls.fromBufferAttribute(p,_),Ll(ls,_,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ll(i,t,e,n,r,s,a){const o=_o.distanceSqToPoint(i);if(o<e){const c=new B;_o.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Uo extends Le{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gc extends Le{constructor(t,e,n=_i,r,s,a,o=ke,c=ke,l,m=Ar,p=1){if(m!==Ar&&m!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:e,depth:p};super(g,r,s,a,o,c,m,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vc extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Io extends Ae{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new B,m=new Vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,g=3;p<=e;p++,g+=3){const f=n+p/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),m.x=(a[g]/t+1)/2,m.y=(a[g+1]/t+1)/2,c.push(m.x,m.y)}for(let p=1;p<=e;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class No extends Ae{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),l(n),m(),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(s.slice(),3)),this.setAttribute("uv",new pe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new B,v=new B,w=new B;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],v),f(e[A+2],w),c(M,v,w,x)}function c(x,M,v,w){const A=w+1,R=[];for(let I=0;I<=A;I++){R[I]=[];const E=x.clone().lerp(v,I/A),S=M.clone().lerp(v,I/A),L=A-I;for(let O=0;O<=L;O++)O===0&&I===A?R[I][O]=E:R[I][O]=E.clone().lerp(S,O/L)}for(let I=0;I<A;I++)for(let E=0;E<2*(A-I)-1;E++){const S=Math.floor(E/2);E%2===0?(g(R[I][S+1]),g(R[I+1][S]),g(R[I][S])):(g(R[I][S+1]),g(R[I+1][S+1]),g(R[I+1][S]))}}function l(x){const M=new B;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function m(){const x=new B;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=d(x)/2/Math.PI+.5,w=u(x)/Math.PI+.5;a.push(v,1-w)}_(),p()}function p(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],w=a[x+4],A=Math.max(M,v,w),R=Math.min(M,v,w);A>.9&&R<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function g(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function _(){const x=new B,M=new B,v=new B,w=new B,A=new Vt,R=new Vt,I=new Vt;for(let E=0,S=0;E<s.length;E+=9,S+=6){x.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),A.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),w.copy(x).add(M).add(v).divideScalar(3);const L=d(w);h(A,S+0,x,L),h(R,S+2,M,L),h(I,S+4,v,L)}}function h(x,M,v,w){w<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.details)}}const cs=new B,us=new B,ca=new B,fs=new Ye;class Yf extends Ae{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const r=Math.pow(10,4),s=Math.cos(xs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],m=["a","b","c"],p=new Array(3),g={},f=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:h,b:d,c:u}=fs;if(h.fromBufferAttribute(o,l[0]),d.fromBufferAttribute(o,l[1]),u.fromBufferAttribute(o,l[2]),fs.getNormal(ca),p[0]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,p[1]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,p[2]=`${Math.round(u.x*r)},${Math.round(u.y*r)},${Math.round(u.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let x=0;x<3;x++){const M=(x+1)%3,v=p[x],w=p[M],A=fs[m[x]],R=fs[m[M]],I=`${v}_${w}`,E=`${w}_${v}`;E in g&&g[E]?(ca.dot(g[E].normal)<=s&&(f.push(A.x,A.y,A.z),f.push(R.x,R.y,R.z)),g[E]=null):I in g||(g[I]={index0:l[x],index1:l[M],normal:ca.clone()})}}for(const _ in g)if(g[_]){const{index0:h,index1:d}=g[_];cs.fromBufferAttribute(o,h),us.fromBufferAttribute(o,d),f.push(cs.x,cs.y,cs.z),f.push(us.x,us.y,us.z)}this.setAttribute("position",new pe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Fo extends No{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class Us extends Ae{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,m=c+1,p=t/o,g=e/c,f=[],_=[],h=[],d=[];for(let u=0;u<m;u++){const x=u*g-a;for(let M=0;M<l;M++){const v=M*p-s;_.push(v,-x,0),h.push(0,0,1),d.push(M/o),d.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<o;x++){const M=x+l*u,v=x+l*(u+1),w=x+1+l*(u+1),A=x+1+l*u;f.push(M,v,A),f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oo extends Ae{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const m=[],p=new B,g=new B,f=[],_=[],h=[],d=[];for(let u=0;u<=n;u++){const x=[],M=u/n;let v=0;u===0&&a===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const A=w/e;p.x=-t*Math.cos(r+A*s)*Math.sin(a+M*o),p.y=t*Math.cos(a+M*o),p.z=t*Math.sin(r+A*s)*Math.sin(a+M*o),_.push(p.x,p.y,p.z),g.copy(p).normalize(),h.push(g.x,g.y,g.z),d.push(A+v,1-M),x.push(l++)}m.push(x)}for(let u=0;u<n;u++)for(let x=0;x<e;x++){const M=m[u][x+1],v=m[u][x],w=m[u+1][x],A=m[u+1][x+1];(u!==0||a>0)&&f.push(M,v,A),(u!==n-1||c<Math.PI)&&f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rs extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $f extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kf extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jf extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new le,Ul=new B,Il=new B;class Wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nl=new le,mr=new B,fa=new B;class Zf extends Wc{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),r.makeTranslation(-mr.x,-mr.y,-mr.z),Nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,n.coordinateSystem,n.reversedDepth)}}class Jf extends Bo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xc extends Nc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=m*this.view.offsetY,c=o-m*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qf extends Wc{constructor(){super(new Xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class th extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Qf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class eh extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Fl(i,t,e,n){const r=nh(n);switch(e){case Ec:return i*t;case To:return i*t/r.components*r.byteLength;case Ao:return i*t/r.components*r.byteLength;case Tc:return i*t*2/r.components*r.byteLength;case wo:return i*t*2/r.components*r.byteLength;case bc:return i*t*3/r.components*r.byteLength;case sn:return i*t*4/r.components*r.byteLength;case Ro:return i*t*4/r.components*r.byteLength;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _s:case vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Va:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nh(i){switch(i){case _n:case xc:return{byteLength:1,components:1};case br:case Mc:case Dr:return{byteLength:2,components:1};case Eo:case bo:return{byteLength:2,components:4};case _i:case So:case pn:return{byteLength:4,components:1};case yc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);function qc(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ih(i){const t=new WeakMap;function e(o,c){const l=o.array,m=o.usage,p=l.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,l,m),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){const m=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,m);else{p.sort((f,_)=>f.start-_.start);let g=0;for(let f=1;f<p.length;f++){const _=p[g],h=p[f];h.start<=_.start+_.count+1?_.count=Math.max(_.count,h.start+h.count-_.start):(++g,p[g]=h)}p.length=g+1;for(let f=0,_=p.length;f<_;f++){const h=p[f];i.bufferSubData(l,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sh=`#ifdef USE_ALPHAHASH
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
#endif`,ah=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uh=`#ifdef USE_AOMAP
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
#endif`,fh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_h=`#ifdef USE_IRIDESCENCE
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
#endif`,vh=`#ifdef USE_BUMPMAP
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wh=`#define PI 3.141592653589793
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
} // validated`,Rh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ch=`vec3 transformedNormal = objectNormal;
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
#endif`,Ph=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ih="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fh=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Oh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xh=`#ifdef USE_GRADIENTMAP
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
}`,qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kh=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,jh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ed=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,nd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,id=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dd=`#if defined( USE_POINTS_UV )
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
#endif`,pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Id=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wd=`#ifdef USE_SKINNING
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
#endif`,Xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qd=`#ifdef USE_SKINNING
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
#endif`,Yd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,bp=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,wp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Ip=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:rh,alphahash_pars_fragment:sh,alphamap_fragment:ah,alphamap_pars_fragment:oh,alphatest_fragment:lh,alphatest_pars_fragment:ch,aomap_fragment:uh,aomap_pars_fragment:fh,batching_pars_vertex:hh,batching_vertex:dh,begin_vertex:ph,beginnormal_vertex:mh,bsdfs:gh,iridescence_fragment:_h,bumpmap_pars_fragment:vh,clipping_planes_fragment:xh,clipping_planes_pars_fragment:Mh,clipping_planes_pars_vertex:yh,clipping_planes_vertex:Sh,color_fragment:Eh,color_pars_fragment:bh,color_pars_vertex:Th,color_vertex:Ah,common:wh,cube_uv_reflection_fragment:Rh,defaultnormal_vertex:Ch,displacementmap_pars_vertex:Ph,displacementmap_vertex:Dh,emissivemap_fragment:Lh,emissivemap_pars_fragment:Uh,colorspace_fragment:Ih,colorspace_pars_fragment:Nh,envmap_fragment:Fh,envmap_common_pars_fragment:Oh,envmap_pars_fragment:Bh,envmap_pars_vertex:zh,envmap_physical_pars_fragment:jh,envmap_vertex:kh,fog_vertex:Hh,fog_pars_vertex:Gh,fog_fragment:Vh,fog_pars_fragment:Wh,gradientmap_pars_fragment:Xh,lightmap_pars_fragment:qh,lights_lambert_fragment:Yh,lights_lambert_pars_fragment:$h,lights_pars_begin:Kh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Jh,lights_phong_fragment:Qh,lights_phong_pars_fragment:td,lights_physical_fragment:ed,lights_physical_pars_fragment:nd,lights_fragment_begin:id,lights_fragment_maps:rd,lights_fragment_end:sd,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:od,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:cd,map_fragment:ud,map_pars_fragment:fd,map_particle_fragment:hd,map_particle_pars_fragment:dd,metalnessmap_fragment:pd,metalnessmap_pars_fragment:md,morphinstance_vertex:gd,morphcolor_vertex:_d,morphnormal_vertex:vd,morphtarget_pars_vertex:xd,morphtarget_vertex:Md,normal_fragment_begin:yd,normal_fragment_maps:Sd,normal_pars_fragment:Ed,normal_pars_vertex:bd,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Cd,iridescence_pars_fragment:Pd,opaque_fragment:Dd,packing:Ld,premultiplied_alpha_fragment:Ud,project_vertex:Id,dithering_fragment:Nd,dithering_pars_fragment:Fd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:zd,shadowmap_pars_vertex:kd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Gd,skinbase_vertex:Vd,skinning_pars_vertex:Wd,skinning_vertex:Xd,skinnormal_vertex:qd,specularmap_fragment:Yd,specularmap_pars_fragment:$d,tonemapping_fragment:Kd,tonemapping_pars_fragment:jd,transmission_fragment:Zd,transmission_pars_fragment:Jd,uv_pars_fragment:Qd,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:rp,backgroundCube_vert:sp,backgroundCube_frag:ap,cube_vert:op,cube_frag:lp,depth_vert:cp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:hp,equirect_vert:dp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:Mp,meshmatcap_vert:yp,meshmatcap_frag:Sp,meshnormal_vert:Ep,meshnormal_frag:bp,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:wp,meshphysical_frag:Rp,meshtoon_vert:Cp,meshtoon_frag:Pp,points_vert:Dp,points_frag:Lp,shadow_vert:Up,shadow_frag:Ip,sprite_vert:Np,sprite_frag:Fp},St={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},cn={basic:{uniforms:Ne([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([St.points,St.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([St.common,St.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([St.sprite,St.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([St.lights,St.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};cn.physical={uniforms:Ne([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const hs={r:0,b:0,g:0},oi=new on,Op=new le;function Bp(i,t,e,n,r,s,a){const o=new Xt(0);let c=s===!0?0:1,l,m,p=null,g=0,f=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function h(M){let v=!1;const w=_(M);w===null?u(o,c):w&&w.isColor&&(u(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(M,v){const w=_(v);w&&(w.isCubeTexture||w.mapping===Ds)?(m===void 0&&(m=new De(new Dn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Zi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(A,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),oi.copy(v.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(oi)),m.material.toneMapped=Qt.getTransfer(w.colorSpace)!==re,(p!==w||g!==w.version||f!==i.toneMapping)&&(m.material.needsUpdate=!0,p=w,g=w.version,f=i.toneMapping),m.layers.enableAll(),M.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new De(new Us(2,2),new Cn({name:"BackgroundMaterial",uniforms:Zi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(w.colorSpace)!==re,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||g!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=w,g=w.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,v){M.getRGB(hs,Ic(i)),n.buffers.color.setClear(hs.r,hs.g,hs.b,v,a)}function x(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,u(o,c)},render:h,addToRenderList:d,dispose:x}}function zp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null);let s=r,a=!1;function o(S,L,O,q,j){let Y=!1;const T=p(q,O,L);s!==T&&(s=T,l(s.object)),Y=f(S,q,O,j),Y&&_(S,q,O,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(S,L,O,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function m(S){return i.deleteVertexArray(S)}function p(S,L,O){const q=O.wireframe===!0;let j=n[S.id];j===void 0&&(j={},n[S.id]=j);let Y=j[L.id];Y===void 0&&(Y={},j[L.id]=Y);let T=Y[q];return T===void 0&&(T=g(c()),Y[q]=T),T}function g(S){const L=[],O=[],q=[];for(let j=0;j<e;j++)L[j]=0,O[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:q,object:S,attributes:{},index:null}}function f(S,L,O,q){const j=s.attributes,Y=L.attributes;let T=0;const F=O.getAttributes();for(const D in F)if(F[D].location>=0){const P=j[D];let z=Y[D];if(z===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),P===void 0||P.attribute!==z||z&&P.data!==z.data)return!0;T++}return s.attributesNum!==T||s.index!==q}function _(S,L,O,q){const j={},Y=L.attributes;let T=0;const F=O.getAttributes();for(const D in F)if(F[D].location>=0){let P=Y[D];P===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(P=S.instanceColor));const z={};z.attribute=P,P&&P.data&&(z.data=P.data),j[D]=z,T++}s.attributes=j,s.attributesNum=T,s.index=q}function h(){const S=s.newAttributes;for(let L=0,O=S.length;L<O;L++)S[L]=0}function d(S){u(S,0)}function u(S,L){const O=s.newAttributes,q=s.enabledAttributes,j=s.attributeDivisors;O[S]=1,q[S]===0&&(i.enableVertexAttribArray(S),q[S]=1),j[S]!==L&&(i.vertexAttribDivisor(S,L),j[S]=L)}function x(){const S=s.newAttributes,L=s.enabledAttributes;for(let O=0,q=L.length;O<q;O++)L[O]!==S[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function M(S,L,O,q,j,Y,T){T===!0?i.vertexAttribIPointer(S,L,O,j,Y):i.vertexAttribPointer(S,L,O,q,j,Y)}function v(S,L,O,q){h();const j=q.attributes,Y=O.getAttributes(),T=L.defaultAttributeValues;for(const F in Y){const D=Y[F];if(D.location>=0){let W=j[F];if(W===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const P=W.normalized,z=W.itemSize,et=t.get(W);if(et===void 0)continue;const mt=et.buffer,xt=et.type,Et=et.bytesPerElement,$=xt===i.INT||xt===i.UNSIGNED_INT||W.gpuType===So;if(W.isInterleavedBufferAttribute){const nt=W.data,vt=nt.stride,Lt=W.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<D.locationSize;At++)u(D.location+At,nt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<D.locationSize;At++)d(D.location+At);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let At=0;At<D.locationSize;At++)M(D.location+At,z/D.locationSize,xt,P,vt*Et,(Lt+z/D.locationSize*At)*Et,$)}else{if(W.isInstancedBufferAttribute){for(let nt=0;nt<D.locationSize;nt++)u(D.location+nt,W.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let nt=0;nt<D.locationSize;nt++)d(D.location+nt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let nt=0;nt<D.locationSize;nt++)M(D.location+nt,z/D.locationSize,xt,P,z*Et,z/D.locationSize*nt*Et,$)}}else if(T!==void 0){const P=T[F];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(D.location,P);break;case 3:i.vertexAttrib3fv(D.location,P);break;case 4:i.vertexAttrib4fv(D.location,P);break;default:i.vertexAttrib1fv(D.location,P)}}}}x()}function w(){I();for(const S in n){const L=n[S];for(const O in L){const q=L[O];for(const j in q)m(q[j].object),delete q[j];delete L[O]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const O in L){const q=L[O];for(const j in q)m(q[j].object),delete q[j];delete L[O]}delete n[S.id]}function R(S){for(const L in n){const O=n[L];if(O[S.id]===void 0)continue;const q=O[S.id];for(const j in q)m(q[j].object),delete q[j];delete O[S.id]}}function I(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:h,enableAttribute:d,disableUnusedAttributes:x}}function kp(i,t,e){let n;function r(l){n=l}function s(l,m){i.drawArrays(n,l,m),e.update(m,n,1)}function a(l,m,p){p!==0&&(i.drawArraysInstanced(n,l,m,p),e.update(m,n,p))}function o(l,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,m,0,p);let f=0;for(let _=0;_<p;_++)f+=m[_];e.update(f,n,1)}function c(l,m,p,g){if(p===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)a(l[_],m[_],g[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,m,0,g,0,p);let _=0;for(let h=0;h<p;h++)_+=m[h]*g[h];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Hp(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const I=R===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==_n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pn&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const m=c(l);m!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",m,"instead."),l=m);const p=e.logarithmicDepthBuffer===!0,g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:_,maxTextureSize:h,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function Gp(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new ci,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){const f=p.length!==0||g||n!==0||r;return r=g,n=p.length,f},this.beginShadows=function(){s=!0,m(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,g){e=m(p,g,0)},this.setState=function(p,g,f){const _=p.clippingPlanes,h=p.clipIntersection,d=p.clipShadows,u=i.get(p);if(!r||_===null||_.length===0||s&&!d)s?m(null):l();else{const x=s?0:n,M=x*4;let v=u.clippingState||null;c.value=v,v=m(_,g,M,f);for(let w=0;w!==M;++w)v[w]=e[w];u.clippingState=v,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(p,g,f,_){const h=p!==null?p.length:0;let d=null;if(h!==0){if(d=c.value,_!==!0||d===null){const u=f+h*4,x=g.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<u)&&(d=new Float32Array(u));for(let M=0,v=f;M!==h;++M,v+=4)a.copy(p[M]).applyMatrix4(x,o),a.normal.toArray(d,v),d[v+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,d}}function Vp(i){let t=new WeakMap;function e(a,o){return o===Fa?a.mapping=$i:o===Oa&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Oa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Nf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Gi=4,Ol=[.125,.215,.35,.446,.526,.582],hi=20,ha=new Xc,Bl=new Xt;let da=null,pa=0,ma=0,ga=!1;const ui=(1+Math.sqrt(5))/2,zi=1/ui,zl=[new B(-ui,zi,0),new B(ui,zi,0),new B(-zi,0,ui),new B(zi,0,ui),new B(0,ui,-zi),new B(0,ui,zi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Wp=new B;class kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Wp}=s;da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,ds(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Dr,format:sn,colorSpace:ji,depthBuffer:!1},r=Hl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(s)),this._blurMaterial=qp(s,t,e)}return r}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,n,r,s){const c=new qe(90,1,e,n),l=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,f=p.toneMapping;p.getClearColor(Bl),p.toneMapping=$n,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null));const h=new Zn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),d=new De(new Dn,h);let u=!1;const x=t.background;x?x.isColor&&(h.color.copy(x),t.background=null,u=!0):(h.color.copy(Bl),u=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+m[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+m[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+m[M]));const w=this._cubeSize;ds(r,v*w,M>2?w:0,w,w),p.setRenderTarget(r),u&&p.render(d,c),p.render(t,c)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=f,p.autoClear=g,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===$i||t.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;ds(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ha)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zl[(r-s-1)%zl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,p=new De(this._lodPlanes[r],l),g=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hi-1),h=s/_,d=isFinite(s)?1+Math.floor(m*h):hi;d>hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${hi}`);const u=[];let x=0;for(let R=0;R<hi;++R){const I=R/h,E=Math.exp(-I*I/2);u.push(E),R===0?x+=E:R<d&&(x+=2*E)}for(let R=0;R<u.length;R++)u[R]=u[R]/x;g.envMap.value=t.texture,g.samples.value=d,g.weights.value=u,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);const{_lodMax:M}=this;g.dTheta.value=_,g.mipInt.value=M-n;const v=this._sizeLods[r],w=3*v*(r>M-Gi?r-M+Gi:0),A=4*(this._cubeSize-v);ds(e,w,A,3*v,2*v),c.setRenderTarget(e),c.render(p,ha)}}function Xp(i){const t=[],e=[],n=[];let r=i;const s=i-Gi+1+Ol.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-Gi?c=Ol[a-i+Gi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),m=-l,p=1+l,g=[m,m,p,m,p,p,m,m,p,p,m,p],f=6,_=6,h=3,d=2,u=1,x=new Float32Array(h*_*f),M=new Float32Array(d*_*f),v=new Float32Array(u*_*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,I=A>2?0:-1,E=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];x.set(E,h*_*A),M.set(g,d*_*A);const S=[A,A,A,A,A,A];v.set(S,u*_*A)}const w=new Ae;w.setAttribute("position",new He(x,h)),w.setAttribute("uv",new He(M,d)),w.setAttribute("faceIndex",new He(v,u)),t.push(w),r>Gi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hl(i,t,e){const n=new vi(i,t,e);return n.texture.mapping=Ds,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ds(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function qp(i,t,e){const n=new Float32Array(hi),r=new B(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Gl(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Vl(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function zo(){return`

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
	`}function Yp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Fa||c===Oa,m=c===$i||c===Ki;if(l||m){let p=t.get(o);const g=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return e===null&&(e=new kl(i)),p=l?e.fromEquirectangular(o,p):e.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{const f=o.image;return l&&f&&f.height>0||m&&f&&r(f)?(e===null&&(e=new kl(i)),p=l?e.fromEquirectangular(o):e.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function r(o){let c=0;const l=6;for(let m=0;m<l;m++)o[m]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $p(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Kp(i,t,e,n){const r={},s=new WeakMap;function a(p){const g=p.target;g.index!==null&&t.remove(g.index);for(const _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id];const f=s.get(g);f&&(t.remove(f),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(p,g){return r[g.id]===!0||(g.addEventListener("dispose",a),r[g.id]=!0,e.memory.geometries++),g}function c(p){const g=p.attributes;for(const f in g)t.update(g[f],i.ARRAY_BUFFER)}function l(p){const g=[],f=p.index,_=p.attributes.position;let h=0;if(f!==null){const x=f.array;h=f.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],A=x[M+1],R=x[M+2];g.push(w,A,A,R,R,w)}}else if(_!==void 0){const x=_.array;h=_.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,A=M+1,R=M+2;g.push(w,A,A,R,R,w)}}else return;const d=new(Rc(g)?Uc:Lc)(g,1);d.version=h;const u=s.get(p);u&&t.remove(u),s.set(p,d)}function m(p){const g=s.get(p);if(g){const f=p.index;f!==null&&g.version<f.version&&l(p)}else l(p);return s.get(p)}return{get:o,update:c,getWireframeAttribute:m}}function jp(i,t,e){let n;function r(g){n=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function c(g,f){i.drawElements(n,f,s,g*a),e.update(f,n,1)}function l(g,f,_){_!==0&&(i.drawElementsInstanced(n,f,s,g*a,_),e.update(f,n,_))}function m(g,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,g,0,_);let d=0;for(let u=0;u<_;u++)d+=f[u];e.update(d,n,1)}function p(g,f,_,h){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<g.length;u++)l(g[u]/a,f[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,f,0,s,g,0,h,0,_);let u=0;for(let x=0;x<_;x++)u+=f[x]*h[x];e.update(u,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function Zp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Jp(i,t,e){const n=new WeakMap,r=new oe;function s(a,o,c){const l=a.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=m!==void 0?m.length:0;let g=n.get(o);if(g===void 0||g.count!==p){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};g!==void 0&&g.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),_===!0&&(M=2),h===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*w*4*p),R=new Cc(A,v,w,p);R.type=pn,R.needsUpdate=!0;const I=M*4;for(let S=0;S<p;S++){const L=d[S],O=u[S],q=x[S],j=v*w*4*S;for(let Y=0;Y<L.count;Y++){const T=Y*I;f===!0&&(r.fromBufferAttribute(L,Y),A[j+T+0]=r.x,A[j+T+1]=r.y,A[j+T+2]=r.z,A[j+T+3]=0),_===!0&&(r.fromBufferAttribute(O,Y),A[j+T+4]=r.x,A[j+T+5]=r.y,A[j+T+6]=r.z,A[j+T+7]=0),h===!0&&(r.fromBufferAttribute(q,Y),A[j+T+8]=r.x,A[j+T+9]=r.y,A[j+T+10]=r.z,A[j+T+11]=q.itemSize===4?r.w:1)}}g={count:p,texture:R,size:new Vt(v,w)},n.set(o,g),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let h=0;h<l.length;h++)f+=l[h];const _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function Qp(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,m=c.geometry,p=t.get(c,m);if(r.get(p)!==l&&(t.update(p),r.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==l&&(g.update(),r.set(g,l))}return p}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const Yc=new Le,Wl=new Gc(1,1),$c=new Cc,Kc=new vf,jc=new Fc,Xl=[],ql=[],Yl=new Float32Array(16),$l=new Float32Array(9),Kl=new Float32Array(4);function er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Xl[r];if(s===void 0&&(s=new Float32Array(r),Xl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Is(i,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Kl.set(n),i.uniformMatrix2fv(this.addr,!1,Kl),Se(e,n)}}function sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),Se(e,n)}}function am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Yl.set(n),i.uniformMatrix4fv(this.addr,!1,Yl),Se(e,n)}}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function mm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wl.compareFunction=wc,s=Wl):s=Yc,e.setTexture2D(t||s,r)}function gm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Kc,r)}function _m(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||jc,r)}function vm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$c,r)}function xm(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return sm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return hm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){const e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function Sm(i,t){const e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function Em(i,t){const e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function bm(i,t){const e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tm(i,t){const e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Am(i,t){const e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wm(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Cm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Dm(i,t){i.uniform1uiv(this.addr,t)}function Lm(i,t){i.uniform2uiv(this.addr,t)}function Um(i,t){i.uniform3uiv(this.addr,t)}function Im(i,t){i.uniform4uiv(this.addr,t)}function Nm(i,t,e){const n=this.cache,r=t.length,s=Is(e,r);ye(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Yc,s[a])}function Fm(i,t,e){const n=this.cache,r=t.length,s=Is(e,r);ye(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Kc,s[a])}function Om(i,t,e){const n=this.cache,r=t.length,s=Is(e,r);ye(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||jc,s[a])}function Bm(i,t,e){const n=this.cache,r=t.length,s=Is(e,r);ye(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||$c,s[a])}function zm(i){switch(i){case 5126:return Mm;case 35664:return ym;case 35665:return Sm;case 35666:return Em;case 35674:return bm;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return wm;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Um;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xm(e.type)}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}}class Gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function jl(i,t){i.seq.push(t),i.map[t.id]=t}function Vm(i,t,e){const n=i.name,r=n.length;for(_a.lastIndex=0;;){const s=_a.exec(n),a=_a.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){jl(e,l===void 0?new km(o,i,t):new Hm(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Gm(o),jl(e,p)),e=p}}}class Ms{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Vm(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Zl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Wm=37297;let Xm=0;function qm(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Jl=new Wt;function Ym(i){Qt._getMatrix(Jl,Qt.workingColorSpace,i);const t=`mat3( ${Jl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Ss:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+qm(i.getShaderSource(t),o)}else return s}function $m(i,t){const e=Ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Km(i,t){let e;switch(t){case Xu:e="Linear";break;case qu:e="Reinhard";break;case Yu:e="Cineon";break;case $u:e="ACESFilmic";break;case ju:e="AgX";break;case Zu:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ps=new B;function jm(){Qt.getLuminanceCoefficients(ps);const i=ps.x.toFixed(4),t=ps.y.toFixed(4),e=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Jm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Mr(i){return i!==""}function tc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ec(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(i){return i.replace(tg,ng)}const eg=new Map;function ng(i,t){let e=qt[t];if(e===void 0){const n=eg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vo(e)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(i){return i.replace(ig,rg)}function rg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case Ds:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function lg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yo:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function cg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ug(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=sg(e),l=ag(e),m=og(e),p=lg(e),g=cg(e),f=Zm(e),_=Jm(s),h=r.createProgram();let d,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Mr).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Mr).join(`
`),u.length>0&&(u+=`
`)):(d=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),u=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+m:"",e.envMap?"#define "+p:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?qt.tonemapping_pars_fragment:"",e.toneMapping!==$n?Km("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,$m("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=vo(a),a=tc(a,e),a=ec(a,e),o=vo(o),o=tc(o,e),o=ec(o,e),a=nc(a),o=nc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=x+d+a,v=x+u+o,w=Zl(r,r.VERTEX_SHADER,M),A=Zl(r,r.FRAGMENT_SHADER,v);r.attachShader(h,w),r.attachShader(h,A),e.index0AttributeName!==void 0?r.bindAttribLocation(h,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function R(L){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(h)||"",q=r.getShaderInfoLog(w)||"",j=r.getShaderInfoLog(A)||"",Y=O.trim(),T=q.trim(),F=j.trim();let D=!0,W=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,h,w,A);else{const P=Ql(r,w,"vertex"),z=Ql(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+P+`
`+z)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(T===""||F==="")&&(W=!1);W&&(L.diagnostics={runnable:D,programLog:Y,vertexShader:{log:T,prefix:d},fragmentShader:{log:F,prefix:u}})}r.deleteShader(w),r.deleteShader(A),I=new Ms(r,h),E=Qm(r,h)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(h,Wm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=w,this.fragmentShader=A,this}let fg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dg(t),e.set(t,n)),n}}class dg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function pg(i,t,e,n,r,s,a){const o=new Pc,c=new hg,l=new Set,m=[],p=r.logarithmicDepthBuffer,g=r.vertexTextures;let f=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(E){return l.add(E),E===0?"uv":`uv${E}`}function d(E,S,L,O,q){const j=O.fog,Y=q.geometry,T=E.isMeshStandardMaterial?O.environment:null,F=(E.isMeshStandardMaterial?e:t).get(E.envMap||T),D=F&&F.mapping===Ds?F.image.height:null,W=_[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const P=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,z=P!==void 0?P.length:0;let et=0;Y.morphAttributes.position!==void 0&&(et=1),Y.morphAttributes.normal!==void 0&&(et=2),Y.morphAttributes.color!==void 0&&(et=3);let mt,xt,Et,$;if(W){const ee=cn[W];mt=ee.vertexShader,xt=ee.fragmentShader}else mt=E.vertexShader,xt=E.fragmentShader,c.update(E),Et=c.getVertexShaderID(E),$=c.getFragmentShaderID(E);const nt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Lt=q.isInstancedMesh===!0,At=q.isBatchedMesh===!0,Ft=!!E.map,te=!!E.matcap,U=!!F,dt=!!E.aoMap,ft=!!E.lightMap,ct=!!E.bumpMap,_t=!!E.normalMap,Ut=!!E.displacementMap,ot=!!E.emissiveMap,It=!!E.metalnessMap,Gt=!!E.roughnessMap,Yt=E.anisotropy>0,C=E.clearcoat>0,y=E.dispersion>0,H=E.iridescence>0,Q=E.sheen>0,it=E.transmission>0,tt=Yt&&!!E.anisotropyMap,Ct=C&&!!E.clearcoatMap,gt=C&&!!E.clearcoatNormalMap,X=C&&!!E.clearcoatRoughnessMap,V=H&&!!E.iridescenceMap,K=H&&!!E.iridescenceThicknessMap,st=Q&&!!E.sheenColorMap,wt=Q&&!!E.sheenRoughnessMap,Tt=!!E.specularMap,Mt=!!E.specularColorMap,Ht=!!E.specularIntensityMap,N=it&&!!E.transmissionMap,ht=it&&!!E.thicknessMap,lt=!!E.gradientMap,yt=!!E.alphaMap,ut=E.alphaTest>0,rt=!!E.alphaHash,Pt=!!E.extensions;let zt=$n;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(zt=i.toneMapping);const ne={shaderID:W,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:xt,defines:E.defines,customVertexShaderID:Et,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:At,batchingColor:At&&q._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&q.instanceColor!==null,instancingMorph:Lt&&q.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ji,alphaToCoverage:!!E.alphaToCoverage,map:Ft,matcap:te,envMap:U,envMapMode:U&&F.mapping,envMapCubeUVHeight:D,aoMap:dt,lightMap:ft,bumpMap:ct,normalMap:_t,displacementMap:g&&Ut,emissiveMap:ot,normalMapObjectSpace:_t&&E.normalMapType===ef,normalMapTangentSpace:_t&&E.normalMapType===Ac,metalnessMap:It,roughnessMap:Gt,anisotropy:Yt,anisotropyMap:tt,clearcoat:C,clearcoatMap:Ct,clearcoatNormalMap:gt,clearcoatRoughnessMap:X,dispersion:y,iridescence:H,iridescenceMap:V,iridescenceThicknessMap:K,sheen:Q,sheenColorMap:st,sheenRoughnessMap:wt,specularMap:Tt,specularColorMap:Mt,specularIntensityMap:Ht,transmission:it,transmissionMap:N,thicknessMap:ht,gradientMap:lt,opaque:E.transparent===!1&&E.blending===Wi&&E.alphaToCoverage===!1,alphaMap:yt,alphaTest:ut,alphaHash:rt,combine:E.combine,mapUv:Ft&&h(E.map.channel),aoMapUv:dt&&h(E.aoMap.channel),lightMapUv:ft&&h(E.lightMap.channel),bumpMapUv:ct&&h(E.bumpMap.channel),normalMapUv:_t&&h(E.normalMap.channel),displacementMapUv:Ut&&h(E.displacementMap.channel),emissiveMapUv:ot&&h(E.emissiveMap.channel),metalnessMapUv:It&&h(E.metalnessMap.channel),roughnessMapUv:Gt&&h(E.roughnessMap.channel),anisotropyMapUv:tt&&h(E.anisotropyMap.channel),clearcoatMapUv:Ct&&h(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&h(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(E.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&h(E.iridescenceMap.channel),iridescenceThicknessMapUv:K&&h(E.iridescenceThicknessMap.channel),sheenColorMapUv:st&&h(E.sheenColorMap.channel),sheenRoughnessMapUv:wt&&h(E.sheenRoughnessMap.channel),specularMapUv:Tt&&h(E.specularMap.channel),specularColorMapUv:Mt&&h(E.specularColorMap.channel),specularIntensityMapUv:Ht&&h(E.specularIntensityMap.channel),transmissionMapUv:N&&h(E.transmissionMap.channel),thicknessMapUv:ht&&h(E.thicknessMap.channel),alphaMapUv:yt&&h(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_t||Yt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Y.attributes.uv&&(Ft||yt),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:vt,skinning:q.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ft&&E.map.isVideoTexture===!0&&Qt.getTransfer(E.map.colorSpace)===re,decodeVideoTextureEmissive:ot&&E.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(E.emissiveMap.colorSpace)===re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===Fe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Pt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&E.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function u(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(x(S,E),M(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function x(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const S=_[E.type];let L;if(S){const O=cn[S];L=Df.clone(O.uniforms)}else L=E.uniforms;return L}function w(E,S){let L;for(let O=0,q=m.length;O<q;O++){const j=m[O];if(j.cacheKey===S){L=j,++L.usedTimes;break}}return L===void 0&&(L=new ug(i,S,E,s),m.push(L)),L}function A(E){if(--E.usedTimes===0){const S=m.indexOf(E);m[S]=m[m.length-1],m.pop(),E.destroy()}}function R(E){c.remove(E)}function I(){c.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:m,dispose:I}}function mg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(p,g,f,_,h,d){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:g,material:f,groupOrder:_,renderOrder:p.renderOrder,z:h,group:d},i[t]=u):(u.id=p.id,u.object=p,u.geometry=g,u.material=f,u.groupOrder=_,u.renderOrder=p.renderOrder,u.z=h,u.group=d),t++,u}function o(p,g,f,_,h,d){const u=a(p,g,f,_,h,d);f.transmission>0?n.push(u):f.transparent===!0?r.push(u):e.push(u)}function c(p,g,f,_,h,d){const u=a(p,g,f,_,h,d);f.transmission>0?n.unshift(u):f.transparent===!0?r.unshift(u):e.unshift(u)}function l(p,g){e.length>1&&e.sort(p||gg),n.length>1&&n.sort(g||rc),r.length>1&&r.sort(g||rc)}function m(){for(let p=t,g=i.length;p<g;p++){const f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:m,sort:l}}function _g(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new sc,i.set(n,[a])):r>=s.length?(a=new sc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Xt};break;case"SpotLight":e={position:new B,direction:new B,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Mg=0;function yg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sg(i){const t=new vg,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const r=new B,s=new le,a=new le;function o(l){let m=0,p=0,g=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,_=0,h=0,d=0,u=0,x=0,M=0,v=0,w=0,A=0,R=0;l.sort(yg);for(let E=0,S=l.length;E<S;E++){const L=l[E],O=L.color,q=L.intensity,j=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)m+=O.r*q,p+=O.g*q,g+=O.b*q;else if(L.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(L.sh.coefficients[T],q);R++}else if(L.isDirectionalLight){const T=t.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=T,f++}else if(L.isSpotLight){const T=t.get(L);T.position.setFromMatrixPosition(L.matrixWorld),T.color.copy(O).multiplyScalar(q),T.distance=j,T.coneCos=Math.cos(L.angle),T.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),T.decay=L.decay,n.spot[h]=T;const F=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,F.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[h]=F.matrix,L.castShadow){const D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[h]=D,n.spotShadowMap[h]=Y,v++}h++}else if(L.isRectAreaLight){const T=t.get(L);T.color.copy(O).multiplyScalar(q),T.halfWidth.set(L.width*.5,0,0),T.halfHeight.set(0,L.height*.5,0),n.rectArea[d]=T,d++}else if(L.isPointLight){const T=t.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),T.distance=L.distance,T.decay=L.decay,L.castShadow){const F=L.shadow,D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[_]=D,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=L.shadow.matrix,M++}n.point[_]=T,_++}else if(L.isHemisphereLight){const T=t.get(L);T.skyColor.copy(L.color).multiplyScalar(q),T.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[u]=T,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=p,n.ambient[2]=g;const I=n.hash;(I.directionalLength!==f||I.pointLength!==_||I.spotLength!==h||I.rectAreaLength!==d||I.hemiLength!==u||I.numDirectionalShadows!==x||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=h,n.rectArea.length=d,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=_,I.spotLength=h,I.rectAreaLength=d,I.hemiLength=u,I.numDirectionalShadows=x,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=w,I.numLightProbes=R,n.version=Mg++)}function c(l,m){let p=0,g=0,f=0,_=0,h=0;const d=m.matrixWorldInverse;for(let u=0,x=l.length;u<x;u++){const M=l[u];if(M.isDirectionalLight){const v=n.directional[p];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),p++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),f++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),a.identity(),s.copy(M.matrixWorld),s.premultiply(d),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const v=n.point[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){const v=n.hemi[h];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(d),h++}}}return{setup:o,setupView:c,state:n}}function ac(i){const t=new Sg(i),e=[],n=[];function r(m){l.camera=m,e.length=0,n.length=0}function s(m){e.push(m)}function a(m){n.push(m)}function o(){t.setup(e)}function c(m){t.setupView(e,m)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Eg(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new ac(i),t.set(r,[o])):s>=a.length?(o=new ac(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Ag(i,t,e){let n=new Do;const r=new Vt,s=new Vt,a=new oe,o=new $f({depthPacking:tf}),c=new Kf,l={},m=e.maxTextureSize,p={[jn]:Fe,[Fe]:jn,[rn]:rn},g=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:bg,fragmentShader:Tg}),f=g.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ae;_.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const h=new De(_,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let u=this.type;this.render=function(A,R,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Yn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const q=u!==Tn&&this.type===Tn,j=u===Tn&&this.type!==Tn;for(let Y=0,T=A.length;Y<T;Y++){const F=A[Y],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const W=D.getFrameExtents();if(r.multiply(W),s.copy(D.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(s.x=Math.floor(m/W.x),r.x=s.x*W.x,D.mapSize.x=s.x),r.y>m&&(s.y=Math.floor(m/W.y),r.y=s.y*W.y,D.mapSize.y=s.y)),D.map===null||q===!0||j===!0){const z=this.type!==Tn?{minFilter:ke,magFilter:ke}:{};D.map!==null&&D.map.dispose(),D.map=new vi(r.x,r.y,z),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const P=D.getViewportCount();for(let z=0;z<P;z++){const et=D.getViewport(z);a.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),O.viewport(a),D.updateMatrices(F,z),n=D.getFrustum(),v(R,I,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===Tn&&x(D,I),D.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(E,S,L)};function x(A,R){const I=t.update(h);g.defines.VSM_SAMPLES!==A.blurSamples&&(g.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,g.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vi(r.x,r.y)),g.uniforms.shadow_pass.value=A.map.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,g,h,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,f,h,null)}function M(A,R,I,E){let S=null;const L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=S.uuid,q=R.uuid;let j=l[O];j===void 0&&(j={},l[O]=j);let Y=j[q];Y===void 0&&(Y=S.clone(),j[q]=Y,R.addEventListener("dispose",w)),S=Y}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Tn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:p[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=i.properties.get(S);O.light=I}return S}function v(A,R,I,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Tn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const q=t.update(A),j=A.material;if(Array.isArray(j)){const Y=q.groups;for(let T=0,F=Y.length;T<F;T++){const D=Y[T],W=j[D.materialIndex];if(W&&W.visible){const P=M(A,W,E,S);A.onBeforeShadow(i,A,R,I,q,P,D),i.renderBufferDirect(I,null,q,P,A,D),A.onAfterShadow(i,A,R,I,q,P,D)}}}else if(j.visible){const Y=M(A,j,E,S);A.onBeforeShadow(i,A,R,I,q,Y,null),i.renderBufferDirect(I,null,q,Y,A,null),A.onAfterShadow(i,A,R,I,q,Y,null)}}const O=A.children;for(let q=0,j=O.length;q<j;q++)v(O[q],R,I,E,S)}function w(A){A.target.removeEventListener("dispose",w);for(const I in l){const E=l[I],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const wg={[Ca]:Pa,[Da]:Ia,[La]:Na,[Yi]:Ua,[Pa]:Ca,[Ia]:Da,[Na]:La,[Ua]:Yi};function Rg(i,t){function e(){let N=!1;const ht=new oe;let lt=null;const yt=new oe(0,0,0,0);return{setMask:function(ut){lt!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),lt=ut)},setLocked:function(ut){N=ut},setClear:function(ut,rt,Pt,zt,ne){ne===!0&&(ut*=zt,rt*=zt,Pt*=zt),ht.set(ut,rt,Pt,zt),yt.equals(ht)===!1&&(i.clearColor(ut,rt,Pt,zt),yt.copy(ht))},reset:function(){N=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,lt=null,yt=null,ut=null;return{setReversed:function(rt){if(ht!==rt){const Pt=t.get("EXT_clip_control");rt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=rt;const zt=ut;ut=null,this.setClear(zt)}},getReversed:function(){return ht},setTest:function(rt){rt?nt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(rt){lt!==rt&&!N&&(i.depthMask(rt),lt=rt)},setFunc:function(rt){if(ht&&(rt=wg[rt]),yt!==rt){switch(rt){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=rt}},setLocked:function(rt){N=rt},setClear:function(rt){ut!==rt&&(ht&&(rt=1-rt),i.clearDepth(rt),ut=rt)},reset:function(){N=!1,lt=null,yt=null,ut=null,ht=!1}}}function r(){let N=!1,ht=null,lt=null,yt=null,ut=null,rt=null,Pt=null,zt=null,ne=null;return{setTest:function(ee){N||(ee?nt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!N&&(i.stencilMask(ee),ht=ee)},setFunc:function(ee,vn,ln){(lt!==ee||yt!==vn||ut!==ln)&&(i.stencilFunc(ee,vn,ln),lt=ee,yt=vn,ut=ln)},setOp:function(ee,vn,ln){(rt!==ee||Pt!==vn||zt!==ln)&&(i.stencilOp(ee,vn,ln),rt=ee,Pt=vn,zt=ln)},setLocked:function(ee){N=ee},setClear:function(ee){ne!==ee&&(i.clearStencil(ee),ne=ee)},reset:function(){N=!1,ht=null,lt=null,yt=null,ut=null,rt=null,Pt=null,zt=null,ne=null}}}const s=new e,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let m={},p={},g=new WeakMap,f=[],_=null,h=!1,d=null,u=null,x=null,M=null,v=null,w=null,A=null,R=new Xt(0,0,0),I=0,E=!1,S=null,L=null,O=null,q=null,j=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,F=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),T=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),T=F>=2);let W=null,P={};const z=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),mt=new oe().fromArray(z),xt=new oe().fromArray(et);function Et(N,ht,lt,yt){const ut=new Uint8Array(4),rt=i.createTexture();i.bindTexture(N,rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<lt;Pt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ht+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return rt}const $={};$[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Yi),ct(!1),_t(tl),nt(i.CULL_FACE),dt(Yn);function nt(N){m[N]!==!0&&(i.enable(N),m[N]=!0)}function vt(N){m[N]!==!1&&(i.disable(N),m[N]=!1)}function Lt(N,ht){return p[N]!==ht?(i.bindFramebuffer(N,ht),p[N]=ht,N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(N,ht){let lt=f,yt=!1;if(N){lt=g.get(ht),lt===void 0&&(lt=[],g.set(ht,lt));const ut=N.textures;if(lt.length!==ut.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Pt=ut.length;rt<Pt;rt++)lt[rt]=i.COLOR_ATTACHMENT0+rt;lt.length=ut.length,yt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(lt)}function Ft(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const te={[fi]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};te[Ru]=i.MIN,te[Cu]=i.MAX;const U={[Pu]:i.ZERO,[Du]:i.ONE,[Lu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(N,ht,lt,yt,ut,rt,Pt,zt,ne,ee){if(N===Yn){h===!0&&(vt(i.BLEND),h=!1);return}if(h===!1&&(nt(i.BLEND),h=!0),N!==Tu){if(N!==d||ee!==E){if((u!==fi||v!==fi)&&(i.blendEquation(i.FUNC_ADD),u=fi,v=fi),ee)switch(N){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,w=null,A=null,R.set(0,0,0),I=0,d=N,E=ee}return}ut=ut||ht,rt=rt||lt,Pt=Pt||yt,(ht!==u||ut!==v)&&(i.blendEquationSeparate(te[ht],te[ut]),u=ht,v=ut),(lt!==x||yt!==M||rt!==w||Pt!==A)&&(i.blendFuncSeparate(U[lt],U[yt],U[rt],U[Pt]),x=lt,M=yt,w=rt,A=Pt),(zt.equals(R)===!1||ne!==I)&&(i.blendColor(zt.r,zt.g,zt.b,ne),R.copy(zt),I=ne),d=N,E=!1}function ft(N,ht){N.side===rn?vt(i.CULL_FACE):nt(i.CULL_FACE);let lt=N.side===Fe;ht&&(lt=!lt),ct(lt),N.blending===Wi&&N.transparent===!1?dt(Yn):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const yt=N.stencilWrite;o.setTest(yt),yt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function _t(N){N!==Su?(nt(i.CULL_FACE),N!==L&&(N===tl?i.cullFace(i.BACK):N===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),L=N}function Ut(N){N!==O&&(T&&i.lineWidth(N),O=N)}function ot(N,ht,lt){N?(nt(i.POLYGON_OFFSET_FILL),(q!==ht||j!==lt)&&(i.polygonOffset(ht,lt),q=ht,j=lt)):vt(i.POLYGON_OFFSET_FILL)}function It(N){N?nt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Gt(N){N===void 0&&(N=i.TEXTURE0+Y-1),W!==N&&(i.activeTexture(N),W=N)}function Yt(N,ht,lt){lt===void 0&&(W===null?lt=i.TEXTURE0+Y-1:lt=W);let yt=P[lt];yt===void 0&&(yt={type:void 0,texture:void 0},P[lt]=yt),(yt.type!==N||yt.texture!==ht)&&(W!==lt&&(i.activeTexture(lt),W=lt),i.bindTexture(N,ht||$[N]),yt.type=N,yt.texture=ht)}function C(){const N=P[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(N){mt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),mt.copy(N))}function wt(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function Tt(N,ht){let lt=l.get(ht);lt===void 0&&(lt=new WeakMap,l.set(ht,lt));let yt=lt.get(N);yt===void 0&&(yt=i.getUniformBlockIndex(ht,N.name),lt.set(N,yt))}function Mt(N,ht){const yt=l.get(ht).get(N);c.get(ht)!==yt&&(i.uniformBlockBinding(ht,yt,N.__bindingPointIndex),c.set(ht,yt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},W=null,P={},p={},g=new WeakMap,f=[],_=null,h=!1,d=null,u=null,x=null,M=null,v=null,w=null,A=null,R=new Xt(0,0,0),I=0,E=!1,S=null,L=null,O=null,q=null,j=null,mt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:nt,disable:vt,bindFramebuffer:Lt,drawBuffers:At,useProgram:Ft,setBlending:dt,setMaterial:ft,setFlipSided:ct,setCullFace:_t,setLineWidth:Ut,setPolygonOffset:ot,setScissorTest:It,activeTexture:Gt,bindTexture:Yt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:V,texImage3D:K,updateUBOMapping:Tt,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:X,texSubImage2D:Q,texSubImage3D:it,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ct,scissor:st,viewport:wt,reset:Ht}}function Cg(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,m=new WeakMap;let p;const g=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return f?new OffscreenCanvas(C,y):bs("canvas")}function h(C,y,H){let Q=1;const it=Yt(C);if((it.width>H||it.height>H)&&(Q=H/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const tt=Math.floor(Q*it.width),Ct=Math.floor(Q*it.height);p===void 0&&(p=_(tt,Ct));const gt=y?_(tt,Ct):p;return gt.width=tt,gt.height=Ct,gt.getContext("2d").drawImage(C,0,0,tt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+tt+"x"+Ct+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function d(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,y,H,Q,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=y;if(y===i.RED&&(H===i.FLOAT&&(tt=i.R32F),H===i.HALF_FLOAT&&(tt=i.R16F),H===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.R8UI),H===i.UNSIGNED_SHORT&&(tt=i.R16UI),H===i.UNSIGNED_INT&&(tt=i.R32UI),H===i.BYTE&&(tt=i.R8I),H===i.SHORT&&(tt=i.R16I),H===i.INT&&(tt=i.R32I)),y===i.RG&&(H===i.FLOAT&&(tt=i.RG32F),H===i.HALF_FLOAT&&(tt=i.RG16F),H===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RG8UI),H===i.UNSIGNED_SHORT&&(tt=i.RG16UI),H===i.UNSIGNED_INT&&(tt=i.RG32UI),H===i.BYTE&&(tt=i.RG8I),H===i.SHORT&&(tt=i.RG16I),H===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),H===i.UNSIGNED_INT&&(tt=i.RGB32UI),H===i.BYTE&&(tt=i.RGB8I),H===i.SHORT&&(tt=i.RGB16I),H===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),H===i.UNSIGNED_INT&&(tt=i.RGBA32UI),H===i.BYTE&&(tt=i.RGBA8I),H===i.SHORT&&(tt=i.RGBA16I),H===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){const Ct=it?Ss:Qt.getTransfer(Q);H===i.FLOAT&&(tt=i.RGBA32F),H===i.HALF_FLOAT&&(tt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(tt=Ct===re?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(C,y){let H;return C?y===null||y===_i||y===Tr?H=i.DEPTH24_STENCIL8:y===pn?H=i.DEPTH32F_STENCIL8:y===br&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_i||y===Tr?H=i.DEPTH_COMPONENT24:y===pn?H=i.DEPTH_COMPONENT32F:y===br&&(H=i.DEPTH_COMPONENT16),H}function w(C,y){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){const y=C.target;y.removeEventListener("dispose",A),I(y),y.isVideoTexture&&m.delete(y)}function R(C){const y=C.target;y.removeEventListener("dispose",R),S(y)}function I(C){const y=n.get(C);if(y.__webglInit===void 0)return;const H=C.source,Q=g.get(H);if(Q){const it=Q[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(C),Object.keys(Q).length===0&&g.delete(H)}n.remove(C)}function E(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const H=C.source,Q=g.get(H);delete Q[y.__cacheKey],a.memory.textures--}function S(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let it=0;it<y.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let Q=0,it=H.length;Q<it;Q++){const tt=n.get(H[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(C)}let L=0;function O(){L=0}function q(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function j(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Y(C,y){const H=n.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function T(C,y){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$(H,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function F(C,y){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$(H,C,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function D(C,y){const H=n.get(C);if(C.version>0&&H.__version!==C.version){nt(H,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const W={[Ba]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},P={[ke]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Os]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},z={[nf]:i.NEVER,[cf]:i.ALWAYS,[rf]:i.LESS,[wc]:i.LEQUAL,[sf]:i.EQUAL,[lf]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function et(C,y){if(y.type===pn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===Os||y.magFilter===xr||y.magFilter===pi||y.minFilter===dn||y.minFilter===Os||y.minFilter===xr||y.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,W[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,P[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,P[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,z[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ke||y.minFilter!==xr&&y.minFilter!==pi||y.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function mt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));const Q=y.source;let it=g.get(Q);it===void 0&&(it={},g.set(Q,it));const tt=j(y);if(tt!==C.__cacheKey){it[tt]===void 0&&(it[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[tt].usedTimes++;const Ct=it[C.__cacheKey];Ct!==void 0&&(it[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&E(y)),C.__cacheKey=tt,C.__webglTexture=it[tt].texture}return H}function xt(C,y,H){return Math.floor(Math.floor(C/H)/y)}function Et(C,y,H,Q){const tt=C.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,Q,y.data);else{tt.sort((K,st)=>K.start-st.start);let Ct=0;for(let K=1;K<tt.length;K++){const st=tt[Ct],wt=tt[K],Tt=st.start+st.count,Mt=xt(wt.start,y.width,4),Ht=xt(st.start,y.width,4);wt.start<=Tt+1&&Mt===Ht&&xt(wt.start+wt.count-1,y.width,4)===Mt?st.count=Math.max(st.count,wt.start+wt.count-st.start):(++Ct,tt[Ct]=wt)}tt.length=Ct+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),X=i.getParameter(i.UNPACK_SKIP_PIXELS),V=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let K=0,st=tt.length;K<st;K++){const wt=tt[K],Tt=Math.floor(wt.start/4),Mt=Math.ceil(wt.count/4),Ht=Tt%y.width,N=Math.floor(Tt/y.width),ht=Mt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Ht,N,ht,lt,H,Q,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function $(C,y,H){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const it=mt(C,y),tt=y.source;e.bindTexture(Q,C.__webglTexture,i.TEXTURE0+H);const Ct=n.get(tt);if(tt.version!==Ct.__version||it===!0){e.activeTexture(i.TEXTURE0+H);const gt=Qt.getPrimaries(Qt.workingColorSpace),X=y.colorSpace===Wn?null:Qt.getPrimaries(y.colorSpace),V=y.colorSpace===Wn||gt===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let K=h(y.image,!1,r.maxTextureSize);K=Gt(y,K);const st=s.convert(y.format,y.colorSpace),wt=s.convert(y.type);let Tt=M(y.internalFormat,st,wt,y.colorSpace,y.isVideoTexture);et(Q,y);let Mt;const Ht=y.mipmaps,N=y.isVideoTexture!==!0,ht=Ct.__version===void 0||it===!0,lt=tt.dataReady,yt=w(y,K);if(y.isDepthTexture)Tt=v(y.format===wr,y.type),ht&&(N?e.texStorage2D(i.TEXTURE_2D,1,Tt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Tt,K.width,K.height,0,st,wt,null));else if(y.isDataTexture)if(Ht.length>0){N&&ht&&e.texStorage2D(i.TEXTURE_2D,yt,Tt,Ht[0].width,Ht[0].height);for(let ut=0,rt=Ht.length;ut<rt;ut++)Mt=Ht[ut],N?lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,st,wt,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Tt,Mt.width,Mt.height,0,st,wt,Mt.data);y.generateMipmaps=!1}else N?(ht&&e.texStorage2D(i.TEXTURE_2D,yt,Tt,K.width,K.height),lt&&Et(y,K,st,wt)):e.texImage2D(i.TEXTURE_2D,0,Tt,K.width,K.height,0,st,wt,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Tt,Ht[0].width,Ht[0].height,K.depth);for(let ut=0,rt=Ht.length;ut<rt;ut++)if(Mt=Ht[ut],y.format!==sn)if(st!==null)if(N){if(lt)if(y.layerUpdates.size>0){const Pt=Fl(Mt.width,Mt.height,y.format,y.type);for(const zt of y.layerUpdates){const ne=Mt.data.subarray(zt*Pt/Mt.data.BYTES_PER_ELEMENT,(zt+1)*Pt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,zt,Mt.width,Mt.height,1,st,ne)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,K.depth,st,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Tt,Mt.width,Mt.height,K.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,K.depth,st,wt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Tt,Mt.width,Mt.height,K.depth,0,st,wt,Mt.data)}else{N&&ht&&e.texStorage2D(i.TEXTURE_2D,yt,Tt,Ht[0].width,Ht[0].height);for(let ut=0,rt=Ht.length;ut<rt;ut++)Mt=Ht[ut],y.format!==sn?st!==null?N?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,st,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Tt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,st,wt,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Tt,Mt.width,Mt.height,0,st,wt,Mt.data)}else if(y.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Tt,K.width,K.height,K.depth),lt)if(y.layerUpdates.size>0){const ut=Fl(K.width,K.height,y.format,y.type);for(const rt of y.layerUpdates){const Pt=K.data.subarray(rt*ut/K.data.BYTES_PER_ELEMENT,(rt+1)*ut/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,K.width,K.height,1,st,wt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,st,wt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,K.width,K.height,K.depth,0,st,wt,K.data);else if(y.isData3DTexture)N?(ht&&e.texStorage3D(i.TEXTURE_3D,yt,Tt,K.width,K.height,K.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,st,wt,K.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,K.width,K.height,K.depth,0,st,wt,K.data);else if(y.isFramebufferTexture){if(ht)if(N)e.texStorage2D(i.TEXTURE_2D,yt,Tt,K.width,K.height);else{let ut=K.width,rt=K.height;for(let Pt=0;Pt<yt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Tt,ut,rt,0,st,wt,null),ut>>=1,rt>>=1}}else if(Ht.length>0){if(N&&ht){const ut=Yt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,yt,Tt,ut.width,ut.height)}for(let ut=0,rt=Ht.length;ut<rt;ut++)Mt=Ht[ut],N?lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,st,wt,Mt):e.texImage2D(i.TEXTURE_2D,ut,Tt,st,wt,Mt);y.generateMipmaps=!1}else if(N){if(ht){const ut=Yt(K);e.texStorage2D(i.TEXTURE_2D,yt,Tt,ut.width,ut.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,wt,K)}else e.texImage2D(i.TEXTURE_2D,0,Tt,st,wt,K);d(y)&&u(Q),Ct.__version=tt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function nt(C,y,H){if(y.image.length!==6)return;const Q=mt(C,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const tt=n.get(it);if(it.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const Ct=Qt.getPrimaries(Qt.workingColorSpace),gt=y.colorSpace===Wn?null:Qt.getPrimaries(y.colorSpace),X=y.colorSpace===Wn||Ct===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const V=y.isCompressedTexture||y.image[0].isCompressedTexture,K=y.image[0]&&y.image[0].isDataTexture,st=[];for(let rt=0;rt<6;rt++)!V&&!K?st[rt]=h(y.image[rt],!0,r.maxCubemapSize):st[rt]=K?y.image[rt].image:y.image[rt],st[rt]=Gt(y,st[rt]);const wt=st[0],Tt=s.convert(y.format,y.colorSpace),Mt=s.convert(y.type),Ht=M(y.internalFormat,Tt,Mt,y.colorSpace),N=y.isVideoTexture!==!0,ht=tt.__version===void 0||Q===!0,lt=it.dataReady;let yt=w(y,wt);et(i.TEXTURE_CUBE_MAP,y);let ut;if(V){N&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ht,wt.width,wt.height);for(let rt=0;rt<6;rt++){ut=st[rt].mipmaps;for(let Pt=0;Pt<ut.length;Pt++){const zt=ut[Pt];y.format!==sn?Tt!==null?N?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,zt.width,zt.height,Tt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Ht,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,zt.width,zt.height,Tt,Mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Ht,zt.width,zt.height,0,Tt,Mt,zt.data)}}}else{if(ut=y.mipmaps,N&&ht){ut.length>0&&yt++;const rt=Yt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ht,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(K){N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,st[rt].width,st[rt].height,Tt,Mt,st[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ht,st[rt].width,st[rt].height,0,Tt,Mt,st[rt].data);for(let Pt=0;Pt<ut.length;Pt++){const ne=ut[Pt].image[rt].image;N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,ne.width,ne.height,Tt,Mt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Ht,ne.width,ne.height,0,Tt,Mt,ne.data)}}else{N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt,Mt,st[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ht,Tt,Mt,st[rt]);for(let Pt=0;Pt<ut.length;Pt++){const zt=ut[Pt];N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,Tt,Mt,zt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Ht,Tt,Mt,zt.image[rt])}}}d(y)&&u(i.TEXTURE_CUBE_MAP),tt.__version=it.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function vt(C,y,H,Q,it,tt){const Ct=s.convert(H.format,H.colorSpace),gt=s.convert(H.type),X=M(H.internalFormat,Ct,gt,H.colorSpace),V=n.get(y),K=n.get(H);if(K.__renderTarget=y,!V.__hasExternalTextures){const st=Math.max(1,y.width>>tt),wt=Math.max(1,y.height>>tt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,tt,X,st,wt,y.depth,0,Ct,gt,null):e.texImage2D(it,tt,X,st,wt,0,Ct,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,K.__webglTexture,0,Ut(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,K.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const Q=y.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,tt=v(y.stencilBuffer,it),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Ut(y);ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,tt,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{const Q=y.textures;for(let it=0;it<Q.length;it++){const tt=Q[it],Ct=s.convert(tt.format,tt.colorSpace),gt=s.convert(tt.type),X=M(tt.internalFormat,Ct,gt,tt.colorSpace),V=Ut(y);H&&ot(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,X,y.width,y.height):ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);const it=Q.__webglTexture,tt=Ut(y);if(y.depthTexture.format===Ar)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(y.depthTexture.format===wr)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ft(C){const y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=Q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Q=C.texture.mipmaps;Q&&Q.length>0?At(y.__webglFramebuffer[0],C):At(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[Q],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,tt)}}else{const Q=C.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(C,y,H){const Q=n.get(C);y!==void 0&&vt(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ft(C)}function U(C){const y=C.texture,H=n.get(C),Q=n.get(y);C.addEventListener("dispose",R);const it=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),tt){H.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[gt]=[];for(let X=0;X<y.mipmaps.length;X++)H.__webglFramebuffer[gt][X]=i.createFramebuffer()}else H.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)H.__webglFramebuffer[gt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let gt=0,X=it.length;gt<X;gt++){const V=n.get(it[gt]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const X=it[gt];H.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[gt]);const V=s.convert(X.format,X.colorSpace),K=s.convert(X.type),st=M(X.internalFormat,V,K,X.colorSpace,C.isXRRenderTarget===!0),wt=Ut(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,H.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),et(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)vt(H.__webglFramebuffer[gt][X],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,X);else vt(H.__webglFramebuffer[gt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);d(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,X=it.length;gt<X;gt++){const V=it[gt],K=n.get(V);let st=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,K.__webglTexture),et(st,V),vt(H.__webglFramebuffer,C,V,i.COLOR_ATTACHMENT0+gt,st,0),d(V)&&u(st)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),et(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)vt(H.__webglFramebuffer[X],C,y,i.COLOR_ATTACHMENT0,gt,X);else vt(H.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,gt,0);d(y)&&u(gt),e.unbindTexture()}C.depthBuffer&&Ft(C)}function dt(C){const y=C.textures;for(let H=0,Q=y.length;H<Q;H++){const it=y[H];if(d(it)){const tt=x(C),Ct=n.get(it).__webglTexture;e.bindTexture(tt,Ct),u(tt),e.unbindTexture()}}}const ft=[],ct=[];function _t(C){if(C.samples>0){if(ot(C)===!1){const y=C.textures,H=C.width,Q=C.height;let it=i.COLOR_BUFFER_BIT;const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),gt=y.length>1;if(gt)for(let V=0;V<y.length;V++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const X=C.texture.mipmaps;X&&X.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let V=0;V<y.length;V++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[V]);const K=n.get(y[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,it,i.NEAREST),c===!0&&(ft.length=0,ct.length=0,ft.push(i.COLOR_ATTACHMENT0+V),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ft.push(tt),ct.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let V=0;V<y.length;V++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[V]);const K=n.get(y[V]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ut(C){return Math.min(r.maxSamples,C.samples)}function ot(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(C){const y=a.render.frame;m.get(C)!==y&&(m.set(C,y),C.update())}function Gt(C,y){const H=C.colorSpace,Q=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ji&&H!==Wn&&(Qt.getTransfer(H)===re?(Q!==sn||it!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=T,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=te,this.setupRenderTarget=U,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ot}function Pg(i,t){function e(n,r=Wn){let s;const a=Qt.getTransfer(r);if(n===_n)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===bc)return i.RGB;if(n===sn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===Tc)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===ms||n===gs||n===_s||n===vs)if(a===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ha||n===Ga||n===Va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===Xa)return a===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qa)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Ka||n===ja||n===Za||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===ro||n===so||n===ao)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ya)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===oo)return a===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===ho||n===po)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Cn({vertexShader:Dg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ig extends tr{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,m=null,p=null,g=null,f=null,_=null;const h=typeof XRWebGLBinding<"u",d=new Ug,u={},x=e.getContextAttributes();let M=null,v=null;const w=[],A=[],R=new Vt;let I=null;const E=new qe;E.viewport=new oe;const S=new qe;S.viewport=new oe;const L=[E,S],O=new eh;let q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=w[$];return nt===void 0&&(nt=new sa,w[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=w[$];return nt===void 0&&(nt=new sa,w[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=w[$];return nt===void 0&&(nt=new sa,w[$]=nt),nt.getHandSpace()};function Y($){const nt=A.indexOf($.inputSource);if(nt===-1)return;const vt=w[nt];vt!==void 0&&(vt.update($.inputSource,$.frame,l||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function T(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",F);for(let $=0;$<w.length;$++){const nt=A[$];nt!==null&&(A[$]=null,w[$].disconnect(nt))}q=null,j=null,d.reset();for(const $ in u)delete u[$];t.setRenderTarget(M),f=null,g=null,p=null,r=null,v=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return g!==null?g:f},this.getBinding=function(){return p===null&&h&&(p=new XRWebGLBinding(r,e)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",T),r.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Lt=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?wr:Ar,Lt=x.stencil?Tr:_i);const Ft={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};p=this.getBinding(),g=p.createProjectionLayer(Ft),r.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),v=new vi(g.textureWidth,g.textureHeight,{format:sn,type:_n,depthTexture:new Gc(g.textureWidth,g.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new vi(f.framebufferWidth,f.framebufferHeight,{format:sn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Et.setContext(r),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function F($){for(let nt=0;nt<$.removed.length;nt++){const vt=$.removed[nt],Lt=A.indexOf(vt);Lt>=0&&(A[Lt]=null,w[Lt].disconnect(vt))}for(let nt=0;nt<$.added.length;nt++){const vt=$.added[nt];let Lt=A.indexOf(vt);if(Lt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=A.length){A.push(vt),Lt=Ft;break}else if(A[Ft]===null){A[Ft]=vt,Lt=Ft;break}if(Lt===-1)break}const At=w[Lt];At&&At.connect(vt)}}const D=new B,W=new B;function P($,nt,vt){D.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(vt.matrixWorld);const Lt=D.distanceTo(W),At=nt.projectionMatrix.elements,Ft=vt.projectionMatrix.elements,te=At[14]/(At[10]-1),U=At[14]/(At[10]+1),dt=(At[9]+1)/At[5],ft=(At[9]-1)/At[5],ct=(At[8]-1)/At[0],_t=(Ft[8]+1)/Ft[0],Ut=te*ct,ot=te*_t,It=Lt/(-ct+_t),Gt=It*-ct;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(It),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Yt=te+It,C=U+It,y=Ut-Gt,H=ot+(Lt-Gt),Q=dt*U/C*Yt,it=ft*U/C*Yt;$.projectionMatrix.makePerspective(y,H,Q,it,Yt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function z($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let nt=$.near,vt=$.far;d.texture!==null&&(d.depthNear>0&&(nt=d.depthNear),d.depthFar>0&&(vt=d.depthFar)),O.near=S.near=E.near=nt,O.far=S.far=E.far=vt,(q!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,j=O.far),O.layers.mask=$.layers.mask|6,E.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const Lt=$.parent,At=O.cameras;z(O,Lt);for(let Ft=0;Ft<At.length;Ft++)z(At[Ft],Lt);At.length===2?P(O,E,S):O.projectionMatrix.copy(E.projectionMatrix),et($,O,Lt)};function et($,nt,vt){vt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=go*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(g===null&&f===null))return c},this.setFoveation=function($){c=$,g!==null&&(g.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function($){return u[$]};let mt=null;function xt($,nt){if(m=nt.getViewerPose(l||a),_=nt,m!==null){const vt=m.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Lt=!1;vt.length!==O.cameras.length&&(O.cameras.length=0,Lt=!0);for(let U=0;U<vt.length;U++){const dt=vt[U];let ft=null;if(f!==null)ft=f.getViewport(dt);else{const _t=p.getViewSubImage(g,dt);ft=_t.viewport,U===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let ct=L[U];ct===void 0&&(ct=new qe,ct.layers.enable(U),ct.viewport=new oe,L[U]=ct),ct.matrix.fromArray(dt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(dt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ft.x,ft.y,ft.width,ft.height),U===0&&(O.matrix.copy(ct.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Lt===!0&&O.cameras.push(ct)}const At=r.enabledFeatures;if(At&&At.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){p=n.getBinding();const U=p.getDepthInformation(vt[0]);U&&U.isValid&&U.texture&&d.init(U,r.renderState)}if(At&&At.includes("camera-access")&&h){t.state.unbindTexture(),p=n.getBinding();for(let U=0;U<vt.length;U++){const dt=vt[U].camera;if(dt){let ft=u[dt];ft||(ft=new Vc,u[dt]=ft);const ct=p.getCameraImage(dt);ft.sourceTexture=ct}}}}for(let vt=0;vt<w.length;vt++){const Lt=A[vt],At=w[vt];Lt!==null&&At!==void 0&&At.update(Lt,nt,l||a)}mt&&mt($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}const Et=new qc;Et.setAnimationLoop(xt),this.setAnimationLoop=function($){mt=$},this.dispose=function(){}}}const li=new on,Ng=new le;function Fg(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Ic(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function r(d,u,x,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(d,u):u.isMeshToonMaterial?(s(d,u),p(d,u)):u.isMeshPhongMaterial?(s(d,u),m(d,u)):u.isMeshStandardMaterial?(s(d,u),g(d,u),u.isMeshPhysicalMaterial&&f(d,u,v)):u.isMeshMatcapMaterial?(s(d,u),_(d,u)):u.isMeshDepthMaterial?s(d,u):u.isMeshDistanceMaterial?(s(d,u),h(d,u)):u.isMeshNormalMaterial?s(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?c(d,u,x,M):u.isSpriteMaterial?l(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Fe&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Fe&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);const x=t.get(u),M=x.envMap,v=x.envMapRotation;M&&(d.envMap.value=M,li.copy(v),li.x*=-1,li.y*=-1,li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(li)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function c(d,u,x,M){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*x,d.scale.value=M*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function l(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function m(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function p(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function g(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function f(d,u,x){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Fe&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,u){u.matcap&&(d.matcap.value=u.matcap)}function h(d,u){const x=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Og(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=r[x.id];v===void 0&&(_(x),v=m(x),r[x.id]=v,x.addEventListener("dispose",d));const w=M.program;n.updateUBOMapping(x,w);const A=t.render.frame;s[x.id]!==A&&(g(x),s[x.id]=A)}function m(x){const M=p();x.__bindingPointIndex=M;const v=i.createBuffer(),w=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function p(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(x){const M=r[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=v.length;A<R;A++){const I=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,S=I.length;E<S;E++){const L=I[E];if(f(L,A,E,w)===!0){const O=L.__offset,q=Array.isArray(L.value)?L.value:[L.value];let j=0;for(let Y=0;Y<q.length;Y++){const T=q[Y],F=h(T);typeof T=="number"||typeof T=="boolean"?(L.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,O+j,L.__data)):T.isMatrix3?(L.__data[0]=T.elements[0],L.__data[1]=T.elements[1],L.__data[2]=T.elements[2],L.__data[3]=0,L.__data[4]=T.elements[3],L.__data[5]=T.elements[4],L.__data[6]=T.elements[5],L.__data[7]=0,L.__data[8]=T.elements[6],L.__data[9]=T.elements[7],L.__data[10]=T.elements[8],L.__data[11]=0):(T.toArray(L.__data,j),j+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,w){const A=x.value,R=M+"_"+v;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{const I=w[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return w[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function _(x){const M=x.uniforms;let v=0;const w=16;for(let R=0,I=M.length;R<I;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,L=E.length;S<L;S++){const O=E[S],q=Array.isArray(O.value)?O.value:[O.value];for(let j=0,Y=q.length;j<Y;j++){const T=q[j],F=h(T),D=v%w,W=D%F.boundary,P=D+W;v+=W,P!==0&&w-P<F.storage&&(v+=w-P),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=F.storage}}}const A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function h(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function d(x){const M=x.target;M.removeEventListener("dispose",d);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function u(){for(const x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:u}}class Bg{constructor(t={}){const{canvas:e=ff(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),h=new Int32Array(4);let d=null,u=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=ze;let A=0,R=0,I=null,E=-1,S=null;const L=new oe,O=new oe;let q=null;const j=new Xt(0);let Y=0,T=e.width,F=e.height,D=1,W=null,P=null;const z=new oe(0,0,T,F),et=new oe(0,0,T,F);let mt=!1;const xt=new Do;let Et=!1,$=!1;const nt=new le,vt=new B,Lt=new oe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function te(){return I===null?D:1}let U=n;function dt(b,k){return e.getContext(b,k)}try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mo}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){const k="webgl2";if(U=dt(k,b),U===null)throw dt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ft,ct,_t,Ut,ot,It,Gt,Yt,C,y,H,Q,it,tt,Ct,gt,X,V,K,st,wt,Tt,Mt,Ht;function N(){ft=new $p(U),ft.init(),Tt=new Pg(U,ft),ct=new Hp(U,ft,t,Tt),_t=new Rg(U,ft),ct.reversedDepthBuffer&&g&&_t.buffers.depth.setReversed(!0),Ut=new Zp(U),ot=new mg,It=new Cg(U,ft,_t,ot,ct,Tt,Ut),Gt=new Vp(v),Yt=new Yp(v),C=new ih(U),Mt=new zp(U,C),y=new Kp(U,C,Ut,Mt),H=new Qp(U,y,C,Ut),K=new Jp(U,ct,It),gt=new Gp(ot),Q=new pg(v,Gt,Yt,ft,ct,Mt,gt),it=new Fg(v,ot),tt=new _g,Ct=new Eg(ft),V=new Bp(v,Gt,Yt,_t,H,f,c),X=new Ag(v,H,ct),Ht=new Og(U,Ut,ct,_t),st=new kp(U,ft,Ut),wt=new jp(U,ft,Ut),Ut.programs=Q.programs,v.capabilities=ct,v.extensions=ft,v.properties=ot,v.renderLists=tt,v.shadowMap=X,v.state=_t,v.info=Ut}N();const ht=new Ig(v,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(T,F,!1))},this.getSize=function(b){return b.set(T,F)},this.setSize=function(b,k,Z=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=b,F=k,e.width=Math.floor(b*D),e.height=Math.floor(k*D),Z===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(T*D,F*D).floor()},this.setDrawingBufferSize=function(b,k,Z){T=b,F=k,D=Z,e.width=Math.floor(b*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(z)},this.setViewport=function(b,k,Z,J){b.isVector4?z.set(b.x,b.y,b.z,b.w):z.set(b,k,Z,J),_t.viewport(L.copy(z).multiplyScalar(D).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,k,Z,J){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,k,Z,J),_t.scissor(O.copy(et).multiplyScalar(D).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){_t.setScissorTest(mt=b)},this.setOpaqueSort=function(b){W=b},this.setTransparentSort=function(b){P=b},this.getClearColor=function(b){return b.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Z=!0){let J=0;if(b){let G=!1;if(I!==null){const pt=I.texture.format;G=pt===Ro||pt===wo||pt===Ao}if(G){const pt=I.texture.type,bt=pt===_n||pt===_i||pt===br||pt===Tr||pt===Eo||pt===bo,Dt=V.getClearColor(),Rt=V.getClearAlpha(),Bt=Dt.r,kt=Dt.g,Nt=Dt.b;bt?(_[0]=Bt,_[1]=kt,_[2]=Nt,_[3]=Rt,U.clearBufferuiv(U.COLOR,0,_)):(h[0]=Bt,h[1]=kt,h[2]=Nt,h[3]=Rt,U.clearBufferiv(U.COLOR,0,h))}else J|=U.COLOR_BUFFER_BIT}k&&(J|=U.DEPTH_BUFFER_BIT),Z&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),V.dispose(),tt.dispose(),Ct.dispose(),ot.dispose(),Gt.dispose(),Yt.dispose(),H.dispose(),Mt.dispose(),Ht.dispose(),Q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ln),ht.removeEventListener("sessionend",Go),ti.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=Ut.autoReset,k=X.enabled,Z=X.autoUpdate,J=X.needsUpdate,G=X.type;N(),Ut.autoReset=b,X.enabled=k,X.autoUpdate=Z,X.needsUpdate=J,X.type=G}function ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){const k=b.target;k.removeEventListener("dispose",rt),Pt(k)}function Pt(b){zt(b),ot.remove(b)}function zt(b){const k=ot.get(b).programs;k!==void 0&&(k.forEach(function(Z){Q.releaseProgram(Z)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Z,J,G,pt){k===null&&(k=At);const bt=G.isMesh&&G.matrixWorld.determinant()<0,Dt=au(b,k,Z,J,G);_t.setMaterial(J,bt);let Rt=Z.index,Bt=1;if(J.wireframe===!0){if(Rt=y.getWireframeAttribute(Z),Rt===void 0)return;Bt=2}const kt=Z.drawRange,Nt=Z.attributes.position;let $t=kt.start*Bt,ie=(kt.start+kt.count)*Bt;pt!==null&&($t=Math.max($t,pt.start*Bt),ie=Math.min(ie,(pt.start+pt.count)*Bt)),Rt!==null?($t=Math.max($t,0),ie=Math.min(ie,Rt.count)):Nt!=null&&($t=Math.max($t,0),ie=Math.min(ie,Nt.count));const me=ie-$t;if(me<0||me===1/0)return;Mt.setup(G,J,Dt,Z,Rt);let ue,ce=st;if(Rt!==null&&(ue=C.get(Rt),ce=wt,ce.setIndex(ue)),G.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*te()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(G.isLine){let Ot=J.linewidth;Ot===void 0&&(Ot=1),_t.setLineWidth(Ot*te()),G.isLineSegments?ce.setMode(U.LINES):G.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else G.isPoints?ce.setMode(U.POINTS):G.isSprite&&ce.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,he=G._multiDrawCounts,Zt=G._multiDrawCount,Ge=Rt?C.get(Rt).bytesPerElement:1,Mi=ot.get(J).currentProgram.getUniforms();for(let Ve=0;Ve<Zt;Ve++)Mi.setValue(U,"_gl_DrawID",Ve),ce.render(Ot[Ve]/Ge,he[Ve])}else if(G.isInstancedMesh)ce.renderInstances($t,me,G.count);else if(Z.isInstancedBufferGeometry){const Ot=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,he=Math.min(Z.instanceCount,Ot);ce.renderInstances($t,me,he)}else ce.render($t,me)};function ne(b,k,Z){b.transparent===!0&&b.side===rn&&b.forceSinglePass===!1?(b.side=Fe,b.needsUpdate=!0,Ir(b,k,Z),b.side=jn,b.needsUpdate=!0,Ir(b,k,Z),b.side=rn):Ir(b,k,Z)}this.compile=function(b,k,Z=null){Z===null&&(Z=b),u=Ct.get(Z),u.init(k),M.push(u),Z.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),b!==Z&&b.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();const J=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pt=G.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){const Dt=pt[bt];ne(Dt,Z,G),J.add(Dt)}else ne(pt,Z,G),J.add(pt)}),u=M.pop(),J},this.compileAsync=function(b,k,Z=null){const J=this.compile(b,k,Z);return new Promise(G=>{function pt(){if(J.forEach(function(bt){ot.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){G(b);return}setTimeout(pt,10)}ft.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ee=null;function vn(b){ee&&ee(b)}function ln(){ti.stop()}function Go(){ti.start()}const ti=new qc;ti.setAnimationLoop(vn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){ee=b,ht.setAnimationLoop(b),b===null?ti.stop():ti.start()},ht.addEventListener("sessionstart",ln),ht.addEventListener("sessionend",Go),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(k),k=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,k,I),u=Ct.get(b,M.length),u.init(k),M.push(u),nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),xt.setFromProjectionMatrix(nt,mn,k.reversedDepth),$=this.localClippingEnabled,Et=gt.init(this.clippingPlanes,$),d=tt.get(b,x.length),d.init(),x.push(d),ht.enabled===!0&&ht.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&Ns(pt,k,-1/0,v.sortObjects)}Ns(b,k,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(W,P),Ft=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ft&&V.addToRenderList(d,b),this.info.render.frame++,Et===!0&&gt.beginShadows();const Z=u.state.shadowsArray;X.render(Z,b,k),Et===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=d.opaque,G=d.transmissive;if(u.setupLights(),k.isArrayCamera){const pt=k.cameras;if(G.length>0)for(let bt=0,Dt=pt.length;bt<Dt;bt++){const Rt=pt[bt];Wo(J,G,b,Rt)}Ft&&V.render(b);for(let bt=0,Dt=pt.length;bt<Dt;bt++){const Rt=pt[bt];Vo(d,b,Rt,Rt.viewport)}}else G.length>0&&Wo(J,G,b,k),Ft&&V.render(b),Vo(d,b,k);I!==null&&R===0&&(It.updateMultisampleRenderTarget(I),It.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,k),Mt.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(u=M[M.length-1],Et===!0&&gt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function Ns(b,k,Z,J){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||xt.intersectsSprite(b)){J&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);const bt=H.update(b),Dt=b.material;Dt.visible&&d.push(b,bt,Dt,Z,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||xt.intersectsObject(b))){const bt=H.update(b),Dt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Lt.copy(bt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(nt)),Array.isArray(Dt)){const Rt=bt.groups;for(let Bt=0,kt=Rt.length;Bt<kt;Bt++){const Nt=Rt[Bt],$t=Dt[Nt.materialIndex];$t&&$t.visible&&d.push(b,bt,$t,Z,Lt.z,Nt)}}else Dt.visible&&d.push(b,bt,Dt,Z,Lt.z,null)}}const pt=b.children;for(let bt=0,Dt=pt.length;bt<Dt;bt++)Ns(pt[bt],k,Z,J)}function Vo(b,k,Z,J){const G=b.opaque,pt=b.transmissive,bt=b.transparent;u.setupLightsView(Z),Et===!0&&gt.setGlobalState(v.clippingPlanes,Z),J&&_t.viewport(L.copy(J)),G.length>0&&Ur(G,k,Z),pt.length>0&&Ur(pt,k,Z),bt.length>0&&Ur(bt,k,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Wo(b,k,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new vi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Dr:_n,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const pt=u.state.transmissionRenderTarget[J.id],bt=J.viewport||L;pt.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);const Dt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),Bt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(j),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Ft&&V.render(Z);const kt=v.toneMapping;v.toneMapping=$n;const Nt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),Et===!0&&gt.setGlobalState(v.clippingPlanes,J),Ur(b,Z,J),It.updateMultisampleRenderTarget(pt),It.updateRenderTargetMipmap(pt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ie=0,me=k.length;ie<me;ie++){const ue=k[ie],ce=ue.object,Ot=ue.geometry,he=ue.material,Zt=ue.group;if(he.side===rn&&ce.layers.test(J.layers)){const Ge=he.side;he.side=Fe,he.needsUpdate=!0,Xo(ce,Z,J,Ot,he,Zt),he.side=Ge,he.needsUpdate=!0,$t=!0}}$t===!0&&(It.updateMultisampleRenderTarget(pt),It.updateRenderTargetMipmap(pt))}v.setRenderTarget(Dt,Rt,Bt),v.setClearColor(j,Y),Nt!==void 0&&(J.viewport=Nt),v.toneMapping=kt}function Ur(b,k,Z){const J=k.isScene===!0?k.overrideMaterial:null;for(let G=0,pt=b.length;G<pt;G++){const bt=b[G],Dt=bt.object,Rt=bt.geometry,Bt=bt.group;let kt=bt.material;kt.allowOverride===!0&&J!==null&&(kt=J),Dt.layers.test(Z.layers)&&Xo(Dt,k,Z,Rt,kt,Bt)}}function Xo(b,k,Z,J,G,pt){b.onBeforeRender(v,k,Z,J,G,pt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(v,k,Z,J,b,pt),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,v.renderBufferDirect(Z,k,J,G,b,pt),G.side=jn,G.needsUpdate=!0,v.renderBufferDirect(Z,k,J,G,b,pt),G.side=rn):v.renderBufferDirect(Z,k,J,G,b,pt),b.onAfterRender(v,k,Z,J,G,pt)}function Ir(b,k,Z){k.isScene!==!0&&(k=At);const J=ot.get(b),G=u.state.lights,pt=u.state.shadowsArray,bt=G.state.version,Dt=Q.getParameters(b,G.state,pt,k,Z),Rt=Q.getProgramCacheKey(Dt);let Bt=J.programs;J.environment=b.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(b.isMeshStandardMaterial?Yt:Gt).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",rt),Bt=new Map,J.programs=Bt);let kt=Bt.get(Rt);if(kt!==void 0){if(J.currentProgram===kt&&J.lightsStateVersion===bt)return Yo(b,Dt),kt}else Dt.uniforms=Q.getUniforms(b),b.onBeforeCompile(Dt,v),kt=Q.acquireProgram(Dt,Rt),Bt.set(Rt,kt),J.uniforms=Dt.uniforms;const Nt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=gt.uniform),Yo(b,Dt),J.needsLights=lu(b),J.lightsStateVersion=bt,J.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.directionalShadowMap.value=G.state.directionalShadowMap,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotShadowMap.value=G.state.spotShadowMap,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMap.value=G.state.pointShadowMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=kt,J.uniformsList=null,kt}function qo(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Ms.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Yo(b,k){const Z=ot.get(b);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function au(b,k,Z,J,G){k.isScene!==!0&&(k=At),It.resetTextureUnits();const pt=k.fog,bt=J.isMeshStandardMaterial?k.environment:null,Dt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ji,Rt=(J.isMeshStandardMaterial?Yt:Gt).get(J.envMap||bt),Bt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,kt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Nt=!!Z.morphAttributes.position,$t=!!Z.morphAttributes.normal,ie=!!Z.morphAttributes.color;let me=$n;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=v.toneMapping);const ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ce=ue!==void 0?ue.length:0,Ot=ot.get(J),he=u.state.lights;if(Et===!0&&($===!0||b!==S)){const Ue=b===S&&J.id===E;gt.setState(J,b,Ue)}let Zt=!1;J.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==he.state.version||Ot.outputColorSpace!==Dt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==Rt||J.fog===!0&&Ot.fog!==pt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==gt.numPlanes||Ot.numIntersection!==gt.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==kt||Ot.morphTargets!==Nt||Ot.morphNormals!==$t||Ot.morphColors!==ie||Ot.toneMapping!==me||Ot.morphTargetsCount!==ce)&&(Zt=!0):(Zt=!0,Ot.__version=J.version);let Ge=Ot.currentProgram;Zt===!0&&(Ge=Ir(J,k,G));let Mi=!1,Ve=!1,ir=!1;const de=Ge.getUniforms(),$e=Ot.uniforms;if(_t.useProgram(Ge.program)&&(Mi=!0,Ve=!0,ir=!0),J.id!==E&&(E=J.id,Ve=!0),Mi||S!==b){_t.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),de.setValue(U,"projectionMatrix",b.projectionMatrix),de.setValue(U,"viewMatrix",b.matrixWorldInverse);const Oe=de.map.cameraPosition;Oe!==void 0&&Oe.setValue(U,vt.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&de.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&de.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Ve=!0,ir=!0)}if(G.isSkinnedMesh){de.setOptional(U,G,"bindMatrix"),de.setOptional(U,G,"bindMatrixInverse");const Ue=G.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),de.setValue(U,"boneTexture",Ue.boneTexture,It))}G.isBatchedMesh&&(de.setOptional(U,G,"batchingTexture"),de.setValue(U,"batchingTexture",G._matricesTexture,It),de.setOptional(U,G,"batchingIdTexture"),de.setValue(U,"batchingIdTexture",G._indirectTexture,It),de.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&de.setValue(U,"batchingColorTexture",G._colorsTexture,It));const Ke=Z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&K.update(G,Z,Ge),(Ve||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,de.setValue(U,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&($e.envMap.value=Rt,$e.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&k.environment!==null&&($e.envMapIntensity.value=k.environmentIntensity),Ve&&(de.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&ou($e,ir),pt&&J.fog===!0&&it.refreshFogUniforms($e,pt),it.refreshMaterialUniforms($e,J,D,F,u.state.transmissionRenderTarget[b.id]),Ms.upload(U,qo(Ot),$e,It)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ms.upload(U,qo(Ot),$e,It),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&de.setValue(U,"center",G.center),de.setValue(U,"modelViewMatrix",G.modelViewMatrix),de.setValue(U,"normalMatrix",G.normalMatrix),de.setValue(U,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ue=J.uniformsGroups;for(let Oe=0,Fs=Ue.length;Oe<Fs;Oe++){const ei=Ue[Oe];Ht.update(ei,Ge),Ht.bind(ei,Ge)}}return Ge}function ou(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function lu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,k,Z){const J=ot.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=k,ot.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const Z=ot.get(b);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};const cu=U.createFramebuffer();this.setRenderTarget=function(b,k=0,Z=0){I=b,A=k,R=Z;let J=!0,G=null,pt=!1,bt=!1;if(b){const Rt=ot.get(b);if(Rt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Rt.__webglFramebuffer===void 0)It.setupRenderTarget(b);else if(Rt.__hasExternalTextures)It.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Nt=b.depthTexture;if(Rt.__boundDepthTexture!==Nt){if(Nt!==null&&ot.has(Nt)&&(b.width!==Nt.image.width||b.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(b)}}const Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(bt=!0);const kt=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?G=kt[k][Z]:G=kt[k],pt=!0):b.samples>0&&It.useMultisampledRTT(b)===!1?G=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[Z]:G=kt,L.copy(b.viewport),O.copy(b.scissor),q=b.scissorTest}else L.copy(z).multiplyScalar(D).floor(),O.copy(et).multiplyScalar(D).floor(),q=mt;if(Z!==0&&(G=cu),_t.bindFramebuffer(U.FRAMEBUFFER,G)&&J&&_t.drawBuffers(b,G),_t.viewport(L),_t.scissor(O),_t.setScissorTest(q),pt){const Rt=ot.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,Z)}else if(bt){const Rt=k;for(let Bt=0;Bt<b.textures.length;Bt++){const kt=ot.get(b.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,kt.__webglTexture,Z,Rt)}}else if(b!==null&&Z!==0){const Rt=ot.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(b,k,Z,J,G,pt,bt,Dt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){_t.bindFramebuffer(U.FRAMEBUFFER,Rt);try{const Bt=b.textures[Dt],kt=Bt.format,Nt=Bt.type;if(!ct.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-J&&Z>=0&&Z<=b.height-G&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Dt),U.readPixels(k,Z,J,G,Tt.convert(kt),Tt.convert(Nt),pt))}finally{const Bt=I!==null?ot.get(I).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,k,Z,J,G,pt,bt,Dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt)if(k>=0&&k<=b.width-J&&Z>=0&&Z<=b.height-G){_t.bindFramebuffer(U.FRAMEBUFFER,Rt);const Bt=b.textures[Dt],kt=Bt.format,Nt=Bt.type;if(!ct.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Dt),U.readPixels(k,Z,J,G,Tt.convert(kt),Tt.convert(Nt),0);const ie=I!==null?ot.get(I).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,ie);const me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer($t),U.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Z=0){const J=Math.pow(2,-Z),G=Math.floor(b.image.width*J),pt=Math.floor(b.image.height*J),bt=k!==null?k.x:0,Dt=k!==null?k.y:0;It.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,bt,Dt,G,pt),_t.unbindTexture()};const uu=U.createFramebuffer(),fu=U.createFramebuffer();this.copyTextureToTexture=function(b,k,Z=null,J=null,G=0,pt=null){pt===null&&(G!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=G,G=0):pt=0);let bt,Dt,Rt,Bt,kt,Nt,$t,ie,me;const ue=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(Z!==null)bt=Z.max.x-Z.min.x,Dt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,kt=Z.min.y,Nt=Z.isBox3?Z.min.z:0;else{const Ke=Math.pow(2,-G);bt=Math.floor(ue.width*Ke),Dt=Math.floor(ue.height*Ke),b.isDataArrayTexture?Rt=ue.depth:b.isData3DTexture?Rt=Math.floor(ue.depth*Ke):Rt=1,Bt=0,kt=0,Nt=0}J!==null?($t=J.x,ie=J.y,me=J.z):($t=0,ie=0,me=0);const ce=Tt.convert(k.format),Ot=Tt.convert(k.type);let he;k.isData3DTexture?(It.setTexture3D(k,0),he=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(It.setTexture2DArray(k,0),he=U.TEXTURE_2D_ARRAY):(It.setTexture2D(k,0),he=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const Zt=U.getParameter(U.UNPACK_ROW_LENGTH),Ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mi=U.getParameter(U.UNPACK_SKIP_PIXELS),Ve=U.getParameter(U.UNPACK_SKIP_ROWS),ir=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt);const de=b.isDataArrayTexture||b.isData3DTexture,$e=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const Ke=ot.get(b),Ue=ot.get(k),Oe=ot.get(Ke.__renderTarget),Fs=ot.get(Ue.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Oe.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let ei=0;ei<Rt;ei++)de&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,G,Nt+ei),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(k).__webglTexture,pt,me+ei)),U.blitFramebuffer(Bt,kt,bt,Dt,$t,ie,bt,Dt,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||ot.has(b)){const Ke=ot.get(b),Ue=ot.get(k);_t.bindFramebuffer(U.READ_FRAMEBUFFER,uu),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,fu);for(let Oe=0;Oe<Rt;Oe++)de?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,G,Nt+Oe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,G),$e?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,pt,me+Oe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,pt),G!==0?U.blitFramebuffer(Bt,kt,bt,Dt,$t,ie,bt,Dt,U.COLOR_BUFFER_BIT,U.NEAREST):$e?U.copyTexSubImage3D(he,pt,$t,ie,me+Oe,Bt,kt,bt,Dt):U.copyTexSubImage2D(he,pt,$t,ie,Bt,kt,bt,Dt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $e?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(he,pt,$t,ie,me,bt,Dt,Rt,ce,Ot,ue.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(he,pt,$t,ie,me,bt,Dt,Rt,ce,ue.data):U.texSubImage3D(he,pt,$t,ie,me,bt,Dt,Rt,ce,Ot,ue):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,$t,ie,bt,Dt,ce,Ot,ue.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,$t,ie,ue.width,ue.height,ce,ue.data):U.texSubImage2D(U.TEXTURE_2D,pt,$t,ie,bt,Dt,ce,Ot,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,Zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ir),pt===0&&k.generateMipmaps&&U.generateMipmap(he),_t.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&It.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?It.setTextureCube(b,0):b.isData3DTexture?It.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?It.setTexture2DArray(b,0):It.setTexture2D(b,0),_t.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,_t.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}function nr(i=5){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const jt=(i,t,e)=>Math.max(t,Math.min(e,i)),we=(i,t,e)=>i+(t-i)*e,An=i=>i*i*(3-2*i),ae=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function mi(i,t){let e=Math.imul(i,123456789)^Math.imul(t,301117)^137297;return e=Math.imul(e^e>>>16,2146121005),((e^e>>>15)>>>0)/4294967296}function Vn(i,t,e){i/=e,t/=e;const n=Math.floor(i),r=Math.floor(t),s=An(i-n),a=An(t-r);return we(we(mi(n,r),mi(n+1,r),s),we(mi(n,r+1),mi(n+1,r+1),s),a)}const _e=80,yr=10,Sr=56,fn=_e*2,Te=_e,Cs=["air","grass","dirt","stone","wood","leaves","sand","snow","ice","plank","brick","glass","crystal","coal","iron","gold","torch","obsidian","marble","water","moss","roof","cactus","bedrock"],at=Object.fromEntries(Cs.map((i,t)=>[i,t])),Zc=["Güneş Ovası","Kırağı Dağları","Yağmur Ormanı","Kızıl Kumlar"],zg=[{id:"lina",name:"Lina",x:-1.5,z:.5,skin:0},{id:"boran",name:"Boran",x:-8.5,z:3.5,skin:1},{id:"arven",name:"Arven",x:.5,z:-18.5,skin:2}],Cr=[[12,5],[-33,-30],[39,-22],[26,34],[-28,37]].map(([i,t],e)=>({x:i,z:t,id:"c"+e,name:"Mağara",kind:"cave"}));function Pn(i,t){const e=Math.floor(i)+Te+(Math.floor(t)+Te)*fn;return kg[e]??Jc(i,t)}function Jc(i,t){const e=i-16+Vn(i,t,15)*10,n=t+12+Vn(i,t,17)*12,r=e>0?n>0?3:2:n>0?0:1,s=Vn(i,t,29)*15+Vn(i,t,11)*6+Vn(i,t,4)*2,a=An(jt((-t-10)/26,0,1));let o=Math.min(33,4+s+a*(9+Math.sin(i*.23)*3));const c=Math.abs(t+11+Math.sin(i*.17)*2+Math.sin(i*.04)*6);c<8&&(o=we(7+c*.6,o,An(c/8)));const l=Math.max(Math.abs(i)-12,Math.abs(t-3)-8);o=we(14,o,An(jt(l/8,0,1)));const m=Math.max(Math.abs(i+12)-12,Math.abs(t+23)-7);o=we(15,o,An(jt(m/6,0,1)));const p=Math.max(Math.abs(i-4)-12,Math.abs(t+33)-12);o=we(15+Vn(i,t,14)*2,o,An(jt(p/12,0,1)));for(const f of Cr){const _=Math.abs(i-f.x),h=t-f.z;if(_<5&&Math.abs(h)<15){const d=h>0?14:Math.max(9,14-h*.6);o=we(d,o,An(jt(Math.max((_-2)/3,(-h-9)/6,(h-1)/6),0,1)))}}o=Math.round(o);const g=o<yr;return{height:o,water:g,biome:Zc[r],zone:r,color:g?r===1?"#9ddfed":"#2196b8":["#84b955","#cbe2ee","#289271","#e1b569"][r]}}const kg=Array.from({length:fn*fn},(i,t)=>Jc(t%fn-Te,Math.floor(t/fn)-Te));function Hg(i){const t=new Uint8Array(fn*fn*Sr),e=(f,_,h)=>f+Te+(h+Te)*fn+_*fn*fn,n=(f,_,h)=>f>=-Te&&f<Te&&h>=-Te&&h<Te&&_>=0&&_<Sr;function r(f,_,h){return n(f,_,h)?t[e(f,_,h)]:0}function s(f,_,h,d){n(f,_,h)&&(t[e(f,_,h)]=d)}function a(f,_,h){const d=r(f,_,h);return d!==0&&d!==at.water&&d!==at.torch}function o(f,_){f=Math.floor(f),_=Math.floor(_);for(let h=Sr-1;h>=0;h--)if(a(f,h,_)||r(f,h,_)===at.water)return h+1;return 1}function c(f,_,h,d,u,x,M){for(let v=f;v<f+d;v++)for(let w=_;w<_+u;w++)for(let A=h;A<h+x;A++)s(v,w,A,M)}const l=nr();for(let f=-Te;f<Te;f++)for(let _=-Te;_<Te;_++){const{height:h,zone:d}=Pn(_,f),u=h<=yr&&d!==1,x=Math.abs(Vn(_,f,18)-.5)<.12,M=3+Math.round(3*Vn(_,f,13));for(let v=0;v<=h;v++){let w;if(v===0)w=at.bedrock;else if(v===h)w=u?at.sand:[at.grass,at.snow,at.moss,at.sand][d];else if(x&&v+2<h&&v<=M&&v>=M-2)w=at.air;else if(v>=h-2)w=u||d===3?at.sand:at.dirt;else{const A=l();w=A<.011?at.crystal:A<.023?at.gold:A<.061?at.iron:A<.122?at.coal:at.stone}s(_,v,f,w)}for(let v=h+1;v<=yr;v++)s(_,v,f,d===1&&v===yr?at.ice:at.water)}for(const{x:f,z:_}of Cr){for(let h=0;h<=14;h++){const d=Math.max(3,14-h),u=h<8?1:2;c(f-u,d+1,_-h,u*2+1,h>9?5:4,1,at.air),c(f-u,d,_-h,u*2+1,1,1,at.stone),h%4===0&&s(f-u-1,d+2,_-h,at.crystal),h%4===2&&s(f+u+1,d+1,_-h,at.iron),h===11&&s(f-1,d+1,_-h,at.gold)}c(f-2,14,_,1,4,1,at.wood),c(f+2,14,_,1,4,1,at.wood),c(f-2,18,_,5,1,1,at.plank),s(f,18,_,at.crystal)}for(let f=-Te+2;f<Te-2;f++)for(let _=-Te+2;_<Te-2;_++){const{zone:h,height:d}=Pn(_,f);if(d<=yr||l()>[.022,.032,.069,.011][h]||_>=-26&&_<6&&f>=-32&&f<-12||Math.abs(_)<15&&f>-16&&f<12||Cr.some(x=>Math.abs(_-x.x)<5&&Math.abs(f-x.z+6)<10))continue;if(h===3){c(_,d+1,f,1,3,1,at.cactus),c(_+1,d+2,f,1,2,1,at.cactus);continue}const u=4+Math.floor(l()*3)+(h===2?3:0);for(let x=-3;x<=(h===1?3:1);x++){const M=h===1?Math.max(0,Math.floor((3-x)*.4)):x===1||x===-3?1:2;for(let v=-M;v<=M;v++)for(let w=-M;w<=M;w++)Math.abs(v)+Math.abs(w)===M*2&&M>0&&l()<.75||s(_+v,d+u+x,f+w,h===1&&(x>=2||Math.abs(v)===M||Math.abs(w)===M)?at.snow:at.leaves)}c(_,d+1,f,1,u,1,at.wood)}for(let f=-8;f<=8;f++)for(let _=-8;_<=8;_++){const h=Math.hypot(f,_),d=Math.atan2(f,_);h>6&&h<8.2&&Math.cos(d*7)>-.86&&(c(f+5,_+28,-32,1,1,2,at.marble),s(f+5,_+28,-30,h<7&&Math.sin(d*7)>-.05?at.crystal:h>7.9?at.gold:at.brick))}for(let f=0;f<27;f++){const _=Math.round(l()*24-7),h=Math.round(20+l()*16);Math.hypot(_-5,h-28)>9&&s(_,h,-32,l()>.8?at.gold:at.brick)}for(let f=-19;f<=11;f++){const _=f<-13?15:14;c(-1,_+1,f,3,4,1,at.air);for(let h=-1;h<=1;h++)s(h,_,f,f<-4&&f>-16?at.plank:l()>.4?at.brick:at.marble);if(f<-4&&f>-16)for(const h of[-2,2])c(h,14,f,1,f%2===0?2:1,1,at.wood),f%4===0&&(c(h,8,f,1,9,1,at.brick),s(h,17,f,at.torch))}function m(f,_,h){c(f,_,h,1,5,1,at.wood),c(f+1,_+3,h,3,2,1,at.roof),s(f+2,_+4,h,at.gold)}function p(f,_,h,d=2){for(let u=-d;u<=d;u++)for(let x=-d;x<=d;x++)if(!(Math.abs(u)===d&&Math.abs(x)===d))for(let M=16;M<16+h;M++){const v=(M-17)%4<2&&(u===0||x===0);s(f+u,M,_+x,v?at.crystal:M%4===0?at.brick:at.marble)}c(f-d-1,h+16,_-d-1,d*2+3,1,d*2+3,at.brick);for(let u=d+1;u>=0;u--)c(f-u,17+h+(d+1-u)*2,_-u,2*u+1,2,2*u+1,at.roof);m(f,17+h+(d+2)*2,_)}c(-21,16,-26,12,9,6,at.brick),c(-19,25,-25,10,2,5,at.marble),p(-20,-20,10),p(-13,-26,14),p(-9,-20,7,1);for(let f=-21;f<=-4;f++)c(f,15,-17,1,4,1,at.brick),f%2===0&&s(f,19,-17,at.marble);function g(f,_){c(f-3,14,_-2,7,1,5,at.brick);for(let d of[-3,3])for(let u of[-2,2])c(f+d,15,_+u,1,4,1,at.wood);for(let d=-2;d<=2;d++)c(f+d,15,_-2,1,4,1,at.plank),d!==0&&c(f+d,15,_+2,1,4,1,at.plank),Math.abs(d)===2&&s(f+d,16,_+2,at.glass);for(let d of[-3,3])c(f+d,15,_-1,1,4,3,at.plank);for(let d=-4;d<=4;d++){const u=4-Math.abs(d);u>0&&c(f+d,19,_-2,1,u,5,at.wood),c(f+d,19+u,_-3,1,1,7,at.roof)}s(f,18,_+2,at.torch);const h=f+Math.sign(-f)*3;for(let d of[-1,1])c(h,16,_+d,1,2,1,at.glass);c(h,16,_,1,2,1,at.brick),s(h,18,_,at.crystal),c(f+2,20,_,1,4,1,at.brick)}g(-10,-1),g(10,-3);for(let f of[-5,5])for(let _ of[6,-2])c(f,15,_,1,2,1,at.wood),s(f,17,_,at.torch);for(let f of[-6,6]){for(let _=0;_<=4;_++)s(f,15,_,at.leaves),_%2===0&&s(f,16,_,at.leaves);if(f>0)for(let _ of[-6,-8])c(f,10,_,1,9,1,at.wood),c(f-2,19,_-2,5,2,5,at.leaves),c(f-1,21,_-1,3,2,3,at.leaves)}for(let f=0;f<6;f++){const _=1+Math.floor(l()*5);s(8,15,_,at.crystal)}if(Array.isArray(i))for(const[f,_,h,d]of i)Object.hasOwn(at,d)&&_>0&&s(f,_,h,at[d]);return{get:r,set:s,inside:n,surface:o,solid:a}}const Ps=[...Cs,"grassWall","snowWall","logTop","mossWall","fern","poppy","aster","grassTuft"],Xn=i=>Ps.indexOf(i),oc=new Set([at.water,at.glass,at.torch]),lc=["#dc514a","#4f1948","#f9b143","#ffe293"],gn={air:"#080d18",grass:"#84bf4c",dirt:"#95664b",stone:"#838699",wood:"#755036",leaves:"#478842",sand:"#efbb6b",snow:"#e0f5ff",ice:"#73c8ee",plank:"#ce8d4e",brick:"#7d8293",glass:"#97e8ff",crystal:"#27e2d5",coal:"#383545",iron:"#c8bfb8",gold:"#ffc036",torch:"#ffe68b",obsidian:"#41375a",marble:"#d9d1b9",water:"#2098bd",moss:"#58bb65",roof:"#bc4b38",cactus:"#38884c",bedrock:"#353144",grassWall:"#87604c",mossWall:"#89624d",snowWall:"#8f847f",logTop:"#b08151"},qi=8,Qc=4,fe=16;function Gg(){const i=document.createElement("canvas");i.width=qi*fe,i.height=Qc*fe;const t=i.getContext("2d"),e=nr(542);function n(a,o,c,l,m){t.fillStyle=m,t.fillRect(a,o,c,l)}const r=(a,o,c)=>n(a,o,1,1,c);for(let a=1;a<Ps.length;a++){t.save(),t.translate(a%qi*fe,Math.floor(a/qi)*fe);const o=Ps[a],c=gn[o];switch(c&&n(0,0,fe,fe,c),t.beginPath(),t.rect(0,0,fe,fe),t.clip(),o){case"brick":case"marble":case"roof":case"plank":case"obsidian":{const l=o==="plank",m=l||o==="roof"?4:8;for(let p=0;p<fe;p+=m){n(0,p,fe,1,"#160c224d"),n(0,p+1,fe,1,"#fff7db40");for(let g=p*2%16;g<fe;g+=16){l||(n(g,p,1,m,"#120c224d"),n(g+1,p+1,1,m-2,"#fff7d922"));for(let f=0;f<7;f++)n(Math.floor(e()*16),p+Math.floor(e()*m),Math.floor(e()*5),1,e()>.6?"#fff8a723":"#2508251a")}l&&e()>.5&&n(Math.floor(e()*16),p+2,1,1,"#4a2c33")}if(o==="obsidian")for(let p=0;p<6;p++)r(Math.floor(e()*16),Math.floor(e()*16),"#ab60d7");break}case"logTop":for(let l=0;l<8;l++)n(l,l,fe-l*2,fe-l*2,l===0?gn.wood:l%3===0?"#90653d":"#c38d5c");break;case"wood":case"cactus":for(let l=0;l<fe;l++)n(l,0,1,fe,e()>.4?"#28132233":"#ffe5a535");for(let l=0;l<30;l++)n(Math.floor(e()*16),Math.floor(e()*16),1,Math.floor(e()*9),e()>.4?"#1c122a33":"#ffd89533");break;case"iron":case"gold":case"coal":case"crystal":{n(0,0,fe,fe,o==="crystal"?"#0e8daa":gn.stone);for(let m=0;m<35;m++)n(Math.floor(e()*16),Math.floor(e()*16),3,2,"#211c3820");const l={iron:"#f0dbcc",gold:"#fff9a4",coal:"#545266",crystal:"#abfffd"}[o];for(let m=0;m<6;m++){const p=1+m%2*8+Math.floor(e()*4),g=2+Math.floor(m/2)*5;n(p-1,g,5,4,"#24143766"),n(p,g-1,3,4,c),n(p+2,g,2,2,c),n(p,g-1,2,1,l)}break}case"torch":n(0,0,16,5,"#fffbb9"),n(0,5,16,3,"#ffbb40"),n(0,8,16,2,"#932d14"),n(0,10,16,6,"#74402c");break;case"water":case"glass":case"ice":o==="glass"&&(t.clearRect(0,0,fe,fe),n(0,0,fe,1,"#cfffff"),n(0,0,1,fe,"#cfffff"),n(0,1,fe,fe,"#cfffff30"));for(let l=0;l<8;l++){const m=Math.floor(e()*16),p=Math.floor(e()*16);if(o==="water")n(m,p,3,1,"#99f0ff48");else for(let g=0;g<4;g++)r(m+g,p-g,"#cfffff70")}break;case"fern":case"grassTuft":case"poppy":case"aster":for(let l=0;l<6;l++){let m=3+Math.floor(e()*10);const p=2+Math.floor(e()*9);for(let g=0;g<p;g++)r(m,15-g,g<4?"#578a34":"#b3cb4b"),g%3===1&&(m+=m>8?1:-1)}(o==="poppy"||o==="aster")&&(n(8,6,1,10,"#4d9a37"),n(6,3,5,4,o==="poppy"?lc[0]:"#edeaff"),n(7,2,3,6,o==="poppy"?"#ff565f":"#fff3f3"),n(7,4,3,2,lc[2]));break;default:for(let l=0;l<100;l++){const m=Math.floor(e()*16),p=Math.floor(e()*16),g=["grass","leaves","moss"].includes(o),f=e()>.52?g?"#f3f76242":"#fff5c832":g?"#022a331f":"#190b2b1d";n(m,p,e()>.4?2:1,e()>.6?2:1,f)}if(o.endsWith("Wall"))for(let l=0;l<16;l++){const m=4+Math.floor(e()*4);n(l,0,1,m,gn[o.replace("Wall","")]),n(l,0,1,2,"#ffefac22"),r(l,m,"#33222c55")}}t.restore()}const s=new Uo(i);return s.colorSpace=ze,s.magFilter=ke,s.minFilter=xr,s.anisotropy=2,s}const Vg=[[[1,0,0],[0,0,-1],[0,1,0],.86],[[-1,0,0],[0,0,1],[0,1,0],.72],[[0,1,0],[1,0,0],[0,0,-1],1],[[0,-1,0],[1,0,0],[0,0,1],.6],[[0,0,1],[1,0,0],[0,1,0],.92],[[0,0,-1],[-1,0,0],[0,1,0],.81]],ko=[[-1,-1],[1,-1],[1,1],[-1,1]],va={[at.wood]:Xn("logTop"),[at.grass]:Xn("grassWall"),[at.snow]:Xn("snowWall"),[at.moss]:Xn("mossWall")};function Wg(i,t){return i===at.wood?t===2||t===3?va[i]:i:!va[i]||t===2?i:t===3?at.dirt:va[i]}const tu=Ps.map((i,t)=>ko.map(([e,n])=>[(t%qi+.5+e*.467)/qi,1-(Math.floor(t/qi)+.5-n*.467)/Qc]));function xa(){return{p:[],n:[],c:[],uv:[],indices:[]}}function Xg(i,t){const e=new Ae;for(const[n,r,s]of[["p","position",3],["c","color",3],["n","normal",3],["uv","uv",2]])e.setAttribute(r,new pe(i[n],s));return e.setIndex(i.indices),e.computeBoundingSphere(),new De(e,t)}function eu(i){const t=i.p.length/3;i.indices.push(t,t+1,t+2,t+2,t+3,t)}function qg(i,t,e,n,r){const s=mi(t,n);if(s>.21)return;const a=s<.018?Xn("poppy"):s<.035?Xn("aster"):s<.13?Xn("fern"):Xn("grassTuft"),o=r===at.moss?.95:.72;for(const c of[-1,1]){eu(i);for(let l=0;l<4;l++){const[m,p]=ko[l];i.p.push(t+.5+m*.36,e+1+o*(p+1)/2,n+.5+c*m*.36),i.n.push(0,1,0),i.c.push(1,1,1),i.uv.push(...tu[a][l])}}}const Be=16;function Yg(i,t){const e=Gg(),n=[new Rs({map:e,vertexColors:!0}),new Rs({map:e,vertexColors:!0,transparent:!0,opacity:.75,side:rn,depthWrite:!1,forceSinglePass:!0}),new Zn({map:e,vertexColors:!0,alphaTest:.45,side:rn})],r=new Map,{get:s,solid:a}=t;function o(d,u){if(d<-_e||d>=_e||u<-_e||u>=_e)return;const x=d+","+u;if(r.has(x))for(const A of r.get(x))i.remove(A),A.geometry.dispose();const M=[xa(),xa(),xa()],v=[];for(let A=u;A<u+Be;A++)for(let R=d;R<d+Be;R++){const I=mi(A,R)*.18+.88,E=Pn(R,A).zone===2;for(let S=0;S<Sr;S++){const L=s(R,S,A);if(!L)continue;const O=L===at.crystal||L===at.torch,q=M[O?2:oc.has(L)?1:0],j=L===at.torch;j&&v.push(new B(R+.5,S+.81,A+.5)),(L===at.grass||L===at.moss)&&!s(R,S+1,A)&&qg(M[2],R,S,A,L);for(let Y=0;Y<6;Y++){const[T,F,D,W]=Vg[Y],P=R+T[0],z=S+T[1],et=A+T[2],mt=s(P,z,et);if(!j&&(mt===L||mt&&!oc.has(mt)||z<0))continue;const xt=tu[Wg(L,Y)];eu(q);for(let Et=0;Et<4;Et++){const[$,nt]=ko[Et],vt=F[0]*$,Lt=F[1]*$,At=F[2]*$,Ft=D[0]*nt,te=D[1]*nt,U=D[2]*nt,dt=T[0]+vt+Ft,ft=T[1]+Lt+te,ct=T[2]+At+U,_t=j?.115:.5;q.p.push(R+.5+_t*dt,S+(ft+1)*(j?.37:L===at.water&&!s(R,S+1,A)?.44:.5),A+.5+_t*ct),q.n.push(...T);const Ut=a(P+vt,z+Lt,et+At),ot=a(P+Ft,z+te,et+U),It=Ut&&ot||a(P+vt+Ft,z+Lt+te,et+At+U),Gt=1-(+Ut+ +ot+ +It)*.16,Yt=O?W*1.45:I*W*Gt;E&&L===at.leaves?q.c.push(Yt*.65,Yt*1.02,Yt*1.5):q.c.push(Yt,Yt,Yt),q.uv.push(...xt[Et])}}}}const w=[];w.cx=d+Be/2,w.cz=u+Be/2,w.torches=v,M.forEach((A,R)=>{if(!A.indices.length)return;const I=Xg(A,n[R]);i.add(I),w.push(I)}),r.set(x,w)}const c=new Jf(16750897,0,6,1.57);i.add(c);const l=document.createElement("canvas");l.width=64,l.height=64;const m=l.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"#ffdd84"),p.addColorStop(.2,"#ffb645bb"),p.addColorStop(.53,"#ff902d55"),p.addColorStop(1,"#ff842000"),m.fillStyle=p,m.fillRect(0,0,64,64);const g=new Ae,f=new He(new Float32Array(480),3);g.setAttribute("position",f);const _=new Hc(g,new Lo({map:new Uo(l),size:2.8,transparent:!0,blending:Aa,opacity:.74,depthWrite:!1}));_.frustumCulled=!1,_.renderOrder=4,i.add(_);const h=[];for(let d=-_e;d<_e;d+=Be)for(let u=-_e;u<_e;u+=Be)Math.abs(u+8)<=24&&Math.abs(d+8)<=24?o(u,d):h.push([u,d]);return h.sort(([d,u],[x,M])=>Math.hypot(x+8,M+8)-Math.hypot(d+8,u+8)),{tick(d,u){const x=performance.now();for(h.length&&!r.has(Math.floor(d.x/Be)*Be+","+Math.floor(d.z/Be)*Be)&&h.sort(([A,R],[I,E])=>Math.hypot(I+8-d.x,E+8-d.z)-Math.hypot(A+8-d.x,R+8-d.z));h.length&&performance.now()-x<7;){const[A,R]=h.pop();r.has(A+","+R)||o(A,R)}const M=u?66:98;let v=0,w=11;c.intensity=0;for(const A of r.values()){const R=A.cx-d.x,I=A.cz-d.z,E=R*R+I*I<M*M;for(const S of A)S.visible=E;if(E)for(const S of A.torches){v<160&&f.setXYZ(v++,S.x,S.y,S.z);const L=Math.hypot(d.x-S.x,d.y+1-S.y,d.z-S.z);L<w&&(w=L,c.position.copy(S),c.intensity=7.2+Math.sin(performance.now()*.013)*.6)}}f.needsUpdate=!0,g.setDrawRange(0,v)},refresh(d,u){const x=new Set;for(let M=d-1;M<=d+1;M++)for(let v=u-1;v<=u+1;v++){const w=Math.floor(M/Be)*Be,A=Math.floor(v/Be)*Be;x.has(w+","+A)||o(w,A),x.add(w+","+A)}},dispose(){for(const d of n)d.dispose();e.dispose()}}}const cc=new Dn,Er=new Map;function nu(i,t,e){if(!Er.has(i)){const n=[],r=[],s=[],a=[],{position:o,normal:c}=cc.attributes;for(const[m,p,g,f,_,h,d,u=0,x=0,M=0]of t){const v=n.length/3,w=new Xt(m),A=new on(x,M,u),R=new B;for(let I=0;I<o.count;I++){R.fromBufferAttribute(o,I).multiply(new B(_,h,d)).applyEuler(A),n.push(R.x+p,R.y+g,R.z+f),R.fromBufferAttribute(c,I).applyEuler(A),r.push(R.x,R.y,R.z);const E=i.startsWith("hand-")?.82+.15*R.y+.16*R.z-.09*R.x:1;s.push(w.r*E,w.g*E,w.b*E)}for(const I of cc.index.array)a.push(I+v)}const l=new Ae;l.setAttribute("position",new pe(n,3)),l.setAttribute("normal",new pe(r,3)),l.setAttribute("color",new pe(s,3)),l.setIndex(a),Er.set(i,l)}return new De(Er.get(i),e)}const Me=16760138,Ho=16772248,wn=1646907,hn=5714987,$g=15815977,Kg=12856616,an=14151162,gi=6321809,Ji=6946808,ys=11562237,Qi=16773061,uc=[[3166583,1713997,$g,4336427,16167289],[9523506,4730164,Me,4729121,12419674],[6769320,3025241,Ji,12704767,15445901],[2524277,1389903,10875796,3221828,9985095],[7759961,3222607,11874905,3691354,8888955]],Pr={zombie:{name:"Kül Gezeni",hp:36,h:1.91,r:.44,speed:1.52,attack:6},spider:{name:"Kızıl Örümcek",hp:25,h:.84,r:.8,speed:2.25,attack:4},rift:{name:"Yarık Devi",hp:430,h:9,r:3.5,speed:1.1,attack:17,boss:!0},frost:{name:"Buz Ejderi",hp:330,h:5.5,r:3.6,speed:1.7,attack:12,boss:!0},dune:{name:"Kum Hükümdarı",hp:360,h:4,r:3.1,speed:1.35,attack:14,boss:!0},moon:{name:"Ay Canavarı",hp:540,h:12,r:6,speed:.9,attack:18,boss:!0}};function jg(i,t,e){const[n,r,s,a,o]=uc[t]||uc[0],c=t===4,l=[[o,0,1.605,0,.53,.49,.48],[a,0,1.85,-.01,.58,.14,.55],[a,-.238,1.73,-.04,.11,.25,.48],[a,.222,1.704,-.027,.12,.28,.45],[a,0,1.68,-.22,.53,.31,.14],[a,-.115,1.806,.224,.19,.145,.12,-.21],[a,.095,1.853,.204,.25,.15,.12,.16],[a,-.048,1.93,-.03,.28,.09,.33,-.21],[a,.172,1.948,-.056,.126,.112,.28,.25],[o,.266,1.585,.009,.067,.126,.126],[o,-.266,1.585,.009,.067,.126,.126],[n,0,1.04,0,.55,.69,.34],[r,0,.77,0,.59,.27,.39],[hn,0,.858,0,.6,.105,.4],[Me,0,.86,.204,.139,.105,.037],[wn,0,.86,.23,.075,.061,.026],[hn,.24,.915,.196,.12,.164,.053],[Ho,0,1.22,.197,.111,.11,.04,.785],[s,0,1.385,.01,.592,.139,.49],[s,.187,1.147,-.226,.207,.461,.078,-.17,.211],[s,-.197,1.298,.2,.132,.203,.065,-.5],[r,0,1.144,-.268,.493,.514,.059,0,.168]];for(const p of[-1,1])l.push([16773082,.116*p,1.603,.249,.1,.083,.025],[c?15088953:wn,.106*p,1.606,.264,.059,.094,.019],[a,.129*p,1.679,.252,.111,.02,.02,.112*p],[Me,.247*p,1.17,.194,.026,.229,.031],[hn,.226*p,.75,.03,.18,.155,.38]);t===1&&l.push([a,0,1.414,.184,.411,.143,.166],[gi,0,1.848,.022,.627,.123,.574],[Me,0,1.836,.296,.126,.117,.041]),t===2&&l.push([r,0,1.839,.015,.83,.075,.793],[n,0,1.97,0,.568,.223,.553],[n,-.05,2.145,0,.36,.122,.349],[Me,-.16,2.246,0,.162,.139,.183],[Me,0,1.896,0,.604,.058,.572]),t===3&&l.push([r,0,1.49,.199,.532,.191,.115],[n,0,1.837,.045,.659,.218,.621]),c&&l.push([wn,0,1.465,.25,.191,.077,.033],[Qi,.05,1.468,.269,.044,.07,.015]),i("human"+t,l);const m=[];for(const p of[-1,1]){const g=i("leg"+t,[[r,0,-.29,0,.22,.555,.29],[hn,0,-.519,.04,.239,.277,.329],[wn,0,-.626,.039,.246,.088,.349],[Me,0,-.401,.039,.249,.038,.337]],p*.144,.669,0),f=i("arm"+t,[[n,0,-.231,0,.203,.441,.281],[c?r:gi,0,-.079,0,.272,.22,.321],[s,0,-.139,0,.279,.041,.326],[o,0,-.538,0,.181,.221,.216],[hn,0,-.462,0,.206,.167,.265],[Me,0,-.393,0,.213,.043,.271]],p*.391,1.333,0);m.push({leg:g,arm:f,s:p})}return(p,g)=>{for(const{leg:f,arm:_,s:h}of m)f.rotation.x=h*Math.sin(p*10)*g*.56,_.rotation.x=c?-1.34+Math.sin(p*5+h)*.18:-f.rotation.x+.04*Math.sin(p*2+h*2),_.rotation.z=h*.12}}function Zg(i,t){const e=t?12411433:3287104,n=t?Me:2432309,r=t?Ji:16397113,s=[[e,0,.51,-.29,.84,.56,.82],[n,0,.47,.226,.774,.44,.471],[r,0,.79,-.36,.318,.034,.302,0,0,.77],[r,0,.808,-.13,.117,.04,.282],[e,0,.59,-.728,.573,.311,.212]];for(const o of[-1,1])s.push([r,.108*o,.501,.476,.121,.12,.073],[r,.266*o,.526,.47,.08,.078,.05],[Qi,.192*o,.289,.434,.082,.214,.115,-o*.21]),t&&s.push([Me,.683*o,.334,.593,.349,.259,.704,.1,0,-o*.322],[e,.849*o,.318,.937,.162,.247,.41,.2,0,-o*.38],[Me,.507*o,.328,.994,.176,.261,.401,-.1,0,o*.23],[r,.171*o,.63,.397,.176,.258,.163]);i("spider"+t,s);const a=[];for(const o of[-1,1])for(let c=0;c<4;c++){const l=i("spiderleg"+t+o,[[e,.21*o,.083,0,.498,.101,.139,o*.33],[n,.556*o,-.16,0,.16,.735,.16,o*.398]],o*.321,.404,.318-c*.195);a.push({leg:l,s:o,j:c})}if(t)for(let o=0;o<7;o++){const c=o*.52;i("scorpion"+o,[[o===6?r:o%2?Me:e,0,0,0,.22,.253,.29,0,c]],0,.918-.551*Math.cos(c),-.55-.574*Math.sin(c))}return(o,c)=>{for(const{leg:l,s:m,j:p}of a){const g=o*12+m*Math.PI*.5+p*Math.PI;l.rotation.y=(p-1.5)*m*.39+Math.cos(g)*c*.18,l.rotation.z=Math.max(0,Math.sin(g))*c*m*.21}}}function Jg(i){const r=[[4271462,0,5.8,0,3.65,3.91,3.32,.785],[1644087,0,6,.481,4.16,2.912,3.18],[ys,0,5.757,2.134,3.284,1.478,.334],[14646015,0,5.757,2.282,1.947,2.01,.334],[1644087,0,5.757,2.49,.494,1.994,.224],[an,.262,6.208,2.675,.38,.39,.19],[1644087,0,3.912,1.617,2.873,.76,.84],[4271462,0,7.551,1.591,.749,1.413,.978]];for(let a of[-1,1])r.push([1644087,a*2.121,7.519,0,1.164,3.831,2.038,-.62*a],[4271462,a*3.123,9.444,0,.876,2.348,1.4,-.154*a],[ys,a*3.331,10.593,0,.626,.912,.963,-.181*a],[4271462,a*1.509,6.875,2.345,3.101,.637,.753,.31*a]);i("rift-body",r);const s=[];for(let a=0;a<8;a++){const o=i("rift-limb",[[1644087,0,0,1.648,.898,1.01,3.823,0,.352],[4271462,0,-.85,3.068,.971,.898,.75],[ys,0,-1.228,3.533,.879,.858,.411],[1644087,0,-1.846,4,.761,2.24,.926,0,-.584],[14646015,0,-2.611,4.659,.553,.89,.604,0,-.281]],0,4.46,0);o.rotation.order="YXZ",o.rotation.y=a*Math.PI*.25,s.push(o)}return a=>s.forEach((o,c)=>o.rotation.x=.16+Math.sin(a*1.76+c)*.302)}function Qg(i){i("frost-body",[[gi,0,2.716,-.18,1.938,1.58,4.51],[6735607,0,3.388,1.719,1.299,1.513,2.389,0,-.526],[an,0,4.2,2.871,1.849,1.346,1.813],[gi,0,3.936,3.782,1.531,.744,1.066],[Ji,0,3.55,3.595,1.363,.251,1.312],[6735607,0,2.299,-2.076,1.467,1.223,2.754,0,-.288],[an,0,1.738,-3.944,.81,.665,2.181,0,-.195]]);const t=[];for(const e of[-1,1]){i("frost-face"+e,[[Ji,e*.524,4.423,3.868,.339,.299,.18,e*.327],[Qi,e*.772,5.17,2.488,.465,1.47,.538,-.233*e,-.377],[Qi,e*.529,3.571,4.212,.279,.473,.196],[gi,e*.726,1.621,-.53,.527,1.261,.588],[an,e*.78,1.112,-.136,.658,.448,1.184]]);const n=[[an,2.335*e,.628,0,5.325,.421,.566,e*.234]];for(let r=1;r<=6;r++)n.push([r%2?7523318:5418201,e*(.193+r*.774),.196*r,-.22-.246*r,.87,.281,.59+r*.499,e*.233]);t.push([i("frost-wing"+e,n,e*.68,3.288,.961),e])}return e=>t.forEach(([n,r])=>n.rotation.z=r*Math.sin(e*4)*.535)}function t0(i){const t=nr(247),e=7962004,n=12567768,r=[];for(let o=-6;o<=6;o++)for(let c=-6;c<=6;c++){const l=37-c*c-o*o;if(l<=0)continue;const m=2*Math.round(Math.sqrt(l));r.push([t()<.135?e:t()<.4?n:an,c,o+6,0,1,1,Math.max(1,m)])}for(const o of[-1,1])r.push([wn,o*2.282,7.862,5.366,3.007,1.608,.985,o*.452]),r.push([16729647,o*2.254,7.704,5.859,2.029,.711,.557,o*.462]),r.push([Ho,o*2.119,7.692,6.171,.37,.549,.233]);r.push([wn,0,4.411,5.635,6.227,2.53,1.342],[Kg,0,3.632,6.319,4.892,.75,.319]);for(const o of[-1,1])r.push([wn,o*3.264,5.254,5.039,2.186,1.29,1.648,o*.669]);i("moon",r);const s=[];for(let o=-3;o<=3;o++){const c=5.411+Math.abs(o)*.128;i("fang"+o,[[Qi,o*.889,c,6.211,.491,o%2?.973:1.414,.586,-.04*o],[an,o*.889,c-.472,6.222,.232,.652,.47]]),s.push([an,o*.798,3.223,6.418,.418,o%2?.757:.94,.46])}const a=i("lower",s);return o=>a.position.y=.23*Math.sin(o*2)}function iu(i,t=!1){const e=document.createElement("canvas");e.width=448,e.height=112;const n=e.getContext("2d");n.font="800 34px system-ui";const r=Math.min(e.width-12,n.measureText(i).width+58);n.beginPath(),n.roundRect(224-r/2,36,r,59,18),n.fillStyle="rgba(9,23,42,.89)",n.fill(),n.lineWidth=3,n.strokeStyle=t?"#fcd875":"#69e6d7",n.stroke(),n.textAlign="center",n.fillStyle=t?"#ffdd93":"white",n.fillText(i,224,77,r-18),t&&(n.beginPath(),n.moveTo(224,9),n.lineTo(241,26),n.lineTo(224,43),n.lineTo(207,26),n.closePath(),n.fillStyle="#ffc34b",n.fill(),n.fillStyle="#312143",n.font="bold 26px system-ui",n.fillText("!",224,35));const s=new Uo(e);s.colorSpace=ze;const a=new zf(new Oc({map:s,transparent:!0,depthWrite:!1}));return a.scale.set(3.62,.905,1),a}function Ma(i,t,e=0,n=""){const r=new Hi,s=new Hi;r.add(s),i.add(r);const a=t==="moon"?new Zn({vertexColors:!0}):new Rs({vertexColors:!0});function o(p,g,f=0,_=0,h=0){const d=nu(p,g,a);return d.position.set(f,_,h),s.add(d),d}let c;switch(t){case"spider":case"dune":c=Zg(o,t==="dune"),t==="dune"&&s.scale.setScalar(3.2);break;case"rift":c=Jg(o);break;case"frost":c=Qg(o);break;case"moon":c=t0(o);break;default:c=jg(o,t==="zombie"?4:e)}let l;n&&(l=iu(n,t==="npc"),l.position.y=2.615,r.add(l));const m=new De(new Io(1,12),new Zn({color:463653,opacity:.31,transparent:!0,depthWrite:!1}));return m.rotation.x=-Math.PI/2,m.scale.setScalar(Pr[t]?.r||.48),i.add(m),{root:r,shadow:m,update(p,g,f=0){c(p,g),s.position.y=Math.abs(Math.sin(p*10))*.06*g,["moon","rift","frost"].includes(t)&&(s.position.y+=.233*Math.sin(p*2.5)),s.rotation.z=f*.153,a.emissive?a.emissive.setRGB(f,.053*f,.021*f):a.color.setRGB(1,1-f*.94,1-f*.94)},dispose(){i.remove(r,m),a.dispose(),m.geometry.dispose(),m.material.dispose(),l&&(l.material.map.dispose(),l.material.dispose())}}}function fc(i){const t=String(i).toLowerCase(),e=[[hn,0,-.315,.03,.155,.472,.177],[14255953,0,-.113,0,.179,.207,.201],[Me,0,-.185,.026,.187,.051,.219],[wn,0,-.267,.038,.191,.112,.222]];let n="fist";if(gn[i]&&i!=="air"){n="block"+i,e.push([gn[i],0,.086,-.059,.331,.337,.331]);for(let s=0;s<3;s++)e.push([gn[i],.06-s*.06,.146-.052*s,.114,.135,.041,.017]);(i==="grass"||i==="moss")&&e.push([gn.dirt,0,.028,-.059,.333,.226,.335])}else if(["sword","pick","axe","bow","staff"].some(s=>t.includes(s))){let s=t.includes("iron")?an:t.includes("stone")?gi:t.includes("gold")?Ho:t.includes("wood")?11696972:Ji;n=t,e.push([hn,0,.093,0,.062,.677,.077],[Me,0,-.229,0,.086,.071,.089]),t.includes("sword")?e.push([Me,0,.125,0,.385,.065,.101],[wn,0,.178,0,.154,.094,.094],[s,0,.519,0,.139,.615,.057],[s,0,.862,0,.085,.081,.055],[an,-.057,.535,.031,.025,.608,.019],[gi,.039,.504,.033,.019,.569,.019],[Me,-.166,.162,0,.069,.123,.094],[Me,.166,.162,0,.069,.123,.094],[Ji,0,.124,.061,.087,.087,.032,.785]):t.includes("pick")||t.includes("axe")?(e.push([s,0,.394,0,.388,.119,.068],[s,-.192,.335,0,.1,.104,.068],[Me,0,.403,.044,.085,.09,.032]),t.includes("pick")?e.push([s,.186,.339,0,.084,.102,.068]):e.push([s,-.191,.279,0,.153,.233,.113])):t.includes("staff")?e.push([Me,0,.383,0,.151,.069,.123],[ys,0,.536,0,.181,.181,.159,.785],[an,-.044,.559,.087,.073,.074,.015,.785]):e.push([hn,0,-.373,0,.067,.274,.075],[Me,0,.236,0,.073,.113,.085],[hn,.084,.552,0,.063,.342,.065,-.578],[hn,.084,-.592,0,.063,.342,.065,.578],[Qi,.175,-.031,0,.011,1.459,.011])}const r=nu("hand-"+n,e,new Zn({vertexColors:!0,depthTest:!1,depthWrite:!1,fog:!1}));return r.renderOrder=100,r}function e0(){for(const i of Er.values())i.dispose();Er.clear()}const gr=i=>Math.round(i*100)/100,hc=i=>Math.atan2(Math.sin(i),Math.cos(i)),Hn=i=>jt(i,-79,79),_r=i=>i>=.75||i<.25,n0=Object.keys(Pr).filter(i=>Pr[i].boss);function i0(i,t,e,n,r){const{onEvent:s}=n;let a=n.host!==!1,o=0,c=!1,l=7,m=0;const p=nr(2117),g=new Map,f=new Map,_=zg.map(T=>{const F=Ma(i,"npc",T.skin,T.name),D=t.surface(T.x,T.z);return{...T,y:D,actor:F,kind:"npc"}});function h(T,F,D,W,P=String(++o)){const z=Pr[T],et=Ma(i,T),mt={id:P,kind:T,def:z,actor:et,x:F,y:W,z:D,yaw:0,hp:z.hp,flash:0,vx:0,vz:0,vy:0,run:0,attackDelay:1+p()*2};return et.root.position.set(F,W,D),g.set(P,mt),mt}function d(T,F){const D=Pn(T,F).height;return Math.max(D+1,11)}function u(){for(const[T,F,D]of[[-49,-52,"frost"],[48,46,"dune"],[50,-43,"rift"]])h(D,T,F,t.surface(T,F)+1);for(let T=0;T<23;T++){const F=(T+.15)*2.4,D=T<7?16+p()*11:32+p()*39,W=Math.floor(Math.cos(F)*D)+.5,P=Math.floor(Math.sin(F)*D)+.5;h(T%2?"zombie":"spider",W,P,t.surface(W,P))}for(const{x:T,z:F}of Cr)h("spider",T+.5,F-8.5,6)}a&&u();function x(T){T.actor.dispose(),g.delete(T.id)}function M(T){const F=new Set;for(const D of T){const W=D.id??D.name;if(!(!W||D.name===n.name||![D.x,D.y,D.z].every(Number.isFinite))){if(F.add(W),f.has(W)&&f.get(W).avatar!==D.avatar&&(f.get(W).actor.dispose(),f.delete(W)),!f.has(W)){const P=Ma(i,"player",D.avatar,D.name);P.root.position.set(D.x,D.y,D.z),f.set(W,{actor:P})}Object.assign(f.get(W),D)}}for(const[D,W]of f)F.has(D)||(W.actor.dispose(),f.delete(D))}function v({id:T,damage:F,from:D},W=!1){if(!a||!g.has(T))return;const P=g.get(T),z=D?[...f.values()].find(xt=>xt.name===D):e;if(!z||ae(z,P)>49+P.def.r)return;const et=Math.max(.01,ae(z,P)),mt=P.def.boss?1.7:8.3;P.vx=(P.x-z.x)/et*mt,P.vz=(P.z-z.z)/et*mt,P.vy=P.def.boss?0:3.1,P.hp-=jt(F,0,200),P.flash=1,W||r.sparks(P.x,P.y+P.def.h*.5,P.z,15824457,8),P.hp<=0&&(r.sparks(P.x,P.y+P.def.h*.5,P.z,P.def.boss?16634691:9105390,23),x(P),s("kill",{name:P.def.name,kind:P.kind,boss:!!P.def.boss,killer:D||n.name}))}function w(T,F){a?v({id:T.id,damage:F},!0):s("strike",{id:T.id,damage:F})}function A(T){const F=typeof T=="object"?T?.kind:T,D=[...f.values()].find(xt=>xt.name===T?.from)||e;if(!a||!n0.includes(F))return;for(const xt of g.values())xt.kind===F&&x(xt);const W=F==="moon"?20:13,P=Hn(D.x-Math.sin(D.yaw)*W),z=Hn(D.z-Math.cos(D.yaw)*W),et=F==="moon"?D.y+5:t.surface(P,z),mt=h(F,P,z,et);mt.yaw=Math.atan2(D.x-P,D.z-z),mt.called=!0,mt.actor.root.rotation.y=mt.yaw,s("tip",mt.def.name+" çağrıldı!")}function R(T){return{t:T,m:[...g.values()].map(F=>[F.id,F.kind,gr(F.x),gr(F.y),gr(F.z),gr(F.yaw),F.hp,gr(F.flash)])}}function I(T){if(!T||!Array.isArray(T.m))return;const F=new Set;for(const[D,W,P,z,et,mt,xt,Et]of T.m){if(!Object.hasOwn(Pr,W)||![P,z,et,mt,xt,Et].every(Number.isFinite))continue;F.add(D),g.has(D)&&g.get(D).kind!==W&&x(g.get(D)),g.has(D)||h(W,P,et,z,D);const $=g.get(D);xt<$.hp&&r.sparks(P,z+$.def.h*.46,et,15964242,6),Object.assign($,{x:P,y:z,z:et,yaw:mt,hp:xt,flash:Et}),o=Math.max(o,Number(D)||0)}for(const[D,W]of g)F.has(D)||x(W);c=_r(T.t)}function E(T,F){const D=_r(T);if(D&&!c&&!Array.from(g.values()).some(W=>W.kind==="moon")){const W=Hn(e.x-Math.sin(e.yaw)*44),P=Hn(e.z-Math.cos(e.yaw)*44);h("moon",W,P,e.y+22),s("tip","Ay Canavarı uyanıyor. Şafağa kadar dayan!")}if(!D&&c){for(const W of g.values())W.kind==="moon"&&x(W);s("tip","Şafak söktü. Ay ufukta kayboldu.")}if(c=D,l-=F,l<=0&&g.size<(D?42:27)){const W=p()*Math.PI*2,P=17+p()*12,z=Hn(e.x+Math.cos(W)*P),et=Hn(e.z+Math.sin(W)*P);Math.hypot(z,et)>9&&(h(p()<.45?"zombie":"spider",z,et,t.surface(z,et)),l=D?5:13)}}function S(T,F,D,W){let P=e,z=ae(T,e);for(const ot of f.values())ae(T,ot)<z&&(P=ot,z=ae(T,ot));const{def:et,kind:mt}=T,xt=mt==="moon",Et=!!et.boss,$=xt?180:Et?31:_r(W)?21:12,nt=z<$;nt&&(T.yaw=Math.atan2(P.x-T.x,P.z-T.z));const vt=(W+.25)%1;let Lt=xt?Math.max(9,44-vt*79):Et?et.r+1.3:1.1;xt&&(!_r(W)||T.called)&&(Lt=10);const At=nt&&z>Lt&&T.flash<.46?et.speed:0;T.run=+!!At;const Ft=T.turn||0,te=Hn(T.x+F*(Math.sin(T.yaw+Ft)*At+T.vx)),U=Hn(T.z+F*(Math.cos(T.yaw+Ft)*At+T.vz));if(T.vx*=Math.exp(-8*F),T.vz*=Math.exp(-8*F),Et){T.x=te,T.z=U;let ot=d(T.x,T.z);xt&&(ot=Math.max(ot+1,P.y+(T.called?4:_r(W)?20-jt(vt*37,0,17):4))),mt==="frost"&&(ot+=1.4+Math.sin(D*.93)*.6),T.y=we(T.y,ot,Math.min(1,F*(xt?.38:3)));return}const dt=Math.floor(te),ft=Math.floor(U);let ct=Math.floor(T.y+.11);function _t(ot){return t.solid(dt,ot,ft)||et.h>1&&t.solid(dt,ot+1,ft)}if(_t(ct))if(!_t(ct+1))T.y=ct+1;else{D>(T.turnAt||0)&&(T.turn=p()>.5?1.261:-1.261,T.turnAt=D+1.16);return}D>T.turnAt&&(T.turn=0),T.x=te,T.z=U,T.vy=Math.max(-14,T.vy-F*18);const Ut=T.y+T.vy*F;T.vy<0&&t.solid(dt,Math.floor(Ut),ft)?(T.y=Math.floor(Ut)+1,T.vy=0):T.vy>0&&_t(Math.floor(Ut))?T.vy=0:T.y=Math.max(1,Ut)}function L(T,F){if(n.mode==="creative")return;const{def:D,kind:W}=T,P=ae(T,e),z=D.boss&&W!=="dune",et=z?22:D.r+1.14,mt=Math.abs(e.y+.9-(T.y+D.h*.5));if(P>et||mt>(z?16:D.h*.5+1.07)||(T.attackDelay-=F,T.attackDelay>0||T.flash>.18||m>0))return;T.attackDelay=z?3.752:D.boss?2.039:1.653;const xt=new B(e.x-T.x,e.y+1-T.y-D.h*.5,e.z-T.z),Et=xt.length();xt.normalize();for(let $=.3;$<Et;$+=.43)if(t.solid(Math.floor(T.x+xt.x*$),Math.floor(T.y+D.h*.5+xt.y*$),Math.floor(T.z+xt.z*$)))return;if(z){const $=W==="moon"?16743746:W==="rift"?11959551:6810367;r.missile(T.x,T.y+D.h*.5,T.z,e.x,e.y+.81,e.z,$,D.attack);return}m=.61,r.hurt(D.attack,xt)}function O(T,F,D){const W=1-Math.exp(-13*T);m-=T,a&&E(D,T);for(const P of g.values()){a&&S(P,T,F,D);const z=P.actor.root,et=a?P.run:Math.min(1,ae(z.position,P)*6);z.position.x=we(z.position.x,P.x,a?1:W),z.position.y=we(z.position.y,P.y,a?Math.min(1,T*18):W),z.position.z=we(z.position.z,P.z,a?1:W),z.rotation.y+=hc(P.yaw-z.rotation.y)*W,P.actor.shadow.position.set(P.x,Math.min(P.y,t.surface(P.x,P.z))+.017,P.z),P.actor.update(F,et,P.flash),P.flash=Math.max(0,P.flash-T*5.7),L(P,T)}for(const P of _){const{actor:z,x:et,z:mt,id:xt}=P,Et=Math.floor(et),$=Math.floor(mt);P.y>1&&!t.solid(Et,Math.floor(P.y-.001),$)&&(P.y=Math.max(1,P.y-T*5)),t.solid(Et,Math.floor(P.y),$)&&(P.y=Math.ceil(P.y));const nt=P.y;z.root.visible=ae(P,e)>.495||Math.abs(nt-e.y)>1.83,z.root.position.set(et,nt,mt),z.root.rotation.y=Math.atan2(e.x-et,e.z-mt),z.shadow.position.set(et,nt+.017,mt),z.update(F+(xt==="lina"?0:1.7),0)}for(const P of f.values()){const z=P.actor.root,et=Math.min(1,ae(z.position,P)*4);z.position.x=we(z.position.x,P.x,W),z.position.y=we(z.position.y,P.y,W),z.position.z=we(z.position.z,P.z,W),z.rotation.y+=hc(P.yaw+Math.PI-z.rotation.y)*W,z.visible=ae(z.position,e)>.686||Math.abs(z.position.y-e.y)>1.64,P.actor.shadow.position.set(P.x,Math.min(P.y,t.surface(P.x,P.z))+.017,P.z),P.actor.update(F,et)}}function q(){return[...Cr,..._.map(({x:T,z:F,name:D,id:W,kind:P})=>({x:T,z:F,name:D,id:W,kind:P})),...Array.from(g.values(),T=>({x:T.x,z:T.z,id:T.id,kind:T.def.boss?"boss":"mob",type:T.kind,name:T.def.name}))]}function j(){let T=null,F=29;for(const D of g.values())D.def.boss&&ae(D,e)<F&&(T={name:D.def.name,hp:D.hp,max:D.def.hp},F=ae(D,e));return T}function Y(){for(const{actor:T}of[..._,...f.values(),...g.values()])T.dispose()}return{setPlayers:M,sync:I,snapshot:R,setHost:T=>{a=T},summon:A,strike:v,attack:w,tick:O,getEntities:q,boss:j,villagers:_,mobs:g,dispose:Y}}function r0(i,t,e){const n=new AbortController,r=(_,h,d)=>_.addEventListener(h,d,{signal:n.signal}),s=new Set,a={};let o=!1,c=1;function l(){s.clear(),Object.assign(a,{move:[0,0],jump:!1,hit:!1,place:!1,down:!1,use:!1,fly:!1})}l();function m(_,h){if(!o)if(_==="move")a.move=h;else if(_==="look")t.yaw-=h[0]*.0032*c,t.pitch=jt(t.pitch-h[1]*.0032*c,-1.53,1.53);else{const d=h&&!a[_];a[_]=h,d&&e(_)}}const p={Space:"jump",KeyC:"down",KeyE:"use",KeyF:"fly"};r(window,"keydown",_=>{o||_.target?.matches?.("input,textarea,[contenteditable=true]")||_.ctrlKey||_.metaKey||_.altKey||((p[_.code]||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code))&&_.preventDefault(),s.add(_.code),p[_.code]&&m(p[_.code],!0))}),r(window,"keyup",_=>{s.delete(_.code),p[_.code]&&m(p[_.code],!1)}),r(window,"blur",l),r(document,"pointerlockchange",()=>{o&&document.pointerLockElement===i&&document.exitPointerLock()}),r(i,"contextmenu",_=>_.preventDefault()),r(i,"pointerdown",_=>{if(!(o||_.pointerType==="touch")){if(document.pointerLockElement!==i&&i.requestPointerLock)try{i.requestPointerLock()?.catch(()=>{})}catch{}(_.button===0||_.button===2)&&m(_.button===0?"hit":"place",!0)}}),r(window,"pointerup",_=>{_.pointerType!=="touch"&&(_.button===0||_.button===2)&&m(_.button===0?"hit":"place",!1)}),r(window,"mousemove",_=>{(document.pointerLockElement===i||_.target===i&&_.buttons)&&m("look",[_.movementX,_.movementY])});function g(_){o=!!_,l(),o&&document.pointerLockElement===i&&document.exitPointerLock()}function f(){return{...a,right:jt(a.move[0]+s.has("KeyD")-s.has("KeyA"),-1,1),forward:jt(a.move[1]+s.has("KeyW")-s.has("KeyS"),-1,1),yaw:s.has("ArrowLeft")-s.has("ArrowRight"),pitch:s.has("ArrowUp")-s.has("ArrowDown"),sprint:s.has("ShiftLeft")||s.has("ShiftRight")}}return{pause:g,input:m,update:f,setSensitivity:_=>{c=jt(_,.1,4)},dispose(){g(!0),n.abort()}}}const qn=.294,ru=1.79;function ya(i,t,e,n){return i.x+qn>t&&i.x-qn<t+1&&i.y+ru>e&&i.y<e+1&&i.z+qn>n&&i.z-qn<n+1}function s0(i,t,e,n){let r=0,s=0,a=0,o=!1,c=!1,l=0,m=0;const p=(u,x,M)=>{for(let v=Math.floor(u-qn);v<=Math.floor(u+qn);v++)for(let w=Math.floor(M-qn);w<=Math.floor(M+qn);w++)for(let A=Math.floor(x+1e-4);A<=Math.floor(x+ru);A++)if(t.solid(v,A,w))return!0;return!1};function g(u,x){i.x=jt(u,-79.5,79.5),i.z=jt(x,-79.5,79.5),i.y=t.surface(i.x,i.z)+.02,r=s=a=0}function f(u){r+=u.x*6,a+=u.z*6,s+=2.4}function _(){l=.16}function h(u,x){const{right:M,forward:v,yaw:w,pitch:A,down:R,sprint:I}=x;i.yaw+=w*u*2.1,i.pitch=jt(i.pitch+A*u*2.1,-1.53,1.53);const E=Math.floor(i.x),S=Math.floor(i.z);c=t.get(E,Math.floor(i.y+.72),S)===at.water;const L=i.flying?I?13:8:c?3:I?6.82:4.37,O=Math.max(1,Math.hypot(M,v)),q=Math.cos(i.yaw),j=Math.sin(i.yaw),Y=1-Math.exp(-u*(o||i.flying?21:7));r=we(r,(M*q-v*j)*L/O,Y),a=we(a,(-M*j-v*q)*L/O,Y),i.flying?s=(+x.jump-+R)*L*.85:c?(s=x.jump?5.22:R?-4:Math.max(-1.56,s-u*5),o=!1):((o||m>0)&&(x.jump||l>0)&&(l=m=0,s=7.87,o=!1),s=Math.max(-27,s-u*21.7)),l-=u,m-=u;const T=i.x,F=i.z;function D(P,z){const et=P==="x"?i.x+z:i.x,mt=P==="z"?i.z+z:i.z;p(et,i.y,mt)?(o||c)&&!i.flying&&!p(et,i.y+1,mt)&&!p(i.x,i.y+1,i.z)&&(i.y=Math.floor(i.y+1.002),i[P]+=z,i.stepOffset=.74):i[P]+=z,i[P]=jt(i[P],-_e+.34,_e-.34)}Math.abs(r)>.001&&D("x",r*u),Math.abs(a)>.001&&D("z",a*u);const W=i.y+s*u;p(i.x,W,i.z)?(s<0&&(i.y=Math.floor(W)+1,s<-14.25&&!e&&!c&&n(Math.floor((-s-13)*2.45)),o=!0,m=.092),s=0):(o=!1,i.y=jt(W,1,Sr+.01)),i.stepOffset*=Math.exp(-u*15.22),i.moving=Math.abs(i.x-T)+Math.abs(i.z-F)>u*.35,i.bob=i.moving&&o?i.bob+u*L*2.11:0}function d(u,x){for(;u>0;){const M=Math.min(u,.011111111111111112);h(M,x),u-=M}}return{tick:d,teleport:g,push:f,jump:_}}function a0(i,t,e,n,r=!1){let s=Math.floor(t.x),a=Math.floor(t.y),o=Math.floor(t.z);const c=e.x>0?1:-1,l=e.y>0?1:-1,m=e.z>0?1:-1,p=1/Math.abs(e.x||1e-10),g=1/Math.abs(e.y||1e-10),f=1/Math.abs(e.z||1e-10);let _=(c>0?s+1-t.x:t.x-s)*p,h=(l>0?a+1-t.y:t.y-a)*g,d=(m>0?o+1-t.z:t.z-o)*f,u=s,x=a,M=o,v=0;for(;v<n;){const w=i.get(s,a,o);if(w&&(w!==at.water||r))return{x:s,y:a,z:o,b:w,t:v,px:u,py:x,pz:M};u=s,x=a,M=o,_<=h&&_<=d?(s+=c,v=_,_+=p):h<=d?(a+=l,v=h,h+=g):(o+=m,v=d,d+=f)}return null}const o0=`
  varying vec3 direction;
  void main(){
    direction=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,l0=`
  varying vec3 direction;
  uniform float daylight;
  uniform float dusk;
  uniform vec3 horizon;
  uniform vec3 sun;
  float star(vec3 p){
    vec3 cell=floor(p);
    vec3 q=fract(cell*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    vec3 d=normalize(direction);
    vec3 zenith=mix(vec3(.005,.008,.052),vec3(.034,.314,.876),daylight);
    zenith=mix(zenith,vec3(.222,.122,.538),dusk*.55);
    float angle=smoothstep(-.06,.81,d.y);
    vec3 col=mix(horizon,zenith,pow(angle,.48));
    float sd=length(sun-d);
    col+=vec3(1.0,.58,.24)*(.38+dusk*.69)*pow(max(0.,1.-sd),4.);
    col+=vec3(1.,.86,.45)*.21*pow(max(0.,1.-sd),12.);
    col+=vec3(1.,.93,.58)*(1.-smoothstep(.048,.051,sd));
    float st=star(d*194.);
    col+=angle*(1.-daylight)*step(.9967,st)*vec3(.75,.78,1.);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }
`;function c0(i,t){const e=new jf(13756927,16761751,2.1),n=new th(16772286,1.83);i.add(e,n),i.fog=new Po(13168639,28,86);const r={daylight:{value:1},dusk:{value:0},horizon:{value:i.fog.color},sun:{value:new B}},s=new De(new Oo(170,32,16),new Cn({uniforms:r,vertexShader:o0,fragmentShader:l0,side:Fe,depthWrite:!1}));s.frustumCulled=!1,s.renderOrder=-99,i.add(s);const a=nr(3),o=new zc(new Dn,new Rs({fog:!1,transparent:!0,opacity:.81,depthWrite:!1}),144),c=new ge;for(let h=0;h<36;h++){const d=a()*Math.PI*2,u=40+a()*72,x=29+a()*22;for(let M=0;M<4;M++)c.position.set(Math.cos(d)*u+a()*21,x+a()*3,Math.sin(d)*u+a()*5),c.scale.set(9+a()*19,1.7+a()*3,4+a()*10),c.updateMatrix(),o.setMatrixAt(h*4+M,c.matrix)}i.add(o),o.renderOrder=-20;const l=460,m=Array.from({length:l},()=>[a(),a(),a()]),p=new Ae,g=new He(new Float32Array(l*3),3);p.setAttribute("position",g);const f=new Hc(p,new Lo({color:14544895,size:.063,transparent:!0,opacity:.81,depthWrite:!1}));f.frustumCulled=!1,i.add(f);let _=!1;return{quality(h){_=h},tick(h,d,u,x,M,v){const w=(u-.25)*Math.PI*2,A=Math.sin(w),R=An(jt((A+.223)/.542,0,1)),I=jt(1-Math.abs(A)*4.43,0,1),E=x===2||x===0&&u>.56&&u<.64,S=x===1,L=x===3;r.daylight.value=R,r.dusk.value=I,r.sun.value.set(.61*Math.cos(w),A,-.78*Math.cos(w)).normalize(),i.fog.color.setRGB(.028+.62*R,.036+.83*R,.12+.88*R),I&&i.fog.color.lerp(new Xt(16750690),I*.72),L&&i.fog.color.lerp(new Xt(16764294),R*.46),E&&i.fog.color.lerp(new Xt(9419475),R*.68),v&&i.fog.color.set(2435131),M&&i.fog.color.set(946834),i.fog.near=M?1:v?4:E?13:_?12:25,i.fog.far=M?11:v?26:E?54:_?55:87,e.intensity=v?1.49:.73+(E?1.06:1.69)*R,e.color.setRGB(.37+R*.39,.5+R*.38,1),e.groundColor.setRGB(.27+R*.63,.25+R*.35,.41),n.position.copy(r.sun.value),n.position.y=Math.max(.341,n.position.y),n.position.z+=.455,n.intensity=v?.23:.42+(E?.88:1.83)*R,n.color.setRGB(.68+R*.32,.681+R*.18-I*.34,1-R*.34-I*.42),s.position.copy(t.position),o.position.copy(t.position),o.position.y-=15,o.rotation.y=d*.004,f.visible=!M&&!v,f.material.color.set(S?16777215:L?16758341:E?10478591:16772228),f.material.size=S?.094:L?.054:E?.049:.038,f.material.opacity=S?.92:L?.51:E?.69:.86;const O=E||S?l:L?193:77;p.setDrawRange(0,O),f.position.copy(t.position);for(let q=0;q<O;q++){const[j,Y,T]=m[q],F=E?1.41:S?.124:L?.04:.013;g.setXYZ(q,((j+d*(L?.31:E?.074:.018))%1-.5)*23,(Y-d*F-Math.floor(Y-d*F)-.33)*12,(T-.5)*23+Math.sin(q+d)*.32)}g.needsUpdate=!0}}}function u0(i,t,e,n){const r=nr(82),s=144,a=new zc(new Dn,new Zn,s),o=[],c=[],l=[],m=new ge;i.add(a),a.count=0,a.frustumCulled=!1;function p(h,d,u,x,M=12){for(let v=0;v<M;v++)o.push({x:h,y:d,z:u,color:new Xt(v%3===0?16771735:x),vx:r()*5-2.5,vy:r()*5,vz:r()*5-2.5,life:.23+r()*.34,s:.044+r()*.097});o.length>s&&o.splice(0,o.length-s)}function g(h,d,u,x,M,v,w,A){const R=new De(new Fo(.39),new Zn({color:w}));R.position.set(h,d,u),i.add(R);const I=new B(x-h,M-d,v-u).normalize();c.push({mesh:R,dir:I,color:w,damage:A,life:4})}function f(h,d,u,x){const M=iu(String(x));M.position.set(h,d,u),M.scale.multiplyScalar(.86),i.add(M),l.push({sprite:M,life:.75})}function _(h){for(let u=c.length-1;u>=0;u--){const x=c[u],M=x.mesh.position;M.addScaledVector(x.dir,h*8.3),x.mesh.rotation.x+=h*4,x.mesh.rotation.y+=h*7,x.life-=h;const{x:v,y:w,z:A}=M,R=Math.hypot(v-e.x,w-e.y-.88,A-e.z)<1.24;x.life<=0||R||t.solid(Math.floor(v),Math.floor(w),Math.floor(A))?(R&&n(x.damage,x.dir),p(v,w,A,x.color,19),i.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose(),c.splice(u,1)):r()<.6&&p(v,w,A,x.color,1)}for(let u=l.length-1;u>=0;u--){const x=l[u];x.life-=h,x.sprite.position.y+=h*1.81,x.sprite.material.opacity=Math.min(1,x.life*3),x.life<=0&&(i.remove(x.sprite),x.sprite.material.map.dispose(),x.sprite.material.dispose(),l.splice(u,1))}let d=0;for(let u=o.length-1;u>=0;u--){const x=o[u];if(x.life-=h,x.life<=0){o.splice(u,1);continue}x.vy-=h*12,x.x+=h*x.vx,x.y+=h*x.vy,x.z+=h*x.vz,m.position.set(x.x,x.y,x.z),m.scale.setScalar(x.s*Math.min(1,x.life*5)),m.rotation.set(x.life*9,x.vx*x.life,x.vz*x.life),m.updateMatrix(),a.setMatrixAt(d,m.matrix),a.setColorAt(d,x.color),d++}a.count=d,d&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}return{tick:_,sparks:p,hurt:n,hit:f,missile:g}}const f0=["Hava","Çim","Toprak","Taş","Odun","Yaprak","Kum","Kar","Buz","Tahta","Tuğla","Cam","Kristal","Kömür","Demir","Altın","Meşale","Obsidyen","Mermer","Su","Yosun","Kiremit","Kaktüs","Ana kaya"];function h0(i,t={}){const e=t.onEvent||function(){},n=t.mode==="creative",r=new Of,s=new qe(69,1,.043,210);r.add(s);const a=new Bg({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});let o=matchMedia("(pointer: coarse)").matches;function c(){const dt=i.clientWidth||window.innerWidth,ft=i.clientHeight||window.innerHeight;s.aspect=dt/ft,s.fov=jt(74-s.aspect*3.1,60,76),s.updateProjectionMatrix();const ct=Math.min(window.devicePixelRatio||1,o?1.13:1.76,Math.sqrt((o?85e4:26e5)/(dt*ft)));a.setPixelRatio(ct),a.setSize(dt,ft,!1)}c();const l=new ResizeObserver(c);l.observe(i);const m=Hg(t.blocks),p=Yg(r,m),g=c0(r,s);g.quality(o);const f={x:.5,y:15,z:4.5,yaw:0,pitch:.173,stepOffset:0,moving:!1,bob:0,flying:!1};let _=!1,h=!1,d=.37,u=0,x=0,M=performance.now(),v="sword",w=8,A=fc(v),R=0,I=0,E=0,S="",L="Güneşli",O=0;s.add(A);const q=s0(f,m,n,et);q.teleport(.5,4.5);const j=u0(r,m,f,et),Y=i0(r,m,f,{...t,onEvent:e},j),T=r0(i,f,vt),F=new B,D=new Ls,W=new Jn,P=new B,z=new qf(new Yf(new Dn(1.008,1.008,1.008)),new kc({color:16772523,transparent:!0,opacity:.82}));r.add(z),z.visible=!1;function et(dt,ft){n||h||(E=.116,ft&&q.push(ft),e("damage",dt))}function mt(dt,ft){w=jt(Number(ft)||3,1,200),v!==dt&&(s.remove(A),A.material.dispose(),A=fc(dt),s.add(A),v=dt)}function xt(){const dt=E*.26;s.position.set(f.x+Math.sin(u*183)*dt,f.y+1.571+Math.sin(f.bob)*.038-f.stepOffset,f.z),s.rotation.set(f.pitch+Math.cos(u*194)*dt,f.yaw+Math.sin(u*117)*dt,Math.sin(u*201)*dt,"YXZ");const ft=R>0?Math.sin(Math.PI*(1-R)):0,ct=Math.min(.471,s.aspect*.284);A.position.set(ct-ft*.363,-.343+Math.sin(f.bob)*.022+Math.sin(u*1.8)*.007-.077*ft,-.593-.166*ft),A.rotation.set(-.61-.809*ft,.317,.053-1.436*ft+.021*Math.sin(u*1.8)),A.scale.setScalar(Math.min(.613,.43+s.aspect*.12))}function Et(){s.getWorldDirection(F),D.set(s.position,F);const dt=/bow|staff/i.test(v),ft=dt?45:n?8:4.75,ct=a0(m,s.position,F,ft,n);let _t=ct?.t??ft,Ut=null,ot=null;const It=(Gt,Yt,C)=>{if(W.min.set(Gt.x-C,Gt.y-.04,Gt.z-C),W.max.set(Gt.x+C,Gt.y+Yt,Gt.z+C),!D.intersectBox(W,P))return!1;const y=P.distanceTo(s.position);return y>_t?!1:(_t=y,!0)};for(const Gt of Y.mobs.values())It(Gt,Gt.def.h,Gt.def.r+.135)&&(Ut=Gt);for(const Gt of Y.villagers)ae(Gt,f)<4.92&&It(Gt,2.27,.549)&&(ot=Gt);return S=ot?ot.name+" · Konuş":Ut?Ut.def.name+" · "+Math.ceil(Ut.hp)+" CP":ct&&ct.t<=8?f0[ct.b]:"",z.visible=!!(ct&&!Ut&&!ot&&ct.t<=(n?8:4.75)),z.visible&&z.position.set(ct.x+.5,ct.y+.5,ct.z+.5),{npc:ot,mob:Ut,block:ct,ranged:dt}}function $(dt,ft=!1){const[ct,_t,Ut,ot]=dt;!m.inside(ct,_t,Ut)||!Object.hasOwn(at,ot)||_t<=0||(m.set(ct,_t,Ut,at[ot]),p.refresh(ct,Ut),ft?e("block",dt):ot!=="air"&&ya(f,ct,_t,Ut)&&q.teleport(f.x,f.z))}function nt(dt){if(h||_||I>0&&dt!=="use")return;xt();const{block:ft,mob:ct,npc:_t,ranged:Ut}=Et(),ot=_t||Y.villagers.filter(it=>ae(it,f)<4.75&&Math.abs(it.y-f.y)<3).sort((it,tt)=>ae(it,f)-ae(tt,f))[0];if(dt==="place"&&["apple","stew","potion"].includes(v)){I=.57,e("use",v);return}if(dt==="use"||_t){ot?e("npc",ot.id):e("tip","Konuşmak için bir görevliye yaklaş.");return}if(dt==="hit"){if(I=n?.195:Ut?.52:.339,R=1,e("swing",v),ct){const it=jt(Math.round(w*(f.flying?1:1+(Math.random()<.14?.54:0))),1,200),tt=ct.y+ct.def.h*.61;if(j.sparks(ct.x,tt,ct.z,16744247,16),j.hit(ct.x,tt+.45,ct.z,it),Ut)for(let Ct=0;Ct<14;Ct++){const gt=Ct/14;j.sparks(f.x+(ct.x-f.x)*gt,f.y+1.31+(tt-f.y-1.31)*gt,f.z+(ct.z-f.z)*gt,6290421,1)}E=.067,O=.052,e("hit",it),Y.attack(ct,it);return}}else I=.241;if(!ft||ft.t>(n?8:4.75))return;const{x:It,y:Gt,z:Yt,b:C,px:y,py:H,pz:Q}=ft;if(dt==="hit"){if(C===at.bedrock)return;const it=Cs[C],tt=/pick/i.test(v)&&/stone|crystal|coal|gold|iron|marble|obsidian|brick/.test(it)||/axe/i.test(v)&&/wood|plank|leaves/.test(it);I=n?.16:tt?.238:.523,$([It,Gt,Yt,"air"],!0),j.sparks(It+.5,Gt+.5,Yt+.5,gn[it],11),e("mine",it)}else if(dt==="place"){if(!Object.hasOwn(at,v)||v==="air"||v==="bedrock"){ot?e("npc",ot.id):e("use",v);return}if(!m.inside(y,H,Q)||H<=0||ya(f,y,H,Q)||m.solid(y,H,Q)||Y.villagers.some(it=>ya(it,y,H,Q)))return;R=1,$([y,H,Q,v],!0),e("place",v)}}function vt(dt){switch(dt){case"jump":q.jump();break;case"fly":n?(f.flying=!f.flying,e("tip",f.flying?"Uçuş açık":"Uçuş kapalı")):e("tip","Uçuş yalnızca yaratıcı modda açık.");break;case"hit":case"place":case"use":nt(dt);break}}function Lt(dt){if(h)return;x=requestAnimationFrame(Lt);let ft=jt((dt-M)/1e3,0,.12);if(M=dt,p.tick(f,o),_&&!t.online)return;O>0&&(O-=ft,ft*=.22);const ct=T.update();u+=ft,d=(d+ft/480)%1,I=Math.max(0,I-ft),R=Math.max(0,R-ft*3.95),E=Math.max(0,E-ft*.78),_||(q.tick(ft,ct),(ct.hit||ct.place)&&nt(ct.hit?"hit":"place")),xt(),Y.tick(ft,u,d),j.tick(ft),Et();const _t=Math.floor(f.x),Ut=Math.floor(f.z),ot=Pn(_t,Ut),It=m.get(_t,Math.floor(s.position.y),Ut)===at.water,Gt=f.y<ot.height-1;g.tick(f,u,d,ot.zone,It,Gt),L=It?"Su altında":Gt?"Mağara":ot.zone===1?"Kar":ot.zone===2||ot.zone===0&&d>.56&&d<.64?"Yağmur":ot.zone===3?"Kum rüzgârı":d>.75||d<.25?"Gece":"Güneşli",h||a.render(r,s)}function At(){const{x:dt,y:ft,z:ct,yaw:_t,pitch:Ut,moving:ot,flying:It}=f;return{x:dt,y:ft,z:ct,yaw:_t,pitch:Ut,moving:ot,flying:It,time:d,weather:L,biome:Pn(dt,ct).biome,target:S,boss:Y.boss(),entities:Y.getEntities()}}function Ft(dt){Number.isFinite(dt)&&(d=jt(dt,0,.999999))}function te(dt,ft){dt==="block"&&$(ft),dt==="strike"&&Y.strike(ft),dt==="summon"&&n&&Y.summon(ft),dt==="time"&&n&&Ft(ft)}function U(){h||(h=!0,cancelAnimationFrame(x),l.disconnect(),T.dispose(),Y.dispose(),p.dispose(),r.traverse(dt=>{dt.geometry?.dispose(),dt.material?.map?.dispose(),dt.material?.dispose(),dt.isInstancedMesh&&dt.dispose()}),e0(),a.dispose())}return Lt(M),{destroy:U,pause(dt){_=!!dt,T.pause(_)},input:T.input,setSensitivity:T.setSensitivity,setQuality(dt){o=dt==="low",g.quality(o),c()},setItem:mt,setTime:Ft,getState:At,remote:te,snapshot:()=>Y.snapshot(d),sync(dt){dt&&(Ft(dt.t),Y.sync(dt))},summon:Y.summon,setPlayers:Y.setPlayers,setHost:Y.setHost,teleport:q.teleport,surface:m.surface,get:(dt,ft,ct)=>Cs[m.get(dt,ft,ct)]}}const Pe=_e*2,Vi={base:["House","#ffdb62"],player:["UserRound","#43fff2"],boss:["Crown","#ff7859"],npc:["ScrollText","#fff3bc"],cave:["Mountain","#f1beff"],mob:["Skull","#ff6d97"],fort:["Castle","#f6cb80"],gate:["Diamond","#9fdeff"],biome:["TreePine","#b5ed9b"],point:["Flag","#ffef58"]},dc=[["all","Tümü","Map"],["player","Oyuncular"],["boss","Bosslar"],["npc","Görev verenler"],["places","Yerler","Mountain"],["mob","Düşmanlar"]],su=[[-44,48],[-23,-58],[38,-58],[38,53]].map(([i,t],e)=>({x:i,z:t,id:"zone"+e,name:Zc[e],kind:"biome"})),d0=[{x:-13.5,z:-20.5,id:"fort",kind:"fort",name:"Ay Kalesi"},{x:5.5,z:-30.5,id:"gate",kind:"gate",name:"Kırık Geçit"},...su],p0={grass:8961370,dirt:9859653,moss:2988142,snow:13361134,ice:8640493,sand:15382884,wood:9659458,plank:13080403,roof:12273969,brick:7827054,torch:16767562,glass:10484205,crystal:60668,coal:4475988,iron:12362125,gold:16757807,obsidian:4400976,marble:16182740,stone:9212564,cactus:5083455},xo={};for(const[i,[t,e]]of Object.entries(Vi)){const n=new Image;let r=nn(t).replace("currentColor",e).replace(/(width|height)="24"/g,'$1="48"');r.includes("xmlns=")||(r=r.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" ')),n.src="data:image/svg+xml,"+encodeURIComponent(r),xo[i]=n}function m0(i){const t=document.createElement("canvas");t.width=t.height=Pe;const e=t.getContext("2d"),n=e.createImageData(Pe,Pe),r=new Uint8Array(Pe*Pe);let s=0;return function(o=!1){const c=o?0:s,l=o?Pe:Math.min(Pe,c+8);for(let m=c;m<l;m++)for(let p=0;p<Pe;p++){const g=p-_e,f=m-_e,_=p+m*Pe,h=Pn(g,f),d=i.surface(g,f)-1,u=i.get(g,d,f);r[_]=d;const x=jt((p?d-r[_-1]:0)+(m?d-r[_-Pe]:0),-3,3);let M=p0[u]||7963783;u==="water"&&(M=h.height>8?3587783:h.height>6?2330298:1469860),u==="leaves"&&(M=h.zone===2?1336909:4884542);const v=1+x*.085+(mi(g,f)-.5)*.09+jt((d-15)*.005,-.05,.08);n.data[_*4]=(M>>16)*v,n.data[_*4+1]=(M>>8&255)*v,n.data[_*4+2]=(M&255)*v,n.data[_*4+3]=255}return e.putImageData(n,0,0,0,c,Pe,l-c),s=l%Pe,t}}const pc=Math.floor,Sa=i=>"X "+pc(i.x)+"  ·  Z "+pc(i.z),Gn=i=>i.kind+":"+i.id,ki=(i,t,e,n,r,s="#fff")=>{i.font="1000 "+r+'px "Nunito Variable",sans-serif',i.textAlign="center",i.lineJoin="round",i.lineWidth=r*.29,i.strokeStyle="#0a1e2dea",i.strokeText(t,e,n),i.fillStyle=s,i.fillText(t,e,n)};function Ea(i,t,e,n,r){const[,s]=Vi[t];if(i.fillStyle="#0c2033",i.strokeStyle=s,i.lineWidth=r<5?1.2:1.8,i.beginPath(),i.arc(e,n,r,0,Math.PI*2),i.fill(),i.stroke(),r>=6&&xo[t]?.naturalWidth){const a=r*.71;i.drawImage(xo[t],e-a,n-a,2*a,2*a)}else t==="mob"&&(i.fillStyle=s,i.fill())}function g0(i,t,e,n,r){i.save(),i.translate(t,e),i.rotate(-n);const s=r?7:10,a=i.createRadialGradient(0,0,0,0,0,s*4);a.addColorStop(0,"#ffed8ccc"),a.addColorStop(1,"#fffd9900"),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.arc(0,0,s*4,-2.23,-.91),i.fill(),i.beginPath(),i.moveTo(0,-s*1.3),i.lineTo(s*.86,s),i.lineTo(0,s*.6),i.lineTo(-s*.86,s),i.closePath(),i.lineJoin="round",i.lineWidth=2,i.strokeStyle="#07172b",i.stroke(),i.fillStyle="#fff",i.fill(),i.restore()}const bn=(i,t,e,n="")=>`<button data-map="${i}" aria-label="${t}" title="${t}" class="${n}">${nn(e)}</button>`;function _0({engine:i,players:t,p:e,mode:n,modal:r,close:s}){const a=m0(i),o=a(!0),c={x:0,z:0,zoom:1};let l="all";function m(h){const d=[...h.entities.map(x=>x.kind==="cave"?{...x,name:"Mağara "+(Number(x.id.slice(1))+1)}:x),...d0,{kind:"base",id:"base",name:"Ana üs",...e.base||{x:.5,z:4.5}},...Array.from(t,([x,M])=>({...M,id:x,name:x,kind:"player"}))],u=e.waypoint;if(u){const x=d.find(M=>Gn(M)===u.ref||M.kind==="player"&&M.name===u.track);x&&Object.assign(u,{x:x.x,z:x.z})}return d}const p=h=>l==="all"||h.kind===l||l==="places"&&["cave","base","gate","fort","biome"].includes(h.kind);function g(h,d,u,x){const M=x?100:h.clientWidth;if(!M)return;!x&&h.width!==M*2&&(h.width=h.height=M*2);const v=h.getContext("2d"),w=h.width/M;v.setTransform(w,0,0,w,0,0),v.imageSmoothingEnabled=!1,v.fillStyle="#071d2e",v.fillRect(0,0,M,M);const A=M/2,R=x?d:c,I=x?M/52:M/Pe*c.zoom,E=T=>A+(T-R.x)*I,S=T=>A+(T-R.z)*I;v.drawImage(o,E(-_e),S(-_e),Pe*I,Pe*I);const L=[[0,0,104,33],[M-35,0,M,34],[0,M-36,78,M],[M-162,M-47,M,M]];if(!x){v.lineWidth=.85,v.strokeStyle="#0c2b4030",v.beginPath();for(let T=-_e;T<=_e;T+=20)v.moveTo(E(T),0),v.lineTo(E(T),M),v.moveTo(0,S(T)),v.lineTo(M,S(T));v.stroke();for(const T of su){const F=jt(M*.033,9,17),D=E(T.x),W=S(T.z);if(D<0||D>M||W<0||W>M)continue;ki(v,T.name.toLocaleUpperCase("tr"),D,W,F,"#fff5d4");const P=v.measureText(T.name.toLocaleUpperCase("tr")).width/2;L.push([D-P,W-F,D+P,W+2])}}const O=E(d.x),q=S(d.z),j=e.waypoint;j&&(v.beginPath(),v.moveTo(O,q),v.lineTo(E(j.x),S(j.z)),v.strokeStyle="#182435af",v.lineWidth=x?2:4,v.stroke(),v.setLineDash(x?[2,2]:[6,5]),v.lineWidth=x?1:2,v.strokeStyle="#fff672",v.stroke(),v.setLineDash([]));const Y=[];L.push([O-10,q-10,O+10,q+10]);for(const T of u){if(T.kind==="biome"||!x&&!p(T))continue;const F=E(T.x),D=S(T.z),W=ae(d,T)*I;if(x&&W>46){T.kind==="player"&&Ea(v,"player",A+(F-A)*44/W,A+(D-A)*44/W,3);continue}const P=T.kind==="mob"?x?1.5:3:x?5:jt(M*.025,8,13);F<-P||D<-P||F>M+P||D>M+P||(Ea(v,T.kind,F,D,P),!x&&T.kind!=="mob"&&(L.push([F-P,D-P,F+P,D+P]),(T.kind==="player"||T.kind==="boss"||c.zoom>=2||l!=="all")&&Y.push({e:T,x:F,y:D,r:P})))}if(j){const T=ae(d,j)*I,F=x&&T>41?41/T:1;Ea(v,"point",A+(E(j.x)-A)*F,A+(S(j.z)-A)*F,x?6:12)}g0(v,O,q,d.yaw,x);for(const{e:T,x:F,y:D,r:W}of Y){const P=jt(M*.026,10,14);v.font="1000 "+P+'px "Nunito Variable",sans-serif';const z=v.measureText(T.name).width/2+2,et=jt(F,z+4,M-z-4);for(const[mt,xt]of[[et,D-W-5],[et,D+W+P+4],[F+W+z+3,D+P/3],[F-W-z-3,D+P/3]])if(!(mt-z<1||mt+z>M-1||xt-P<1||xt>M-1)&&!L.some(([Et,$,nt,vt])=>Et<mt+z&&nt>mt-z&&$<xt+3&&vt>xt-P-2)){ki(v,T.name,mt,xt,P,Vi[T.kind][1]),L.push([mt-z,xt-P,mt+z,xt+3]);break}}if(x)ki(v,"K",A,10,8);else{ki(v,"▲",M-20,19,14,"#ffe081"),ki(v,"K",M-20,32,12);const T=[1,2,5,10,20,40].filter(D=>D*I<=M*.18).pop()||1,F=T*I;v.fillStyle="#102637cc",v.fillRect(9,M-35,Math.max(65,F+16),27),v.fillStyle="#ffe28f",v.fillRect(17,M-15,F,2),ki(v,T+" blok",9+Math.max(65,F+16)/2,M-19,11)}}function f(h){const d=i.getState();a(),g(h,d,m(d),!0)}function _(){r("map","Ay Kırığı","Map",`
      <div class="atlas">
        <section class="map-view">
          <canvas id="mapcanvas" width="720" height="720" aria-label="Dünya haritası"></canvas>
          <div class="map-location"></div>
          <div class="map-tools">${bn("base","Üssü buraya taşı","House")}${bn("center","Konumuma git","LocateFixed")}${bn("out","Uzaklaştır","Minus")}${bn("in","Yakınlaştır","Plus")}</div>
        </section>
        <aside><div class="map-index">
          <nav class="map-icons" aria-label="Harita katmanları">${dc.map(([P,z,et])=>bn(P,z,et||Vi[P][0])).join("")}</nav>
          <div class="map-caption"><strong></strong><small></small></div>
          <div class="map-list"></div>
          <div class="map-focus"></div>
        </div></aside>
      </div>`,s,!0);const h=document.querySelector("#mapcanvas"),d=h.closest(".atlas"),u=P=>d.querySelector(P),x=u(".map-list"),M=u(".map-focus");let v,w,A=[],R="",I,E=!1;const S=()=>h.clientWidth/Pe*c.zoom;function L(){v=i.getState(),w=m(v);const P=w.filter(p),z=P.map(Et=>Gn(Et)+Et.name).join("|");if(z!==R||!A.length){R=z;const Et={player:0,base:1,boss:2,npc:3,fort:4,gate:4,cave:5,biome:6,mob:7};A=P.slice().sort(($,nt)=>Et[$.kind]-Et[nt.kind]||ae(v,$)-ae(v,nt)).map(Gn),x.innerHTML=A.map($=>{const nt=P.find(At=>Gn(At)===$),[vt,Lt]=Vi[nt.kind];return`<button data-map="pin" data-ref="${en($)}" style="--pin:${Lt}">${nn(vt)}<span>${en(nt.name)}</span><small></small></button>`}).join("")||`<small class="map-empty">${l==="player"?"Başka oyuncu yok.":"Yakında işaret yok."}</small>`}const et=e.waypoint;for(const Et of x.querySelectorAll("button")){const $=P.find(nt=>Gn(nt)===Et.dataset.ref);Et.setAttribute("aria-pressed",String(Gn($)===et?.ref)),Et.querySelector("small").textContent=($.level?"Sv. "+$.level+" · ":"")+Math.round(ae($,v))+" m"}u(".map-location").textContent=Sa(v),u(".map-caption strong").textContent=dc.find(([Et])=>Et===l)[1]+" · "+P.length,u(".map-caption small").textContent=Pn(v.x,v.z).biome;for(const Et of d.querySelectorAll(".map-icons button"))Et.setAttribute("aria-pressed",String(Et.dataset.map===l)),Et.style.setProperty("--pin",Vi[Et.dataset.map]?.[1]||"#ddeff7");const mt=E?"base":et?"target":"idle";I!==mt&&(I=mt,M.innerHTML=nn(E?"House":"Flag")+"<span><b></b><small></small></span>"+(E?bn("confirm","Onayla","Check","gold")+bn("cancel","Vazgeç","X"):et?(n==="creative"?bn("warp","Işınlan","WandSparkles","gold"):"")+bn("clear","Hedefi temizle","X"):""));const xt=et?.track&&!t.has(et.track);M.querySelector("b").textContent=E?"Üssü buraya taşı":et?et.name+" · "+Math.round(ae(v,et))+" m":"Bir hedef seç",M.querySelector("small").textContent=E?Sa(v):et?(xt?"Son konum · ":"")+Sa(et):"Haritaya veya listeye dokun.",g(h,v,w,!1)}function O(){const P=_e-_e/c.zoom;c.x=jt(c.x,-P,P),c.z=jt(c.z,-P,P)}function q(P,z=0,et=0){const mt=S();c.zoom=jt(c.zoom*P,1,6),c.x+=z*(1/mt-1/S()),c.z+=et*(1/mt-1/S()),O(),g(h,v,w,!1)}function j(P,z=!0){E=!1,e.waypoint={name:P.name,x:P.x,z:P.z,ref:Gn(P),track:P.kind==="player"?P.name:void 0},z&&(c.x=P.x,c.z=P.z,c.zoom=Math.max(2,c.zoom),O()),L()}d.addEventListener("click",P=>{const z=P.target.closest("[data-map]");if(!z)return;const et=z.dataset.map;if(et==="pin"){const mt=w.find(xt=>Gn(xt)===z.dataset.ref);mt&&j(mt)}else et==="in"||et==="out"?q(et==="in"?1.55:1/1.55):et==="center"?(c.x=v.x,c.z=v.z,c.zoom=Math.max(2,c.zoom),O(),L()):et==="base"||et==="cancel"?(E=et==="base",L()):et==="confirm"&&E?(e.base={x:v.x,z:v.z},j({...e.base,name:"Ana üs",id:"base",kind:"base"},!1)):et==="clear"?(e.waypoint=null,L()):et==="warp"&&n==="creative"&&e.waypoint?(i.teleport(e.waypoint.x,e.waypoint.z),s()):(l=et,x.scrollTop=0,L())});const Y=P=>{const z=h.getBoundingClientRect();return{x:P.clientX-z.left-z.width/2,z:P.clientY-z.top-z.height/2}},T=new Map;let F,D;h.onwheel=P=>{P.preventDefault();const z=Y(P);q(Math.exp(-P.deltaY*.0018),z.x,z.z)},h.onpointerdown=P=>{h.setPointerCapture(P.pointerId),F=Y(P),T.set(P.pointerId,F),D=T.size>1},h.onpointermove=P=>{const z=T.get(P.pointerId);if(!z)return;const et=Y(P);if(T.set(P.pointerId,et),!(!D&&ae(F,et)<5)){if(D=!0,T.size>1){const mt=[...T.values()].find(xt=>xt!==et);q(ae(et,mt)/Math.max(1,ae(z,mt)),(mt.x+et.x)/2,(mt.z+et.z)/2);return}c.x+=(z.x-et.x)/S(),c.z+=(z.z-et.z)/S(),O(),g(h,v,w,!1)}},h.onpointerup=P=>{if(T.delete(P.pointerId),D)return;const z=Y(P),et={x:jt(c.x+z.x/S(),-79.5,79.5),z:jt(c.z+z.z/S(),-79.5,79.5)},mt=w.filter(xt=>xt.kind!=="biome"&&xt.kind!=="mob").sort((xt,Et)=>ae(xt,et)-ae(Et,et))[0];mt&&ae(mt,et)*S()<=13?j(mt,!1):j({...et,kind:"point",id:"pin",name:Pn(et.x,et.z).biome},!1)},h.onpointercancel=P=>T.delete(P.pointerId),a(!0),L();const W=setInterval(()=>{if(!h.isConnected){clearInterval(W);return}L()},280)}return{open:_,draw:f}}const vr=i=>Math.round(i*1e3)/1e3,mc=i=>i.slice(0,3).join(",");function ba(i){return Ta[i]?`<svg class="cube" viewBox="0 0 24 24" style="color:${gn[i]}"><path fill="currentColor" d="M1 6l11-5 11 5v12l-11 5-11-5Z"/><path d="M1 6l11 5 11-5-11-5Z" fill="#ffffff55"/><path d="M12 11l11-5v12l-11 5Z" fill="#0004"/><path fill="#0002" d="M3 9l3 1.4v2L3 11zm12 5 4-2v3l-4 2zM6 16l4 2v2l-4-2Z"/></svg>`:i?nn(gc[i]?.[1]):""}const v0=i=>[Math.floor(i*24)%24,Math.floor(i*1440)%60].map(t=>String(t).padStart(2,"0")).join(":");async function M0({net:i,room:t,avatar:e,mode:n,name:r,modal:s,open:a,close:o,quit:c,reconnect:l}){const m=Jt("#world"),p=Jt("#hud"),g=n==="creative",f=i?"room."+r+"."+t.code:"save."+n,_=t?.progress||hu(f),h=_?.p||du(g);!_&&!g&&e===3&&(h.inv.bow=1),!_&&!g&&e===2&&(h.inv.staff=1);const d=new Map((t?.blocks||_?.blocks||[]).map(X=>[mc(X),X])),u=new Map,x=[];let M=t?.host??!0,v=!1,w=!1,A=!1,R=0,I=!1;const E=new AbortController,S=(X,V,K)=>X.addEventListener(V,K,{signal:E.signal}),L=(X,V,K)=>`<button aria-label="${V}" title="${V}" data-control="${X}" class="square">${nn(K)}</button>`;p.innerHTML=`
    <div id="hurt"></div><div id="aim"></div><div id="hitnum"></div>
    <button id="vitals" data-do="bag" aria-label="Karakter ve çanta">
      <span id="profile">${pu(e)}<b id="lvl"></b></span>
      <span id="stats">
        <b id="playerName">${en(r)}</b>
        <span class="meter health"><i></i><em></em></span>
        <span class="meter food"><i></i></span>
        <span class="meter xp"><i></i></span>
      </span>
    </button>
    <div id="quickbar">
      ${Ln("bag","Çanta ve üretim (B)","Backpack")}${Ln("journal","Görevler (J)","ScrollText")}
      ${g?Ln("bosses","Boss çağır","Skull"):""}${i?Ln("chat","Sohbet (T)","MessageCircle"):""}
      ${Ln("menu","Oyun menüsü (Esc)","Pause")}
    </div>
    <button id="minimap" data-do="map" aria-label="Harita (M)"><canvas id="mini" width="200" height="200"></canvas></button>
    <div id="climate"></div><div id="marker"></div>
    <div id="boss" hidden><strong></strong><span class="meter"><i></i></span></div>
    <button id="objective" class="bare" data-do="journal"></button>
    <div id="hint"></div>
    <div id="slots"></div>
    <div id="touch"><div id="joystick"><i></i></div><div id="pad">
      ${L("hit","Vur veya kaz","Sword")}${L("place","Blok koy","Box")}${L("jump","Zıpla","ArrowUp")}${L("use","Konuş","Hand")}
      ${g?L("fly","Uçuş","Feather")+L("down","Alçal","ArrowDown"):""}
    </div></div>
    <button id="eat" hidden data-do="eat">${nn("Apple")} Kullan</button>`;const O=await h0(m,{mode:n,avatar:e,name:r,blocks:[...d.values()],host:M,online:i,onEvent:Et});(t?.snapshot||_?.snapshot)&&O.sync(t?.snapshot||_.snapshot),_?.position&&O.teleport(_.position.x,_.position.z);const q=_0({engine:O,players:u,p:h,mode:n,modal:s,close:o}),j=Jt("#mini"),Y=()=>h.belt[h.slot];let T=h.level;function F(){T!==h.level&&(Ee("Seviye "+h.level+" · Can ve tokluk yenilendi!"),T=h.level),O.setItem(Y()||"empty",Ko(h,e)),Jt("#lvl").textContent=h.level,Jt("#slots").innerHTML=h.belt.map((K,st)=>`<button aria-label="${je(K)}" title="${je(K)}" class="${st===h.slot?"selected":""}" data-do="slot:${st}"><small>${st+1}</small>${ba(K)}<b>${K&&(h.inv[K]>1||Ta[K])?g?"∞":h.inv[K]:""}</b></button>`).join(""),Jt("#eat").hidden=!In[Y()];const X=ni.findIndex((K,st)=>h.quests[st]!==void 0&&h.quests[st]!=="done"),V=ni[X];Jt("#objective").textContent=V?V.title+" · "+Math.min(Fr(h,X),V.need)+"/"+V.need:!g&&!Object.keys(h.quests).length?"Lina ile konuş":"",Jt("#objective").hidden=!Jt("#objective").textContent,D()}function D(){Jt(".health i").style.width=h.hp+"%",Jt(".health em").textContent=g?"Yaratıcı":Math.ceil(h.hp)+" / 100",Jt(".food i").style.width=h.hunger+"%",Jt(".xp i").style.width=100*h.xp/Zo(h)+"%"}function W(){O.setQuality(Nr.quality),O.setSensitivity(Nr.look/100),p.classList.toggle("mobile",Nr.touch),Jt("#touch").hidden=!Nr.touch}function P(){if(I||!O)return;const{x:X,z:V}=O.getState(),K={p:h,position:{x:X,z:V}};i&&!A&&!Un.saveProgress(t.code,K)&&Ee("Buluta ulaşılamadı. Cihaza kaydedildi."),mu(f,i?K:{...K,blocks:[...d.values()],snapshot:O.snapshot()})}function z(X){if(!In[X]||!h.inv[X])return;const[V,K]=In[X];if(h.hp>=100&&(!V||h.hunger>=100))return Ee("Canın ve tokluğun yeterli.");h.hp=Math.min(100,h.hp+K),h.hunger=Math.min(100,h.hunger+V),g||rr(h,X,-1),F(),Ee(je(X)+" kullandın.")}function et(){w=!0,s("death","Yenildin","Skull",`<p>Üssünde yeniden doğabilirsin. Eşyaların sende kalır. Bu seviyedeki deneyiminin %15’ini kaybedersin.</p>${ve("respawn","Üsse dön","House","gold")}${ve("quit","Ana menü","DoorOpen")}`,null)}function mt(X){w||g||Date.now()<R||A||(h.hp=Math.max(0,h.hp-Math.max(1,Math.round(X*(e===1?.75:1)*(h.inv.armor?.68:1)))),Jt("#hurt").animate([{opacity:1},{opacity:0}],450),h.hp===0&&et(),D())}function xt(X){h.kills[X.kind]=(h.kills[X.kind]||0)+1;const V=X.boss?210:25,K=X.boss?"crystal":X.kind==="spider"?"fiber":"apple";rr(h,K,X.boss?4:1),Ee(X.name+" yenildi · +"+V+" XP · "+je(K)),jo(h,V),F()}function Et(X,V){if(!I)switch(X){case"block":i?Un.send("block",V):d.set(mc(V),V);break;case"mine":g||(rr(h,V),V==="leaves"&&Math.random()<.28&&rr(h,"apple"),jo(h,2),Ee("+1 "+je(V),900),F());break;case"place":g||(rr(h,V,-1),F());break;case"damage":mt(V);break;case"use":In[Y()]&&z(Y());break;case"npc":!w&&!a()&&Lt(V);break;case"tip":Ee(V);break;case"hit":{xu();const K=Jt("#hitnum");K.textContent="−"+Math.round(V),K.animate([{opacity:1,transform:"translateY(0) scale(1.16)"},{opacity:0,transform:"translateY(-3em) scale(.88)"}],620),Jt("#aim").animate([{transform:"rotate(45deg) scale(1.7)"},{transform:"none"}],200);break}case"strike":Un.send("strike",V);break;case"kill":V.killer&&V.killer!==r?Un.send("kill",V):xt(V);break}}function $(){v=!0,O.pause(!0),Jt("#joystick i").style.transform=""}function nt(){v=!1,O.pause(!1),m.focus()}function vt(){if(w)return et();if(A)return It();s("menu","Oyun menüsü","Pause",`
      <div class="entry"><div>${vu[n]} · Sv. ${h.level}<small>${i?"Dünya "+en(t.code)+" · "+(u.size+1)+"/5 oyuncu":"Tek oyunculu · Otomatik kayıt"}</small></div>${i?Ln("copy","Kodu kopyala","Copy"):nn("Globe")}</div>
      ${ve("back","Devam et","Play","gold")}
      <div class="two">
        ${ve("map","Harita","Map")}${ve("home","Üsse dön","House")}
        ${ve("guide","Yardım","BookOpen")}${ve("settings","Ayarlar","Settings")}
      </div>
      ${ve("quit","Kaydet ve çık","LogOut")}`)}function Lt(X){const V=ni.findIndex((wt,Tt)=>wt.npc===X&&h.quests[Tt]!=="done"),K=ni[V],st=h.quests[V]!==void 0;s("npc",Qo[X],"UserRound",V<0?"<p>Yardımın için teşekkürler, gezgin. Geçit artık daha güvenli!</p>":`
      <h3>${K.title}</h3><p>${K.copy}</p>
      <div class="entry"><div>${st?"İlerleme · "+Math.min(Fr(h,V),K.need)+" / "+K.need:"Ödül · "+K.xp+" XP"}<small>${Object.entries(K.reward).map(([wt,Tt])=>Tt+" × "+je(wt)).join(" · ")}</small></div>${nn("Star")}</div>
      ${ve("quest:"+V,st?"Görevi tamamla":"Görevi kabul et","Check","gold",st&&Fr(h,V)<K.need)}`)}function At(){s("journal","Görevler","ScrollText",ni.map((X,V)=>{const K=h.quests[V]!==void 0,st=h.quests[V]==="done";return`<div class="entry"><div><strong>${X.title}</strong> · ${Qo[X.npc]}<small>${st?"Tamamlandı":K?X.copy+" ("+Math.min(X.need,Fr(h,V))+"/"+X.need+")":"Görev verenle konuş"} · ${X.xp} XP</small></div>${st?nn("CheckCheck"):Ln("track:"+X.npc,"Haritada işaretle","MapPin")}</div>`}).join(""))}let Ft="all";function te(X="items",V=!1){const K=V?Jt("#panel .body")?.scrollTop:0,st=`<div class="tabs">${ve("bag:items","Çanta","Backpack",X==="items"?"on":"")}${ve("bag:craft","Üret","Hammer",X==="craft"?"on":"")}${ve("bag:hero","Karakter","UserRound",X==="hero"?"on":"")}</div>`,wt=X==="items",Tt=wt?Object.keys(h.inv):Or.map(lt=>lt[0]),Mt=lt=>Ft==="all"||(Ft==="block"?Ta[lt]:Ft==="food"?In[lt]:gc[lt]&&!In[lt]),Ht=Object.entries({all:"Tümü",block:"Bloklar",gear:"Ekipman",food:"Yiyecek"}).map(([lt,yt])=>ve("filter:"+X+":"+lt,yt,"","chip "+(Ft===lt?"on":""))).join(""),N=`<div class="entry"><div>${en(r)} · ${Jo[e].name}<small>${Jo[e].trait}</small></div><b>Sv. ${h.level}</b></div>
      <div class="two"><div class="entry">Can<strong>${Math.ceil(h.hp)}</strong></div><div class="entry">Tokluk<strong>%${Math.round(h.hunger)}</strong></div>
      <div class="entry">Deneyim<strong>${h.xp}/${Zo(h)}</strong></div><div class="entry">Hasar<strong>${Ko(h,e)}</strong></div></div>
      <p>${h.inv.armor?"Demir zırhın gelen hasarı %32 azaltıyor. ":"Demir zırh üretirsen daha az hasar alırsın. "}${h.inv.crest?"Ay tılsımı canını yeniliyor.":"Ay tılsımı can yeniler."}</p>`,ht=X==="hero"?N:`<div class="row filters">${Ht}</div>
      <small>${wt?"Seçtiğin eşya "+(h.slot+1)+". yuvaya yerleşir. Yiyecek ve iksirler hemen kullanılır.":g?"Yaratıcı modda tüm eşyalar açık.":"Malzemeleri topla ve tarife dokun. Her üretim 8 XP verir."}</small>
      <div class="${wt?"items":"recipes"}">${Tt.map((lt,yt)=>{if(!Mt(lt))return"";if(wt)return ve("equip:"+lt,`${ba(lt)}<span>${je(lt)}</span><b>${g?"∞":"×"+h.inv[lt]}</b>`,null,Y()===lt?"chosen":"");const[ut,rt,Pt]=Or[yt];return ve("craft:"+yt,`${ba(ut)}<span><b>${je(ut)} ×${rt}</b><small>${Object.entries(Pt).map(([zt,ne])=>`<span class="${h.inv[zt]>=ne?"ok":"bad"}">${je(zt)} ${h.inv[zt]||0}/${ne}</span>`).join(" · ")}</small></span>`,null,"recipe",g||!Mu(h,Or[yt]))}).join("")||"<small>Bu grupta eşyan yok.</small>"}</div>`;s("bag",g?"Yaratıcı çanta":"Eşya ve üretim","Backpack",st+ht,o,!0),K&&(Jt("#panel .body").scrollTop=K)}function U(){g&&s("bosses","Boss çağır","Skull",`<div class="two">${Object.entries(yu).map(([X,V],K)=>ve("summon:"+X,V,["Skull","Crown","MountainSnow","Moon"][K],"choice")).join("")}</div>
      <h3>Günün saati</h3><div class="row">${ve("time:0.36","Sabah","Sun")}${ve("time:0.76","Gece","Moon")}</div>`)}function dt(){i&&(s("chat","Sohbet · "+en(t.code),"MessageCircle",`<div class="between"><small>${[r,...u.keys()].map(en).join(" · ")}</small>${Ln("copy","Kodu kopyala","Copy")}</div>
      <div id="messages"></div><form id="say"><div class="row"><input name="msg" required maxlength="180" placeholder="Mesaj yaz" aria-label="Mesaj" autocomplete="off"><button class="small gold" type="submit" aria-label="Gönder">${nn("Send")}</button></div></form>`),ft(),Jt("#say input").focus())}function ft(){const X=Jt("#messages");X&&(X.innerHTML=x.map(([V,K])=>`<div><strong>${en(V)}</strong> ${en(K)}</div>`).join("")||"<small>İlk mesajı sen yaz.</small>",X.scrollTop=X.scrollHeight)}function ct(X,V){x.push([X,V]),x.length>60&&x.shift(),a()==="chat"?ft():Ee(X+" · "+V)}function _t(X,V){X==="say"&&i&&V.msg.trim()&&Un.send("chat",V.msg.trim())&&(ct(r,V.msg.trim()),Jt("#say input").value="",Jt("#say input").focus())}function Ut(X,V,K){switch(X){case"bag":Ft="all",te(V);break;case"filter":Ft=K,te(V);break;case"menu":vt();break;case"map":q.open();break;case"journal":At();break;case"bosses":U();break;case"chat":dt();break;case"copy":return navigator.clipboard.writeText(t.code).then(()=>Ee("Dünya kodu kopyalandı.")).catch(()=>Ee(t.code));case"track":{const st=O.getState().entities.find(wt=>wt.kind==="npc"&&wt.id===V);st&&(h.waypoint={x:st.x,z:st.z,name:st.name}),q.open();break}case"summon":case"time":if(!g)return;M?X==="time"?O.setTime(Number(V)):O.summon(V):Un.send(X,X==="time"?Number(V):V),o();break;case"quest":{const st=_u(h,Number(V),g);st&&Ee(st==="accepted"?"Görev alındı · "+ni[V].title:"Görev tamamlandı · +"+ni[V].xp+" XP"),F(),o();break}case"craft":!g&&gu(h,Number(V))&&(Ee(je(Or[V][0])+" üretildi.",1400),F(),te("craft",!0));break;case"equip":if(In[V])z(V);else{if(["armor","crest"].includes(V))return te("hero");if(h.inv[V]){const st=h.belt.indexOf(V);st>=0&&(h.belt[st]=h.belt[h.slot]),h.belt[h.slot]=V,F(),Ee(je(V))}}o();break;case"slot":Number(V)===h.slot&&In[Y()]?z(Y()):(h.slot=Number(V),F(),Ee(je(Y()),800));break;case"eat":z(Y());break;case"respawn":w=!1,h.xp=Math.floor(h.xp*.85),h.hp=h.hunger=100,R=Date.now()+5e3,F();case"home":O.teleport(h.base.x,h.base.z),o();break;case"reconnect":return l()}}function ot(X){const V={KeyB:"bag",KeyI:"bag",KeyM:"map",KeyT:"chat",KeyJ:"journal",KeyG:"bosses",KeyP:"menu",KeyR:"eat"}[X.code];V&&Ut(V),/^Digit[1-6]$/.test(X.code)&&Ut("slot",X.code.slice(-1)-1)}function It(){s("lost","Bağlantı kesildi","Globe",`<p>${en(A)} · ${en(t.code)}</p>${ve("reconnect","Tekrar bağlan","RotateCw","gold")}${ve("quit","Ana menü","DoorOpen")}`,null)}function Gt(X,V,K){if(!I)switch(X){case"state":u.has(K)||Ee(K+" dünyaya katıldı."),u.set(K,{...V,name:K,id:K}),O.setPlayers([...u.values()]);break;case"leave":u.delete(V),O.setPlayers([...u.values()]),Ee(V+" ayrıldı.");break;case"host":M=V,O.setHost(V);break;case"chat":ct(K,V);break;case"snapshot":M||O.sync(V);break;case"block":O.remote("block",V);break;case"strike":O.remote("strike",{...V,from:K});break;case"summon":O.remote("summon",{kind:V,from:K});break;case"time":O.setTime(V);break;case"progressFailed":Ee("Bulut kaydı başarısız. Cihaz yedeği korundu.");break;case"kill":V.killer===r&&xt(V);break;case"disconnect":A=V||"Bağlantı kesildi",It();break}}let Yt="",C=0;function y(){if(I||A)return;const X=O.getState(),{x:V,y:K,z:st,pitch:wt,yaw:Tt,time:Mt,biome:Ht,boss:N,weather:ht,target:lt}=X;if(C++,i){const yt={x:vr(V),y:vr(K),z:vr(st),pitch:vr(wt),yaw:vr(Tt),avatar:e,level:h.level},ut=JSON.stringify(yt);(ut!==Yt||C%10===0)&&(Un.send("state",yt),Yt=ut),M&&C%2===0&&Un.send("snapshot",O.snapshot())}if(C%10===0&&!g&&!w&&(!v||i)&&(h.hunger=Math.max(0,h.hunger-(X.moving?.25:.13)),h.hunger?(h.hunger>72||h.inv.crest)&&(h.hp=Math.min(100,h.hp+(h.inv.crest?1.6:.6))):mt(2),D()),C%2===0){q.draw(j),Jt("#climate").textContent=Ht+" · "+v0(Mt)+(ht&&ht!=="Açık"?" · "+ht:"");const yt=h.waypoint;Jt("#marker").textContent=yt?yt.name+" · "+Math.round(Math.hypot(V-yt.x,st-yt.z))+" m":"",Jt("#hint").textContent=lt||"",g&&Jt('[data-control="fly"]').classList.toggle("selected",!!X.flying),Jt("#boss").hidden=!N,N&&(Jt("#boss strong").textContent=N.name+" · "+Math.ceil(N.hp),Jt("#boss i").style.width=N.hp/N.max*100+"%"),$o(N?"titan":"wilds")}}S(document,"pointerlockchange",()=>{!document.pointerLockElement&&!v&&!a()&&!I&&vt()}),S(m,"wheel",X=>{a()||(h.slot=(h.slot+(X.deltaY>0?1:5))%6,F())});let H;S(m,"pointerdown",X=>{X.pointerType!=="touch"||H||(m.setPointerCapture(X.pointerId),H={id:X.pointerId,x:X.clientX,y:X.clientY})}),S(m,"pointermove",X=>{H?.id===X.pointerId&&(O.input("look",[(X.clientX-H.x)*1.65,(X.clientY-H.y)*1.65]),H.x=X.clientX,H.y=X.clientY)}),S(m,"lostpointercapture",X=>{H?.id===X.pointerId&&(H=null)});const Q=Jt("#joystick");function it(X){if(!Q.hasPointerCapture(X.pointerId))return;const V=Q.getBoundingClientRect(),K=X.clientX-V.left-V.width/2,st=X.clientY-V.top-V.height/2,wt=V.width*.36,Tt=Math.max(wt,Math.hypot(K,st));Q.firstChild.style.transform=`translate(${wt*K/Tt}px,${wt*st/Tt}px)`,O.input("move",[K/Tt,-st/Tt])}S(Q,"pointerdown",X=>{Q.setPointerCapture(X.pointerId),it(X)}),S(Q,"pointermove",it),S(Q,"lostpointercapture",()=>{Q.firstChild.style.transform="",O.input("move",[0,0])});for(const X of p.querySelectorAll("[data-control]"))S(X,"pointerdown",V=>{V.preventDefault(),X.setPointerCapture(V.pointerId),O.input(X.dataset.control,!0)}),S(X,"lostpointercapture",()=>O.input(X.dataset.control,!1));const tt=setInterval(y,100),Ct=setInterval(P,8e3);function gt(){P(),I=!0,clearInterval(tt),clearInterval(Ct),E.abort(),O.destroy(),p.className=""}return h.hp<=0&&(h.hp=100,h.hunger=100,O.teleport(h.base.x,h.base.z)),W(),F(),y(),$o("wilds"),i&&Ee("Dünya kodu · "+t.code),{pause:$,resume:nt,menu:vt,keyboard:ot,action:Ut,submit:_t,receive:Gt,save:P,configure:W,destroy:gt}}export{M0 as enter};
