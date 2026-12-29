(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=`attached`,To=1e3,iu=1001,td=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=3200,mt=`srgb`,ht=`srgb-linear`,I=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,L(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new B,dn=new ln,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new V,pn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?I:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:I,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=bt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new B,Tn=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=iu,i=iu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=rn(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x-=Math.floor(e.x);break;case iu:e.x=e.x<0?0:1;break;case td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y-=Math.floor(e.y);break;case iu:e.y=e.y<0?0:1;break;case td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=iu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=iu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new B,or=new ir,sr=new B(0,0,0),cr=new B(1,1,1),lr=new B,ur=new B,dr=new B,fr=new ir,pr=new ln,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new B,vr=new ln,yr=new ir,br=new B,xr=new B,Sr=new B,Cr=new ln,wr=new B(1,0,0),Tr=new B(0,1,0),Er=new B(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new mr,r=new ln,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new V}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new B(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=ui[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return hn.workingToColorSpace(mi.copy(this),e),Math.round(an(mi.r*255,0,255))*65536+Math.round(an(mi.g*255,0,255))*256+Math.round(an(mi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=mt){hn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=on(di.h,fi.h,t),r=on(di.s,fi.s,t),i=on(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new H;H.NAMES=ui;var hi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new En,ta=new En,na=new En,ra=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new B,new B,new B,new B,new B,new B,new B,new B],oa=new B,sa=new ia,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=new B,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new B,xa=new z,Sa=0,Ca=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new B,no=new B,ro=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new ir,oo=new oi,so=new B,co=new ia,lo=new ia,uo=new B,fo=new B,po=new B,mo=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ea(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new B,go=new B,_o=new V,vo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new B,So=new B,Co=new B,wo=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new ir,ts=new t,ns=new ro,rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new B,us=new z,ds=new z,fs=new z,ps=new En,ms=new En,hs=new B,gs=new B,_s=class extends oi{constructor(e=new mo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new B;ra.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new z().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new z().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new B().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ra.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=new En,bs=new En,xs=new En,Ss=new En,Cs=new En,ws=new B,Ts=new ro,Es=new ir,ec=new t,tc=class extends _s{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=rr,this.bindMatrix=new ir,this.bindMatrixInverse=new ir,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingBox.expandByPoint(ws)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingSphere.expandByPoint(ws)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(r),e.ray.intersectsSphere(Ts)!==!1&&(Es.copy(r).invert(),ec.copy(e.ray).applyMatrix4(Es),this.boundingBox===null||ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ec))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Cs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Cs),n.x=Cs.x,n.y=Cs.y,n.z=Cs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new En,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bs.fromBufferAttribute(r.attributes.skinIndex,e),xs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xs.getComponent(e);if(r!==0){let i=bs.getComponent(e);Ss.copy(ys).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Ss,r)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},nc=class extends oi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},rc=class extends Tn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new ir,ac=new ir,oc=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ir)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ir;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ac;ic.multiplyMatrices(i,t[r]),ic.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new nc),this.bones.push(i),this.boneInverses.push(new ir().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},sc=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new ir,lc=new ir,uc=[],dc=new ia,fc=new ir,pc=new _s,mc=new ro,hc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),dc.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),mc.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pc.geometry=this.geometry,pc.material=this.material,pc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(n),e.ray.intersectsSphere(mc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cc),lc.multiplyMatrices(n,cc),pc.matrixWorld=lc,pc.raycast(e,uc);for(let e=0,n=uc.length;e<n;e++){let n=uc[e];n.instanceId=i,n.object=this,t.push(n)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gc=new ro,_c=new z(.5,.5),vc=new B,yc=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new ir,xc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yc),n[e].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sc=class extends bo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cc=new B,wc=new B,Tc=new ir,Ec=new t,el=new ro,tl=new B,nl=new B,rl=class extends oi{constructor(e=new mo,t=new Sc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cc.fromBufferAttribute(t,e-1),wc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cc.distanceTo(wc);e.setAttribute(`lineDistance`,new Ea(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=il(this,e,Ec,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=il(this,e,Ec,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=il(this,e,Ec,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=il(this,e,Ec,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function il(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cc.fromBufferAttribute(s,i),wc.fromBufferAttribute(s,a),n.distanceSqToSegment(Cc,wc,tl,nl)>r)return;tl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(tl);if(!(c<t.near||c>t.far))return{distance:c,point:nl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var al=new B,ol=new B,sl=class extends rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+al.distanceTo(ol);e.setAttribute(`lineDistance`,new Ea(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},cl=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ll=new ir,ul=new t,dl=new ro,fl=new B,pl=class extends oi{constructor(e=new mo,t=new cl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),dl.radius+=i,e.ray.intersectsSphere(dl)===!1)return;ll.copy(r).invert(),ul.copy(e.ray).applyMatrix4(ll);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fl.fromBufferAttribute(l,n),ml(fl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fl.fromBufferAttribute(l,a),ml(fl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=ul.distanceSqToPoint(e);if(s<n){let n=new B;ul.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hl=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends Tn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_l=class extends gl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vl=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yl=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ea(c,3)),this.setAttribute(`normal`,new Ea(l,3)),this.setAttribute(`uv`,new Ea(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bl=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ea(a,3)),this.setAttribute(`normal`,new Ea(o,3)),this.setAttribute(`uv`,new Ea(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xl=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Ea(i,3)),this.setAttribute(`normal`,new Ea(i.slice(),3)),this.setAttribute(`uv`,new Ea(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sl=new B,Cl=new B,wl=new B,Tl=new ra,El=class extends mo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(tn*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=Tl;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),Tl.getNormal(wl),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=Tl[s[e]],d=Tl[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(wl.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:wl.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;Sl.fromBufferAttribute(i,t),Cl.fromBufferAttribute(i,n),u.push(Sl.x,Sl.y,Sl.z),u.push(Cl.x,Cl.y,Cl.z)}this.setAttribute(`position`,new Ea(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},eu=class e extends xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tu=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nu=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ru(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(au(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(au(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=ru(e[n]);for(let e in r)t[e]=r[e]}return t}function au(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var su={clone:ru,merge:n},cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,uu=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ru(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},du=class extends uu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fu=class extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pu=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mu=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _u=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vu=class extends _u{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xu=class extends _u{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wu(n,t,g,y,r);i[p]=Su(x,o,_,b,m)}return i}};function Su(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Su(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hu(t,this.TimeBufferType),this.values=hu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hu(e.times,Array),values:hu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gu(e.settings)&&(n.settings={inTangents:hu(e.settings.inTangents,Array),outTangents:hu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gu(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tu.prototype.ValueTypeName=``,Tu.prototype.TimeBufferType=Float32Array,Tu.prototype.ValueBufferType=Float32Array,Tu.prototype.DefaultInterpolation=lt;var r=class extends Tu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ct,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`color`;var rd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};rd.prototype.ValueTypeName=`number`;var id=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},ad=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}};ad.prototype.ValueTypeName=`quaternion`,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends Tu{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`string`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=ct,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`vector`;var cd=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ld=class extends cd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ud=new ir,dd=new B,fd=new B,pd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},md=new B,hd=new ln,gd=new B,_d=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(md,hd,gd),gd.x===1&&gd.y===1&&gd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(md,hd,gd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vd=new B,yd=new z,bd=new z,xd=class extends _d{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vd.x,vd.y).multiplyScalar(-e/vd.z),vd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vd.x,vd.y).multiplyScalar(-e/vd.z)}getViewSize(e,t){return this.getViewBounds(e,yd,bd),t.subVectors(bd,yd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends pd{constructor(){super(new xd(90,1,.5,500)),this.isPointLightShadow=!0}},Cd=class extends cd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wd=class extends _d{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends pd{constructor(){super(new wd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ed=class extends cd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ef=-90,tf=1,nf=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xd(ef,tf,e,t);r.layers=this.layers,this.add(r);let i=new xd(ef,tf,e,t);i.layers=this.layers,this.add(i);let a=new xd(ef,tf,e,t);a.layers=this.layers,this.add(a);let o=new xd(ef,tf,e,t);o.layers=this.layers,this.add(o);let s=new xd(ef,tf,e,t);s.layers=this.layers,this.add(s);let c=new xd(ef,tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rf=class extends xd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=[`__proto__`,`constructor`,`prototype`],pf=class{constructor(e,t,n){let r=n||mf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ff.includes(r)||ff.includes(n.objectIndex)||ff.includes(i)||ff.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hf(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mf.Composite=pf,mf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mf.prototype.GetterByBindingType=[mf.prototype._getValue_direct,mf.prototype._getValue_array,mf.prototype._getValue_arrayElement,mf.prototype._getValue_toArray],mf.prototype.SetterByBindingTypeAndVersioning=[[mf.prototype._setValue_direct,mf.prototype._setValue_direct_setNeedsUpdate,mf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_array,mf.prototype._setValue_array_setNeedsUpdate,mf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_arrayElement,mf.prototype._setValue_arrayElement_setNeedsUpdate,mf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_fromArray,mf.prototype._setValue_fromArray_setNeedsUpdate,mf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _f(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},vf=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yl(5,5,5),i=new uu({name:`CubemapFromEquirect`,uniforms:ru(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nf(1,10,null),this._boxMesh=new _s(new yl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bf(e,t,n){return new vf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ht,depthBuffer:n})}function xf(e,t,n){return new uu({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sf(e){return xf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cf(e){return xf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wf=256,Tf=256,Ef=512,ep=class{constructor(e){this._cubeMapGenerator=new yf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),wf),o=Math.min(2*a,Tf),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bf(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),Tf),Ef);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},tp={basic:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:n([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:n([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:n([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:n([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:n([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:n([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:n([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:n([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};tp.physical={uniforms:n([tp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var np={r:0,b:0,g:0},rp=new ir,ip=new V;ip.set(-1,0,0,0,1,0,0,0,1);function ap(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(np,ou(e)),n.buffers.color.setClear(np.r,np.g,np.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new yl(1,1,1),new uu({name:`BackgroundCubeMaterial`,uniforms:ru(tp.backgroundCube.uniforms),vertexShader:tp.backgroundCube.vertexShader,fragmentShader:tp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ip),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new tu(2,2),new uu({name:`BackgroundMaterial`,uniforms:ru(tp.background.uniforms),vertexShader:tp.background.vertexShader,fragmentShader:tp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function op(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var up=256,dp=3,fp=20,pp=256,mp=16,hp=3,gp=new B,_p=new H,vp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_p));let h=new nf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-dp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`),this._integrationMaterial=xf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function wp(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new nr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ep={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function em(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ea([0,2,0,0,2,0],2));let d=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new wd(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ep[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var tm=new Tn,nm=new gl(1,1),rm=new _l(1),im=new nr,am=new e,om=new hl,sm=[],cm=[],lm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function fm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sm[i];if(a===void 0&&(a=new Float32Array(i),sm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hm(e,t){let n=cm[t];n===void 0&&(n=new Int32Array(t),cm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2fv(this.addr,t),mm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pm(n,t))return;e.uniform3fv(this.addr,t),mm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4fv(this.addr,t),mm(n,t)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;dm.set(r),e.uniformMatrix2fv(this.addr,!1,dm),mm(n,r)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;um.set(r),e.uniformMatrix3fv(this.addr,!1,um),mm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;lm.set(r),e.uniformMatrix4fv(this.addr,!1,lm),mm(n,r)}}function Cm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2iv(this.addr,t),mm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3iv(this.addr,t),mm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4iv(this.addr,t),mm(n,t)}}function eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2uiv(this.addr,t),mm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3uiv(this.addr,t),mm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4uiv(this.addr,t),mm(n,t)}}function ih(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm,n.setTexture2D(t||a,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||am,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om,n.setTextureCube(t||a,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||im,i)}function lh(e,t){e.uniform1fv(this.addr,t)}function uh(e,t){let n=fm(t,this.size,2);e.uniform2fv(this.addr,n)}function dh(e,t){let n=fm(t,this.size,3);e.uniform3fv(this.addr,n)}function fh(e,t){let n=fm(t,this.size,4);e.uniform4fv(this.addr,n)}function ph(e,t){let n=fm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mh(e,t){let n=fm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hh(e,t){let n=fm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gh(e,t){e.uniform1iv(this.addr,t)}function _h(e,t){e.uniform2iv(this.addr,t)}function vh(e,t){e.uniform3iv(this.addr,t)}function yh(e,t){e.uniform4iv(this.addr,t)}function bh(e,t){e.uniform1uiv(this.addr,t)}function xh(e,t){e.uniform2uiv(this.addr,t)}function Sh(e,t){e.uniform3uiv(this.addr,t)}function Ch(e,t){e.uniform4uiv(this.addr,t)}function wh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||am,a[e])}function Eh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||im,a[e])}var tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return bm;case 35675:return xm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return eh;case 36294:return th;case 36295:return nh;case 36296:return rh;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return oh;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return ch}}(t.type)}},ng=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lh;case 35664:return uh;case 35665:return dh;case 35666:return fh;case 35674:return ph;case 35675:return mh;case 35676:return hh;case 5124:case 35670:return gh;case 35667:case 35671:return _h;case 35668:case 35672:return vh;case 35669:case 35673:return yh;case 5125:return bh;case 36294:return xh;case 36295:return Sh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return wh;case 35679:case 36299:case 36307:return Th;case 35680:case 36300:case 36308:case 36293:return Eh;case 36289:case 36303:case 36311:case 36292:return eg}}(t.type)}},rg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ig=/(\w+)(\])?(\[|\.)?/g;function ag(e,t){e.seq.push(t),e.map[t.id]=t}function og(e,t,n){let r=e.name,i=r.length;for(ig.lastIndex=0;;){let a=ig.exec(r),o=ig.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ag(n,l===void 0?new tg(s,e,t):new ng(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rg(s),ag(n,e)),n=e}}}var sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);og(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lg=37297,ug=0,dg=new V;function fg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var pg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mg=new B;function hg(e){return e!==``}function gg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yg(e){return e.replace(vg,bg)}function bg(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yg(n)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(e){return e.replace(xg,Cg)}function Cg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Eg={302:`ENVMAP_MODE_REFRACTION`},e_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Tg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(g+=`
`)):(h=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hg).join(`
`),g=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pg[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(dg,hn.workingColorSpace,e);let t=`mat3( ${dg.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case I:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(mg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mg.x.toFixed(4)}, ${mg.y.toFixed(4)}, ${mg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hg).join(`
`)),o=yg(o),o=gg(o,n),o=_g(o,n),s=yg(s),s=gg(s,n),s=_g(s,n),o=Sg(o),s=Sg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cg(i,i.VERTEX_SHADER,v),x=cg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fg(i,b,`vertex`),n=fg(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n_=0,r_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i_(e),t.set(e,n)),n}},i_=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function a_(e,t,n,r,i,a){let o=new hr,s=new r_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tp[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tp[t];n=su.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s_),r.length>1&&r.sort(t||c_),i.length>1&&i.sort(t||c_)}}}function u_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l_,e.set(t,[i])):n>=r.length?(i=new l_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var f_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m_(e){let t=new d_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h_(e){let t=new m_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h_(e),t.set(n,[a])):r>=i.length?(a=new h_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,y_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],b_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],x_=new ir,S_=new B,C_=new B;function w_(e,t,n){let r=new yc,a=new z,o=new z,c=new En,l=new pu,u=new mu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new uu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:__,fragmentShader:v_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _s(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new gl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new vf(a.x),p.map.depthTexture=new _l(a.x,h)):(p.map=new tr(a.x,a.y),p.map.depthTexture=new gl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S_.setFromMatrixPosition(d.matrixWorld),e.position.copy(S_),C_.copy(e.position),C_.add(y_[t]),e.up.copy(b_[t]),e.lookAt(C_),e.updateMatrixWorld(),n.makeTranslation(-S_.x,-S_.y,-S_.z),x_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(x_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T_(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new En().fromArray(ne),N=new En().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E_(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new z,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):bt(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?I:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[To]:e.REPEAT,[iu]:e.CLAMP_TO_EDGE,[td]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=hf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=hf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function e1(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new uu({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new tu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i1=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new r1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new z,O=null,k=null,A=new xd;A.viewport=new En;let te=new xd;te.viewport=new En;let j=[A,te],M=new rf,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new gl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new gf;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new xd,o.layers.enable(n),o.viewport=new En,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},a1=new ir,o1=new V;o1.set(-1,0,0,0,1,0,0,0,1);function s1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ou(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u1=null,d1=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new En,ge=new En,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new En(0,0,be,xe),Ee=new En(0,0,be,xe),et=!1,tt=new yc,nt=new xc,rt=!1,it=!1,at=new ir,ot=new B,st=new En,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,z,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,V,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new bp(P),ft.init(),cn=new e1(P,ft),pt=new cp(P,ft,e,cn),F=new T_(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new Cp(P),I=new o_,gt=new E_(P,ft,F,I,pt,cn,ht),_t=new yp(N),vt=new _f(P),z=new op(P,vt),xt=new xp(P,vt,ht,z),Ct=new Tp(P,xt,vt,z,ht),an=new wp(P,pt,gt),tn=new lp(I),wt=new a_(N,_t,ft,pt,z,tn),Tt=new s1(N,I),Et=new u_,en=new g_(ft),rn=new ap(N,_t,F,Ct,S,c),nn=new w_(N,Ct,pt),ln=new c1(P,ht,pt,F),on=new sp(P,ft,ht),sn=new Sp(P,ft,ht),ht.programs=wt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=ht}C!==1009&&(ie=new em(C,t.width,t.height,o,r,i));let dn=new i1(N,P);function V(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ae=!0}function fn(){St(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function gn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),Ct.dispose(),xt.dispose(),z.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):nr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(u1===null&&(u1=new rc(l1,16,16,k,_),u1.name=`DFG_LUT`,u1.minFilter=s,u1.magFilter=s,u1.wrapS=iu,u1.wrapT=iu,u1.generateMipmaps=!1,u1.needsUpdate=!0),u1)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}sg.upload(P,rr(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sg.upload(P,rr(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;z.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new gf;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=Ct.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,yt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),Sn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),z.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),z.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}},f1=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,p1=`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float thr; void main(){ vec3 c = texture2D(t,vUv).rgb*0.25; c += (texture2D(t,vUv+px*vec2(1.,1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,-1.)).rgb)*0.125; c += (texture2D(t,vUv+px*vec2(2.,0.)).rgb+texture2D(t,vUv+px*vec2(-2.,0.)).rgb+texture2D(t,vUv+px*vec2(0.,2.)).rgb+texture2D(t,vUv+px*vec2(0.,-2.)).rgb)*0.0625; if(thr>0.0){ c = min(c, vec3(14.0)); float l = max(c.r,max(c.g,c.b)); c *= smoothstep(thr*0.75, thr*1.7, l); } gl_FragColor = vec4(c,1.0); }`,m1=`varying vec2 vUv; uniform sampler2D t; uniform sampler2D base; uniform vec2 px; uniform float mixb; void main(){ vec3 c = texture2D(t,vUv).rgb*0.25; c += (texture2D(t,vUv+px*vec2(1.,0.)).rgb+texture2D(t,vUv+px*vec2(-1.,0.)).rgb+texture2D(t,vUv+px*vec2(0.,1.)).rgb+texture2D(t,vUv+px*vec2(0.,-1.)).rgb)*0.125; c += (texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb)*0.0625; gl_FragColor = vec4(texture2D(base,vUv).rgb + c*mixb,1.0); }`,h1=`
varying vec2 vUv; uniform sampler2D tS, tD, tB, tF, tSnap; uniform vec2 uR, uOut; uniform float uTime, uStep, uNear, uFar, uFocus, uFocR;
uniform float uPxl, uLev, uDit, uOutl, uInk, uPaper, uBloom, uExp, uSat, uCon, uVig, uCa, uScan, uGrain, uDof, uBars, uTone;
uniform float uWipe, uWK, uHurt, uFlash, uIris, uAsp; uniform vec2 uWC; uniform vec3 uWCol, uTint; uniform float uDanger;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float bay(vec2 p){ ivec2 q=ivec2(mod(p,4.0)); int i=q.x+q.y*4; float m[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[i]+0.5)/16.0-0.5; }
float ld(vec2 uv){ float z = texture2D(tD,uv).x; return uNear*uFar/(uFar - z*(uFar-uNear)); }
vec3 aces(vec3 x){ x*=0.72; return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
vec3 scene(vec2 uv){
  if (uInk > 0.5) uv += (vec2(vn(uv*vec2(uAsp,1.)*34.0+uStep*3.7), vn(uv*vec2(uAsp,1.)*34.0+9.0+uStep*5.1))-0.5)*0.0042;
  vec2 suv = uv; if (uPxl > 0.5) suv = (floor(uv*uR)+0.5)/uR;
  vec3 c; if (uCa > 0.0) { vec2 o = (suv-0.5)*0.0045*uCa*dot(suv-0.5,suv-0.5)*4.0; c = vec3(texture2D(tS,suv+o).r, texture2D(tS,suv).g, texture2D(tS,suv-o).b); } else c = texture2D(tS,suv).rgb;
  float d0 = ld(suv);
  if (uDof > 0.0) { float coc = clamp((abs(d0-uFocus)-uFocR)/(uFocR*3.2),0.0,1.0); if (d0 < uFocus) coc = clamp((uFocus-uFocR*1.1-d0)/(uFocR*1.1),0.0,1.0); c = mix(c, texture2D(tF,suv).rgb, coc*uDof); }
  if (uOutl > 0.0) { vec2 o = (uPxl>0.5 ? 1.0 : (uInk>0.5 ? max(1.0,uOut.y/620.0) : 1.2))/uR; float a=ld(suv+vec2(o.x,0.)),b=ld(suv-vec2(o.x,0.)),e=ld(suv+vec2(0.,o.y)),f=ld(suv-vec2(0.,o.y)); float k = max(abs(a+b-2.0*d0), abs(e+f-2.0*d0)); float far = 1.0-smoothstep(uFocus+26.0,uFocus+90.0,d0); float ed = smoothstep(0.22,0.6,k)*far; if (uPxl>0.5) ed *= step(d0, min(min(a,b),min(e,f))+0.05); c = mix(c, uInk>0.5 ? vec3(0.02,0.022,0.035) : c*0.18, ed*uOutl); }
  c += texture2D(tB,uv).rgb*uBloom*0.55; c *= uExp; 
  c = uTone > 0.5 ? aces(c) : clamp(c,0.0,1.0);
  float l = dot(c,vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l),c,uSat); c = pow(max(c,0.0),vec3(1.0/2.2)); c = (c-0.5)*uCon+0.5; c *= uTint;
  if (uLev > 0.0) { vec2 p = floor(uv*uR); c += bay(p)*uDit/uLev; c = floor(clamp(c,0.,1.)*uLev+0.5)/uLev; }
  if (uPaper > 0.0) { vec2 p = uv*uOut; float g = vn(p*0.9)*0.35+vn(p*0.45+4.0)*0.3+vn(p*0.02+9.0)*0.35; c *= 1.0-uPaper*0.075*(1.0-g)*1.6; float fb = vn(vec2(p.x*0.03,p.y*0.9))*0.04; c -= fb*uPaper; }
  if (uScan > 0.0) { float s = uPxl>0.5 ? sin(fract(uv.y*uR.y)*3.14159) : 0.5+0.5*sin(uv.y*uOut.y*1.6); c *= 1.0-uScan*0.32*(1.0-s); }
  return c;
}
void main(){
  vec2 uv = vUv; vec3 c = scene(uv);
  float v = length((uv-0.5)*vec2(1.0,0.9)); c *= 1.0-uVig*smoothstep(0.32,0.82,v); if (uGrain>0.0) c += (h(uv*uOut*0.5+uTime)-0.5)*0.09*uGrain;
  if (uDanger > 0.0) { float e = smoothstep(0.25,0.85,v*1.15+0.08*sin(uTime*7.0)); c = mix(c, vec3(0.75,0.02,0.04), e*uDanger*0.6); }
  c = mix(c, vec3(1.0,0.12,0.18), uHurt*0.35*smoothstep(0.1,0.7,v)); c += uFlash;
  if (uBars > 0.0) { float b = step(uBars, uv.y)*step(uv.y, 1.0-uBars); c *= b; }
  if (uWipe < 1.0) {
    vec2 q = (uv-uWC)*vec2(uAsp,1.0); float r = length(q); float R = uWipe*uWipe*2.6*(0.6+0.4*uWipe) ; int K = int(uWK+0.5); float m; float ring = 0.0; vec2 su = uv;
    if (K==1) { vec2 g = floor(uv*vec2(uAsp,1.0)*22.0); float n = h(g); float e = length((g+0.5)/22.0-uWC*vec2(uAsp,1.0)); m = step(e+n*0.38, R); ring = step(abs(e+n*0.38-R),0.05); }
    else if (K==2) { vec2 p = uv*vec2(uAsp,1.0)*6.5; vec2 ip=floor(p); float bd=9.0; vec2 bi=vec2(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=ip+vec2(i,j); vec2 cc=o+vec2(h(o),h(o+5.2)); float dd=dot(p-cc,p-cc); if(dd<bd){bd=dd;bi=o;} } float n=h(bi+1.3); float e=length((bi+0.5)/6.5-uWC*vec2(uAsp,1.0))+n*0.3; float k=clamp((R-e)*3.0,0.0,1.0); m=step(0.999,k); su = uv + (vec2(h(bi+2.0),h(bi+3.0))-0.5)*k*0.35 + vec2(0.0,k*k*0.25); ring = (k>0.0&&k<0.999)?0.35*k:0.0; }
    else if (K==3) { float e = uv.x*0.82+uv.y*0.18 + (vn(vec2(uv.y*16.0,3.0))-0.5)*0.05+(vn(vec2(uv.y*70.0,3.0))-0.5)*0.018; float k = uWipe*1.25-0.1; m = step(e,k); ring = smoothstep(0.022,0.0,abs(e-k)); }
    else if (K==4) { float ln = floor(uv.y*46.0); float n = h(vec2(ln,floor(uTime*20.0))); m = step(h(vec2(ln,1.0))*0.75+abs(uv.x-uWC.x)*0.25, uWipe); su.x += (n-0.5)*0.16*(1.0-m); ring = (1.0-m)*step(0.86,n)*0.5; }
    else { float w = 0.03*sin(atan(q.y,q.x)*8.0+uTime*9.0); m = smoothstep(R+0.004,R-0.004,r+w*0.6); ring = smoothstep(0.075,0.0,abs(r+w*0.6-R)); su = uv + normalize(q+1e-4)*0.03*smoothstep(0.22,0.0,abs(r-R))*(1.0-m); }
    vec3 old = texture2D(tSnap, su).rgb; c = mix(old, c, m) + uWCol*ring*1.15;
  }
  if (uIris < 1.0) { float r = length((uv-uWC)*vec2(uAsp,1.0)); float R = uIris*uIris*2.2; c *= smoothstep(R+0.004,R-0.004,r); c += uWCol*smoothstep(0.03,0.0,abs(r-R))*step(0.002,uIris)*0.8; }
  gl_FragColor = vec4(c,1.0);
}`,g1=class{r;rt;snap;b=[];u=[];f=[];q=new _s(new tu(2,2));s=new gi;c=new wd(-1,1,1,-1,0,1);down;up;comp;W=1;H=1;sw=1;sh=1;bloomOn=!0;dofOn=!0;samples=4;key=``;constructor(e){this.r=e;let t=(e,t)=>new uu({vertexShader:f1,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.down=t(p1,{t:{value:null},px:{value:new z},thr:{value:0}}),this.up=t(m1,{t:{value:null},base:{value:null},px:{value:new z},mixb:{value:1}});let n={};for(let e of`uTime uStep uNear uFar uFocus uFocR uPxl uLev uDit uOutl uInk uPaper uBloom uExp uSat uCon uVig uCa uScan uGrain uDof uBars uTone uWK uHurt uFlash uAsp uDanger`.split(` `))n[e]={value:0};Object.assign(n,{tS:{value:null},tD:{value:null},tB:{value:null},tF:{value:null},tSnap:{value:null},uR:{value:new z},uOut:{value:new z},uWipe:{value:1},uIris:{value:1},uWC:{value:new z(.5,.5)},uWCol:{value:new H(1,1,1)},uTint:{value:new H(1,1,1)}}),this.comp=t(h1,n),this.snap=new tr(4,4,{depthBuffer:!1}),this.q.frustumCulled=!1,this.s.add(this.q)}setStyle(e){let t=e.post,n=this.comp.uniforms;n.uPxl.value=+(t.px>0),n.uLev.value=t.levels,n.uDit.value=t.dither,n.uOutl.value=t.outline,n.uInk.value=t.ink,n.uPaper.value=t.paper,n.uExp.value=t.exposure,n.uSat.value=t.sat,n.uCon.value=t.con,n.uVig.value=t.vig,n.uCa.value=t.ca,n.uScan.value=t.scan,n.uGrain.value=t.grain,n.uBars.value=t.bars,n.uTone.value=e.shade===`unlit`||e.shade===`toon`?0:1,this.style=e}style;size(e,t,n){let r=this.style.post.px,a=e/t,o=r?Math.round(a<1?r*1.35:r):Math.max(2,Math.round(t*n)),c=Math.max(2,Math.round(o*a)),l=r?0:this.samples,u=[e,t,c,o,l,this.bloomOn,this.dofOn].join();if(u===this.key)return;this.key=u,this.W=e,this.H=t,this.sw=c,this.sh=o,this.rt?.depthTexture?.dispose(),this.rt?.dispose(),[...this.b,...this.u,...this.f].forEach(e=>e.dispose()),this.b=[],this.u=[],this.f=[];let d=r?i:s;this.rt=new tr(c,o,{type:_,samples:l,minFilter:d,magFilter:d}),this.rt.depthTexture=new gl(c,o,h);let f=(e,t)=>new tr(Math.max(2,Math.round(e)),Math.max(2,Math.round(t)),{type:_,depthBuffer:!1});if(this.bloomOn){let e=Math.min(t,720),n=e*a;for(let t=1;t<=5;t++)this.b.push(f(n/2**t,e/2**t));for(let t=1;t<=4;t++)this.u.push(f(n/2**t,e/2**t))}this.dofOn&&this.f.push(f(c/2,o/2),f(c/4,o/4),f(c/2,o/2)),this.snap.setSize(Math.min(e,1280),Math.round(Math.min(e,1280)/a))}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.c)}dn(e,t,n,r,i=0){let a=this.down.uniforms;a.t.value=e,a.px.value.set(1/t,1/n),a.thr.value=i,this.pass(this.down,r)}run(e,t,n,r,i=!1){let a=this.comp.uniforms,o=this.style.post;if(!i){if(this.bloomOn&&o.bloom>0){this.dn(this.rt.texture,this.sw,this.sh,this.b[0],.95);for(let e=1;e<5;e++)this.dn(this.b[e-1].texture,this.b[e-1].width,this.b[e-1].height,this.b[e]);let e=this.b[4];for(let t=3;t>=0;t--){let n=this.up.uniforms;n.t.value=e.texture,n.base.value=this.b[t].texture,n.px.value.set(1/e.width,1/e.height),n.mixb.value=.9,this.pass(this.up,this.u[t]),e=this.u[t]}}this.dofOn&&o.dof>0&&(this.dn(this.rt.texture,this.sw,this.sh,this.f[0]),this.dn(this.f[0].texture,this.f[0].width,this.f[0].height,this.f[1]),this.dn(this.f[1].texture,this.f[1].width*.8,this.f[1].height*.8,this.f[2]))}a.tS.value=this.rt.texture,a.tD.value=this.rt.depthTexture,a.tB.value=this.bloomOn?this.u[0].texture:null,a.tF.value=this.dofOn?this.f[2].texture:null,a.tSnap.value=i?null:this.snap.texture,a.uBloom.value=this.bloomOn?o.bloom:0,a.uDof.value=this.dofOn?o.dof:0,a.uR.value.set(this.sw,this.sh),a.uOut.value.set(this.W,this.H),a.uTime.value=t%1e3,a.uStep.value=Math.floor(t*6)%64,a.uNear.value=e.near,a.uFar.value=e.far,a.uFocus.value=n,a.uFocR.value=r,a.uAsp.value=this.W/this.H;let s=a.uWipe.value;i&&(a.uWipe.value=1),this.pass(this.comp,i?this.snap:null),i&&(a.uWipe.value=s)}},_1={uTime:{value:0},uStep:{value:0},uAbyss:{value:new H(659504)},uAbyssY:{value:new z(-6,-26)},uRes:{value:new z(640,360)},uSunDir:{value:new B(.4,.8,.45)},uSunCol:{value:new H(1,1,1)},uAmb:{value:new H(.5,.5,.6)},uRim:{value:new H(.6,.8,1)},uRimPow:{value:.25},uDissolve:{value:0},uPulse:{value:0},uHero:{value:new B},uNoise:{value:null},uEat:{value:new En(0,0,0,0)},uEatCol:{value:new H(1,.2,.6)}},v1=null;function y1(){if(v1)return v1;let e=new Float32Array(16384),t=new Float32Array(16384),n=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},r=(e,t,r,i)=>{let a=Math.floor(e*r),o=Math.floor(t*r),s=e*r-a,c=t*r-o,l=(e,t)=>n((e%r+r)%r+(t%r+r)%r*57+i*1009),u=e=>e*e*(3-2*e),d=u(s),f=u(c);return(l(a,o)*(1-d)+l(a+1,o)*d)*(1-f)+(l(a,o+1)*(1-d)+l(a+1,o+1)*d)*f};for(let n=0;n<128;n++)for(let i=0;i<128;i++){let a=i/128,o=n/128,s=r(a,o,4,1)*5+r(a,o,8,2)*1.6;e[i+n*128]=Math.sin((s+r(a,o,2,3)*3)*9)*.35*r(a,o,4,7)+r(a,o,8,4)*.9+r(a,o,32,5)*.12,t[i+n*128]=r(a,o,4,8)*.5+r(a,o,8,9)*.28+r(a,o,16,10)*.15+r(a,o,32,11)*.09}let i=new Uint8Array(65536),a=e=>(e%128+128)%128;for(let n=0;n<128;n++)for(let r=0;r<128;r++){let o=(r+n*128)*4,s=(t,n)=>e[a(t)+a(n)*128],c=(e,n)=>t[a(e)+a(n)*128];i[o]=128+Math.max(-127,Math.min(127,(s(r-1,n)-s(r+1,n))*420)),i[o+1]=128+Math.max(-127,Math.min(127,(s(r,n-1)-s(r,n+1))*420)),i[o+2]=128+Math.max(-127,Math.min(127,(c(r-1,n)-c(r+1,n))*700)),i[o+3]=255*Math.min(1,t[r+n*128])}return v1=new rc(i,128,128),v1.wrapS=v1.wrapT=To,v1.magFilter=s,v1.minFilter=l,v1.generateMipmaps=!0,v1.needsUpdate=!0,_1.uNoise.value=v1,v1}var b1=new Map;function x1(e,t={}){let n=[e.id,+!!t.block,t.tiles?.uuid??``,+!!t.transparent,t.opacity??1,+!!t.hologram,t.side??0,+!!t.solid,+!!t.boss].join(`|`);if(!t.phase&&b1.has(n))return b1.get(n);y1();let r=new fu({vertexColors:!0,roughness:e.rough,metalness:0,envMapIntensity:e.env,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??0}),i=[];t.block&&i.push(`IS_BLOCK`),t.tiles&&i.push(`USE_TILES`),e.bevel>0&&i.push(`USE_BEVEL`),e.shade===`unlit`&&i.push(`SH_UNLIT`),e.shade===`toon`&&i.push(`SH_TOON`),e.shade===`wire`&&i.push(`SH_WIRE`),e.shade===`ps1`&&i.push(`SH_PS1`),e.shade===`silhouette`&&i.push(`SH_SIL`),e.tri&&i.push(`USE_TRI`,`TRI_KIND ${e.tri}`),t.phase&&i.push(`USE_PHASE`),t.hologram&&i.push(`USE_HOLO`),e.fps===12&&e.tri===1&&i.push(`CLAY_BOIL`),e.id===`ink`&&i.push(`INK_WASH`),(t.solid||t.boss)&&i.push(`NO_EAT`),t.boss&&i.push(`IS_BOSS`),i.push(t.boss?`BOSSAB 0.0`:`BOSSAB 1.0`);let a=i.map(e=>`#define ${e}`).join(`
`)+`
`;return r.customProgramCacheKey=()=>n+(t.phase?`P`:``)+i.join(),r.onBeforeCompile=n=>{Object.assign(n.uniforms,_1,{uDen:{value:t.block?e.den:1},uBevel:{value:e.bevel},uVari:{value:e.vari},uGlow:{value:e.glow},uTiles:{value:t.tiles??null},uPhase:t.phase??{value:1}}),n.vertexShader=a+`
attribute vec2 fx;
#ifdef USE_TILES
attribute float tex; varying float vTex;
#endif
varying vec2 vFx; varying vec2 vCell; varying vec3 vObj; varying vec3 vWPos; varying vec3 vObjN; uniform vec2 uRes; uniform float uTime;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vFx = fx; vCell = uv; vObj = position; vObjN = normal;
#ifdef USE_TILES
 vTex = tex;
#endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
 { vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
 wp = instanceMatrix * wp;
#endif
 vWPos = (modelMatrix * wp).xyz; }
#ifdef SH_PS1
 { vec2 g = uRes * 0.5; vec3 ndc = gl_Position.xyz / gl_Position.w; ndc.xy = floor(ndc.xy * g + 0.5) / g; gl_Position.xy = ndc.xy * gl_Position.w; }
#endif`),/attribute vec2 uv|USE_UV/.test(n.vertexShader)||(n.vertexShader=n.vertexShader),n.fragmentShader=a+`
varying vec2 vFx; varying vec2 vCell; varying vec3 vObj; varying vec3 vWPos; varying vec3 vObjN;
uniform float uTime, uStep, uDen, uBevel, uVari, uGlow, uRimPow, uPhase, uPulse; uniform vec4 uEat; uniform vec3 uEatCol; uniform vec3 uAbyss, uSunDir, uSunCol, uAmb, uRim, uHero; uniform vec2 uAbyssY, uRes; uniform sampler2D uNoise;
#ifdef USE_TILES
precision highp sampler2DArray; uniform sampler2DArray uTiles; varying float vTex;
#endif
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec4 triN(vec3 p, vec3 n){ vec3 w = pow(abs(n), vec3(4.0)); w /= w.x+w.y+w.z; return texture2D(uNoise,p.zy)*w.x + texture2D(uNoise,p.xz)*w.y + texture2D(uNoise,p.xy)*w.z; }
`+n.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 float eatE = 9.0;
#ifndef NO_EAT
 if (uEat.w > 0.0) { float en = texture2D(uNoise, vWPos.xy*0.07+vWPos.z*0.05).a*0.6 + h21(floor(vWPos.xy*2.0)+floor(vWPos.z*2.0))*0.4; eatE = vWPos.x - (uEat.x + (en-0.5)*5.0); if (eatE < 0.0) discard; }
#endif
#ifdef USE_TILES
 vec4 tl = texture(uTiles, vec3(vCell, floor(vTex + 0.5))); diffuseColor.rgb *= tl.rgb;
#elif defined(IS_BLOCK)
 { vec2 cid = floor(vCell*uDen); float hv = h21(cid + floor(vObjN.xy*7.0) + 3.1); diffuseColor.rgb *= 1.0 + (hv-0.5)*2.0*uVari; }
#endif
#ifdef USE_TRI
 vec4 tn = triN(vWPos*(TRI_KIND==1 ? 0.55 : 0.32)
#ifdef CLAY_BOIL
 + floor(uTime*8.0)*0.137
#endif
 , vObjN);
 #if TRI_KIND == 2
 diffuseColor.rgb *= 0.62 + tn.a*0.8;
 #else
 diffuseColor.rgb *= 0.95 + tn.a*0.1;
 #endif
#endif
#ifdef USE_PHASE
 { float ph = uPhase; vec2 fc = fract(vCell*2.0); float edge = min(min(fc.x,1.0-fc.x),min(fc.y,1.0-fc.y)); if (ph < 0.5 && edge > 0.09) discard; }
#endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor = clamp(mix(roughnessFactor*1.05, 0.16, vFx.y), 0.08, 1.0);
#if defined(USE_TRI) && TRI_KIND == 2
 roughnessFactor = clamp(roughnessFactor + (tn.a-0.5)*0.7, 0.12, 1.0);
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifdef USE_BEVEL
 { vec2 c = vCell*uDen; vec2 fw = fwidth(c); float fade = 1.0 - smoothstep(0.25, 0.7, max(fw.x,fw.y)); vec2 q = fract(c)*2.0-1.0; vec2 e = smoothstep(1.0-uBevel*2.0, 1.0, abs(q))*sign(q)*fade;
   vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 ux = dFdx(vCell), uy = dFdy(vCell); vec3 T = normalize(dx*uy.y - dy*ux.y + 1e-9), B = normalize(dy*ux.x - dx*uy.x + 1e-9);
   float dir = sign(ux.x*uy.y - ux.y*uy.x + 1e-12); normal = normalize(normal + (T*e.x + B*e.y)*0.75*dir);
   vec2 a = abs(q); float gap = smoothstep(1.0-0.045, 1.0, max(a.x,a.y))*fade; diffuseColor.rgb *= 1.0-gap*0.45; }
#endif
#ifdef USE_TRI
 { float amt = TRI_KIND==1 ? 0.55 : 0.85; vec4 tm = triN(vWPos.zxy*0.21+3.7, vObjN.zxy); vec2 g = (TRI_KIND==1 ? tn.rg : vec2(tn.b, tm.b)) - 0.502; vec3 up = abs(normal.y) < 0.99 ? vec3(0.,1.,0.) : vec3(1.,0.,0.); vec3 t = normalize(cross(up, normal)), b = cross(normal, t); normal = normalize(normal + (t*g.x + b*g.y)*amt); }
#endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * vFx.x * uGlow;`).replace(`#include <opaque_fragment>`,`
 { vec3 wn = inverseTransformDirection(normal, viewMatrix); vec3 vd = normalize(cameraPosition - vWPos); 
#ifdef SH_UNLIT
 float l = 0.80 + 0.26*step(0.5, wn.y) - 0.12*step(0.5, -wn.y) + 0.06*step(0.5, wn.x); outgoingLight = diffuseColor.rgb*l*(0.35 + 0.65*uAmb + 0.0) + diffuseColor.rgb*vFx.x*0.9;
#elif defined(SH_WIRE)
 vec2 c = vCell; vec2 fw = fwidth(c) + 1e-5;
 #ifdef IS_BLOCK
 vec2 gd = abs(fract(c-0.5)-0.5)/fw; float grid = 1.0 - min(min(gd.x,gd.y)/1.2, 1.0); float edge = smoothstep(0.35,0.95,vFx.y); 
 outgoingLight = diffuseColor.rgb*(0.045 + grid*0.32*(1.0-smoothstep(0.3,1.0,max(fw.x,fw.y))) ) + diffuseColor.rgb*edge*uGlow*1.7*(1.0+0.5*uPulse) + diffuseColor.rgb*vFx.x*uGlow;
 #else
 vec2 gd = min(c,1.0-c)/fw; float wl = 1.0 - smoothstep(0.6, 1.9, min(gd.x,gd.y)); float fr = pow(1.0-abs(dot(wn,vd)),2.0);
 float nl = 0.55+0.45*wn.y; outgoingLight = diffuseColor.rgb*(0.16+0.26*nl+fr*0.4) + (diffuseColor.rgb*1.15+0.02)*wl*uGlow*0.62 + diffuseColor.rgb*vFx.x*uGlow*0.8;
 #endif
#elif defined(SH_TOON)
 float nd = dot(wn, uSunDir)*0.5+0.5; vec3 lit = reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(0.02)); float sh = clamp(dot(lit,vec3(0.333))*1.1,0.0,1.0); float tone = min(nd, 0.35+sh*0.9);
 vec2 hp = gl_FragCoord.xy; float ht = 0.0; float dens = uRes.y/760.0; float j = h21(floor(vWPos.xy*1.3)+uStep)*1.5;
 float d1 = sin((hp.x+hp.y)*0.62/dens + j), d2 = sin((hp.x-hp.y)*0.62/dens + j*1.7);
 if (tone < 0.52) ht = smoothstep(0.35,0.9,d1); if (tone < 0.36) ht = max(ht, smoothstep(0.35,0.9,d2));
 float wash = 0.90 + 0.16*(texture2D(uNoise, vWPos.xy*0.11+vWPos.z*0.07).a-0.45)*2.0;
 #ifdef INK_WASH
 float lum = dot(diffuseColor.rgb, vec3(0.3,0.59,0.11)); float red = smoothstep(0.25,0.6,diffuseColor.r-max(diffuseColor.g,diffuseColor.b)); vec3 inkc = mix(vec3(mix(0.93,0.16,smoothstep(0.5,0.0,lum)*0.9+0.25*(1.0-tone))), vec3(0.78,0.06,0.05), red); outgoingLight = inkc*wash;
 #else
 outgoingLight = mix(diffuseColor.rgb*1.12+0.05, diffuseColor.rgb*0.52, ht*0.72)*wash*(tone<0.36?0.86:1.0);
 #endif
 outgoingLight += diffuseColor.rgb*vFx.x*0.35;
#elif defined(SH_PS1)
 float nl = max(dot(wn, uSunDir),0.0); outgoingLight = diffuseColor.rgb*(uAmb*0.75 + uSunCol*nl*0.62) + diffuseColor.rgb*vFx.x*uGlow;
#elif defined(SH_SIL)
 float fr = pow(1.0-max(dot(wn,vd),0.0), 3.0); float top = smoothstep(0.2,0.95,wn.y);
 outgoingLight = outgoingLight*0.42 + uRim*(fr*0.55*(0.35+0.65*max(wn.y,0.0)) + top*0.10) + diffuseColor.rgb*vFx.x*uGlow*0.6;
#else
 float fr = pow(1.0-max(dot(wn,vd),0.0), 3.5); outgoingLight += uRim*fr*uRimPow*(0.4+0.6*max(wn.y,0.0))*(diffuseColor.rgb*0.7+0.3);
#endif
#ifdef USE_HOLO
 { float f2 = pow(1.0-abs(dot(wn,vd)),1.6); outgoingLight = diffuseColor.rgb*(0.25+f2*1.6) + 0.12*sin(vWPos.y*26.0-uTime*7.0); diffuseColor.a = 0.22+f2*0.7; }
#endif
#if defined(IS_BOSS) && !defined(SH_TOON)
 { float bf = pow(1.0-max(dot(wn,vd),0.0), 2.2); float bl = dot(diffuseColor.rgb, vec3(0.3,0.59,0.11)); outgoingLight = outgoingLight*mix(1.15,0.62,smoothstep(0.1,0.6,bl)) + diffuseColor.rgb*(0.34+0.2*max(wn.x,0.0))*mix(1.0,0.35,smoothstep(0.1,0.6,bl)) + uEatCol*bf*0.85 + diffuseColor.rgb*vFx.x*uGlow*0.5; }
#endif
 if (eatE < 2.2) outgoingLight = mix(uEatCol*3.2, outgoingLight, smoothstep(0.0, 2.2, eatE));
 float ab = smoothstep(uAbyssY.x, uAbyssY.y, vWPos.y); outgoingLight = mix(outgoingLight, uAbyss, ab*0.94*BOSSAB); }
 #include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)},r.defines={...r.defines,USE_UV:``},t.phase||b1.set(n,r),r}var S1=(e,t,n)=>e<t?t:e>n?n:e,C1=(e,t,n)=>e+(t-e)*n,w1=e=>(e=S1(e,0,1))*e*(3-2*e),T1=(e,t,n,r)=>C1(e,t,1-Math.exp(-n*r)),E1=e=>((e=(e+Math.PI)%(Math.PI*2))<0&&(e+=Math.PI*2),e-Math.PI),e0=(e,t,n,r)=>e+E1(t-e)*(1-Math.exp(-n*r)),t0=Math.PI*2,n0=class{s;constructor(e){this.s=typeof e==`number`?e>>>0:function(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}(e)}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}};function r0(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,607000170);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function i0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=w1(e-r),s=w1(t-i),c=w1(n-a),l=C1;return l(l(l(r0(r,i,a),r0(r+1,i,a),o),l(r0(r,i+1,a),r0(r+1,i+1,a),o),s),l(l(r0(r,i,a+1),r0(r+1,i,a+1),o),l(r0(r,i+1,a+1),r0(r+1,i+1,a+1),o),s),c)}function a0(e,t,n,r=3){let i=.5,a=0,o=0;for(let s=0;s<r;s++)a+=i*i0(e,t,n),o+=i,i*=.5,e*=2.03,t*=2.03,n*=2.03;return a/o}var G=e=>{let t=typeof e==`string`?parseInt(e.replace(`#`,``),16):e;return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},o0=e=>e.map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4),s0=(e,t,n)=>[C1(e[0],t[0],n),C1(e[1],t[1],n),C1(e[2],t[2],n)],c0=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],l0=`
uniform sampler2D uNoise;
float n2(vec2 p){ return texture2D(uNoise, p*0.125).a; }
float fb(vec2 p){ return n2(p)*0.55 + n2(p*2.1+7.3)*0.28 + n2(p*4.3+1.7)*0.17; }
float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
`,u0=class{mesh;u;constructor(){y1(),this.u={uNoise:_1.uNoise,uTime:_1.uTime,uA:{value:new H},uB:{value:new H},uC:{value:new H},uGlow:{value:new H},uAcc:{value:new H},uAbyss:_1.uAbyss,uKind:{value:0},uPoster:{value:0},uRay:{value:new ir},uShift:{value:new z},uAsp:{value:1.7},uSunDir:_1.uSunDir,uPulse:_1.uPulse},this.mesh=new _s(new tu(2,2),new uu({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:l0+`
varying vec2 vP; uniform float uTime, uKind, uPoster, uAsp, uPulse; uniform vec3 uA,uB,uC,uGlow,uAcc,uAbyss,uSunDir; uniform mat4 uRay; uniform vec2 uShift;
void main(){
  vec3 d = normalize((uRay*vec4(vP.x*uAsp*0.55, vP.y*0.55, -1.0, 0.0)).xyz); float y = d.y; vec2 sp = vec2(atan(d.x, -d.z)*1.6 + uShift.x, y*2.2 + uShift.y);
  if (uPoster > 0.5) { y = floor(y*uPoster)/uPoster; }
  float t = clamp(y*1.5+0.12, 0.0, 1.0); vec3 c = mix(uC, uB, smoothstep(0.0,0.35,t)); c = mix(c, uA, smoothstep(0.3,0.95,t)); c = mix(c, uAbyss, smoothstep(0.02,-0.35,y));
  int K = int(uKind+0.5); float sd = max(dot(d, normalize(uSunDir)), 0.0);
  if (K == 0 || K == 1 || K == 6) { c += uC*(pow(sd,400.0)*6.0 + pow(sd,24.0)*0.35); }
  if (K == 0 || K == 1) { vec2 q = vec2(sp.x*1.3 + uTime*0.006, sp.y*3.0); float f = fb(q*1.4 + fb(q*2.0)*0.6); float m = smoothstep(0.50,0.66,f)*smoothstep(-0.12,0.18,y); if (uPoster>0.5) m = step(0.5,m); vec3 cc = K==0 ? mix(vec3(0.9), uC, 0.45) : mix(uC*1.1, uB*0.8, smoothstep(0.55,0.8,f)); c = mix(c, cc, m*(K==0?0.5:0.6)); }
  if (K == 1 || K == 2 || K == 5 || K == 6 || K == 7 || K == 3) { vec2 g = sp*26.0; vec2 id = floor(g); float s = h1(id); vec2 o = vec2(h1(id+3.1), h1(id+7.7)); float tw = 0.6+0.4*sin(uTime*(1.0+s*3.0)+s*40.0); float st = smoothstep(0.10,0.0,length(fract(g)-o))*step(K==1?0.94:0.86, s)*tw; c += st*smoothstep(0.02,0.4,y)*(K==1?0.7:1.6)*mix(vec3(1.0), uGlow, 0.35); }
  if (K == 2) { float f = fb(sp*vec2(0.9,2.2)+uTime*0.004); c = mix(c, uB*0.55, smoothstep(0.5,0.75,f)*0.7); c += uAcc*0.12*smoothstep(0.55,0.8,fb(sp*1.7+4.0))*smoothstep(0.4,0.0,abs(y)); }
  if (K == 3) { vec2 q = vec2(vP.x*uAsp*0.9 + uShift.x*0.15, y*1.9-0.28); float r = length(q); float band = step(0.0, sin((q.y-0.08)*46.0)+1.2-smoothstep(0.35,-0.35,q.y)*2.6); float sn = smoothstep(0.505,0.495,r)*max(band, step(0.12,q.y)); c = mix(c, mix(vec3(1.0,0.12,0.5),vec3(1.0,0.86,0.25),smoothstep(-0.4,0.45,q.y))*1.5, sn); c += vec3(1.0,0.2,0.6)*0.3*smoothstep(1.2,0.4,r)*(0.8+0.4*uPulse); }
  if (K == 4) { vec2 p = vec2(vP.x*uAsp, vP.y)*9.0 + uShift*vec2(6.0,3.0); float ln = smoothstep(0.045,0.0,abs(fract(p.y)-0.5)); float mg = smoothstep(0.05,0.0,abs(p.x+9.0-uShift.x*0.0)); c = mix(uB, uA, smoothstep(-1.0,1.0,vP.y)); c = mix(c, vec3(0.42,0.62,0.86), ln*0.42); c = mix(c, vec3(0.9,0.25,0.25), mg*0.5); }
  if (K == 5) { vec2 q = vec2(vP.x*uAsp, y*2.0-0.75); float r = length(q)+0.08, a = atan(q.y,q.x); float sw = fb(vec2(a*1.6 + 2.2/r + uTime*0.12, r*2.6 - uTime*0.10)); c = mix(c, uA*0.4, smoothstep(0.35,0.62,sw)*0.85); c += uGlow*0.75*smoothstep(0.62,0.85,sw)*smoothstep(1.6,0.2,r); float fl = step(0.985, h1(vec2(floor(uTime*7.0), 2.0)))*h1(vec2(floor(uTime*24.0),5.0)); c += uGlow*fl*0.5; }
  if (K == 6) { float a = fb(vec2(sp.x*1.2+uTime*0.02, 2.0)); float bnd = smoothstep(0.35,0.0,abs(y-0.32-a*0.4+0.2)); float ray = 0.6+0.4*sin(sp.x*60.0+fb(sp*3.0)*16.0+uTime*0.6); c += mix(vec3(0.1,1.0,0.65), uAcc, clamp(y*2.2,0.0,1.0))*bnd*ray*0.42*smoothstep(0.0,0.2,y); }
  if (K == 7) { vec2 q = sp*1.1; float f = fb(q+vec2(uTime*0.02,fb(q*1.6-uTime*0.015)*1.3)); vec3 rb = 0.55+0.45*cos(6.283*(f*1.7+uTime*0.035+vec3(0.0,0.33,0.67))); c = mix(c, rb*rb*0.9, smoothstep(0.42,0.78,f)*0.7); }
  gl_FragColor = vec4(max(c,0.0),1.0);
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}set(e,t){let n=(e,t)=>{let n=o0(G(e));t.setRGB(n[0],n[1],n[2],ht)};n(e.sky[0],this.u.uA.value),n(e.sky[1],this.u.uB.value),n(e.sky[2],this.u.uC.value),n(e.glow,this.u.uGlow.value),n(e.accent,this.u.uAcc.value),this.u.uKind.value=e.skyKind,this.u.uPoster.value=t.id===`bit8`?9:t.id===`bit16`?18:0}update(e,t){this.u.uRay.value.extractRotation(e.matrixWorld),this.u.uAsp.value=e.aspect,this.u.uShift.value.set(t.x*.006+t.z*.004,t.y*.006)}},d0=class{mesh;u;constructor(){this.u={uNoise:_1.uNoise,uTime:_1.uTime,uCol:{value:new H},uAbyss:_1.uAbyss,uKind:{value:0},uFade:{value:150},uCenter:{value:new B},uGlow:{value:new H},uPulse:_1.uPulse};let e=new tu(700,700);e.rotateX(-Math.PI/2),this.mesh=new _s(e,new uu({uniforms:this.u,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:l0+`
varying vec3 vW; uniform float uTime, uKind, uFade, uPulse; uniform vec3 uCol, uAbyss, uCenter, uGlow;
void main(){ int K = int(uKind+0.5); vec2 p = vW.xz; float d = length(p-uCenter.xz); float f = 1.0-smoothstep(uFade*0.35,uFade,d); vec3 c = uCol; float a = f;
  if (K == 0) { float n = fb(p*0.10+vec2(uTime*0.05,0.0)+fb(p*0.22)*0.6); c = mix(uAbyss, uCol, smoothstep(0.35,0.7,n)); a *= 0.55+0.45*smoothstep(0.3,0.6,n); }
  else if (K == 1) { float w1 = n2(p*0.55+vec2(uTime*0.22,uTime*0.1)), w2 = n2(p*0.62-vec2(uTime*0.17,-uTime*0.13)); float fo = smoothstep(0.035,0.0,abs(w1-w2)); c = mix(uCol*0.55, uCol*1.25, w1*0.7+w2*0.5); c += fo*0.45; a *= 0.92; }
  else if (K == 2) { float n = fb(p*0.14+vec2(uTime*0.05,uTime*0.02)+fb(p*0.3-uTime*0.03)*0.8); float cr = smoothstep(0.42,0.6,n); c = mix(vec3(0.11,0.015,0.01), uCol*2.6, cr); c += vec3(1.0,0.75,0.25)*2.4*smoothstep(0.62,0.74,n); }
  else if (K == 3) { vec2 g = abs(fract(p*0.25)-0.5)/fwidth(p*0.25); float l = 1.0-min(min(g.x,g.y)*0.8,1.0); float wave = smoothstep(0.92,1.0,sin(d*0.12-uTime*2.2)); c = uCol*(l*(1.0+uPulse) + 0.05 + l*wave*2.0); a = f*(0.35+l*0.65); }
  else if (K == 4) { float r = d*0.05, an = atan(p.y-uCenter.z, p.x-uCenter.x); float n = fb(vec2(an*1.2+uTime*0.05+r*0.6, r-uTime*0.12)); c = mix(uAbyss*0.6, uCol*1.3, smoothstep(0.45,0.85,n)); a *= 0.85; }
  else if (K == 5) { vec2 g = p*0.5; float l = smoothstep(0.04,0.0,abs(fract(g.y)-0.5)); c = mix(uCol, vec3(0.42,0.62,0.86), l*0.35); a *= 0.9; }
  else { float n = fb(p*0.07+fb(p*0.12+uTime*0.02)*1.2); c = mix(vec3(0.86,0.83,0.76), uCol, smoothstep(0.42,0.62,n)); a *= smoothstep(0.38,0.55,n); }
  gl_FragColor = vec4(c, a); }`})),this.mesh.renderOrder=-900,this.mesh.frustumCulled=!1}set(e){let t={cloud:0,water:1,lava:2,grid:3,void:4,paper:5,ink:6,none:7}[e.floor];this.mesh.visible=t!==7,this.u.uKind.value=t;let n=o0(G(e.floorCol));this.u.uCol.value.setRGB(...n,ht);let r=o0(G(e.glow));this.u.uGlow.value.setRGB(...r,ht),this.u.uFade.value=e.fogF*1.05}},f0={none:0,snow:1,ember:2,leaf:3,rain:4,dust:5,fire:6,bubble:7},p0=class{pts;u;n=420;constructor(){let e=this.n,t=new Float32Array(e*3),n=new Float32Array(e);for(let r=0;r<e;r++)t[r*3]=Math.random(),t[r*3+1]=Math.random(),t[r*3+2]=Math.random(),n[r]=Math.random();let r=new mo;r.setAttribute(`position`,new Ca(t,3)),r.setAttribute(`s`,new Ca(n,1)),this.u={uTime:_1.uTime,uKind:{value:0},uC:{value:new B},uSize:{value:1},uPx:{value:700},uCol:{value:new H},uCol2:{value:new H},uSq:{value:0},uBox:{value:new B(44,26,34)}},this.pts=new pl(r,new uu({uniforms:this.u,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`attribute float s; uniform float uTime,uKind,uPx; uniform vec3 uC,uBox; varying float vS; varying float vA; varying float vR;
void main(){ vS=s; int K=int(uKind+0.5); vec3 v=vec3(0.3,0.0,0.1); float sz=0.09; if(K==1){v=vec3(-0.8,-1.6,0.3);sz=0.10;} else if(K==2){v=vec3(0.5,1.5,0.2);sz=0.08;} else if(K==3){v=vec3(-1.1,-0.75,0.2);sz=0.15;} else if(K==4){v=vec3(-1.0,-16.0,0.0);sz=0.07;} else if(K==5){v=vec3(-0.5,0.15,0.1);sz=0.05;} else if(K==6){v=vec3(0.1,0.1,0.1);sz=0.10;} else {v=vec3(0.0,1.0,0.0);sz=0.13;}
 vec3 p = position*uBox + v*(0.6+s*0.8)*uTime + vec3(sin(uTime*(0.5+s)+s*40.0), sin(uTime*(0.4+s*0.7)+s*17.0)*0.6, cos(uTime*0.6+s*23.0))*(K==4?0.0:0.7); p = mod(p - uC + uBox*0.5, uBox) - uBox*0.5 + uC; vec3 e = abs(p-uC)/(uBox*0.5); vA = 1.0-smoothstep(0.7,1.0,max(e.x,max(e.y,e.z))); if(K==6) vA *= 0.5+0.5*sin(uTime*(1.5+s*2.0)+s*60.0); vR = uTime*(0.5+s*2.0)+s*6.28;
 gl_Position = projectionMatrix*viewMatrix*vec4(p,1.0); gl_PointSize = max(1.0, uPx*sz*(0.6+s*0.8)*projectionMatrix[1][1]/gl_Position.w); if (projectionMatrix[1][1] > 1.6 && gl_Position.w < 9.0) gl_PointSize = min(gl_PointSize, uPx*0.02); gl_PointSize = min(gl_PointSize, uPx*0.045); }`,fragmentShader:`uniform vec3 uCol,uCol2; uniform float uKind,uSq; varying float vS,vA,vR; void main(){ vec2 q=gl_PointCoord-0.5; int K=int(uKind+0.5); float a; vec3 c = mix(uCol,uCol2,step(0.5,vS)); if(uSq>0.5) a = step(max(abs(q.x),abs(q.y)),0.36); else if(K==3){ float cs=cos(vR),sn=sin(vR); q=mat2(cs,-sn,sn,cs)*q; a = smoothstep(0.5,0.42,length(vec2(q.x*1.05,q.y*2.3))); } else if(K==7) a = smoothstep(0.5,0.44,length(q))*(0.25+smoothstep(0.34,0.46,length(q))); else a = smoothstep(0.5,0.05,length(q)); if(K==2||K==6) c*=2.6; gl_FragColor=vec4(c,a*vA*(K==5?0.55:0.9)); }`})),this.pts.frustumCulled=!1,this.pts.renderOrder=50}set(e,t){let n=f0[e.weather];this.pts.visible=n!==0,this.u.uKind.value=n;let[r,i]={none:[0,0],snow:[0xffffff,0xdff4ff],ember:[0xff8a2e,0xffd04a],leaf:[e.leaf2,e.accent],rain:[0xbfd8ff,0xffffff],dust:[e.glow,0xffffff],fire:[e.glow,0xffe9a0],bubble:[0xffffff,e.glow]}[e.weather],a=o0(G(r)),o=o0(G(i));this.u.uCol.value.setRGB(...a,ht),this.u.uCol2.value.setRGB(...o,ht),this.u.uSq.value=+(t.motes===`square`)}},m0=e=>({px:0,levels:0,dither:0,outline:0,ink:0,paper:0,bloom:.35,exposure:1,sat:1.08,con:1.04,vig:.25,ca:0,scan:0,grain:0,dof:0,bars:0,...e}),h0=e=>({prop:.2,shade:`pbr`,den:1,rough:.8,bevel:0,vari:.06,env:.35,tri:0,glow:1.6,fps:0,post:m0({}),ui:`modern`,motes:`soft`,...e}),g0={blocky:h0({id:`blocky`,name:`Blocky Voxel`,tag:`Küp küp macera`,mode:`voxel`,cell:.125,prop:.5,block:`tile`,den:16,rough:.95,env:.2,post:m0({bloom:.25,sat:1.12}),ui:`pixel`,motes:`square`}),micro:h0({id:`micro`,name:`Micro Voxel`,tag:`Milyon minik küp`,mode:`voxel`,cell:.05,prop:.125,block:`cell`,den:8,rough:.85,bevel:.35,vari:.2,env:.3,post:m0({bloom:.3}),ui:`modern`,motes:`square`}),lowpoly:h0({id:`lowpoly`,name:`Low Poly`,tag:`Keskin ve sade`,mode:`low`,cell:.1,prop:.42,block:`poly`,rough:.9,env:.25,post:m0({bloom:.22,sat:1.15}),ui:`modern`,motes:`leaf`}),highpoly:h0({id:`highpoly`,name:`High Poly`,tag:`Tam detay`,mode:`smooth`,cell:.034,prop:.11,block:`round`,rough:.55,env:.7,tri:2,post:m0({bloom:.5,dof:.35,ca:.25,vig:.35}),ui:`modern`,motes:`soft`}),brick:h0({id:`brick`,name:`Brick Style`,tag:`Tak çıkar dünya`,mode:`brick`,cell:.125,prop:.5,block:`brick`,den:1,rough:.28,bevel:.16,vari:.05,env:.85,post:m0({bloom:.25,sat:1.18}),ui:`modern`,motes:`square`}),retro:h0({id:`retro`,name:`Retro 3D`,tag:`32-bit nostalji`,mode:`low`,cell:.17,prop:.6,shade:`ps1`,block:`tile`,den:16,rough:1,env:0,post:m0({px:264,levels:32,dither:1,bloom:.12,scan:.35,vig:.3,sat:1.05}),ui:`pixel`,motes:`square`,fps:15}),clay:h0({id:`clay`,name:`Clay Style`,tag:`Parmak izi sıcaklığı`,mode:`clay`,cell:.05,prop:.13,block:`round`,rough:.72,env:.4,tri:1,vari:.04,fps:12,post:m0({bloom:.2,sat:1.12,dof:.25,vig:.3}),ui:`round`,motes:`soft`}),bit8:h0({id:`bit8`,name:`8 Bit`,tag:`1985 modeli`,mode:`voxel`,cell:.09,prop:.2,shade:`unlit`,block:`tile`,den:16,post:m0({px:216,levels:5,dither:.25,bloom:0,scan:.5,sat:1.25,con:1.1,vig:.12}),ui:`bit`,fps:8,motes:`square`}),bit16:h0({id:`bit16`,name:`16 Bit`,tag:`Altın çağ`,mode:`voxel`,cell:.0625,prop:.125,shade:`unlit`,block:`tile`,den:20,post:m0({px:270,levels:14,dither:.6,bloom:.08,outline:.55,scan:.2,sat:1.2,vig:.12}),ui:`bit`,fps:12,motes:`square`}),hdpixel:h0({id:`hdpixel`,name:`HD Pixel Art`,tag:`Piksel ve ışık`,mode:`voxel`,cell:.05,prop:.11,block:`tile`,den:32,rough:.9,env:.3,post:m0({px:448,levels:40,dither:.35,bloom:.6,outline:.5,dof:.4,vig:.4,sat:1.12}),ui:`pixel`,fps:15,motes:`spark`}),iso:h0({id:`iso`,name:`Isometric`,tag:`Minyatür diorama`,mode:`smooth`,cell:.05,prop:.13,block:`round`,rough:.85,env:.45,vari:.03,post:m0({bloom:.18,dof:.3,vig:.15,sat:1.1}),ui:`round`,motes:`soft`}),hand:h0({id:`hand`,name:`Hand Drawn`,tag:`Defter kenarı`,mode:`smooth`,cell:.055,prop:.16,shade:`toon`,block:`sketch`,vari:.05,post:m0({bloom:0,outline:1,ink:1,paper:1,sat:.95,vig:.12}),ui:`hand`,fps:12,motes:`ink`}),cine:h0({id:`cine`,name:`Cinematic 2.5D`,tag:`Sis, ışık, sessizlik`,mode:`smooth`,cell:.045,prop:.13,shade:`silhouette`,block:`round`,rough:.7,env:.25,tri:2,post:m0({bloom:.9,dof:.75,bars:.075,vig:.65,grain:.35,ca:.4,sat:.92,con:1.1}),ui:`cine`,motes:`spark`}),neon:h0({id:`neon`,name:`Neon Vector`,tag:`Işık hızında çizgi`,mode:`wire`,cell:.115,prop:.5,shade:`wire`,block:`wire`,den:1,glow:1.25,post:m0({bloom:.62,ca:.6,scan:.12,vig:.4,sat:1.15}),ui:`neon`,motes:`spark`}),premium:h0({id:`premium`,name:`Premium Voxel`,tag:`Işıl ışıl küpler`,mode:`voxel`,cell:.083,prop:.25,block:`cell`,den:2,rough:.64,bevel:.24,vari:.12,env:.5,glow:1.35,post:m0({bloom:.36,dof:.2,vig:.28,sat:1.16}),ui:`modern`,motes:`soft`}),origami:h0({id:`origami`,name:`Origami`,tag:`Katlanmış kâğıt`,mode:`fold`,cell:.15,prop:.45,block:`fold`,rough:1,env:.3,vari:.05,tri:0,post:m0({bloom:.12,paper:.35,sat:1.05,vig:.15}),ui:`hand`,fps:12,motes:`leaf`}),ink:h0({id:`ink`,name:`Mürekkep`,tag:`Tek fırça darbesi`,mode:`smooth`,cell:.05,prop:.15,shade:`toon`,block:`sketch`,post:m0({bloom:0,outline:1,ink:2,paper:1,sat:.35,con:1.15,vig:.2}),ui:`hand`,fps:12,motes:`ink`})},_0=Object.keys(g0),v0=e=>({top:7129403,top2:0xb4ec5a,side:0x9a6a3c,body:8015662,alt:5930928,alt2:0x9cc4e8,wood:9067058,accent:0xff5a7a,glow:0xffd34d,leaf:3120708,leaf2:9429082,sky:[1468640,3122416,8380650],sun:0xfff0d0,sunI:2.7,amb:0xbfdcff,ambI:1.15,gnd:7176026,fog:7129324,fogN:45,fogF:190,abyss:3840744,sunDir:[.45,.8,.5],skyKind:0,rim:0xcfe8ff,props:[`tree`,`bush`,`flower`,`rock`,`mushroom`],far:[`isle`,`cloud`,`mountain`],floor:`cloud`,floorCol:0xa4dcf4,weather:`leaf`,...e}),y0={meadow:v0({id:`meadow`}),pixelhill:v0({id:`pixelhill`,top:3523115,top2:0x9df05a,side:0xc8702a,body:0xa8521c,alt:5210072,alt2:0x9ec4ff,sky:[3110128,4630783,8839408],abyss:5214192,fog:7124218,floor:`water`,floorCol:2780159,props:[`bush`,`tree`,`flower`,`mushroom`],weather:`none`}),waterfall:v0({id:`waterfall`,top:4177770,top2:0xa5f07a,side:7174812,body:5200768,leaf:1542746,leaf2:6086794,accent:0xffa62e,glow:7336703,sky:[1202380,3123436,8842448],fog:7523818,abyss:3977444,props:[`palm`,`bush`,`rock`,`crystal`,`pillar`],floor:`water`,floorCol:2074336}),factory:v0({id:`factory`,top:0xffc21f,top2:0xffe26b,side:0xe0452b,body:3108832,alt:5002863,alt2:0xaab6cc,wood:0xff8a1f,accent:1623146,glow:0xfff06a,leaf:1615951,leaf2:7331930,sky:[1738476,4570354,0x9ff0d8],fog:8835826,abyss:5026028,props:[`gear`,`crate`,`chimney`,`tree`,`lamp`],far:[`chimney`,`cloud`,`gear`,`house`],weather:`none`}),furnace:v0({id:`furnace`,top:0xff8a1f,top2:0xffc53d,side:0xc4302b,body:3814480,alt:4867424,alt2:9209512,accent:0xffd23d,glow:0xff7a2e,sky:[3806256,0xa8323a,0xff9a4a],sun:0xffc08a,sunI:2.3,amb:0xd68a9a,ambI:.95,gnd:6957610,fog:0xc25540,fogN:35,fogF:140,abyss:0xff5a1f,skyKind:1,rim:0xffb27a,props:[`gear`,`crate`,`chimney`],far:[`chimney`,`gear`],floor:`lava`,floorCol:0xff5a14,weather:`ember`}),neon:v0({id:`neon`,top:1697535,top2:8255231,side:0xff2e9a,body:8011263,alt:5991423,alt2:0x9fb0ff,wood:0xff9a2e,accent:0xff2e9a,glow:0xf6ff3d,leaf:3080090,leaf2:0xa8ffd0,sky:[459548,2755157,0xff3d8f],sun:0xffffff,sunI:1.2,amb:9075455,ambI:.9,fog:1706040,fogN:40,fogF:170,abyss:1180972,skyKind:3,rim:8255231,props:[`palm`,`crystal`,`spire`,`lamp`],far:[`city`,`spire`],floor:`grid`,floorCol:0xff2e9a,weather:`none`}),village:v0({id:`village`,top:8700490,top2:0xc9e876,side:9398853,body:7031348,accent:0xe05a3a,glow:0xffc85a,sky:[3104704,0xf08a58,0xffb85c],sun:0xffd9a0,sunI:2.8,sunDir:[.7,.5,.45],fog:0xe8a070,abyss:0xd88c5c,props:[`house`,`tree`,`windmill`,`bush`,`lamp`,`flower`],far:[`isle`,`mountain`,`windmill`],skyKind:1}),storm:v0({id:`storm`,top:5209418,top2:8824928,side:5917266,body:4142148,alt:4866904,alt2:8221844,leaf:3103304,leaf2:5933658,accent:0xd23bff,glow:0xd23bff,sky:[788246,3807832,9063088],sun:0xd8b0ff,sunI:1.9,amb:9072832,ambI:1,gnd:2759226,fog:4860522,fogN:30,fogF:130,abyss:2757188,skyKind:5,rim:0xe07aff,props:[`deadtree`,`rock`,`grave`,`lamp`,`house`],far:[`mountain`,`tower`,`isle`],floor:`void`,floorCol:8006320,weather:`dust`}),claygarden:v0({id:`claygarden`,top:7327834,top2:0xb6f07a,side:0xf08a4a,body:0xd9653a,alt:0xe8a0c0,alt2:0xffd0dc,wood:0xc97a45,accent:0xff4f6d,glow:0xffd84d,leaf:4175962,leaf2:0x9ae86a,sky:[3119332,6278632,0xa4f0d0],fog:8837350,abyss:6077666,props:[`mushroom`,`flower`,`bush`,`tree`,`cactus`],far:[`isle`,`cloud`,`house`]}),autumn:v0({id:`autumn`,top:0xe0a23a,top2:0xffd36b,side:0x9c5a35,body:7618602,leaf:0xe0552a,leaf2:0xffb03d,accent:0xffd23d,glow:0xfff0a0,sky:[3107016,0xff9a5c,0xffc65a],sunDir:[.65,.55,.5],fog:0xf0a868,abyss:0xd88850,props:[`tree`,`pine`,`rock`,`bush`,`mushroom`],far:[`isle`,`mountain`],weather:`leaf`}),topdown:v0({id:`topdown`,top:6275658,top2:0x9ae86a,side:9071178,body:6965813,accent:0xff6d8a,glow:0xffe14d,abyss:2785232,floor:`water`,floorCol:2789344,props:[`tree`,`bush`,`rock`,`flower`,`house`],far:[`isle`],weather:`none`}),dusk:v0({id:`dusk`,top:3824234,top2:6984608,side:3093840,body:2304066,alt:3818080,alt2:7042712,wood:3089976,leaf:2375759,leaf2:4881024,accent:0xff8a4a,glow:0xffb45a,sky:[1055290,4867192,0xff9a6a],sun:0xffc9a0,sunI:1.9,sunDir:[-.5,.45,.6],amb:8030404,ambI:.9,gnd:1711925,fog:5918848,fogN:26,fogF:120,abyss:2763349,skyKind:1,rim:0xffb890,props:[`deadtree`,`lamp`,`grave`,`rock`,`pine`],far:[`mountain`,`tower`],floor:`void`,floorCol:4868736,weather:`fire`}),bloodmoon:v0({id:`bloodmoon`,top:3820128,top2:7375008,side:2894405,body:2039094,alt:4012634,alt2:7894172,wood:3351610,leaf:2767445,leaf2:5664911,accent:0xff3545,glow:0xff5a4a,sky:[329231,1839670,8002101],sun:0xb8c8ff,sunI:1.9,sunDir:[-.45,.65,.6],amb:6975406,ambI:.95,gnd:1708592,fog:2759232,fogN:26,fogF:130,abyss:3804194,skyKind:2,rim:0xff8a8a,props:[`deadtree`,`grave`,`lamp`,`pine`,`rock`,`pillar`],far:[`mountain`,`tower`],floor:`void`,floorCol:9049392,weather:`fire`}),nightcity:v0({id:`nightcity`,top:4876938,top2:9089232,side:3816032,body:2762824,alt:4868728,alt2:9079488,accent:0xff5a8a,glow:0xffd36b,leaf:3104602,leaf2:6269066,sky:[461344,2039888,6961776],sun:0xc0d0ff,sunI:2,amb:8028360,ambI:1,gnd:2103866,fog:3091032,fogN:30,fogF:140,abyss:1840192,skyKind:2,rim:0xffb0c0,props:[`house`,`lamp`,`pine`,`tower`,`crate`],far:[`city`,`mountain`],floor:`void`,floorCol:3813504,weather:`fire`}),notebook:v0({id:`notebook`,top:0x9fd86a,top2:0xcbef9a,side:0xffd98a,body:0xffe9b8,alt:0xa8c8f0,alt2:0xd0e4ff,wood:0xe0a86a,accent:0xff6a5a,glow:0xffd84d,leaf:8374362,leaf2:0xb6e88a,sky:[0xdcc48c,0xe6d3a2,0xeedfb8],sun:0xffffff,sunI:2.2,amb:0xffffff,ambI:1.4,fog:0xe6d3a2,fogN:60,fogF:220,abyss:0xdcc48c,skyKind:4,rim:0xffffff,props:[`pencil`,`tree`,`flower`,`house`,`bush`],far:[`pencil`,`cloud`,`mountain`],floor:`paper`,floorCol:0xe4d09c,weather:`none`}),paperland:v0({id:`paperland`,top:0xff8a6a,top2:0xffb89a,side:0xf5d6a0,body:0xdcb278,alt:6998208,alt2:0xb0ece4,wood:0xd09a6a,accent:0xffd05a,glow:0xfff0a0,leaf:4173466,leaf2:9429188,sky:[3120324,6474956,0xffc080],fog:8835788,abyss:6076604,props:[`pine`,`flower`,`house`,`windmill`,`tree`],far:[`mountain`,`cloud`,`isle`],floor:`cloud`}),inkworld:v0({id:`inkworld`,top:9079434,top2:0xb0b0b0,side:5921370,body:4210752,alt:7368816,alt2:0xa8a8a8,wood:3158064,accent:0xe02a20,glow:0xe02a20,leaf:3815994,leaf2:8026746,sky:[0xcbb88c,0xd8c79e,0xe4d6b2],sun:0xffffff,sunI:2,amb:0xffffff,ambI:1.3,fog:0xd8c79e,fogN:30,fogF:130,abyss:0xcbb88c,skyKind:4,rim:0xffffff,props:[`deadtree`,`pine`,`rock`,`pillar`],far:[`mountain`,`tower`],floor:`ink`,floorCol:0xdccba2,weather:`none`}),castle:v0({id:`castle`,top:9080992,top2:0xb8bcc8,side:6251640,body:4869730,alt:7297616,alt2:0xa08a78,wood:6964264,accent:0xe03a3a,glow:0xffa030,leaf:3828298,leaf2:6986330,sky:[1317432,3814752,0xc05a4a],sun:0xffc090,sunI:1.6,amb:8421552,ambI:1.2,fog:3813461,fogN:16,fogF:75,abyss:0xe0501a,skyKind:1,rim:0xffa070,props:[`pillar`,`lamp`,`statue`,`crate`,`grave`],far:[`tower`,`mountain`],floor:`lava`,floorCol:0xff5a14,weather:`ember`}),crystal:v0({id:`crystal`,top:5943006,top2:0x9fd8f6,side:7317720,body:4880568,alt:5931192,alt2:0xb8dcf5,wood:6978200,accent:8251647,glow:0xa0f0ff,leaf:3840666,leaf2:0xc8f8f0,sky:[666218,3112140,8378612],sun:0xfff4e0,sunI:2.6,amb:0xa8d8ff,ambI:1.1,gnd:6983872,fog:6072540,fogN:35,fogF:170,abyss:4163276,skyKind:6,rim:0xd0f8ff,props:[`icicle`,`crystal`,`pine`,`rock`],far:[`mountain`,`icicle`,`isle`],floor:`cloud`,floorCol:8831720,weather:`snow`}),cave:v0({id:`cave`,top:4876954,top2:8038616,side:3358826,body:2436432,alt:3820152,alt2:6980792,accent:0xb05aff,glow:5959935,leaf:2787994,leaf2:7008480,sky:[395804,1321557,3111592],sun:0xa8dcff,sunI:1.9,amb:5931200,ambI:.95,gnd:2760784,fog:1717600,fogN:22,fogF:100,abyss:993872,skyKind:6,rim:8057087,props:[`crystal`,`icicle`,`mushroom`,`rock`],far:[`icicle`,`crystal`,`pillar`],floor:`void`,floorCol:2783920,weather:`dust`}),core:v0({id:`core`,top:0xa86bff,top2:0xe0b8ff,side:4861864,body:3087728,alt:4864656,alt2:0x9a86e0,wood:6961808,accent:0xff4fb8,glow:5109247,leaf:0xff5ab0,leaf2:0xffc06a,sky:[656420,3805296,0xff5a9a],sun:0xffe0ff,sunI:2.2,amb:0xa080ff,ambI:1.1,gnd:4201072,fog:3807856,fogN:35,fogF:150,abyss:2755674,skyKind:7,rim:9106943,props:[`crystal`,`spire`,`statue`,`pillar`],far:[`spire`,`crystal`,`isle`],floor:`void`,floorCol:0xb03aff,weather:`dust`}),island:v0({id:`island`,top:6475610,top2:0xc0f27a,side:0xb8855a,body:9067080,alt:4163268,alt2:8833262,leaf:2074736,leaf2:0x9af07a,accent:0xff6a9a,glow:5961215,sky:[1400792,3122928,8382176],fog:6472942,fogN:60,fogF:240,abyss:4174064,props:[`tree`,`palm`,`bush`,`flower`,`mushroom`,`rock`,`crystal`],far:[`isle`,`cloud`,`mountain`],floor:`water`,floorCol:2077928,weather:`leaf`})},b0={side:{yaw:0,pitch:.04,fov:3.5,frame:13.5,ox:2.6,oy:1.8},cine:{yaw:-.16,pitch:.17,fov:33,frame:11.5,ox:2.4,oy:1.6},iso:{yaw:-.72,pitch:.62,fov:7,frame:17,ox:0,oy:.8},back:{yaw:-Math.PI/2,pitch:.36,fov:62,frame:11,ox:0,oy:1.6,fx:2.5},front:{yaw:Math.PI/2,pitch:.33,fov:58,frame:14,ox:0,oy:2.8,fx:-2.5},top:{yaw:0,pitch:1.12,fov:9,frame:17,ox:1,oy:0},tower:{yaw:0,pitch:.2,fov:34,frame:14,ox:0,oy:1.8},orbit:{yaw:.5,pitch:.34,fov:58,frame:11,ox:0,oy:1.7}},x0={side:`2D`,cine:`2.5D`,iso:`2.5D İZO`,back:`3D`,front:`3D KAÇIŞ`,top:`KUŞBAKIŞI`,tower:`2.5D KULE`,orbit:`3D`},S0=(e,t,n=1)=>{let r=o0(G(t));e.setRGB(r[0]*n,r[1]*n,r[2]*n,ht)},C0=class{canvas;r;scene=new gi;cam=new xd(50,1,.1,500);post;sky=new u0;floor=new d0;weather=new p0;sun=new Ed(0xffffff,2);hemi=new ld(0xffffff,8947848,1);glow=new Cd(0xffffff,0,14,1.6);style=g0.premium;biome=y0.meadow;quality=2;scale=1;time=0;target=new B;view={...b0.orbit};goal={...b0.orbit};shake=0;kick=0;wipeT=1;W=1;H=1;auto=!0;floorY=-14;dim=`orbit`;yawAdd=0;pitchAdd=0;abyssH=9;portrait=0;blend=6;envs=new Map;pm;acc=0;frames=0;look=new B;ready=!1;flash=0;irisT=1;irisDir=0;focus=new B;danger=0;hurt=0;constructor(e){this.canvas=e,this.r=new d1({canvas:e,antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1}),this.r.outputColorSpace=ht,this.r.toneMapping=0,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.info.autoReset=!1,this.post=new g1(this.r),this.post.setStyle(this.style),this.pm=new vp(this.r),y1(),this.scene.add(this.sky.mesh,this.floor.mesh,this.weather.pts,this.sun,this.sun.target,this.hemi,this.glow),this.scene.fog=new hi(0xffffff,40,200),this.sun.castShadow=!0;let t=this.sun.shadow;t.mapSize.set(2048,2048),t.bias=-6e-4,t.normalBias=.045;let n=t.camera;n.near=1,n.far=130,n.left=n.bottom=-26,n.right=n.top=26,e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),location.reload()}),this.setQuality(2),this.setLook(`premium`,`meadow`,!1)}setQuality(e){this.quality=e,this.post.bloomOn=e>0,this.post.dofOn=e>1,this.post.samples=e===2?4:e===1?2:0,this.scale=e===2?1:e===1?.85:.65;let t=e===2?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=!0}env(e){let t=this.envs.get(e.id);if(t)return t;let n=new gi,r=new nu(40,24,16),i=new Float32Array(r.attributes.position.count*3),a=o0(G(e.sky[0])),o=o0(G(e.sky[1])),s=o0(G(e.sky[2])),c=o0(G(e.gnd));for(let e=0;e<i.length/3;e++){let t=r.attributes.position.getY(e)/40,n=t>0?[0,1,2].map(e=>C1(C1(s[e],o[e],S1(t*3,0,1)),a[e],S1(t*1.4-.3,0,1))*1.25):[0,1,2].map(e=>C1(s[e],c[e],S1(-t*4,0,1))*.8);i.set(n,e*3)}r.setAttribute(`color`,new Ca(i,3)),n.add(new _s(r,new Eo({vertexColors:!0,side:1})));let l=(e,t,r,i,a,o)=>{let s=new _s(new tu(i,a),new Eo({color:new H(o,o*.96,o*.88),side:2}));s.position.set(e,t,r),s.lookAt(0,0,0),n.add(s)};return l(14,20,16,11,11,7),l(-18,14,10,5,12,3.4),l(4,12,-20,14,5,2.4),t=this.pm.fromScene(n,.03,.1,100).texture,this.envs.set(e.id,t),t}setLook(e,t,n=!0){let r=g0[e],i=y0[t]??y0.meadow;this.ready&&n&&this.post.rt&&(this.post.run(this.cam,this.time,this.focusDist(),9,!0),this.wipeT=0,this.post.comp.uniforms.uWK.value={bit8:1,bit16:1,hdpixel:1,blocky:1,micro:1,premium:0,neon:4,retro:4,hand:3,origami:3,ink:3,highpoly:2,cine:2,brick:1,clay:0,iso:0,lowpoly:2}[e],S0(this.post.comp.uniforms.uWCol.value,i.glow),this.kick=1),this.style=r,this.biome=i,this.post.setStyle(r),this.sky.set(i,r),this.floor.set(i),this.weather.set(i,r),this.scene.environment=this.env(i),S0(_1.uAbyss.value,i.abyss),S0(_1.uRim.value,i.rim),_1.uSunDir.value.set(...i.sunDir).normalize(),S0(this.sun.color,i.sun),this.sun.intensity=i.sunI,S0(this.hemi.color,i.amb),S0(this.hemi.groundColor,i.gnd),this.hemi.intensity=i.ambI,S0(this.scene.fog.color,i.fog),S0(_1.uSunCol.value,i.sun,1),S0(_1.uAmb.value,i.amb,Math.min(1.15,i.ambI)),r.shade===`unlit`&&_1.uAmb.value.lerp(new H(1,1,1),i.ambI>1.05?.85:.25),S0(this.glow.color,i.glow),this.glow.intensity=i.skyKind===2||i.skyKind===5||i.id===`cave`||i.id===`dusk`||i.id===`castle`?9:0,this.resize()}setDim(e,t={},n=!1){let r=Object.fromEntries(Object.entries(t).filter(e=>e[1]!==void 0));this.goal={...b0[e],...r},this.dim=e,n&&(this.view={...this.goal})}resize(e=innerWidth,t=innerHeight){this.W=e,this.H=t;let n=Math.min(devicePixelRatio||1,this.quality===2?2:this.quality===1?1.5:1);this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.portrait=S1((1.1-e/t)/.65,0,1),this.post.size(Math.round(e*n),Math.round(t*n),this.scale),_1.uRes.value.set(this.post.sw,this.post.sh),this.weather.u.uPx.value=this.post.sh}focusDist(){return this.cam.position.distanceTo(this.focus)}iris(e){this.irisDir=e,this.irisT=+(e<0)}update(e){this.time+=e,_1.uTime.value=this.time,_1.uStep.value=Math.floor(this.time*6)%32;let t=this.view,n=this.goal,r=this.blend;t.yaw=e0(t.yaw,n.yaw,r,e),t.pitch=T1(t.pitch,n.pitch,r,e),t.fov=Math.exp(T1(Math.log(t.fov),Math.log(n.fov),r*.9,e)),t.frame=T1(t.frame,n.frame,r*.8,e),t.ox=T1(t.ox,n.ox,r*.5,e),t.oy=T1(t.oy,n.oy,r*.6,e),t.fx=T1(t.fx??0,n.fx??0,r*.5,e),this.shake=Math.max(0,this.shake-e*1.9),this.kick=T1(this.kick,0,4,e),this.flash=T1(this.flash,0,7,e),this.hurt=T1(this.hurt,0,3,e),this.wipeT<1&&(this.wipeT=Math.min(1,this.wipeT+e/.85)),this.irisDir&&(this.irisT=S1(this.irisT+this.irisDir*e/.42,0,1),this.irisT===1&&(this.irisDir=0));let i=(t.fov+this.kick*Math.min(9,t.fov*.18))*Math.PI/180,a=t.frame*(1+this.portrait*.42),o=a/2/Math.tan(i/2),s=S1(t.pitch+this.pitchAdd,.02,1.35),c=t.yaw+this.yawAdd,l=Math.cos(s),u=Math.sin(s),d=Math.sin(c),f=Math.cos(c),p=this.look.copy(this.target);if(p.x+=t.ox*f,p.z-=t.ox*d,p.y+=t.oy,p.x+=t.fx??0,this.shake>0){let e=this.shakeK*this.shake*this.shake*.7*a/12,t=this.time*31;p.x+=Math.sin(t*1.1)*e,p.y+=Math.sin(t*1.7+2)*e,p.z+=Math.sin(t*1.3+4)*e}let m=this.cam;if(m.position.set(p.x+d*l*o,p.y+u*o,p.z+f*l*o),m.fov=i*180/Math.PI,m.near=Math.max(.25,o-95),m.far=o+this.biome.fogF+60,m.lookAt(p),m.updateProjectionMatrix(),m.updateMatrixWorld(),this.post.style.post.px&&t.fov<5){let e=a/this.post.sh,t=new B().setFromMatrixColumn(m.matrixWorld,0),n=new B().setFromMatrixColumn(m.matrixWorld,1),r=m.position.dot(t),i=m.position.dot(n);m.position.addScaledVector(t,Math.round(r/e)*e-r).addScaledVector(n,Math.round(i/e)*e-i),m.updateMatrixWorld()}let h=this.scene.fog;h.near=o+this.biome.fogN*.6,h.far=o+this.biome.fogF,_1.uAbyssY.value.set(this.floorY+this.abyssH,this.floorY+.5),this.sun.shadow.camera;let g=52/this.sun.shadow.mapSize.x,_=Math.round(p.x/g)*g,v=Math.round(p.z/g)*g,y=Math.round(this.target.y/g)*g;this.sun.target.position.set(_,y,v),this.sun.position.set(_,y,v).addScaledVector(_1.uSunDir.value,62),this.floor.mesh.position.set(p.x,this.floorY,p.z),this.floor.u.uCenter.value.copy(p),this.weather.u.uC.value.copy(p),this.sky.update(m,p);let b=this.post.comp.uniforms;b.uWipe.value=this.wipeT<1?(e=>(e=S1(e,0,1))*e*e*(e*(e*6-15)+10))(this.wipeT)*.999:1,b.uIris.value=this.irisT,b.uFlash.value=this.flash*this.flashK,b.uHurt.value=this.hurt,b.uDanger.value=this.danger;let x=this.focus.clone().project(m);b.uWC.value.set(S1(x.x*.5+.5,-.2,1.2),S1(x.y*.5+.5,-.2,1.2))}render(e){if(this.r.info.reset(),this.r.setRenderTarget(this.post.rt),this.r.render(this.scene,this.cam),this.post.run(this.cam,this.time,this.focusDist(),this.view.frame*.75),this.ready=!0,this.acc+=e,this.frames++,this.acc>1.5){let e=this.frames/this.acc;this.fps=e,this.auto&&!document.hidden&&(e<34?this.slow++:this.slow=Math.max(0,this.slow-1),this.slow>=2&&(this.slow=0,this.scale>.6?(this.scale*=.82,this.resize()):this.quality>0&&(this.setQuality(this.quality-1),this.resize()))),this.acc=0,this.frames=0}}fps=60;slow=0;flashK=1;shakeK=1},w0=new URL(`lv-ada-C4e3BOZb.webp`,import.meta.url).href,T0=new URL(`lv-ay-Ca9u67Mw.webp`,import.meta.url).href,E0=new URL(`lv-blok-BzyFDdwb.webp`,import.meta.url).href,ev=new URL(`lv-cekirdek-DK39cPqx.webp`,import.meta.url).href,tv=new URL(`lv-eskiz-CKuVmRHw.webp`,import.meta.url).href,nv=new URL(`lv-firtina-CJlLNtgd.webp`,import.meta.url).href,rv=new URL(`lv-gunluk-B5UxAYAw.webp`,import.meta.url).href,iv=new URL(`lv-kale-DstHk-It.webp`,import.meta.url).href,av=new URL(`lv-kil-Lnz3BC_3.webp`,import.meta.url).href,ov=new URL(`lv-kristal-zfI1pZcD.webp`,import.meta.url).href,sv=new URL(`lv-neon-Dnzio6Yw.webp`,import.meta.url).href,cv=new URL(`lv-tugla-BSuYEsvZ.webp`,import.meta.url).href,lv={mx:0,mz:0,jump:!1,jumpP:!1,abil:!1,abilP:!1,shiftP:!1},uv={run:8.5,auto:9.6,acc:72,air:44,fric:62,gUp:38,gDown:46,jump:14.5,fall:25,coy:.11,buf:.13,r:.34,h:1.5,step:.45,beat:.5},dv=e=>e-Math.floor(e);function fv(e,t,n=[0,0,0]){n[0]=e.x,n[1]=e.y,n[2]=e.z;let r=t/e.T+e.p;switch(e.k){case`move`:case`saw`:{let t=.5-.5*Math.cos(r*t0);e.a&&(n[0]+=e.a[0]*t,n[1]+=e.a[1]*t,n[2]+=e.a[2]*t);break}case`crush`:{let t=dv(r),i=t<.46?0:t<.54?((t-.46)/.08)**2:t<.68?1:1-w1((t-.68)/.32);n[0]+=e.a[0]*i,n[1]+=e.a[1]*i,n[2]+=e.a[2]*i;break}case`pend`:{let t=Math.sin(r*t0)*(e.a?.[0]??1.05),i=e.h,a=Math.sin(t)*i;n[1]-=Math.cos(t)*i,e.ax===`zy`?n[2]+=a:n[0]+=a;break}case`mob`:{let t=dv(r)*2,i=t<1?t:2-t;n[0]+=(e.a?.[0]??0)*i,n[2]+=(e.a?.[2]??0)*i;break}case`bat`:n[0]+=Math.cos(r*t0)*(e.a?.[0]??1.5),n[1]+=Math.sin(r*t0*2)*(e.a?.[1]??.6),n[2]+=Math.sin(r*t0)*(e.a?.[2]??0);break;case`cannon`:{let t=dv(r);n[0]+=e.a[0]*t,n[1]+=e.a[1]*t,n[2]+=e.a[2]*t}}return n}var pv=(e,t)=>(Math.floor(t/e.T+e.p)%2+2)%2===e.n,mv=(e,t)=>dv(t/e.T+e.p)<.46,hv=(e,t)=>dv(t/e.T+e.p)>.84,gv=new Set([`move`,`fall`,`phase`,`crush`,`belt`,`cloud`]),_v=class{lv;segs;st=new Map;en=new Map;ents=[];byId=new Map;checks=[];rails=[];killY=[];constructor(e){this.lv=e,this.segs=e.segs;let t=(e,t,n,r)=>{for(let i=Math.floor(t/8);i<=Math.floor(n/8);i++){let t=e.get(i);t||e.set(i,t=[]),t.push(r)}};for(let n of e.segs){this.killY.push(n.yMin-9);for(let e of n.blocks)t(this.st,e.x-e.w/2,e.x+e.w/2,e);for(let e of n.ents){this.ents.push(e),this.byId.set(e.id,e);let n=e.x-e.w/2-1.5,r=e.x+e.w/2+1.5;if(e.a){let t=e.k===`bat`?Math.abs(e.a[0]):0;n=Math.min(n,n+e.a[0])-t,r=Math.max(r,r+e.a[0])+t}e.k===`pend`&&(n-=e.h,r+=e.h),e.k===`rotor`&&(n-=e.w,r+=e.w),e.pts&&(n=Math.min(...e.pts.map(e=>e[0]))-1,r=Math.max(...e.pts.map(e=>e[0]))+1),t(this.en,n,r,e),e.k===`check`&&this.checks.push(e),e.k===`rail`&&this.rails.push(e)}}this.checks.sort((e,t)=>e.x-t.x)}segAt(e){let t=this.segs,n=0;for(;n<t.length-1&&e>=t[n].x1;)n++;return t[n]}near(e){return this.en.get(Math.floor(e/8))??[]}statics(e){return this.st.get(Math.floor(e/8))??[]}chaseAt(e){for(let t of this.lv.chases)if(e>=t.x0&&e<t.x1)return t;return null}};function vv(e,t){return{x:t[0],y:t[1],z:t[2],vx:0,vy:0,vz:0,yaw:Math.PI/2,ground:!1,gk:``,gid:-1,gx:0,gy:0,gz:0,coy:0,buf:0,rising:!1,air:0,wall:0,wallT:0,dash:0,dvx:0,dvz:0,cd:0,glide:0,glideOn:!1,pound:!1,shield:0,inv:0,hp:3,dead:0,rail:-1,rs:0,rv:0,railCd:0,flat:!1,cp:-1,stun:0,cloud:null,fall:{},kill:{},hero:e,done:!1,airT:0,boost:0,seg:0,bubble:0}}var yv=[0,0,0],bv=[0,0,0],xv=class{w;boxes=[];pool=[];ev=[];got=new Set;collect=!0;constructor(e){this.w=e}box(e,t,n,r,i,a,o,s,c,l){let u=this.pool[this.boxes.length];u||(u={x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,k:``,ow:!1,e:null,b:null},this.pool.push(u)),u.x0=e-r/2,u.x1=e+r/2,u.y1=t,u.y0=t-i,u.z0=n-a/2,u.z1=n+a/2,u.k=o,u.ow=s,u.e=c,u.b=l,this.boxes.push(u)}gather(e,t){this.boxes.length=0;let n=this.w,r=e.x,i=new Set;for(let t of[-1.2,1.2])for(let a of n.statics(r+t))i.has(a)||(i.add(a),Math.abs(a.y-e.y)<7+a.h&&this.box(a.x,a.y,a.z,a.w,a.h,a.d,a.k,!!a.ow,null,a));for(let a of[-1.2,1.2])for(let o of n.near(r+a))if(gv.has(o.k)&&!i.has(o)&&(i.add(o),o.k!==`phase`||pv(o,t))){if(o.k===`fall`){let n=e.fall[o.id];if(n!==void 0&&t-n>.55&&t-n<3.4)continue}fv(o,t,yv),this.box(yv[0],yv[1],yv[2],o.w,o.h,o.d,o.m??`wood`,!!o.ow,o,null)}e.cloud&&t-e.cloud.t<2.2&&this.box(e.cloud.x,e.cloud.y,e.cloud.z,2.4,.4,2.4,`cloud`,!0,null,null)}emit(e,t,n,r){this.ev.push({k:e,id:n,v:r,x:t.x,y:t.y,z:t.z})}hurt(e,t,n=0,r=0,i=!1){if(e.dead||e.bubble>0||!i&&e.inv>0)return;if(!i&&e.shield>0){e.shield=0,e.inv=.9,e.vy=8,this.emit(`block`,e);return}if(e.hp-=i?3:1,e.inv=1.3,e.rail=-1,e.dash=0,e.hp<=0){e.dead=1e-4,e.hp=0,this.emit(`die`,e);return}e.vy=9;let a=Math.hypot(n,r)||1;e.vx=n/a*7,e.vz=r/a*7,e.stun=.22,e.ground=!1,e.coy=0,this.emit(`hurt`,e)}respawn(e,t){let n=this.w.checks.find(t=>t.id===e.cp),r=t??(n?[n.x,n.y+.1,n.z]:this.w.lv.spawn),i=vv(e.hero,r);i.cp=e.cp,i.inv=1.4,i.seg=this.w.segAt(r[0]).i,Object.assign(e,i)}step(e,t,n,r){if(e.dead){e.dead+=r;return}e.done&&(e.vx*=.9,e.vz*=.9,t={...t,mx:0,mz:0,jumpP:!1,abilP:!1});let i=this.w,a=i.segAt(e.x);a.i!==e.seg&&(e.seg=a.i,e.flat=a.flat),a.shift&&t.shiftP&&(e.flat=!e.flat,this.emit(`shift`,e,void 0,+!!e.flat));let o=a.lock||e.flat,s=t.mx,c=o?0:t.mz;if(a.auto&&!e.done&&(s=1+S1(t.mx,-1,1)*.12),e.inv=Math.max(0,e.inv-r),e.cd=Math.max(0,e.cd-r),e.stun=Math.max(0,e.stun-r),e.shield=Math.max(0,e.shield-r),e.railCd=Math.max(0,e.railCd-r),e.boost=Math.max(0,e.boost-r),e.coy=Math.max(0,e.coy-r),e.wallT=Math.max(0,e.wallT-r),e.buf=t.jumpP?uv.buf:Math.max(0,e.buf-r),e.bubble>0){e.bubble-=r,e.vx+=(s*7-e.vx)*4*r,e.vz+=(c*7-e.vz)*4*r,e.vy+=(1.2-e.vy)*4*r,e.x+=e.vx*r,e.y+=e.vy*r,e.z+=e.vz*r,(t.jumpP||e.bubble<=0)&&(e.bubble=0,e.inv=1,e.vy=6);return}if(e.rail>=0){this.railStep(e,t,r),this.touch(e,n,a);return}let l=(e.ground?e.gk:``)===`ice`,u=(a.auto?uv.auto:uv.run)*(e.boost>0?1.55:1);if(e.stun<=0&&e.dash<=0){let t=Math.hypot(s,c),n=a.auto?1.12:1;t>n&&(s*=n/t,c*=n/t);let i=s*u,o=c*u,d=t>.05,f=(e.ground?l?16:d?uv.acc:uv.fric:d?uv.air:22)*(e.boost>0?1.6:1)*r,p=i-e.vx,m=o-e.vz,h=Math.hypot(p,m);h<=f?(e.vx=i,e.vz=o):(e.vx+=p/h*f,e.vz+=m/h*f),d&&(e.yaw=Math.atan2(s,c))}let d=(t,n)=>{e.vy=t,e.buf=0,e.coy=0,e.ground=!1,e.gid=-1,e.rising=!0,e.pound=!1,this.emit(n,e)};e.buf>0&&e.stun<=0&&(e.ground||e.coy>0?d(uv.jump,`jump`):e.hero===`nyx`&&e.wallT>0?(d(uv.jump*.96,`wall`),e.wall===1||e.wall===-1?e.vx=e.wall*8.5:e.vz=e.wall/2*8.5,e.yaw=Math.atan2(e.vx,e.vz),e.wallT=0):e.hero===`lumi`&&e.air<1&&(e.air++,d(uv.jump*.92,`djump`))),t.abilP&&e.stun<=0&&this.ability(e,t,n);let f=e.vy>0?e.rising&&!t.jump?uv.gUp*2.1:uv.gUp:uv.gDown;e.vy<=0&&(e.rising=!1);let p=uv.fall;if(e.glideOn=!1,e.hero===`alaz`&&!e.ground&&e.vy<0&&(t.jump||t.abil)&&e.glide<1.5&&!e.pound&&(e.glideOn=!0,e.glide===0&&this.emit(`glide`,e),e.glide+=r,p=2.1,f=60,e.vy<-2.1&&(e.vy=-2.1)),e.pound&&(p=34,f=130,e.vx*=.9,e.vz*=.9),e.dash>0?(e.dash-=r,e.vx=e.dvx,e.vz=e.dvz,e.vy=0,e.dash<=0&&(e.vx*=.5,e.vz*=.5)):e.vy=Math.max(-p,e.vy-f*r),this.gather(e,n),e.ground&&e.gid>=0){let t=i.byId.get(e.gid);if(t){fv(t,n,yv),fv(t,n-r,bv);let i=yv[0]-bv[0],a=yv[1]-bv[1],s=yv[2]-bv[2];e.x+=i,e.z+=o?0:s,e.y+=a,t.k===`belt`&&(e.x+=t.a[0]*r,o||(e.z+=t.a[2]*r))}}let m=uv.r,h=uv.h,g=e.ground,_=e.vy;e.wall=e.wallT>0?e.wall:0;let v=t=>e.z+m>t.z0&&e.z-m<t.z1,y=t=>{let n=t===0?e.vx:e.vz;t===0?e.x+=n*r:e.z+=n*r;for(let n of this.boxes){if(n.ow||!(e.x+m>n.x0&&e.x-m<n.x1&&v(n)&&e.y<n.y1-.03&&e.y+h>n.y0+.03))continue;if(n.y1-e.y<=uv.step&&e.vy<=.1&&!this.blocked(e,n.y1)){e.y=n.y1;continue}let r=e.x+m-n.x0,i=n.x1-(e.x-m),a=e.z+m-n.z0,o=n.z1-(e.z-m);if(t===0){if(Math.min(r,i)>.9)continue;r<i?(e.x=n.x0-m,e.vx>0&&(e.vx=0,e.wall=-1,e.wallT=.14)):(e.x=n.x1+m,e.vx<0&&(e.vx=0,e.wall=1,e.wallT=.14))}else{if(Math.min(a,o)>.9)continue;a<o?(e.z=n.z0-m,e.vz>0&&(e.vz=0,e.wall=-2,e.wallT=.14)):(e.z=n.z1+m,e.vz<0&&(e.vz=0,e.wall=2,e.wallT=.14))}}};y(0),o&&!e.flat?(e.z+=(0-e.z)*Math.min(1,9*r),e.vz=0):e.flat||y(2),e.wallT>0&&e.hero===`nyx`&&e.vy<-4&&(e.vy=-4);let b=e.y;e.y+=e.vy*r;let x=!1,S=null;for(let t of this.boxes){if(!(e.x+m>t.x0&&e.x-m<t.x1))continue;let i=v(t);if(!i&&!e.flat)continue;let a=t.ow||!i,o=t.e?.35:.12;if(e.vy<=.01&&b>=t.y1-o-Math.max(0,-e.vy*r)*0&&e.y<=t.y1+(g?.08:.001)){if(b<t.y1-o)continue;(!S||t.y1>S.y1)&&(S=t)}else!a&&e.y+h>t.y0&&e.y<t.y0&&e.vy>0?(e.y=t.y0-h,e.vy=t.e?.k===`crush`?-4:0,e.rising=!1):!a&&t.e?.k===`crush`&&e.y+h>t.y0&&e.y<t.y0&&e.ground&&this.hurt(e,n,e.x-(t.x0+t.x1)/2,0,!0)}if(S&&(e.y=S.y1,x=!0,e.gk=S.e?.k===`belt`?`belt`:S.k,e.gid=S.e?S.e.id:-1,e.flat&&!v(S)&&(e.z=S1(e.z,S.z0+m+.1,S.z1-m-.1)),S.e?.k===`fall`&&(e.fall[S.e.id]===void 0||n-e.fall[S.e.id]>3.4||n<e.fall[S.e.id])&&(e.fall[S.e.id]=n,this.emit(`crumble`,e,S.e.id)),e.vy=0),x&&!g&&(this.emit(`land`,e,void 0,-_),e.pound)){e.pound=!1,this.emit(`quake`,e);for(let t of i.near(e.x))(t.k===`mob`||t.k===`bat`)&&this.alive(e,t,n)&&(fv(t,n,yv),Math.hypot(yv[0]-e.x,yv[1]-e.y,yv[2]-e.z)<3.6&&(e.kill[t.id]=n,this.emit(`stomp`,e,t.id)))}if(g&&!x&&e.vy<=0&&(e.coy=uv.coy),e.ground=x,x?(e.air=0,e.glide=0,e.airT=0):(e.airT+=r,e.gid=-1),e.y<Math.min(i.killY[a.i],i.killY[Math.max(0,a.i-1)]))e.hp=0,e.dead=1e-4,this.emit(`die`,e,void 0,1);else{if(this.w.lv.open&&this.w.lv.bounds){let t=Math.hypot(e.x,e.z),n=this.w.lv.bounds;t>n&&(e.x*=n/t,e.z*=n/t)}this.touch(e,n,a)}}blocked(e,t){let n=uv.r-.04;for(let r of this.boxes)if(!r.ow&&e.x+n>r.x0&&e.x-n<r.x1&&e.z+n>r.z0&&e.z-n<r.z1&&t<r.y1-.02&&t+uv.h>r.y0+.02)return!0;return!1}alive(e,t,n){let r=e.kill[t.id];return r===void 0||n-r>8||n<r}ability(e,t,n){if(e.cd>0)return;let r=Math.hypot(t.mx,t.mz),i=r>.1?t.mx/r:Math.sin(e.yaw),a=r>.1?t.mz/r:Math.cos(e.yaw);switch(e.hero){case`lumi`:!e.ground&&e.air<1&&(e.air++,e.vy=uv.jump*.92,e.rising=!1,this.emit(`djump`,e));break;case`volt`:e.dash=.2,e.dvx=i*20,e.dvz=a*20,e.cd=.9,e.inv=Math.max(e.inv,.2),e.yaw=Math.atan2(i,a),this.emit(`dash`,e);break;case`granit`:e.ground?(e.shield=3.2,e.cd=5,this.emit(`shield`,e)):e.pound||(e.pound=!0,e.vy=-10,this.emit(`pound`,e));break;case`nyx`:{this.emit(`blink`,e);let t=3.4;for(this.gather(e,n);t>.4;t-=.3){let n={x:e.x+i*t,z:e.z+a*t},r=uv.r;if(!this.boxes.some(t=>!t.ow&&n.x+r>t.x0&&n.x-r<t.x1&&n.z+r>t.z0&&n.z-r<t.z1&&e.y<t.y1-.05&&e.y+uv.h>t.y0+.05))break}e.x+=i*Math.max(0,t),e.z+=a*Math.max(0,t),e.vy=Math.max(e.vy,2.5),e.cd=1.5,e.inv=Math.max(e.inv,.25),this.emit(`blink`,e);break}case`pofu`:e.cloud={x:e.x+i*.4,y:e.y-.12,z:e.z+a*.4,t:n},e.cd=2.4,e.vy<0&&(e.vy=0),this.emit(`cloud`,e)}}railStep(e,t,n){let r=this.w.byId.get(e.rail).pts;e.rv+=(13.5-e.rv)*n*2,e.rs+=e.rv*n;let i=e.rs,a=0,o=0;for(;a<r.length-1&&(o=Math.hypot(r[a+1][0]-r[a][0],r[a+1][1]-r[a][1],r[a+1][2]-r[a][2]),!(i<=o));a++)i-=o;let s=a>=r.length-1,c=Math.min(a,r.length-2),l=r[c],u=r[c+1];o=Math.hypot(u[0]-l[0],u[1]-l[1],u[2]-l[2]);let d=s?1:i/o,f=[(u[0]-l[0])/o,(u[1]-l[1])/o,(u[2]-l[2])/o];e.x=l[0]+(u[0]-l[0])*d,e.y=l[1]+(u[1]-l[1])*d+.12,e.z=l[2]+(u[2]-l[2])*d,e.vx=f[0]*e.rv*.8,e.vz=f[2]*e.rv*.8,e.vy=f[1]*e.rv,e.yaw=Math.atan2(f[0],f[2]),e.ground=!1,e.air=0,e.glide=0,e.buf>0?(e.buf=0,e.rail=-1,e.railCd=.35,e.vy=uv.jump,e.rising=!0,this.emit(`jump`,e)):s&&(e.rail=-1,e.railCd=.5,e.vy=Math.max(e.vy,9),e.rising=!1)}touch(e,t,n){let r=uv.r,i=uv.h;e.y+i/2;let a=e.flat,o=(t,n,o,s,c,l,u=0)=>Math.abs(e.x-t)<s/2+r-u&&e.y<n+c-u&&e.y+i>n+u&&(a||Math.abs(e.z-o)<l/2+r-u),s=(t,n,o,s)=>{let c=e.x-t,l=S1(n,e.y+.2,e.y+i-.2)-n,u=a?0:e.z-o;return c*c+l*l+u*u<(s+r*.7)**2};for(let n of this.w.near(e.x)){switch(n.k){case`gem`:this.collect&&!this.got.has(n.id)&&s(n.x,n.y,n.z,.62)&&(this.got.add(n.id),this.emit(`gem`,e,n.id));break;case`prism`:this.collect&&!this.got.has(n.id)&&s(n.x,n.y,n.z,.75)&&(this.got.add(n.id),this.emit(`prism`,e,n.id));break;case`check`:if(e.cp!==n.id&&o(n.x,n.y,n.z,2.4,5,12)){let t=this.w.byId.get(e.cp);(!t||n.x>t.x)&&(e.cp=n.id,e.hp=3,this.emit(`check`,e,n.id))}break;case`spring`:e.vy<=.5&&o(n.x,n.y,n.z,1.3,.62,1.3)&&(e.vy=n.n,e.rising=!1,e.ground=!1,e.gid=-1,e.air=0,e.glide=0,e.pound=!1,e.coy=0,n.a&&(e.vx=n.a[0],e.vz=n.a[2]),this.emit(`spring`,e,n.id));break;case`saw`:fv(n,t,yv),s(yv[0],yv[1],yv[2],n.w*.5-.12)&&this.hurt(e,t,e.x-yv[0],e.z-yv[2]);break;case`pend`:fv(n,t,yv),s(yv[0],yv[1],yv[2],n.w*.5-.1)&&this.hurt(e,t,e.x-yv[0],e.z-yv[2]);break;case`cannon`:dv(t/n.T+n.p)<.96&&(fv(n,t,yv),s(yv[0],yv[1],yv[2],.34)&&this.hurt(e,t,n.a[0],n.a[2]));break;case`rotor`:{let r=(t/n.T+n.p)*t0;for(let i=0;i<n.n;i++){let a=r+i*t0/n.n,o=Math.cos(a),c=Math.sin(a);for(let r=.7;r<=n.w;r+=.62)if(s(n.x+o*r,n.y+(n.ax===`xz`?0:c*r),n.z+(n.ax===`xz`?c*r:0),.2)){this.hurt(e,t,e.x-n.x,e.z-n.z),i=99;break}}break}case`laser`:mv(n,t)&&o(n.x,n.y-n.h/2,n.z,n.w,n.h,n.d,.1)&&this.hurt(e,t,-e.vx||1,-e.vz);break;case`fire`:mv(n,t)&&o(n.x,n.y,n.z,.8,n.h,.8,.1)&&this.hurt(e,t,-e.vx||1,-e.vz);break;case`wind`:if(o(n.x,n.y,n.z,n.w,n.h,n.d)){let t=n.a;e.vx+=t[0]/60,e.vz+=t[2]/60,t[1]&&(e.vy=Math.min(e.vy+t[1]/60,11),e.air=0,e.glide=0)}break;case`boost`:e.ground&&e.boost<.6&&o(n.x,n.y,n.z,n.w,.4,n.d)&&(e.boost<=0&&this.emit(`boost`,e,n.id),e.boost=.9,e.vx=Math.max(e.vx,15));break;case`mob`:case`bat`:if(this.alive(e,n,t)){fv(n,t,yv);let o=yv[1]+(n.k===`mob`?.95:.4),s=yv[1]+(n.k===`mob`?.45:0);Math.abs(e.x-yv[0])<.52+r&&(a||Math.abs(e.z-yv[2])<.52+r)&&e.y<o&&e.y+i>s-.45&&(e.vy<-1&&e.y>s-.15||e.dash>0||e.pound?(e.kill[n.id]=t,e.dash<=0&&(e.vy=Sv,e.rising=!0,e.air=0,e.glide=0,e.pound=!1),this.emit(`stomp`,e,n.id)):this.hurt(e,t,e.x-yv[0],e.z-yv[2]))}break;case`rail`:if(e.rail<0&&e.railCd<=0&&e.vy<=2&&e.dash<=0){let t=n.pts,r=0;for(let i=0;i<t.length-1;i++){let o=t[i],s=t[i+1],c=s[0]-o[0],l=s[1]-o[1],u=s[2]-o[2],d=Math.hypot(c,l,u),f=S1(((e.x-o[0])*c+(e.y-o[1])*l+(e.z-o[2])*u)/(d*d),0,1),p=o[0]+c*f,m=o[1]+l*f,h=o[2]+u*f;if(Math.hypot(e.x-p,a?0:e.z-h)<.95&&e.y-m<.7&&e.y-m>-.65&&!(i===t.length-2&&f>.9)){e.rail=n.id,e.rs=r+f*d,e.rv=Math.max(9,Math.hypot(e.vx,e.vz)),this.emit(`rail`,e,n.id);break}r+=d}}break;case`goal`:!e.done&&o(n.x,n.y-1,n.z,2.4,7,14)&&(e.done=!0,this.emit(`goal`,e,n.id));break;case`portal`:o(n.x,n.y,n.z,1.6,3,1.6)&&this.emit(`portal`,e,n.id)}if(e.dead)return}}},Sv=12.5;function Cv(e,t,n,r,i=1){let a=n-e.x,o=a>t.gap*1.6?t.speed*2.2:a>t.gap*1.12?t.speed*1.45:a>t.gap*.85?t.speed*1.1:a>t.gap*.45?t.speed*.97:t.speed*.86;e.v+=(o*i-e.v)*Math.min(1,r*2.4),e.x+=e.v*r,e.roar=Math.max(0,e.roar-r)}var wv=Math.PI/180,Tv=class{prims;min=[1e9,1e9,1e9];max=[-1e9,-1e9,-1e9];col=[0,0,0];em=0;gl=0;constructor(e,t=0){if(t>0){let n=e.filter(e=>e.op===`sub`||Math.max(e.s[0],e.t===`ball`||e.t===`box`?e.s[1]:0,e.t===`torus`?9:0,e.b?Math.hypot(e.b[0]-e.p[0],e.b[1]-e.p[1],e.b[2]-e.p[2])/2.6:0)>t*.58);e=(n.some(e=>e.op!==`sub`)?n:e).map(e=>e.op===`sub`?e:{...e,s:e.t===`torus`?[e.s[0],Math.max(e.s[1],t),0]:e.t===`cap`?[Math.max(e.s[0],t),Math.max(e.s[1],t),0]:e.t===`cone`?[Math.max(e.s[0],t),Math.max(e.s[1],t*.45),0]:[Math.max(e.s[0],t),Math.max(e.s[1],t),Math.max(e.s[2],t)]})}this.prims=e.map(e=>{let t=e.t===`cap`||e.t===`cone`,n=e.b??e.p,r=n[0]-e.p[0],i=n[1]-e.p[1],a=n[2]-e.p[2],o=e.rd??0,s=e.p[0],c=e.p[1],l=e.p[2],u;t?(s+=r/2,c+=i/2,l+=a/2,u=Math.hypot(r,i,a)/2+Math.max(e.s[0],e.s[1])):u=e.t===`ball`?Math.max(...e.s):e.t===`torus`?e.s[0]+e.s[1]:Math.hypot(e.s[0],e.s[1],e.t===`cyl`?0:e.s[2])+o*.3;let d=(e.k??0)*.4+.02;if(e.op!==`sub`&&e.op!==`paint`){let n=!e.r&&!t&&e.t!==`torus`?[e.s[0],e.s[1],e.t===`cyl`?e.s[0]:e.s[2]]:[u,u,u];[s,c,l].forEach((e,t)=>{this.min[t]=Math.min(this.min[t],e-n[t]-d),this.max[t]=Math.max(this.max[t],e+n[t]+d)})}return{t:e.t,op:e.op===`sub`?1:e.op===`paint`?2:0,px:e.p[0],py:e.p[1],pz:e.p[2],m:e.r?function(e){let[t,n,r]=[e[0]*wv,e[1]*wv,e[2]*wv],i=Math.cos(t),a=Math.sin(t),o=Math.cos(n),s=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=[o*c,-o*l,s,a*s*c+i*l,-a*s*l+i*c,-a*o,-i*s*c+a*l,i*s*l+a*c,i*o];return new Float64Array([u[0],u[3],u[6],u[1],u[4],u[7],u[2],u[5],u[8]])}(e.r):null,a:e.s[0],b:e.s[1],c:e.s[2],bx:r,by:i,bz:a,bl2:r*r+i*i+a*a||1e-9,rd:o,k:e.k??0,c1:o0(G(e.c)),c2:e.c2===void 0?null:o0(G(e.c2)),e:e.e??0,g:e.g??.15,cx:s,cy:c,cz:l,rad:u}})}lt=0;one(e,t,n,r){let i=t-e.px,a=n-e.py,o=r-e.pz;if(e.t===`cap`||e.t===`cone`){let t=S1((i*e.bx+a*e.by+o*e.bz)/e.bl2,0,1);this.lt=t;let n=i-e.bx*t,r=a-e.by*t,s=o-e.bz*t;return Math.sqrt(n*n+r*r+s*s)-C1(e.a,e.b,t)}if(e.m){let t=e.m,n=t[0]*i+t[1]*a+t[2]*o,r=t[3]*i+t[4]*a+t[5]*o,s=t[6]*i+t[7]*a+t[8]*o;i=n,a=r,o=s}switch(e.t){case`ball`:{if(this.lt=S1(a/e.b*.5+.5,0,1),e.a===e.b&&e.b===e.c)return Math.sqrt(i*i+a*a+o*o)-e.a;let t=Math.sqrt((i/e.a)**2+(a/e.b)**2+(o/e.c)**2),n=Math.sqrt((i/(e.a*e.a))**2+(a/(e.b*e.b))**2+(o/(e.c*e.c))**2);return n<1e-9?-Math.min(e.a,e.b,e.c):t*(t-1)/n}case`box`:{this.lt=S1(a/e.b*.5+.5,0,1);let t=Math.abs(i)-e.a+e.rd,n=Math.abs(a)-e.b+e.rd,r=Math.abs(o)-e.c+e.rd,s=Math.max(t,0),c=Math.max(n,0),l=Math.max(r,0);return Math.sqrt(s*s+c*c+l*l)+Math.min(Math.max(t,n,r),0)-e.rd}case`cyl`:{this.lt=S1(a/e.b*.5+.5,0,1);let t=Math.sqrt(i*i+o*o)-e.a+e.rd,n=Math.abs(a)-e.b+e.rd,r=Math.max(t,0),s=Math.max(n,0);return Math.sqrt(r*r+s*s)+Math.min(Math.max(t,n),0)-e.rd}default:{this.lt=.5;let t=Math.sqrt(i*i+o*o)-e.a;return Math.sqrt(t*t+a*a)-e.b}}}dist(e,t,n){let r=1e9;for(let i of this.prims){if(i.op===2)continue;let a=Math.sqrt((e-i.cx)**2+(t-i.cy)**2+(n-i.cz)**2)-i.rad;if(i.op===0){if(a>r+i.k)continue;let o=this.one(i,e,t,n);if(i.k>0&&r<1e8){let e=Math.max(i.k-Math.abs(r-o),0)/i.k;r=Math.min(r,o)-e*e*i.k*.25}else o<r&&(r=o)}else{if(a>0&&-a<r){if(-a>r)r=-a;else if(a>i.k)continue}let o=-this.one(i,e,t,n);if(i.k>0){let e=Math.max(i.k-Math.abs(r-o),0)/i.k;r=Math.max(r,o)+e*e*i.k*.25}else o>r&&(r=o)}}return r}sample(e,t,n){let r=1e9,i=this.col;this.em=0,this.gl=.15;for(let a of this.prims){let o=this.one(a,e,t,n),s=this.lt;if(a.op===1)-o>r&&(r=-o);else if(a.op===2)o<0&&this.set(a,s);else if(a.k>0&&r<1e8){let e=S1(.5+.5*(r-o)/a.k,0,1),t=a.c2?[C1(a.c1[0],a.c2[0],s),C1(a.c1[1],a.c2[1],s),C1(a.c1[2],a.c2[2],s)]:a.c1,n=e*e*(3-2*e);i[0]=C1(i[0],t[0],n),i[1]=C1(i[1],t[1],n),i[2]=C1(i[2],t[2],n),this.em=C1(this.em,a.e,n),this.gl=C1(this.gl,a.g,n),r=C1(r,o,e)-a.k*e*(1-e)}else o<r&&(r=o,this.set(a,s))}return r}set(e,t){let n=this.col;e.c2?(n[0]=C1(e.c1[0],e.c2[0],t),n[1]=C1(e.c1[1],e.c2[1],t),n[2]=C1(e.c1[2],e.c2[2],t)):(n[0]=e.c1[0],n[1]=e.c1[1],n[2]=e.c1[2]),this.em=e.e,this.gl=e.g}},Ev=e=>typeof e==`number`?[e,e,e]:e,K=(e,t,n,r={})=>({t:`ball`,p:e,s:Ev(t),c:n,...r}),q=(e,t,n,r={})=>({t:`box`,p:e,s:Ev(t),c:n,rd:.04,...r}),ey=(e,t,n,r,i={})=>({t:`cyl`,p:e,s:[t,n,t],c:r,...i}),J=(e,t,n,r,i={})=>{let{r2:a,...o}=i;return{t:`cap`,p:e,b:t,s:[n,a??n,0],c:r,...o}},Y=(e,t,n,r,i={})=>({t:`cone`,p:e,b:t,s:[n,.012,0],c:r,...i}),ty=(e,t,n,r,i={})=>({t:`torus`,p:e,s:[t,n,0],c:r,...i}),ny=e=>({...e,op:`sub`}),ry=e=>({...e,op:`paint`}),iy=(...e)=>e.flatMap(e=>[e,ay(e)]),ay=e=>({...e,p:[-e.p[0],e.p[1],e.p[2]],b:e.b?[-e.b[0],e.b[1],e.b[2]]:void 0,r:e.r?[e.r[0],-e.r[1],-e.r[2]]:void 0}),oy=e=>({pos:[],nor:[],col:[],uv:[],fx:[],idx:e?[]:null});function sy(e,t,n=0){let r=Math.ceil((e.max[0]-e.min[0])/t)+3,i=Math.ceil((e.max[1]-e.min[1])/t)+3,a=Math.ceil((e.max[2]-e.min[2])/t)+3,o=e.min[0]-t,s=e.min[1]-t,c=e.min[2]-t,l=new Float32Array(r*i*a),u=r*i;for(let u=0,d=0;u<a;u++)for(let a=0;a<i;a++)for(let i=0;i<r;i++,d++){let r=o+i*t,f=s+a*t,p=c+u*t,m=e.dist(r,f,p);n&&Math.abs(m)<t*2&&(m+=(a0(r*5+7,f*5,p*5,2)-.5)*n),l[d]=m}let d=new Int32Array(r*i*a).fill(-1),f=[],p=[],m=[0,1,r,1+r,u,1+u,r+u,1+r+u],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let e=0;e<a-1;e++)for(let n=0;n<i-1;n++)for(let i=0;i<r-1;i++){let a=i+n*r+e*u,p=0;for(let e=0;e<8;e++)l[a+m[e]]<0&&(p|=1<<e);if(p===0||p===255)continue;let g=0,_=0,v=0,y=0;for(let[e,t]of h){if((p>>e&1)==(p>>t&1))continue;let n=l[a+m[e]],r=n/(n-l[a+m[t]]);g+=(e&1)+((t&1)-(e&1))*r,_+=(e>>1&1)+((t>>1&1)-(e>>1&1))*r,v+=(e>>2)+((t>>2)-(e>>2))*r,y++}d[a]=f.length/3,f.push(o+(i+g/y)*t,s+(n+_/y)*t,c+(e+v/y)*t)}for(let e=1;e<a-1;e++)for(let t=1;t<i-1;t++)for(let n=1;n<r-1;n++){let i=n+t*r+e*u,a=l[i]<0;if(a!==l[i+1]<0){let e=d[i],t=d[i-r],n=d[i-r-u],o=d[i-u];a?p.push(e,t,n,o):p.push(e,o,n,t)}if(a!==l[i+r]<0){let e=d[i],t=d[i-u],n=d[i-1-u],r=d[i-1];a?p.push(e,t,n,r):p.push(e,r,n,t)}if(a!==l[i+u]<0){let e=d[i],t=d[i-1],n=d[i-1-r],o=d[i-r];a?p.push(e,t,n,o):p.push(e,o,n,t)}}return{verts:f,quads:p}}function cy(e,t,n,r,i){if(!e.prims.length)return;let[a,o,s]=e.at,c=n*(e.res??1),l=new Tv(e.prims,t===`smooth`?0:t===`clay`?c*.5:t===`voxel`||t===`brick`?c*.48:c*.56),u=(e,t,n,c,l,u,d,f,p,m)=>{r.pos.push(e-a,t-o,n-s),r.nor.push(c[0],c[1],c[2]),r.col.push(l[0]*u,l[1]*u,l[2]*u),r.uv.push(d,f),r.fx.push(p,m),i?.()};if(t===`voxel`||t===`brick`)return function(e,t,n,r,i){let a=e.min.map((e,t)=>Math.floor(e/n-0)-1),o=e.max.map(e=>Math.ceil(e/n)+1),s=o[0]-a[0],c=o[1]-a[1],l=o[2]-a[2],u=new Uint8Array(s*c*l),d=(e,t,n)=>e<0||t<0||n<0||e>=s||t>=c||n>=l?0:u[e+t*s+n*s*c],f=n*.12;for(let t=0;t<l;t++)for(let r=0;r<c;r++)for(let i=0;i<s;i++)e.dist((a[0]+i+.5)*n,(a[1]+r+.5)*n,(a[2]+t+.5)*n)<f&&(u[i+r*s+t*s*c]=1);for(let o=0;o<l;o++)for(let l=0;l<c;l++)for(let c=0;c<s;c++){if(!d(c,l,o))continue;let s=(a[0]+c+.5)*n,u=(a[1]+l+.5)*n,f=(a[2]+o+.5)*n,p=[0,0,0],m=0,h=0,g=.95+r0(a[0]+c,a[1]+l,a[2]+o)*.1;for(let a of ly){let[_,v,y]=a.n;if(d(c+_,l+v,o+y))continue;e.sample(s+_*n*.42,u+v*n*.42,f+y*n*.42),p=[e.col[0]*g,e.col[1]*g,e.col[2]*g],m=e.em,h=e.gl;let b=i.pos.length/3,x=[];for(let e=0;e<4;e++){let t=e===1||e===2?1:-1,i=e>=2?1:-1,g=d(c+_+a.u[0]*t,l+v+a.u[1]*t,o+y+a.u[2]*t),b=d(c+_+a.v[0]*i,l+v+a.v[1]*i,o+y+a.v[2]*i),S=d(c+_+a.u[0]*t+a.v[0]*i,l+v+a.u[1]*t+a.v[1]*i,o+y+a.u[2]*t+a.v[2]*i),C=g&&b?0:3-(g+b+S);x.push(C),r(s+(_+a.u[0]*t+a.v[0]*i)*n/2,u+(v+a.u[1]*t+a.v[1]*i)*n/2,f+(y+a.u[2]*t+a.v[2]*i)*n/2,a.n,p,.58+C*.14,(t+1)/2,(i+1)/2,m,h)}x[0]+x[2]>x[1]+x[3]?i.idx.push(b,b+1,b+2,b,b+2,b+3):i.idx.push(b+1,b+2,b+3,b+1,b+3,b),t===`brick`&&v===1&&uy(s,u+n/2,f,n,p,m,r,i)}}}(l,t,c,u,r);let{verts:d,quads:f}=sy(l,c,t===`clay`?c*1.3:0);if(t===`smooth`||t===`clay`){let e=r.pos.length/3,n=c*.6;for(let e=0;e<d.length;e+=3){let r=d[e],i=d[e+1],a=d[e+2],o=l.dist(r+n,i,a)-l.dist(r-n,i,a),s=l.dist(r,i+n,a)-l.dist(r,i-n,a),c=l.dist(r,i,a+n)-l.dist(r,i,a-n),f=Math.hypot(o,s,c)||1;if(o/=f,s/=f,c/=f,t===`smooth`){let e=l.dist(r,i,a);r-=o*e,i-=s*e,a-=c*e}l.sample(r-o*.004,i-s*.004,a-c*.004);let p=S1(.55+l.dist(r+o*.12,i+s*.12,a+c*.12)/.12*.45,.45,1);u(r,i,a,[o,s,c],l.col,p,r,i,l.em,l.gl)}for(let t=0;t<f.length;t+=4)r.idx.push(e+f[t],e+f[t+1],e+f[t+2],e+f[t],e+f[t+2],e+f[t+3]);return}let p=e=>[d[e*3],d[e*3+1],d[e*3+2]],m=[[0,0],[1,0],[1,1],[0,1]];for(let e=0;e<f.length;e+=4){let n=[p(f[e]),p(f[e+1]),p(f[e+2]),p(f[e+3])],r=(n[0][0]+n[1][0]+n[2][0]+n[3][0])/4,i=(n[0][1]+n[1][1]+n[2][1]+n[3][1])/4,a=(n[0][2]+n[1][2]+n[2][2]+n[3][2])/4,o=r0(e,3,1)>.5;for(let s of o?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){let[o,d,f]=[n[s[0]],n[s[1]],n[s[2]]],p=d[0]-o[0],h=d[1]-o[1],g=d[2]-o[2],_=f[0]-o[0],v=f[1]-o[1],y=f[2]-o[2],b=h*y-g*v,x=g*_-p*y,S=p*v-h*_,C=Math.hypot(b,x,S);if(C<1e-9)continue;b/=C,x/=C,S/=C;let w=t===`low`?(o[0]+d[0]+f[0])/3:r,T=t===`low`?(o[1]+d[1]+f[1])/3:i,E=t===`low`?(o[2]+d[2]+f[2])/3:a,D=l.dist(w,T,E)+c*.12;l.sample(w-b*D,T-x*D,E-S*D);let ee=t===`low`?.93+r0(e,s[1],9)*.14:1;for(let e of s)u(n[e][0],n[e][1],n[e][2],[b,x,S],l.col,ee,m[e][0],m[e][1],l.em,l.gl)}}}var ly=[{n:[1,0,0],u:[0,0,-1],v:[0,1,0]},{n:[-1,0,0],u:[0,0,1],v:[0,1,0]},{n:[0,1,0],u:[1,0,0],v:[0,0,-1]},{n:[0,-1,0],u:[1,0,0],v:[0,0,1]},{n:[0,0,1],u:[1,0,0],v:[0,1,0]},{n:[0,0,-1],u:[-1,0,0],v:[0,1,0]}];function uy(e,t,n,r,i,a,o,s,c=8){let l=r*.3,u=r*.2,d=s.pos.length/3;for(let r=0;r<c;r++){let s=r/c*Math.PI*2,d=Math.cos(s),f=Math.sin(s);o(e+d*l,t,n+f*l,[d,0,f],i,.7,.5,.5,a,.6),o(e+d*l,t+u,n+f*l,[d*.7,.7,f*.7],i,1.08,.5,.5,a,.6)}let f=s.pos.length/3;o(e,t+u,n,[0,1,0],i,1.05,.5,.5,a,.6);for(let e=0;e<c;e++){let t=(e+1)%c;s.idx.push(d+e*2,d+e*2+1,d+t*2,d+t*2,d+e*2+1,d+t*2+1,d+e*2+1,f,d+t*2+1)}}var dy=[`ground`,`stone`,`wood`,`metal`,`ice`,`glow`,`brickw`],fy=dy.length*3,py=new Map,my=(e,t)=>{let n=e=>o0(G(e));switch(t){case`ground`:return{top:n(e.top),top2:n(e.top2),side:n(e.side),body:n(e.body),e:0};case`stone`:return{top:n(e.alt2),top2:s0(n(e.alt2),[1,1,1],.3),side:n(e.alt),body:n(e.alt),e:0};case`brickw`:return{top:n(e.side),top2:n(e.top2),side:n(e.side),body:n(e.body),e:0};case`wood`:return{top:c0(n(e.wood),1.25),top2:c0(n(e.wood),1.5),side:n(e.wood),body:c0(n(e.wood),.7),e:0};case`metal`:return{top:o0(G(0xb8c4d8)),top2:o0(G(0xe4ebf5)),side:o0(G(8753837)),body:o0(G(5858431)),e:0};case`ice`:return{top:o0(G(7128816)),top2:o0(G(0xb4e8ff)),side:o0(G(4892384)),body:o0(G(3835592)),e:.08};default:return{top:n(e.glow),top2:n(e.glow),side:n(e.glow),body:n(e.glow),e:.7}}},hy=class{st;b;o;r;constructor(e,t,n){this.st=e,this.b=t,this.o={...oy(!0),tex:[]},this.r=new n0(n)}v(e,t,n,r,i,a,o,s,c=0,l=.12,u=fy){let d=this.o;return d.pos.push(e,t,n),d.nor.push(r[0],r[1],r[2]),d.col.push(i[0]*a,i[1]*a,i[2]*a),d.uv.push(o,s),d.fx.push(c,l),d.tex.push(u),d.pos.length/3-1}quad(e,t,n,r,i,a,o,s,c=0,l=.12,u=fy){let d=this.v(...e,i,a,o[0],s[0][0],s[0][1],c,l,u);this.v(...t,i,a,o[1],s[1][0],s[1][1],c,l,u),this.v(...n,i,a,o[2],s[2][0],s[2][1],c,l,u),this.v(...r,i,a,o[3],s[3][0],s[3][1],c,l,u),this.o.idx.push(d,d+1,d+2,d,d+2,d+3)}tri(e,t,n,r,i=0,a=.1){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1;c[0]/=l,c[1]/=l,c[2]/=l;let u=this.v(...e,c,r,1,0,0,i,a);this.v(...t,c,r,1,1,0,i,a),this.v(...n,c,r,1,0,1,i,a),this.o.idx.push(u,u+1,u+2)}cube(e,t,n,r,i,a,o,s,c=0,l=.12,u=[fy,fy],d=.72,f=!1,p=1,m=1,h=0){let g=e=>e*p+h,_=e=>(e-i)*m;this.quad([e,i,a],[r,i,a],[r,i,n],[e,i,n],[0,1,0],o,[1,1,1,1],[[e,-a],[r,-a],[r,-n],[e,-n]],c,l,u[0]),f||this.quad([e,t,n],[r,t,n],[r,t,a],[e,t,a],[0,-1,0],s,[d,d,d,d].map(e=>e*.8),[[e,n],[r,n],[r,a],[e,a]],c,l,u[1]);let v=[d,d,1,1];this.quad([e,t,a],[r,t,a],[r,i,a],[e,i,a],[0,0,1],s,v,[[g(e),_(t)],[g(r),_(t)],[g(r),0],[g(e),0]],c,l,u[1]),this.quad([r,t,n],[e,t,n],[e,i,n],[r,i,n],[0,0,-1],s,v,[[g(-r),_(t)],[g(-e),_(t)],[g(-e),0],[g(-r),0]],c,l,u[1]),this.quad([r,t,a],[r,t,n],[r,i,n],[r,i,a],[1,0,0],s,v,[[g(-a),_(t)],[g(-n),_(t)],[g(-n),0],[g(-a),0]],c,l,u[1]),this.quad([e,t,n],[e,t,a],[e,i,a],[e,i,n],[-1,0,0],s,v,[[g(n),_(t)],[g(a),_(t)],[g(a),0],[g(n),0]],c,l,u[1])}round(e,t,n,r,i,a,o,s,c,l,u,d=0,f=.12,p=!0,m){let h=[r/2,i/2,a/2],g=t-i/2;o=Math.min(o,h[0]*.98,h[1]*.98,h[2]*.98);let _=[h[0]-o,h[1]-o,h[2]-o],v=e=>{let t=_[e],n=[-h[e],-h[e]+o*.3,-t],r=Math.max(1,Math.round(t*2/c));for(let e=1;e<=r;e++)n.push(-t+t*2*e/r);return n.push(h[e]-o*.3,h[e]),n},y=[v(0),v(1),v(2)],b=this.o,x=(t,r,a,c)=>{let v=y[t],x=y[r],S=b.pos.length/3,C=((r-t+3)%3==1?1:-1)*c<0;for(let y of x)for(let b of v){let v=[0,0,0];v[t]=b,v[r]=y,v[a]=c*h[a];let x=v.map((e,t)=>S1(e,-_[t],_[t])),S=[v[0]-x[0],v[1]-x[1],v[2]-x[2]],C=Math.hypot(S[0],S[1],S[2])||1;S[0]/=C,S[1]/=C,S[2]/=C;let w=x[0]+S[0]*o,T=x[1]+S[1]*o,E=x[2]+S[2]*o,D=e+w,ee=g+T,O=n+E;if(s){let e=p&&S[1]>.3?.08:1,t=(i0(D*.9+5,ee*.9,O*.9)-.45)*s*e+(i0(D*2.6,ee*2.6+9,O*2.6)-.5)*s*.4*e;w+=S[0]*t,T+=S[1]*t,E+=S[2]*t}let k=S1(S[1]*1.5,0,1),A=.66+.34*S1((T+h[1])/Math.max(1.2,i),0,1),te=s0(u,l,k);m&&(T+=w*m[0]+E*m[1]),this.v(e+w,g+T,n+E,S,te,A,D,O+ee,d,f)}let w=v.length;for(let e=0;e<x.length-1;e++)for(let t=0;t<w-1;t++){let n=S+e*w+t;C?b.idx.push(n,n+w,n+1,n+1,n+w,n+w+1):b.idx.push(n,n+1,n+w,n+1,n+w+1,n+w)}};x(0,1,2,1),x(0,1,2,-1),x(2,0,1,1),x(2,0,1,-1),x(1,2,0,1),x(1,2,0,-1)}edges(e,t,n,r,i,a,o,s,c,l,u=0){let d=this.r,f=(e,t)=>{let n=u?Math.max(1,Math.round(Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])/1.6)):1,r=e,i=u?.12:0,a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]].map(e=>Math.sign(e)*i);r=[e[0]-a[0],e[1]-a[1],e[2]-a[2]];let f=[t[0]+a[0],t[1]+a[1],t[2]+a[2]];for(let t=1;t<=n;t++){let i=t/n,a=[r[0]+0,0,0],p=()=>t<n?d.range(-u,u):0;a[0]=e[0]+(f[0]-e[0])*i+p(),a[1]=e[1]+(f[1]-e[1])*i+p(),a[2]=e[2]+(f[2]-e[2])*i+p(),this.beam(r,a,o*(u?d.range(.7,1.35):1),s,c,l),r=a}},p=[e,r],m=[t,i],h=[n,a];for(let t of m){for(let n of h)f([e,t,n],[r,t,n]);for(let e of p)f([e,t,n],[e,t,a])}for(let e of p)for(let n of h)f([e,t,n],[e,i,n])}bend(e,t,n,r,i,a){let o=this.o,s=Math.cos(a),c=Math.sin(a);for(let a=e;a<o.pos.length;a+=3){let e=o.pos[a]-t,l=o.pos[a+2]-n;o.pos[a]=r+e*s+l*c,o.pos[a+2]=i-e*c+l*s;let u=o.nor[a],d=o.nor[a+2];o.nor[a]=u*s+d*c,o.nor[a+2]=-u*c+d*s}}beam(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.hypot(o,s,c);if(l<1e-5)return;let u=[o/l,s/l,c/l],d=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],f=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],p=Math.hypot(f[0],f[1],f[2]);f.forEach((e,t)=>f[t]/=p);let m=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],h=(e,t,r)=>[e[0]+(f[0]*t+m[0]*r)*n,e[1]+(f[1]*t+m[1]*r)*n,e[2]+(f[2]*t+m[2]*r)*n],g=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let n=0;n<4;n++){let[o,s]=[g[n],g[(n+1)%4]],c=[0,0,0],l=[(o[0]+s[0])/2,(o[1]+s[1])/2];for(let e=0;e<3;e++)c[e]=f[e]*l[0]+m[e]*l[1];this.quad(h(e,o[0],o[1]),h(t,o[0],o[1]),h(t,s[0],s[1]),h(e,s[0],s[1]),c,r,[1,1,1,1],[[0,0],[1,0],[1,1],[0,1]],i,a),this.o.idx.push(...this.o.idx.splice(-6).reverse())}}add(e){let t=this.st,n=this.r,{x:r,y:i,z:a,w:o,h:s,d:c,k:l}=e,u=my(this.b,l),d=r-o/2,f=r+o/2,p=a-c/2,m=a+c/2,h=i-s,g=dy.indexOf(l)*3,_=l===`metal`||l===`ice`?.75:.1;switch(t.block){case`tile`:{let t=u.e,n=[1,1,1],r=Math.max(h,i-1);this.cube(d,r,p,f,i,m,n,n,t,.1,[g,g+1],r>h?.94:.8,r>h),r>h&&this.cube(d,h,p,f,r,m,n,n,t,.1,[g+2,g+2],.6),e.isle&&!e.bare&&this.steps(e,(e,t,r,i,a,o)=>this.cube(e,t,r,i,a,o,n,n,0,.1,[g+2,g+2],.6));break}case`cell`:{let r=t.den>=6?.25:.5,a=l===`ground`?r:0;if(a){this.cube(d,i-a,p,f,i,m,u.top,u.top,u.e,_,void 0,.92,!0),this.cube(d,h,p,f,i-a,m,u.side,u.body,u.e,_,void 0,.62);let t=(e,t,n)=>{n===0?this.quad([e,i-a-t,m+.03],[e+r,i-a-t,m+.03],[e+r,i-a,m+.03],[e,i-a,m+.03],[0,0,1],u.top,[.82,.82,.95,.95],[[e,-a-t],[e+r,-a-t],[e+r,-a],[e,-a]]):n===1?this.quad([f+.03,i-a-t,e+r],[f+.03,i-a-t,e],[f+.03,i-a,e],[f+.03,i-a,e+r],[1,0,0],u.top,[.82,.82,.95,.95],[[-e-r,-a-t],[-e,-a-t],[-e,-a],[-e-r,-a]]):this.quad([d-.03,i-a-t,e],[d-.03,i-a-t,e+r],[d-.03,i-a,e+r],[d-.03,i-a,e],[-1,0,0],u.top,[.82,.82,.95,.95],[[e,-a-t],[e+r,-a-t],[e+r,-a],[e,-a]])};if(s>.8){for(let e=d;e<f-.01;e+=r)n.chance(.55)&&t(e,r*n.int(1,2),0);for(let e=p;e<m-.01;e+=r)n.chance(.5)&&t(e,r*n.int(1,2),1),n.chance(.5)&&t(e,r*n.int(1,2),2)}if(!e.bare){let e=Math.min(60,Math.round(o*c*(r<.4?1.6:.7))),t=r<.4?.125:.25;for(let r=0;r<e;r++){let e=Math.floor(n.range(d,f-t)/t)*t,r=Math.floor(n.range(p,m-t)/t)*t,a=t*(n.chance(.3)?1:.5);this.cube(e,i,r,e+t,i+a,r+t,u.top2,u.top,0,.1,void 0,.8,!0)}}}else this.cube(d,h,p,f,i,m,u.top,u.side,u.e,_,void 0,.7);e.isle&&!e.bare&&this.steps(e,(e,t,n,r,i,a)=>this.cube(e,t,n,r,i,a,u.body,u.body,0,.1,void 0,.6));break}case`brick`:{let t=l===`ground`?[u.side,u.body]:[u.side,u.side],n=i,r=0;for(;n>h+.01;){let e=Math.max(h,n-.5),i=r===0?u.top:t[r%2];this.cube(d,e,p,f,n,m,i,i,u.e,.55,void 0,.92,e>h+.01,.5,2,r%2*.5),n=e,r++}let a=(e,t,n,r,i,a,o,s,c,l)=>{this.v(e,t,n,r,i,a,o,s,c,l)},s=Math.max(1,Math.round(o)),g=Math.max(1,Math.round(c)),_=o*c>60?6:10;for(let e=0;e<s;e++)for(let t=0;t<g;t++){let n=.94+r0(e+d,t+p,3)*.12;uy(d+(e+.5)*o/s,i-.005,p+(t+.5)*c/g,Math.min(o/s,c/g),c0(u.top,n),u.e,a,this.o,_)}e.isle&&!e.bare&&this.steps(e,(e,t,n,r,i,a)=>this.cube(e,t,n,r,i,a,u.body,u.body,0,.55,void 0,.6,!1,.5,2));break}case`round`:{let g=t.id,v=g===`clay`?.2:g===`iso`?0:.42,y=g===`clay`?.3:g===`iso`?.16:.24,b=g===`iso`?2.5:.8;if(l===`ground`&&s>.7){if(this.round(r,i-.18,a,o-.1,s-.18,c-.1,y,v,b,u.side,u.body,0,.1,!1),e.isle&&!e.bare){let e=Math.min(o,c),t=o*.78,i=c*.78,s=h+.3;for(let o=0;o<2+ +(e>5);o++){let o=1.3+e*.16;this.round(r+n.range(-.4,.4),s,a+n.range(-.3,.3),t,o,i,.5,v*1.6,b,u.body,c0(u.body,.8),0,.1,!1),s-=o*.7,t*=.62,i*=.62}}this.round(r,i,a,o+.16,.42,c+.16,.19,g===`iso`?0:.1,g===`iso`?2.5:.7,u.top,s0(u.top,u.side,.12),0,.08);let t=Math.round((o+c)*.9);for(let e=0;e<t;e++){let e=n.next()*(o*2+c*2),t=n.range(.25,.85),r=n.range(.3,.62),a,s;e<o?(a=d+e,s=m):e<o*2?(a=d+e-o,s=p):e<o*2+c?(a=f,s=p+e-o*2):(a=d,s=p+e-o*2-c),a=S1(a,d+r/2,f-r/2),s=S1(s,p+r/2,m-r/2),e<o?s=m:e<2*o?s=p:a=e<2*o+c?f:d,this.round(a,i-.14,s,r,t,r*.55+.1,.16,0,3,u.top,s0(u.top,u.side,.15),0,.08)}!e.bare&&g!==`clay`&&this.blades(d,f,p,m,i,g===`iso`?.5:1.7,u.top2,u.top)}else this.round(r,i,a,o,s,c,Math.min(y,s*.42),l===`metal`||l===`ice`||l===`glow`?0:v*.4,b,u.top,u.side,u.e,_);break}case`poly`:case`fold`:this.poly(e,u,t.block===`fold`);break;case`wire`:{let e=u.top;this.cube(d+.03,h+.03,p+.03,f-.03,i-.03,m-.03,e,u.side,u.e*.35,0,void 0,.8),this.edges(d,h,p,f,i,m,.045,e,0,1),s>1.4&&this.edges(d,i-.35,p,f,i-.35,m,.02,u.side,0,1);break}case`sketch`:{let t=[.012,.013,.02],r=l===`ground`?.35:0;if(r?(this.cube(d,i-r,p,f,i,m,u.top,u.top2,0,0,void 0,.98,!0),this.cube(d,h,p,f,i-r,m,u.side,u.body,0,0,void 0,.92),this.edges(d,i-r,p,f,i,m,.03,t,0,0,.035)):this.cube(d,h,p,f,i,m,u.top,u.side,u.e,0,void 0,.94),this.edges(d,h,p,f,i,m,.042,t,0,0,.05),r&&!e.bare)for(let e=0;e<o*c*.35;e++){let e=n.range(d+.2,f-.2),r=n.range(p+.2,m-.2);for(let a=-1;a<=1;a++)this.beam([e+a*.08,i,r],[e+a*.2,i+n.range(.18,.38),r],.02,t,0,0)}}}t.block===`tile`&&l===`ground`&&!e.bare&&t.den>=16&&this.tufts(d,f,p,m,i,u)}steps(e,t){let n=this.r,{w:r,d:i}=e,a=e.y-e.h,o=Math.min(4,1+Math.floor(Math.min(r,i)/2.2));for(let s=0;s<o;s++){r=Math.max(1,Math.round(r*.72)),i=Math.max(1,Math.round(i*.74));let o=n.int(1,2),s=Math.round((e.x+n.range(-.6,.6)-r/2)*2)/2,c=Math.round((e.z+n.range(-.5,.5)-i/2)*2)/2;t(s,a-o,c,s+r,a,c+i),a-=o}}get otsuz(){return[`castle`,`cave`,`core`,`crystal`,`nightcity`,`bloodmoon`,`dusk`,`neon`,`factory`,`furnace`].includes(this.b.id)}tufts(e,t,n,r,i,a){if(this.otsuz)return;let o=this.r,s=1/8,c=Math.min(40,(t-e)*(r-n)*.5);for(let l=0;l<c;l++){let c=Math.floor(o.range(e,t-s)/s)*s,l=Math.floor(o.range(n,r-s)/s)*s,u=o.chance(.12),d=u?o0(G(o.chance(.5)?this.b.accent:this.b.glow)):a.top2,f=u?s*3:s*o.int(1,3);this.cube(c,i,l,c+s,i+f,l+s,u?d:a.top2,a.top,0,.1,void 0,.8,!0),u&&this.cube(c-s,i+f,l-s,c+s*2,i+f+s,l+s*2,d,d,.1,.1,void 0,.85)}}blades(e,t,n,r,i,a,o,s){if(this.otsuz)return;let c=this.r,l=Math.min(160,(t-e)*(r-n)*a);for(let a=0;a<l;a++){let a=c.range(e+.05,t-.05),l=c.range(n+.05,r-.05),u=c.next()*6.28,d=c.range(.03,.06),f=c.range(.14,.42),p=Math.cos(u)*d,m=Math.sin(u)*d,h=c.range(-.12,.12),g=c.range(-.12,.12),_=s0(s,o,c.next()),v=[h,1,g];for(let e of[1,-1]){let t=this.v(a-p*e,i-.03,l-m*e,v,_,.7,0,0);this.v(a+p*e,i-.03,l+m*e,v,_,.7,1,0),this.v(a+h,i+f,l+g,v,_,1.15,.5,1),this.o.idx.push(t,t+1,t+2)}}}poly(e,t,n){let r=this.r,{x:i,y:a,z:o,w:s,h:c,d:l,k:u}=e,d=Math.max(2,Math.round(s/(n?1.4:1.25))),f=Math.max(2,Math.round(l/(n?1.4:1.25))),p=i-s/2,m=o-l/2,h=[],g=u!==`ground`,_=g||n?0:.22;for(let e=0;e<=f;e++){h.push([]);for(let t=0;t<=d;t++){let i=t===0||e===0||t===d||e===f;h[e].push([p+s*t/d+(i&&(t===0||t===d)?g?0:r.range(0,.1)*(t?1:-1):r.range(-_,_)*(s/d)),a-(i?g?0:.03:0)+(g||i?0:n?(t+e)%2?.05:-.03:r.range(-.05,.05)),m+l*e/f+(i&&(e===0||e===f)?g?0:r.range(0,.1)*(e?1:-1):r.range(-_,_)*(l/f))])}}for(let e=0;e<f;e++)for(let i=0;i<d;i++){let a=h[e][i],o=h[e][i+1],s=h[e+1][i+1],c=h[e+1][i],l=s0(t.top,t.top2,r.next()*(n?.25:.5)),u=n?c0(l,.9):s0(t.top,t.top2,r.next()*.5);(i+e)%2?(this.tri(a,c,o,l,t.e),this.tri(o,c,s,u,t.e)):(this.tri(a,c,s,l,t.e),this.tri(a,s,o,u,t.e))}let v=[];for(let e=0;e<=d;e++)v.push(h[f][e]);for(let e=f-1;e>=0;e--)v.push(h[e][d]);for(let e=d-1;e>=0;e--)v.push(h[0][e]);for(let e=1;e<f;e++)v.push(h[e][0]);let y=[],b=Math.min(.4,c*.3);if(u===`ground`&&y.push({y:a-b,s:1,c:t.top}),y.push({y:a-c*(e.isle?.85:1),s:e.isle?.93:1,c:t.side}),e.isle&&!e.bare){let e=Math.min(s,l);y.push({y:a-c-e*.28,s:.66,c:t.body},{y:a-c-e*.62-.4,s:.26,c:t.body})}let x=v;y.forEach((a,s)=>{let c=v.map((t,c)=>{let l=s===0&&u===`ground`?n?c%2*-.18:r.range(-.22,.05):e.isle?r.range(-.25,.25):0,d=a.s*(g||s===0?1:1+r.range(-.06,.05))*(n&&s>0&&c%2?.93:1);return[i+(t[0]-i)*d,a.y+l,o+(t[2]-o)*d]});for(let e=0;e<v.length;e++){let i=(e+1)%v.length,o=r.range(.9,1.06),s=n?o*(e%2?.86:1.05):r.range(.86,1.02);this.tri(x[e],c[e],x[i],c0(a.c,o),t.e),this.tri(x[i],c[e],c[i],c0(a.c,s),t.e)}x=c});let S=[i,y[y.length-1].y-(e.isle&&!e.bare?.7:0),o];for(let e=0;e<x.length;e++)this.tri(x[e],S,x[(e+1)%x.length],c0(t.body,.8),t.e);if(u===`ground`&&!e.bare&&!this.otsuz){let e=s*l*.5;for(let n=0;n<e;n++){let e=r.range(p+.2,p+s-.2),n=r.range(m+.2,m+l-.2),i=r.range(.15,.38),o=r.next()*6.28,c=Math.cos(o)*.07,u=Math.sin(o)*.07;for(let r of[1,-1])this.tri([e-c*r,a-.03,n-u*r],[e+c*r,a-.03,n+u*r],[e+u,a+i,n+c],t.top2)}}}geometry(){let e=this.o;if(!e.pos.length)return null;let t=new mo;return t.setAttribute(`position`,new Ea(e.pos,3)),t.setAttribute(`normal`,new Ea(e.nor,3)),t.setAttribute(`color`,new Ea(e.col,3)),t.setAttribute(`uv`,new Ea(e.uv,2)),t.setAttribute(`fx`,new Ea(e.fx,2)),t.setAttribute(`tex`,new Ea(e.tex,1)),t.setIndex(e.idx),t.computeBoundingSphere(),t.computeBoundingBox(),t}},gy=e=>e===`smooth`||e===`clay`||e===`voxel`||e===`brick`;function _y(e){let t=new Map([[`root`,0]]);return e.parts.forEach(e=>{t.has(e.n)||t.set(e.n,t.size)}),t}function vy(e,t,n,r){let i=oy(gy(t)),a=[];if(r){let r=_y(e),o=t===`voxel`||t===`brick`;for(let s of e.parts){let e=r.get(s.n);cy(o?{...s,res:1}:s,t,n,i,()=>a.push(e))}}else cy({n:`a`,at:[0,0,0],prims:e.parts.flatMap(e=>e.prims)},t,n,i);return{pos:new Float32Array(i.pos),nor:new Float32Array(i.nor),col:new Float32Array(i.col),uv:new Float32Array(i.uv),fx:new Float32Array(i.fx),idx:i.idx?new Uint32Array(i.idx):null,bones:r?new Uint8Array(a):null}}var yy=new Map;function by(e){let t=new mo,n=(e,n,r)=>t.setAttribute(e,new Ca(n,r));if(n(`position`,e.pos,3),n(`normal`,e.nor,3),n(`color`,e.col,3),n(`uv`,e.uv,2),n(`fx`,e.fx,2),e.idx&&t.setIndex(new Ca(e.idx,1)),e.bones){let r=e.bones.length,i=new Uint8Array(r*4),a=new Float32Array(r*4);for(let t=0;t<r;t++)i[t*4]=e.bones[t],a[t*4]=1;n(`skinIndex`,i,4),n(`skinWeight`,a,4),t.boundingSphere=new ro(new B(0,.9,0),3)}else t.computeBoundingSphere();return t}var xy=(e,t)=>`${e.id}|${t.mode}|${t.cell}`,Sy=(e,t,n)=>`${e.id}|S|${t.mode}|${n}`;function Cy(e,t){let n=xy(e,t),r=yy.get(n);return r||(r=by(vy(e,t.mode,t.cell,!0)),yy.set(n,r)),r}function wy(e,t,n){let r=Sy(e,t,n),i=yy.get(r);return i||(i=by(vy(e,t.mode,n,!1)),yy.set(r,i)),i}var Ty=null,Ey=0,e2=0,t2=new Map,n2=new Map;function r2(e){let t={mode:e.mode,cell:e.cell},n=e.skin?xy(e.def,t):Sy(e.def,t,e.cell);if(yy.has(n))return Promise.resolve();let r=n2.get(n);if(r)return r;let i=function(){if(Ty)return Ty;Ty=[];try{let e=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-2));for(let t=0;t<e;t++){let e=new Worker(new URL(new URL(`worker-DSAwesnQ.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{let t=t2.get(e.data.id);t&&(t2.delete(e.data.id),yy.has(t.key)||yy.set(t.key,by(e.data.r)),n2.delete(t.key),t.ok())},e.onerror=()=>{Ty=[],t2.forEach(e=>e.ok()),t2.clear(),n2.clear()},Ty.push(e)}}catch{Ty=[]}return Ty}();if(!i.length)return Promise.resolve();let a=new Promise(t=>{let r=e2++;t2.set(r,{key:n,ok:t}),i[Ey++%i.length].postMessage({id:r,...e})});return n2.set(n,a),a}var i2=class{def;root=new si;bones={};rest={};mesh;skeleton;constructor(e,t,n){this.def=e;let r=_y(e),i=[],a=new Map,o=new nc;o.name=`root`,i[0]=o,a.set(`root`,new B),this.bones.root=o,this.rest.root=new B;for(let t of e.parts){let e=new nc;e.name=t.n;let n=new B(...t.at);a.set(t.n,n);let o=t.up&&a.has(t.up)?t.up:`root`;e.position.copy(n).sub(a.get(o)),this.bones[o].add(e),this.bones[t.n]=e,this.rest[t.n]=e.position.clone(),i[r.get(t.n)]=e}this.skeleton=new oc(i,i.map(()=>new ir)),this.mesh=new tc(t,n),this.mesh.add(o),this.mesh.bind(this.skeleton,new ir),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root.add(this.mesh)}restyle(e,t){this.mesh.geometry=e,this.mesh.material=t}dispose(){this.skeleton.dispose()}},a2=(e,t)=>({id:e,parts:[{n:`a`,at:[0,0,0],prims:t}]}),o2={tree:{h:5,make:(e,t)=>{let n=[J([0,-.2,0],[.12,2.1,.05],.3,e.wood,{r2:.2}),J([.1,1.5,0],[.75,2.4,.2],.13,e.wood,{k:.15})];n.push(K([.1,3.3,0],[1.35,1.15,1.3],e.leaf,{c2:e.leaf2}));for(let r=0;r<6;r++){let i=r*1.05+t.next();n.push(K([Math.cos(i)*1.05,2.8+t.next()*1.1,+Math.sin(i)],[.75,.62,.72],e.leaf,{c2:e.leaf2,k:.25}))}return n}},pine:{h:6,make:e=>[ey([0,.6,0],.22,.8,e.wood),...[0,1,2,3].map(t=>({t:`cone`,p:[0,1.25+t*1.05,0],b:[0,3+t*1,0],s:[1.35-t*.27,.05,0],c:e.leaf,c2:e.leaf2}))].map((e,t)=>t?{...e,t:`cap`}:e)},palm:{h:5,make:e=>[J([0,0,0],[.35,1.8,0],.22,e.wood),J([.35,1.8,0],[.95,3.6,0],.18,e.wood,{r2:.13}),...[0,1,2,3,4,5].flatMap(t=>{let n=t*1.047,r=Math.cos(n),i=Math.sin(n);return[J([.95,3.7,0],[.95+r*.9,4.1,i*.9],.2,e.leaf,{r2:.24,c2:e.leaf2}),J([.95+r*.9,4.1,i*.9],[.95+r*1.75,3.4,i*1.75],.22,e.leaf,{r2:.06})]}),K([.8,3.55,.2],.2,e.accent),K([1.12,3.5,-.1],.2,e.accent)]},bush:{h:1.2,make:e=>[K([0,.4,0],[.7,.55,.6],e.leaf,{c2:e.leaf2}),K([.5,.32,.15],[.45,.4,.42],e.leaf,{c2:e.leaf2,k:.15}),K([-.5,.3,.1],[.42,.36,.42],e.leaf,{c2:e.leaf2,k:.15}),K([.25,.75,.35],.11,e.accent,{e:.2}),K([-.35,.58,.4],.1,e.accent,{e:.2}),K([.7,.55,.4],.1,e.accent,{e:.2})]},flower:{h:1,make:e=>[J([0,0,0],[.05,.62,0],.06,e.leaf),K([.2,.25,0],[.2,.06,.1],e.leaf2,{r:[0,0,30]}),...[0,1,2,3,4].map(t=>K([.05+Math.cos(t*1.257)*.2,.72,Math.sin(t*1.257)*.2],[.15,.08,.15],e.accent,{e:.15})),K([.05,.77,0],.11,0xffe27a,{e:.3})]},mushroom:{h:2.4,make:e=>[J([0,0,0],[.1,1.2,0],.3,0xf5ead6,{r2:.2}),K([.1,1.5,0],[1.05,.62,1.05],e.accent,{c2:e.alt2}),ny(q([.1,.9,0],[1.3,.45,1.3],0)),K([.1,1.32,0],[.85,.1,.85],0xffe9cf,{e:.25}),J([.1,.9,0],[.1,1.3,0],.21,0xf5ead6),...[0,1,2,3,4].map(e=>K([.1+Math.cos(e*1.3)*.62,1.86-e%2*.1,Math.sin(e*1.3)*.62],[.17,.09,.17],0xffffff))]},rock:{h:1.4,make:e=>[K([0,.4,0],[.9,.7,.75],e.alt,{c2:e.alt2}),K([.6,.25,.3],[.5,.42,.5],e.alt,{c2:e.alt2,k:.1}),q([-.3,.6,-.1],[.45,.45,.4],e.alt,{r:[15,25,20],c2:e.alt2,rd:.1,k:.1}),K([0,.98,0],[.5,.14,.42],e.top,{k:.08})]},crystal:{h:3,make:(e,t)=>[0,1,2,3,4].flatMap(n=>{let r=n*1.26,i=n?.45:.08,a=n?.9+t.next()*.8:2.4,o=Math.cos(r)*(n?.35:0),s=Math.sin(r)*(n?.35:0),c=Math.cos(r)*i,l=Math.sin(r)*i,u=n%2?e.accent:e.glow;return[J([o,0,s],[o+c*a,a*.85,s+l*a],.2+(n?0:.12),u,{e:.55,g:1,r2:.17+(n?0:.08)}),Y([o+c*a,a*.85,s+l*a],[o+c*a*1.3,a*1.2,s+l*a*1.3],.17+(n?0:.08),u,{e:.9,g:1})]})},lamp:{h:3.2,make:e=>[ey([0,.12,0],.32,.12,e.alt),J([0,.1,0],[0,2.5,0],.085,e.alt),J([0,2.5,0],[.5,2.8,0],.07,e.alt),q([.55,2.48,0],[.2,.26,.2],e.glow,{e:1,rd:.05}),ey([.55,2.78,0],.28,.05,e.alt),K([.55,2.88,0],.08,e.accent)]},pillar:{h:4,make:e=>[q([0,.2,0],[.62,.2,.62],e.alt),ey([0,1.8,0],.42,1.5,e.alt2,{c2:e.alt}),ty([0,.5,0],.42,.1,e.alt),ty([0,3.2,0],.42,.1,e.alt),q([.05,3.45,0],[.6,.18,.6],e.alt,{r:[0,12,3]}),ny(q([.55,2.4,.4],[.3,.25,.3],0,{r:[20,40,30]})),K([-.3,.45,.45],[.4,.2,.3],e.top,{k:.1})]},crate:{h:1.2,make:e=>[q([0,.55,0],[.55,.55,.55],e.wood),...[-1,1].flatMap(t=>[q([0,.55+t*.47,0],[.6,.09,.6],e.accent),q([t*.5,.55,0],[.09,.55,.6],e.accent)])]},gear:{h:3,make:e=>[ey([0,1.5,0],1.05,.18,e.alt2,{r:[90,0,0],g:.7}),...[0,1,2,3,4,5,6,7].map(t=>q([Math.cos(t*.785)*1.2,1.5+Math.sin(t*.785)*1.2,0],[.25,.2,.18],e.alt2,{r:[0,0,t*45],g:.7})),ey([0,1.5,0],.5,.25,e.accent,{r:[90,0,0]}),ey([0,1.5,0],.2,.32,e.alt,{r:[90,0,0]})]},chimney:{h:6,make:e=>[ey([0,2.2,0],.7,2.4,e.side,{c2:e.top}),ty([0,4.6,0],.72,.18,e.accent),ty([0,3.4,0],.72,.12,0xffffff),ty([0,2.4,0],.72,.12,0xffffff),K([.2,5.6,0],[.55,.5,.5],0xe8eef7),K([.6,6.4,.1],[.75,.62,.7],0xf6f9ff)]},cactus:{h:3,make:e=>[J([0,0,0],[0,2.3,0],.36,e.leaf,{c2:e.leaf2}),J([0,1.1,0],[.8,1.15,0],.2,e.leaf),J([.8,1.15,0],[.85,1.9,0],.2,e.leaf,{c2:e.leaf2}),J([0,1.5,0],[-.7,1.5,0],.17,e.leaf),J([-.7,1.5,0],[-.72,2.05,0],.17,e.leaf,{c2:e.leaf2}),K([0,2.68,0],.2,e.accent,{e:.3})]},deadtree:{h:6,make:e=>[J([0,-.2,0],[.3,2.2,0],.42,e.wood,{r2:.24}),J([.3,2.2,0],[-.4,4,.3],.24,e.wood,{r2:.1}),J([.3,2.1,0],[1.5,3.4,-.2],.18,e.wood,{r2:.07}),J([1.5,3.4,-.2],[1.4,4.7,0],.08,e.wood,{r2:.03}),J([-.4,4,.3],[-1.3,5,.1],.1,e.wood,{r2:.03}),J([-.1,3.3,.1],[-1.3,3.5,-.4],.12,e.wood,{r2:.04}),J([1,2.9,-.1],[2.1,3.1,.3],.09,e.wood,{r2:.03})]},grave:{h:1.6,make:e=>[q([0,.55,0],[.5,.65,.16],e.alt,{rd:.12,r:[6,0,5],c2:e.alt2}),q([0,.06,.1],[.72,.1,.4],e.alt),q([0,.72,.15],[.07,.3,.06],e.glow,{e:.4}),q([0,.82,.15],[.2,.07,.06],e.glow,{e:.4})]},pencil:{h:7,make:e=>[ey([0,2.6,0],.55,2.6,e.accent,{c2:e.alt2}),ey([0,5.35,0],.57,.2,0xc0c8d4,{g:.8}),ey([0,5.85,0],.54,.35,0xff8fa0,{rd:.15})]},tower:{h:9,make:e=>[ey([0,3,0],1.5,3.2,e.side,{c2:e.alt2}),...[0,1,2,3,4,5].map(t=>q([Math.cos(t*1.047)*1.45,6.5,Math.sin(t*1.047)*1.45],[.4,.5,.4],e.alt)),ty([0,6.1,0],1.45,.25,e.alt),{t:`cone`,p:[0,6.8,0],b:[0,9.2,0],s:[1.25,.05,0],c:e.accent},q([0,3.9,1.4],[.3,.55,.25],e.glow,{e:1}),q([1.4,2.2,0],[.25,.5,.3],e.glow,{e:1})]},house:{h:5,make:e=>[q([0,1.3,0],[1.5,1.3,1.3],e.alt2,{rd:.08}),q([0,2.9,.62],[1.9,.14,1.15],e.accent,{r:[38,0,0]}),q([0,2.9,-.62],[1.9,.14,1.15],e.accent,{r:[-38,0,0]}),q([0,2.7,0],[1.42,.5,.7],e.alt2),q([0,.8,1.3],[.4,.75,.1],e.wood),K([.25,.8,1.42],.07,e.glow),...iy(q([.95,1.5,1.3],[.3,.32,.1],e.glow,{e:1})),q([1,3.5,.2],[.25,.7,.25],e.alt)]},windmill:{h:9,make:e=>[{t:`cap`,p:[0,.3,0],b:[0,5,0],s:[1.35,.8,0],c:e.alt2},{t:`cone`,p:[0,5.2,0],b:[0,6.7,0],s:[1.05,.05,0],c:e.accent},q([0,1,1.15],[.4,.8,.25],e.wood),...[0,1,2,3].flatMap(t=>{let n=t*1.571+.5,r=Math.cos(n),i=Math.sin(n);return[J([0,4.9,1.1],[r*3,4.9+i*3,1.1],.09,e.wood),q([r*1.9-i*.32,4.9+i*1.9+r*.32,1.1],[1.1,.35,.05],0xfff6e2,{r:[0,0,n*180/Math.PI]})]}),K([0,4.9,1.15],.25,e.accent)]},statue:{h:6,make:e=>[q([0,.5,0],[1.2,.5,1.2],e.alt),J([0,1.2,0],[0,2.9,0],.7,e.alt2,{r2:.5}),K([0,4,0],[.75,.75,.7],e.alt2),Y([0,4.05,.55],[0,3.75,1.35],.26,e.accent,{g:.8}),...iy(J([.5,2.9,0],[1.9,4.6,-.2],.24,e.alt2,{r2:.12}),J([1.9,4.6,-.2],[2.3,3.4,-.3],.18,e.alt2,{r2:.08}),J([1.3,3.9,-.1],[1.65,2.9,-.2],.2,e.alt2,{r2:.08}),K([.3,4.12,.6],.13,e.glow,{e:1}))]},icicle:{h:3.4,make:e=>[Y([0,0,0],[.1,3.2,0],.6,e.accent,{g:1,c2:e.glow,e:.15}),Y([.6,0,.2],[.85,1.9,.3],.4,e.accent,{g:1,c2:e.glow,e:.15}),Y([-.6,0,-.1],[-.9,1.5,-.2],.35,e.accent,{g:1,c2:e.glow,e:.15})]},mountain:{h:14,make:e=>[{t:`cone`,p:[0,0,0],b:[.5,12,0],s:[6.5,.3,0],c:e.alt,c2:e.alt2},{t:`cone`,p:[5,0,1.5],b:[5,7.5,1.5],s:[4.2,.3,0],c:e.alt,c2:e.alt2,k:1},{t:`cone`,p:[-5,0,1],b:[-5.2,6,1],s:[4,.3,0],c:e.alt,c2:e.alt2,k:1},ry(K([.5,12.5,0],[4,4,4],0xffffff)),ry(K([5,8,1.5],[2.4,2.3,2.4],0xffffff))]},isle:{h:7,make:e=>[{t:`cone`,p:[0,-1.4,0],b:[.6,-6.2,.2],s:[3.8,.3,0],c:e.body,c2:e.side},{t:`cone`,p:[2.2,-1,.6],b:[2.6,-3.6,.6],s:[1.9,.2,0],c:e.body,c2:e.side,k:.4},ny(q([0,4,0],[9,4.2,9],0)),ey([0,0,0],4.6,.42,e.top,{rd:.3}),K([1.4,.1,.3],[3.4,.62,3.2],e.top,{c2:e.top2,k:.3}),J([-1.6,.4,0],[-1.5,1.7,0],.25,e.wood),K([-1.5,2.5,0],[1.3,1.15,1.2],e.leaf,{c2:e.leaf2}),K([-2.6,1,1],[.8,.7,.8],e.leaf,{c2:e.leaf2})]},cloud:{h:3,make:()=>[K([0,0,0],[2.6,1,1.5],0xdce8fb,{c2:0xffffff}),K([1.6,-.1,.2],[1.8,.8,1.2],0xdce8fb,{c2:0xffffff,k:.5}),K([-1.7,-.15,0],[1.9,.75,1.2],0xdce8fb,{c2:0xffffff,k:.5}),K([.4,.75,0],[1.4,1,1.1],0xffffff,{k:.5})]},city:{h:14,make:(e,t)=>Array.from({length:6},(n,r)=>{let i=3+t.next()*5;return[q([r*2.2-5.5,i,r%2*1.4],[.95,i,.95],e.body,{c2:e.side,rd:0}),...Array.from({length:4},(t,n)=>q([r*2.2-5.5,i*.4*(n+1),r%2*1.4+.95],[.6,.16,.08],n%2?e.accent:e.glow,{e:1,rd:0}))]}).flat()},spire:{h:12,make:e=>[q([0,3,0],[1.4,3.4,1.4],e.body,{r:[0,45,0],rd:0,c2:e.side}),{t:`cone`,p:[0,6,0],b:[0,12,0],s:[1.3,.05,0],c:e.side,c2:e.accent,e:.3},ty([0,5.5,0],2.1,.12,e.glow,{e:1,r:[18,0,10]}),ty([0,7.5,0],1.5,.1,e.accent,{e:1,r:[-14,0,-8]})]}},s2=new Map;function c2(e,t){let n=e+`@`+t.id,r=s2.get(n);return r||(r=a2(n,o2[e].make(t,new n0(n))),s2.set(n,r)),r}var l2=a2(`gem`,[{t:`cone`,p:[0,0,0],b:[0,.42,0],s:[.27,.02,0],c:4060671,c2:0xffffff,e:.75,g:1},{t:`cone`,p:[0,0,0],b:[0,-.42,0],s:[.27,.02,0],c:4060671,c2:5929983,e:.75,g:1}]),u2=a2(`prism`,[{t:`cone`,p:[0,-.1,0],b:[0,.95,0],s:[.42,.02,0],c:0xff4fa3,c2:0xffe14d,e:.9,g:1},{t:`cone`,p:[0,-.1,0],b:[0,-.8,0],s:[.42,.02,0],c:0xff4fa3,c2:5987327,e:.9,g:1},ty([0,-.08,0],.74,.07,0xffd23d,{r:[16,0,12],g:1,e:.5}),ty([0,-.08,0],.92,.045,6223359,{r:[-22,0,-16],g:1,e:.8})]),d2={id:`totem`,parts:[{n:`a`,at:[0,0,0],prims:[ey([0,.12,0],.55,.14,5660809,{rd:.05}),ey([0,.32,0],.38,.1,8095672,{rd:.04}),J([0,.3,0],[0,2.5,0],.085,0xd9e2ff,{g:.8}),q([0,2.62,0],[.15,.15,.15],0xffd23d,{r:[35,45,0],e:.6,g:1,rd:.02})]}]},f2=a2(`flag`,[q([.5,0,0],[.5,.3,.045],0xffffff,{rd:.04}),q([.98,.14,0],[.12,.15,.045],0xffffff,{r:[0,0,20]})]),p2=a2(`spring`,[ey([0,.08,0],.72,.09,3813227,{rd:.04}),ty([0,.22,0],.5,.07,0xd9e2ff,{g:.9}),ty([0,.36,0],.46,.07,0xd9e2ff,{g:.9}),ey([0,.5,0],.74,.1,0xff3d77,{rd:.06,c2:0xff8a5c}),ey([0,.58,0],.42,.045,0xffe14d,{rd:.03,e:.5})]),m2=a2(`saw`,[ey([0,0,0],.82,.07,0xb9c4d6,{r:[90,0,0],g:.9}),...Array.from({length:12},(e,t)=>Y([Math.cos(t*.5236)*.72,Math.sin(t*.5236)*.72,0],[Math.cos(t*.5236+.24)*1.12,Math.sin(t*.5236+.24)*1.12,0],.17,0xe9eef7,{g:.9})),ey([0,0,0],.32,.12,0xff4338,{r:[90,0,0],e:.3})]),h2=a2(`spike`,[Y([0,-.05,0],[0,.78,0],.27,0xc9d3e6,{c2:0xffffff,g:.8}),ey([0,0,0],.32,.06,4870768)]),g2=a2(`orb`,[K([0,0,0],.5,0xff3d3d,{e:1})]),_2={id:`mob`,parts:[{n:`body`,up:`root`,at:[0,.4,0],prims:[K([0,.42,0],[.52,.42,.46],2825554,{c2:6110136}),...iy(K([.17,.5,.38],[.13,.16,.08],0xffffff,{e:.5}),K([.15,.48,.45],[.055,.085,.04],1182244,{}),J([.06,.66,.42],[.32,.74,.34],.04,1445171),Y([.24,.75,0],[.42,1.08,-.05],.12,0xff4f8b,{e:.3})),q([0,.24,.42],[.17,.035,.05],1182244),...iy(Y([.09,.26,.46],[.09,.16,.48],.04,0xffffff,{}))]},{n:`legL`,up:`root`,at:[.2,.15,0],prims:[K([.2,.08,.05],[.15,.09,.2],0xff4f8b)]},{n:`legR`,up:`root`,at:[-.2,.15,0],prims:[K([-.2,.08,.05],[.15,.09,.2],0xff4f8b)]}]},v2={id:`bat`,parts:[{n:`body`,up:`root`,at:[0,.4,0],prims:[K([0,.4,0],[.4,.38,.38],3805744,{c2:9184336}),K([0,.42,.3],[.21,.22,.12],0xffffff,{e:.6}),K([0,.4,.4],[.09,.12,.05],0xd4102f,{e:.8}),...iy(Y([.18,.7,0],[.3,1,0],.1,9184336)),J([-.24,.66,.28],[.24,.66,.28],.05,2492703)]},{n:`armL`,up:`body`,at:[.32,.45,0],prims:[J([.32,.45,0],[.85,.75,0],.05,9184336),q([.72,.45,0],[.36,.2,.03],0xc93a6b,{r:[0,0,18]}),Y([.85,.75,0],[1.2,.3,0],.07,9184336)]},{n:`armR`,up:`body`,at:[-.32,.45,0],prims:[J([-.32,.45,0],[-.85,.75,0],.05,9184336),q([-.72,.45,0],[.36,.2,.03],0xc93a6b,{r:[0,0,-18]}),Y([-.85,.75,0],[-1.2,.3,0],.07,9184336)]}]},y2=a2(`mace`,[K([0,0,0],.68,3817560,{c2:9148088,g:.7}),...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,.7,0],[.7,-.7,0],[-.7,-.7,0],[0,.7,.7],[0,-.7,.7]].map(e=>Y([e[0]*.55,e[1]*.55,e[2]*.55],[e[0]*.98,e[1]*.98,e[2]*.98],.19,0xe6ecfa,{g:.8}))]),b2=a2(`sign`,[q([0,.7,0],[.09,.75,.09],9067058),q([0,1.45,.05],[.75,.42,.09],0xc98a4a,{rd:.06,c2:0xe8b070}),q([0,1.45,.14],[.62,.3,.03],0xfff1cf,{e:.15}),q([-.12,1.53,.18],[.34,.035,.02],5913120),q([-.02,1.4,.18],[.44,.035,.02],5913120)]),x2=a2(`nozzle`,[ey([0,.1,0],.46,.14,4870768,{g:.6}),ey([0,.28,0],.3,.1,0xff8a2e,{e:.5})]),S2=a2(`flame`,[Y([0,0,0],[0,1,0],.36,0xff6a1f,{c2:0xffe14d,e:1}),K([0,.12,0],[.38,.2,.38],0xff4a14,{e:1})]),C2=a2(`cannon`,[ey([0,.3,0],.62,.32,3817560,{rd:.08}),J([0,.8,0],[0,.8,.75],.42,4870768,{c2:9148088,g:.6}),ty([0,.8,.95],.36,.12,0xff4f5a,{r:[90,0,0],e:.4})]),w2=a2(`chev`,[q([.22,.05,.3],[.5,.05,.13],0xffffff,{r:[0,45,0],e:1}),q([.22,.05,-.3],[.5,.05,.13],0xffffff,{r:[0,-45,0],e:1})]),T2=a2(`ring`,[ty([0,0,0],2.05,.2,0xd9e2ff,{r:[90,0,0],g:.9}),...Array.from({length:12},(e,t)=>{let n=t*.5236;return K([Math.cos(n)*2.05,Math.sin(n)*2.05,0],.32,[0xff3d5a,0xff9a2e,0xffe14d,5111674,3535103,9067519][t%6],{e:.8})})]),E2=a2(`cloudp`,[K([0,-.18,0],[1.15,.3,.9],0xffffff,{c2:0xe6f2ff}),K([.6,-.1,.2],[.6,.3,.6],0xffffff),K([-.6,-.12,-.1],[.62,.3,.6],0xffffff)]),e4=new ir,t4=new B,n4=new ln,r4=new B,i4=new mr,a4=new B(0,1,0);function o4(e,t,n,r,i){if(e.tower){let a=e.tower.R,o=(t-e.x0)/a;return i.set(e.x0-e.off+(a+r)*Math.sin(o),n,-a+(a+r)*Math.cos(o)),o}return i.set(t-e.off,n,r),0}var s4=(e,t,n)=>{let r=e=>{let t=o0(G(e));return new H().setRGB(t[0],t[1],t[2],ht)};return new uu({transparent:!0,side:2,depthWrite:!1,toneMapped:!1,uniforms:{uTime:_1.uTime,a:{value:r(e)},b:{value:r(t)},c:{value:r(n)}},vertexShader:`varying vec2 v; void main(){ v = uv*2.0-1.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec2 v; uniform float uTime; uniform vec3 a,b,c; void main(){ float r=length(v), an=atan(v.y,v.x); if(r>1.0) discard; float s=sin(an*3.0+r*9.0-uTime*3.2)*0.5+0.5, s2=sin(an*5.0-r*14.0+uTime*4.1)*0.5+0.5; vec3 col=mix(mix(a,b,s),c,s2*0.6); float e=smoothstep(0.55,1.0,r); gl_FragColor=vec4(col*(0.9+e*1.6+0.4*s*s2), 0.42+0.5*e); }`})},c4=class{E;w;root=new si;style=`premium`;biome=`meadow`;made=new Map;queue=[];cur=-1;decor=new Map;cloud=null;gates=[];blob;blobs=[];ghostStyle=``;constructor(e,t){this.E=e,this.w=t,e.scene.add(this.root),this.blob=new _s(new tu(1,1).rotateX(-Math.PI/2),new uu({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`varying vec2 v; void main(){ v=uv*2.0-1.0; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec2 v; void main(){ float r=length(v); gl_FragColor=vec4(0.0,0.0,0.02,smoothstep(1.0,0.35,r)*0.55); }`})),this.blob.renderOrder=5,this.root.add(this.blob),t.segs.forEach((e,n)=>{if(!n)return;let r=y0[e.biome],i=new si,a=new _s(new bl(1.95,40),s4(r.glow,r.accent,r.sky[1])),o=new _s;o.castShadow=!0,i.add(a,o);let s=t.segs[n-1],c=[...s.blocks].sort((e,t)=>t.x-e.x)[0]?.y??e.yMin;o4(s.tower?e:s,e.x0,c+2.1,0,t4),i.position.copy(t4),i.rotation.y=Math.PI/2,i.scale.setScalar(1.12),this.root.add(i),this.gates.push({x:e.x0,g:i,ring:o,film:a})})}mat(e,t){return x1(e,{block:!0,tiles:e.block===`tile`?function(e,t,n){let r=`${e.id}|${t}|${n}`,a=py.get(r);if(a)return a;let s=dy.length*3+1,c=new Uint8Array(t*t*4*s),l=(e,n,r)=>r0((e%t+t)%t,(n%t+t)%t,r),u=(e,r,i,a)=>{let o=(e*t*t+(t-1-i)*t+r)*4,s=o0(a.map(e=>S1(n?Math.round(e*n)/n:e,0,1)));for(let e=0;e<3;e++)c[o+e]=Math.round(s[e]**(1/2.2)*255);c[o+3]=255},d=t/16,f=e=>Math.floor(e/d),p=(e,t,n,r)=>{let i=l(f(e),f(t),r),a=c0(n,.93+l(e,t,r+9)*.12);return i>.86?a=c0(n,.78):i<.1&&(a=c0(n,1.16)),a};dy.forEach((n,r)=>{for(let i=0;i<t;i++)for(let a=0;a<t;a++){let t=f(a),o=f(i),s,c,d;if(n===`ground`){let n=G(e.top),r=G(e.top2),u=l(t,o,1);s=u>.72?s0(n,r,.55):u<.18?c0(n,.84):c0(n,.97+l(a,i,2)*.08);let f=3+Math.floor(l(t,0,5)*4);d=p(a,i,G(e.body),3);let m=p(a,i,G(e.side),4);l(t>>2,o>>2,6)>.8&&(d=s0(d,G(e.alt),.55)),c=o<f?o===0?s0(n,r,.8):o===f-1?c0(n,.72):c0(n,.95+l(t,o,7)*.12):o===f?c0(m,.6):s0(m,d,S1((o-5)/11,0,1))}else if(n===`stone`||n===`brickw`){let r=G(n===`stone`?e.alt:e.side),u=G(e.alt2),f=Math.floor(o/8),m=(t+f%2*8)%16,h=o%8==7||m===15,g=o%8==0||m===0,_=p(a,i,s0(r,u,.25+.2*l(Math.floor((t+f%2*8)/16),f,11)),12);d=h?c0(r,.55):g?s0(_,u,.45):_,c=d,s=t===15||o===15?c0(r,.7):t===0||o===0?s0(u,[1,1,1],.2):p(a,i,s0(r,u,.6),13)}else if(n===`wood`){let n=G(e.wood),r=o%5==4,i=l(t>>2,o,21);d=r?c0(n,.55):c0(n,.88+i*.26),(t===1||t===14)&&o%5==2&&(d=c0(n,.4)),c=d,s=r?c0(n,.65):c0(n,1.02+i*.24)}else if(n===`metal`){let n=s0(G(e.alt),[.62,.68,.78],.45);d=(t===2||t===13)&&(o===2||o===13)?c0(n,1.5):t===0||o===0?c0(n,1.3):t===15||o===15?c0(n,.55):c0(n,.92+l(t>>3,o,31)*.12),c=o<4?(t+o)%8<4?G(0xffc81f):G(2303535):d,s=(t+o)%4==0&&(t-o)%4==0?c0(n,1.3):d}else if(n===`ice`){let e=[.5,.78,.95],n=(t+o*2)%11<2&&l(t>>2,o>>2,41)>.45;s=n?[1,1,1]:c0(e,.94+l(t,o,42)*.08),d=o>13||t===0?c0(e,.72):n?[.92,.98,1]:c0(e,.85),c=d}else{let n=G(e.glow),r=Math.max(Math.abs(t-7.5),Math.abs(o-7.5));d=r>7?c0(n,.5):r>5?c0(n,.85):s0(n,[1,1,1],.45),c=d,s=d}u(r*3,a,i,s),u(r*3+1,a,i,c),u(r*3+2,a,i,d)}});for(let e=0;e<t;e++)for(let n=0;n<t;n++)u(fy,n,e,[1,1,1]);let m=new nr(c,t,t,s);return m.wrapS=m.wrapT=To,m.magFilter=i,m.minFilter=o,m.generateMipmaps=!0,m.colorSpace=mt,m.needsUpdate=!0,py.set(r,m),m}(t,e.den,e.id===`bit8`?5:0):void 0})}pc(e){let t=this.E.quality;return(e.id===`hdpixel`||e.id===`bit16`?1.35:1)*e.prop*(e.mode===`smooth`||e.mode===`clay`?t===2?1.15:t===1?1.45:1.8:t===2?1:1.25)}decorOf(e){let t=this.decor.get(e.i);if(t)return t;t=[];let n=new n0(e.name+e.i),r=e.lock||e.flat,i=e.ents.filter(e=>![`gem`,`check`,`sign`,`wind`,`prism`].includes(e.k));for(let a of e.blocks){if(a.k!==`ground`||a.bare||a.w<3.4)continue;let o=a.x-a.w/2,s=a.z-a.d/2,c=(t,n,r)=>i.some(e=>Math.abs(e.x-t)<r+e.w/2&&Math.abs(e.z-n)<r+1)||Math.abs(t-e.x0)<1.6||Math.abs(t-e.x1)<1.6;if(r)for(let e=1.1;e<a.w-.7;e+=1.5+n.next()*1.5){let r=n.chance(.68),i=o+e;r?t.push({slot:n.int(0,19),x:i,y:a.y-.05,z:a.z-a.d/2+.75+n.next()*.5,s:n.range(.62,.95),r:n.next()*t0,far:!1}):a.d>=5&&t.push({slot:-1-n.int(0,9),x:i,y:a.y-.03,z:a.z+a.d/2-.55,s:n.range(.55,.8),r:n.next()*t0,far:!1})}else if(a.d>=6.5||e.i<0){let e=Math.round(a.w*2/4.2);for(let r=0;r<e;r++){let e=n.chance(.5)?1:-1,r=o+.9+n.next()*(a.w-1.8),i=a.z+e*(a.d/2-.75);c(r,i,1.1)||t.push({slot:n.chance(.55)?n.int(0,19):-1-n.int(0,9),x:r,y:a.y-.05,z:i,s:n.range(.45,.72),r:n.next()*t0,far:!1})}}else for(let e=0;e<2;e++){let r=o+(e?a.w-.5:.5),i=s+(n.chance(.5)?.5:a.d-.5);!c(r,i,.7)&&n.chance(.7)&&t.push({slot:-1-n.int(0,9),x:r,y:a.y-.03,z:i,s:n.range(.45,.65),r:n.next()*t0,far:!1})}}e.x1-e.x0;let a=(r,i,a,o)=>t.push({slot:n.int(0,9),x:r,y:i,z:a,s:o,r:e.dim===`orbit`?n.next()*t0:n.range(-.6,.6),far:!0});if(e.dim===`orbit`)for(let e=0;e<16;e++){let t=e/16*t0+n.next()*.2,r=n.range(85,120);a(Math.cos(t)*r,n.range(-8,4),Math.sin(t)*r,n.range(2.2,3.4))}else if(e.tower)for(let r=0;r<12;r++){let r=n.next()*t0,i=e.tower.R+n.range(20,44);t.push({slot:n.int(0,9),x:e.x0-e.off+Math.sin(r)*i,y:e.yMin+n.range(-6,e.yMax-e.yMin+4),z:-e.tower.R+Math.cos(r)*i,s:n.range(1.2,2),r:n.next()*t0,far:!0})}else if(e.dim===`iso`||e.dim===`top`)for(let t=e.x0;t<e.x1;t+=13)a(t+n.range(-3,3),e.yMin-n.range(13,20),(n.chance(.5)?1:-1)*n.range(6,18),n.range(.8,1.3));else if(r){for(let t=e.x0-8;t<e.x1+8;t+=10)a(t+n.range(-3,3),e.yMin+n.range(-7,0),-n.range(20,34),n.range(1,1.6));for(let t=e.x0-8;t<e.x1+8;t+=17)a(t+n.range(-4,4),e.yMin+n.range(-9,-2),-n.range(42,66),n.range(1.9,2.8))}else for(let t=e.x0;t<e.x1+10;t+=11)for(let r of[1,-1])n.chance(.72)&&a(t+n.range(-4,4),e.yMin+n.range(-12,1),r*n.range(17,46),n.range(1,2.1));return this.decor.set(e.i,t),t}key(e,t,n){return`${e}|${t}|${n}|${this.E.quality}`}build(e,t,n){let r=this.key(e,t,n),i=this.made.get(r);if(i)return i;let a=this.job?.key===r?this.job.g:this.make(e,t,n);for(this.job?.key===r&&(this.job=null);;){let e=a.next();if(e.done)return e.value}}needs(e,t,n){let r=this.w.segs[e],i=g0[t],a=y0[n],o=new Map,s=(e,t,n=!1)=>{o.set(e.id+t+n,{def:e,mode:i.mode,cell:t,skin:n})},c=Math.max(.05,i.cell*1.15);for(let[e]of this.groups(r,a)){let t=e.endsWith(`!`);s(c2(e.replace(/\+?!$/,``),a),this.pc(i)*(t?2.4:1))}s(T2,Math.max(.09,i.cell*1.6));let l={crush:[h2],spring:[p2],saw:[m2],pend:[y2],rotor:[g2],cannon:[C2,y2],check:[d2,f2],sign:[b2],fire:[x2]};for(let e of new Set(r.ents.map(e=>e.k)))(l[e]??[]).forEach(e=>s(e,c)),e===`fire`&&s(S2,Math.max(.09,i.cell*1.4)),e===`gem`&&s(l2,Math.max(.045,i.cell)),e===`prism`&&s(u2,Math.max(.045,i.cell)),e===`mob`&&s(_2,i.cell,!0),e===`bat`&&s(v2,i.cell,!0),e===`move`&&s(w2,.09),(e===`belt`||e===`boost`)&&s(w2,.08);return[...o.values()]}groups(e,t){let n=new Map,r=[`bush`,`flower`,`rock`,`mushroom`,`crystal`].filter(e=>t.props.includes(e)),i=r.length?r:[t.props[t.props.length-1]];for(let r of this.decorOf(e)){let a=e.dim===`iso`||e.dim===`top`,o=(r.far?a?`isle`:t.far[r.slot%t.far.length]:r.slot<0?i[-r.slot%i.length]:t.props[r.slot%t.props.length])+(r.far?r.z>2&&!e.lock?`+!`:`!`:``),s=n.get(o);s||n.set(o,s=[]),s.push(r)}return n}*make(e,t,n){let r=this.key(e,t,n),i=this.w.segs[e],a=g0[t],o=y0[n],s=new si,c=[],l=this.mat(a,o),u=x1(a),d=new hy(a,o,i.name),f=new B,p=(e,t,n)=>{if(i.tower){let r=o4(i,e,0,t,f);d.bend(n,e,t,f.x,f.z,r)}},m=()=>{let e=d.geometry();if(e){c.push(e);let t=new _s(e,l);t.castShadow=t.receiveShadow=!0,s.add(t)}d.o.pos.length=d.o.nor.length=d.o.col.length=d.o.uv.length=d.o.fx.length=d.o.tex.length=0,d.o.idx.length=0};{let e=0;for(let t of i.blocks){let n=d.o.pos.length;d.add(i.tower?t:{...t,x:t.x-i.off}),p(t.x,t.z,n),e++%5==4&&(m(),yield)}m(),yield}if(i.tower){let e=i.tower.R,t=t0*e/12,n=i.yMin-22,r=i.yMax+9;for(let a=n,o=0;a<r;a+=4,o++)for(let n=0;n<12;n++){let r=i.x0+(n+o%2*.5)*t,s=d.o.pos.length;d.add({x:r,y:a+4,z:-3-e*.21,w:t*.99,h:4,d:e*.42,k:(n*7+o*3)%11==0?`glow`:o%3==0?`brickw`:`stone`,bare:!0}),p(r,-3-e*.21,s)}m()}let h=this.groups(i,o),g=[];yield;for(let[e,t]of h){let n=e.endsWith(`!`),r=e.replace(/\+?!$/,``),c=new hc(wy(c2(r,o),a,this.pc(a)*(n?2.4:1)),u,t.length);if(t.forEach((e,t)=>{if(n){let t=r===`isle`?0:r===`cloud`?12:o2[r].h>7?-9:-3;t4.set(i.tower?e.x:e.x-i.off,e.y+t+(i.tower,0),e.z),i4.set(0,e.r,0)}else{let t=o4(i,e.x,e.y,e.z,t4);i4.set(0,e.r+t,0)}n4.setFromEuler(i4);let a=!n&&o2[r].h>5?.8:1;r4.setScalar(e.s*a),e4.compose(t4,n4,r4),c.setMatrixAt(t,e4),this.w.lv.open&&!n&&o2[r].h>1.8&&g.push({im:c,j:t,x:t4.x,y:t4.y,z:t4.z,r:1.2+o2[r].h*.22*r4.x,h:o2[r].h*r4.x,m:e4.clone(),off:!1})}),n&&a.shade===`wire`){let e=new H(i.lock?.09:.45,i.lock?.09:.45,i.lock?.13:.5);t.forEach((t,n)=>c.setColorAt(n,e))}e.endsWith(`+!`)&&(c.name=`on`),c.castShadow=!n,c.receiveShadow=!n,c.computeBoundingSphere(),s.add(c),yield}let _=[],v=i.ents.filter(e=>e.k===`gem`);for(let e of i.ents)if(e.k!==`gem`){let t=this.ent(e,i,a,o,l,u,c,s);t&&(_.push(t),t.o!==s&&s.add(t.o)),yield}let y=null;if(v.length){let e=new hc(wy(l2,a,Math.max(.045,a.cell)),x1(a,{solid:!0}),v.length);e.frustumCulled=!1,s.add(e),y={im:e,es:v}}let b={key:r,g:s,ev:_,gems:y,own:c,tall:g};return s.visible=!1,this.root.add(s),this.made.set(r,b),b}blockGeo(e,t,n,r,i,a,o){let s=new hy(e,t,n+r*7);s.add({x:0,y:0,z:0,w:n,h:r,d:i,k:a,bare:!0});let c=s.geometry();return o.push(c),c}ent(e,t,n,r,i,a,o,s){let c=[0,0,0],l=Math.max(.05,n.cell*1.15),u=(e,t=l,r=a)=>{let i=new _s(wy(e,n,t),r);return i.castShadow=!0,i.receiveShadow=!0,i},d=new B,f=new si,p=(e,n,r)=>{let i=o4(t,e,n,r,d);return f.position.copy(d),f.rotation.y=i,i};p(e.x,e.y,e.z);let m=t=>(n,r)=>{fv(e,n,c),p(c[0],c[1],c[2]),t?.(n,r)};switch(e.k){case`move`:{let t=new _s(this.blockGeo(n,r,e.w,e.h,e.d,e.m,o),i);t.castShadow=t.receiveShadow=!0,f.add(t);for(let t of[-1,1]){let n=u(w2,.09);n.scale.setScalar(.62),n.position.set(t*e.w*.24,0,0),Math.abs(e.a[1])>Math.abs(e.a[0])&&(n.rotation.y=Math.PI/2),Math.abs(e.a[2])>1&&(n.rotation.y=Math.PI/2),f.add(n)}return{e,o:f,up:m()}}case`fall`:{let t=new _s(this.blockGeo(n,r,e.w,e.h,e.d,e.m,o),i);return t.castShadow=t.receiveShadow=!0,f.add(t),{e,o:f,up:(n,r)=>{let i=r.fall[e.id],a=i===void 0||n<i?-1:n-i;if(a<0||a>3.4){t.position.set(0,0,0),t.rotation.z=0,t.visible=!0;let e=a>3.4?S1((a-3.4)*4,0,1):1;t.scale.setScalar(e)}else if(a<.55)t.position.set(Math.sin(n*60)*.05,-a*.12,0);else{let e=a-.55;t.position.y=-18*e*e,t.rotation.z=e*.9,t.visible=e<1}}}}case`phase`:{let t=new _s(this.blockGeo(n,r,e.w,e.h,e.d,`glow`,o),i);t.castShadow=!0;let a=new sl(new El(new yl(e.w,e.h,e.d)),new Sc({color:new H().setRGB(...o0(G(r.glow)),ht),transparent:!0,opacity:.55,toneMapped:!1}));return a.position.y=-e.h/2,o.push(a.geometry),f.add(t,a),{e,o:f,up:n=>{let r=pv(e,n),i=1-dv(n/e.T+e.p);t.visible=r?i*e.T>.4||Math.sin(n*40)>-.2:!1,a.visible=!r,a.material.opacity=.25+(i*e.T<.5?.6:0);let o=r?1+Math.max(0,.08-(1-i)*.4):1;t.scale.set(o,1,o)}}}case`crush`:{let t=new _s(this.blockGeo(n,r,e.w,e.h,e.d,`metal`,o),i);t.castShadow=t.receiveShadow=!0,f.add(t);let s=new _s(this.blockGeo(n,r,.5,9,.5,`stone`,o),i);s.position.y=8.9,f.add(s);let c=Math.max(2,Math.round(e.w/.7)),u=Math.max(1,Math.round(e.d/.9)),d=new hc(wy(h2,n,l),a,c*u),p=0;for(let t=0;t<c;t++)for(let n=0;n<u;n++)e4.compose(t4.set(((t+.5)/c-.5)*e.w,-e.h+.05,((n+.5)/u-.5)*e.d),n4.setFromEuler(i4.set(Math.PI,0,0)),r4.setScalar(.62)),d.setMatrixAt(p++,e4);return d.castShadow=!0,f.add(d),{e,o:f,up:m()}}case`belt`:{let t=new _s(this.blockGeo(n,r,e.w,e.h,e.d,`metal`,o),i);t.castShadow=t.receiveShadow=!0,f.add(t);let s=Math.max(2,Math.floor(e.w/1.5)),c=new hc(wy(w2,n,.08),a,s);c.frustumCulled=!1,f.add(c);let l=Math.sign(e.a[0]);return{e,o:f,up:t=>{for(let n=0;n<s;n++){let r=n/s*e.w+t*e.a[0]%e.w;r=(r%e.w+e.w)%e.w;let i=Math.min(1,Math.min(r,e.w-r)*2);e4.compose(t4.set(r-e.w/2,-.02,0),n4.setFromAxisAngle(a4,l>0?0:Math.PI),r4.setScalar(.75*i+.001)),c.setMatrixAt(n,e4)}c.instanceMatrix.needsUpdate=!0}}}case`spring`:{let t=u(p2);return f.add(t),{e,o:f,up:(n,r)=>{let i=Math.abs(r.x-e.x)<1.2&&r.vy>14?1.35:1;t.scale.y+=(i*(1+Math.sin(n*4)*.03)-t.scale.y)*.3}}}case`saw`:{let a=u(m2);a.scale.setScalar(e.w/2.2),f.add(a),e.a&&Math.abs(e.a[2])>1&&(a.rotation.y=Math.PI/2);let c=Math.abs(e.a[0])+.6,l=Math.abs(e.a[2])+.6,p=new _s(this.blockGeo(n,r,c,.08,l,`metal`,o),i),h=new si;return o4(t,e.x+e.a[0]/2,e.y-.22,e.z+e.a[2]/2,d),h.position.copy(d),h.rotation.y=f.rotation.y,h.add(p),s.add(h),{e,o:f,up:m(e=>{a.rotation.z=-e*14})}}case`pend`:{let t=u(y2);t.scale.setScalar(e.w/1.7);let a=new _s(this.blockGeo(n,r,.14,e.h,.14,`wood`,o),i),s=new _s(this.blockGeo(n,r,.7,.7,1.2,`metal`,o),i);s.position.y=.35;let c=new si;return t.position.y=-e.h,c.add(t,a),f.add(c,s),c.traverse(e=>{e.castShadow=!0}),{e,o:f,up:t=>{let n=Math.sin((t/e.T+e.p)*t0)*(e.a?.[0]??1.05);e.ax===`zy`?c.rotation.x=-n:c.rotation.z=n}}}case`rotor`:{let t=new _s(this.blockGeo(n,r,.8,.8,.8,`metal`,o),i);t.position.y=.4;let s=new si,c=Math.floor((e.w-.7)/.62)+1,u=new hc(wy(g2,n,l),a,e.n*c),d=0;for(let t=0;t<e.n;t++)for(let n=0;n<c;n++){let r=t*t0/e.n,i=.7+n*.62;e4.compose(e.ax===`xz`?t4.set(Math.cos(r)*i,0,Math.sin(r)*i):t4.set(Math.cos(r)*i,Math.sin(r)*i,0),n4.identity(),r4.setScalar(.46+(n===c-1?.14:0))),u.setMatrixAt(d++,e4)}if(u.castShadow=!0,s.add(u),f.add(t,s),e.ax===`xz`){let e=new _s(this.blockGeo(n,r,1,.5,1,`stone`,o),i);e.position.y=-.2,f.add(e)}return{e,o:f,up:t=>{let n=(t/e.T+e.p)*t0;e.ax===`xz`?s.rotation.y=-n:s.rotation.z=n}}}case`laser`:{let t=new Eo({color:new H(4,.35,.6),transparent:!0,toneMapped:!1}),a=e.ax===`xy`,s=new _s(a?new yl(.16,e.h,.16):new yl(.16,.16,e.d),t);o.push(s.geometry),f.add(s);let c=new _s(this.blockGeo(n,r,.6,.4,.6,`metal`,o),i),l=new _s(c.geometry,i);return a?(c.position.y=-e.h/2+.2,l.position.y=e.h/2+.4):(c.position.set(0,.2,-e.d/2),l.position.set(0,.2,e.d/2)),f.add(c,l),{e,o:f,up:n=>{let r=mv(e,n),i=hv(e,n);s.visible=r||i;let o=r?1+Math.sin(n*50)*.15:.18;s.scale.set(o,a?1:o,a?o:1),t.opacity=r?1:.6}}}case`fire`:{let t=u(x2),r=u(S2,Math.max(.09,n.cell*1.4),x1(n,{solid:!0}));return r.castShadow=!1,f.add(t,r),{e,o:f,up:t=>{let n=mv(e,t),i=hv(e,t),a=dv(t/e.T+e.p),o=n?Math.min(1,a*9):i?.14:.001;r.scale.set(.9+Math.sin(t*31)*.12,Math.max(.001,o*(e.h+Math.sin(t*23)*.25)),.9+Math.cos(t*27)*.12),r.position.y=.3,r.rotation.y=t*5,r.visible=n||i}}}case`wind`:{let t=new hc(new yl(.06,.06,.06),new Eo({color:new H(1.6,1.8,2.2),transparent:!0,opacity:.5,toneMapped:!1}),16);o.push(t.geometry),t.frustumCulled=!1,f.add(t);let n=new n0(e.id),r=Array.from({length:16},()=>[n.next(),n.next(),n.next()]),i=e.a,a=Math.abs(i[1])>1;return{e,o:f,up:n=>{r.forEach((r,o)=>{let s=dv(r[0]+n*(.5+r[1]*.4)*(a?1:Math.sign(i[0]||i[2])));t4.set((a?r[2]-.5:s-.5)*e.w,(a?s:r[2])*e.h,(i[2]?s-.5:r[1]-.5)*e.d),a?r4.set(1,16,1):i[2]?r4.set(1,1,16):r4.set(16,1,1),r4.multiplyScalar(Math.sin(s*Math.PI)+.01),e4.compose(t4,n4.identity(),r4),t.setMatrixAt(o,e4)}),t.instanceMatrix.needsUpdate=!0}}}case`boost`:{let t=Math.max(2,Math.round(e.w/.9)),n=[];for(let r=0;r<t;r++){let i=u(w2,.08);i.castShadow=!1,i.position.set(((r+.5)/t-.5)*e.w,0,0),i.scale.setScalar(1.15),f.add(i),n.push(i)}return{e,o:f,up:e=>n.forEach((t,n)=>{t.scale.y=1+Math.max(0,Math.sin(e*9-n*1.2))*3})}}case`cannon`:{let t=u(C2);t.rotation.y=Math.atan2(e.a[0],e.a[2]),t.position.y=-.8;let r=u(y2,l,x1(n,{solid:!0}));return r.scale.setScalar(.55),f.add(t,r),{e,o:f,up:n=>{let i=dv(n/e.T+e.p);r.position.set(e.a[0]*i,e.a[1]*i,e.a[2]*i),r.rotation.set(0,0,n*8),r.visible=i<.96,t.scale.z=i<.12?.8:1}}}case`rail`:{let c=new hy(n,r,e.id),l=o0(G(r.glow)),u=o0(G(r.accent)),d=e.pts;for(let e=0;e<d.length-1;e++){let n=[...d[e]],r=[...d[e+1]];n[0]-=t.off,r[0]-=t.off;for(let e of[-.22,.22])c.beam([n[0],n[1],n[2]+e],[r[0],r[1],r[2]+e],.06,l,.8,.9);e%2==0&&c.beam([n[0],n[1]-.03,n[2]-.3],[n[0],n[1]-.03,n[2]+.3],.05,u,.3,.4)}let f=c.geometry();o.push(f);let p=new _s(f,n.shade===`wire`?i:a);return p.castShadow=!0,s.add(p),{e,o:s,up:()=>{}}}case`prism`:{let t=u(u2,Math.max(.045,n.cell),x1(n,{solid:!0}));return f.add(t),{e,o:f,up:e=>{t.rotation.y=e*1.8,t.position.y=Math.sin(e*2.2)*.14}}}case`check`:{let n=u(d2),r=u(f2);return n.position.z=r.position.z=t.lock?-1.1:-1.9,r.position.y=1,f.add(n,r),{e,o:f,up:(t,n)=>{let i=n.cp===e.id||(this.w.byId.get(n.cp)?.x??-1e9)>e.x,a=i?2.2:.75;r.position.y+=(a-r.position.y)*.12,r.rotation.y=Math.sin(t*3)*.25,r.scale.setScalar(i?1:.7)}}}case`mob`:case`bat`:{let t=e.k===`mob`?_2:v2,r=new i2(t,Cy(t,n),a),i=e.x,o=e.z,s=0;return f.add(r.root),{e,o:f,up:(t,n)=>{let a=n.kill[e.id],l=a!==void 0&&t-a<8&&t>=a,u=l?t-a:0;fv(e,t,c),p(c[0],c[1],c[2]),f.visible=!l||u<.35;let d=c[0]-i,m=c[2]-o;Math.hypot(d,m)>.002&&(s=Math.atan2(d,m)),i=c[0],o=c[2],r.root.rotation.y=e.k===`bat`?Math.PI*1.5:s,r.root.scale.set(1,l?.2:1+Math.sin(t*9)*.05,1);let h=r.bones;e.k===`mob`?(h.legL&&(h.legL.rotation.x=Math.sin(t*9)*.7),h.legR&&(h.legR.rotation.x=-Math.sin(t*9)*.7)):(h.armL&&(h.armL.rotation.z=Math.sin(t*13)*.7),h.armR&&(h.armR.rotation.z=-Math.sin(t*13)*.7))}}}case`goal`:{y0.island;let t=u(T2,Math.max(.09,n.cell*1.6)),r=new _s(new bl(1.95,48),s4(0xff4fa3,5109247,0xffe14d));return o.push(r.geometry),t.position.y=r.position.y=2.6,f.rotation.y=Math.PI/2+f.rotation.y,f.scale.setScalar(1.3),f.add(t,r),{e,o:f,up:e=>{t.rotation.z=e*.5}}}case`portal`:{let t=u(T2,Math.max(.09,n.cell*1.6)),r=new _s(new bl(1.95,40),s4(5991423,3535103,0xff4fa3));return o.push(r.geometry),t.position.y=r.position.y=2.2,f.rotation.y=Math.atan2(e.x,e.z),f.add(t,r),{e,o:f,up:n=>{t.rotation.z=n*.4+e.n}}}case`sign`:{let n=u(b2);return f.add(n),t.lock||(f.rotation.y+=-Math.PI/2*.75),{e,o:f,up:()=>{}}}}return null}enter(e,t,n){let r=this.w.segs[e],i=n?.style??r.style,a=n?.biome??r.biome,o=i===this.style&&a===this.biome&&this.cur>=0;this.cur=e;let s=this.range(e);if(!o){this.E.setLook(i,a,t),this.style=i,this.biome=a;let e=wy(T2,g0[i],Math.max(.09,g0[i].cell*1.6));for(let t of this.gates)t.ring.geometry=e,t.ring.material=x1(g0[i]);this.cloud&&(this.cloud.geometry=wy(E2,g0[i],.1),this.cloud.material=x1(g0[i],{solid:!0}))}let c=new Set;for(let e of s){let t=this.build(e,i,a);c.add(t.key)}for(let[e,t]of this.made)t.g.visible=c.has(e);let l=r.lock||r.dim===`iso`||r.dim===`top`;for(let t of s)for(let n of this.made.get(this.key(t,i,a))?.g.children??[])n.name===`on`&&(n.visible=t===e||!l);this.queue=[];let u=this.w.segs[e+1],d=u&&!n?{s:u.style,b:u.biome}:{s:i,b:a};for(let t of this.range(Math.min(e+1,this.w.segs.length-1)))this.queue.push({i:t,...d});if(e>0){let t=this.w.segs[e-1];for(let n of[e-1,e])this.queue.push({i:n,s:t.style,b:t.biome})}this.sweep(c)}range(e){let t=[],n=this.w.segs;for(let r=Math.max(0,e-1);r<=Math.min(n.length-1,e+(n[e].x1-n[e].x0<45?2:1));r++)t.push(r);return t}sweep(e){let t=new Set(this.queue.map(e=>this.key(e.i,e.s,e.b)));for(let[n,r]of this.made)!e.has(n)&&!t.has(n)&&(r.g.removeFromParent(),r.own.forEach(e=>e.dispose()),r.g.traverse(e=>{e.isInstancedMesh&&e.dispose()}),this.made.delete(n))}job=null;ready=new Set;extra=()=>[];idle(e=3){if(!this.job){let e=this.queue[0];for(;e&&this.made.has(this.key(e.i,e.s,e.b));)this.queue.shift(),e=this.queue[0];if(!e)return!1;let t=this.key(e.i,e.s,e.b);if(!this.ready.has(t))return this.ready.has(`~`+t)||(this.ready.add(`~`+t),Promise.all([...this.needs(e.i,e.s,e.b),...this.extra(e.s)].map(r2)).then(()=>this.ready.add(t))),!0;this.queue.shift(),this.job={key:t,g:this.make(e.i,e.s,e.b)}}let t=performance.now();for(;this.job&&performance.now()-t<e;){let e=this.job.g.next();e.done&&(this.job=null,this.E.r.compileAsync(e.value.g,this.E.cam,this.E.scene).catch(()=>{}))}return!0}async load(e,t,n=[]){let r=this.w.segs[e],i=this.w.segs[e+1],a=[...this.range(e).flatMap(e=>this.needs(e,r.style,r.biome)),...n];if(i)for(let t of this.range(e+1))a.push(...this.needs(t,i.style,i.biome));let o=0;await Promise.all(a.map(e=>r2(e).then(()=>t(++o/a.length))))}ground(e,t,n,r){let i=-1e9;for(let t of this.w.statics(e.x))Math.abs(t.x-e.x)<t.w/2+.1&&(r||Math.abs(t.z-e.z)<t.d/2+.1)&&t.y<=e.y+.3&&t.y>i&&(i=t.y);let a=[0,0,0];for(let r of this.w.near(e.x))if(r.k===`move`||r.k===`fall`||r.k===`belt`||r.k===`phase`&&pv(r,t)){if(r.k===`fall`){let e=n.fall[r.id];if(e!==void 0&&t-e>.55&&t-e<3.4)continue}fv(r,t,a),Math.abs(a[0]-e.x)<r.w/2+.1&&Math.abs(a[2]-e.z)<r.d/2+.1&&a[1]<=e.y+.3&&a[1]>i&&(i=a[1])}return i}update(e,t,n,r=[]){let i=this.w.segAt(t.x);for(let r of this.range(this.cur)){let a=this.made.get(this.key(r,this.style,this.biome));if(a){for(let r of a.ev){let o=this.w.lv.open||Math.abs(r.e.x-t.x)<46||r.e.k===`rail`;if(r.o!==a.g&&(r.o.visible=o&&!(r.e.k===`prism`&&n.has(r.e.id))),o&&r.up(e,t),r.e.k===`crush`&&r.o.visible&&i.dim===`back`&&r.o!==a.g){let e=this.E.cam.position,t=this.hp,n=r.o.position,i=t.x-e.x,a=t.z-e.z,o=i*i+a*a||1;((n.x-e.x)*i+(n.z-e.z)*a)/o<.72&&(r.o.visible=!1)}}if(a.gems){let t=this.w.segs[r];a.gems.es.forEach((r,i)=>{o4(t,r.x,r.y+Math.sin(e*3+r.x)*.1,r.z,t4),n4.setFromAxisAngle(a4,e*2.4+r.x*.4),r4.setScalar(n.has(r.id)?0:.92),e4.compose(t4,n4,r4),a.gems.im.setMatrixAt(i,e4)}),a.gems.im.instanceMatrix.needsUpdate=!0}}}for(let n of this.gates)n.g.visible=Math.abs(n.x-t.x)<70&&!(n.x<t.x-(i.dim===`back`?5:14)),n.ring.rotation.z=e*.4;let a=[t,...r];for(;this.blobs.length<a.length;){let e=this.blobs.length?this.blob.clone():this.blob;this.blobs.push(e),this.root.add(e)}if(this.blobs.forEach((n,r)=>{let o=a[r];if(!o){n.visible=!1;return}let s=this.w.segAt(o.x),c=this.ground(o,e,t,i.flat&&r===0&&t.flat),l=o.y-c;if(n.visible=c>-1e8&&l<12,n.visible){let e=o4(s,o.x,c+.03,o.z,t4);n.position.copy(t4),n.rotation.y=e,n.scale.setScalar(1.25*(1-Math.min(.55,l*.06)))}}),t.cloud&&e-t.cloud.t<2.2&&e>=t.cloud.t){this.cloud||(this.cloud=new _s(wy(E2,g0[this.style],.1),x1(g0[this.style],{solid:!0})),this.root.add(this.cloud)),this.cloud.visible=!0;let n=Math.min(1,(e-t.cloud.t)*8,(2.2-e+t.cloud.t)*4);o4(i,t.cloud.x,t.cloud.y,t.cloud.z,this.cloud.position),this.cloud.scale.setScalar(Math.max(.01,n))}else this.cloud&&(this.cloud.visible=!1)}hp=new B;occlude(e,t,n){if(this.hp.copy(t),!n)return;let r=this.made.get(this.key(this.cur,this.style,this.biome));if(!r)return;let i=t.x-e.x,a=t.z-e.z,o=i*i+a*a||1;for(let n of r.tall){let r=S1(((n.x-e.x)*i+(n.z-e.z)*a)/o,-.15,.93),s=e.x+i*r-n.x,c=e.z+a*r-n.z,l=e.y+(t.y+1-e.y)*r,u=s*s+c*c<n.r*n.r&&l<n.y+n.h+.8&&l>n.y-1;u!==n.off&&(n.off=u,u&&e4.makeScale(0,0,0),n.im.setMatrixAt(n.j,u?e4:n.m),n.im.instanceMatrix.needsUpdate=!0)}}dispose(){this.queue=[],this.job=null,this.sweep(new Set);for(let e of this.made.values())e.g.removeFromParent(),e.own.forEach(e=>e.dispose());this.made.clear(),this.root.removeFromParent()}},l4=1316649,u4=0xffffff,d4=(e,t,n,r,i,a=l4,o=0)=>[...iy(K([e,t,n],[r,i,.05],a,{g:1,e:o})),K([e+r*.32,t+i*.42,n+.04],[r*.36,i*.3,.022],u4,{e:.7}),K([-e+r*.32,t+i*.42,n+.04],[r*.36,i*.3,.022],u4,{e:.7})],f4=e=>{let t=e.ar??.085,n=e.lr??.1,r=e.hand??.115,i=e.sh??.27,a=e.hip??.14,o=(n,a)=>({n,up:`body`,at:[a*i,.84,0],prims:[J([a*i,.84,0],[a*(i+.12),.6,.02],t,e.sleeve,{r2:t*1.05}),ty([a*(i+.125),.585,.02],t*.92,.03,e.glove,{r:[0,0,a*27]}),K([a*(i+.145),.51,.03],[r,r*1.02,r*1.05],e.glove,{k:.03}),K([a*(i+.06),.52,.1],r*.42,e.glove,{k:.05})]}),s=(t,r)=>({n:t,up:`root`,at:[r*a,.46,0],prims:[J([r*a,.44,0],[r*a,.2,0],n,e.pant),ey([r*a,.19,0],n*1.18,.05,e.boot,{rd:.03}),q([r*a,.1,.05],[.115,.085,.175],e.boot,{rd:.08,k:.05}),q([r*a,.025,.05],[.125,.028,.19],e.sole,{rd:.025})]});return[o(`armL`,1),o(`armR`,-1),s(`legL`,1),s(`legR`,-1)]},p4=[(()=>{let e=0xf3e9d6,t=1780323,n=0xffb31a,r=0xfc4b4,i=(e,t,n,r,i,a)=>q([e,t-r/2,-.29],[n,r/2,.03],i,{c2:a,rd:.03});return{id:`alaz`,parts:[{n:`body`,up:`root`,at:[0,.5,0],prims:[J([0,.54,0],[0,.78,0],.235,t,{r2:.21,c2:3099048}),q([0,.66,.2],[.035,.17,.05],n,{rd:.02}),ty([0,.52,0],.215,.045,5911584),q([0,.52,.24],[.065,.055,.04],n,{g:.9,rd:.02}),...iy(K([.13,.75,.17],[.06,.05,.05],n,{g:.8})),ty([0,.88,.01],.19,.085,r,{c2:6222557}),K([.13,.84,.2],[.09,.08,.07],r,{k:.04})]},{n:`head`,up:`body`,at:[0,.94,0],res:.7,prims:[K([0,1.29,-.04],[.46,.44,.44],e,{c2:0xffffff}),ny(K([0,1.19,.4],[.33,.28,.26],e,{k:.04})),K([0,1.2,.06],[.36,.32,.33],0xffcfa6,{e:.1}),ty([0,1.19,.27],.315,.04,n,{r:[90,0,0],g:.6}),J([0,1.52,.3],[0,1.47,.6],.15,n,{r2:.09,c2:0xffd766,g:.7}),Y([0,1.47,.6],[0,1.31,.72],.092,0xf08c10,{k:.05,g:.7}),...iy(K([.235,1.56,.25],[.085,.09,.07],0xffc93a,{g:1}),K([.245,1.555,.31],[.04,.055,.03],l4,{g:1}),J([.12,1.6,.34],[.33,1.69,.2],.035,t)),Y([0,1.62,-.16],[0,2.02,-.52],.16,e,{k:.08}),Y([.13,1.6,-.2],[.24,1.88,-.56],.12,e,{k:.06}),Y([-.13,1.6,-.2],[-.24,1.88,-.56],.12,e,{k:.06}),ry(K([0,2,-.52],.2,r)),ry(K([.26,1.88,-.58],.17,n)),ry(K([-.26,1.88,-.58],.17,n)),...d4(.135,1.2,.365,.06,.092),...iy(K([.235,1.09,.3],[.05,.03,.04],0xff8a6e)),J([-.05,1.055,.375],[.05,1.055,.375],.014,9059114)]},...f4({sleeve:t,glove:e,pant:2371676,boot:8013094,sole:n}),{n:`cape1`,up:`body`,at:[0,.88,-.2],prims:[q([0,.76,-.27],[.24,.15,.035],t,{rd:.03,c2:3889092}),...iy(q([.24,.8,-.22],[.07,.08,.05],n,{rd:.04}))]},{n:`cape2`,up:`cape1`,at:[0,.63,-.28],prims:[q([0,.54,-.29],[.28,.13,.033],r,{rd:.03,c2:t})]},{n:`cape3`,up:`cape2`,at:[0,.43,-.29],prims:[i(-.24,.45,.065,.25,n,r),i(-.12,.45,.065,.32,e,r),i(0,.45,.065,.36,n,r),i(.12,.45,.065,.32,e,r),i(.24,.45,.065,.25,n,r)]}]}})(),(()=>{let e=0xff6fae,t=0xfff1f7,n=8080895,r=5107967;return{id:`lumi`,parts:[{n:`body`,up:`root`,at:[0,.5,0],prims:[J([0,.54,0],[0,.76,0],.22,e,{r2:.18,c2:0xffa7d1}),K([0,.64,.12],[.15,.19,.12],t,{k:.05}),ty([0,.87,0],.17,.05,n),K([0,.82,.2],[.075,.09,.05],r,{e:1,g:1}),...iy(Y([.2,.83,-.02],[.4,.92,-.12],.09,t,{k:.05}))]},{n:`head`,up:`body`,at:[0,.92,0],res:.7,prims:[K([0,1.22,0],[.43,.36,.37],e,{c2:0xffa7d1}),...iy(Y([.3,1.12,.1],[.56,1.03,.02],.17,t,{k:.1})),K([0,1.1,.18],[.3,.2,.24],t,{k:.05}),K([0,1.13,.4],[.11,.08,.1],t,{k:.06}),K([0,1.175,.5],[.05,.036,.035],l4,{g:1}),...d4(.17,1.24,.315,.066,.095,3806320),...iy(J([.13,1.4,.3],[.24,1.42,.24],.022,n)),q([0,1.43,.29],[.05,.075,.05],r,{r:[-20,0,45],e:1,g:1,rd:.01}),...iy(K([.27,1.12,.29],[.045,.028,.03],0xff5c93))]},{n:`earL`,up:`head`,at:[.23,1.46,0],prims:[Y([.22,1.42,0],[.36,1.95,-.06],.17,e,{c2:n}),Y([.225,1.46,.07],[.33,1.8,.01],.09,r,{e:.8})]},{n:`earR`,up:`head`,at:[-.23,1.46,0],prims:[Y([-.22,1.42,0],[-.36,1.95,-.06],.17,e,{c2:n}),Y([-.225,1.46,.07],[-.33,1.8,.01],.09,r,{e:.8})]},...f4({sleeve:e,glove:4858496,pant:e,boot:4858496,sole:r,ar:.072,lr:.092,hand:.1,sh:.23}),{n:`cape1`,up:`body`,at:[0,.56,-.18],prims:[J([0,.56,-.18],[0,.66,-.5],.09,e,{r2:.16})]},{n:`cape2`,up:`cape1`,at:[0,.66,-.5],prims:[J([0,.68,-.52],[0,.95,-.78],.18,e,{r2:.24,c2:n})]},{n:`cape3`,up:`cape2`,at:[0,.95,-.78],prims:[K([0,.98,-.8],[.24,.25,.24],n,{c2:r,e:.3}),Y([0,1.02,-.8],[0,1.5,-.86],.23,r,{k:.1,e:.9,c2:0xe8ffff}),...iy(Y([.12,1.02,-.82],[.28,1.32,-.98],.12,r,{k:.06,e:.7}))]}]}})(),(()=>{let e=8226713,t=0xaab3c2,n=5528688,r=6274874,i=0x9be564,a=(r,a)=>({n:r,up:`body`,at:[a*.36,.92,0],prims:[K([a*.4,.92,0],[.17,.16,.17],e,{c2:i,k:0}),J([a*.42,.86,0],[a*.48,.62,.03],.085,n),q([a*.51,.44,.04],[.17,.17,.18],e,{rd:.07,r:[0,0,a*8],c2:t}),q([a*.51,.31,.2],[.13,.04,.05],n,{rd:.03})]}),o=(r,i)=>({n:r,up:`root`,at:[i*.19,.42,0],prims:[J([i*.19,.4,0],[i*.2,.22,0],.12,n),q([i*.2,.12,.04],[.16,.12,.2],e,{rd:.06,c2:t})]});return{id:`granit`,parts:[{n:`body`,up:`root`,at:[0,.46,0],prims:[q([0,.74,0],[.33,.29,.25],e,{rd:.14,c2:t}),q([0,.5,0],[.25,.12,.2],n,{rd:.08}),K([0,.72,.25],[.12,.14,.05],2764610),q([0,.72,.27],[.06,.09,.05],0xffa53a,{r:[0,0,45],e:1,rd:.02}),K([.2,1,-.06],[.2,.08,.2],r,{c2:i,k:.03}),K([-.24,.98,.02],[.14,.07,.16],r,{c2:i,k:.03}),K([.1,.8,-.24],[.2,.2,.07],r,{c2:i,k:.02}),J([-.25,.86,.2],[-.14,.62,.25],.014,n)]},{n:`head`,up:`body`,at:[0,1,0],res:.85,prims:[q([0,1.27,.02],[.35,.27,.3],e,{rd:.13,c2:t}),q([0,1.11,.1],[.28,.1,.25],n,{rd:.06}),q([0,1.4,.27],[.33,.05,.08],t,{rd:.04}),q([0,1.26,.27],[.27,.09,.05],2303802,{rd:.04}),...iy(K([.14,1.265,.31],[.062,.07,.035],0xffa53a,{e:1}),K([.155,1.29,.335],.022,u4,{e:1}),q([.36,1.25,0],[.05,.1,.1],n,{rd:.04})),...iy(q([.09,1.075,.35],[.035,.05,.025],u4,{rd:.015})),K([0,1.53,0],[.3,.08,.27],r,{c2:i,k:.05}),K([.2,1.5,.16],[.13,.06,.12],r,{c2:i,k:.05})]},{n:`earL`,up:`head`,at:[0,1.56,0],prims:[J([0,1.55,0],[.02,1.78,0],.025,4165418),K([.14,1.84,0],[.16,.05,.09],i,{r:[0,0,28]}),K([-.1,1.86,.02],[.14,.045,.08],r,{r:[0,0,-32]}),K([.02,1.9,0],[.07,.075,.07],0xff6d8a,{g:.5})]},a(`armL`,1),a(`armR`,-1),o(`legL`,1),o(`legR`,-1)]}})(),(()=>{let e=0xffcf1f,t=0xffe672,n=3159626,r=4870768,i=3535103,a=0xff6a2b,o=(t,i)=>({n:t,up:`body`,at:[i*.29,.86,0],prims:[K([i*.31,.86,0],.105,e,{g:.7}),J([i*.33,.82,0],[i*.41,.62,.02],.045,r),ty([i*.365,.74,.01],.05,.022,n,{r:[0,0,i*22]}),ty([i*.39,.68,.015],.05,.022,n,{r:[0,0,i*22]}),ey([i*.43,.56,.03],.1,.07,e,{rd:.03,g:.7,r:[0,0,i*18]}),q([i*.46,.46,.09],[.035,.06,.03],n,{rd:.02}),q([i*.45,.46,-.03],[.035,.06,.03],n,{rd:.02})]}),s=(o,s)=>({n:o,up:`root`,at:[s*.15,.46,0],prims:[J([s*.15,.45,0],[s*.15,.18,0],.035,r),...[.4,.33,.26,.2].map(e=>ty([s*.15,e,0],.075,.024,i,{e:.55})),q([s*.15,.085,.05],[.13,.085,.2],e,{rd:.06,g:.7,c2:t}),q([s*.15,.022,.05],[.135,.024,.205],n,{rd:.02}),q([s*.15,.1,.22],[.08,.02,.05],a,{rd:.01,e:.4})]});return{id:`volt`,parts:[{n:`body`,up:`root`,at:[0,.48,0],prims:[q([0,.71,0],[.26,.22,.2],e,{rd:.1,g:.7,c2:t}),q([0,.51,0],[.18,.06,.15],n,{rd:.04}),ey([0,.72,.17],.11,.06,n,{r:[90,0,0],rd:.02}),ey([0,.72,.21],.07,.04,i,{r:[90,0,0],rd:.02,e:1}),q([0,.72,-.24],[.17,.16,.08],r,{rd:.04}),...iy(ey([.1,.56,-.27],.055,.07,a,{rd:.02,e:.6})),q([0,.925,0],[.1,.05,.1],n)]},{n:`head`,up:`body`,at:[0,.96,0],res:.7,prims:[q([0,1.27,0],[.4,.3,.29],e,{rd:.13,g:.75,c2:t}),q([0,1.26,.25],[.33,.225,.07],n,{rd:.09,g:.9}),q([0,1.26,.3],[.285,.18,.035],725542,{rd:.07,g:1}),...iy(q([.125,1.29,.335],[.045,.08,.02],i,{rd:.03,e:1})),J([-.06,1.155,.335],[0,1.135,.335],.017,i,{e:1}),J([.06,1.155,.335],[0,1.135,.335],.017,i,{e:1}),...iy(ey([.42,1.27,0],.13,.05,n,{r:[0,0,90],rd:.03}),ey([.47,1.27,0],.08,.03,a,{r:[0,0,90],rd:.02,e:.5})),q([0,1.56,0],[.12,.035,.12],n,{rd:.02})]},{n:`earL`,up:`head`,at:[0,1.58,0],prims:[J([0,1.57,0],[.1,1.86,-.05],.024,r),K([.11,1.9,-.055],.075,a,{e:1})]},o(`armL`,1),o(`armR`,-1),s(`legL`,1),s(`legR`,-1)]}})(),(()=>{let e=2300487,t=4863392,n=0xff4f8b,r=0xffd36b,i=0x9dffde;return{id:`nyx`,parts:[{n:`body`,up:`root`,at:[0,.5,0],prims:[J([0,.52,0],[0,.78,0],.215,e,{r2:.19,c2:t}),Y([0,.72,0],[0,.2,0],.001,e),...iy(J([.18,.83,.05],[-.1,.56,.2],.03,n)),ty([0,.52,0],.21,.035,n),q([0,.52,.22],[.05,.05,.03],r,{r:[0,0,45],rd:.01,g:1,e:.3}),ty([0,.88,0],.18,.09,n,{c2:0xff8fb6}),K([.1,.62,.17],.022,u4,{e:1}),K([-.12,.7,.16],.018,i,{e:1})]},{n:`head`,up:`body`,at:[0,.94,0],res:.7,prims:[K([0,1.25,0],[.42,.38,.38],e,{c2:t}),K([0,1.23,.18],[.33,.17,.23],788512,{g:.4}),...iy(Y([.24,1.5,0],[.42,1.86,-.05],.15,t,{k:.06,c2:n}),K([.145,1.24,.375],[.085,.075,.04],i,{e:1,r:[0,0,18]}),K([.14,1.235,.41],[.026,.055,.02],e,{})),J([-.34,1.44,.18],[.34,1.44,.18],.045,n),q([0,1.45,.36],[.13,.07,.04],r,{rd:.02,g:1}),K([.035,1.455,.405],[.045,.045,.02],e,{}),K([.055,1.47,.42],[.035,.035,.02],r,{g:1}),K([.26,1.36,.27],.017,u4,{e:1}),K([-.3,1.38,.2],.022,u4,{e:1}),K([-.1,1.6,.13],.02,u4,{e:1}),K([.12,1.57,-.2],.022,i,{e:1}),K([-.22,1.4,-.27],.022,u4,{e:1})]},...f4({sleeve:e,glove:n,pant:e,boot:t,sole:n,ar:.075,lr:.092,hand:.1}),{n:`cape1`,up:`body`,at:[0,.9,-.16],prims:[J([-.06,.88,-.2],[-.07,.82,-.44],.075,n,{r2:.065}),J([.07,.88,-.2],[.09,.86,-.42],.07,n,{r2:.06})]},{n:`cape2`,up:`cape1`,at:[0,.83,-.44],prims:[J([-.07,.82,-.45],[-.1,.78,-.72],.068,n,{r2:.055,c2:0xff8fb6}),J([.09,.86,-.43],[.13,.85,-.66],.062,n,{r2:.05})]},{n:`cape3`,up:`cape2`,at:[0,.8,-.72],prims:[Y([-.1,.78,-.72],[-.14,.8,-1.05],.06,r,{e:.4}),Y([.13,.85,-.66],[.2,.88,-.95],.055,r,{e:.4})]}]}})(),(()=>{let e=0xf4fbff,t=0xb9defc,n=9071615,r=(n,r,i,a=0,o=0)=>Array.from({length:i},(s,c)=>{let l=c/i*Math.PI*2+o;return K([Math.cos(l)*r,n,a+Math.sin(l)*r*.86],[.14,.13,.14],e,{c2:t,k:.07})}).map(n=>({...n,c:t,c2:e})),i=(r,i)=>({n:r,up:`body`,at:[i*.32,.86,0],prims:[K([i*.36,.8,0],[.13,.14,.13],t,{c2:e}),K([i*.42,.66,.02],[.12,.13,.12],t,{c2:e,k:.08}),K([i*.46,.53,.04],[.12,.11,.12],n,{k:.02}),K([i*.4,.52,.13],.045,n,{k:.04})]}),a=(n,r)=>({n,up:`root`,at:[r*.17,.42,0],prims:[K([r*.17,.36,0],[.15,.14,.15],t,{c2:e}),ey([r*.17,.19,0],.125,.1,0xff4757,{rd:.03,g:.9}),q([r*.17,.09,.07],[.125,.08,.19],0xff4757,{rd:.07,k:.05,g:.9}),ty([r*.17,.28,0],.115,.025,u4),q([r*.17,.02,.07],[.13,.022,.195],3809840,{rd:.02})]});return{id:`pofu`,parts:[{n:`body`,up:`root`,at:[0,.46,0],prims:[K([0,.68,0],[.33,.3,.29],t,{c2:e}),...r(.52,.24,7),...r(.76,.24,7,0,.4),K([0,.66,.2],[.18,.18,.12],0xffffff,{k:.05})]},{n:`head`,up:`body`,at:[0,.94,0],res:.85,prims:[K([0,1.25,0],[.44,.38,.38],t,{c2:e}),...r(1.47,.2,5,0,.3),...iy(K([.36,1.15,.02],[.14,.15,.15],e,{k:.07}),K([.3,1.42,.03],[.14,.13,.14],e,{k:.07})),K([0,1.2,.24],[.29,.21,.17],n,{c2:0xb49dff,k:.01}),...d4(.12,1.24,.385,.052,.076),K([0,1.16,.41],[.05,.035,.03],4927408,{g:1}),J([-.05,1.085,.385],[.05,1.085,.385],.014,3809938),...iy(q([.04,1.06,.39],[.017,.028,.014],u4,{rd:.008})),K([0,1.6,.08],[.17,.14,.16],e,{k:.08})]},{n:`earL`,up:`head`,at:[.28,1.52,0],prims:[J([.27,1.5,0],[.45,1.64,0],.075,0xffd08a,{r2:.06,g:.6}),Y([.45,1.64,0],[.45,1.88,0],.062,0xfff0d6,{k:.04,g:.6}),ty([.36,1.57,0],.075,.016,0xe09a4a,{r:[0,0,-52]})]},{n:`earR`,up:`head`,at:[-.28,1.52,0],prims:[J([-.27,1.5,0],[-.45,1.64,0],.075,0xffd08a,{r2:.06,g:.6}),Y([-.45,1.64,0],[-.45,1.88,0],.062,0xfff0d6,{k:.04,g:.6}),ty([-.36,1.57,0],.075,.016,0xe09a4a,{r:[0,0,52]})]},i(`armL`,1),i(`armR`,-1),a(`legL`,1),a(`legR`,-1),{n:`cape1`,up:`body`,at:[0,.62,-.28],prims:[K([0,.6,-.34],.12,e,{c2:t})]}]}})()],m4=e=>p4[[`alaz`,`lumi`,`granit`,`volt`,`nyx`,`pofu`].indexOf(e)],h4=class{id;rig;root=new si;ph=0;sq=1;sqv=0;yaw=0;lean=0;wasG=!0;st;acc=0;idle=0;blink=0;vis=1;hop=0;emote=0;constructor(e,t){this.id=e,this.st=t,this.rig=new i2(m4(e),Cy(m4(e),t),x1(t,{solid:!0})),this.root.add(this.rig.root)}style(e){this.st=e,this.rig.restyle(Cy(m4(this.id),e),x1(e,{solid:!0}))}setHero(e){e!==this.id&&(this.root.remove(this.rig.root),this.rig.dispose(),this.id=e,this.rig=new i2(m4(e),Cy(m4(e),this.st),x1(this.st,{solid:!0})),this.root.add(this.rig.root))}kick(e){this.sqv+=e}update(e,t,n){let r=Math.hypot(e.vx,e.vz);e.ground&&!this.wasG&&(this.sqv-=Math.min(9,4+Math.abs(e.vy)*.2)),!e.ground&&this.wasG&&e.vy>2&&(this.sqv+=6),this.wasG=e.ground;for(let e=Math.ceil(t/.012),n=t/e;e>0;e--)this.sqv+=((1-this.sq)*260-this.sqv*17)*n,this.sq+=this.sqv*n;this.sq=Math.max(.55,Math.min(1.5,this.sq)),this.yaw=e0(this.yaw,e.yaw,16,t),this.ph+=(e.ground?r*1.55:4)*t,this.lean=T1(this.lean,e.ground?Math.min(.32,r*.03):e.dash?.9:.12,10,t),this.idle=r<.4&&e.ground?this.idle+t:0,this.emote>0&&(this.emote-=t),this.root.rotation.y=this.yaw;let i=this.sq;if(this.root.scale.set(1/Math.sqrt(i),i,1/Math.sqrt(i)).multiplyScalar(this.vis),this.st.fps){if(this.acc+=t,this.acc<1/this.st.fps)return;this.acc%=1/this.st.fps}let a=this.rig.bones,o=this.rig.rest,s=Math.sin(this.ph),c=Math.cos(this.ph),l=e.ground?Math.min(1,r/7):0,u=(e,t,n=0,r=0)=>{let i=a[e];i&&i.rotation.set(t,n,r)},d=a.body;d.position.copy(o.body);let f=Math.sin(n*2.4)*.015;d.position.y+=e.ground?Math.abs(c)*.09*l+f*(1-l):0;let p=[0,0,.18],m=[0,0,-.18],h=0,g=0,_=0,v=0,y=0,b=this.lean,x=0,S=0;if(e.done||this.emote>0){let e=Math.sin(n*9);d.position.y+=Math.abs(e)*.22,p=[-2.6+e*.3,0,.5],m=[-2.6-e*.3,0,-.5],h=e*.35,g=-e*.35,b=0,y=e*.18,S=Math.sin(n*4.5)*.4}else if(e.rail)b=.25,x=Math.sin(n*5)*.12,p=[-.4,0,1.4+Math.sin(n*5)*.2],m=[-.4,0,-1.4+Math.sin(n*5)*.2],h=-.7,g=.5,d.position.y-=.12;else if(e.glide)b=.9,p=[.3,0,1.55+Math.sin(n*7)*.1],m=[.3,0,-1.55-Math.sin(n*7)*.1],h=.5,g=.7,_=-.7;else if(e.pound)b=.2,p=[-3,0,.3],m=[-3,0,-.3],g=h=-.9;else if(e.dash)p=[1.2,0,.2],m=[1.2,0,-.2],h=.9,g=.5,_=-.6;else if(e.wall)b=-.1,p=[-2.2,0,.3],m=[-2.2,0,-.3],h=-.7,g=-.2;else if(!e.ground){if(e.vy>0)p=[-2.4,0,.35],m=[.7,0,-.35],h=-1,g=.6,_=-.15;else{let e=Math.sin(n*16)*.25;p=[-1.2,0,1+e],m=[-1.2,0,-1-e],h=-.35,g=.35,_=.2}}else if(l>.05)p=[s*1.15*l,0,.22],m=[-s*1.15*l,0,-.22],h=-s*1.1*l,g=s*1.1*l,x=s*.05*l,S=s*.12*l,_=-this.lean*.7,y=-x;else{p=[f*3,0,.16+f],m=[f*3,0,-.16-f],_=Math.sin(n*1.2)*.04;let e=this.idle;e>3&&(v=Math.sin((e-3)*1.1)*.6,(e/4|0)%3==2&&(m=[-2.5,0,-.5+Math.sin(n*10)*.35],y=.12))}d.rotation.set(b,S,x),u(`head`,_,v,y),u(`armL`,p[0],p[1],p[2]),u(`armR`,m[0],m[1],m[2]),u(`legL`,h),u(`legR`,g);let C=Math.min(1.25,r*.1+Math.max(0,-e.vy)*.05),w=Math.sin(n*9)*.12*(.3+l),T=e.vy<-3?.35:0;u(`cape1`,C*.55+w*.5+T,s*.08*l),u(`cape2`,C*.4+w+T,s*.12*l),u(`cape3`,C*.3+w*1.4+T,s*.16*l),u(`earL`,-C*.3+Math.sin(n*3)*.05+(e.vy<-2?-.4:0),0,0),u(`earR`,-C*.3+Math.sin(n*3+1)*.05+(e.vy<-2?-.4:0),0,0),this.blink+=t}},g4=(e,t,n,r)=>Array.from({length:e},(i,a)=>r((t+(n-t)*(a/(e-1)))*Math.PI/180,a)).flat(),_4=(()=>{let e=0xd9cfb4,t=0x9c8f78,n=4851216,r=new n0(77),i=[];for(let e=0;e<26;e++){let e=r.range(-.85,.95),n=r.range(0,6.28),a=Math.sqrt(1-e*e),o=r.range(.07,.2),s=[Math.cos(n)*a,e,Math.sin(n)*a];s[2]>.45&&Math.abs(s[0])<.62&&s[1]<.55||i.push(ny(K([s[0]*1.03,s[1]*1.03,s[2]*1.03],o,t)),ry(K(s,o*1.18,t)))}let a=(e,t=.02)=>e.slice(1).map((n,r)=>J(e[r],n,t,0xff1420,{e:1})),o=r=>[ny(K([r*.4,.27,.92],[.27,.2,.2],n,{k:.05})),K([r*.39,.27,.77],[.235,.18,.16],2753032),K([r*.38,.265,.86],[.155,.15,.09],0xff1420,{e:1}),K([r*.38,.265,.925],[.085,.1,.045],0xffd23a,{e:1}),K([r*.38,.265,.965],[.026,.09,.02],1179651,{}),J([r*.12,.38,.95],[r*.72,.62,.66],.075,t,{r2:.1,k:.06,c2:e})];return{id:`moon`,parts:[{n:`body`,up:`root`,at:[0,0,0],res:1,prims:[K([0,0,0],1,e,{c2:0xfff6d8}),...i,ny(q([0,-.78,.55],[1.3,.66,1.02],n,{r:[-9,0,0],rd:.03})),K([0,-.02,-.05],[.86,.72,.84],n,{e:.12}),...o(1),...o(-1),...iy(ny(K([.09,.08,1],[.045,.075,.1],n))),...a([[.1,.98,.2],[.18,.8,.6],[.05,.62,.8]]),...a([[.86,.5,.2],[.72,.3,.64],[.86,.1,.52]]),...a([[-.7,.72,.1],[-.62,.62,.52]]),...a([[-.95,.1,.35],[-.8,.02,.62]]),...g4(11,-72,72,(e,t)=>{let n=Math.sin(e)*.93,r=Math.cos(e)*.93,i=t===3||t===7;return[Y([n,-.1-Math.cos(e)*.05,r],[n*1.02,i?-.62:-.4-t%2*.08,r*1.03],i?.115:.09,0xfffbe8,{g:.8,e:.12})]}),...g4(11,-75,75,e=>[K([Math.sin(e)*.9,-.09-Math.cos(e)*.05,Math.cos(e)*.9],[.1,.07,.1],9180450,{k:.04})])]},{n:`jaw`,up:`root`,at:[0,-.12,-.35],prims:[K([0,-.03,-.01],[.965,.95,.965],e,{c2:e}),ny(q([0,.62,.2],[1.3,.93,1.6],n,{r:[-9,0,0],rd:.02})),ny(K([0,-.12,.1],[.74,.52,.72],n)),K([0,-.55,.2],[.5,.14,.55],0xc2203a,{k:.06,g:.8}),K([0,-.47,.6],[.28,.1,.35],0xe23a52,{k:.08,g:.9}),...g4(10,-66,66,(e,t)=>{let n=Math.sin(e)*.86,r=Math.cos(e)*.86,i=t===2||t===7;return[Y([n,-.38-Math.cos(e)*.05,r],[n*1.05,i?.06:-.12,r*1.06],i?.115:.09,0xfffbe8,{g:.8,e:.12})]})]}]}})(),v4=6,y4=4,b4=(()=>{let e=1512223,t=3812437,n=0xd23bff,r=0xf3e6ff,i=new n0(5),a=[];for(let r=0;r<34;r++){let r=i.range(-.9,.95),o=i.range(0,6.28),s=Math.sqrt(1-r*r),c=[Math.cos(o)*s*.95,r*.8,Math.sin(o)*s*.8];if(c[2]>.35&&Math.abs(c[0])<.62)continue;let l=i.range(.12,.28);a.push(q(c,[l,l,l],i.chance(.3)?t:e,{r:[i.range(0,90),i.range(0,90),0],rd:.02})),i.chance(.35)&&a.push(q([c[0]*1.12,c[1]*1.12,c[2]*1.12],[l*.45,l*.45,l*.45],n,{e:1,rd:0}))}let o=(e,t,r,i)=>[K([e,t,r],[i,i*.8,i*.55],656914),K([e,t,r+i*.32],[i*.74,i*.6,i*.4],n,{e:1}),K([e,t,r+i*.62],[i*.4,i*.46,i*.18],0xff8bff,{e:1}),K([e,t,r+i*.78],[i*.1,i*.4,i*.08],655380)],s=(n,i)=>({n,up:`body`,at:[i*.85,.35,.1],prims:[J([i*.8,.3,0],[i*1.3,.75,.35],.2,e),q([i*1.42,.85,.45],[.34,.3,.34],e,{r:[8,i*18,0],rd:.05,c2:t}),...o(i*1.46,.9,.72,.21),q([i*1.46,.62,.7],[.24,.05,.1],656914),...[-1,0,1].map(e=>Y([i*1.46+e*.13,.62,.78],[i*1.46+e*.13,.48,.82],.05,r,{g:.6}))]}),c=r=>{let i=-1.2+r/5*2.4+r%2*.1,a=r%2?-.2:.15;return Array.from({length:y4},(o,s)=>{let c=-.55-s*.42,l=Math.sin(i)*.75,u=.19-s*.035;return{n:`t${r}_${s}`,up:s?`t${r}_${s-1}`:`body`,at:[l,c,a],prims:[q([l,c-.2,a],[u,.24,u],s%2?t:e,{r:[0,20+s*25,0],rd:.02}),...s===3?[Y([l,c-.4,a],[l,c-.85,a+.05],u*.9,n,{e:.9})]:[q([l,c-.4,a],[u*.75,.05,u*.75],n,{e:1,rd:0})]]}})};return{id:`storm`,parts:[{n:`body`,up:`root`,at:[0,0,0],prims:[K([0,.05,0],[.92,.75,.72],e,{c2:t}),q([0,.05,.1],[.72,.62,.62],e,{rd:.1}),...a,...o(0,.28,.66,.4),J([-.5,.62,.72],[-.08,.5,.95],.09,t),J([.5,.62,.72],[.08,.5,.95],.09,t),q([0,-.18,.72],[.52,.1,.12],656914),...g4(9,-30,30,(e,t)=>[Y([+Math.sin(e),-.1,.55+Math.cos(e)*.27],[+Math.sin(e),-.34-t%2*.09,.62+Math.cos(e)*.27],.065,r,{g:.6})])]},{n:`jaw`,up:`body`,at:[0,-.2,.2],prims:[q([0,-.42,.5],[.56,.13,.42],e,{rd:.05,c2:t}),...g4(8,-27,27,(e,t)=>[Y([+Math.sin(e),-.36,.5+Math.cos(e)*.33],[+Math.sin(e),-.12-t%2*.05,.55+Math.cos(e)*.33],.06,r,{g:.6})]),q([0,-.34,.45],[.4,.05,.3],n,{e:.7})]},s(`headL`,1),s(`headR`,-1),...Array.from({length:v4},(e,t)=>c(t)).flat()]}})(),x4=(()=>{let e=0xffc81f,t=2304058;return{id:`drill`,parts:[{n:`body`,up:`root`,at:[0,0,0],prims:[q([0,.05,-.35],[.72,.66,.6],0xe02b20,{rd:.1,c2:0xff5a3c}),q([0,.72,-.35],[.3,.12,.5],e),q([0,.35,.18],[.66,.3,.3],0xe02b20,{rd:.08}),...iy(K([.42,.45,.46],[.18,.15,.1],t),K([.42,.45,.53],[.12,.1,.07],8257338,{e:1}),q([.42,.64,.46],[.24,.05,.14],e,{r:[0,0,22]}),Y([.5,.75,-.3],[.85,1.35,-.75],.16,e),ey([.8,-.5,-.35],.3,.12,t,{r:[0,0,90]}),ey([.92,-.5,-.35],.13,.04,e,{r:[0,0,90]})),q([0,-.5,-.3],[.6,.2,.55],t),ty([0,0,.42],.55,.13,e,{r:[90,0,0]})]},{n:`jaw`,up:`body`,at:[0,0,.4],prims:[{t:`cap`,p:[0,0,.5],b:[0,0,1.45],s:[.5,.06,0],c:0xc6cfdd,g:.9},...Array.from({length:22},(n,r)=>{let i=r*.85,a=r/22,o=.52*(1-a)+.08;return q([Math.cos(i)*o,Math.sin(i)*o,.5+a*.95],[.1,.1,.09],r%2?t:e,{r:[0,0,i*180/Math.PI],rd:.01})})]}]}})(),S4={id:`drillseg`,parts:[{n:`a`,at:[0,0,0],prims:[q([0,.02,0],[.6,.56,.52],0xe02b20,{rd:.08,c2:0xff5a3c}),q([0,.6,0],[.22,.1,.4],0xffc81f),Y([0,.62,0],[0,1.05,-.15],.17,0xffc81f),q([0,0,0],[.64,.12,.44],2304058),...iy(ey([.66,-.42,0],.28,.1,2304058,{r:[0,0,90]}),ey([.77,-.42,0],.12,.03,0xffc81f,{r:[0,0,90]}),q([.62,.02,.2],[.05,.06,.06],8257338,{e:1}))]}]},C4={moon:_4,storm:b4,drill:x4,scrib:(()=>{let e=855830,t=0xffffff,n=new n0(41),r=[];for(let t=0;t<30;t++){let t=n.range(-.7,1),i=n.range(0,6.28),a=Math.sqrt(1-t*t),o=[Math.cos(i)*a,t*.92,Math.sin(i)*a];if(o[2]>.45&&o[1]<.75)continue;let s=n.range(1.18,1.5);r.push(J([o[0]*.8,o[1]*.8,o[2]*.8],[o[0]*s+n.range(-.12,.12),o[1]*s+.1,o[2]*s],.055,e,{r2:.012}))}for(let t=0;t<9;t++)r.push(ty([n.range(-.12,.12),n.range(-.2,.2),n.range(-.12,.05)],n.range(.85,1.02),.035,e,{r:[n.range(0,180),n.range(0,180),0]}));let i=(n,r,i,a,o=0)=>[K([n,r,i],[a,a,a*.5],t,{e:.6}),K([n+o*a,r-a*.1,i+a*.42],[a*.4,a*.4,a*.18],0xe8202a,{e:.5}),K([n+o*a,r-a*.1,i+a*.56],a*.16,e)],a=(t,n)=>[{n:t,up:`body`,at:[n*.8,-.1,.1],prims:[J([n*.8,-.1,.1],[n*1.55,.35,.4],.13,e,{r2:.09})]},{n:t+`2`,up:t,at:[n*1.55,.35,.4],prims:[J([n*1.55,.35,.4],[n*1.5,-.25,1],.1,e,{r2:.13}),...[-1,0,1].map(t=>Y([n*1.5+t*.13,-.3,1.05],[n*1.45+t*.2,-.62,1.35],.075,e,{}))]}];return{id:`scrib`,parts:[{n:`body`,up:`root`,at:[0,0,0],prims:[K([0,0,0],[.95,.88,.8],e),...r,...i(-.34,.3,.68,.27,.15),...i(.3,.36,.7,.2,-.2),...i(.02,.66,.56,.12),...i(.62,.05,.6,.11,.2),...i(-.68,.02,.56,.1,.1),ny(K([0,-.28,.85],[.52,.24,.4],e)),K([0,-.3,.5],[.5,.24,.2],0xe8202a,{e:.3}),...g4(9,-32,32,(e,n)=>[Y([Math.sin(e)*.86,-.1,.02+Math.cos(e)*.8],[Math.sin(e)*.86,-.27-n%2*.05,.06+Math.cos(e)*.8],.055,t,{e:.3})])]},{n:`jaw`,up:`body`,at:[0,-.3,.2],prims:[K([0,-.55,.42],[.55,.16,.4],e),...g4(8,-30,30,(e,n)=>[Y([Math.sin(e)*.86,-.48,.02+Math.cos(e)*.76],[Math.sin(e)*.86,-.27-n%2*.05,.05+Math.cos(e)*.78],.055,t,{e:.3})])]},...a(`armL`,1),...a(`armR`,-1)]}})(),eater:(()=>{let e=0xf1f3ff,t=1182254,n=3535103,r=0xff3dbb,i=0xffe14d,a=[0xff3d5a,0xff9a2e,i,5111674,n,5991423,r];return{id:`eater`,parts:[{n:`body`,up:`root`,at:[0,0,0],prims:[K([0,.05,-.12],[.82,1,.6],t,{c2:3874694}),K([0,.12,.12],[.7,.92,.5],e,{c2:0xffffff,g:.6}),ny(q([0,-.62,.6],[.5,.36,.7],t,{rd:.1})),K([0,-.42,.1],[.5,.4,.34],t),...iy(ny(K([.28,.25,.62],[.2,.13,.2],t,{r:[0,0,24]})),K([.28,.24,.42],[.2,.14,.12],t,{r:[0,0,24]}),K([.28,.24,.52],[.09,.1,.05],n,{e:1}),J([.3,.08,.58],[.34,-.28,.5],.025,r,{e:1}),Y([.34,.85,0],[.75,1.55,-.15],.17,e,{g:.6,c2:r}),Y([.6,.6,0],[1.15,1,-.2],.14,e,{g:.6,c2:n})),Y([0,.95,.1],[0,1.75,-.1],.2,e,{g:.6,c2:i}),q([0,.66,.52],[.13,.13,.08],i,{r:[0,0,45],e:1,g:1}),...g4(9,-38,38,(e,t)=>[Y([Math.sin(e)*.72,-.24,.02+Math.cos(e)*.5],[Math.sin(e)*.72,-.5-t%2*.09,.06+Math.cos(e)*.5],.065,a[t%7],{e:.8,g:1})])]},{n:`jaw`,up:`body`,at:[0,-.4,-.05],prims:[K([0,-.72,.12],[.46,.2,.4],e,{g:.6}),...g4(8,-36,36,(e,t)=>[Y([Math.sin(e)*.66,-.66,.02+Math.cos(e)*.46],[Math.sin(e)*.66,-.4+t%2*.05,.05+Math.cos(e)*.46],.06,a[(t+3)%7],{e:.8,g:1})])]},{n:`ring1`,up:`root`,at:[0,0,0],prims:Array.from({length:14},(e,t)=>{let n=t*.4488;return q([Math.cos(n)*1.7,Math.sin(n)*1.7,-.3],[.13,.26,.09],a[t%7],{r:[0,0,n*180/Math.PI-90],e:.9,g:1,rd:.02})})},{n:`ring2`,up:`root`,at:[0,0,0],prims:Array.from({length:20},(n,r)=>{let i=r*.31416;return q([Math.cos(i)*2.25,Math.sin(i)*2.25,-.5],[.09,.16,.07],r%2?e:t,{r:[0,0,i*180/Math.PI-90+30],e:r%2?.4:0,g:1,rd:.02})})}]}})()},w4={moon:{name:`KANLI AY`,line:`Akşam oldu. Dişleri var.`,r:5.6,col:0xff2030,y:3.6},storm:{name:`KAOS FIRTINASI`,line:`Üç baş. Tek açlık.`,r:5.8,col:0xd23bff,y:4.6},drill:{name:`DEMİRYUTAN`,line:`Vardiya bitmez. O da durmaz.`,r:4.4,col:0xffa01f,y:1.6},scrib:{name:`KARALAMA`,line:`Seni de çizer, sonra üstünü karalar.`,r:5,col:0xff2a30,y:3.2},eater:{name:`PRİZMA YUTAN`,line:`Bütün çizgileri yuttu. Sıra sende.`,r:5.4,col:0xff3dbb,y:4}},T4=(e,t)=>({mode:e.mode,cell:e.mode===`smooth`||e.mode===`clay`?.055:Math.max(.05,e.cell*1.25/Math.sqrt(t)*1.25)}),E4=class{id;rig;root=new si;segs=[];mouth=new B;hist=[];light=new Cd(0xff2030,0,30,1.4);jaw=.2;yaw=Math.PI/2;st;roar=0;y=0;lunge=0;acc=0;k=1.2;constructor(e,t){this.id=e,this.st=t;let n=w4[e];if(this.rig=new i2(C4[e],Cy(C4[e],T4(t,n.r)),x1(t,{boss:!0})),this.rig.root.scale.setScalar(n.r),this.rig.mesh.receiveShadow=!1,this.root.add(this.rig.root),e===`drill`)for(let e=0;e<7;e++){let r=new _s(wy(S4,t,T4(t,n.r).cell),x1(t,{boss:!0}));r.scale.setScalar(n.r*(.98-e*.06)),r.castShadow=!0,this.segs.push(r)}this.light.color.setHex(n.col)}style(e){this.st=e;let t=T4(e,w4[this.id].r);this.rig.restyle(Cy(C4[this.id],t),x1(e,{boss:!0})),this.segs.forEach(n=>{n.geometry=wy(S4,e,t.cell),n.material=x1(e,{boss:!0})})}addTo(e){e.add(this.root,...this.segs,this.light)}remove(){this.root.removeFromParent(),this.segs.forEach(e=>e.removeFromParent()),this.light.removeFromParent(),this.rig.dispose()}update(e,t,n,r,i,a,o=0){let s=w4[this.id];this.k=T1(this.k,r===`front`?1.75:r===`side`||r===`cine`?1.22:1.35,3,i);let c=s.r*this.k;this.rig.root.scale.setScalar(c),this.segs.forEach((e,t)=>e.scale.setScalar(c*(.98-t*.06))),this.y=T1(this.y||t,t,2.2,i),this.roar=Math.max(0,this.roar-i),this.lunge=T1(this.lunge,+(n<5),3,i);let l=r===`side`||r===`cine`||r===`tower`,u=this.id===`drill`?Math.sin(a*2.2)*1.6:Math.sin(a*1.5)*.7,d=e-c*.42+this.lunge*1.2,f=this.y+s.y*(.4+this.k*.6)+u-this.lunge*.8,p=l?-.6:T1(this.root.position.z,o*.6,2,i)+Math.sin(a*.9)*.8;this.root.position.set(d,f,p),this.yaw=e0(this.yaw,l?Math.PI/2-.62:Math.PI/2,4,i);let m=this.roar>0?Math.sin(a*60)*.03:0;if(this.root.rotation.set(0,this.yaw+m+Math.sin(a*.8)*.1,Math.sin(a*1.1)*.06+m,`YXZ`),this.light.position.set(d+c*.9,f,p+2),this.light.intensity=46+Math.sin(a*7)*14+this.roar*60,this.mouth.set(d+c*.55,f-c*.35,p),this.st.fps){if(this.acc+=i,this.acc<1/this.st.fps)return;this.acc%=1/this.st.fps}let h=this.rig.bones,g=S1(.18+this.lunge*.35+(this.roar>0?.45:0)+Math.max(0,Math.sin(a*2.1))*.22,0,.85);if(this.jaw=T1(this.jaw,g,9,1/30),this.id===`moon`)h.jaw.rotation.x=this.jaw*.75,this.rig.root.rotation.z=Math.sin(a*.6)*.16,this.rig.root.rotation.x=-.08+Math.sin(a*1.3)*.06;else if(this.id===`storm`){h.jaw.rotation.x=this.jaw*.7,h.headL.rotation.set(Math.sin(a*1.7)*.2,Math.sin(a*1.1)*.3,0),h.headR.rotation.set(Math.sin(a*1.5+2)*.2,Math.sin(a*1.3+1)*.3,0);for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=h[`t${e}_${t}`];n&&n.rotation.set(Math.sin(a*2+e*1.3-t*.7)*.3-.12*this.lunge,0,Math.cos(a*1.6+e*2.1-t*.6)*.28)}}else if(this.id===`drill`)h.jaw.rotation.z=a*9,this.rig.root.rotation.x=Math.cos(a*2.2)*.22;else if(this.id===`scrib`){h.jaw.rotation.x=this.jaw*.6,this.rig.root.rotation.z=Math.sin(a*3)*.08;for(let[e,t]of[[`armL`,1],[`armR`,-1]])h[e].rotation.set(Math.sin(a*3+t)*.45-.3,0,Math.sin(a*2.3+t)*.35*t),h[e+`2`].rotation.set(Math.sin(a*3.4+t)*.5-.4,0,0)}else h.jaw.rotation.x=this.jaw*.7,h.ring1.rotation.z=a*.9,h.ring2.rotation.z=-a*.5,h.ring1.rotation.x=Math.sin(a*.7)*.25,h.ring2.rotation.y=Math.cos(a*.6)*.25;this.segs.length&&(this.hist.unshift(this.root.position.clone()),this.hist.length>90&&this.hist.pop(),this.segs.forEach((e,t)=>{let n=(t+1)*c*.92;e.position.set(d-n,this.y+s.y+Math.sin(a*2.2-(t+1)*.55)*1.8,p-(l?(t+1)*.9:Math.sin(a+t*.6)*1.2)),e.rotation.set(0,this.yaw,0),e.rotation.z=0,e.rotateX(Math.cos(a*2.2-(t+1)*.55)*.3)}))}},e3=320,t3=new ir,n3=new ln,r3=new B,i3=new B,a3=new mr,o3=class{mesh;d=Array.from({length:e3},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:1,l:0,s:0,g:0,r:0,to:null,sx:0,sy:0,sz:0}));i=0;c=new H;box=new yl(1,1,1);ball=new eu(.62,1);constructor(){this.mesh=new hc(this.box,new uu({uniforms:{uSunDir:_1.uSunDir},toneMapped:!1,vertexShader:`varying vec3 vC; varying vec3 vN; void main(){ vC = instanceColor; vN = normalize(mat3(instanceMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vC; varying vec3 vN; uniform vec3 uSunDir; void main(){ gl_FragColor = vec4(vC*(0.72+0.38*max(dot(normalize(vN),normalize(uSunDir)),0.0)),1.0); }`}),e3),this.mesh.instanceColor=new sc(new Float32Array(e3*3).fill(1),3),this.mesh.frustumCulled=!1,t3.makeScale(0,0,0);for(let e=0;e<e3;e++)this.mesh.setMatrixAt(e,t3)}shape(e){this.mesh.geometry=e?this.box:this.ball}add(e,t,n,r,i,a,o,s,c,l=1,u=18,d=null){let f=this.d[this.i];f.x=f.sx=e,f.y=f.sy=t,f.z=f.sz=n,f.vx=r,f.vy=i,f.vz=a,f.s=o,f.l=s,f.t=0,f.g=u,f.r=Math.random()*6,f.to=d;let p=o0(G(c));this.c.setRGB(p[0]*l,p[1]*l,p[2]*l,ht),this.mesh.setColorAt(this.i,this.c),this.mesh.instanceColor.needsUpdate=!0,this.i=(this.i+1)%e3}burst(e,t,n,r,i,a={}){for(let o=0;o<r;o++){let r=Math.random()*6.283,s=a.flat?.1:Math.random()*2-.6,c=(a.v??5)*(.4+Math.random()*.8);this.add(e,t,n,Math.cos(r)*c,s*c*.7+(a.up??2),Math.sin(r)*c*.7,(a.s??.16)*(.6+Math.random()*.8),(a.l??.6)*(.7+Math.random()*.6),Array.isArray(i)?i[o%i.length]:i,a.b??1,a.g??16)}}update(e){for(let t=0;t<e3;t++){let n=this.d[t];if(n.t>=1||!n.l){n.l&&=(t3.makeScale(0,0,0),this.mesh.setMatrixAt(t,t3),0);continue}if(n.t=Math.min(1,n.t+e/n.l),n.to){let e=n.t*n.t,t=Math.sin(n.t*3.14)*1.6;r3.set(n.sx+(n.to.x-n.sx)*e,n.sy+(n.to.y-n.sy)*e+t+n.t*1.2,n.sz+(n.to.z-n.sz)*e+Math.sin(n.t*6+n.r)*(1-n.t))}else n.vy-=n.g*e,n.vx*=1-e*1.5,n.vz*=1-e*1.5,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,r3.set(n.x,n.y,n.z);let r=n.s*(n.to?1-n.t*.6:1-n.t*n.t);a3.set(n.r+n.t*5,n.r*2+n.t*4,n.t*3),n3.setFromEuler(a3),i3.set(r,r,r),t3.compose(r3,n3,i3),this.mesh.setMatrixAt(t,t3)}this.mesh.instanceMatrix.needsUpdate=!0}},s3=new B,c3=new B,l3={alaz:[0xffb81f,2086596,0xffffff],lumi:[0xff8ad8,9071615,8255231],granit:[0x9aa4b8,7327818,0xffc85a],volt:[0xffd21f,3535103,0xffffff],nyx:[6966783,0xffe14d,0xff4fa3],pofu:[0xffffff,0xa8dcff,0xffd0e8]},u3=class{E;C;lv=null;w;sim;view;p;hero;t=0;run=!1;paused=!1;fx=new o3;boss=null;ch=null;chi=-1;remotes=new Map;hooks;net=null;acc=0;prev={x:0,y:0,z:0};seg=-1;camYaw=0;camDrag=0;camP=0;ty=0;tx=0;tz=0;time0=0;clock=0;deaths=0;dying=0;hintId=-1;debT=0;dust=0;finT=0;styleIx=0;nightV=0;hunt=null;easy=1;shakeOn=!0;heroId=`alaz`;frame=0;dgr=0;ghostRun=!1;startT=0;constructor(e,t){this.E=e,this.C=t,this.hero=new h4(`alaz`,g0.premium),e.scene.add(this.fx.mesh,this.hero.root),this.hero.root.visible=!1}setHero(e){this.heroId=e,this.hero.setHero(e),this.p&&(this.p.hero=e)}async load(e,t){this.stop(),this.ready=!1;let n=++this.tok;this.lv=e,this.w=new _v(e),this.sim=new xv(this.w),this.view=new c4(this.E,this.w);let r=e.segs[0];this.view.extra=e=>{let t=g0[e],n=[{def:m4(this.heroId),mode:t.mode,cell:t.cell,skin:!0}];return this.remotes.forEach(e=>n.push({def:m4(e.hero),mode:t.mode,cell:t.cell,skin:!0})),n},await this.view.load(0,t,this.view.extra(r.style)),n===this.tok&&(this.p=vv(this.heroId,e.spawn),this.seg=-1,this.t=0,this.clock=0,this.deaths=0,this.dying=0,this.ch=null,this.chi=-1,this.finT=0,this.hero.root.visible=!0,this.C.clear(),this.enterSeg(0,!0),this.styleIx=_0.indexOf(r.style),this.snapCam(),this.nightV=0,this.ready=!0)}ready=!1;tok=0;start(){if(!this.ready)return;this.run=!0,this.paused=!1,this.acc=0,this.C.enabled=!0;let e=this.net?.time();this.startT=e??0,this.t=e??0,this.E.iris(1)}stop(){this.run=!1,this.C.enabled=!1,this.dropBoss(),this.endHunt(),this.view?.dispose(),this.hero.root.visible=!1,this.lv=null,_1.uEat.value.w=0,this.E.danger=0}dropBoss(){this.boss?.remove(),this.boss=null,_1.uEat.value.w=0}enterSeg(e,t){let n=this.w.segs[e];if(this.seg=e,this.lv.open&&!t)return;let r=this.view.style;this.view.enter(e,!t);let i=g0[n.style];if(this.hero.style(i),this.remotes.forEach(e=>e.view.style(i)),this.boss?.style(i),this.fx.shape(i.motes===`square`),this.dim(n),!t&&r!==n.style){this.E.flash=.25;let e=y0[n.biome];this.at(this.p.x,this.p.y+1,this.p.z),this.fx.burst(s3.x,s3.y,s3.z,34,[e.glow,e.accent,e.top2,0xffffff],{v:9,up:4,b:1.6,s:.2})}this.hooks.seg(n,t);let a=this.lv.chases.find(e=>e.x0>=n.x0-1&&e.x0<=n.x1+1);if(a){for(let e of[this.w.segAt(a.x0+1),this.w.segs[this.w.segAt(a.x0+1).i+1]])if(e){let t=g0[e.style],n=w4[a.boss].r,r=t.mode===`smooth`||t.mode===`clay`?.055:Math.max(.05,t.cell*1.25/Math.sqrt(n)*1.25);r2({def:C4[a.boss],mode:t.mode,cell:r,skin:!0})}}}dim(e){let t=!e.shift||this.p.flat,n=e.shift&&!t?`orbit`:e.dim;this.E.setDim(n,e.shift&&!t?{yaw:-.85,pitch:.42,frame:14}:{yaw:e.yaw,pitch:e.pitch,fov:e.fov,frame:e.frame,ox:e.ox,oy:e.oy},this.seg<=0&&this.t<.1),n===`orbit`?this.lv.open&&(this.camDrag=this.camYaw=0):this.camDrag=0}warp(e,t,n){let r=this.p;r.x=e,r.y=t,r.z=n,r.vx=r.vy=r.vz=0,this.prev={x:e,y:t,z:n},this.tx=e,this.ty=t,this.tz=n}joinNear(){if(this.lv?.open)return;let e=null;for(let t of this.remotes.values())t.on&&!t.dead&&t.x>this.p.x+8&&(!e||t.x<e.x)&&(e=t);if(!e)return;this.sim.respawn(this.p,[e.x,e.y+2.2,e.z]),this.p.bubble=3.2,this.warp(this.p.x,this.p.y,this.p.z);let t=this.w.segAt(this.p.x);this.p.flat=t.flat,t.i!==this.seg&&this.enterSeg(t.i,!1)}at(e,t,n,r=s3){return o4(this.w.segAt(e),e,t,n,r)}snapCam(){this.tx=this.p.x,this.ty=this.p.y,this.tz=this.p.z;let e=this.w.segs[0],t=b0[e.dim];this.E.view={...t,...Object.fromEntries(Object.entries({yaw:e.yaw,pitch:e.pitch,fov:e.fov,frame:e.frame}).filter(e=>e[1]!==void 0))},this.prev={x:this.p.x,y:this.p.y,z:this.p.z}}update(e){if(!this.lv||!this.ready)return;this.frame++;let t=this.p;if(this.run&&!this.paused){this.C.poll(),this.acc+=Math.min(e,.1);let n=this.net?.time();if(n!=null){let e=n-this.t-this.acc;Math.abs(e)>.6?this.t=n:this.acc+=S1(e,-.002,.002)}let r=1/60,i=0;for(;this.acc>=r&&i++<7;)this.acc-=r,this.prev.x=t.x,this.prev.y=t.y,this.prev.z=t.z,this.fixed(r);i>=7&&(this.acc=0)}this.visual(e),this.hooks.tick(e),this.frame%2==0&&this.view.idle(this.run?3:10)}fixed(e){let t=this.p,n=this.w.segAt(t.x).tower?0:this.E.goal.yaw+this.camDrag,r=this.C.read(n);this.lv.open&&r.shiftP&&(this.cycleStyle(),r.shiftP=!1),t.done&&(r=lv),this.t+=e,!t.done&&!t.dead&&(this.clock+=e);let i=t.flat;this.sim.ev.length=0,this.sim.step(t,r,this.t,e);for(let e of this.sim.ev)this.onEv(e,r);if(!this.lv)return;t.flat!==i&&this.dim(this.w.segAt(t.x));let a=this.w.segAt(t.x);if(a.i!==this.seg&&!t.dead&&this.enterSeg(a.i,!1),this.chase(e),this.lv.open&&this.island(e),t.dead&&this.dying===0&&(this.dying=.001),this.dying>0){let t=this.dying;this.dying+=e,t<.62&&this.dying>=.62&&this.E.iris(-1),this.dying>1.12&&(this.respawn(),this.dying=0)}t.done&&this.finT>=0&&(this.finT+=e,this.finT>1.7&&(this.finT=-1,this.finish()))}respawn(){let e;this.lv.open&&(e=[...this.lv.spawn]);let t=this.w.byId.get(this.p.cp),n=t?t.x:this.lv.spawn[0],r=!1;if(!this.lv.open){for(let t of this.remotes.values())if(t.on&&!t.dead&&t.x>n+6&&Math.abs(t.x-this.p.x)<90){e=[t.x,t.y+2.2,t.z],r=!0;break}}this.sim.respawn(this.p,e),r&&(this.p.bubble=3.2),this.hero.root.visible=!0,this.prev={x:this.p.x,y:this.p.y,z:this.p.z},this.tx=this.p.x,this.ty=this.p.y,this.tz=this.p.z;let i=this.w.segAt(this.p.x);this.p.flat=i.flat,i.i!==this.seg&&this.enterSeg(i.i,!1);let a=this.w.chaseAt(this.p.x);this.ch&&(a?this.net&&!this.net.host()&&this.remotes.size||(this.ch.x=Math.min(this.ch.x,this.p.x-15),this.ch.v=0):(this.ch=null,this.dropBoss(),this.hooks.danger(0),this.hooks.boss(`end`,``),this.chi=-1)),this.endHunt(),this.E.iris(1),this.C.clear()}finish(){let e=this.lv,t=this.sim.got,n=0,r=0;for(let e of t)this.w.byId.get(e).k===`gem`?n++:r++;let i=1+ +(r>=e.prisms)+ +(this.clock<=e.par);this.hooks.finish({id:e.id,time:this.clock,gems:n,gemsAll:e.gems,prisms:r,prismsAll:e.prisms,deaths:this.deaths,stars:i,par:e.par,got:[...t].filter(e=>this.w.byId.get(e).k===`prism`)})}cycleStyle(e=1){let t=_0.filter(e=>e!==`ink`);this.styleIx=(this.styleIx+e+t.length)%t.length,this.setIslandStyle(t[this.styleIx]),this.hooks.ev({k:`shift`,x:this.p.x,y:this.p.y,z:this.p.z},!0)}islandBiome=`island`;setIslandStyle(e){this.styleIx=_0.indexOf(e),this.view.enter(0,!0,{style:e,biome:this.islandBiome});let t=g0[e];this.hero.style(t),this.remotes.forEach(e=>e.view.style(t)),this.hunt?.b.style(t),this.fx.shape(t.motes===`square`),this.hooks.seg({...this.w.segs[0],style:e},!1)}chase(e){let t=this.lv,n=this.p,r=this.w.chaseAt(n.x),i=r?t.chases.indexOf(r):-1;if(r&&!this.ch&&n.x>r.x0+5&&!n.dead){this.ch={on:!0,x:r.x0-14,v:0,c:i,roar:1.4,done:!1},this.chi=i,this.boss=new E4(r.boss,g0[this.view.style]),this.boss.addTo(this.E.scene),this.boss.roar=1.6,this.E.shake=1.2;let e=o0(G(w4[r.boss].col));_1.uEatCol.value.setRGB(e[0],e[1],e[2],ht),this.hooks.boss(`start`,r.boss)}let a=this.ch;if(!a||!this.boss)return;let o=t.chases[this.chi];if(a.done)a.roar-=e,a.x-=e*6,a.roar<1.6&&Math.random()<.5&&this.fx.burst(this.boss.root.position.x+(Math.random()-.5)*8,this.boss.root.position.y+(Math.random()-.5)*8,this.boss.root.position.z,8,[w4[o.boss].col,0xffffff,0xffe14d],{v:10,b:2,s:.35}),a.roar<=0&&(this.ch=null,this.chi=-1,this.dropBoss());else{let t=n.dead?1/0:n.x;for(let e of this.remotes.values())e.on&&!e.dead&&e.x>o.x0&&e.x<o.x1+4&&(t=Math.min(t,e.x));t===1/0&&(t=a.x+9);let i=this.net&&!this.net.host()?this.net.boss():null;i&&i.on&&i.c===this.chi?a.x+=(i.x-a.x)*Math.min(1,e*5)+a.v*e*0:Cv(a,o,t,e,this.easy),this.net?.host()&&this.frame%6==0&&this.net.sendBoss(a.x,!0,this.chi);let s=n.x-a.x;if(!n.dead&&n.bubble<=0&&s<.9){this.boss.roar=1,this.E.shake=1.4,this.E.flash=.5,this.sim.ev.length=0,this.sim.hurt(n,this.t,0,0,!0);for(let e of this.sim.ev)this.onEv(e,lv);this.hooks.boss(`catch`,o.boss)}this.dgr=T1(this.dgr,S1(1-(s-2)/9,0,1),4,e),this.E.danger=this.dgr*.85,this.hooks.danger(this.dgr),Math.random()<e*(.16+this.dgr*.3)&&(this.boss.roar=.9,this.E.shake=Math.max(this.E.shake,.5+this.dgr*.4),this.hooks.boss(`warn`,o.boss)),this.E.shake=Math.max(this.E.shake,.14+this.dgr*.22),n.x>=o.x1-.5||n.done&&n.x>a.x?(a.done=!0,a.roar=2.6,this.boss.roar=2.6,this.E.shake=1.5,this.E.flash=.7,this.dgr=0,this.E.danger=0,this.hooks.danger(0),this.hooks.boss(`end`,o.boss),this.net?.host()&&this.net.sendBoss(a.x,!1,this.chi)):!r&&!n.dead&&n.x<o.x0&&(this.ch=null,this.dropBoss(),this.hooks.danger(0),this.hooks.boss(`end`,``))}}island(e){let t=(this.t+60)%300,n=+(t>200&&t<285),r=n?`bloodmoon`:t>180&&t<=200?`dusk`:`island`;r!==this.islandBiome&&(this.islandBiome=r,this.view.enter(0,!0,{style:this.view.style,biome:r}),this.hooks.night(n,!1));let i=this.p;if(n&&!this.hunt&&!i.dead&&t>206){let e=new E4(`moon`,g0[this.view.style]);e.addTo(this.E.scene),this.hunt={b:e,x:i.x-40,y:34,z:i.z-50,t:0,cd:0},e.roar=2,this.E.shake=1,this.hooks.night(1,!0)}!n&&this.hunt&&(this.endHunt(),this.hooks.night(0,!1),this.fx.burst(i.x,i.y+3,i.z,40,[0xffe14d,0xffffff],{v:8,b:2}));let a=this.hunt;if(a){a.t+=e;let t=i.x-a.x,n=i.z-a.z,r=Math.hypot(t,n),o=a.t<3?14:r>26?10:5.6+Math.max(0,Math.sin(a.t*.7))*2.6;r>.1&&(a.x+=t/r*o*e,a.z+=n/r*o*e);let s=i.y+(r<9?3.4:6.5)+Math.sin(a.t*1.4)*.8;if(a.y+=(s-a.y)*e*(a.t<3?1.1:1.6),this.dgr=T1(this.dgr,S1(1-(r-5)/14,0,1),3,e),this.E.danger=this.dgr*.7,this.hooks.danger(this.dgr),r<3.1&&!i.dead&&Math.abs(a.y-i.y)<7){this.sim.ev.length=0,this.sim.hurt(i,this.t,0,0,!0);for(let e of this.sim.ev)this.onEv(e,lv);this.hooks.boss(`catch`,`moon`),a.b.roar=1}Math.random()<e*.25&&(a.b.roar=.9,this.hooks.boss(`warn`,`moon`))}}endHunt(){this.hunt&&(this.hunt.b.remove(),this.hunt=null,this.dgr=0,this.E.danger=0,this.hooks?.danger(0))}onEv(e,t){let n=this.p;this.at(e.x,e.y,e.z);let r=s3.x,i=s3.y,a=s3.z,o=y0[this.view.biome],s=this.fx,c=l3[n.hero];switch(e.k){case`jump`:s.burst(r,i+.1,a,6,[o.top2,0xffffff],{v:3,up:.6,s:.12,l:.35,flat:!0});break;case`djump`:s.burst(r,i+.3,a,16,c,{v:6,up:0,b:1.8,l:.45,flat:!0});break;case`land`:(e.v??0)>9&&(s.burst(r,i+.1,a,9,[o.top,o.top2,o.side],{v:4,up:1,s:.13,l:.4,flat:!0}),(e.v??0)>20&&(this.E.shake=Math.max(this.E.shake,.3)));break;case`gem`:{let t=this.w.byId.get(e.id);this.at(t.x,t.y,t.z),s.burst(s3.x,s3.y,s3.z,7,[5109247,0xffffff],{v:4,up:2,b:2.2,s:.12,l:.4});break}case`prism`:s.burst(r,i+1,a,46,[0xff3d5a,0xff9a2e,0xffe14d,5111674,3535103,9067519],{v:9,up:5,b:2.2,s:.22,l:.9}),this.E.flash=.22,this.E.kick=.7;break;case`spring`:this.hero.kick(9),s.burst(r,i,a,12,[0xff3d77,0xffffff],{v:5,up:4,b:1.4}),this.E.kick=.5;break;case`stomp`:s.burst(r,i,a,18,[6110136,0xff4f8b,0xffffff],{v:7,up:3}),this.E.shake=Math.max(this.E.shake,.35);break;case`hurt`:this.E.hurt=1,this.E.shake=.7,s.burst(r,i+.8,a,14,[0xff3d4a,0xffffff],{v:7});break;case`block`:s.burst(r,i+.8,a,20,[0x9aa4b8,0xffc85a],{v:8}),this.E.shake=.4;break;case`die`:this.deaths++,this.E.shake=.8,this.E.hurt=1,e.v||s.burst(r,i+.8,a,60,[...c,o.glow],{v:9,up:5,s:.24,l:1,b:1.4}),this.hero.root.visible=!1;break;case`check`:s.burst(r,i+1.5,a,24,[o.glow,0xffffff,5111706],{v:6,up:5,b:1.8});break;case`dash`:this.E.kick=.8,s.burst(r,i+.7,a,18,c,{v:3,up:0,b:2,l:.35});break;case`blink`:s.burst(r,i+.8,a,24,c,{v:5,b:2,l:.4,g:2});break;case`quake`:this.E.shake=.8,s.burst(r,i+.1,a,34,[o.top,o.side,0xffc85a],{v:11,up:2,flat:!0,s:.2});break;case`shield`:s.burst(r,i+.8,a,20,c,{v:4,b:1.5,g:0});break;case`cloud`:s.burst(r,i,a,14,[0xffffff,0xdff0ff],{v:4,g:3,s:.25});break;case`boost`:this.E.kick=1,s.burst(r,i+.3,a,16,[o.glow,0xffffff],{v:6,b:2,l:.4});break;case`rail`:this.E.kick=.6;break;case`goal`:this.E.flash=.5,s.burst(r,i+2,a,90,[0xff3d5a,0xff9a2e,0xffe14d,5111674,3535103,9067519],{v:13,up:8,b:1.8,s:.26,l:1.6});break;case`portal`:{let t=this.w.byId.get(e.id);this.hooks.portal(t.txt);return}}this.hooks.ev(e,!0)}visual(e){let t=this.p,n=this.E,r=this.w.segAt(t.x),i=this.run&&!this.paused?S1(this.acc*60,0,1):1,a=C1(this.prev.x,t.x,i),o=C1(this.prev.y,t.y,i),s=C1(this.prev.z,t.z,i),c=this.at(a,o,s,c3);this.hero.root.position.copy(c3);let l={vx:t.vx,vy:t.vy,vz:t.vz,yaw:t.yaw+c,ground:t.ground,rail:t.rail>=0,dash:t.dash>0,glide:t.glideOn,pound:t.pound,dead:!!t.dead,done:t.done,bubble:t.bubble>0,wall:t.wallT>0&&!t.ground&&t.hero===`nyx`},u=this.paused?0:e;this.hero.update(l,u,n.time),t.dead||(this.hero.root.visible=!(t.inv>0&&t.hp<3&&Math.sin(n.time*36)>.35&&!t.bubble));let d=[];for(let e of this.remotes.values()){if(!e.on){e.view.root.visible=!1;continue}let r=this.at(e.x,e.y,e.z,s3);e.view.root.visible=!e.dead&&Math.abs(e.x-t.x)<80,e.view.root.position.copy(s3),e.view.root.visible&&(e.view.update({vx:e.vx,vy:e.vy,vz:e.vz,yaw:e.yaw+r,ground:!!(e.fl&1),rail:!!(e.fl&2),dash:!!(e.fl&4),glide:!!(e.fl&8),pound:!!(e.fl&16),dead:!!(e.fl&32),done:!!(e.fl&64),bubble:!!(e.fl&128),wall:!!(e.fl&256)},u,n.time),d.push(e)),s3.y+=2.25,s3.project(n.cam),e.sx=s3.x,e.sy=s3.z<1?s3.y:9}if(t.ground&&!this.paused&&Math.hypot(t.vx,t.vz)>6&&(this.dust-=e)<0){this.dust=.11;let e=y0[this.view.biome];this.fx.add(c3.x,c3.y+.08,c3.z,-t.vx*.12+(Math.random()-.5),1.2+Math.random(),(Math.random()-.5)*1.5,.13,.4,Math.random()<.5?e.top2:e.side,1,5)}if(t.rail>=0&&Math.random()<.7){let e=y0[this.view.biome];this.fx.add(c3.x,c3.y,c3.z,-t.vx*.3,2+Math.random()*2,(Math.random()-.5)*3,.1,.35,e.glow,2.4,14)}(t.dash>0||t.boost>.2)&&this.fx.add(c3.x-t.vx*.03,c3.y+.4+Math.random()*.8,c3.z,0,0,0,.2,.3,l3[t.hero][Math.random()*3|0],1.6,0),this.view.occlude(n.cam.position,this.hero.root.position,!!this.lv.open||this.lv.id===`sahne`),this.view.update(this.t+(this.run&&!this.paused?this.acc:0),t,this.sim.got,d),this.fx.update(u);let f=!!this.lv.open;this.tx=T1(this.tx,a,14,e),this.tz=T1(this.tz,r.dim===`back`||r.dim===`front`?s*.75:s,r.lock?5:9,e);let p=o-this.ty,m=!t.ground&&t.rail<0?p>3.2?5:p<-1.5?9:.9:5.5;this.ty=T1(this.ty,o,m,e);let h=this.at(this.tx,this.ty,this.tz,c3);this.camDrag+=this.C.drag*(f?-1:-.6),this.camP=S1(this.camP+this.C.dragY*(f?1:.5),-.28,.75),this.C.drag=this.C.dragY=0,f?Math.abs(this.C.sx)>.3&&this.C.touch&&(this.camDrag-=this.C.sx*e*.75):(this.camDrag=S1(this.camDrag,-.55,.55),Math.hypot(t.vx,t.vz)>1&&(this.camDrag=T1(this.camDrag,0,1.6,e),this.camP=T1(this.camP,0,1.6,e))),n.yawAdd=(r.tower?h:0)+this.camDrag,n.pitchAdd=r.lock?0:this.camP,n.target.copy(c3),n.focus.set(this.hero.root.position.x,this.hero.root.position.y+.9,this.hero.root.position.z),n.glow.position.set(n.focus.x,n.focus.y+1.6,n.focus.z+1.2);let g=this.w.segs[Math.min(this.w.segs.length-1,r.i)];if(n.floorY=T1(n.floorY,(f?0:Math.min(g.yMin,this.ty+4))-(f?7:13),1.4,e),n.abyssH=f?4:9,_1.uPulse.value=(1-this.t*2%1)**2.5,_1.uHero.value.copy(n.focus),this.boss&&this.ch){let e=this.ch;this.at(e.x,0,0,s3);let r=this.w.segAt(e.x+4);if(this.boss.update(s3.x,this.ty,t.x-e.x,n.dim,u,n.time,s),_1.uEat.value.set(s3.x+.6,this.boss.mouth.y,this.boss.mouth.z,+!e.done),this.debT-=u,this.debT<0&&!e.done){this.debT=.028;let e=y0[this.view.biome],t=[e.top,e.side,e.body,e.alt2];this.fx.add(s3.x+.5+Math.random()*6,this.ty-2.5+Math.random()*2.6,(Math.random()-.5)*(r.lock?4:8),0,0,0,.3+Math.random()*.5,.75+Math.random()*.4,t[Math.random()*4|0],1,0,this.boss.mouth)}}if(this.hunt){let e=this.hunt;e.b.update(e.x,e.y,6,`back`,u,n.time),e.b.root.position.set(e.x,e.y,e.z),e.b.root.rotation.set(0,Math.atan2(t.x-e.x,t.z-e.z),Math.sin(n.time)*.06,`YXZ`),e.b.light.position.set(e.x,e.y-3,e.z)}let _=-1;for(let e of this.w.near(t.x))e.k===`sign`&&Math.abs(e.x-t.x)<4.2&&Math.abs(e.y-t.y)<4&&(_=e.id);_!==this.hintId&&(this.hintId=_,this.hooks.hint(_<0?null:this.w.byId.get(_).txt))}flags(){let e=this.p;return+!!e.ground|(e.rail>=0?2:0)|(e.dash>0?4:0)|(e.glideOn?8:0)|(e.pound?16:0)|(e.dead?32:0)|(e.done?64:0)|(e.bubble>0?128:0)|(e.wallT>0&&!e.ground&&e.hero===`nyx`?256:0)}addRemote(e,t,n){this.dropRemote(e);let r=new h4(n,g0[this.lv?this.view.style:`premium`]);this.E.scene.add(r.root),r.root.visible=!1;let i={id:e,name:t,hero:n,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,fl:1,view:r,buf:[],seen:0,dead:!1,sx:0,sy:9,on:!1,emote:0};return this.remotes.set(e,i),i}dropRemote(e){let t=this.remotes.get(e);t&&(t.view.root.removeFromParent(),t.view.rig.dispose(),this.remotes.delete(e))}lerpRemotes(e){for(let t of this.remotes.values()){let n=t.buf;if(!n.length){t.on=!1;continue}let r=e-.12;for(;n.length>2&&n[1].t<=r;)n.shift();let i=n[0],a=n[1];if(t.on=e-n[n.length-1].t<4,a&&r>=i.t){let e=S1((r-i.t)/Math.max(.001,a.t-i.t),0,1.6),n=Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z)>7;for(let r of[`x`,`y`,`z`,`vx`,`vy`,`vz`])t[r]=n?a[r]:i[r]+(a[r]-i[r])*e;t.yaw=i.yaw+E1(a.yaw-i.yaw)*Math.min(1,e),t.fl=(e>.5?a:i).fl}else for(let e of[`x`,`y`,`z`,`vx`,`vy`,`vz`,`yaw`,`fl`])t[e]=i[e];t.dead=!!(t.fl&32)}}},d3=new Set([`side`,`cine`,`tower`]),f3=class{x=0;y=0;z=0;segs=[];chases=[];nid=1;s;b;laps=0;gems=0;prisms=0;path=[];openChase=null;seg(e,t,n,r,i={}){this.close(),this.laps=i.laps??0;let{laps:a,...o}=i;return this.s={i:this.segs.length,x0:this.x,x1:this.x,style:t,biome:n,dim:r,name:e,lock:d3.has(r),flat:!1,shift:!1,auto:!1,off:0,blocks:[],ents:[],yMin:this.y,yMax:this.y,...o},r===`tower`&&(this.s.tower={R:1}),this.segs.push(this.s),this.s.lock&&(this.z=0),this}close(){let e=this.s;e&&(e.x1=this.x,e.tower&&(e.tower.R=(e.x1-e.x0)/(Math.PI*2*(this.laps||1))))}g(e,t={}){let n=this.s,r=this.x+(t.gap??0)+e/2;this.y+=t.dy??0,this.z=t.z??this.z+(t.dz??0);let i=t.k??`ground`,a=t.h??(i===`ground`?2:.7);return this.b={x:r,y:this.y,z:this.z,w:e,h:a,d:t.d??(n.lock?i===`ground`?6:3:5),k:i,isle:t.isle??(i===`ground`&&e>=3),ow:t.ow,bare:t.bare},n.blocks.push(this.b),this.way(),t.keep||(this.x=r+e/2),this}way(){let e=this.b;this.path.push({x:e.x,y:e.y,z:e.z,w:e.w,d:e.d})}add(e,t,n,r={}){let i=this.b,a=r.k??`stone`;return this.s.blocks.push({x:i.x-i.w/2+e+n/2,y:i.y+t,z:(r.z??i.z)+(r.dz??0),w:n,h:r.h??.8,d:r.d??(this.s.lock?2.4:2),k:a,ow:r.ow,isle:r.isle,bare:!0}),this}ent(e,t,n,r,i={}){let a={id:this.nid++,seg:this.s.i,k:e,x:t,y:n,z:r,w:1,h:1,d:1,T:3,p:0,n:0,...i};return this.s.ents.push(a),e===`gem`&&this.gems++,e===`prism`&&this.prisms++,a}L(e){return this.b.x-this.b.w/2+e}mv(e,t,n,r={}){let i=this.x+(r.gap??2.5)+e/2;this.y+=r.dy??0,this.z+=r.dz??0;let a=r.d??3;return this.ent(`move`,i,this.y,this.z,{w:e,h:.6,d:a,a:t,T:n,p:r.p??0,m:r.k??`metal`,ow:r.ow??this.s.lock}),this.b={x:i,y:this.y,z:this.z,w:e,h:.6,d:a,k:`metal`},this.way(),t[2]&&this.path.push({x:i,y:this.y,z:this.z+t[2],w:e,d:a}),this.x=i+e/2+Math.max(0,t[0]),this.y+=Math.max(0,t[1])*+!r.keep,this.s.lock||(this.z+=t[2]),this}pl(e,t,n,r){let i=this.x+(n.gap??2.4)+t/2;this.y+=n.dy??0,this.z=n.z??this.z+(n.dz??0);let a=n.d??3,o=n.h??.6;return this.ent(e,i,this.y,this.z,{w:t,h:o,d:a,...r}),this.b={x:i,y:this.y,z:this.z,w:t,h:o,d:a,k:r.m??`wood`},this.way(),n.keep||(this.x=i+t/2),this}fall(e,t={}){return this.pl(`fall`,e,t,{m:t.k??`wood`,ow:this.s.lock})}phase(e,t,n,r={}){return this.pl(`phase`,e,r,{m:`glow`,n:t,T:n})}belt(e,t,n={}){return this.pl(`belt`,e,{gap:0,...n},{m:`metal`,a:[t,0,0],h:n.h??1})}gem(e,t,n=1.1,r=1.1,i=0){for(let a=0;a<e;a++)this.ent(`gem`,this.L(t+a*n),this.b.y+r,this.b.z+i);return this}arc(e,t,n=2.6){let r=this.b.x-this.b.w/2+.4,i=r-t-.8;for(let t=0;t<e;t++){let a=(t+.5)/e;this.ent(`gem`,i+(r-i)*a,this.b.y+.9+Math.sin(a*Math.PI)*n,this.b.z)}return this}prism(e,t=1.3,n=0){return this.ent(`prism`,this.L(e),this.b.y+t,this.b.z+n),this}check(e=1.6){return this.ent(`check`,this.L(e),this.b.y,this.b.z),this}sign(e,t,n=-1.5){return this.ent(`sign`,this.L(e),this.b.y,this.b.z+n,{txt:t}),this}skip(){return this.nid++,this}spring(e,t=21,n,r=0){return this.ent(`spring`,this.L(e),this.b.y,this.b.z+r,{n:t,a:n}),this}mob(e,t=3,n=3,r=0,i=0){return this.ent(`mob`,this.L(e),this.b.y,this.b.z+i,{a:[t,0,0],T:n,p:r}),this}mobz(e,t=3,n=3,r=0){return this.ent(`mob`,this.L(e),this.b.y,this.b.z-t/2,{a:[0,0,t],T:n,p:r}),this}bat(e,t=1.4,n=1.2,r=3,i=0,a=0){return this.ent(`bat`,this.L(e),this.b.y+t,this.b.z+a,{a:[n,.5,0],T:r,p:i}),this}saw(e,t,n,r=0,i=.25,a=1.7,o=0){return this.ent(`saw`,this.L(e),this.b.y+i,this.b.z+o,{a:t,T:n,p:r,w:a}),this}pend(e,t=5,n=2.6,r=0,i=!1,a=1,o=0){return this.ent(`pend`,this.L(e),this.b.y+t+.55,this.b.z+o,{h:t,T:n,p:r,w:1.7,ax:i?`zy`:`xy`,a:[a,0,0]}),this}rotor(e,t=2.6,n=2,r=3.2,i=2.2,a=!1,o=0,s=0){return this.ent(`rotor`,this.L(e),this.b.y+i,this.b.z+s,{w:t,n,T:r,p:o,ax:a?`xz`:`xy`}),this}laser(e,t=3.2,n=2.4,r=0){return this.ent(`laser`,this.L(e),this.b.y+t/2,this.b.z,{w:.3,h:t,d:this.s.lock?2.4:this.b.d,T:n,p:r,ax:`xy`}),this}beam(e,t=.6,n=2.4,r=0,i=0,a=0){return this.ent(`laser`,this.L(e),this.b.y+t+.12,this.b.z+i,{w:.3,h:.24,d:a||this.b.d,T:n,p:r,ax:`xz`}),this}fire(e,t=3,n=2.4,r=0,i=0){return this.ent(`fire`,this.L(e),this.b.y,this.b.z+i,{h:t,T:n,p:r}),this}crush(e,t=2.2,n=2.6,r=0,i=4.2,a=0,o=0){return this.ent(`crush`,this.L(e)+t/2,this.b.y+i+2,this.b.z+o,{w:t,h:2,d:a||Math.min(this.b.d,3),a:[0,-i,0],T:n,p:r,m:`metal`}),this}boost(e,t=3){return this.ent(`boost`,this.L(e)+t/2,this.b.y,this.b.z,{w:t,d:Math.min(this.b.d,2.4)}),this}wind(e,t,n,r,i=0){return this.ent(`wind`,this.L(e)+t/2,this.b.y,this.b.z,{w:t,h:n,d:i||(this.s.lock?3:this.b.d),a:r}),this}cannon(e,t,n,r,i=0,a=0){return this.ent(`cannon`,this.L(e),this.b.y+t,this.b.z+a,{a:n,T:r,p:i}),this}rail(e,t=0){let n=e.map(e=>[this.x+e[0],this.y+e[1],this.z+e[2]]),r=[];for(let e=0;e<n.length-1;e++){let t=n[Math.max(0,e-1)],i=n[e],a=n[e+1],o=n[Math.min(n.length-1,e+2)],s=Math.max(2,Math.round((a[0]-i[0])/1.8));for(let e=0;e<s;e++){let n=e/s;r.push([0,1,2].map(e=>e===0?i[0]+(a[0]-i[0])*n:.5*(2*i[e]+(a[e]-t[e])*n+(2*t[e]-5*i[e]+4*a[e]-o[e])*n*n+(-t[e]+3*i[e]-3*a[e]+o[e])*n*n*n)))}}if(r.push(n[n.length-1]),this.ent(`rail`,r[0][0],r[0][1],r[0][2],{pts:r}),t)for(let e=2;e<r.length-1;e+=Math.max(1,Math.round(t/1.2)))this.ent(`gem`,r[e][0],r[e][1]+1,r[e][2]);for(let e of r)this.path.push({x:e[0],y:e[1],z:e[2],w:1,d:.6});let i=r[r.length-1];return this.x=i[0],this.y=i[1],this.z=i[2],this}goal(e){return this.ent(`goal`,this.L(e??this.b.w-3),this.b.y,this.b.z),this}chase(e,t=7,n=9){return this.openChase={boss:e,speed:t,gap:n,x0:this.x},this}endChase(){return this.chases.push({...this.openChase,x1:this.x}),this.openChase=null,this}steps(e,t,n,r,i={}){for(let a=0;a<e;a++)this.g(t,{gap:n,dy:r,...i}),a%2==0&&this.gem(1,t/2);return this}zig(e,t,n,r,i=0,a={}){for(let o=0;o<e;o++)this.g(t,{gap:n,dz:o%2?-r:r,dy:i,...a}),this.gem(1,t/2);return this}falls(e,t,n,r=0,i={}){for(let a=0;a<e;a++)this.fall(t,{gap:n,dy:r,...i}),a%2&&this.gem(1,t/2,1,1.3);return this}rhythm(e,t,n,r,i=0,a={}){for(let o=0;o<e;o++)this.phase(t,o%2,r,{gap:n,dy:i,...a}),o%2&&this.gem(1,t/2,1,1.4);return this}done(e){this.close();let t=0;for(let e of this.segs){e.off=t,e.tower&&(t+=e.x1-e.x0);let n=[...e.blocks.map(e=>e.y),...e.ents.filter(e=>e.k===`move`||e.k===`fall`||e.k===`phase`||e.k===`belt`).map(e=>Math.min(e.y,e.y+(e.a?.[1]??0)*+(e.k===`move`)))],r=e.ents.filter(e=>e.pts).flatMap(e=>e.pts.map(e=>e[1])),i=[...n,...r];i.length&&(e.yMin=Math.min(...i),e.yMax=Math.max(...i))}return{spawn:[this.segs[0].x0+2.5,this.segs[0].blocks[0].y+.2,0],...e,segs:this.segs,chases:this.chases,gems:this.gems,prisms:this.prisms,path:this.path}}},p3=[[`Ada`,`premium`,`island`,`back`,10],[`Tepe`,`bit8`,`pixelhill`,`side`,13],[`Bahçe`,`clay`,`claygarden`,`cine`,11.5],[`Şehir`,`neon`,`neon`,`side`,13],[`Kasaba`,`brick`,`factory`,`iso`,15],[`Defter`,`hand`,`notebook`,`side`,13],[`Kristal`,`highpoly`,`crystal`,`back`,10],[`Gece`,`hdpixel`,`nightcity`,`cine`,11.5]],m3=class{g;lv=function(){let e=new f3;return p3.forEach(([t,n,r,i,a],o)=>{e.seg(t,n,r,i,{frame:a});let s=e.s.lock,c=s?6:7;e.g(9,{gap:o?2.6:0,d:c,z:0}).gem(3,4,1.5).g(5,{gap:2.8,dy:1,d:c}).gem(2,1.6,1.6).g(6,{gap:3,dy:.8,d:c,dz:s?0:1.6}).gem(3,1,1.6).g(7,{gap:2.8,dy:-1.8,d:c,z:0}).gem(3,2,1.6)}),e.g(16,{gap:0,d:7}),e.done({id:`sahne`,n:0,name:``,sub:``,story:[],par:0,music:`menu`})}();x=3;end;mode=`run`;side=1;on=!1;want=``;onSeg=()=>{};constructor(e){this.g=e,this.end=this.lv.segs[this.lv.segs.length-1].x1-14}async load(e){this.on=!1,await this.g.load(this.lv,e),this.g.paused=!1,this.x=3,this.g.warp(3,.02,0),this.on=!0,this.want=``,this.g.E.iris(1),this.frame(!0)}frame(e=!1){let t=this.g,n=t.E,r=t.w.segAt(this.x),i=n.W/n.H>1.05,a=`${this.mode}${this.side}${r.i}${i}${Math.round(n.W/n.H*10)}`;if(a===this.want&&!e)return;this.want=a;let o=n.W/n.H;if(this.mode===`hero`){let t=i?3.1:3.4;n.setDim(`orbit`,{yaw:.35,pitch:.08,fov:26,frame:t,ox:i?t*o*.2:0,oy:i?.95:-.2},e)}else{let t=r.frame??12,a=i?-t*o*.17*this.side:0;n.setDim(r.dim,{yaw:r.dim===`back`?-Math.PI/2+.42:(r.dim,r.yaw),pitch:r.pitch,fov:r.fov,frame:t,ox:r.dim===`back`?a*.9:a,oy:i?1.1:r.dim===`back`?.4:.6,fx:r.dim===`back`?3:0},e)}}setHero(e){this.g.setHero(e),this.g.hero.kick(7),this.g.hero.emote=1.2}update(e){let t=this.g;if(!this.on||t.lv!==this.lv)return;let n=t.p,r=this.lv.path;if(e=Math.min(e,.05),t.t+=e,n.hp=3,n.inv=0,this.mode===`run`){this.x+=7.2*e,this.x>this.end&&(this.x=3,t.sim.got.clear(),t.warp(3,.02,0),t.enterSeg(0,!1),this.want=``);let i=r.findIndex(e=>e.x+e.w/2>=this.x);i<0&&(i=r.length-1);let a=r[i],o=r[Math.max(0,i-1)],s=o.x+o.w/2,c=a.x-a.w/2,l=n.y,u=n.z,d=a.y,f=!1,p=s-.35,m=c+.35;if(i&&this.x<m&&c-s>.5){let e=S1((this.x-p)/(m-p),0,1);f=!0,d=C1(o.y,a.y,e)+(1.5+Math.max(0,a.y-o.y)*.5)*4*e*(1-e)}let h=o===a?a.z:C1(o.z,a.z,w1((this.x-o.x)/(a.x-o.x||1)));n.x=this.x,n.y=d+.02,n.z=h,n.vx=7.2,n.vy=f?(n.y-l)/e:0,n.vz=(h-u)/e,n.ground=!f,n.yaw=Math.atan2(n.vx,S1(n.vz,-4,4));for(let e of t.w.near(this.x))e.k===`gem`&&!t.sim.got.has(e.id)&&Math.hypot(e.x-n.x,e.y-n.y-.8)<1.1&&(t.sim.got.add(e.id),t.onEv({k:`gem`,id:e.id,x:e.x,y:e.y,z:e.z},{mx:0,mz:0,jump:!1,jumpP:!1,abil:!1,abilP:!1,shiftP:!1}))}else{n.vx=n.vy=n.vz=0;let i=r.reduce((e,t)=>Math.abs(t.x-this.x)<Math.abs(e.x-this.x)?t:e);this.x+=(i.x-this.x)*Math.min(1,e*5),n.x=this.x,n.y+=(i.y+.02-n.y)*Math.min(1,e*12),n.z+=(i.z-n.z)*Math.min(1,e*5),n.ground=Math.abs(n.y-i.y)<.2,n.yaw=.35+Math.sin(t.E.time*.5)*.18;for(let e of t.w.near(this.x))e.k===`gem`&&Math.abs(e.x-n.x)<5&&t.sim.got.add(e.id)}let i=t.w.segAt(n.x);i.i!==t.seg&&(t.enterSeg(i.i,!1),this.want=``,this.onSeg(i.style)),this.frame()}},h3=[()=>{let e=new f3;return e.seg(`Küplerin Sabahı`,`blocky`,`meadow`,`back`,{frame:12}),e.g(16,{d:9}).check(3).sign(5,`{WASD ile koş|Sol tarafı sürükle ve koş}`,-3.4).gem(5,7,1.6).g(8,{gap:2.4,d:8,dz:1}).sign(1.5,`{Boşluk tuşuyla zıpla|Zıpla tuşuyla boşluğu aş}`,-3).arc(3,2.4).gem(3,3).g(7,{gap:2.8,d:7,dz:-2,dy:1}).arc(3,2.8).mobz(4.5,4,4).g(9,{gap:3,d:7,dz:1,dy:.8}).gem(4,2,1.5).add(6,1.4,2.4,{dz:2}).prism(7.2,2.8,2).g(10,{gap:2.6,d:8,z:0}).gem(3,2,1.4).sign(6,`Prizma kapısı dünyayı değiştirir!`,-3),e.seg(`1985`,`bit8`,`pixelhill`,`side`),e.g(12).check(2).gem(4,4,1.3).mob(8,3,3.4).g(6,{gap:2.6}).arc(3,2.6).g(3,{gap:2.4,dy:1.4,k:`brickw`,h:1}).gem(2,1,1).g(3,{gap:2.2,dy:1.4,k:`brickw`,h:1}).gem(2,1,1).g(10,{gap:2.6,dy:-1.4}).skip().gem(3,2.6,.9,2.6).mob(6,3,2.6).add(5,2.6,3,{k:`glow`,ow:!0}).gem(3,5.6,.9,3.8).g(4,{gap:3}).spring(2,21).sign(.6,`Zıplatan mantar!`).g(8,{gap:2.5,dy:4.2}).gem(4,2,1.2).prism(6.6,1.4).g(12,{gap:3,dy:-3}).arc(4,3).skip().mob(8,3,2.8),e.seg(`Şelale Geçidi`,`premium`,`waterfall`,`cine`),e.g(12).check(2).gem(4,4,1.4).mv(3.2,[5,0,0],5,{gap:1.6}).gem(1,1.6).g(7,{gap:1.4,dy:.6}).mob(3,3,3).mv(3.2,[0,4,0],5,{gap:1.8}).g(8,{gap:1.6}).gem(5,1.5,1.1).falls(3,2.6,1.6,.3).g(9,{gap:1.8}).pend(4.5,5,3).gem(2,6,1.2).add(5,3.1,2.6,{k:`wood`,ow:!0}).prism(6.3,4.6).steps(3,3,2.4,1.2).g(10,{gap:2.6,dy:-1}).arc(3,2.6),e.seg(`İlk Işık`,`blocky`,`waterfall`,`back`),e.g(10,{d:8}).check(2).boost(5,3).g(8,{gap:3.6,d:6}).arc(4,3.6,3).zig(4,4.5,2.3,2.2,.5,{d:4}).g(16,{gap:2.4,z:0,d:10}).gem(6,2,1.3).goal(12),e.done({id:`blok`,n:1,name:`Blok Vadisi`,sub:`Her şey bir küple başladı`,story:[`Prizma Adası’nda her diyarın kendi çizgisi vardı: küp, tuğla, piksel, kâğıt…`,`Bir gece PRİZMA YUTAN geldi ve çizgileri birbirine kattı.`,`Kapılardan geç. Çizgiyi geri getir. Koş!`],par:95,music:`valley`})},()=>{let e=new f3;return e.seg(`Vardiya Başı`,`brick`,`factory`,`cine`),e.g(12).check(2).gem(3,4,1.4).belt(8,3).gem(4,1.5,1.6).g(4,{gap:2.4,dy:.5}).belt(8,-3.5,{gap:1.6}).skip().g(4,{gap:0}).belt(9,3).crush(3.4,2.2,3).g(6,{gap:0}).mob(2,3,2.6).belt(10,2.5,{gap:2.6}).crush(1.6,2,2.8).crush(6.2,2,2.8,.5).g(6,{gap:0}).gem(3,1.4,1.2).add(1.6,2.6,2.6,{k:`metal`,ow:!0}).prism(3,4).mv(3,[0,3.6,0],4.4,{gap:1.8}).g(7,{gap:1.6}).saw(2.5,[2.6,0,0],2.6),e.seg(`Montaj Hattı`,`iso`,`factory`,`iso`,{frame:18}),e.g(9,{d:9}).check(2).gem(3,4,1.4).g(4,{gap:2,dz:2,d:4,k:`metal`}).g(4,{gap:0,dz:-4,d:4,k:`metal`,dy:1}).mv(3.4,[5,0,0],4.6,{gap:1.2,d:3.4}).g(9,{gap:1.2,d:9}).rotor(4.5,3.6,2,4,.7,!0).gem(1,1,1).gem(1,4.5,1,1.1,3.6).prism(4.5,1.3,-3.7).g(3,{gap:2,dy:1,d:3}).g(3,{gap:1,dz:3,dy:1,d:3}).gem(1,1.5).g(3,{gap:1,dz:-1,dy:1,d:3}).g(10,{gap:1.8,d:7,dy:-1,z:0}).crush(2.4,2.6,2.6,0,4.2,7).crush(6.2,2.6,2.6,.5,4.2,7),e.seg(`Dökümhane`,`brick`,`furnace`,`side`),e.g(10).check(2).fire(5,2.8,2.6).fire(8,2.8,2.6,.5).falls(4,2.4,1.8).g(5,{gap:1.8}).crush(1.4,2.2,2.4).steps(3,2.6,2.4,1.4,{k:`metal`}).belt(7,-3,{gap:2}).saw(2,[3.4,0,0],2.4).g(5,{gap:0}).spring(3.5,20).g(6,{gap:2,dy:3.6}).gem(4,1,1.2).prism(5,3.6).mv(2.8,[6,0,0],4,{gap:1.4,dy:-1}).g(8,{gap:1.4}).sign(3,`Yer titriyor… KOŞ!`),e.chase(`drill`,7.3,9).seg(`DEMİRYUTAN`,`brick`,`furnace`,`front`,{auto:!0,frame:15}),e.g(20,{d:8}).check(8).gem(5,11,1.6).g(12,{gap:3,d:8}).beam(6,.5,2.4).arc(4,3).g(10,{gap:3.4,d:5,dz:1.5}).gem(3,3,1.5).g(10,{gap:3,d:5,dz:-3}).gem(3,3,1.5).skip().g(12,{gap:3.2,d:8,z:0,dy:.8}).add(5,1.2,2,{d:3,dz:-2.5}).add(5,1.2,2,{d:3,dz:2.5}).gem(3,4,1.4).g(9,{gap:3.6,d:6}).arc(4,3.6).g(14,{gap:3,d:8}).skip().gem(4,7,1.5),e.seg(`Son Cıvata`,`premium`,`furnace`,`cine`),e.g(10).check(1.5).skip().g(6,{gap:2.8}).arc(3,2.8).g(3,{gap:2.4,dy:1}).g(3,{gap:2.6,dy:1}).falls(3,2.8,2,0).g(8,{gap:2.6,dy:-.6}).skip().g(5,{gap:3}).boost(1,3).g(16,{gap:4.4,dy:.4}).arc(5,4.4,3).endChase(),e.gem(6,3,1.4).goal(12),e.done({id:`tugla`,n:2,name:`Tuğla Fabrikası`,sub:`Bant durursa sen de durursun`,story:[`Tuğlalar burada basılır. Bantlar hiç uyumaz.`,`Ama derinlerden bir matkap sesi yükseliyor…`],par:130,music:`factory`})},()=>{let e=new f3;return e.seg(`Vuruşa Gir`,`neon`,`neon`,`side`),e.g(12).check(2).sign(4,`Bloklar müzikle yanar. Ritmi dinle!`).gem(4,5,1.4).rhythm(4,3,1.8,2).g(6,{gap:2}).laser(3,3.2,2).rhythm(5,2.6,2,2,.6).g(6,{gap:2}).gem(3,1.5,1.4).bat(4,1.4,1.2,2).mv(3,[5,0,0],4,{gap:1.6}).rhythm(4,2.6,1.8,2,-.5).g(7,{gap:2.2}).laser(2,3.2,2).laser(5,3.2,2,.5).prism(3.6,3.4),e.seg(`Işık Rayı`,`neon`,`neon`,`back`,{frame:12}),e.g(12,{d:7}).check(2).sign(5,`Raylara atla ve kay!`,-2.8).gem(2,6,1.5).rail([[.2,.5,0],[14,2.4,3],[28,-1,-3],[40,1,0]],2.4).g(8,{gap:2,dy:-1.4,d:7}).rotor(4,3,2,3,.7,!0).phase(3.4,0,2,{gap:1.8,d:4}).phase(3.4,1,2,{gap:1.8,d:4,dz:1.5}).phase(3.4,0,2,{gap:1.8,d:4,dz:-1.5}).g(8,{gap:1.8,d:7,z:0}).beam(3,.5,2).beam(5.6,.5,2,.5).prism(7,1.3,2.6).rail([[.2,.5,0],[12,4,-4],[24,6,2],[34,5,0]],2.4).g(9,{gap:1.6,dy:-1,d:7}).gem(3,3,1.4),e.seg(`Kaset Çağı`,`bit16`,`nightcity`,`side`),e.g(10).check(2).mob(5,3,2.4).steps(3,2.6,2.4,1.5,{k:`brickw`,h:1}).g(7,{gap:2.6}).saw(2,[3.4,0,0],2.2).bat(3.6,2.8,1.2,2.2).g(4,{gap:2.4}).spring(2,22).g(6,{gap:2,dy:4.6}).gem(4,1,1.2).falls(4,2.2,1.9,-.4).g(5,{gap:2.2}).crush(1.4,2.2,2).add(.4,3.2,2,{ow:!0,k:`glow`}).prism(1.4,4.4).g(8,{gap:2.8,dy:-1}).skip(),e.seg(`Frekans Kulesi`,`neon`,`neon`,`tower`,{laps:2}),e.g(9).check(2).gem(3,4,1.4).g(4,{gap:2.2,dy:1.3}).rhythm(3,3,1.8,2,.9).g(6,{gap:2,dy:1}).laser(3.4,3,2).mv(3,[0,4,0],4,{gap:1.8}).g(5,{gap:1.6}).bat(2.4,1.4,1.1,2).steps(4,2.8,2.2,1.3).g(6,{gap:2.2,dy:.6}).rotor(3,2.4,2,3,2.6).rhythm(4,2.8,1.9,2,.8).g(5,{gap:2,dy:.8}).gem(3,1,1.3).falls(3,2.6,2,1).g(5,{gap:2,dy:.6}).laser(1.8,3,2).laser(3.8,3,2,.5).steps(3,2.8,2.3,1.4).g(8,{gap:2,dy:.6}).gem(4,2,1.3),e.seg(`Drop`,`neon`,`neon`,`back`),e.g(10,{d:8}).check(2).boost(5,3).rail([[.2,.5,0],[16,-3,3],[30,-6,0]],2.2).g(18,{gap:1.6,dy:-1.4,d:10}).gem(6,3,1.4).goal(14),e.done({id:`neon`,n:3,name:`Neon Frekans`,sub:`Kalbin 120 BPM`,story:[`Şehir yalnız ritimde var olur.`,`Vuruşu kaçıran boşluğa düşer.`],par:140,music:`neon`})},()=>{let e=new f3;return e.seg(`Minik Köy`,`micro`,`village`,`back`,{frame:12}),e.g(14,{d:10}).check(3).gem(4,6,1.5).mobz(9,5,4).g(7,{gap:2.6,d:7,dz:1.5}).gem(2,2,1.6).g(5,{gap:2.4,d:5,dz:-2.5,dy:1}).g(5,{gap:2.4,d:5,dz:-1,dy:1}).gem(2,1.5,1.4).mv(3.4,[0,0,5],4.6,{gap:1.6,d:3.4}).g(10,{gap:1.8,d:8,dy:.5}).rotor(5,3.4,3,4.4,.7,!0).prism(5,1.3,3.6).g(4,{gap:2.6,d:4,dz:-2,dy:1}).falls(3,3,1.8,.4,{d:3.4}).g(10,{gap:2.2,d:8,z:0}).gem(3,3,1.5).sign(6,`Gökyüzü neden mor?`,-3),e.seg(`Kaynayan Gök`,`blocky`,`storm`,`cine`,{dark:.2}),e.g(11).check(2).mob(5,4,2.6).g(4,{gap:2.6,dy:1}).pend(2,5,2.6).g(4,{gap:2.6}).pend(2,5,2.6,.25).falls(4,2.4,1.9,.4).g(7,{gap:2.2}).wind(1,5,8,[-14,0,0]).gem(3,1.6,1.6).skip().mv(3,[5,2,0],4.4,{gap:1.8}).g(6,{gap:1.8}).bat(2,1.6,1.2,2.2).bat(4,1.6,1.2,2.2,.5).add(2,3.2,2.4,{k:`wood`,ow:!0}).prism(3.2,4.6).g(12,{gap:2.8,dy:-1}).sign(5,`Arkana bakma.`),e.chase(`storm`,7.1,10).seg(`KAOS FIRTINASI`,`blocky`,`storm`,`side`,{frame:17,ox:-1.2}),e.g(16).check(9).gem(4,11,1.2).g(7,{gap:2.6}).skip().g(6,{gap:2.8,dy:1.2}).arc(3,2.8).g(3,{gap:2.4,dy:1.2}).g(3,{gap:2.4,dy:1.2}).falls(4,2.6,1.9).g(8,{gap:2.6,dy:-1.6}).gem(4,2,1.3).mob(5,1.6,2).g(5,{gap:3}).spring(3.4,19).g(8,{gap:2.4,dy:3}).gem(4,1.5,1.4).g(10,{gap:3.4,dy:-2}).arc(4,3.4).skip(),e.seg(`Fırtınanın Gözü`,`retro`,`storm`,`front`,{auto:!0,frame:16}),e.g(16,{d:8}).check(2).gem(4,6,1.6).g(12,{gap:3,d:8}).skip().gem(3,7,1.5).g(9,{gap:3.4,d:5,dz:2}).gem(3,3,1.4).g(9,{gap:3,d:5,dz:-4}).gem(3,3,1.4).g(12,{gap:3,z:0,d:8}).beam(5,.5,2.2).beam(9,.5,2.2,.5).g(10,{gap:3.6,dy:1,d:6}).prism(7,1.4).g(14,{gap:3,d:8}).skip(),e.seg(`Son Sığınak`,`premium`,`storm`,`cine`),e.g(10).check(1.5).g(5,{gap:2.8}).skip().steps(3,3,2.4,1.2).g(6,{gap:2.8,dy:-.6}).arc(3,2.8).falls(3,2.8,2).g(7,{gap:2.4}).boost(2,3).g(18,{gap:4.6,dy:.5}).arc(5,4.6,3).endChase(),e.gem(5,4,1.4).goal(14),e.done({id:`firtina`,n:4,name:`Kaos Fırtınası`,sub:`Üç başlı bir gece`,story:[`Köylüler dün gece göğe bir şey yaptı.`,`Bu sabah gök onlara geri dönüyor.`],par:150,music:`storm`})},()=>{let e=new f3;return e.seg(`Çamur Kahvaltısı`,`clay`,`claygarden`,`cine`),e.g(12).check(2).gem(4,4,1.4).mob(8,2.6,3).g(4,{gap:2.4}).spring(2,19).g(5,{gap:2,dy:3}).gem(3,1,1.4).g(4,{gap:2.2}).spring(2,22).g(5,{gap:2.4,dy:4}).prism(3.6,1.4).mv(3,[5,0,0],4.4,{gap:1.6,dy:-1}).mv(3,[0,-3,0],4,{gap:1.8,keep:!0}).g(8,{gap:1.8,dy:-2}).pend(4,5,2.8).gem(2,5.6,1.2).falls(4,2.8,1.8,.2).g(8,{gap:2.2}).mob(3,3,2.4).mob(6,1.6,2,.5),e.seg(`Sonbahar Yokuşu`,`lowpoly`,`autumn`,`back`,{frame:12}),e.g(12,{d:9}).check(2).gem(4,4,1.6).g(7,{gap:2.6,dy:1,dz:2,d:6}).g(6,{gap:2.6,dy:1,dz:-3,d:5}).gem(2,2,1.5).g(5,{gap:2.6,dy:1,dz:2.5,d:5}).saw(2.5,[0,0,3],2.6,0,.25,1.7,-1.5).g(5,{gap:2.4,dy:1,dz:-2,d:5}).rail([[.3,.6,0],[14,-2,-4],[28,-5,3],[40,-7,0]],2.4).g(10,{gap:1.8,dy:-1.4,d:9}).rotor(5,3.8,2,3.6,.7,!0).prism(5,1.3,-3.9).mv(3.4,[5,0,0],4,{gap:1.6,d:3.4}).g(4,{gap:1.8,d:4}).mv(3.4,[0,3,0],4,{gap:1.8,d:3.4}).g(11,{gap:1.8,d:8,z:0}).gem(4,3,1.5),e.seg(`Kuş Bakışı Labirent`,`bit16`,`topdown`,`top`,{frame:18}),e.g(8,{d:10}).check(2).gem(3,3,1.4).g(12,{gap:0,d:12}).add(3,1.6,1.6,{d:6,dz:-3,h:1.6}).add(7,1.6,1.6,{d:6,dz:3,h:1.6}).saw(5.6,[0,0,7],3.4,0,.25,1.7,-3.5).gem(1,5.6,1,1,4).gem(1,9.4,1,1,-4).g(3,{gap:2,d:3,dz:-3}).g(3,{gap:2,d:3,dz:3}).gem(1,1.5).g(3,{gap:2,d:3,dz:3}).g(12,{gap:1.6,d:12,z:0}).rotor(6,5,3,5,.7,!0).gem(1,6,1,1,5).prism(6,1.3,-5).g(4,{gap:2.2,d:4,dz:2}).mv(3.4,[0,0,-5],4,{gap:1.6,d:3.4}).g(10,{gap:1.8,d:10,z:0}).cannon(9,.8,[-10,0,0],2,0,-2.5).cannon(9,.8,[-10,0,0],2,.5,2.5).gem(3,3,1.4),e.seg(`Tatlı Son`,`clay`,`claygarden`,`back`),e.g(9,{d:8}).check(2).zig(4,4.2,2.4,2,.6,{d:4.4}).g(5,{gap:2.4,z:0,d:5}).spring(3,22).g(16,{gap:2.4,dy:4,d:10}).gem(6,2,1.4).goal(12),e.done({id:`kil`,n:5,name:`Kil Bahçesi`,sub:`Birinin parmak izi hâlâ sıcak`,story:[`Bahçıvan dünyayı avuçlarında yoğurdu.`,`İyi bak: her tepede bir parmak izi var.`],par:140,music:`garden`})},()=>{let e=new f3;return e.seg(`Son Fener`,`cine`,`dusk`,`cine`,{dark:.35}),e.g(14).check(3).gem(3,6,1.8).g(6,{gap:2.8}).pend(3,5.5,3).g(4,{gap:2.6,dy:1.2}).falls(4,2.6,2,.3).g(7,{gap:2.4}).skip().skip().gem(2,3,.8,2.4).mv(3,[0,4,0],4.6,{gap:1.8}).g(6,{gap:1.8}).bat(3,1.4,1.4,2.6).add(1.6,3,2.4,{k:`wood`,ow:!0}).prism(2.8,4.4).g(4,{gap:2.8,dy:-1.2}).pend(2,5.5,2.4).g(4,{gap:2.6}).pend(2,5.5,2.4,.3).g(9,{gap:2.6}).sign(5,`Ay bu gece çok yakın…`),e.seg(`Çatılar`,`hdpixel`,`nightcity`,`cine`,{frame:12,pitch:.08}),e.g(9).check(2).mob(5,2.6,2.4).steps(3,3,2.6,1.4,{k:`brickw`,h:1.4}).g(7,{gap:2.8,dy:-1}).fire(2.4,2.8,2.2).fire(5,2.8,2.2,.5).gem(2,3,1).belt(7,-3,{gap:2,k:`metal`}).saw(2,[3,0,0],2).g(4,{gap:0}).spring(2.6,22).g(6,{gap:2.2,dy:4.4}).gem(4,1,1.2).prism(5,3.4).falls(4,2.4,2,-.3).g(12,{gap:2.4}).sign(5,`Gözünü kapatma.`),e.chase(`moon`,7.4,10).seg(`KANLI AY`,`cine`,`bloodmoon`,`cine`,{frame:16,ox:-1.2,dark:.2}),e.g(18).check(10).gem(4,12,1.3).g(6,{gap:2.8}).skip().g(5,{gap:2.8,dy:1}).falls(4,2.8,2).g(6,{gap:2.6}).gem(3,1.5,1.4).g(3,{gap:2.6,dy:1.4}).g(3,{gap:2.6,dy:1.4}).g(8,{gap:3.2,dy:-1.6}).arc(4,3.2).skip().mv(3.4,[4,0,0],3,{gap:1.6}).g(8,{gap:1.8}).gem(3,3,1.4),e.seg(`Dolunay Koşusu`,`lowpoly`,`bloodmoon`,`front`,{auto:!0,frame:17}),e.g(14,{d:8}).check(2).gem(4,5,1.6).g(10,{gap:3.2,d:7,dz:1}).skip().g(9,{gap:3.2,d:5,dz:-3}).gem(3,3,1.4).g(9,{gap:3.2,d:5,dz:3.5,dy:.8}).gem(3,3,1.4).g(12,{gap:3.2,z:0,d:8}).add(5,2,1.4,{d:3,dz:0,h:2}).gem(2,5,1,1,3).prism(5.7,1.3,-3).g(9,{gap:3.8,d:6}).arc(5,3.8,3).g(9,{gap:3.2,d:6,dy:.6}).skip().g(12,{gap:3,d:8}),e.seg(`Şafak`,`premium`,`bloodmoon`,`cine`),e.g(9).check(1.5).spring(7,20).g(7,{gap:2.4,dy:3.4}).gem(3,2,1.4).falls(4,2.6,2.1,.2).g(5,{gap:2.6}).skip().steps(2,3,2.6,1.2).g(7,{gap:2.8,dy:-1}).boost(2,3).g(18,{gap:4.7,dy:.4}).arc(5,4.7,3).endChase(),e.gem(5,4,1.4).goal(14),e.done({id:`ay`,n:6,name:`Kanlı Ay`,sub:`Bu gece ay sana bakıyor`,story:[`Eskiler akşam olunca perdeleri kapatırdı.`,`Çünkü bazı geceler ay aşağı iner.`,`Ve dişleri vardır.`],par:150,music:`moon`})},()=>{let e=new f3;return e.seg(`İlk Sayfa`,`hand`,`notebook`,`side`),e.g(12).check(2).gem(4,4,1.4).mob(8,2.6,3).g(4,{gap:2.6,dy:1}).g(4,{gap:2.6,dy:1}).gem(2,1,1.4).mv(3,[5,0,0],4.4,{gap:1.6}).g(6,{gap:1.8}).skip().falls(3,2.6,2).g(5,{gap:2.2}).spring(3,21).g(6,{gap:2.2,dy:4}).gem(3,1.4,1.4).prism(5,3.4).g(9,{gap:2.8,dy:-2}).bat(4,1.4,1.4,2.4),e.seg(`Kâğıt Katı`,`origami`,`paperland`,`back`,{frame:12}),e.g(11,{d:8}).check(2).gem(3,4,1.6).g(5,{gap:2.4,dz:2,d:5}).g(5,{gap:2.4,dz:-4,d:5,dy:.8}).gem(2,1.5,1.4).g(5,{gap:2.4,dz:3,d:5,dy:.8}).pend(2.5,5,2.6,0,!0).falls(3,3,1.8,.4,{d:3.4}).g(8,{gap:2.2,d:8}).cannon(7.5,.8,[-8,0,0],1.8,0,-2).cannon(7.5,.8,[-8,0,0],1.8,.5,2).prism(4,1.3,3.6).mv(3.4,[0,0,-5],4,{gap:1.6,d:3.4}).g(10,{gap:1.8,d:8,z:0}).gem(3,3,1.4).sign(6,`Yol uzakta mı? {E ile boyutu katla|2D/3D ile boyutu katla}`,-3),e.seg(`Boyut Katlama`,`origami`,`paperland`,`side`,{flat:!0,shift:!0}),e.g(9,{z:0,d:5}).check(2).sign(4,`2B’de derinlik yoktur: uzaktaki platforma bas!`).gem(3,4,1.4).g(3.4,{gap:2.4,z:-9,d:3.4}).gem(1,1.7).g(3.4,{gap:2.4,z:7,d:3.4,dy:1}).gem(1,1.7).g(3.4,{gap:2.4,z:-5,d:3.4,dy:1}).mob(1,1.4,2).g(6,{gap:2.6,z:10,d:6}).add(1,3.2,4,{dz:0,h:4.2,d:1.4,k:`stone`}).g(3.4,{gap:2.6,z:-12,d:3.4}).prism(1.7,1.4).g(3.4,{gap:2.4,z:4,d:3.4,dy:1}).gem(1,1.7).g(3.4,{gap:2.4,z:-4,d:3.4,dy:-1}).g(10,{gap:2.6,z:0,d:6}).sign(5,`Mürekkep taşıyor!`),e.chase(`scrib`,7.3,9).seg(`KARALAMA`,`ink`,`inkworld`,`side`,{frame:16.5,ox:-1.2}),e.g(16).check(9).gem(4,11,1.2).g(6,{gap:2.8}).skip().g(4,{gap:2.6,dy:1.2}).g(4,{gap:2.6,dy:1.2}).falls(4,2.6,2).g(7,{gap:2.8,dy:-1}).mob(4,1.6,2).gem(2,2,1.2).g(5,{gap:3}).spring(3.4,20).g(7,{gap:2.4,dy:3.4}).gem(4,1,1.3).g(8,{gap:3.4,dy:-2}).skip().g(10,{gap:3}),e.seg(`Son Çizgi`,`hand`,`notebook`,`cine`,{frame:13}),e.g(9).check(1.5).falls(3,2.8,2,.4).g(5,{gap:2.6}).skip().g(3,{gap:2.6,dy:1.3}).g(3,{gap:2.6,dy:1.3}).g(7,{gap:3,dy:-1}).boost(2,3).g(17,{gap:4.6,dy:.3}).arc(5,4.6,3).endChase(),e.gem(5,4,1.4).goal(13),e.done({id:`eskiz`,n:7,name:`Eskiz Defteri`,sub:`Silinmeden önce koş`,story:[`Çocuk defterini açık bıraktı.`,`Kenardaki karalama artık acıkmış.`],par:150,music:`sketch`})},()=>{let e=new f3;return e.seg(`32 Bit Zindan`,`retro`,`castle`,`back`,{frame:11.5,dark:.2}),e.g(13,{d:8}).check(2).gem(4,4,1.6).fire(8,2.8,2.4,0,-2).fire(8,2.8,2.4,.5,2).g(6,{gap:2.6,d:5}).pend(3,5,2.4,0,!0).g(6,{gap:2.4,d:5}).pend(3,5,2.4,.3,!0).gem(2,2,1.5).falls(4,3,1.7,0,{d:3.4}).g(9,{gap:2,d:8}).rotor(4.5,3.6,2,3,.7,!0).prism(4.5,1.3,3.6).g(4,{gap:2.4,dy:1.2,dz:2,d:4}).g(4,{gap:2.4,dy:1.2,dz:-3,d:4}).mv(3.4,[5,0,0],4,{gap:1.6,d:3.4}).g(10,{gap:1.8,d:8,z:0}).crush(3,2.4,2.4,0,4.2,8),e.seg(`Döner Kule`,`bit16`,`castle`,`tower`,{laps:2}),e.g(9).check(2).gem(3,4,1.4).steps(3,3,2.3,1.4,{k:`stone`}).g(5,{gap:2.2,dy:.8}).mob(2,2,2.4).mv(3,[0,4,0],4,{gap:1.8}).g(4,{gap:1.8}).fire(2,2.8,2.2).falls(4,2.6,1.9,.8).g(5,{gap:2.2,dy:.6}).saw(1.4,[2.4,0,0],2).steps(3,2.8,2.3,1.4,{k:`stone`}).g(5,{gap:2.2,dy:.6}).crush(1.5,2.2,2.2).add(.2,3.2,1.6,{k:`wood`,ow:!0}).prism(1,4.4).mv(3,[4,2,0],4,{gap:1.8}).g(4,{gap:1.8,dy:.4}).spring(2,20).g(5,{gap:2.2,dy:3.4}).gem(3,1,1.3).steps(3,2.8,2.4,1.2,{k:`stone`}).g(9,{gap:2.2,dy:.6}).gem(3,3,1.3),e.seg(`Taht Yolu`,`hdpixel`,`castle`,`cine`,{frame:12,pitch:.08}),e.g(9).check(2).fire(5,2.8,2).fire(7,2.8,2,.5).g(5,{gap:2.6}).crush(1.4,2.2,2.2).belt(8,-3.4,{gap:2}).skip().saw(4.5,[2.4,0,0],2).g(4,{gap:0,dy:1}).falls(5,2.4,2,.3).g(6,{gap:2.4}).rotor(3,2.4,2,2.8,2.5).gem(2,1,4).g(4,{gap:2.6,dy:1.2}).laser(2,3.2,2).g(4,{gap:2.6}).laser(2,3.2,2,.5).add(.6,3.6,2.4,{k:`wood`,ow:!0}).prism(1.8,5).g(9,{gap:2.8,dy:-1}).mob(3,4,2.2),e.seg(`Kapı Açılıyor`,`retro`,`castle`,`back`,{frame:12}),e.g(9,{d:8}).check(2).boost(4.5,3).g(8,{gap:4,d:6}).arc(4,4,3).beam(4,.5,2).zig(3,4.4,2.4,2,.8,{d:4}).g(17,{gap:2.4,z:0,d:10}).gem(6,3,1.4).goal(13),e.done({id:`kale`,n:8,name:`Retro Kale`,sub:`Bellek kartını takmayı unutma`,story:[`Köşeler titrer, dokular kayar.`,`Burada zaman 1997’de donmuş.`],par:150,music:`castle`})},()=>{let e=new f3;return e.seg(`Zirveye Doğru`,`highpoly`,`crystal`,`back`,{frame:12}),e.g(13,{d:9}).check(3).gem(4,5,1.6).g(7,{gap:2.6,d:6,k:`ice`,h:1.4}).gem(2,2,1.6).g(6,{gap:2.6,d:5,dz:2,dy:1}).g(6,{gap:2.6,d:5,k:`ice`,h:1.4,dz:-3}).cannon(5.5,.8,[-7,0,0],2).g(6,{gap:2.6,d:5,dy:1}).wind(1,4,7,[0,0,9]).rail([[.3,.6,0],[14,3,5],[28,1,-5],[42,6,0],[54,3,0]],2.4).g(10,{gap:1.8,d:9,dy:-1.4}).rotor(5,3.8,3,4.4,.7,!0).prism(5,1.3,3.8).g(4,{gap:2.4,d:4,dy:1.2}).falls(4,3,1.8,.6,{d:3.4,k:`ice`}).g(11,{gap:2.2,d:8}).gem(4,3,1.4),e.seg(`Mağara Şarkısı`,`cine`,`cave`,`cine`,{dark:.3}),e.g(10).check(2).gem(3,4,1.4).g(5,{gap:2.6,k:`ice`,h:1.4}).skip().mv(3,[0,4,0],4,{gap:1.8}).g(5,{gap:1.8}).crush(1.4,2.2,2.4).wind(5.2,3,10,[0,52,0]).g(6,{gap:3.6,dy:5}).gem(4,1,1.2).add(3,3,2.4,{k:`ice`,ow:!0}).prism(4.2,4.4).falls(4,2.4,2,-.4,{k:`ice`}).g(8,{gap:2.4}).saw(2,[4,0,0],2.4).bat(4,2.8,1.4,2).g(4,{gap:2.8}).pend(2,5,2.2).g(9,{gap:2.8}).gem(3,3,1.4),e.seg(`Buz Bahçesi`,`iso`,`crystal`,`iso`,{frame:18}),e.g(9,{d:9}).check(2).gem(3,4,1.4).g(8,{gap:2,d:8,k:`ice`,h:1.4}).rotor(4,3.2,2,3.4,.7,!0).g(3.4,{gap:1.8,d:3.4,dz:-3,dy:1}).g(3.4,{gap:1.6,d:3.4,dz:3,dy:1}).gem(1,1.7).mv(3.4,[0,0,5],3.6,{gap:1.6,d:3.4}).g(8,{gap:1.6,d:8,k:`ice`,h:1.4}).crush(2,2.4,2.4,0,4.2,8).cannon(7.5,.8,[-8,0,0],1.8,0,2.5).prism(6.4,1.3,-3.4).falls(3,3,1.6,.6,{d:3,k:`ice`}).g(10,{gap:1.8,d:9,z:0}).gem(3,3,1.4),e.seg(`Bulutların Üstü`,`highpoly`,`crystal`,`back`,{frame:13}),e.g(9,{d:8}).check(2).rail([[.3,.6,0],[16,5,6],[32,2,-6],[48,8,4],[66,4,0]],2.2).g(18,{gap:1.6,dy:-1.4,d:12}).gem(6,3,1.4).goal(14),e.done({id:`kristal`,n:9,name:`Kristal Zirve`,sub:`Nefesini tut, manzara bedava`,story:[`Prizma’nın ilk ışığı burada kırıldı.`,`Rüzgâr hâlâ onun adını söylüyor.`],par:150,music:`crystal`})},()=>{let e=new f3;return e.seg(`Her Şey Birden`,`premium`,`core`,`cine`),e.g(11).check(2).gem(3,4,1.4).rhythm(3,2.8,1.8,2).g(5,{gap:2}).saw(1.4,[2.4,0,0],2.2),e.seg(`bit.exe`,`bit8`,`core`,`side`),e.g(7).check(1.5).skip().steps(3,2.6,2.4,1.4,{k:`brickw`,h:1}).g(6,{gap:2.6,dy:-1}).mob(2,3,2.2).falls(2,2.4,2),e.seg(`Kırık Tuğla`,`brick`,`core`,`back`),e.g(9,{gap:2,d:7}).check(1.5).rotor(5,3,2,3,.7,!0).zig(3,4,2.4,2,.6,{d:4}).g(7,{gap:2.4,z:0,d:7}).beam(3,.5,2).prism(5,1.3,-2.8),e.seg(`Çizgi Hatası`,`hand`,`core`,`side`,{flat:!0,shift:!0}),e.g(7,{z:0}).check(1.5).g(3.4,{gap:2.4,z:8,d:3.4}).gem(1,1.7).g(3.4,{gap:2.4,z:-8,d:3.4,dy:1.2}).gem(1,1.7).g(3.4,{gap:2.4,z:5,d:3.4,dy:1.2}).g(7,{gap:2.6,z:0,dy:-1}).laser(3,3.2,2),e.seg(`Neon Kalp`,`neon`,`core`,`back`),e.g(8,{d:7}).check(1.5).rail([[.3,.6,0],[14,3,4],[28,0,-3],[38,1,0]],2.4).g(8,{gap:1.6,dy:-1.4,d:7}).beam(3,.5,2).beam(5.5,.5,2,.5).phase(3.2,0,2,{gap:1.8,d:4}).phase(3.2,1,2,{gap:1.8,d:4}).g(12,{gap:1.8,d:8,z:0}).prism(6,1.3,3.2).sign(8,`O burada.`,-3),e.chase(`eater`,7.5,10).seg(`PRİZMA YUTAN`,`highpoly`,`core`,`front`,{auto:!0,frame:17}),e.g(20,{d:8}).check(8).gem(4,11,1.6).g(11,{gap:3.2,d:8}).skip().g(9,{gap:3.2,d:5,dz:2}).gem(3,3,1.4).g(9,{gap:3.2,d:5,dz:-4}).gem(3,3,1.4).g(11,{gap:3.2,z:0,d:8}).beam(5,.5,2.2),e.seg(`Piksele Düş`,`bit16`,`core`,`side`,{frame:16,ox:1}),e.g(9).check(1.5).skip().g(5,{gap:2.8,dy:1}).falls(3,2.6,2).g(3,{gap:2.6,dy:1.3}).g(3,{gap:2.6,dy:1.3}).g(8,{gap:3,dy:-1.6}).gem(3,2,1.4).skip(),e.seg(`Kübe Dön`,`blocky`,`core`,`front`,{auto:!0,frame:15,yaw:.95,pitch:.44}),e.g(12,{d:8}).check(1.5).gem(3,5,1.6).g(10,{gap:3.2,d:8}).add(4.5,2,1.4,{d:3,dz:0,h:2}).g(9,{gap:3.2,d:6,dz:1.5,dy:.8}).g(9,{gap:3.2,d:6,dz:-3}).skip().g(10,{gap:3.4,z:0,d:8}).gem(3,4,1.4),e.seg(`Kile Bulaş`,`clay`,`core`,`cine`,{frame:14}),e.g(8).check(1.5).spring(6,20).g(6,{gap:2.4,dy:3.4}).gem(3,1.5,1.4).falls(3,2.8,2.1).g(6,{gap:2.6}).skip().g(5,{gap:2.8,dy:-1}),e.seg(`Son Işık`,`premium`,`core`,`front`,{auto:!0,frame:18}),e.g(12,{d:8}).check(1.5).g(10,{gap:3.2,d:6}).skip().g(9,{gap:3.4,d:5,dz:2}).gem(3,3,1.4).prism(7,1.4).g(9,{gap:3.4,d:5,dz:-4}).gem(3,3,1.4).g(10,{gap:3.4,z:0,d:8,dy:.6}).beam(4,.5,2).g(9,{gap:3.6,d:7}).arc(4,3.6,3).g(12,{gap:3.6,d:8}).endChase(),e.seg(`Prizma`,`premium`,`island`,`back`,{frame:15}),e.g(22,{d:14,gap:0}).check(2).gem(8,5,1.2).goal(16),e.done({id:`cekirdek`,n:10,name:`Prizma Çekirdeği`,sub:`Bütün çizgiler tek kalpte`,story:[`Bütün diyarlar burada üst üste biner.`,`Yutan’ın karnı dolu ama gözü aç.`,`Son koşu. Arkana bakma.`],par:190,music:`core`})}],g3=new Map,_3=[`blok`,`tugla`,`neon`,`firtina`,`kil`,`ay`,`eskiz`,`kale`,`kristal`,`cekirdek`];function v3(e){let t=g3.get(e);return t||(t=e.startsWith(`gunluk`)?function(e){let t=new n0(e+`v1`),n=new f3;return t.shuffle([[`blocky`,`meadow`,`back`],[`bit8`,`pixelhill`,`side`],[`premium`,`waterfall`,`cine`],[`brick`,`factory`,`cine`],[`neon`,`neon`,`side`],[`micro`,`village`,`back`],[`clay`,`claygarden`,`cine`],[`lowpoly`,`autumn`,`back`],[`bit16`,`nightcity`,`side`],[`hdpixel`,`castle`,`cine`],[`hand`,`notebook`,`side`],[`origami`,`paperland`,`back`],[`retro`,`castle`,`back`],[`highpoly`,`crystal`,`back`],[`cine`,`dusk`,`cine`]]).slice(0,5).forEach(([e,r,i],a)=>{n.seg(`Karma `+(a+1),e,r,i,i===`back`?{frame:12}:{});let o=n.s.lock;n.z=0,n.g(10,{d:o?6:8,z:0}).check(2).gem(3,4,1.4);let s=5+Math.floor(a*.8),c=``;for(let e=0;e<s;e++){let r=o?[`steps`,`falls`,`rhythm`,`mv`,`pend`,`saw`,`crush`,`spring`,`fire`,`laser`,`mob`,`belt`]:[`zig`,`falls`,`mv`,`rotor`,`beam`,`pendz`,`spring`,`mobz`,`rail`],i=t.pick(r);i===c&&(i=t.pick(r)),c=i;let s=o?6:5;i===`steps`?n.steps(3,2.8,2.4,t.pick([1.2,.8,-.8])):i===`zig`?n.zig(3,4,2.4,t.pick([1.8,2.4]),.5,{d:4}):i===`falls`?n.falls(3+t.int(0,1),2.6,1.9,.3,o?{}:{d:3.4}).g(4,{gap:2.2,d:s}):i===`rhythm`?n.rhythm(4,2.8,1.8,2).g(4,{gap:2,d:s}):i===`mv`?n.mv(3.2,t.pick([[5,0,0],[0,3.6,0]]),4.4,{gap:1.7,d:3.4}).g(5,{gap:1.7,d:s}).gem(2,1.5,1.4):i===`pend`?n.g(5,{gap:2.6}).pend(2.5,5,2.6,t.next()):i===`pendz`?n.g(5,{gap:2.4,d:s}).pend(2.5,5,2.6,t.next(),!0):i===`saw`?n.g(7,{gap:2.4}).saw(2,[3,0,0],2.4,t.next()).gem(2,3,1.2,2.6):i===`crush`?n.g(6,{gap:2.4}).crush(2,2.2,2.6,t.next()):i===`spring`?n.g(4,{gap:2.4,d:s}).spring(2.2,21).g(5,{gap:2.2,dy:3.8,d:s}).gem(3,1,1.3).g(4,{gap:2.6,dy:-2,d:s}):i===`fire`?n.g(7,{gap:2.4}).fire(2.4,2.8,2.4,t.next()).fire(5,2.8,2.4,t.next()):i===`laser`?n.g(6,{gap:2.4}).laser(3,3.2,2,t.pick([0,.5])):i===`mob`?n.g(8,{gap:2.6}).mob(3,3.4,2.6,t.next()).gem(2,2,1.4):i===`belt`?n.belt(8,t.pick([-3,3]),{gap:2}).skip().g(3,{gap:0}):i===`rotor`?n.g(9,{gap:2.4,d:9}).rotor(4.5,3.6,2,3.6,.7,!0):i===`beam`?n.g(8,{gap:2.4,d:6}).beam(3,.5,2.2).beam(6,.5,2.2,.5):i===`mobz`?n.g(7,{gap:2.4,d:7}).mobz(3.5,4,3):i===`rail`&&n.rail([[.3,.6,0],[12,t.pick([2,-2]),3],[24,1,0]],2.4).g(6,{gap:1.6,dy:-1.4,d:6}),e===2&&a%2==0&&n.prism(n.b.w/2,3)}n.g(8,{gap:2.2,z:0,d:o?6:8}),a===4&&n.g(10,{gap:0,d:o?6:8}).goal(7)}),n.done({id:e,n:0,name:`Günlük Karma`,sub:e.slice(7),story:[`Her gün yeni bir yol. Herkese aynı yol.`,`Tablonun tepesinde kim var?`],par:150,music:`daily`})}(e):e===`ada`?function(){let e=new f3,t=new n0(`ada7`);e.x=-70,e.seg(`Prizma Adası`,`premium`,`island`,`orbit`,{frame:12});let n=e.s,r=(t,r,i,a,o,s=`ground`,c=2,l={})=>{let u={x:t,y:r,z:i,w:a,h:c,d:o,k:s,isle:s===`ground`,...l};return n.blocks.push(u),e.b=u,u};r(0,0,0,26,26,`ground`,3),r(0,.5,0,7,7,`stone`,.5,{isle:!1}),e.ent(`check`,0,.5,4.6);for(let t=0;t<10;t++){let n=t/10*Math.PI*2-Math.PI/2,i=Math.cos(n),a=Math.sin(n),o=Math.round(i*34),s=Math.round(a*34),c=[0,1,2,1,0,1,3,2,3,4][t];r(o,c,s,11,11,`ground`,2.4),e.ent(`portal`,o+i*2.2,c,s+a*2.2,{n:t,txt:_3[t]}),e.gem(1,2,1,1.1,3),e.gem(1,9,1,1.1,-3);for(let t=1;t<=4;t++){let n=11.4+t/5*17.6,o=Math.round(i*n*2)/2,s=Math.round(a*n*2)/2;r(o,c*t/5,s,3,3,t%2?`wood`:`stone`,.7,{isle:!1}),t===2&&e.gem(1,1.5)}let l=n+Math.PI/10,u=Math.round(Math.cos(l)*46),d=Math.round(Math.sin(l)*46);if(t%2==0){let i=3+t%4;r(u,i,d,6,6,`ground`,2),e.prism(3,1.4);let a=n+.16;for(let e=0;e<2;e++)r(Math.round(Math.cos(a+e*.09)*(40+e*2.4)),c+1+(i-c-1)*(e+1)/3,Math.round(Math.sin(a+e*.09)*(40+e*2.4)),3,3,`ice`,.7,{isle:!1})}}e.ent(`spring`,-9,0,-9,{n:24}),r(-9,5.4,-14,5,5,`ground`,1.6),e.gem(3,1,1.4),e.ent(`spring`,9,0,9,{n:24}),r(14,5.4,9,5,5,`ground`,1.6),e.prism(2.5,1.4),e.ent(`mob`,-6,0,8,{a:[6,0,0],T:5}),e.ent(`mob`,7,0,-9,{a:[0,0,6],T:5});for(let n=0;n<14;n++){let n=t.next()*6.28,r=6+t.next()*6;e.ent(`gem`,Math.cos(n)*r,1.1,Math.sin(n)*r)}e.x=80;let i=e.done({id:`ada`,n:0,name:`Prizma Adası`,sub:`Yarı açık dünya`,story:[`Bütün diyarların kapısı bu adada.`,`Gündüz keşfet. Akşam olunca göğe bak.`],par:0,music:`island`,open:!0,bounds:62,spawn:[0,1,7]});return i.segs[0].x0=-500,i.segs[0].x1=500,i}():h3[_3.indexOf(e)](),g3.set(e,t)),t}var y3={bit8:`chip`,bit16:`snes`,retro:`snes`,hdpixel:`snes`,neon:`synth`,cine:`orch`,highpoly:`orch`,clay:`toy`,hand:`toy`,origami:`toy`,iso:`toy`,ink:`toy`,blocky:`pop`,micro:`pop`,lowpoly:`pop`,brick:`pop`,premium:`pop`},b3={main:{bpm:120,bars:16,f:`pop chip snes synth toy orch`},core:{bpm:128,bars:16,f:`pop chip snes synth toy orch`},valley:{bpm:120,bars:16,f:`pop chip`},factory:{bpm:126,bars:16,f:`pop toy`},neon:{bpm:120,bars:16,f:`synth snes`},storm:{bpm:120,bars:16,f:`pop snes`},garden:{bpm:104,bars:16,f:`toy pop snes`},moon:{bpm:100,bars:16,f:`orch snes pop`},sketch:{bpm:116,bars:16,f:`toy`},castle:{bpm:138,bars:16,f:`snes`},crystal:{bpm:100,bars:16,f:`orch toy`}},x3={daily:`main`,island:`main`,menu:`main`},S3={drill:148,storm:140,moon:152,scrib:164,eater:160},C3=new class{ctx=null;out;mus;fx;duckG;bufs=new Map;layers=[];t0=0;len=32;theme=``;fam=`pop`;bossL=null;bossId=``;vMus=.8;vFx=.9;nz=null;streak=0;streakT=0;last=new Map;amb=null;base=`./`;want=null;muted=!1;unlock(){if(!this.ctx){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:`interactive`})}catch{return}let e=this.ctx;this.out=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,this.out.connect(t).connect(e.destination),this.mus=e.createGain(),this.duckG=e.createGain(),this.fx=e.createGain(),this.mus.connect(this.duckG).connect(this.out),this.fx.connect(this.out),this.volumes();let n=e.sampleRate,r=e.createBuffer(1,n,n),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=Math.random()*2-1;this.nz=r;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=400,o.Q.value=.6;let s=e.createGain();s.gain.value=0,a.connect(o).connect(s).connect(this.fx),a.start(),this.amb={g:s,f:o}}this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{}),this.want?.(),this.want=null}volumes(e=this.vMus,t=this.vFx){if(this.vMus=e,this.vFx=t,!this.ctx)return;let n=this.ctx.currentTime;this.mus.gain.setTargetAtTime(e*e*.9,n,.05),this.fx.gain.setTargetAtTime(t*t*.95,n,.05)}mute(e){this.muted=e,this.ctx&&(this.out.gain.setTargetAtTime(+!e,this.ctx.currentTime,.04),e?setTimeout(()=>this.muted&&this.ctx.suspend(),200):this.ctx.resume().catch(()=>{}))}buf(e){let t=this.bufs.get(e);if(!t&&(t=fetch(`${this.base}music/${e}.m4a`).then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()}).then(e=>this.ctx.decodeAudioData(e)).catch(()=>(this.bufs.delete(e),null)),this.bufs.set(e,t),this.bufs.size>16)){let t=[...this.bufs.keys()].find(t=>!t.startsWith(`st-`)&&!t.startsWith(`roar`)&&!t.startsWith(this.theme+`-`)&&t!==e);t&&this.bufs.delete(t)}return t}has(e){let t=b3[this.theme]?.f.split(` `)??[];return t.includes(e)?e:e===`chip`&&t.includes(`snes`)?`snes`:e===`orch`&&t.includes(`toy`)?`toy`:t[0]}music(e,t,n){if(!this.ctx){this.want=()=>this.music(e,t,n),this.fam=y3[n];return}let r=x3[e]??e,i=b3[r];if(!i)return;r!==this.theme&&(this.stopLayers(.8),this.theme=r,this.len=i.bars*240/i.bpm,this.t0=this.ctx.currentTime+.12),this.fam=this.has(y3[n]),this.dropBoss(.6);let a=[...new Set([this.fam,...t.map(e=>this.has(y3[e]))])];(async()=>{for(let e of a)await this.layer(r,e)})(),this.apply(.25)}async layer(e,t){if(this.layers.some(e=>e.fam===t))return;let n=this.ctx,r={g:n.createGain(),src:null,fam:t};r.g.gain.value=0,r.g.connect(this.mus),this.layers.push(r);let i=await this.buf(`${e}-${t}`);if(!i||this.theme!==e||!this.layers.includes(r))return;let a=n.createBufferSource();a.buffer=i,a.loop=!0,a.loopStart=.5,a.loopEnd=Math.min(i.duration,.5+this.len),a.connect(r.g);let o=n.currentTime+.03;o<this.t0?a.start(this.t0,.5):a.start(o,.5+(o-this.t0)%this.len),r.src=a,this.apply(.3)}style(e){this.fam=this.has(y3[e]),this.ctx&&(!this.layers.some(e=>e.fam===this.fam)&&this.theme&&this.layer(this.theme,this.fam),this.apply(.16))}apply(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=this.layers.some(e=>e.fam===this.fam&&e.src);for(let r of this.layers)r.g.gain.setTargetAtTime(this.bossL?0:(n?r.fam===this.fam:r.src&&r===this.layers.find(e=>e.src))?1:0,t,e)}stopLayers(e){let t=this.ctx.currentTime;for(let n of this.layers){n.g.gain.setTargetAtTime(0,t,e/3),n.src?.stop(t+e+.2);let r=n.g;setTimeout(()=>r.disconnect(),(e+.5)*1e3)}this.layers=[]}stop(e=.8){this.want=null,this.ctx&&(this.stopLayers(e),this.theme=``,this.dropBoss(e))}warmBoss(e){this.ctx&&(this.buf(`boss-`+e),this.buf(`roar-`+e))}async boss(e){if(!this.ctx||this.bossId===e)return;this.bossId=e,this.roar(e,1);let t=await this.buf(`boss-`+e);if(!t||this.bossId!==e)return;let n=this.ctx,r=n.createGain();r.gain.value=0,r.connect(this.mus);let i=n.createBufferSource();i.buffer=t,i.loop=!0,i.loopStart=.5,i.loopEnd=.5+5760/S3[e],i.connect(r),i.start(n.currentTime+.05,.5),r.gain.setTargetAtTime(1,n.currentTime,.12),this.bossL={g:r,src:i,fam:`boss`},this.apply(.2)}bossEnd(){this.dropBoss(1.2),this.apply(.8)}dropBoss(e){this.bossId=``;let t=this.bossL;t&&this.ctx&&(this.bossL=null,t.g.gain.setTargetAtTime(0,this.ctx.currentTime,e/3),t.src?.stop(this.ctx.currentTime+e+.3))}async roar(e,t=1){let n=this.last.get(`roar`)??-9;!this.ctx||this.ctx.currentTime-n<1.6||(this.last.set(`roar`,this.ctx.currentTime),this.one(`roar-`+e,t*.9,.94+Math.random()*.12),this.duck(.55,1.3))}async sting(e,t=1){this.ctx&&(this.one(`st-`+e,t),e!==`die`&&this.duck(e===`win`?.12:.35,e===`win`?3.4:3))}async one(e,t,n=1){let r=await this.buf(e);if(!r||!this.ctx)return;let i=this.ctx.createBufferSource();i.buffer=r,i.playbackRate.value=n;let a=this.ctx.createGain();a.gain.value=t,i.connect(a).connect(this.fx),i.start()}duck(e,t){let n=this.duckG.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(e,r,.05),n.setTargetAtTime(1,r+t,.35)}ambient(e){if(!this.amb||!this.ctx)return;let t=this.ctx.currentTime,[n,r]={wind:[520,.05],water:[900,.045],lava:[170,.12],none:[400,0]}[e];this.amb.f.frequency.setTargetAtTime(n,t,.6),this.amb.g.gain.setTargetAtTime(r,t,.8)}tone(e,t,n,r,i,a=0,o=.003,s=0){let c=this.ctx,l=c.currentTime+a,u=c.createOscillator(),d=c.createGain();if(u.type=e,u.frequency.setValueAtTime(Math.max(20,t),l),u.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+o),d.gain.exponentialRampToValueAtTime(8e-4,l+r),s){let e=c.createBiquadFilter();e.type=`lowpass`,e.frequency.value=s,u.connect(e).connect(d)}else u.connect(d);d.connect(this.fx),u.start(l),u.stop(l+r+.03)}hiss(e,t,n,r,i=.8,a=0,o=.004,s=`bandpass`){let c=this.ctx,l=c.currentTime+a,u=c.createBufferSource();u.buffer=this.nz,u.loop=!0;let d=c.createBiquadFilter(),f=c.createGain();d.type=s,d.Q.value=i,d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,t),l+n),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(r,l+o),f.gain.exponentialRampToValueAtTime(8e-4,l+n),u.connect(d).connect(f).connect(this.fx),u.start(l,Math.random()*.8),u.stop(l+n+.03)}bell(e,t,n,r=0){this.tone(`sine`,e,e,t,n,r),this.tone(`sine`,e*2.76,e*2.76,t*.45,n*.35,r)}play(e,t=1){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime,r=e===`step`?.09:e===`gem`?.02:.03;if(n-(this.last.get(e)??-9)<r)return;this.last.set(e,n);let i=this.fam,a=i===`chip`,o=i===`toy`,s=i===`synth`,c=a?`square`:s?`sawtooth`:o||i===`snes`?`triangle`:`sine`,l=a?.11:s?.1:.22,u=s?3800:0;switch(e){case`jump`:this.tone(c,a?220:300,a?640:620,.16,l,0,.003,u),a||this.hiss(900,2600,.09,.07);break;case`djump`:this.tone(c,440,980,.17,l,0,.003,u),this.tone(c,660,1320,.14,l*.6,.05,.003,u),this.hiss(1500,5200,.16,.08);break;case`land`:this.tone(`sine`,150,60,.11,.24*t),this.hiss(700,240,.09,.14*t);break;case`step`:this.hiss(a?1800:520,260,.045,.06,1.2);break;case`gem`:{this.streak=n-this.streakT<1.1?Math.min(this.streak+1,15):0,this.streakT=n;let e=880*2**(([0,2,4,7,9][this.streak%5]+12*Math.floor(this.streak/5))/12);a?(this.tone(`square`,e,e,.06,.09),this.tone(`square`,e*1.5,e*1.5,.16,.09,.055)):this.bell(e,.42,.13);break}case`prism`:[0,4,7,11,12,16,19,24].forEach((e,t)=>a?this.tone(`square`,523*2**(e/12),523*2**(e/12),.12,.08,t*.055):this.bell(523*2**(e/12),.9,.12,t*.055)),this.hiss(3e3,9e3,.6,.06);break;case`check`:[0,7,12].forEach((e,t)=>this.bell(587*2**(e/12),.6,.14,t*.09));break;case`spring`:this.tone(a?`square`:`sine`,180,880,.26,a?.12:.3),this.tone(`triangle`,360,1500,.2,.09,.02);break;case`stomp`:this.tone(`square`,420,90,.14,.13,0,.002,1800),this.hiss(1800,300,.12,.2),this.bell(1320,.2,.06,.03);break;case`hurt`:this.tone(`sawtooth`,420,110,.26,.16,0,.002,1600),this.hiss(1200,300,.2,.2);break;case`block`:this.bell(300,.5,.2),this.hiss(4e3,1200,.14,.18);break;case`dash`:this.hiss(700,5200,.24,.26,.9),this.tone(c,200,900,.18,l*.7,0,.003,u||3e3);break;case`blink`:this.tone(`sine`,1600,300,.14,.18),this.tone(`sine`,300,1900,.16,.18,.09),this.hiss(5e3,900,.22,.12);break;case`pound`:this.tone(`sine`,130,34,.42,.55),this.hiss(500,80,.36,.4,.5,0,.002,`lowpass`);break;case`shield`:this.bell(392,.8,.14),this.bell(587,.8,.1,.05);break;case`cloud`:this.hiss(500,1700,.3,.2,.7),this.tone(`sine`,500,760,.2,.12);break;case`glide`:this.hiss(800,1500,.4,.09,.7,0,.12);break;case`rail`:this.hiss(3200,4600,.16,.11,6),this.tone(`sawtooth`,190,230,.12,.035,0,.02,900);break;case`boost`:this.hiss(400,6500,.4,.28,.8),this.tone(`sawtooth`,120,760,.34,.1,0,.01,2400);break;case`shift`:this.tone(`sine`,220,880,.3,.16),this.tone(`sine`,880,220,.3,.1,.02),this.hiss(900,3600,.28,.12);break;case`gate`:this.hiss(260,7e3,.62,.3,.7),[0,7,12,19].forEach((e,t)=>this.tone(c,294*2**(e/12),294*2**(e/12),.42,l*.7,.1+t*.045,.004,u||5e3));break;case`crumble`:this.hiss(420,120,.4,.22,.6);break;case`wall`:this.hiss(1400,700,.08,.13);break;case`hover`:this.tone(`sine`,1500,1700,.05,.045);break;case`click`:this.tone(`triangle`,620,940,.09,.2),this.bell(1870,.24,.05,.03);break;case`back`:this.tone(`triangle`,620,380,.11,.18);break;case`tick`:this.tone(`square`,1300,1300,.025,.035);break;case`star`:[0,4,7,12].forEach((e,n)=>this.bell(784*2**((e+t*2)/12),.8,.13,n*.05));break;case`join`:[0,5,9].forEach((e,t)=>this.bell(659*2**(e/12),.5,.13,t*.08));break;case`msg`:this.bell(988,.22,.1),this.bell(1318,.3,.1,.08);break;case`emote`:this.tone(`triangle`,500,800,.1,.14),this.tone(`triangle`,800,1100,.12,.12,.09)}}},w3=class{sx=0;sy=0;keys=new Set;pj=!1;pa=!1;ps=!1;hj=!1;ha=!1;tj=!1;ta=!1;drag=0;dragY=0;touch=!1;onPause=()=>{};onTouch=()=>{};onEmote=()=>{};enabled=!1;gp=[];stick=null;look=null;tx=0;ty=0;el;stickEl=null;knobEl=null;lefty=!1;constructor(e){this.el=e,addEventListener(`keydown`,e=>{if(e.target?.tagName===`INPUT`||e.target?.tagName===`TEXTAREA`||!this.enabled)return;let t=e.code;[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(t)&&e.preventDefault(),e.repeat||(this.mode(!1),this.keys.add(t),(t===`Space`||t===`KeyK`||t===`KeyZ`)&&(this.pj=!0,this.hj=!0),(t===`ShiftLeft`||t===`ShiftRight`||t===`KeyJ`||t===`KeyX`)&&(this.pa=!0,this.ha=!0),(t===`KeyE`||t===`KeyC`||t===`KeyL`)&&(this.ps=!0),(t===`Escape`||t===`KeyP`)&&this.onPause(),/^Digit[1-4]$/.test(t)&&this.onEmote(t[5]-1))}),addEventListener(`keyup`,e=>{let t=e.code;this.keys.delete(t),(t===`Space`||t===`KeyK`||t===`KeyZ`)&&(this.hj=!1),(t===`ShiftLeft`||t===`ShiftRight`||t===`KeyJ`||t===`KeyX`)&&(this.ha=!1)}),addEventListener(`blur`,()=>this.clear()),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{if(!this.enabled)return;t.pointerType!==`mouse`&&this.mode(!0);let n=t.clientX<innerWidth*.45;t.pointerType!==`mouse`&&n!==this.lefty&&!this.stick?(this.stick={id:t.pointerId,x:t.clientX,y:t.clientY},this.place(t.clientX,t.clientY,0,0,!0),e.setPointerCapture(t.pointerId)):this.look||(this.look={id:t.pointerId,x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,e=>{let t=this.stick;if(t&&e.pointerId===t.id){let n=e.clientX-t.x,r=e.clientY-t.y,i=Math.hypot(n,r);if(i>52){let e=52/i;i>78&&(t.x+=n*(1-78/i),t.y+=r*(1-78/i)),n*=e,r*=e}let a=Math.hypot(n,r)/52,o=a<.16?0:(a-.16)/.84/(a||1);this.tx=n/52*o,this.ty=-r/52*o,this.place(t.x,t.y,n,r,!0)}let n=this.look;n&&e.pointerId===n.id&&(this.drag+=(e.clientX-n.x)*.0062,this.dragY+=(e.clientY-n.y)*.004,n.x=e.clientX,n.y=e.clientY)});let t=e=>{this.stick?.id===e.pointerId&&(this.stick=null,this.tx=this.ty=0,this.place(0,0,0,0,!1)),this.look?.id===e.pointerId&&(this.look=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}place(e,t,n,r,i){this.stickEl&&this.knobEl&&(this.stickEl.classList.toggle(`on`,i),i?(this.stickEl.style.left=e+`px`,this.stickEl.style.top=t+`px`,this.knobEl.style.transform=`translate(${n}px,${r}px)`):(this.stickEl.style.left=this.stickEl.style.top=``,this.knobEl.style.transform=``))}mode(e){e!==this.touch&&(this.touch=e,this.onTouch(e))}bind(e,t){e.addEventListener(`pointerdown`,n=>{n.preventDefault(),n.stopPropagation();try{e.setPointerCapture(n.pointerId)}catch{}e.classList.add(`dn`),n.pointerType!==`mouse`&&this.mode(!0),t===`jump`?(this.pj=!0,this.tj=!0):t===`abil`?(this.pa=!0,this.ta=!0):this.ps=!0});let n=()=>{e.classList.remove(`dn`),t===`jump`?this.tj=!1:t===`abil`&&(this.ta=!1)};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)}clear(){this.keys.clear(),this.pj=this.pa=this.ps=this.hj=this.ha=this.tj=this.ta=!1,this.tx=this.ty=0,this.stick=this.look=null,this.place(0,0,0,0,!1)}poll(){let e=this.keys,t=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),n=(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0)-(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0),r=Math.hypot(t,n);r>1&&(t/=r,n/=r),t+=this.tx,n+=this.ty;let i=navigator.getGamepads?.().find(e=>e&&e.connected);if(i&&this.enabled){let e=i.axes,r=e=>Math.abs(e)<.2?0:e;t+=r(e[0]??0)+ +!!i.buttons[15]?.pressed-+!!i.buttons[14]?.pressed,n+=-r(e[1]??0)+ +!!i.buttons[12]?.pressed-+!!i.buttons[13]?.pressed,this.drag+=r(e[2]??0)*.045;let a=e=>!!i.buttons[e]?.pressed;a(0)&&!this.gp[0]&&(this.pj=!0),(a(2)||a(5))&&!this.gp[1]&&(this.pa=!0),a(3)&&!this.gp[2]&&(this.ps=!0),a(9)&&!this.gp[3]&&this.onPause(),this.gp=[a(0),a(2)||a(5),a(3),a(9)]}else this.gp=[];let a=Math.hypot(t,n);this.sx=a>1?t/a:t,this.sy=a>1?n/a:n}read(e){let t=Math.cos(e),n=Math.sin(e),r={mx:this.sx*t-this.sy*n,mz:-this.sx*n-this.sy*t,jump:this.hj||this.tj||!!this.gp[0],jumpP:this.pj,abil:this.ha||this.ta||!!this.gp[1],abilP:this.pa,shiftP:this.ps};return this.pj=this.pa=this.ps=!1,r}};function X(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);if(i.length&&(a.className=i.join(` `)),t&&typeof t==`object`&&!(t instanceof Node)&&!Array.isArray(t)){for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e.startsWith(`on`))a[e.toLowerCase()]=n;else if(e===`style`&&typeof n==`object`)for(let[e,t]of Object.entries(n))e.startsWith(`--`)?a.style.setProperty(e,t):a.style[e]=t;else e===`html`?a.innerHTML=n:e in a&&e!==`list`&&!e.startsWith(`aria`)?a[e]=n:a.setAttribute(e,n===!0?``:n)}}else n.unshift(t);for(let e of n.flat())(e||e===0)&&a.append(e);return a}var T3={play:`<path d="M6 3.6v16.8a1.4 1.4 0 0 0 2.1 1.2l14-8.4a1.4 1.4 0 0 0 0-2.4l-14-8.4A1.4 1.4 0 0 0 6 3.6z"/>`,map:`<path d="M3 6.2 9 3.5l6 2.7 6-2.7v14.3l-6 2.7-6-2.7-6 2.7z" opacity=".35"/><path d="M9 3.5v14.3M15 6.2v14.3M3 6.2l6-2.7 6 2.7 6-2.7v14.3l-6 2.7-6-2.7-6 2.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,friends:`<circle cx="8.5" cy="8" r="4"/><path d="M1.5 20c0-4.2 3-6.6 7-6.6s7 2.4 7 6.6z"/><circle cx="17" cy="9" r="3" opacity=".6"/><path d="M17.4 13.6c3 .1 5.1 2.200 5.100 5.400h-4.800c-.1-2.100-.9-3.900-2.300-5.200z" opacity=".6"/>`,trophy:`<path d="M7 3h10v2h4c0 4.500-1.800 7-5 7.400-.7 1.100-1.700 1.900-3 2.200V18h3.500v3h-9v-3H11v-3.400c-1.300-.3-2.300-1.100-3-2.200C4.800 12 3 9.500 3 5h4zM5.300 7c.3 1.600.9 2.700 2 3.200C7 9.200 7 8 7 7zm13.400 0H17c0 1 0 2.200-.3 3.200 1.100-.5 1.700-1.600 2-3.200z"/>`,gear:`<path fill-rule="evenodd" d="m10.300 1.800-.6 2.900-1.700.7-2.500-1.600L3 6.300l1.600 2.500-.7 1.700-2.900.6v3.500l2.900.6.7 1.700L3 19.400l2.500 2.500L8 20.300l1.700.7.6 2.900h3.500l.6-2.900 1.700-.7 2.500 1.600 2.500-2.500-1.600-2.500.7-1.700 2.900-.6v-3.500l-2.900-.6-.7-1.700 1.600-2.500-2.500-2.500L16.100 5.400l-1.700-.7-.6-2.900zM12 8.600a4.200 4.200 0 1 1 0 8.400 4.200 4.200 0 0 1 0-8.400z" transform="translate(0 -.8)"/>`,back:`<path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>`,close:`<path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/>`,pause:`<rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/>`,heart:`<path d="M12 21C5 16 2 12.500 2 8.500A5.300 5.300 0 0 1 12 6a5.300 5.300 0 0 1 10 2.500c0 4-3 7.500-10 12.500z"/>`,gem:`<path d="M12 1.500 20 12l-8 10.500L4 12z"/><path d="M12 1.500 14.500 12 12 22.500 9.500 12z" fill="#fff" opacity=".55"/>`,prism:`<path d="M12 2 22 20H2z" opacity=".35"/><path d="M12 2 22 20H2zM12 2v18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,star:`<path d="m12 1.800 3.100 6.700 7.300.9-5.400 5 1.400 7.200L12 18l-6.400 3.600L7 14.400l-5.400-5 7.300-.9z"/>`,clock:`<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.300 4.500V13l4.700 2.800 1.300-2.200-3.400-2V6.500z"/>`,copy:`<rect x="8" y="8" width="13" height="13" rx="2.500"/><path d="M5.500 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>`,share:`<path d="M14 3 22 10.500 14 18v-4.500c-6 0-9 1.800-11.500 5.500C3.300 12.500 7 8 14 7.500z"/>`,flag:`<path d="M6 21V4" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/><path d="M7 4h12l-3 4.500L19 13H7z" fill="currentColor"/>`,plus:`<path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/>`,check:`<path d="m4 12.500 5.500 5.500L20 6.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>`,trash:`<path d="M9 2h6l1 2h5v3H3V4h5zM5 9h14l-1.200 12.500a1.500 1.500 0 0 1-1.500 1.300H7.700a1.500 1.500 0 0 1-1.500-1.300z"/>`,exit:`<path d="M4 3h9v3H7v12h6v3H4z"/><path d="M10 12h10m-4.500-4.500L20 12l-4.500 4.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`,redo:`<path d="M20 12a8 8 0 1 1-2.500-5.800" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M21 2v7h-7z"/>`,crown:`<path d="m2 7 5 4 5-8 5 8 5-4-2 12H4z"/>`,lock:`<path fill-rule="evenodd" d="M7 10V7.500a5 5 0 0 1 10 0V10h1.500A1.500 1.500 0 0 1 20 11.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 20.500v-9A1.500 1.500 0 0 1 5.500 10zm2.600 0h4.800V7.500a2.400 2.400 0 0 0-4.800 0z"/>`,dice:`<path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm2 3.500a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200zm8 0a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200zm-4 4a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200zm-4 4a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200zm8 0a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200z"/>`,island:`<path d="M2 12h20l-3 3-2 5-4-2-2 4-3-5-4-1z"/><path d="M12 11V7" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="5" r="3.500" opacity=".7"/>`,jump:`<path d="M12 3 4 12h5v8h6v-8h5z"/>`,swap:`<path d="M3 8h13l-3.500-4H17l5 5.500-5 5.500h-4.500L16 11H3z" opacity=".95"/><path d="M21 14v3H8l3.500 4H7l-5-5 3-2z" opacity=".6"/>`,smile:`<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM8.500 8a1.600 1.900 0 1 0 0 3.800 1.600 1.900 0 0 0 0-3.800zm7 0a1.600 1.900 0 1 0 0 3.800 1.600 1.900 0 0 0 0-3.800zM6.500 14c.8 2.900 2.900 4.500 5.500 4.500s4.700-1.600 5.500-4.500z"/>`,wifi:`<path d="M2 9a14 14 0 0 1 20 0M5.500 13a9 9 0 0 1 13 0M9 16.800a4.300 4.300 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/><circle cx="12" cy="20.500" r="1.700"/>`,user:`<circle cx="12" cy="8" r="5"/><path d="M3 22c0-5 4-8 9-8s9 3 9 8z"/>`,phone:`<path fill-rule="evenodd" d="M7 1.500h10A2 2 0 0 1 19 3.500v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2zM7.500 5v12h9V5zM12 18.500a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z"/>`,skull:`<path fill-rule="evenodd" d="M12 2c5.500 0 9 3.500 9 8.500 0 3-1.300 5-3.500 6.200V21h-3v-2.500h-1V21h-3v-2.500h-1V21h-3v-4.300C4.300 15.500 3 13.500 3 10.500 3 5.500 6.500 2 12 2zM8.300 9a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400zm7.400 0a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400z"/>`,alaz:`<path d="M12 5C9 9 5 10 1 9c2 5 6 7 9 7l2 5 2-5c3 0 7-2 9-7-4 1-8 0-11-4z"/>`,lumi:`<path d="m12 2 6 7h-4l6 7h-5v5H9v-5H4l6-7H6z"/>`,granit:`<path d="M12 2 3 6v6c0 5 4 8.500 9 10 5-1.500 9-5 9-10V6z"/><path d="M12 6v11M7 11l5 6 5-6" fill="none" stroke="#0a2c44" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>`,volt:`<path d="M14 1 4 14h6l-2 9 11-14h-6.500z"/>`,nyx:`<path d="M15 2a10 10 0 1 0 7 15A9 9 0 0 1 15 2z"/><path d="m18 5 .9 2.300 2.300.9-2.300.9L18 11.400l-.9-2.300-2.300-.9 2.300-.9z"/>`,pofu:`<path d="M7 20a5.500 5.500 0 0 1-.7-11A6.500 6.500 0 0 1 18.600 8.500 5.800 5.800 0 0 1 18 20z"/>`},E3=(e,t=``)=>X(`i.ic`+(t?`.`+t:``),{html:`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${T3[e]??``}</svg>`}),e6=[`alaz`,`lumi`,`granit`,`volt`,`nyx`,`pofu`],t6=(e,t=``)=>X(`span.face`+(t?`.`+t:``),{style:{"--i":e6.indexOf(e)}}),n6=[`moon`,`storm`,`drill`,`scrib`,`eater`];function r6(e,t){let n=[...(document.querySelector(`.modal.on`)??document.querySelector(`.scr.on`)??document.body).querySelectorAll(`button:not([disabled]),input,a[href],[tabindex="0"]`)].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!==`hidden`);if(!n.length)return;let r=document.activeElement;if(!r||!n.includes(r)){(n.find(e=>e.dataset.first!==void 0)??n[0]).focus();return}let i=r.getBoundingClientRect(),a=i.x+i.width/2,o=i.y+i.height/2,s=null,c=1e9;for(let i of n){if(i===r)continue;let n=i.getBoundingClientRect(),l=n.x+n.width/2-a,u=n.y+n.height/2-o,d=l*e+u*t,f=Math.abs(l*t)+Math.abs(u*e);if(d<6)continue;let p=d+f*2.4;p<c&&(c=p,s=i)}s&&(s.focus(),s.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`}))}var i6=[{v:`0.2`,date:`29 Aralık 2026`,title:`Rengârenk sayfalar`,items:[`Bütün sayfalar koyu, canlı ve göz yormayan renklerde`,`Gökyüzü ve buz diyarı yeni renklerine kavuştu`,`Yerdeki diken tuzakları kalktı, koşu daha akıcı`,`Oyuncu bildirme ve engelleme geldi`,`Gizlilik ve destek bağlantıları Ayarlar’da`]},{v:`0.1`,date:`29 Aralık 2026`,title:`İlk koşu`,items:[`On diyar, her birinde değişen boyut ve çizim stili`,`Beş dev boss kovalaması; akşamları Ay Canavarı ava çıkar`,`Altı kahraman, her birinin kendi hareketi`,`Arkadaş ekle, odasına katıl, aynı dünyada koş`,`Her gün herkese aynı Günlük Karma yolu`]}],a6={alaz:{name:`Alaz`,kind:`Kartal koşucu`,abil:`Süzülüş`,how:`Havadayken zıplamayı basılı tut, peleriniyle süzül.`,lore:`Göğe en yakın köyden. Düşmekten korkmaz, çünkü hiç düşmedi.`,col:`#ffb31a`,col2:`#0fc4b4`,st:[3,5,4]},lumi:{name:`Lumi`,kind:`Prizma tilkisi`,abil:`Çift zıplama`,how:`Havadayken bir kez daha zıpla.`,lore:`Kuyruğu ışığı kırar. Karanlıkta yolu o gösterir.`,col:`#ff6fae`,col2:`#7b4dff`,st:[4,5,3]},granit:{name:`Granit`,kind:`Yosunlu golem`,abil:`Yere çakılma`,how:`Yetenek tuşuyla yere çakıl; yerdeyken kalkan aç.`,lore:`Bin yıl uyudu. Tepesindeki çiçek yüzünden uyandı.`,col:`#7de06a`,col2:`#7d8799`,st:[3,3,5]},volt:{name:`Volt`,kind:`Yaylı robot`,abil:`Atılım`,how:`Yetenek tuşuyla ileri fırla, boşlukları tek nefeste geç.`,lore:`Fabrikadan kaçtı. Geri dönmek gibi bir planı yok.`,col:`#ffd21f`,col2:`#35f0ff`,st:[5,3,3]},nyx:{name:`Nyx`,kind:`Gece ninjası`,abil:`Gölge adımı`,how:`Yetenek tuşuyla ışınlan; duvarlardan sekerek tırman.`,lore:`Ay ondan bir şey çaldı. Şimdi geri alma sırası onda.`,col:`#ff4fa3`,col2:`#6a4dff`,st:[5,4,2]},pofu:{name:`Pofu`,kind:`Bulut yetisi`,abil:`Bulut basamak`,how:`Yetenek tuşuyla havada altına bir bulut koy.`,lore:`Dağdan indi çünkü yukarıda oynayacak kimse yoktu.`,col:`#a8dcff`,col2:`#ffd0e8`,st:[3,4,5]}},o6={blok:[`#0a63a8`,`#12855a`],tugla:[`#ad4615`,`#ad7a12`],neon:[`#ad2468`,`#0b8494`],firtina:[`#0f6d92`,`#a86a1a`],kil:[`#b2452c`,`#a86a2c`],ay:[`#98301f`,`#ad611a`],eskiz:[`#17708c`,`#a07312`],kale:[`#237a3a`,`#9c6d18`],kristal:[`#0a7a86`,`#ad4674`],cekirdek:[`#ad5f0e`,`#ad3856`],ada:[`#0b7a70`,`#877312`],gunluk:[`#ad481a`,`#126ea2`]},s6={moon:`Ay Canavarı`,storm:`Kaos Fırtınası`,drill:`Çelik Çene`,scrib:`Karalama`,eater:`Prizma Yutan`},c6=`https://www.draborneagle.com/DraBornGames/DraBornRun/`,l6={gizlilik:c6+`privacy/`,kosul:c6+`terms/`,sil:c6+`account-deletion/`,destek:c6+`support/`},u6=[`Selam!`,`Beni bekle!`,`Koş koş koş!`,`Süpersin!`,`Yardım et!`,`Arkana bak!`,`Hahaha!`,`Teşekkürler!`],d6=i6,f6=`dbr.kayit`,p6=`dbr.ayar`,m6=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},h6=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},g6=[`alaz`,`lumi`,`granit`,`volt`,`nyx`,`pofu`],_6=e=>{let t={v:1,lv:{},gems:0,hero:`alaz`,cat:0};if(!e||typeof e!=`object`)return t;g6.includes(e.hero)&&(t.hero=e.hero),t.gems=Math.max(0,e.gems|0),t.cat=Math.max(0,e.cat|0);for(let[n,r]of Object.entries(e.lv??{}))r&&(_3.includes(n)||n===`ada`||n.startsWith(`gunluk-`))&&(t.lv[n]={b:Math.max(0,r.b|0),s:Math.min(3,Math.max(0,r.s|0)),p:Array.isArray(r.p)?r.p.filter(Number.isInteger).slice(0,20):[],d:Math.max(0,r.d|0),n:Math.max(0,r.n|0)});return t},Z=_6(m6(f6)),v6={mus:.8,fx:.9,q:-1,shake:!0,flash:!0,easy:!1,lefty:!1,pad:1,token:``,guest:``,seen:``,tut:!1,blok:[],...m6(p6)??{}};Array.isArray(v6.blok)||(v6.blok=[]);var y6=e=>e.replace(/^~/,``).toLocaleLowerCase(`tr`),b6=e=>v6.blok.includes(y6(e)),x6=(e,t)=>{v6.blok=v6.blok.filter(t=>t!==y6(e)),t&&(v6.blok=[...v6.blok,y6(e)].slice(-300)),C6()},S6=()=>{let e=Object.keys(Z.lv).filter(e=>e.startsWith(`gunluk-`)).sort();for(;e.length>14;)delete Z.lv[e.shift()];h6(f6,Z)},C6=()=>h6(p6,v6),w6=()=>{Z.lv={},Z.gems=0,Z.cat=0,S6()},T6=()=>_3.reduce((e,t)=>e+(Z.lv[t]?.s??0),0),E6=e=>{let t=_3.indexOf(e);return t<=0||(Z.lv[_3[t-1]]?.s??0)>0},eb=()=>_3.find(e=>!(Z.lv[e]?.s??0))??_3[_3.length-1],tb=()=>`gunluk-`+new Date().toISOString().slice(0,10),nb=e=>{let t=e/1e3,n=Math.floor(t/60);return`${n}:${(t-n*60).toFixed(2).padStart(5,`0`)}`},rb=class{el;hearts;gem;pr;clock;plate;hintEl;boss;bossT=0;names;tags=new Map;room;pad;bAb;bSh;ems;cp;hp=-1;g=-1;pn=-1;ct=0;plT=0;skin=``;onPause=()=>{};onEmote=()=>{};me;constructor(e){let t=X(`div.stick`,X(`i`));this.hearts=X(`div.hearts`,{"aria-label":`Can`},E3(`heart`),E3(`heart`),E3(`heart`)),this.gem=X(`b`,`0`),this.pr=X(`div.prs`),this.clock=X(`div.clock`,`0:00.00`),this.plate=X(`div.plate`,{"aria-live":`polite`}),this.hintEl=X(`div.hint`),this.boss=X(`div.bossbar`,X(`i.bface`),X(`div`,X(`b`,``),X(`div.bt`,X(`i`)))),this.names=X(`div.names`),this.room=X(`div.hroom`),this.cp=X(`div.cp`,`Kontrol noktası`);let n=X(`button.tb.j`,{"aria-label":`Zıpla`,tabIndex:-1},E3(`jump`));this.bAb=X(`button.tb.a`,{"aria-label":`Yetenek`,tabIndex:-1}),this.bSh=X(`button.tb.s`,{"aria-label":`Boyut değiştir`,tabIndex:-1},E3(`swap`),X(`span`,`2D/3D`)),e.bind(n,`jump`),e.bind(this.bAb,`abil`),e.bind(this.bSh,`shift`),e.stickEl=t,e.knobEl=t.firstChild,this.pad=X(`div.pad`,t,n,this.bAb,this.bSh),this.ems=X(`div.ems`,u6.map((e,t)=>X(`button`,{onclick:()=>{this.ems.classList.remove(`on`),this.onEmote(t)}},e)));let r=X(`button.ib`,{"aria-label":`Hızlı mesaj`,tabIndex:-1,onclick:()=>this.ems.classList.toggle(`on`)},E3(`smile`)),i=X(`button.ib`,{"aria-label":`Duraklat`,tabIndex:-1,onclick:()=>this.onPause()},E3(`pause`)),a=X(`div.tag.me`,X(`q`));this.names.append(a),this.me={e:a,t:0},this.el=X(`div.hud`,this.names,X(`div.tl`,this.hearts,X(`div.cnt`,E3(`gem`),this.gem),this.pr),X(`div.tc`,this.clock,this.boss),X(`div.tr`,this.room,r,i),this.ems,this.plate,this.cp,this.hintEl,this.pad)}show(e){this.el.classList.toggle(`on`,e),e||(this.ems.classList.remove(`on`),this.danger(0))}level(e,t){this.hp=this.g=this.pn=-1,this.pr.replaceChildren(...Array.from({length:e.open?0:e.prisms},()=>E3(`prism`))),this.clock.style.display=e.open?`none`:``,this.bAb.replaceChildren(E3(t)),this.bAb.style.setProperty(`--hc`,a6[t].col),this.hintEl.classList.remove(`on`),this.boss.classList.remove(`on`)}hero(e){this.bAb.replaceChildren(E3(e)),this.bAb.style.setProperty(`--hc`,a6[e].col)}seg(e,t,n){let r=g0[e.style],i=document.documentElement;this.skin!==r.ui&&(i.classList.remove(`ui-`+this.skin),this.skin=r.ui,i.classList.add(`ui-`+this.skin)),this.bSh.classList.toggle(`on`,n||t),this.bSh.lastChild.textContent=t?`Stil`:`2D/3D`,this.pop(X(`b`,r.name),X(`span`,X(`em`,t?`Açık dünya`:x0[e.dim]),t?r.tag:e.name))}pop(...e){clearTimeout(this.plT),this.plate.classList.remove(`on`),this.plate.offsetWidth,this.plate.replaceChildren(...e),this.plate.classList.add(`on`),this.plT=setTimeout(()=>this.plate.classList.remove(`on`),2600)}check(){this.cp.classList.remove(`on`),this.cp.offsetWidth,this.cp.classList.add(`on`)}hint(e){if(e){let t=document.documentElement.classList.contains(`touch`);this.hintEl.textContent=e.replace(/\{([^|}]*)\|([^}]*)\}/g,(e,n,r)=>t?r:n)}this.hintEl.classList.toggle(`on`,!!e)}bossOn(e){this.boss.classList.toggle(`on`,!!e),e&&(this.boss.firstChild.style.setProperty(`--i`,String(n6.indexOf(e))),this.boss.querySelector(`b`).textContent=s6[e]??``)}danger(e){this.bossT+=(e-this.bossT)*.2,this.boss.style.setProperty(`--v`,e.toFixed(3)),this.el.classList.toggle(`dng`,e>.55)}bubble(e,t){let n=e.querySelector(`q`);n.textContent=u6[t]??``,e.classList.remove(`say`),e.offsetWidth,e.classList.add(`say`)}say(e,t){if(e===null){this.bubble(this.me.e,t),this.me.t=2.6;return}let n=this.tags.get(e);n&&(this.bubble(n.e,t),n.t=2.6)}frame(e,t){let n=e.p;if(!n||!e.lv)return;n.hp!==this.hp&&([...this.hearts.children].forEach((e,t)=>e.classList.toggle(`off`,t>=n.hp)),this.hp>n.hp&&(this.hearts.classList.remove(`hit`),this.hearts.offsetWidth,this.hearts.classList.add(`hit`)),this.hp=n.hp);let r=0,i=0,a=e.sim.got;if(a.size!==this.g+this.pn){for(let t of a)e.w.byId.get(t).k===`gem`?r++:i++;if(r!==this.g&&(this.gem.textContent=`${r}`,this.g>=0)){let e=this.gem.parentElement;e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}[...this.pr.children].forEach((e,t)=>e.classList.toggle(`got`,t<i)),this.g=r,this.pn=i}(this.ct-=t)<0&&(this.ct=.06,this.clock.textContent=nb(e.clock*1e3)),this.bAb.style.setProperty(`--cd`,String(Math.min(1,Math.max(0,n.cd/1.2))));let o=innerWidth,s=innerHeight;if(this.me.t>0){this.me.t-=t;let n=e.hero.root.position.clone();n.y+=2.2,n.project(e.E.cam),this.me.e.style.transform=`translate(${(n.x+1)/2*o}px,${(1-n.y)/2*s}px)`,this.me.t<=0&&this.me.e.classList.remove(`say`)}for(let[n,r]of e.remotes){let e=this.tags.get(n);if(!e){let t=X(`div.tag`,X(`q`),X(`b`,r.name));t.style.setProperty(`--hc`,a6[r.hero].col),this.names.append(t),e={e:t,b:t,t:0},this.tags.set(n,e)}let i=r.on&&!r.dead&&Math.abs(r.sx)<1.02&&Math.abs(r.sy)<1.02;e.e.classList.toggle(`on`,i),i&&(e.e.style.transform=`translate(${(r.sx+1)/2*o}px,${(1-r.sy)/2*s}px)`),e.t>0&&(e.t-=t)<=0&&e.e.classList.remove(`say`)}for(let[t,n]of this.tags)e.remotes.has(t)||(n.e.remove(),this.tags.delete(t))}},ib=new URL(`logo-DpomGxs_.webp`,import.meta.url).href,ab=[`premium`,`brick`,`bit8`,`clay`,`neon`,`hand`,`lowpoly`,`highpoly`],ob=[0,1,6,2,3,4,7,5,1,0],sb={premium:0,brick:1,blocky:0,micro:0,bit8:2,bit16:2,retro:6,hdpixel:2,clay:3,iso:3,neon:4,hand:5,ink:5,origami:6,lowpoly:6,highpoly:7,cine:7},cb=class{el;L=[];T=0;n=0;constructor(e=``){let t=e=>{let t=X(`span.lt`,{style:{"--c":e,"--r":ob[e],"--d":e}});return t.addEventListener(`pointerdown`,()=>this.flip(e,(Number(t.style.getPropertyValue(`--r`))+1)%ab.length)),this.L.push(t),t},n=X(`span.w1`,[0,1,2,3,4,5,6].map(t)),r=X(`span.w2`,[7,8,9].map(t));this.el=X(`div.logo`+(e?`.`+e:``),{role:`img`,"aria-label":`DraBornRun`,style:{"--sheet":`url(${ib})`}},n,r)}flip(e,t){let n=this.L[e];Number(n.style.getPropertyValue(`--r`))!==t&&(n.classList.remove(`fl`),n.offsetWidth,n.classList.add(`fl`),setTimeout(()=>n.style.setProperty(`--r`,String(t)),150))}wave(e){clearTimeout(this.T);let t=sb[e]??0,n=++this.n;this.L.forEach((e,r)=>setTimeout(()=>n===this.n&&this.flip(r,t),r*45)),this.T=setTimeout(()=>this.mix(),2600)}mix(){let e=this.n;this.L.forEach((t,n)=>setTimeout(()=>e===this.n&&this.flip(n,ob[n]),n*60))}stop(){clearTimeout(this.T),this.n++}},lb=`https://draborn-run.draborneagle.workers.dev`,ub=lb.replace(`http`,`ws`),db=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,fb=class extends Error{code;constructor(e,t){super(e),this.code=t}},Q=new class{me=null;fr={list:[],inc:[],out:[]};hooks;code=``;id=0;hostId=0;lv=``;at=0;pub=!1;mates=new Map;up=!1;ping=0;hub=null;rm=null;hubTry=0;off=0;best=1e9;bs=null;tick=0;want=0;hubT=0;lastS=0;retry=0;quiet=!1;get token(){return v6.token}get inRoom(){return!!this.id}get group(){return this.mates.size>0}async api(e,t,n=9e3){let r=new AbortController,i=setTimeout(()=>r.abort(),n);try{let n=await fetch(lb+`/api/`+e,{method:t?`POST`:`GET`,headers:{...this.token?{authorization:`Bearer `+this.token}:{},...t?{"content-type":`application/json`}:{}},body:t?JSON.stringify(t):void 0,signal:r.signal}),i=await n.json().catch(()=>null);if(!n.ok||!i)throw new fb(i?.err??`Sunucu yanıt vermedi. Biraz sonra tekrar dene.`,n.status);return this.up=!0,i}catch(e){throw e instanceof fb?e:(this.up=!1,new fb(`Sunucuya ulaşılamadı. İnternetini kontrol et.`,0))}finally{clearTimeout(i)}}login(e){v6.token=e.token,C6(),this.me=e.me,this.openHub()}async register(e,t,n){let r=await this.api(`register`,{nick:e,pass:t,hero:n});return this.login(r),r.rec}async signIn(e,t){this.login(await this.api(`login`,{nick:e,pass:t}))}async recover(e,t,n){let r=await this.api(`recover`,{nick:e,code:t,pass:n});return this.login(r),r.rec}async resume(){if(!this.token)return!1;try{let e=await this.api(`me`,void 0,6e3);return this.me=e.me,this.fr=e.fr,this.openHub(),!0}catch(e){return e.code===401?(v6.token=``,C6(),!1):null}}async logout(){try{await this.api(`logout`,{})}catch{}this.forget()}forget(){v6.token=``,C6(),this.me=null,this.fr={list:[],inc:[],out:[]},clearTimeout(this.hubT);let e=this.hub;this.hub=null,e?.close()}async friend(e,t){let n=await this.api(`friend`,{op:e,nick:t});return this.fr=n.fr,this.hooks.friends(),n.msg}invite(e){this.hub?.readyState===1&&this.hub.send(JSON.stringify({k:`inv`,nick:e}))}openHub(){if(!this.token||this.hub)return;let e=new WebSocket(ub+`/ws/hub`,[`dbr`,this.token]);this.hub=e,e.onopen=()=>{this.hubTry=0,this.state()},e.onmessage=e=>{if(e.data===`pong`)return;let t=JSON.parse(e.data);if(t.k===`friends`)this.fr={list:t.list,inc:t.inc,out:t.out},this.hooks.friends();else if(t.k===`off`){let e=this.fr.list.find(e=>e.nick===t.nick);e&&(e.on=!1,e.room=e.lv=null,this.hooks.friends())}else t.k===`note`?this.hooks.note(t.m):t.k===`inv`&&this.hooks.invite(t.from,t.room,t.lv)},e.onclose=t=>{this.hub===e&&(this.hub=null,t.code!==4001&&this.token&&(this.hubT=setTimeout(()=>this.openHub(),Math.min(3e4,1500*2**this.hubTry++))))}}state(){this.hub?.readyState===1&&this.hub.send(JSON.stringify({k:`st`,room:this.id?this.code:null,lv:this.id?this.lv:null}))}url(e,t){return`${ub}/ws/room/${e}?`+new URLSearchParams(t)}enter(e){this.leave(!0);let t=++this.want,n=(e.code??[...crypto.getRandomValues(new Uint8Array(5))].map(e=>db[e%31]).join(``)).toUpperCase(),r=new WebSocket(this.url(n,{h:e.hero,n:v6.guest||`Misafir`,...e.create?{new:`1`,lv:e.lv??`ada`,pub:e.pub?`1`:`0`}:{}}),[`dbr`,this.token||`misafir`]);return new Promise((i,a)=>{let o=!1,s=e=>{o||(o=!0,a(Error(e)))},c=setTimeout(()=>{s(`Oda yanıt vermedi.`),r.close()},9e3);r.onmessage=e=>{if(t!==this.want){r.close();return}if(e.data===`pong`)return;let n=JSON.parse(e.data);if(Array.isArray(n))n[0]===`p`?this.hooks.pos(n[1],{t:n[2],x:n[3],y:n[4],z:n[5],vx:n[6],vy:n[7],vz:n[8],yaw:n[9],fl:n[10]}):n[0]===`b`&&(this.bs={x:n[1],on:!!n[2],c:n[3]});else switch(n.k){case`room`:clearTimeout(c),o=!0,this.rm=r,this.up=!0,this.id=n.id,this.code=n.code,this.hostId=n.host,this.lv=n.lv,this.at=n.at,this.pub=n.pub,this.off=n.now-performance.now(),this.best=400,this.mates.clear();for(let e of n.ps)this.mates.set(e.id,e);this.retry=0,[0,400,900,1600,2600].forEach(e=>setTimeout(()=>this.sync(),e)),this.state(),this.hooks.room(),i();break;case`t`:{let e=performance.now(),t=e-n.c;t<this.best*1.15&&(this.best=Math.min(this.best,t),this.off=n.s+t/2-e),this.ping=t;break}case`in`:this.mates.set(n.p.id,n.p),this.hooks.mate(`in`,n.p),this.hooks.room();break;case`out`:{let e=this.mates.get(n.id);this.mates.delete(n.id),this.hostId=n.host,this.bs=null,e&&this.hooks.mate(`out`,e),this.hooks.room();break}case`start`:this.lv=n.lv,this.at=n.at,this.bs=null,this.state(),this.hooks.start(n.lv,!1),this.hooks.room();break;case`hero`:{let e=this.mates.get(n.id);e&&(e.hero=n.h,this.hooks.hero(n.id,n.h));break}case`em`:this.hooks.emote(n.id,n.n);break;case`fin`:this.hooks.fin(n.id,n.ms,n.st);break;case`want`:this.hooks.want(n.id,n.lv);break;case`pub`:this.pub=n.v,this.hooks.room();break;case`bye`:this.quiet=!0,this.drop(),this.hooks.left(n.m)}},r.onclose=i=>{if(clearTimeout(c),s({4404:`Bu oda artık yok.`,4403:`Oda dolu.`,4409:`Kod dolu, tekrar dene.`}[i.code]??`Odaya bağlanılamadı.`),this.rm!==r||(this.drop(),this.quiet))return;let a=()=>{t!==this.want||this.id||(this.retry++>5?this.hooks.left(`Oda bağlantısı koptu.`):this.enterAgain({...e,code:n,create:this.retry>1&&!!e.create,lv:this.lv||e.lv}).catch(()=>setTimeout(a,1500*this.retry)))};setTimeout(a,700),this.hooks.room()}})}async enterAgain(e){let t=this.retry,n=this.lv;await this.enter(e),this.retry=t,this.lv!==n&&this.hooks.start(this.lv,!0)}drop(){this.rm=null,this.id=0,this.bs=null;let e=[...this.mates.values()];this.mates.clear(),e.forEach(e=>this.hooks.mate(`out`,e)),this.state()}leave(e=!1){this.want++;let t=this.rm;this.quiet=!1,t&&(this.drop(),t.close(1e3)),e||this.hooks.room()}send(e){this.rm?.readyState===1&&this.rm.send(JSON.stringify(e))}sync(){this.send({k:`t`,c:performance.now()})}start(e){this.send({k:`start`,lv:e})}ask(e){this.send({k:`want`,lv:e})}setHero(e){this.send({k:`hero`,h:e})}emote(e){this.send({k:`em`,n:e})}fin(e,t){this.send({k:`fin`,ms:Math.round(e),st:t})}setPub(e){this.send({k:`pub`,v:e})}kick(e){this.send({k:`kick`,id:e})}time(){return this.id?Math.max(0,(performance.now()+this.off-this.at)/1e3):null}host(){return!this.id||this.id===this.hostId}boss(){return this.bs}sendBoss(e,t,n){this.group&&this.send([`b`,+e.toFixed(2),+!!t,n])}pump(e){let t=performance.now();if(t-this.tick>2e4){this.tick=t;for(let e of[this.hub,this.rm])e?.readyState===1&&e.send(`ping`);this.sync()}if(e&&this.group&&t-this.lastS>82){this.lastS=t;let n=e=>Math.round(e*100)/100;this.send([`p`,Math.round(e.t*1e3)/1e3,n(e.x),n(e.y),n(e.z),n(e.vx),n(e.vy),n(e.vz),n(e.yaw),e.fl])}}},pb=new URL(`bosses-DIWedzUD.webp`,import.meta.url).href,mb=window.DBR,hb=`261229.1524`;window.__mark=`__DBR_BUILD:261229.1524__`;var gb=e=>(e/1048576).toFixed(1).replace(`.`,`,`)+` MB`,_b=class{el;logo=new cb(`big`);bar;msg;sub;pct;go;news;srv;p=0;raf=0;goal=0;onGo=()=>{};constructor(){this.bar=X(`div.patch`),this.msg=X(`b`,`Kapılar açılıyor`),this.sub=X(`span`,``),this.pct=X(`span.pct`,`%0`),this.go=X(`button.pf.go`,{disabled:!0,"data-first":``,onclick:()=>this.onGo()},X(`span`,`Oyna`)),this.news=X(`div.news`),this.srv=X(`div.srv`,X(`i.dot`),X(`span`,`Sunucu aranıyor`));let e=[E0,sv,av,T0,ov,w0].map((e,t)=>X(`div.strip`,{style:{"--n":t}},X(`i`,{style:{backgroundImage:`url(${e})`}})));this.el=X(`section.scr.launch`,X(`div.strips`,{"aria-hidden":`true`},e),X(`div.lmoon`,{"aria-hidden":`true`,style:{backgroundImage:`url(${pb})`}}),X(`div.lcast`,{"aria-hidden":`true`},[`granit`,`lumi`,`alaz`,`nyx`,`volt`,`pofu`].map(e=>t6(e,`full`))),X(`div.lshade`),this.logo.el,this.news,X(`div.dock`,this.srv,X(`div.pwrap`,X(`div.pinfo`,this.msg,this.sub),X(`div.track`,{role:`progressbar`,"aria-label":`Yükleme`},this.bar,t6(`alaz`,`full`),X(`i.flag`)),this.pct),this.go),X(`div.lver`,`Sürüm 0.2, yapı ${hb}`)),this.paper(d6[0].title,`Sürüm ${d6[0].v}`,d6[0].items)}paper(e,t,n){this.news.replaceChildren(X(`h2`,e),X(`small`,t),X(`ul`,n.map(e=>X(`li`,e))))}set(e,t,n=``){if(this.goal=Math.max(this.goal,e),t&&(this.msg.textContent=t,this.sub.textContent=n),!this.raf){let e=()=>{this.p+=(this.goal-this.p)*.12,this.goal-this.p<.002&&(this.p=this.goal),this.el.style.setProperty(`--p`,String(this.p)),this.pct.textContent=`%`+Math.round(this.p*100),this.raf=this.p<this.goal?requestAnimationFrame(e):0};this.raf=requestAnimationFrame(e)}}rewind(){this.goal=this.p=0}async status(){try{let e=await Q.api(`status`,void 0,7e3);this.srv.className=`srv ok`,this.srv.lastChild.textContent=e.online>0?`Sunucu açık, ${e.online} kişi çevrimiçi`:`Sunucu açık`}catch{this.srv.className=`srv no`,this.srv.lastChild.textContent=`Sunucu kapalı, tek başına oynanır`}}async update(){if(this.set(.06,`Sürüm denetleniyor`),mb)return new Promise(e=>{let t=!1,n=n=>{t||(t=!0,e(n))},r=setTimeout(()=>n(!1),12e3);window.dbrUpdate=e=>{if(e.notes?.length&&this.paper(`Yeni yama`,`Sürüm ${e.v}`,e.notes),e.k===`none`||e.k===`err`)clearTimeout(r),e.k===`err`&&e.m&&this.set(.1,e.m),n(!1);else if(e.k===`get`)clearTimeout(r),e.got||this.rewind(),this.el.classList.add(`upd`),this.set((e.got??0)/(e.all||1)*.96,`Yama indiriliyor`,`${gb(e.got??0)} / ${gb(e.all??0)}`);else if(e.k===`verify`)this.set(.98,`Dosyalar doğrulanıyor`);else if(e.k===`done`)this.set(1,`Yama kuruldu`,`Yeniden açılıyor`),clearTimeout(r),setTimeout(()=>location.reload(),700),t=!0;else if(e.k===`apk`){clearTimeout(r),this.set(1,`Yeni uygulama hazır`,`Kurmak için dokun`),this.go.disabled=!1,this.go.firstChild.textContent=`Kur`;let e=this.onGo;this.onGo=()=>{mb.install(),this.go.firstChild.textContent=`Oyna`,this.onGo=e,n(!1)}}},mb.check()});try{let e=new AbortController;setTimeout(()=>e.abort(),4e3);let t=await fetch(`version.json?t=`+Date.now(),{cache:`no-store`,signal:e.signal});if(t.ok){let e=await t.json();if(e.build&&e.build!==`261229.1524`&&sessionStorage.getItem(`dbr.y`)!==e.build){sessionStorage.setItem(`dbr.y`,e.build),this.set(.9,`Yeni sürüm bulundu`,`Yeniden açılıyor`),await new Promise(e=>setTimeout(e,700));let t=new URL(location.href);return t.searchParams.set(`y`,e.build),location.replace(t),!0}}}catch{}return!1}ready(){this.set(1,`Hazır`,`Koşu seni bekliyor`),this.go.disabled=!1,this.el.classList.add(`rdy`),this.go.focus({preventScroll:!0}),mb?.ready()}bye(){this.logo.stop(),this.el.classList.add(`out`),setTimeout(()=>this.el.remove(),900),C3.sting(`logo`)}},vb=new URL(`heroes-Ba2qOFCM.webp`,import.meta.url).href,yb=Object.assign({"../art/lv-ada.webp":w0,"../art/lv-ay.webp":T0,"../art/lv-blok.webp":E0,"../art/lv-cekirdek.webp":ev,"../art/lv-eskiz.webp":tv,"../art/lv-firtina.webp":nv,"../art/lv-gunluk.webp":rv,"../art/lv-kale.webp":iv,"../art/lv-kil.webp":av,"../art/lv-kristal.webp":ov,"../art/lv-neon.webp":sv,"../art/lv-tugla.webp":cv}),bb=e=>yb[`../art/lv-${e.startsWith(`gunluk`)?`gunluk`:e}.webp`],xb=`https://www.draborneagle.com/DraBornGames/DraBornRun/`,Sb=(e,t)=>C3.play(e,t),$=(e,t,n={})=>X(`button.pf`+(n.cls?`.`+n.cls:``),{onclick:t,disabled:n.off,"data-first":n.first?``:void 0,"aria-label":n.title},n.ic&&E3(n.ic),e&&X(`span`,e)),Cb=e=>new Promise(t=>{let n=new Image;n.onload=n.onerror=()=>t(),n.src=e}),wb=class{E;G;M;C;hud;ui;cur=null;stack=[];logo=new cb;state=`boot`;job=0;toasts=X(`div.toasts`,{"aria-live":`polite`});modalEl=null;last=null;fins=[];cloudT=0;pads=[];padAx=0;now;roomBar=X(`div.roombar`);refresh=null;code=``;wantT=0;constructor(e,t){this.E=e,this.ui=document.getElementById(`ui`),document.documentElement.style.setProperty(`--faces`,`url(${vb})`),document.documentElement.style.setProperty(`--bosses`,`url(${pb})`),this.C=new w3(t),this.G=new u3(e,this.C),this.M=new m3(this.G),this.hud=new rb(this.C),this.ui.append(this.hud.el,this.roomBar,this.toasts),this.G.net=Q,this.G.setHero(Z.hero),this.C.onTouch=e=>document.documentElement.classList.toggle(`touch`,e),this.C.onPause=()=>this.pause(),this.C.onEmote=e=>this.emote(e),this.hud.onPause=()=>this.pause(),this.hud.onEmote=e=>this.emote(e),matchMedia(`(pointer:coarse)`).matches&&(this.C.touch=!0,document.documentElement.classList.add(`touch`)),this.M.onSeg=e=>{this.state===`menu`&&(this.cur?.classList.contains(`home`)&&this.logo.wave(e),this.nowStyle(e),C3.style(e))},this.apply(),this.wire(),this.keys(),addEventListener(`click`,e=>{let t=e.target.closest?.(`button`);t&&!t.classList.contains(`tb`)&&Sb(t.dataset.s===`b`?`back`:`click`)}),document.addEventListener(`visibilitychange`,()=>{C3.mute(document.hidden),document.hidden&&this.state===`play`&&!Q.group&&this.pause()}),window.dbrBack=()=>this.back(),this.code=(new URLSearchParams(location.search).get(`oda`)??``).toUpperCase().replace(/[^A-Z2-9]/g,``).slice(0,5)}apply(){C3.volumes(v6.mus,v6.fx),this.G.easy=v6.easy?.86:1,this.E.shakeK=+!!v6.shake,this.E.flashK=v6.flash?1:.15,this.C.lefty=v6.lefty,document.documentElement.classList.toggle(`lefty`,v6.lefty),document.documentElement.style.setProperty(`--pad`,String(v6.pad))}open(e,t=null){let n=this.cur;n&&(n.classList.remove(`on`),setTimeout(()=>n.remove(),260)),this.cur=e,this.refresh=t,e&&(this.ui.insertBefore(e,this.toasts),requestAnimationFrame(()=>{e.classList.add(`on`),this.C.touch||e.querySelector(`[data-first]`)?.focus({preventScroll:!0})})),this.roomBar.classList.toggle(`on`,Q.group&&this.state===`menu`)}go(e){this.stack.push(e),e()}back(){this.modalEl?this.closeModal():this.state===`play`?this.pause():this.state===`pause`?this.resume():this.state===`end`?this.menu():this.state===`menu`&&(this.stack.length>1?(this.stack.pop(),Sb(`back`),this.stack[this.stack.length-1]()):mb?.exit?.())}toast(e,t,n=3800){let r=X(`div.toast`,X(`span`,e),t&&X(`button.pf.mini`,{onclick:()=>{t[1](),r.remove()}},t[0]));for(this.toasts.append(r);this.toasts.children.length>3;)this.toasts.firstChild.remove();return setTimeout(()=>{r.classList.add(`bye`),setTimeout(()=>r.remove(),300)},n),r}modal(e,t,n){this.closeModal();let r=X(`div.modal`,{role:`dialog`,"aria-modal":`true`,"aria-label":e},X(`div.box`,X(`h2`,e),...t.map(e=>typeof e==`string`?X(`p`,e):e),X(`div.acts`,n)));return this.modalEl=r,this.ui.append(r),requestAnimationFrame(()=>{r.classList.add(`on`),r.querySelector(`input,button`)?.focus({preventScroll:!0})}),r}closeModal(){let e=this.modalEl;this.modalEl=null,e&&(e.classList.remove(`on`),setTimeout(()=>e.remove(),200))}sheet(e,t,...n){return X(`section.scr.sheet.`+t,X(`div.pan`,X(`header`,X(`button.ib`,{"aria-label":`Geri`,"data-s":`b`,onclick:()=>this.back()},E3(`back`)),X(`h1`,e)),X(`div.body`,n)))}ext(e,t,n=`lnk`){return X(`a.`+n,{href:t,target:`_blank`,rel:`noopener`},e)}async run(e,t,n){e.disabled=!0,e.classList.add(`wait`),t&&(t.textContent=``);try{await n()}catch(e){let n=e.message;t?t.textContent=n:this.toast(n),Sb(`hurt`)}e.disabled=!1,e.classList.remove(`wait`)}async boot(e){await this.M.load(t=>e(t,`Diyarlar kuruluyor`)),await Promise.all([Cb(vb),Cb(pb)]),this.state=`menu`}async enter(){C3.unlock(),C3.music(`menu`,[`premium`,`bit8`,`clay`,`neon`],this.G.view.style),this.C.touch&&!mb&&document.documentElement.requestFullscreen?.().catch(()=>{}),Q.me&&this.synced(),Q.me||v6.guest||v6.token&&!Q.me?this.home():this.gate(),this.code&&(Q.me||v6.guest)&&this.byLink()}byLink(){let e=this.code;this.code=``,e.length===5&&this.join(e)}synced(){Q.me&&(function(e){let t=_6(e);Z.gems=Math.max(Z.gems,t.gems),Z.cat=Math.max(Z.cat,t.cat);for(let[e,n]of Object.entries(t.lv)){let t=Z.lv[e];t?(t.b=t.b&&n.b?Math.min(t.b,n.b):t.b||n.b,t.s=Math.max(t.s,n.s),t.p=[...new Set([...t.p,...n.p])],t.d=Math.max(t.d,n.d),t.n=Math.max(t.n,n.n)):Z.lv[e]=n}S6()}(Q.me.data),this.cloud())}cloud(){Q.me&&(clearTimeout(this.cloudT),this.cloudT=setTimeout(()=>Q.api(`save`,{data:Z,hero:Z.hero,stars:T6()}).catch(()=>{}),1500))}nowStyle(e){if(!this.now)return;let t=g0[e];this.now.replaceChildren(X(`b`,t.name),X(`span`,t.tag))}gate(e=`up`){this.M.side=0,this.stack=[()=>this.gate(e)];let t=Z.hero,n=X(`p.err`,{role:`alert`}),r=X(`input`,{id:`g1`,name:`username`,maxLength:16,autocomplete:`username`,autocapitalize:`off`,spellcheck:!1,placeholder:`Takma ad`}),i=X(`input`,{id:`g2`,name:`password`,type:`password`,maxLength:72,autocomplete:e===`in`?`current-password`:`new-password`,placeholder:e===`rec`?`Yeni şifre`:`Şifre`}),a=X(`input`,{id:`g3`,maxLength:14,autocapitalize:`characters`,placeholder:`Kurtarma kodu`}),o=X(`div.picks`,e6.map(e=>X(`button`,{type:`button`,"aria-label":a6[e].name,className:e===t?`on`:``,onclick:n=>{t=e,o.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===n.currentTarget))}},t6(e)))),s=$({up:`Hesabı oluştur`,in:`Giriş yap`,rec:`Şifreyi yenile`}[e],()=>{},{cls:`gold`});s.type=`submit`;let c=async n=>{Z.hero=e===`up`?t:Q.me.hero,this.G.setHero(Z.hero),this.synced(),S6(),Sb(`join`),this.home(),n&&this.recShow(n),this.code&&this.byLink()},l=X(`form`,{onsubmit:o=>{o.preventDefault(),this.run(s,n,async()=>{let n=r.value.trim(),o=i.value;e===`up`?await c(await Q.register(n,o,t)):e===`in`?(await Q.signIn(n,o),await c(null)):await c(await Q.recover(n,a.value,o))})}},X(`label`,{htmlFor:`g1`},`Takma ad`),r,e===`rec`&&[X(`label`,{htmlFor:`g3`},`Kurtarma kodu`),a],X(`label`,{htmlFor:`g2`},e===`rec`?`Yeni şifre`:`Şifre`),i,e===`up`&&[X(`label`,`Kahramanın`),o],n,s,e===`up`&&X(`p.onay`,`Hesap oluşturarak `,this.ext(`kullanım koşullarını`,l6.kosul,`ic-bag`),` kabul edersin. Verilerin `,this.ext(`gizlilik politikasında`,l6.gizlilik,`ic-bag`),` anlatıldığı gibi işlenir.`)),u=(t,n)=>X(`button`,{className:t===e?`on`:``,"aria-pressed":String(t===e),onclick:()=>t!==e&&this.gate(t)},n);this.open(X(`section.scr.gate`,new cb().el,X(`div.card`,X(`div.tabs`,u(`up`,`Kayıt ol`),u(`in`,`Giriş yap`)),l,X(`div.alt`,e===`in`&&X(`button.lnk`,{onclick:()=>this.gate(`rec`)},`Şifremi unuttum`),X(`button.lnk`,{onclick:()=>this.guest()},`Kayıtsız oyna`)))))}guest(){v6.guest||(v6.guest=`Koşucu`+Math.floor(100+Math.random()*900),C6()),this.home(),this.code&&this.byLink()}recShow(e){this.modal(`Kurtarma kodun`,[`Şifreni unutursan hesabını yalnızca bu kod geri getirir. Bir yere yaz ya da kopyala.`,X(`div.bigcode`,e)],[$(`Kopyala`,()=>{this.copy(e)},{ic:`copy`}),$(`Yazdım`,()=>this.closeModal(),{cls:`gold`})])}copy(e){navigator.clipboard?.writeText(e).then(()=>this.toast(`Kopyalandı.`),()=>this.toast(`Kopyalanamadı. Elle yaz.`))??this.toast(`Kopyalanamadı. Elle yaz.`)}home(){this.stack=[()=>this.home()],this.state=`menu`,this.M.mode=`run`,this.M.side=1;let e=eb(),t=v3(e),n=Q.fr.inc.length,r=Q.fr.list.filter(e=>e.on).length;this.now=X(`div.now`);let i=Q.me?X(`button.acc`,{onclick:()=>this.go(()=>this.account())},t6(Z.hero),X(`span`,X(`b`,Q.me.nick),X(`small`,E3(`star`),`${T6()} yıldız`))):X(`button.acc`,{onclick:()=>this.gate(`up`)},t6(Z.hero),X(`span`,X(`b`,v6.guest||`Misafir`),X(`small`,`Kayıt ol, arkadaş ekle`)));this.open(X(`section.scr.home`,this.logo.el,X(`div.chips`,i,X(`button.ib`,{"aria-label":`Sıralama`,onclick:()=>this.go(()=>this.board(e))},E3(`trophy`)),X(`button.ib`,{"aria-label":`Ayarlar`,onclick:()=>this.go(()=>this.settings())},E3(`gear`))),X(`nav`,$(``,()=>this.goLevel(e),{cls:`play`,first:!0,title:`Koş, bölüm ${t.n}, ${t.name}`}),X(`div.row`,$(`Prizma Adası`,()=>this.goLevel(`ada`),{ic:`island`,cls:`mint`}),$(`Bölümler`,()=>this.go(()=>this.levels()),{ic:`map`,cls:`pink`})),X(`div.row`,$(`Birlikte oyna`,()=>this.go(()=>this.friends()),{ic:`friends`,cls:`blue`}),$(`Kahraman`,()=>this.go(()=>this.heroes()),{ic:Z.hero,cls:`org`}))),this.now),()=>this.home()),this.cur.querySelector(`.play`).append(E3(`play`),X(`span`,X(`b`,Z.lv[e]?.s?`Yeniden koş`:T6()?`Devam et`:`Koşuya başla`),X(`small`,`${t.n}. ${t.name}`)));let a=this.cur.querySelector(`.blue`);(n||r)&&a.append(X(`em.bdg`+(n?`.hot`:``),String(n||r))),this.M.on&&this.nowStyle(this.G.view.style)}levels(e=this.last?.id&&_3.includes(this.last.id)?this.last.id:eb()){let t=X(`div.det`),n=X(`div.road`,{role:`list`}),r=(r,i=!1)=>{e=r,n.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.id===r)),this.detail(t,r),i&&n.querySelector(`[data-id="${r}"]`)?.scrollIntoView({inline:`center`,block:`nearest`})},i=e=>{let t=v3(e),n=E6(e)||e.startsWith(`gunluk`),i=Z.lv[e];return X(`button.lvc`+(n?``:`.lock`),{"data-id":e,"aria-label":`${t.name}${n?``:`, kilitli`}`,onclick:()=>r(e)},X(`i`,{style:{backgroundImage:`url(${bb(e)})`}}),X(`b`,t.n?`${t.n}. ${t.name}`:t.name),X(`span.sts`,n?[0,1,2].map(e=>E3(`star`,(i?.s??0)>e?`yes`:`no`)):E3(`lock`)))};n.append(..._3.map(i),i(tb())),this.open(this.sheet(`Bölümler`,`levels`,t,n),null),r(e),setTimeout(()=>r(e,!0),60),n.addEventListener(`wheel`,e=>{Math.abs(e.deltaY)>Math.abs(e.deltaX)&&n.scrollWidth>n.clientWidth&&(n.scrollLeft+=e.deltaY,e.preventDefault())},{passive:!1})}paint(e,t){let[n,r]=o6[t.startsWith(`gunluk`)?`gunluk`:t]??o6.blok;e?.style.setProperty(`--pc`,n),e?.style.setProperty(`--pd`,r)}detail(e,t){this.paint(e.closest(`.scr`),t);let n=v3(t),r=E6(t)||t.startsWith(`gunluk`),i=Z.lv[t],a=[...new Set(n.segs.map(e=>e.style))],o=X(`ol.top`);e.replaceChildren(X(`div.hero`,{style:{backgroundImage:`url(${bb(t)})`}},X(`div.bfs`,[...new Set(n.chases.map(e=>e.boss))].map(e=>X(`i.bface`,{title:s6[e],style:{"--i":n6.indexOf(e)}})))),X(`div.info`,X(`h2`,n.name),X(`p`,n.sub),r?$(`Koş`,()=>this.goLevel(t),{ic:`play`,cls:`gold`,first:!0}):X(`p.locked`,E3(`lock`),`Önceki bölümü bitirince açılır.`),X(`div.styles`,a.map(e=>X(`span`,g0[e].name))),X(`div.facts`,X(`span`,E3(`clock`),i?.b?nb(i.b):`Henüz koşulmadı`),X(`span`,E3(`star`),`${nb(n.par*1e3).split(`.`)[0]} altında bitir`),X(`span`,E3(`prism`),`${i?.p.length??0} / ${n.prisms} prizma`)),o)),this.tops(o,t,3)}async tops(e,t,n){let r=t=>e.replaceChildren(X(`li.none`,t));r(`Sıralama yükleniyor`);try{let i=await Q.api(`top?lv=`+t);if(!i.top.length)return r(`Henüz kimse koşmadı. İlk sen ol.`);e.replaceChildren(...i.top.slice(0,n).map((e,t)=>X(`li`+(e.nick===Q.me?.nick?`.me`:``),X(`i`,String(t+1)),t6(e.hero),X(`b`,this.nm(e.nick)),X(`span`,nb(e.ms)),n>3&&e.nick!==Q.me?.nick&&this.flag(e.nick,`Sıralama`))))}catch(e){r(e.message)}}board(e){let t=X(`ol.top.long`),n=X(`div.pills`,[tb(),..._3].map(r=>X(`button`,{className:r===e?`on`:``,onclick:e=>{n.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`on`,t===e.currentTarget)),this.tops(t,r,50)}},v3(r).name)));this.open(this.sheet(`Sıralama`,`board`,n,t,!Q.me&&X(`p.note`,`Sıralamaya girmek için kayıt ol.`))),this.tops(t,e,50),setTimeout(()=>n.querySelector(`.on`)?.scrollIntoView({inline:`center`,block:`nearest`}),60)}heroes(){this.M.mode=`hero`;let e=X(`div.hinfo`),t=X(`div.hrow`,e6.map(e=>X(`button`,{"data-h":e,"aria-label":a6[e].name,onclick:()=>i(e)},t6(e),X(`b`,a6[e].name)))),n=(e,t)=>X(`div.stat`,X(`span`,e),X(`i`,{style:{"--n":t}})),r=this.sheet(`Kahraman seç`,`heroes`,e,t,$(`Tamam`,()=>this.back(),{cls:`gold`,first:!0,ic:`check`})),i=(i,a=!1)=>{let o=a6[i];t.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.h===i)),r.style.setProperty(`--hc`,o.col),r.style.setProperty(`--hc2`,o.col2),e.replaceChildren(X(`h2`,o.name),X(`p.kind`,o.kind),X(`p`,o.lore),X(`div.abil`,E3(i),X(`span`,X(`b`,o.abil),o.how)),n(`Hız`,o.st[0]),n(`Hava`,o.st[1]),n(`Güven`,o.st[2])),a||(Z.hero=i,S6(),this.M.setHero(i),Sb(`emote`),Q.inRoom&&Q.setHero(i),this.cloud())};this.open(r),i(Z.hero,!0)}nm(e){return b6(e)?`Engellenen oyuncu`:e.replace(/^~/,``)}flag(e,t){return X(`button.ib.sm.fg`,{"aria-label":`${this.nm(e)}: bildir ya da engelle`,onclick:()=>this.person(e,t)},E3(`flag`))}person(e,t){let n=e.replace(/^~/,``),r=b6(n),i=`ad`,a=X(`p.err`,{role:`alert`}),o=[[`ad`,`Uygunsuz takma ad`],[`taciz`,`Rahatsız ediyor`],[`hile`,`Hile yapıyor`],[`diger`,`Başka bir sorun`]],s=X(`div.pills`,o.map(([e,t])=>X(`button`,{type:`button`,className:e===i?`on`:``,onclick:t=>{i=e,s.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===t.currentTarget))}},t))),c=()=>`mailto:support@draborneagle.com?subject=DraBornRun%20oyuncu%20bildirimi&body=${encodeURIComponent(`Oyuncu: ${n}
Neden: ${o.find(e=>e[0]===i)[1]}
Nerede: ${t}

`)}`,l=$(`Bildir`,()=>this.run(l,null,async()=>{try{await Q.api(`report`,{nick:n,why:i,at:t}),this.closeModal(),this.toast(`Bildirimin alındı. İnceleyeceğiz.`)}catch(e){if(e.code===429){a.textContent=e.message;return}a.replaceChildren(`Bildirim şu an sunucuya ulaşmadı. `,this.ext(`E-posta ile gönder`,c(),`ic-bag`))}}),{cls:`gold`,ic:`flag`}),u=$(r?`Engeli kaldır`:`Engelle`,()=>{x6(n,!r),this.closeModal(),!r&&Q.fr.list.concat(Q.fr.inc).some(e=>e.nick===n)&&Q.friend(`remove`,n).catch(()=>{});for(let e of Q.mates.values())this.G.remotes.has(String(e.id))&&this.mate(e);this.toast(r?`${n} artık görünür.`:`${n} engellendi. Adını, isteklerini ve sözlerini görmeyeceksin.`),this.state===`menu`&&this.stack[this.stack.length-1]?.()},{cls:r?`mint`:`red`});this.modal(r?`Engellenen oyuncu`:n,[X(`p`,`Bu oyuncuyla ilgili sorun nedir?`),s,a],[$(`Vazgeç`,()=>this.closeModal()),u,l])}players(){let e=[...Q.mates.values()];this.modal(`Oyuncular`,[X(`ul.fl`,e.map(e=>X(`li.on`,t6(e.hero),X(`span`,X(`b`,this.nm(e.name))),this.flag(e.name,`Oda `+Q.code))))],[$(`Kapat`,()=>this.closeModal())])}blocked(){let e=v6.blok;this.modal(`Engellediklerin`,[e.length?X(`ul.fl.kay`,e.map(e=>X(`li`,X(`span`,X(`b`,e)),$(`Kaldır`,()=>{x6(e,!1),this.blocked()},{cls:`mini`})))):X(`p`,`Kimseyi engellemedin.`)],[$(`Kapat`,()=>this.closeModal())])}friends(){let e=()=>this.friends(),t={...Q.fr,inc:Q.fr.inc.filter(e=>!b6(e.nick))},n=(e,...t)=>X(`div.blk`,X(`h2`,e),t),r;if(!Q.me)r=n(`Arkadaşların`,X(`p`,`Arkadaş eklemek ve seni bulmaları için bir takma ad al.`),$(`Kayıt ol`,()=>this.gate(`up`),{cls:`gold`,ic:`user`}));else{let e=X(`input`,{placeholder:`Takma ad`,maxLength:16,"aria-label":`Arkadaşının takma adı`,autocapitalize:`off`,spellcheck:!1}),i=X(`p.err`,{role:`alert`}),a=$(`Ekle`,()=>{},{ic:`plus`,cls:`mint`});a.type=`submit`;let o=e=>X(`li`+(e.on?`.on`:``),t6(e.hero),X(`span`,X(`b`,e.nick),X(`small`,e.on?e.lv?Tb(e.lv)+` içinde`:`Menüde`:`Çevrimdışı`)),e.on&&e.room&&e.room!==(Q.inRoom?Q.code:``)&&$(`Katıl`,()=>this.join(e.room),{cls:`mini.gold`}),e.on&&(!e.room||Q.inRoom)&&e.room!==(Q.inRoom?Q.code:`-`)&&$(`Davet et`,()=>this.invite(e.nick),{cls:`mini.blue`}),this.flag(e.nick,`Arkadaş listesi`),X(`button.ib.sm`,{"aria-label":`${e.nick} arkadaşlıktan çıkar`,onclick:()=>this.modal(`Arkadaşlıktan çıkar`,[`${e.nick} listenden silinsin mi?`],[$(`Vazgeç`,()=>this.closeModal()),$(`Çıkar`,()=>{this.closeModal(),Q.friend(`remove`,e.nick).catch(e=>this.toast(e.message))},{cls:`red`})])},E3(`trash`)));r=n(`Arkadaşların`,X(`form.line`,{onsubmit:t=>{t.preventDefault(),this.run(a,i,async()=>{this.toast(await Q.friend(`add`,e.value.trim()))})}},e,a),i,t.inc.length>0&&X(`ul.fl.inc`,t.inc.map(e=>X(`li`,t6(e.hero),X(`span`,X(`b`,e.nick),X(`small`,`Seni eklemek istiyor`)),$(`Kabul et`,()=>{Q.friend(`accept`,e.nick).then(e=>this.toast(e),e=>this.toast(e.message))},{cls:`mini.gold`}),this.flag(e.nick,`Arkadaşlık isteği`),X(`button.ib.sm`,{"aria-label":`Reddet`,onclick:()=>{Q.friend(`remove`,e.nick).catch(e=>this.toast(e.message))}},E3(`close`))))),t.list.length?X(`ul.fl`,[...t.list].sort((e,t)=>+t.on-e.on).map(o)):!t.inc.length&&X(`p`,`Listen boş. Arkadaşının takma adını yaz ve ekle.`),t.out.length>0&&X(`p.note`,`Yanıt bekleyen: `+t.out.map(e=>e.nick).join(`, `)))}let i=X(`input.code`,{placeholder:`KOD`,maxLength:5,"aria-label":`Oda kodu`,autocapitalize:`characters`,spellcheck:!1}),a=$(`Katıl`,()=>{},{cls:`gold`});a.type=`submit`;let o=X(`ul.fl`),s=Q.inRoom?n(`Odan`,X(`div.mycode`,X(`b`,Q.code),X(`button.ib`,{"aria-label":`Daveti paylaş`,onclick:()=>this.share()},E3(`share`)),X(`button.ib`,{"aria-label":`Kodu kopyala`,onclick:()=>this.copy(Q.code)},E3(`copy`))),X(`ul.fl`,X(`li.on`,t6(Z.hero),X(`span`,X(`b`,this.myName()),X(`small`,Q.host()?`Oda sahibi`:`Sen`))),[...Q.mates.values()].map(e=>X(`li.on`,t6(e.hero),X(`span`,X(`b`,this.nm(e.name)),X(`small`,e.id===Q.hostId?`Oda sahibi`:`Oyuncu`)),this.flag(e.name,`Oda `+Q.code),Q.host()&&X(`button.ib.sm`,{"aria-label":`${e.name} odadan çıkar`,onclick:()=>Q.kick(e.id)},E3(`close`))))),Q.host()&&X(`label.sw`,X(`input`,{type:`checkbox`,checked:Q.pub,onchange:e=>Q.setPub(e.target.checked)}),X(`i`),`Herkes katılabilsin`),$(`Odadan ayrıl`,()=>{Q.leave(),e()},{ic:`exit`,cls:`red`})):n(`Oda`,X(`form.line`,{onsubmit:e=>{e.preventDefault();let t=i.value.trim().toUpperCase();t.length===5?this.join(t):this.toast(`Oda kodu 5 karakter olmalı.`)}},i,a),$(`Oda aç`,()=>this.newRoom(),{ic:`plus`,cls:`mint`}),X(`h3`,`Açık odalar`),o);this.open(this.sheet(`Birlikte oyna`,`friends`,r,s),e),Q.inRoom||(o.append(X(`li.none`,`Odalar aranıyor`)),Q.api(`rooms`).then(e=>o.replaceChildren(...(e.rooms=e.rooms.filter(e=>!b6(e.host))).length?e.rooms.map(e=>X(`li.on`,E3(`wifi`),X(`span`,X(`b`,e.host),X(`small`,`${Tb(e.lv)}, ${e.n} kişi`)),$(`Katıl`,()=>this.join(e.code),{cls:`mini.gold`}),this.flag(e.host,`Açık odalar`))):[X(`li.none`,`Şu an herkese açık oda yok. İlkini sen aç.`)]),e=>o.replaceChildren(X(`li.none`,e.message))))}myName(){return Q.me?.nick??v6.guest??`Sen`}share(){let e=`DraBornRun'da odama katıl: ${Q.code}
${xb}?oda=${Q.code}`;mb?.share?mb.share(e):navigator.share?navigator.share({text:e}).catch(()=>{}):this.copy(e)}async newRoom(){try{await Q.enter({create:!0,hero:Z.hero,lv:`ada`}),this.play(`ada`),this.toast(`Oda açıldı. Kodun: ${Q.code}`,[`Paylaş`,()=>this.share()],9e3)}catch(e){this.toast(e.message)}}async invite(e){try{Q.inRoom||(await Q.enter({create:!0,hero:Z.hero,lv:`ada`}),this.play(`ada`),await new Promise(e=>setTimeout(e,400))),Q.invite(e),this.toast(`${e} davet edildi.`)}catch(e){this.toast(e.message)}}async join(e){if(Q.inRoom&&Q.code===e)return;let t=this.toast(`Odaya bağlanılıyor`);try{await Q.enter({code:e,hero:Z.hero}),t.remove(),await this.play(Q.lv,!0)}catch(e){t.remove(),this.toast(e.message),Sb(`hurt`)}}account(){let e=Q.me,t=_3.filter(e=>Z.lv[e]?.s).length;this.open(this.sheet(`Hesabın`,`account`,X(`div.blk.who`,t6(Z.hero,`full`),X(`div`,X(`h2`,e.nick),X(`p`,`${T6()} yıldız, ${t} bölüm, ${Z.gems} kristal`))),X(`div.blk`,$(`Çıkış yap`,async()=>{await Q.logout(),this.gate(`in`)},{ic:`exit`}),$(`Hesabı sil`,()=>this.del(),{ic:`trash`,cls:`red`}))))}del(){let e=X(`input`,{type:`password`,placeholder:`Şifre`,"aria-label":`Şifre`,autocomplete:`current-password`}),t=X(`p.err`),n=$(`Kalıcı olarak sil`,()=>this.run(n,t,async()=>{await Q.api(`delete`,{pass:e.value}),Q.forget(),w6(),this.closeModal(),this.toast(`Hesabın silindi.`),this.gate(`up`)}),{cls:`red`});this.modal(`Hesabı sil`,[`Takma adın, arkadaşların, skorların ve ilerlemen geri dönmemek üzere silinir.`,e,t],[$(`Vazgeç`,()=>this.closeModal()),n])}setBody(){let e=(e,t,n,r)=>X(`label.sl`,X(`span`,e),X(`input`,{type:`range`,min:n,max:r,step:.05,value:v6[t],oninput:e=>{v6[t]=+e.target.value,C6(),this.apply()},onchange:()=>Sb(`gem`)})),t=(e,t,n)=>X(`label.sw`,X(`input`,{type:`checkbox`,checked:v6[n],onchange:e=>{v6[n]=e.target.checked,C6(),this.apply()}}),X(`i`),X(`span`,e,X(`small`,t))),n=X(`div.pills`,[[`Otomatik`,-1],[`Hızlı`,0],[`Dengeli`,1],[`Üstün`,2]].map(([e,t])=>X(`button`,{className:v6.q===t?`on`:``,onclick:e=>{v6.q=t,C6(),this.quality(),n.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`on`,t===e.currentTarget))}},e)));return[X(`div.blk`,X(`h2`,`Ses`),e(`Müzik`,`mus`,0,1),e(`Efektler`,`fx`,0,1)),X(`div.blk`,X(`h2`,`Görüntü`),n,t(`Ekran sarsıntısı`,`Bosslar yaklaşınca dünya titrer`,`shake`),t(`Parlama efektleri`,`Işığa duyarlıysan kapat`,`flash`)),X(`div.blk`,X(`h2`,`Oynanış`),t(`Yavaş bosslar`,`Kovalayanlar daha geriden gelir`,`easy`),t(`Solak düzen`,`Çubuk sağda, tuşlar solda`,`lefty`),e(`Tuş boyu`,`pad`,.75,1.4))]}settings(){this.open(this.sheet(`Ayarlar`,`settings`,...this.setBody(),X(`div.blk`,X(`h2`,`Gizlilik ve destek`),X(`div.yasal`,this.ext(`Gizlilik politikası`,l6.gizlilik),this.ext(`Kullanım koşulları`,l6.kosul),this.ext(`Hesap ve veri silme`,l6.sil),this.ext(`Destek`,l6.destek),X(`button.lnk`,{type:`button`,onclick:()=>this.blocked()},`Engellediğin oyuncular`))),X(`p.note`,`DraBornRun 0.2`)))}quality(){let e=this.C.touch,t=location.search.includes(`hafif=1`);this.E.auto=v6.q<0&&!t,this.E.setQuality(t?0:v6.q<0?e?1:2:v6.q),this.E.resize(innerWidth,innerHeight)}goLevel(e){Q.group&&!Q.host()?(Q.ask(e),this.toast(`İsteğin oda sahibine gitti.`)):(Q.inRoom?Q.start(e):Q.enter({create:!0,hero:Z.hero,lv:e}).catch(()=>{}),this.play(e))}async play(e,t=!1){let n=++this.job;this.closeModal(),this.state=`load`,this.M.on=!1,this.M.mode=`run`;let r=v3(e);this.hud.show(!1),this.fins=[];let i=[...new Set(r.segs.map(e=>e.style))],a=X(`i`),o=X(`section.scr.intro`,X(`div.bg`,{style:{backgroundImage:`url(${bb(e)})`}}),X(`div.txt`,r.n>0&&X(`p.no`,`${r.n}. bölüm`),X(`h1`,r.name),X(`p.sub`,r.sub),X(`div.story`,r.story.map((e,t)=>X(`p`,{style:{"--d":t}},e))),X(`div.styles`,i.map(e=>X(`span`,g0[e].name)))),X(`div.ld`,a));this.paint(o,e),this.open(o),await Cb(bb(e)),C3.music(r.music,i,r.segs[0].style),r.chases.forEach(e=>C3.warmBoss(e.boss));let s=performance.now();for(let e of Q.mates.values())this.mate(e);if(await new Promise(e=>setTimeout(e,60)),await this.G.load(r,e=>a.style.setProperty(`--p`,String(e))),n!==this.job)return;let c=(t||r.open?700:Z.lv[e]?.n?1100:2600)-(performance.now()-s);c>0&&await new Promise(e=>setTimeout(e,c)),n===this.job&&(this.state=`play`,this.hud.level(r,Z.hero),this.G.start(),this.hud.show(!0),this.open(null),this.hud.seg(r.segs[0],!!r.open,r.segs[0].shift),this.roomChip(),t&&setTimeout(()=>n===this.job&&this.G.joinNear(),700),r.open&&!v6.tut&&(v6.tut=!0,C6(),this.toast(this.C.touch?`Stil tuşu adanın çizimini değiştirir. Kapılardan bölümlere girersin.`:`E tuşu adanın çizimini değiştirir. Kapılardan bölümlere girersin.`,void 0,7e3)))}async menu(){++this.job,Q.leave(!0),[...this.G.remotes.keys()].forEach(e=>this.G.dropRemote(e)),this.hud.show(!1),C3.bossEnd(),C3.ambient(`none`),this.state=`menu`,document.documentElement.className=document.documentElement.className.replace(/ui-\w+/g,``),this.hud.skin=``,C3.music(`menu`,[`premium`,`bit8`,`clay`,`neon`],`premium`),this.home(),await this.M.load(()=>{}),this.job}pause(){if(this.state!==`play`||this.G.p?.done)return;this.state=`pause`,Q.group||(this.G.paused=!0),this.C.enabled=!1,this.C.clear(),this.hud.el.classList.add(`dim`);let e=this.G.lv,t=X(`div.more`,{hidden:!0});this.open(X(`section.scr.pause`,X(`div.card`,X(`h1`,Q.group?`Menü`:`Duraklatıldı`),X(`p`,Q.group?`Arkadaşların koşmaya devam ediyor.`:e.name),$(`Devam et`,()=>this.resume(),{cls:`gold`,ic:`play`,first:!0}),Q.inRoom&&$(`Davet et, kod ${Q.code}`,()=>this.share(),{ic:`share`,cls:`blue`}),Q.group&&$(`Oyuncular`,()=>this.players(),{ic:`friends`}),!e.open&&$(`Baştan başla`,()=>(Q.group,this.goLevel(e.id)),{ic:`redo`}),!e.open&&$(`Prizma Adası`,()=>this.goLevel(`ada`),{ic:`island`,cls:`mint`}),$(`Ayarlar`,()=>{t.hidden=!t.hidden,t.hidden||(t.replaceChildren(...this.setBody()),t.scrollIntoView({behavior:`smooth`}))},{ic:`gear`}),$(`Ana menü`,()=>this.menu(),{ic:`exit`,cls:`red`}),t)))}resume(){this.state===`pause`&&(this.state=`play`,this.G.paused=!1,this.C.enabled=!0,this.hud.el.classList.remove(`dim`),this.open(null))}finish(e){this.last=e,this.state=`end`,this.hud.show(!1);let t=Math.round(e.time*1e3),n=Z.lv[e.id]??{b:0,s:0,p:[],d:0,n:0},r=!n.b||t<n.b,i=new Set([...n.p,...e.got]),a=i.size,o=Math.max(e.stars,1+ +(a>=e.prismsAll)+(t<=e.par*1e3||n.b&&n.b<=e.par*1e3?1:0));Z.lv[e.id]={b:r?t:n.b,s:Math.max(n.s,o),p:[...i],d:n.d+e.deaths,n:n.n+1},Z.gems+=e.gems,S6(),this.cloud(),Q.fin(t,e.stars),this.fins.push({id:0,name:this.myName(),hero:Z.hero,ms:t,me:!0});let s=X(`p.rank`,Q.me?`Skorun gönderiliyor`:`Kayıt olursan süren sıralamaya girer.`);Q.me&&Q.api(`score`,{lv:e.id,ms:t,hero:Z.hero}).then(e=>s.textContent=t<=e.best?`Dünya sıralamasında ${e.rank}. sıradasın`:`En iyi süren ${nb(e.best)}, sıran ${e.rank}`,e=>s.textContent=e.message);let c=_3.indexOf(e.id),l=_3[c+1],u=v3(e.id),d=(e,t,n,r)=>X(`li`+(r?`.ok`:``),E3(e),X(`span`,t),X(`b`,n));C3.sting(`win`),this.open(X(`section.scr.end`,X(`div.card`,X(`h1`,c===9?`Çizgiler geri döndü!`:[`Vardın!`,`Harika koşu!`,`Kusursuz!`][e.stars-1]),X(`p`,u.name),X(`div.bigst`,[0,1,2].map(t=>E3(`star`,e.stars>t?`yes`:`no`))),X(`ul.facts`,d(`check`,`Bitiş`,nb(t)+(r?`, rekor`:``),!0),d(`clock`,`${nb(e.par*1e3).split(`.`)[0]} altında`,t<=e.par*1e3?`Tamam`:`Olmadı`,t<=e.par*1e3),d(`prism`,`Bütün prizmalar`,`${e.prisms} / ${e.prismsAll}`,e.prisms>=e.prismsAll),d(`gem`,`Kristal`,`${e.gems} / ${e.gemsAll}`,e.gems>=e.gemsAll),d(`skull`,`Düşüş`,String(e.deaths),e.deaths===0)),s,X(`ol.top.race`),X(`div.acts`,l?$(`Sonraki bölüm`,()=>this.goLevel(l),{cls:`gold`,ic:`play`,first:!0}):$(`Prizma Adası`,()=>this.goLevel(`ada`),{cls:`gold`,ic:`island`,first:!0}),$(`Tekrar`,()=>this.goLevel(e.id),{ic:`redo`}),$(`Ana menü`,()=>this.menu(),{ic:`exit`})))),null),this.race();for(let t=0;t<e.stars;t++)setTimeout(()=>Sb(`star`,t),500+t*330)}race(){let e=this.cur?.querySelector(`.race`);e&&this.fins.length+Q.mates.size>1&&e.replaceChildren(...[...this.fins].sort((e,t)=>e.ms-t.ms).map((e,t)=>X(`li`+(e.me?`.me`:``),X(`i`,String(t+1)),t6(e.hero),X(`b`,e.name),X(`span`,nb(e.ms)))))}mate(e){this.G.addRemote(String(e.id),this.nm(e.name),e.hero)}roomChip(){this.hud.room.replaceChildren(...Q.group?[X(`b`,Q.code),...[...Q.mates.values()].slice(0,5).map(e=>t6(e.hero))]:[]),this.roomBar.replaceChildren(...Q.group?[...[...Q.mates.values()].map(e=>t6(e.hero)),X(`b`,Q.code)]:[])}emote(e){this.state===`play`&&(this.hud.say(null,e),this.G.hero.emote=1.4,Sb(`emote`),Q.group&&Q.emote(e))}wire(){let e=this.G;Q.hooks={friends:()=>{this.state===`menu`&&this.cur&&this.refresh&&!this.modalEl&&!(document.activeElement instanceof HTMLInputElement&&document.activeElement.value)&&this.refresh()},note:e=>{b6(e.split(` `)[0])||(Sb(`msg`),this.toast(e))},invite:(e,t,n)=>{b6(e)||(Sb(`join`),this.toast(`${e} seni çağırıyor: ${Tb(n)}`,[`Katıl`,()=>this.join(t)],12e3))},room:()=>{this.roomChip(),this.state===`menu`&&this.cur?.classList.contains(`friends`)&&this.refresh?.()},start:(e,t)=>{!t&&Q.host()&&this.G.lv?.id===e||!t&&Q.host()&&this.state===`load`||this.state===`boot`||this.play(e)},mate:(t,n)=>{t===`in`?(this.G.lv&&this.state!==`menu`&&this.mate(n),Sb(`join`),this.toast(`${this.nm(n.name)} katıldı.`)):(e.dropRemote(String(n.id)),this.state!==`menu`&&this.toast(`${this.nm(n.name)} ayrıldı.`))},hero:(t,n)=>{let r=Q.mates.get(t);r&&e.remotes.has(String(t))&&this.mate(r),this.roomChip()},emote:(t,n)=>{if(b6(Q.mates.get(t)?.name??``))return;this.hud.say(String(t),n);let r=e.remotes.get(String(t));r&&(r.view.emote=1.4),Sb(`msg`)},fin:(e,t)=>{let n=Q.mates.get(e);n&&(this.fins.push({id:e,name:this.nm(n.name),hero:n.hero,ms:t}),this.state===`end`?this.race():this.toast(`${this.nm(n.name)} bitirdi: ${nb(t)}`))},want:(e,t)=>{let n=Q.mates.get(e);!n||performance.now()-this.wantT<1500||(this.wantT=performance.now(),Sb(`msg`),Q.host()&&this.toast(`${this.nm(n.name)} şuraya gitmek istiyor: ${Tb(t)}`,[`Hep birlikte git`,()=>this.goLevel(t)],9e3))},pos:(t,n)=>{let r=e.remotes.get(String(t));r&&(r.buf.push(n),r.buf.length>24&&r.buf.shift())},left:t=>{this.toast(t),[...e.remotes.keys()].forEach(t=>e.dropRemote(t)),this.roomChip()}};let t={jump:`jump`,djump:`djump`,gem:`gem`,prism:`prism`,check:`check`,spring:`spring`,stomp:`stomp`,hurt:`hurt`,dash:`dash`,blink:`blink`,quake:`pound`,shield:`shield`,cloud:`cloud`,rail:`rail`,boost:`boost`,crumble:`crumble`,shift:`shift`,wall:`wall`,step:`step`,glide:`glide`,block:`block`};e.hooks={ev:e=>{if(this.state!==`play`&&e.k!==`goal`)return;let n=t[e.k];n&&Sb(n),e.k===`land`&&Sb(`land`,Math.min(1,(e.v??5)/20)),e.k===`die`&&C3.sting(`die`,.8),e.k===`check`&&this.hud.check(),(e.k===`hurt`||e.k===`die`)&&mb?.vibrate?.(40)},seg:(t,n)=>{this.state===`play`&&(n||(Sb(`gate`),this.hud.seg(t,!!e.lv?.open,t.shift),C3.style(t.style)),C3.ambient(t.biome===`lava`?`lava`:[`island`,`waterfall`,`crystal`].includes(t.biome)?`water`:`wind`))},boss:(e,t)=>{e===`start`?(C3.boss(t),this.hud.bossOn(t),this.hud.pop(X(`b.bad`,s6[t]),X(`span`,`Arkana bakma. Koş!`)),mb?.vibrate?.(200)):e===`warn`?C3.roar(t,.7):e===`catch`?(C3.roar(t),mb?.vibrate?.(120)):(C3.bossEnd(),this.hud.bossOn(``),t&&(Sb(`prism`),this.hud.pop(X(`b.good`,`Kurtuldun!`),X(`span`,s6[t]+` geride kaldı`))))},danger:e=>this.hud.danger(e),finish:e=>this.finish(e),hint:e=>this.hud.hint(e),portal:e=>{this.state!==`play`||performance.now()-this.wantT<3e3||(this.wantT=performance.now(),!E6(e)&&!Q.group?this.toast(`${v3(e).name} kapısı kapalı. Önce önceki bölümü bitir.`):(Sb(`gate`),this.goLevel(e)))},night:(e,t)=>{t?(C3.boss(`moon`),this.hud.bossOn(`moon`),C3.sting(`night`),this.hud.pop(X(`b.bad`,`Ay Canavarı uyandı`),X(`span`,`Şafağa kadar kaç!`))):e||(C3.bossEnd(),this.hud.bossOn(``),this.state===`play`&&this.hud.pop(X(`b.good`,`Şafak söktü`),X(`span`,`Bu geceyi atlattın`)))},tick:()=>{}}}keys(){addEventListener(`keydown`,e=>{if(this.C.enabled||this.state===`boot`)return;let t=e.target?.tagName===`INPUT`,n=e.code;n===`Escape`?(e.preventDefault(),this.back()):n.startsWith(`Arrow`)&&!(t&&/Left|Right/.test(n))&&(e.preventDefault(),r6(n===`ArrowRight`?1:n===`ArrowLeft`?-1:0,n===`ArrowDown`?1:n===`ArrowUp`?-1:0),Sb(`hover`))})}pad(){if(this.C.enabled)return;let e=navigator.getGamepads?.().find(e=>e?.connected);if(!e)return;let t=t=>!!e.buttons[t]?.pressed,n=t(0),r=t(1);if(n&&!this.pads[0]){let e=document.activeElement;e&&e!==document.body?e.click():r6(0,1)}r&&!this.pads[1]&&this.back(),this.pads=[n,r];let i=(e.axes[0]??0)+ +!!t(15)-+!!t(14),a=(e.axes[1]??0)+ +!!t(13)-+!!t(12),o=performance.now();Math.max(Math.abs(i),Math.abs(a))>.55?o>this.padAx&&(this.padAx=o+230,Math.abs(i)>Math.abs(a)?r6(Math.sign(i),0):r6(0,Math.sign(a)),Sb(`hover`)):this.padAx=0}frame(e){let t=this.G;this.pad(),this.M.on&&this.state===`menu`&&this.M.update(e);let n=Q.time();if(n!==null&&t.lerpRemotes(n-.1),this.E.update(e),t.update(e),this.state===`play`||this.state===`pause`){this.hud.frame(t,e);let r=t.p;Q.pump(t.lv&&n!==null?{t:n,x:r.x,y:r.y,z:r.z,vx:r.vx,vy:r.vy,vz:r.vz,yaw:r.yaw,fl:t.flags()}:null)}else Q.pump(null);this.E.render(e)}},Tb=e=>{try{return e.startsWith(`gunluk`)||e===`ada`||_3.includes(e)?v3(e).name:`Bilinmeyen diyar`}catch{return`Bilinmeyen diyar`}},Eb=document.getElementById(`c`),e8=new _b;document.getElementById(`ui`).append(e8.el),requestAnimationFrame(()=>e8.el.classList.add(`on`)),document.getElementById(`pre`)?.remove(),mb&&document.documentElement.classList.add(`app`),(async()=>{if(e8.status(),await e8.update())return;e8.set(.12,`Hesap denetleniyor`);let e=Q.resume();e8.set(.2,`Motor ısınıyor`),await new Promise(e=>setTimeout(e,30));let t;try{(t=new wb(new C0(Eb),Eb)).quality()}catch(e){console.error(e),e8.set(.2,`Bu cihaz 3B grafikleri açamadı`,`Tarayıcını güncelle ve WebGL 2 desteğini aç`);return}addEventListener(`resize`,()=>t.E.resize(innerWidth,innerHeight)),await t.boot((e,t)=>e8.set(.25+e*.65,t)),e8.set(.93,`Son dokunuşlar`),await Promise.race([e,new Promise(e=>setTimeout(e,5e3))]),await document.fonts.ready.catch(()=>{});let n=performance.now(),r=e=>{requestAnimationFrame(r);let i=Math.min(.1,(e-n)/1e3);n=e,document.hidden||t.frame(i)};requestAnimationFrame(r),e8.ready(),e8.onGo=()=>{t.enter(),e8.bye()},window.app=t,e.then(e=>{e&&t.state!==`boot`&&t.synced()})})();