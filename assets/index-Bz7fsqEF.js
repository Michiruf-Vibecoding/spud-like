(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var En=`attached`,ho=1e3,uc=1001,pc=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,P=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,F=2303,ut=2400,dt=2401,ft=2402,I=3200,pt=`srgb`,mt=`srgb-linear`,L=`linear`,R=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,z(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t,n){return(1-n)*e+n*t}function an(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sn.copy(this).projectOnVector(e),this.sub(sn)}reflect(e){return this.sub(sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new U,cn=new on,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new W,un=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:R,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=yt(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new U,xn=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=uc,i=uc,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=nn(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ho:e.x-=Math.floor(e.x);break;case uc:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ho:e.y-=Math.floor(e.y);break;case uc:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new U,nr=new er,rr=new U(0,0,0),ir=new U(1,1,1),ar=new U,or=new U,sr=new U,cr=new er,lr=new on,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new U,mr=new on,hr=new er,gr=new U,_r=new U,vr=new U,yr=new on,br=new U(1,0,0),xr=new U(0,1,0),Sr=new U(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ur,r=new on,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new W}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ei.DEFAULT_UP=new U(0,1,0),ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ni={type:`move`},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ni)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ii={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=si(i,r,e+1/3),this.g=si(i,r,e),this.b=si(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=ii[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return G.workingToColorSpace(ci.copy(this),e),Math.round(V(ci.r*255,0,255))*65536+Math.round(V(ci.g*255,0,255))*256+Math.round(V(ci.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(ci.copy(this),t);let n=ci.r,r=ci.g,i=ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=pt){G.workingToColorSpace(ci.copy(this),e);let t=ci.r,n=ci.g,r=ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(oi);let n=rn(ai.h,oi.h,t),r=rn(ai.s,oi.s,t),i=rn(ai.l,oi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new K;K.NAMES=ii;var li=class extends ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new U,di=new U,fi=new U,pi=new U,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new Sn,xi=new Sn,Si=new Sn,Ci=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ui.subVectors(r,t),di.subVectors(n,t),fi.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(di),s=ui.dot(fi),c=di.dot(di),l=di.dot(fi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pi.x),s.addScaledVector(a,pi.y),s.addScaledVector(o,pi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bi.setScalar(0),xi.setScalar(0),Si.setScalar(0),bi.fromBufferAttribute(e,t),xi.fromBufferAttribute(e,n),Si.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bi,i.x),a.addScaledVector(xi,i.y),a.addScaledVector(Si,i.z),a}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),di.subVectors(e,t),ui.cross(di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),di.subVectors(this.a,this.b),ui.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;mi.subVectors(r,n),hi.subVectors(i,n),_i.subVectors(e,n);let s=mi.dot(_i),c=hi.dot(_i);if(s<=0&&c<=0)return t.copy(n);vi.subVectors(e,r);let l=mi.dot(vi),u=hi.dot(vi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(mi,a);yi.subVectors(e,i);let f=mi.dot(yi),p=hi.dot(yi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return gi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(gi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(mi,a).addScaledVector(hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ei):Ei.fromBufferAttribute(r,t),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),ca.subVectors(this.max,sa),ta.subVectors(e.a,sa),na.subVectors(e.b,sa),ra.subVectors(e.c,sa),ia.subVectors(na,ta),aa.subVectors(ra,na),oa.subVectors(ta,ra);let t=[0,-ia.z,ia.y,0,-aa.z,aa.y,0,-oa.z,oa.y,ia.z,0,-ia.x,aa.z,0,-aa.x,oa.z,0,-oa.x,-ia.y,ia.x,0,-aa.y,aa.x,0,-oa.y,oa.x,0];return!da(t,ta,na,ra,ca)||(t=[1,0,0,0,1,0,0,0,1],!da(t,ta,na,ra,ca))?!1:(la.crossVectors(ia,aa),t=[la.x,la.y,la.z],da(t,ta,na,ra,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,ea=new wi,ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U;function da(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ua.fromArray(e,a);let o=i.x*Math.abs(ua.x)+i.y*Math.abs(ua.y)+i.z*Math.abs(ua.z),s=t.dot(ua),c=n.dot(ua),l=r.dot(ua);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fa=new U,pa=new H,ma=0,ha=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ma++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:an(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix4(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyNormalMatrix(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.transformDirection(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ga=class extends ha{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_a=class extends ha{constructor(e,t,n){super(new Uint32Array(e),t,n)}},va=class extends ha{constructor(e,t,n){super(new Float32Array(e),t,n)}},ya=new wi,ba=new U,xa=new U,Sa=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ya.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ba,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(xa)),this.expandByPoint(ba.copy(e.center).sub(xa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ca=0,wa=new er,Ta=new ei,Ea=new U,eo=new wi,to=new wi,no=new U,ro=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_a:ga)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wa.makeRotationFromQuaternion(e),this.applyMatrix4(wa),this}rotateX(e){return wa.makeRotationX(e),this.applyMatrix4(wa),this}rotateY(e){return wa.makeRotationY(e),this.applyMatrix4(wa),this}rotateZ(e){return wa.makeRotationZ(e),this.applyMatrix4(wa),this}translate(e,t,n){return wa.makeTranslation(e,t,n),this.applyMatrix4(wa),this}scale(e,t,n){return wa.makeScale(e,t,n),this.applyMatrix4(wa),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new va(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,eo.min),this.boundingBox.expandByPoint(no),no.addVectors(this.boundingBox.max,eo.max),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(eo.min),this.boundingBox.expandByPoint(eo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(eo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(eo.min,to.min),eo.expandByPoint(no),no.addVectors(eo.max,to.max),eo.expandByPoint(no)):(eo.expandByPoint(to.min),eo.expandByPoint(to.max))}eo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)no.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(no));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)no.fromBufferAttribute(a,t),o&&(Ea.fromBufferAttribute(e,t),no.add(Ea)),r=Math.max(r,n.distanceToSquared(no))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ha(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ha(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)no.fromBufferAttribute(e,t),no.normalize(),e.setXYZ(t,no.x,no.y,no.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ha(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=new U,ao=new U,oo=new W,so=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=io.subVectors(n,t).cross(ao.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(io),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oo.getNormalMatrix(e),r=this.coplanarPoint(io).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},co=0,lo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new so().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},uo=new U,fo=new U,po=new U,mo=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,uo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=uo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(uo.copy(this.origin).addScaledVector(this.direction,t),uo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fo.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(fo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),s=-mo.dot(po),c=mo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fo).addScaledVector(po,d),f}intersectSphere(e,t){if(e.radius<0)return null;uo.subVectors(e.center,this.origin);let n=uo.dot(this.direction),r=uo.dot(uo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,uo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,P=O-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*P-se*ae,le=ie*se-N*oe,ue=ae*N-P*ie;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},go=class extends lo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_o=new er,vo=new t,yo=new Sa,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=class extends ei{constructor(e=new ro,t=new go){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){To.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wo.fromBufferAttribute(s,e),a?To.addScaledVector(wo,r):To.addScaledVector(wo.sub(t),r))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),vo.copy(e.ray).recast(e.near),yo.containsPoint(vo.origin)===!1&&(vo.intersectSphere(yo,bo)===null||vo.origin.distanceToSquared(bo)>(e.far-e.near)**2)||(_o.copy(i).invert(),vo.copy(e.ray).applyMatrix4(_o),(n.boundingBox===null||vo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ns(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ns(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ns(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ns(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ns(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xo),e.getVertexPosition(c,So),e.getVertexPosition(l,Co);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;es.copy(s),es.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(es);return c<n.near||c>n.far?null:{distance:c,point:es.clone(),object:e}}(e,t,n,r,xo,So,Co,Eo);if(u){let e=new U;Ci.getBarycoord(Eo,xo,So,Co,e),i&&(u.uv=Ci.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Ci.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Ci.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Ci.getNormal(xo,So,Co,t.normal),u.face=t,u.barycoord=e}return u}var rs=new Sn,is=new Sn,as=new Sn,os=new Sn,ss=new er,cs=new U,ls=new Sa,us=new er,ds=new t,fs=class extends ts{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=En,this.bindMatrix=new er,this.bindMatrixInverse=new er,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cs),this.boundingBox.expandByPoint(cs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sa),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cs),this.boundingSphere.expandByPoint(cs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(r),e.ray.intersectsSphere(ls)!==!1&&(us.copy(r).invert(),ds.copy(e.ray).applyMatrix4(us),this.boundingBox===null||ds.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ds))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Sn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;is.fromBufferAttribute(r.attributes.skinIndex,e),as.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(rs.copy(t),t.set(0,0,0,0)):(rs.set(t.x,t.y,t.z,1),t.set(0,0,0)),rs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=as.getComponent(e);if(r!==0){let i=is.getComponent(e);ss.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(os.copy(rs).applyMatrix4(ss),r)}}return t.isVector4&&(t.w=rs.w),t.applyMatrix4(this.bindMatrixInverse)}},ps=class extends xn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ms=class extends ha{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new er,gs=new er,_s=[],vs=new wi,ys=new er,bs=new ts,xs=new Sa,Ss=class extends ts{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ys)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),vs.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(vs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),xs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hs),gs.multiplyMatrices(n,hs),bs.matrixWorld=gs,bs.raycast(e,_s);for(let e=0,n=_s.length;e<n;e++){let n=_s[e];n.instanceId=i,n.object=this,t.push(n)}_s.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new Sa,ws=new H(.5,.5),Ts=new U,Es=class{constructor(e=new so,t=new so,n=new so,r=new so,i=new so,a=new so){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476+ws.distanceTo(e.center),Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=new er,tc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Es),n[e].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nc=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class extends xn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ac=class extends ic{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oc=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sc=class e extends ro{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new va(c,3)),this.setAttribute(`normal`,new va(l,3)),this.setAttribute(`uv`,new va(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cc=class e extends ro{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new va(a,3)),this.setAttribute(`normal`,new va(o,3)),this.setAttribute(`uv`,new va(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lc=class e extends ro{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new va(u,3)),this.setAttribute(`normal`,new va(d,3)),this.setAttribute(`uv`,new va(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},n=class e extends lc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class e extends ro{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new va(i,3)),this.setAttribute(`normal`,new va(i.slice(),3)),this.setAttribute(`uv`,new va(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fc=class e extends dc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},r=class e extends dc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mc=class e extends ro{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new va(p,3)),this.setAttribute(`normal`,new va(m,3)),this.setAttribute(`uv`,new va(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hc=class e extends ro{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new va(s,3)),this.setAttribute(`normal`,new va(c,3)),this.setAttribute(`uv`,new va(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gc=class e extends ro{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new va(p,3)),this.setAttribute(`normal`,new va(m,3)),this.setAttribute(`uv`,new va(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_c=class e extends ro{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new va(c,3)),this.setAttribute(`normal`,new va(l,3)),this.setAttribute(`uv`,new va(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bc(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yc(e){let t={};for(let n=0;n<e.length;n++){let r=vc(e[n]);for(let e in r)t[e]=r[e]}return t}function bc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var Sc={clone:vc,merge:yc},Cc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tc=class extends lo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cc,this.fragmentShader=wc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ec=class extends Tc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},el=class extends lo{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tl=class extends lo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends lo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends lo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function al(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ol=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sl=class extends ol{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ll=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends ol{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pl(n,t,g,y,r);i[p]=dl(x,o,_,b,m)}return i}};function dl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ml=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),al(e.settings)&&(n.settings={inTangents:il(e.settings.inTangents,Array),outTangents:il(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;al(this.settings)&&(hl(this.settings.inTangents,e),hl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;al(this.settings)&&(gl(this.settings.inTangents,e),gl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,al(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ml.prototype.ValueTypeName=``,ml.prototype.TimeBufferType=Float32Array,ml.prototype.ValueBufferType=Float32Array,ml.prototype.DefaultInterpolation=ct;var _l=class extends ml{constructor(e,t,n){super(e,t,n)}};_l.prototype.ValueTypeName=`bool`,_l.prototype.ValueBufferType=Array,_l.prototype.DefaultInterpolation=st,_l.prototype.InterpolantFactoryMethodLinear=void 0,_l.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName=`color`;var yl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName=`number`;var bl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)on.slerpFlat(i,0,a,c-o,a,c,s);return i}},xl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};xl.prototype.ValueTypeName=`quaternion`,xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends ml{constructor(e,t,n){super(e,t,n)}};Sl.prototype.ValueTypeName=`string`,Sl.prototype.ValueBufferType=Array,Sl.prototype.DefaultInterpolation=st,Sl.prototype.InterpolantFactoryMethodLinear=void 0,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`vector`;var wl=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tl=class extends wl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},El=new er,eu=new U,tu=new U,nu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ru=new U,iu=new on,au=new U,ou=class extends ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,iu,au),au.x===1&&au.y===1&&au.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,iu,au.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ru,iu,au),au.x===1&&au.y===1&&au.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,iu,au.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},su=new U,cu=new H,lu=new H,uu=class extends ou{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){su.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(su.x,su.y).multiplyScalar(-e/su.z),su.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(su.x,su.y).multiplyScalar(-e/su.z)}getViewSize(e,t){return this.getViewBounds(e,cu,lu),t.subVectors(lu,cu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},du=class extends ou{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends nu{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pu=class extends wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mu=-90,hu=1,gu=class extends ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uu(mu,hu,e,t);r.layers=this.layers,this.add(r);let i=new uu(mu,hu,e,t);i.layers=this.layers,this.add(i);let a=new uu(mu,hu,e,t);a.layers=this.layers,this.add(a);let o=new uu(mu,hu,e,t);o.layers=this.layers,this.add(o);let s=new uu(mu,hu,e,t);s.layers=this.layers,this.add(s);let c=new uu(mu,hu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_u=class extends uu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vu=RegExp(`[\\[\\]\\.:\\/]`,`g`),yu=`[^\\[\\]\\.:\\/]`,bu=`((?:WC+[\\/:])*)`.replace(`WC`,yu),xu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yu),Su=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yu),Cu=RegExp(`^`+bu+`([^\\[\\]:\\/]+)?`+xu+Su+`$`),wu=[`material`,`materials`,`bones`,`map`],Tu=class{constructor(e,t,n){let r=n||Eu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Eu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vu,``)}static parseTrackName(e){let t=Cu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ed(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case P:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Eu.Composite=Tu,Eu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Eu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Eu.prototype.GetterByBindingType=[Eu.prototype._getValue_direct,Eu.prototype._getValue_array,Eu.prototype._getValue_arrayElement,Eu.prototype._getValue_toArray],Eu.prototype.SetterByBindingTypeAndVersioning=[[Eu.prototype._setValue_direct,Eu.prototype._setValue_direct_setNeedsUpdate,Eu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_array,Eu.prototype._setValue_array_setNeedsUpdate,Eu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_arrayElement,Eu.prototype._setValue_arrayElement_setNeedsUpdate,Eu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Eu.prototype._setValue_fromArray,Eu.prototype._setValue_fromArray_setNeedsUpdate,Eu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function td(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nd(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},rd={basic:{uniforms:yc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:yc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:yc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:yc([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:yc([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:yc([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:yc([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:yc([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:yc([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:yc([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:yc([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:yc([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:yc([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};rd.physical={uniforms:yc([rd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var id={r:0,b:0,g:0},ad=new er,od=new W;od.set(-1,0,0,0,1,0,0,0,1);function sd(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(id,xc(e)),n.buffers.color.setClear(id.r,id.g,id.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ts(new sc(1,1,1),new Tc({name:`BackgroundCubeMaterial`,uniforms:vc(rd.backgroundCube.uniforms),vertexShader:rd.backgroundCube.vertexShader,fragmentShader:rd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ad.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(od),l.material.toneMapped=G.getTransfer(i.colorSpace)!==R,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ts(new mc(2,2),new Tc({name:`BackgroundMaterial`,uniforms:vc(rd.background.uniforms),vertexShader:rd.background.vertexShader,fragmentShader:rd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==R,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function cd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ld(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ud(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new so,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fd=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sc(5,5,5),i=new Tc({name:`CubemapFromEquirect`,uniforms:vc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new gu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pd=256,md=3,hd=20,gd=256,_d=16,vd=3,yd=new U,bd=new K,xd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gu(1,10,null),this._boxMesh=new ts(new sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bd));let h=new gu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pd,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sd(e,!1,!1),n=Math.log2(e)-md;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`),this._integrationMaterial=Cd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_d);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vd)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hd}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Sd(e,t,n){return new fd(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function Cd(e,t,n){return new Tc({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wd(){return Cd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Td(){return Cd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ed(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ef(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function tf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?_a:ga)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function af(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Tn(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function of(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cf(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ro;u.setAttribute(`position`,new va([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new va([0,2,0,0,2,0],2));let d=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ts(u,d),p=new du(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new wn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ic(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var lf=new xn,uf=new ic(1,1),df=new ac(1),ff=new Tn,pf=new e,mf=new nc,hf=[],gf=[],_f=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function bf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hf[i];if(a===void 0&&(a=new Float32Array(i),hf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cf(e,t){let n=gf[t];n===void 0&&(n=new Int32Array(t),gf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2fv(this.addr,t),Sf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xf(n,t))return;e.uniform3fv(this.addr,t),Sf(n,t)}}function ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4fv(this.addr,t),Sf(n,t)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;yf.set(r),e.uniformMatrix2fv(this.addr,!1,yf),Sf(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;vf.set(r),e.uniformMatrix3fv(this.addr,!1,vf),Sf(n,r)}}function rp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;_f.set(r),e.uniformMatrix4fv(this.addr,!1,_f),Sf(n,r)}}function ip(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2iv(this.addr,t),Sf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xf(n,t))return;e.uniform3iv(this.addr,t),Sf(n,t)}}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4iv(this.addr,t),Sf(n,t)}}function cp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2uiv(this.addr,t),Sf(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xf(n,t))return;e.uniform3uiv(this.addr,t),Sf(n,t)}}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4uiv(this.addr,t),Sf(n,t)}}function fp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fp(uf):lf,n.setTexture2D(t||a,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pf,i)}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fp(df):mf,n.setTextureCube(t||a,i)}function gp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ff,i)}function _p(e,t){e.uniform1fv(this.addr,t)}function vp(e,t){let n=bf(t,this.size,2);e.uniform2fv(this.addr,n)}function yp(e,t){let n=bf(t,this.size,3);e.uniform3fv(this.addr,n)}function bp(e,t){let n=bf(t,this.size,4);e.uniform4fv(this.addr,n)}function xp(e,t){let n=bf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sp(e,t){let n=bf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cp(e,t){let n=bf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wp(e,t){e.uniform1iv(this.addr,t)}function Tp(e,t){e.uniform2iv(this.addr,t)}function Ep(e,t){e.uniform3iv(this.addr,t)}function em(e,t){e.uniform4iv(this.addr,t)}function tm(e,t){e.uniform1uiv(this.addr,t)}function nm(e,t){e.uniform2uiv(this.addr,t)}function rm(e,t){e.uniform3uiv(this.addr,t)}function im(e,t){e.uniform4uiv(this.addr,t)}function am(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i),o;xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fp(uf):lf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function om(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pf,a[e])}function sm(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i),o;xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fp(df):mf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cm(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ff,a[e])}var lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return wf;case 35664:return Tf;case 35665:return Ef;case 35666:return ep;case 35674:return tp;case 35675:return np;case 35676:return rp;case 5124:case 35670:return ip;case 35667:case 35671:return ap;case 35668:case 35672:return op;case 35669:case 35673:return sp;case 5125:return cp;case 36294:return lp;case 36295:return up;case 36296:return dp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return gp}}(t.type)}},um=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _p;case 35664:return vp;case 35665:return yp;case 35666:return bp;case 35674:return xp;case 35675:return Sp;case 35676:return Cp;case 5124:case 35670:return wp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ep;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return rm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return cm}}(t.type)}},dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fm=/(\w+)(\])?(\[|\.)?/g;function pm(e,t){e.seq.push(t),e.map[t.id]=t}function mm(e,t,n){let r=e.name,i=r.length;for(fm.lastIndex=0;;){let a=fm.exec(r),o=fm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pm(n,l===void 0?new lm(s,e,t):new um(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new dm(s),pm(n,e)),n=e}}}var hm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _m=37297,vm=0,ym=new W;function bm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var xm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Sm=new U;function Cm(e){return e!==``}function wm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(e){return e.replace(Em,th)}function th(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return eh(n)}var nh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(e){return e.replace(nh,ih)}function ih(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ah(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var oh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sh={302:`ENVMAP_MODE_REFRACTION`},ch={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return oh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ch[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cm).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cm).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cm).join(`
`)).length>0&&(g+=`
`)):(h=[ah(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cm).join(`
`),g=[ah(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=xm[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(ym,G.workingColorSpace,e);let t=`mat3( ${ym.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case R:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(Sm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sm.x.toFixed(4)}, ${Sm.y.toFixed(4)}, ${Sm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cm).join(`
`)),o=eh(o),o=wm(o,n),o=Tm(o,n),s=eh(s),s=wm(s,n),s=Tm(s,n),o=rh(o),s=rh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gm(i,i.VERTEX_SHADER,v),x=gm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bm(i,b,`vertex`),n=bm(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_m)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uh=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=uh++,this.code=e,this.usedTimes=0}};function ph(e,t,n,r,i,a){let o=new dr,s=new dh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rd[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ft.length-1:null,envMapSize:N?ft[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rd[t];n=Sc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _h(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hh),r.length>1&&r.sort(t||gh),i.length>1&&i.sort(t||gh)}}}function vh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _h,e.set(t,[i])):n>=r.length?(i=new _h,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var bh=0;function xh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sh(e){let t=new yh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(xh);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=bh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Ch(e){let t=new Sh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function wh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ch(e),t.set(n,[a])):r>=i.length?(a=new Ch(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Th=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eh=`uniform sampler2D shadow_pass;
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
}`,eg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],tg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ng=new er,rg=new U,ig=new U;function ag(e,t,n){let r=new Es,a=new H,o=new H,c=new Sn,l=new nl,u=new rl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Tc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Th,fragmentShader:Eh}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ro;y.setAttribute(`position`,new ha(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ts(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new wn(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ic(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new fd(a.x),p.map.depthTexture=new ac(a.x,h)):(p.map=new wn(a.x,a.y),p.map.depthTexture=new ic(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rg.setFromMatrixPosition(d.matrixWorld),e.position.copy(rg),ig.copy(e.position),ig.add(eg[t]),e.up.copy(tg[t]),e.lookAt(ig),e.updateMatrixWorld(),n.makeTranslation(-rg.x,-rg.y,-rg.z),ng.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ng,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function og(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Sn().fromArray(ne),N=new Sn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function sg(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function P(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[ho]:e.REPEAT,[uc]:e.CLAMP_TO_EDGE,[pc]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,u.maxTextureSize);t=xe(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=A(i,t);if(i.isDepthTexture)p=k(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=ed(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=ed(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=Se(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):P(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(u.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=P,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function cg(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`,dg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tc({vertexShader:lg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ts(new mc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fg=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new dg,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new H,O=null,k=null,A=new uu;A.viewport=new Sn;let te=new uu;te.viewport=new Sn;let j=[A,te],M=new _u,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ic(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;P(M,i);for(let e=0;e<a.length;e++)P(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new td;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new uu,o.layers.enable(n),o.viewport=new Sn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new oc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},pg=new er,mg=new W;mg.set(-1,0,0,0,1,0,0,0,1);function hg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function gg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vg=null,yg=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,P=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new Sn,he=new Sn,ge=null,_e=new K(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new Sn(0,0,ye,be),Te=new Sn(0,0,ye,be),Ee=!1,et=new Es,tt=new tc,nt=!1,rt=!1,it=new er,at=new U,ot=new Sn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,R,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,V,rn,an,H,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,W,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,W,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function sn(){dt=new ef(F),dt.init(),an=new cg(F,dt),ft=new ud(F,dt,e,an),I=new og(F,dt),ft.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new rf(F),L=new mh,R=new sg(F,dt,I,L,ft,an,mt),ht=new Ed(N),gt=new nd(F),H=new cd(F,gt),_t=new tf(F,gt,mt,H),bt=new of(F,_t,gt,H,mt),nn=new af(F,ft,R),Et=new dd(L),St=new ph(N,ht,dt,ft,H,Et),Ct=new hg(N,L),wt=new vh,Tt=new wh(dt),tn=new sd(N,ht,I,bt,S,c),en=new ag(N,bt,ft),on=new gg(F,mt,ft,I),V=new ld(F,dt,mt),rn=new nf(F,dt,mt),mt.programs=St.programs,N.capabilities=ft,N.extensions=dt,N.properties=L,N.renderLists=wt,N.shadowMap=en,N.state=I,N.info=mt}C!==1009&&(ie=new cf(C,t.width,t.height,o,r,i));let cn=new fg(N,F);function W(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ae=!0}function ln(){xt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;sn(),mt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial&&St.releaseShaderCache(e))})(e),L.remove(e)}(t)}function fn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),nt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=cn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,W,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),tn.dispose(),wt.dispose(),Tt.dispose(),R.dispose(),L.dispose(),ht.dispose(),bt.dispose(),_t.dispose(),H.dispose(),on.dispose(),St.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?N.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:G.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Et.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Et.numPlanes||b.numIntersection!==Et.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Tn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,R),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,R),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,R),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&nn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(vg===null&&(vg=new ps(_g,16,16,k,_),vg.name=`DFG_LUT`,vg.minFilter=s,vg.magFilter=s,vg.wrapS=uc,vg.wrapT=uc,vg.generateMipmaps=!1,vg.needsUpdate=!0),vg)),E){if(O.setValue(F,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Ct.refreshFogUniforms(A,a),Ct.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}hm.upload(F,En(b),A,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hm.upload(F,En(b),A,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;H.setup(i,r,c,n,l);let g,v=V;if(l!==null&&(g=gt.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),M=Tt.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=Et.init(this.clippingPlanes,rt))===!0&&Et.setGlobalState(this.clippingPlanes,t),P!==null&&en.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),M=re.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new td;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(_e),(ve=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&Et.setGlobalState(N.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),N.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=St.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;P!==null&&P.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ie!==null&&(de===null||n)&&ie.begin(N,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,de),M=Tt.get(e,re.length),M.init(t),M.state.textureUnits=R.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,vt,t.reversedDepth),rt=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,rt),j=wt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,N.sortObjects)}_n(e,t,0,N.sortObjects),j.finish(),P!==null&&P.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Se,Ce),(ct=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&tn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Et.beginShadows();let i=M.state.shadowsArray;if(en.render(i,e,t),nt===!0&&Et.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(j,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&tn.render(e),vn(j,e,t)}de!==null&&ue===0&&(R.updateMultisampleRenderTarget(de),R.updateRenderTargetMipmap(de)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),H.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],R.setTextureUnits(M.state.textureUnits),nt===!0&&Et.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{let e=de===null?null:L.get(de).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=nr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(l),an.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=de===null?null:L.get(de).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),H.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},Y=class extends Error{code;at;trace;reason;output;constructor(e,t,n){super(`${e}: ${t}`,n?.cause===void 0?void 0:{cause:n.cause}),this.name=`PurrError`,this.code=e,n?.at&&(this.at=n.at),n?.trace&&(this.trace=n.trace),n?.reason!==void 0&&(this.reason=n.reason),n?.output&&(this.output=n.output)}};function bg(e){if(e===null)return`null`;if(e===void 0)return`undefined`;if(typeof e==`string`)return e.length>40?`a string`:JSON.stringify(e);if(typeof e==`function`)return`a function${e.name?` (${e.name})`:``}`;if(typeof e==`object`){let t=e.constructor?.name;return t&&t!==`Object`?`${/^[AEIOU]/.test(t)?`an`:`a`} ${t}`:`an object`}return String(e)}function X(e,t=`Call it in a @simulate, @on or @command method.`){return new Y(`PWB0015`,`${e} only works in simulated code. ${t}`)}var xg=new Float32Array(1),Sg=new Int32Array(xg.buffer),Cg=(e,t)=>e<<t|e>>>32-t;function wg(...e){let t=e.map(e=>(xg[0]=e+0,e===e?Sg[0]:-4194304)),n;if(t.length===4){let e=(e,n)=>Math.imul(Cg(e+Math.imul(t[n],0x85ebca77)|0,13),0x9e3779b1);n=Cg(e(4901258280,0),1)+Cg(e(0x85ebca77,1),7)+Cg(e(0,2),12)+Cg(e(-0x9e3779b1,3),18)+16|0}else{n=374761393+t.length*4|0;for(let e of t)n=Math.imul(Cg(n+Math.imul(e,0xc2b2ae3d)|0,17),668265263)}return n=Math.imul(n^n>>>15,0x85ebca77),((n=Math.imul(n^n>>>13,0xc2b2ae3d))^n>>>16)&0x7fffffff}var Tg=class e{static zero=new e(0,0);static one=new e(1,1);x;y;constructor(e=0,t=0){this.x=e,this.y=t,Object.freeze(this)}add(t){return new e(this.x+t.x,this.y+t.y)}sub(t){return new e(this.x-t.x,this.y-t.y)}mul(t){return new e(this.x*t.x,this.y*t.y)}scale(t){return new e(this.x*t,this.y*t)}div(t){return new e(this.x/t,this.y/t)}neg(){return new e(-this.x,-this.y)}dot(e){return this.x*e.x+this.y*e.y}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(e){return this.sub(e).length()}normalized(){let t=this.dot(this);return t<=11754943508222875e-54||t!==t?e.zero:this.scale(1/Math.sqrt(t))}lerp(t,n){return new e(this.x+(t.x-this.x)*n,this.y+(t.y-this.y)*n)}hash(){return wg(this.x,this.y)}equals(e){return this.x===e.x&&this.y===e.y}toString(){return`(${this.x}, ${this.y})`}},Z=class e{static zero=new e(0,0,0);static one=new e(1,1,1);static up=new e(0,1,0);static down=new e(0,-1,0);static right=new e(1,0,0);static left=new e(-1,0,0);static forward=new e(0,0,1);static back=new e(0,0,-1);x;y;z;constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n,Object.freeze(this)}add(t){return new e(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new e(this.x-t.x,this.y-t.y,this.z-t.z)}mul(t){return new e(this.x*t.x,this.y*t.y,this.z*t.z)}scale(t){return new e(this.x*t,this.y*t,this.z*t)}div(t){return new e(this.x/t,this.y/t,this.z/t)}neg(){return new e(-this.x,-this.y,-this.z)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}cross(t){return new e(this.y*t.z-this.z*t.y,this.z*t.x-this.x*t.z,this.x*t.y-this.y*t.x)}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(e){return this.sub(e).length()}normalized(){let t=this.dot(this);return t<=11754943508222875e-54||t!==t?e.zero:this.scale(1/Math.sqrt(t))}lerp(t,n){return new e(this.x+(t.x-this.x)*n,this.y+(t.y-this.y)*n,this.z+(t.z-this.z)*n)}moveTowards(e,t){let n=e.sub(this),r=n.length();return r<=t||r===0?e:this.add(n.scale(t/r))}hash(){return wg(this.x,this.y,this.z)}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z}toString(){return`(${this.x}, ${this.y}, ${this.z})`}},Eg=class e{static identity=new e(0,0,0,1);x;y;z;w;constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r,Object.freeze(this)}static axisAngle(t,n){let r=t.normalized(),i=Math.sin(n/2);return new e(r.x*i,r.y*i,r.z*i,Math.cos(n/2))}static euler(t,n,r){return e.axisAngle(Z.up,n).mul(e.axisAngle(Z.right,t)).mul(e.axisAngle(Z.forward,r))}static lookRotation(t,n=Z.up){let r=t.normalized();if(r.lengthSq()===0)return e.identity;let i=n.cross(r);i.length()<1e-5&&(i=Math.abs(r.y)<.9?Z.up.cross(r):Z.right.cross(r)),i=i.normalized();let a=r.cross(i),o=i.x,s=a.x,c=r.x,l=i.y,u=a.y,d=r.y,f=i.z,p=a.z,m=r.z,h=o+u+m;if(h>0){let t=Math.sqrt(h+1)*2;return new e((p-d)/t,(c-f)/t,(l-s)/t,t/4)}if(o>u&&o>m){let t=Math.sqrt(1+o-u-m)*2;return new e(t/4,(s+l)/t,(c+f)/t,(p-d)/t)}if(u>m){let t=Math.sqrt(1+u-o-m)*2;return new e((s+l)/t,t/4,(d+p)/t,(c-f)/t)}let g=Math.sqrt(1+m-o-u)*2;return new e((c+f)/g,(d+p)/g,g/4,(l-s)/g)}mul(t){return new e(this.w*t.x+this.x*t.w+this.y*t.z-this.z*t.y,this.w*t.y-this.x*t.z+this.y*t.w+this.z*t.x,this.w*t.z+this.x*t.y-this.y*t.x+this.z*t.w,this.w*t.w-this.x*t.x-this.y*t.y-this.z*t.z)}rotate(e){let t=new Z(this.x,this.y,this.z).cross(e).scale(2);return e.add(t.scale(this.w)).add(new Z(this.x,this.y,this.z).cross(t))}inverse(){let t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t===0?e.identity:new e(-this.x/t,-this.y/t,-this.z/t,this.w/t)}forward(){return this.rotate(Z.forward)}hash(){return wg(this.x,this.y,this.z,this.w)}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z&&this.w===e.w}toString(){return`(${this.x}, ${this.y}, ${this.z}, ${this.w})`}};Object.freeze({send(e,t){throw S_(`Match.send(...)`)},get deltaTime(){throw S_(`Match.deltaTime`,`Read it in a simulated method.`)},get fixedDeltaTime(){throw S_(`Match.fixedDeltaTime`,`Read it in a simulated method.`)},get time(){throw S_(`Match.time`,`Read it in a simulated method.`)},get fixedTime(){throw S_(`Match.fixedTime`,`Read it in a simulated method.`)},get unscaledDeltaTime(){throw S_(`Match.unscaledDeltaTime`,`Read it in a simulated method.`)},get unscaledTime(){throw S_(`Match.unscaledTime`,`Read it in a simulated method.`)},get timeScale(){throw S_(`Match.timeScale`,`Read it in a simulated method.`)},set timeScale(e){throw S_(`Match.timeScale`,`Set it in a simulated method.`)},get tick(){throw S_(`Match.tick`,`Read it in a simulated method.`)},get dt(){throw S_(`Match.dt`,`Read it in a simulated method.`)},get t(){throw S_(`Match.t`,`Read it in a simulated method.`)},wait(e){throw S_(`Match.wait(...)`,`Await it in an async simulated method.`)},nextTick(){throw S_(`Match.nextTick()`,`Await it in an async simulated method.`)},finish(){throw S_(`Match.finish()`,`Call it in a simulated method.`)}});var e_;{let e=e_||={};class t{}e.Started=t;class n{}e.EarlySpawned=n;class r{}e.Spawned=r;class i{}e.Destroyed=i;class a{}e.PlayerJoined=a;class o{}e.PlayerLeft=o;class s{}e.Shown=s;class c{}e.Hidden=c}var t_=class{},n_;{let e=n_||={};e.start=function(e,t,...n){let r=typeof e==`function`?e[a_]:void 0;if(!r)throw new Y(`PWB0013`,`Workers.start's first value must be a class's @worker method, as in Workers.start(Terrain.buildHeights, { priority: "urgent" }, seed, 32), not ${bg(e)}. A @worker is a \`static async\` method of a class that extends Simulated, in a project built with purr() of @purrnet/vite.`);if(typeof t!=`object`||!t)throw new Y(`PWB0013`,`Workers.start's second value must be its options, { priority: "urgent" } or {}, not ${bg(t)}. The worker's own values come after it: Workers.start(worker, {}, ...values).`);return new c_(r,n,t.priority===void 0?-1:i_(t.priority,`Workers.start's priority`))}}var r_=[`normal`,`urgent`,`background`];function i_(e,t){let n=r_.indexOf(e);if(n<0)throw new Y(`PWB0013`,`${t} must be "normal", "urgent" or "background", not ${bg(e)}`);return n}var a_=Symbol(`purr.beginWork`),o_=null;function s_(e,t,n,r){if(e.serial!==t||!e.pending)return n(r);let i=null;queueMicrotask(()=>{i=o_,o_=e});let a=o_;o_=e;try{return n(r)}finally{o_=a,queueMicrotask(()=>{o_=i})}}var c_=class{promise;host=null;work=null;awaited=[];constructor(e,t,n){this.promise=new Promise((r,i)=>{let a=e(t,n,e=>{this.over(),r(e)},e=>{this.over(),i(e)});this.host=a.host,this.work=a.work}),this.work||this.over()}over(){this.host=null,this.work=null,this.awaited=null}get then(){let e=this.promise,t=o_;if(!t)return(t,n)=>e.then(t,n);let n=t.serial,r=this.awaited;return r&&!r.some(e=>e.wait===t&&e.serial===n)&&r.push({wait:t,serial:n}),(r,i)=>e.then(r&&(e=>s_(t,n,r,e)),i&&(e=>s_(t,n,i,e)))}catch(e){return this.then(void 0,e)}finally(e){return e?this.then(t=>Promise.resolve(e()).then(()=>t),t=>Promise.resolve(e()).then(()=>{throw t})):this.then()}cancel(){let{host:e,work:t,awaited:n}=this;if(e&&t){this.over(),e.endWork(t);for(let{wait:e,serial:t}of n??[])e.serial===t&&e.pending&&e.forget()}}setPriority(e){let t=i_(e,`A task's priority`);this.host&&this.work&&this.host.workPriority(this.work,t)}},l_;{let e=l_||={};e.Tick=Object.freeze({}),e.Physics=Object.freeze({})}var u_=Symbol(`purr.physicsComponent`),d_=Symbol(`purr.simulated`),f_=Symbol(`purr.definedEntity`),p_=Symbol(`purr.isDefinedEntity`),m_=Symbol(`purr.event`),h_=Symbol(`purr.input`),g_=Symbol(`purr.entity`),__=Symbol(`purr.host`),v_=!1,y_=[],b_=class{constructor(){if(!v_){let e=new.target?x_(new.target):`A simulated class`;throw new Y(`PWB0015`,`${e} is an entity, so it can't be made with new. Use ${e}.spawn({ ... }) in simulated code, and sim.entities(${e}) on the page.`)}}get parent(){return this[__].parentOf(this[g_])}setParent(e,t=!0){throw S_(`setParent(...)`)}get localPosition(){return this[__].localPositionOf(this[g_])??Z.zero}set localPosition(e){throw C_(this,`localPosition`)}get localRotation(){return this[__].localRotationOf(this[g_])??Eg.identity}set localRotation(e){throw C_(this,`localRotation`)}get localScale(){return this[__].localScaleOf(this[g_])??Z.one}set localScale(e){throw C_(this,`localScale`)}get position(){return this[__].positionOf(this[g_])??Z.zero}set position(e){throw C_(this,`position`)}get rotation(){return this[__].rotationOf(this[g_])??Eg.identity}set rotation(e){throw C_(this,`rotation`)}get owner(){return this[__].ownerOf(this[g_])}get isOwner(){return this[__].isOwner(this[g_])}get alive(){return this[__].isAlive(this[g_])}get local(){return!1}send(e,t){throw S_(`${x_(this.constructor)}.send(...)`)}giveOwnership(e){throw S_(`${x_(this.constructor)}.giveOwnership(...)`)}removeOwnership(){throw S_(`${x_(this.constructor)}.removeOwnership()`)}snap(){throw S_(`${x_(this.constructor)}.snap()`)}destroy(){throw S_(`${x_(this.constructor)}.destroy()`)}static spawn(e){throw S_(`${x_(this)}.spawn(...)`)}static findAll(){throw S_(`${x_(this)}.findAll()`,`On the page, use sim.entities(${x_(this)}).`)}};function x_(e){return e[d_]?.name??e[m_]?.name??e.name}function S_(e,t=`Send a @command from the page instead.`){return X(e,t)}function C_(e,t){return new Y(`PWB0015`,`The page can't set ${x_(e.constructor)}'s ${t}. Change it in a @command method the page calls.`+(/osition|otation|Scale/.test(t)?` To move only the model, move a child of it.`:``))}function w_(e,t){if(typeof e!=`function`||!(e.prototype instanceof b_))return null;let n=e[d_];if(!n)throw new Y(`PWB0016`,`${t}: ${e.name} isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return n}function T_(e){let t=E_.get(e);if(t)return t;let n=[];for(let t=e;typeof t==`function`;t=Object.getPrototypeOf(t))Object.hasOwn(t,d_)&&n.unshift(t[d_]);return t=new Map(n.flatMap(e=>Object.entries(e.fields).map(([t,n])=>[t,{component:e.component,purr:n}]))),E_.set(e,t),t}var E_=new WeakMap,e1=new WeakMap;function t1(e){if(e instanceof b_||e&&typeof e==`object`&&g_ in e)return e[g_]}var n1=[];function r1(e,t){if(!e||typeof e!=`object`||!(p_ in e))return null;let n=e[f_];if(!n)throw new Y(`PWB0016`,`${t}: this defineEntity isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return n}var i1=[],a1=new Map;function o1(e,t,n,r){let i,a=-1,o=null;Object.defineProperty(e,t,{configurable:!0,get(){let e=this[__];return(e!==i||e.schemaGen!==a)&&(o=e.fieldAt(n,r),i=e,a=e.schemaGen),e.fieldOf(this[g_],o)},set(e){throw C_(this,t)}})}function s1(e,t){Object.defineProperty(e,d_,{value:Object.freeze(t)}),i1.push({type:e,info:t});let n=e.prototype;for(let[e,r]of Object.entries(t.fields))o1(n,e,t.component,r);for(let[n,r]of Object.entries(t.staticFields)){let i=e[n];Object.defineProperty(e,n,{configurable:!0,get(){let e=y_.find(e=>e.matchesGame(t.game)),n=e&&t.statics?e.singleValues(t.statics)?.[r]:void 0;return n===void 0?i:n},set(e){throw new Y(`PWB0015`,`The page can't set ${t.name}.${n}. Change it in a @command method the page calls.`)}})}for(let[e,{command:r,values:i}]of Object.entries(t.commands)){let a=Object.keys(i),o=Object.values(i);Object.defineProperty(n,e,{configurable:!0,writable:!0,value(...n){if(!(this instanceof b_)||!this[__])throw new Y(`PWB0013`,`${t.name}.${e} must be called on an entity from sim.entities(${t.name}), not ${bg(this)}`);if(n.length>a.length)throw new Y(`PWB0013`,`${t.name}.${e} takes ${a.length?a.join(`, `):`nothing`}, not ${n.length} values. Pass entity references explicitly. Omit physics components, PurrAnimator and the final sender?: Sender. The match supplies them.`);let i={};o.forEach((e,t)=>{n[t]!==void 0&&(i[e]=n[t])}),this[__].sendCommand(r,i,this[g_])}})}t.workers?.length&&function(e,t,n){for(let{method:r,worker:i,values:a,priority:o}of t.workers??[]){let s=Object.keys(a),c=Object.values(a),l=`${t.name}.${r}`,u=o?r_.indexOf(o):0,d={};s.forEach((e,t)=>{c[t]!==e&&(d[c[t]]=e)});let f=(e,r,a,o)=>{let f=y_.find(e=>e.matchesGame(t.game))??n;if(!f)throw new Y(`PWB0018`,`${l} needs a compiled worker. Rebuild the Cheetah game and reload the page.`);let p={};for(let t=0;t<s.length;t++){if(e[t]===void 0)throw new Y(`PWB0013`,`${l} needs ${s[t]}. It takes ${s.join(`, `)}.`);p[c[t]]=e[t]}if(e.length>s.length)throw new Y(`PWB0013`,`${l} takes ${s.length?s.join(`, `):`nothing`}, not ${e.length} values`);return{host:f,work:f.startWork(i,l,p,d,r<0?u:r,a,o)}},p=(...e)=>new Promise((t,n)=>{let r=o_;if(!r){f(e,-1,t,n);return}let i=r.serial,a=e=>{s_(r,i,n,e)};try{f(e,-1,e=>{s_(r,i,t,e)},a)}catch(e){a(e)}});Object.defineProperty(p,a_,{value:f}),Object.defineProperty(p,"name",{value:r}),Object.defineProperty(e,r,{configurable:!0,writable:!0,value:p})}}(e,t,t.workerHost);for(let e of t.waits??[]){let t=Object.getOwnPropertyDescriptor(n,e)?.value;if(typeof t!=`function`)continue;let r=new c1,i=function(e){if(r.waiting(this))return;let n=r.enter(this),i;try{i=t.call(this,e)}finally{r.leave(n,i)}};Object.defineProperty(i,"length",{value:t.length}),Object.defineProperty(n,e,{configurable:!0,writable:!0,value:i})}}var c1=class{states=new WeakMap;waiting(e){return this.states.get(e)?.pending===!0}enter(e){let t=this.states.get(e);if(!t){let n=this.states,r={pending:!1,serial:0,before:null,forget:()=>{r.pending=!1,n.get(e)===r&&n.delete(e)},done:()=>{r.pending=!1},failed:e=>{r.pending=!1,function(e){if(e instanceof Y&&(e.code===`PWB0019`||e.code===`PWB0005`))return;let t=globalThis.reportError;typeof t==`function`?t(e):setTimeout(()=>{throw e})}(e)}};this.states.set(e,t=r)}return t.pending=!0,t.serial++,t.before=o_,o_=t,t}leave(e,t){o_=e.before,e.before=null,!t||typeof t.then!=`function`?e.pending=!1:t.then(e.done,e.failed)}},l1=class{[u_]=`Animator.Animated`;controller;applyRootMotion;speed;layerCount=0;parameterCount=0;isInitialized=!0;constructor(e={}){this.controller=e.controller,this.applyRootMotion=e.applyRootMotion??!1,this.speed=e.speed??1}static stringToHash(e){let t=new TextEncoder().encode(e),n=0xffffffff;for(let e of t){n^=e;for(let e=0;e<8;e++)n=n&1?n>>>1^0xedb88320:n>>>1}return~n|0}getFloat(e){throw X(`PurrAnimator.getFloat(...)`)}getBool(e){throw X(`PurrAnimator.getBool(...)`)}getInteger(e){throw X(`PurrAnimator.getInteger(...)`)}setFloat(e,t,n,r){throw X(`PurrAnimator.setFloat(...)`)}setBool(e,t){throw X(`PurrAnimator.setBool(...)`)}setInteger(e,t){throw X(`PurrAnimator.setInteger(...)`)}setTrigger(e){throw X(`PurrAnimator.setTrigger(...)`)}resetTrigger(e){throw X(`PurrAnimator.resetTrigger(...)`)}getLayerWeight(e){throw X(`PurrAnimator.getLayerWeight(...)`)}setLayerWeight(e,t){throw X(`PurrAnimator.setLayerWeight(...)`)}getLayerIndex(e){throw X(`PurrAnimator.getLayerIndex(...)`)}getCurrentStateInfo(e){throw X(`PurrAnimator.getCurrentStateInfo(...)`)}getNextStateInfo(e){throw X(`PurrAnimator.getNextStateInfo(...)`)}getTransitionInfo(e){throw X(`PurrAnimator.getTransitionInfo(...)`)}isInTransition(e){throw X(`PurrAnimator.isInTransition(...)`)}hasState(e,t){throw X(`PurrAnimator.hasState(...)`)}play(e,t,n){throw X(`PurrAnimator.play(...)`)}crossFade(e,t,n,r){throw X(`PurrAnimator.crossFade(...)`)}crossFadeInFixedTime(e,t,n,r){throw X(`PurrAnimator.crossFadeInFixedTime(...)`)}rebind(){throw X(`PurrAnimator.rebind(...)`)}},u1=`Animator.Animated`,d1=Symbol(`purr.animator`),f1=new Map;function p1(e){if(typeof e==`number`)return e;let t=f1.get(e);return t===void 0&&(f1.size===1024&&f1.clear(),f1.set(e,t=l1.stringToHash(e))),t}function m1(e,t){let{host:n,entity:r}=e[d1];return n.componentField(r,u1,t)}function h1(e,t,n){let r=m1(e,`shownStates`),i=r?r.length/2:0,a=t>=0&&t<i?r[n?t+i:t]:void 0;return a&&a.state>=0?a:void 0}function g1(e){return Object.freeze({fullPathHash:e?.fullPathHash??0,shortNameHash:e?.shortNameHash??0,tagHash:e?.tagHash??0,normalizedTime:e?.normalizedTime??0,length:e?.length??0,speed:e?.speed??1,speedMultiplier:e?.speedMultiplier??1,loop:e?.loop??!1,isName:t=>e!==void 0&&(e.shortNameHash===p1(t)||e.fullPathHash===p1(t)),isTag:t=>e!==void 0&&e.tagHash===p1(t)})}function _1(e,t){let n=m1(e,`parameterHashes`)?.indexOf(p1(t))??-1;return n<0?0:m1(e,`values`)?.[n]??0}var v1=(e,t)=>({enumerable:!0,get(){return m1(this,e)??t},set(){throw new Y(`PWB0015`,`The page can't set anim.${e}: the animator is the match's. Change it in a @simulate or @command method that asks for the PurrAnimator.`)}}),y1=e=>({enumerable:!0,get:e}),b1=Object.create(l1.prototype,{speed:v1(`speed`,1),applyRootMotion:v1(`applyRootMotion`,!1),layerCount:y1(function(){return m1(this,`layerNames`)?.length??0}),parameterCount:y1(function(){return m1(this,`values`)?.length??0}),isInitialized:y1(function(){return m1(this,`speed`)!==void 0}),controller:y1(function(){let{host:e,entity:t}=this[d1];for(let{def:n,info:r}of n1){let i=r.slots.find(e=>e.componentName===u1);if(i&&e.matchesGame(r.game)&&e.valuesByName(t,r.component.name))return n.components[i.key].controller}})});Object.assign(b1,{getFloat(e){return _1(this,e)},getBool(e){return _1(this,e)!==0},getInteger(e){return Math.trunc(_1(this,e))},getLayerWeight(e){return e===0?1:m1(this,`weights`)?.[e]??0},getLayerIndex(e){return m1(this,`layerNames`)?.indexOf(e)??-1},getCurrentStateInfo(e=0){return g1(h1(this,e,!1))},getNextStateInfo(e=0){return g1(h1(this,e,!0))},getTransitionInfo(e=0){return function(e){return Object.freeze({userNameHash:e?.nameHash??0,normalizedTime:e?.normalizedTime??0,duration:e?.duration??0,anyState:e?.anyState??!1,isUserName:t=>e!==void 0&&e.nameHash===p1(t)})}(h1(this,e,!0)&&m1(this,`shownTransitions`)?.[e])},isInTransition(e=0){return h1(this,e,!0)!==void 0},hasState(e,t){let n=p1(t);return m1(this,`states`)?.some(t=>t.layer===e&&(t.hash===n||t.pathHash===n))??!1}});var x1=new WeakMap,S1;{let e=S1||={};e.gravity=new Z(0,-10,0),e.substeps=4,e.hitSpeed=1,e.bounceSpeed=1,e.sleeping=!0;class t{[u_]=`Box3D.Body`;type;position;rotation;velocity;angularVelocity;impulse;angularImpulse;gravityScale;linearDamping;angularDamping;bullet;asleep;rewind;mass;layer;mask;group;force;torque;sleepSpeed;enabled;sleeping;lockPositionX;lockPositionY;lockPositionZ;lockRotationX;lockRotationY;lockRotationZ;constructor(e={}){this.type=e.type??`dynamic`,this.position=e.position??Z.zero,this.rotation=e.rotation??Eg.identity,this.velocity=e.velocity??Z.zero,this.angularVelocity=e.angularVelocity??Z.zero,this.impulse=Z.zero,this.angularImpulse=Z.zero,this.gravityScale=e.gravityScale??1,this.linearDamping=e.linearDamping??0,this.angularDamping=e.angularDamping??0,this.bullet=e.bullet??!1,this.asleep=e.asleep??!1,this.rewind=e.rewind??!1,this.mass=e.mass??0,this.layer=e.layer??1,this.mask=e.mask??-1,this.group=e.group??0,this.force=Z.zero,this.torque=Z.zero,this.sleepSpeed=e.sleepSpeed??.05,this.enabled=e.enabled??!0,this.sleeping=e.sleeping??!0,this.lockPositionX=e.lockPositionX??!1,this.lockPositionY=e.lockPositionY??!1,this.lockPositionZ=e.lockPositionZ??!1,this.lockRotationX=e.lockRotationX??!1,this.lockRotationY=e.lockRotationY??!1,this.lockRotationZ=e.lockRotationZ??!1}}e.Body=t;class n{[u_]=`Box3D.Box`;size;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.size=e.size??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??Eg.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.BoxCollider=n;class r{[u_]=`Box3D.Sphere`;radius;offset;density;friction;bounce;trigger;enabled;constructor(e={}){this.radius=e.radius??.5,this.offset=e.offset??Z.zero,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.SphereCollider=r;class i{[u_]=`Box3D.Capsule`;radius;height;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.radius=e.radius??.5,this.height=e.height??2,this.offset=e.offset??Z.zero,this.rotation=e.rotation??Eg.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.CapsuleCollider=i;class a{[u_]=`Box3D.HullCollider`;vertices;scale;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.vertices=[...e.vertices??[]],this.scale=e.scale??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??Eg.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.HullCollider=a;class o{[u_]=`Box3D.MeshCollider`;vertices;indices;scale;offset;rotation;friction;bounce;enabled;constructor(e={}){this.vertices=[...e.vertices??[]],this.indices=[...e.indices??[]],this.scale=e.scale??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??Eg.identity,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.enabled=e.enabled??!0}}e.MeshCollider=o;class s{[u_]=`Box3D.CharacterController`;radius;height;offset;slopeLimit;stepOffset;skinWidth;minMoveDistance;velocity;collisionFlags;enabled;detectCollisions;constructor(e={}){this.radius=e.radius??.5,this.height=e.height??2,this.offset=e.offset??Z.zero,this.slopeLimit=e.slopeLimit??45,this.stepOffset=e.stepOffset??.3,this.skinWidth=e.skinWidth??.08,this.minMoveDistance=e.minMoveDistance??.001,this.velocity=Z.zero,this.collisionFlags=0,this.enabled=e.enabled??!0,this.detectCollisions=e.detectCollisions??!0}get isGrounded(){return!!(this.collisionFlags&4)}move(e){throw X(`Physics3D.CharacterController.move(...)`)}simpleMove(e){throw X(`Physics3D.CharacterController.simpleMove(...)`)}}e.CharacterController=s;class c{[u_]=`Box3D.Wheel`;center;rotation;radius;mesh;mass;wheelDampingRate;suspensionDistance;suspensionSpring;forceAppPointDistance;forwardFriction;sidewaysFriction;suspensionExpansionLimited;motorTorque;brakeTorque;steerAngle;enabled;layer;mask;sprungMass;rotationSpeed;rpm;isGrounded;constructor(e={}){this.center=e.center??Z.zero,this.rotation=e.rotation??Eg.identity,this.radius=e.radius??.5,this.mesh=e.mesh,this.mass=e.mass??20,this.wheelDampingRate=e.wheelDampingRate??.25,this.suspensionDistance=e.suspensionDistance??.3,this.suspensionSpring={spring:35e3,damper:4500,targetPosition:.5,...e.suspensionSpring},this.forceAppPointDistance=e.forceAppPointDistance??0,this.forwardFriction={extremumSlip:.4,extremumValue:1,asymptoteSlip:.8,asymptoteValue:.5,stiffness:1,...e.forwardFriction},this.sidewaysFriction={extremumSlip:.2,extremumValue:1,asymptoteSlip:.5,asymptoteValue:.75,stiffness:1,...e.sidewaysFriction},this.suspensionExpansionLimited=e.suspensionExpansionLimited??!1,this.motorTorque=e.motorTorque??0,this.brakeTorque=e.brakeTorque??0,this.steerAngle=e.steerAngle??0,this.enabled=e.enabled??!0,this.layer=e.layer??1,this.mask=e.mask??-1,this.sprungMass=e.sprungMass??0,this.rotationSpeed=e.rotationSpeed??0,this.rpm=this.rotationSpeed/6,this.isGrounded=!1}groundHit(){throw this.unbound(`groundHit()`)}worldPose(){throw this.unbound(`worldPose()`)}configureVehicleSubsteps(e,t,n){throw X(`Physics3D.WheelCollider.configureVehicleSubsteps(...)`)}resetSprungMasses(){throw X(`Physics3D.WheelCollider.resetSprungMasses()`)}unbound(e){return new Y(`PWB0015`,`This wheel is defineEntity's description of one, which is nowhere, so ${e} has no answer. Ask a car's own: car.frontLeft.`+e)}}e.WheelCollider=c;class l{[u_]=`Box3D.Car`;throttle;steer;brake;handbrake;drive;topSpeed;reverseSpeed;acceleration;brakeForce;steerAngle;steerAngleAtTopSpeed;steerSpeed;antiRoll;downforce;speed;constructor(e={}){this.throttle=e.throttle??0,this.steer=e.steer??0,this.brake=e.brake??0,this.handbrake=e.handbrake??!1,this.drive=e.drive??`rear`,this.topSpeed=e.topSpeed??40,this.reverseSpeed=e.reverseSpeed??10,this.acceleration=e.acceleration??6,this.brakeForce=e.brakeForce??9,this.steerAngle=e.steerAngle??35,this.steerAngleAtTopSpeed=e.steerAngleAtTopSpeed??8,this.steerSpeed=e.steerSpeed??120,this.antiRoll=e.antiRoll??.5,this.downforce=e.downforce??.3,this.speed=0}}e.Car=l;class u{}e.Touched=u;class d{}e.Parted=d;class f{}e.Hit=f;class p{}e.JointBroke=p,e.raycast=function(e,t,n){throw X(`Physics3D.raycast(...)`)},e.raycastAll=function(e,t,n){throw X(`Physics3D.raycastAll(...)`)},e.cast=function(e,t,n,r){throw X(`Physics3D.cast(...)`)},e.castAll=function(e,t,n,r){throw X(`Physics3D.castAll(...)`)},e.sweep=function(e,t,n){throw X(`Physics3D.sweep(...)`)},e.sweepAll=function(e,t,n){throw X(`Physics3D.sweepAll(...)`)},e.overlap=function(e,t,n){throw X(`Physics3D.overlap(...)`)},e.inside=function(e){throw X(`Physics3D.inside(...)`)},e.distanceJoint=function(e,t,n){throw X(`Physics3D.distanceJoint(...)`)},e.hingeJoint=function(e,t,n){throw X(`Physics3D.hingeJoint(...)`)},e.sliderJoint=function(e,t,n){throw X(`Physics3D.sliderJoint(...)`)},e.ballJoint=function(e,t,n){throw X(`Physics3D.ballJoint(...)`)},e.fixedJoint=function(e,t,n){throw X(`Physics3D.fixedJoint(...)`)},e.wheelJoint=function(e,t,n){throw X(`Physics3D.wheelJoint(...)`)},e.ignoreCollision=function(e,t,n){throw X(`Physics3D.ignoreCollision(...)`)}}var C1={layer:[`category`,1],mask:[`mask`,-1],group:[`group`,0]},w1={force:[`force`,Z.zero],torque:[`torque`,Z.zero],sleepSpeed:[`sleepSpeed`,.05],enabled:[`enabled`,!0],sleeping:[`sleeping`,!0],lockPositionX:[`lockPositionX`,!1],lockPositionY:[`lockPositionY`,!1],lockPositionZ:[`lockPositionZ`,!1],lockRotationX:[`lockRotationX`,!1],lockRotationY:[`lockRotationY`,!1],lockRotationZ:[`lockRotationZ`,!1]},T1={"Box3D.Body":[{component:`Box3D.CollisionFilter`,members:C1},{component:`Box3D.BodySettings`,members:w1}],"Box2D.Body":[{component:`Box2D.CollisionFilter`,members:C1}],"Box3D.CharacterController":[{component:`Box3D.Capsule`,members:{radius:[`radius`,.5],height:[`height`,2],offset:[`offset`,Z.zero]}}]};function E1(e){return[e,...(T1[e]??[]).map(e=>e.component)]}var e0=new WeakMap;function t0(e,t,n){if(n===`Animator.Animated`)return function(e,t){if(e.componentField(t,`Animator.Animated`,`speed`)===void 0)return;let n=x1.get(t);return n&&n[d1].host===e||x1.set(t,n=Object.create(b1,{[d1]:{value:{host:e,entity:t}}})),n}(e,t);let r=e.valuesByName(t,n);if(!r)return n.endsWith(`D.Body`)?Object.freeze({}):void 0;let i=T1[n];if(!i&&!(`off`in r)&&n!==`Box3D.Car`)return r;let a=e0.get(r);if(a)return a;let o={...r};typeof o.type==`string`&&(o.type=o.type.toLowerCase()),typeof o.drive==`string`&&(o.drive=o.drive.toLowerCase()),`sensor`in r&&(o.trigger=r.sensor),`off`in r&&(o.enabled=!r.off),`collisionFlags`in r&&(o.isGrounded=!!(Number(r.collisionFlags)&4));for(let{component:n,members:r}of i??[]){let i=e.valuesByName(t,n);for(let[e,[t,n]]of Object.entries(r)){let r=i?i[t]:n;o[e]=typeof r==`bigint`?Number(r):r}}return e0.set(r,a=Object.freeze(o)),a}var n0=`Box3D.Wheel`,r0=Symbol(`purr.wheel`),i0=new WeakMap,a0=Object.create(S1.WheelCollider.prototype,{...Object.fromEntries(Object.entries({center:e=>e.center,rotation:e=>e.rotation,radius:e=>e.radius,mass:e=>e.mass,wheelDampingRate:e=>e.dampingRate,suspensionDistance:e=>e.suspensionDistance,suspensionSpring:e=>Object.freeze({spring:e.spring,damper:e.damper,targetPosition:e.targetPosition}),forceAppPointDistance:e=>e.forceAppPointDistance,forwardFriction:e=>e.forwardFriction,sidewaysFriction:e=>e.sidewaysFriction,suspensionExpansionLimited:e=>e.expansionLimited,motorTorque:e=>e.motorTorque,brakeTorque:e=>e.brakeTorque,steerAngle:e=>e.steerAngle,enabled:e=>e.enabled,layer:e=>Number(e.category),mask:e=>Number(e.mask),sprungMass:e=>e.sprungMass,rotationSpeed:e=>Number(e.spin)*(180/Math.PI),rpm:e=>Number(e.spin)*9.549296,isGrounded:e=>e.grounded}).map(([e,t])=>[e,{enumerable:!0,get(){let{host:e,part:n}=this[r0],r=e.valuesByName(n,n0);return r&&t(r)},set(){let{kept:t}=this[r0];throw new Y(`PWB0015`,`The page can't set ${t.slice(t.indexOf(`_`)+1)}.${e}: the wheel is the match's. Change it in a @simulate or @command method that asks for the wheel.`)}}])),mesh:{enumerable:!0,get(){let{host:e,car:t,kept:n}=this[r0];for(let{def:r,info:i}of n1){let a=i.slots.find(e=>e.part===n);if(a&&e.matchesGame(i.game)&&e.valuesByName(t,i.component.name))return r.components[a.key].mesh}}},groundHit:{value(){let{host:e,part:t}=this[r0];e.valuesByName(t,`Box3D.Part`);let n=e.valuesByName(t,n0),r=n?.grounded?n.ground:null;if(!n||!r)return null;let i=n.normal,a=n.forward,o=e.valuesByName(t1(r)??r,`Box3D.Part`)?.of;return Object.freeze({entity:o??r,part:r,point:n.point,normal:i,forwardDir:a,sidewaysDir:i.cross(a),force:n.force,forwardSlip:n.forwardSlip,sidewaysSlip:n.sidewaysSlip})}},worldPose:{value(){let{host:e,car:t,part:n}=this[r0],r=e.valuesByName(n,n0),i=e.positionOf(t),a=e.rotationOf(t);if(!r||!i||!a)return{position:Z.zero,rotation:Eg.identity};let o=r.center.add(r.rotation.rotate(Z.up).scale(function(e){let t=Math.min(Math.max(Number(e.targetPosition),0),1);return Number(e.compression)-Number(e.suspensionDistance)*(1-t)}(r))),s=Number(r.steerAngle)*(Math.PI/360),c=r.turned.angle/2,l=new Eg(0,Math.sin(s),0,Math.cos(s)).mul(new Eg(Math.sin(c),0,0,Math.cos(c)));return{position:i.add(a.rotate(o)),rotation:a.mul(r.rotation).mul(l)}}}}),o0={phase:0,source:4,x:8,y:12},s0={keys:0,mouseX:16,mouseY:20,wheelX:24,wheelY:28,movedX:32,movedY:36,mouseButtons:40,mouseLocked:44,gamepad:45,touchscreen:46,leftX:48,leftY:52,rightX:56,rightY:60,leftTrigger:64,rightTrigger:68,gamepadButtons:72,textCount:76,text:80,touchCount:208,touches:212,keysPressed:724,mousePressed:740,gamepadPressed:744},c0={keys:16,text:32,touches:32,keysPressed:16},l0={state:0,reason:4,player:8,pingMs:12,verifiedTick:16,predictedTick:20,delayTicks:24,resyncs:28,worldResends:32,repairs:36,sentBytes:40,receivedBytes:48,server:56,open:57,consensus:58,room:60,message:124,quit:380,startHeld:381,match:382,disconnects:384,againTicks:388,sentRate:392,receivedRate:396,againRate:400,aheadTicks:404},u0={room:64,message:256},d0={state:0,first:4,kept:8,last:12,shown:16,tickRate:20,checked:24,differs:28,unreadable:32,playing:36,otherBuild:37,background:38,followed:39,hash:40,expected:48,got:56,why:64,refused:192,fieldsReset:320,entitiesDropped:324,tasksDropped:328,can:332},f0={why:128,refused:128},p0={tick:0,fieldsReset:4,entitiesDropped:8,tasksDropped:12,converted:16,reopen:17,lost:20,said:276},m0={lost:256,said:512},h0={Unknown:0,Pending:1,Result:2,Refused:3},g0=[`off`,`none`,`live`,`paused`,`replay`],_0={Anyone:0,Checked:1,Network:2},v0={Component:1,Singleton:2,ComponentLocal:3,SingletonLocal:4,Strings:5,Events:6},y0=[`offline`,`connecting`,`connected`],b0=[`left`,`timed-out`,`wrong-build`,`server-left`,`failed`,`ended`,`kicked`,`banned`,`full`,`closed`,`denied`],x0={Start:1,Join:2,Connect:3,Leave:4,Open:5,Close:6,Kick:7,KickAll:8,End:9,Ban:13,Unban:14},S0={Began:0,Moved:1,Ended:2,Canceled:3},C0=class e{accepted;account;message;constructor(e,t,n){this.accepted=e,this.account=t,this.message=n}static accept(t){if(typeof t!=`string`||!t)throw new Y(`PWB0017`,`AuthenticationResult.accept needs the player's account, like a login ID, not ${bg(t)}. If the check found no one, return AuthenticationResult.deny("why")`);return new e(!0,t,``)}static deny(t){return new e(!1,``,String(t??``))}},w0=new WeakMap;async function T0(e,t){let n;try{n=JSON.parse(t)}catch{return C0.deny(`The server couldn't read this player's login data.`)}try{let t=await e.validateClientPayload(n);if(t instanceof C0)return t;throw new Y(`PWB0017`,`${e.constructor.name}.validateClientPayload must return AuthenticationResult.accept(account) or AuthenticationResult.deny("why"), not ${bg(t)}`)}catch(e){return console.error(e),null}}var E0=class{authenticator;host;answers=[];proof=0;constructor(e,t){if(this.authenticator=e,this.host=t,t.ask(`authenticates`,_0.Checked)===null)throw new Y(`PWB0003`,`this build of the game can't check who joins. Build it again with this version's purr (purr web)`)}frame(){this.host.ask(`proof_wanted`)&&this.prove(++this.proof);for(let e=this.host.checkNext();e;e=this.host.checkNext())this.check(e,new TextDecoder().decode(this.host.checkProof()?.slice()));for(let e of this.answers.splice(0))e()}async prove(e){let t;try{let e=await this.authenticator.getClientPayload(),n=JSON.stringify(e);if(n===void 0)throw new Y(`PWB0017`,`${this.authenticator.constructor.name}.getClientPayload must return proof of who the player is (text, a number, or an object of those), not ${bg(e)}`);t=()=>this.host.ask(`prove`,new TextEncoder().encode(n))}catch(e){console.error(e);let n=e instanceof Error&&e.message?e.message:String(e);t=()=>this.host.ask(`prove_failed`,n)}e===this.proof&&this.answers.push(t)}async check(e,t){let n=await T0(this.authenticator,t);this.answers.push(()=>{n?.accepted?this.host.ask(`check_answer`,e,new TextEncoder().encode(n.account),0):this.host.ask(`check_answer`,e,0,0,n?n.message:0)})}},ev=`KeyA.KeyB.KeyC.KeyD.KeyE.KeyF.KeyG.KeyH.KeyI.KeyJ.KeyK.KeyL.KeyM.KeyN.KeyO.KeyP.KeyQ.KeyR.KeyS.KeyT.KeyU.KeyV.KeyW.KeyX.KeyY.KeyZ.Digit0.Digit1.Digit2.Digit3.Digit4.Digit5.Digit6.Digit7.Digit8.Digit9.Space.Enter.Escape.Tab.Backspace.Insert.Delete.Home.End.PageUp.PageDown.ArrowUp.ArrowDown.ArrowLeft.ArrowRight.ShiftLeft.ShiftRight.ControlLeft.ControlRight.AltLeft.AltRight.CapsLock.F1.F2.F3.F4.F5.F6.F7.F8.F9.F10.F11.F12.Minus.Equal.BracketLeft.BracketRight.Backslash.Semicolon.Quote.Comma.Period.Slash.Backquote.Numpad0.Numpad1.Numpad2.Numpad3.Numpad4.Numpad5.Numpad6.Numpad7.Numpad8.Numpad9.NumpadEnter.NumpadAdd.NumpadSubtract.NumpadMultiply.NumpadDivide.NumpadDecimal`.split(`.`),tv=[0,2,1,3,4],nv=[0,1,2,3,4,5,10,11,9,8,12,13,14,15],rv=new Map(ev.map((e,t)=>[e,t])),iv=class{target;canvas;input=new Uint8Array(748);view=new DataView(this.input.buffer);captured=!1;keys=new Uint8Array(16);keyPresses=new Uint8Array(16);mousePresses=0;padHeld=0;padLetGo=0;mouseX=0;mouseY=0;wheelX=0;wheelY=0;movedX=0;movedY=0;mouseButtons=0;text=[];touches=[];touchscreen=typeof navigator<`u`&&navigator.maxTouchPoints>0;listening=[];constructor(e,t){this.target=e,this.canvas=t;let n=t??e,r=(e,t,n)=>{e.addEventListener(t,n,{passive:!0}),this.listening.push([e,t,n])};r(e,`keydown`,e=>{if(!function(e){let t=e.target;return!t||typeof t.tagName!=`string`?!1:t.isContentEditable||t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`}(e)&&(this.key(e.code,!0),e.key.length&&[...e.key].length===1&&!e.ctrlKey&&!e.metaKey)){let t=e.key.codePointAt(0);t!==void 0&&this.text.length<c0.text&&this.text.push(t)}}),r(e,`keyup`,e=>this.key(e.code,!1)),r(e,`blur`,()=>{this.keys.fill(0),this.mouseButtons=0,this.padLetGo=this.padHeld}),r(e,`mousemove`,e=>{[this.mouseX,this.mouseY]=this.place(e.clientX,e.clientY),this.movedX+=e.movementX,this.movedY+=e.movementY}),r(n,`mousedown`,e=>{let t=tv[e.button];t!==void 0&&(this.mouseButtons&1<<t||(this.mousePresses|=1<<t),this.mouseButtons|=1<<t)}),r(e,`mouseup`,e=>{let t=tv[e.button];t!==void 0&&(this.mouseButtons&=~(1<<t))}),r(n,`wheel`,e=>{let t=e.deltaMode===1?1:e.deltaMode===2?3:.01;this.wheelX+=e.deltaX*t,this.wheelY-=e.deltaY*t});let i=e=>t=>{for(let n of Array.from(t.changedTouches)){let[t,r]=this.place(n.clientX,n.clientY);this.touches.length<c0.touches&&this.touches.push({phase:e,source:n.identifier,x:t,y:r})}};r(n,`touchstart`,i(S0.Began)),r(n,`touchmove`,i(S0.Moved)),r(n,`touchend`,i(S0.Ended)),r(n,`touchcancel`,i(S0.Canceled))}set capturing(e){this.captured=e,this.keys.fill(0),this.keyPresses.fill(0),this.mouseButtons=this.mousePresses=0,this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.text.length=this.touches.length=0}size(){return this.canvas?[this.canvas.clientWidth,this.canvas.clientHeight]:[this.target.innerWidth,this.target.innerHeight]}place(e,t){if(!this.canvas)return[e,t];let n=this.canvas.getBoundingClientRect();return[e-n.left,t-n.top]}key(e,t){let n=rv.get(e);n!==void 0&&(t?(this.keys[n>>3]&1<<(n&7)||(this.keyPresses[n>>3]|=1<<(n&7)),this.keys[n>>3]|=1<<(n&7)):this.keys[n>>3]&=~(1<<(n&7)))}read(){let e=this.input.fill(0),t=this.view,n=s0;if(this.captured)return e;for(let t=0;t<16;t++)e[n.keys+t]=this.keys[t]|this.keyPresses[t],e[n.keysPressed+t]=this.keyPresses[t];t.setFloat32(n.mouseX,this.mouseX,!0),t.setFloat32(n.mouseY,this.mouseY,!0),t.setFloat32(n.wheelX,this.wheelX,!0),t.setFloat32(n.wheelY,this.wheelY,!0),t.setFloat32(n.movedX,this.movedX,!0),t.setFloat32(n.movedY,this.movedY,!0),t.setUint32(n.mouseButtons,this.mouseButtons|this.mousePresses,!0),t.setUint32(n.mousePressed,this.mousePresses,!0),t.setUint8(n.mouseLocked,+!!this.target.document.pointerLockElement),t.setUint8(n.touchscreen,+!!this.touchscreen);let r=typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[],i=Array.from(r).find(e=>e&&e.connected&&e.mapping===`standard`)??null;if(i){t.setUint8(n.gamepad,1),t.setFloat32(n.leftX,i.axes[0]??0,!0),t.setFloat32(n.leftY,i.axes[1]??0,!0),t.setFloat32(n.rightX,i.axes[2]??0,!0),t.setFloat32(n.rightY,i.axes[3]??0,!0),t.setFloat32(n.leftTrigger,i.buttons[6]?.value??0,!0),t.setFloat32(n.rightTrigger,i.buttons[7]?.value??0,!0);let e=0;for(let t=0;t<nv.length;t++)i.buttons[nv[t]]?.pressed&&(e|=1<<t);t.setUint32(n.gamepadPressed,e&~this.padHeld,!0),this.padHeld=e,this.padLetGo&=e,t.setUint32(n.gamepadButtons,e&~this.padLetGo,!0)}else this.padHeld=this.padLetGo=0;return t.setUint32(n.textCount,this.text.length,!0),this.text.forEach((e,r)=>t.setUint32(n.text+r*4,e,!0)),t.setUint32(n.touchCount,this.touches.length,!0),this.touches.forEach((e,r)=>{let i=n.touches+r*16;t.setUint32(i+o0.phase,e.phase,!0),t.setUint32(i+o0.source,e.source,!0),t.setFloat32(i+o0.x,e.x,!0),t.setFloat32(i+o0.y,e.y,!0)}),this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.keyPresses.fill(0),this.mousePresses=0,this.text.length=0,this.touches.length=0,e}close(){for(let[e,t,n]of this.listening)e.removeEventListener(t,n);this.listening.length=0}};function av(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0}function ov(e){return new TextDecoder().decode(e.slice())}function sv(e,t,n){let r=e.slice(t,t+n),i=r.indexOf(0);return new TextDecoder().decode(i<0?r:r.subarray(0,i))}var cv=8,lv=4,uv=6,dv=44,fv=20,pv=class{local;words;row=0;isOwner=!1;alive=!0;parent=null;classes=void 0;pageGen=0;pageObj=void 0;shown=void 0;#e;get localPosition(){return this.#e?.localPositionOf(this)??Z.zero}get localRotation(){return this.#e?.localRotationOf(this)??Eg.identity}get localScale(){return this.#e?.localScaleOf(this)??Z.one}setParent(){throw new Y(`PWB0015`,`setParent only works in simulated code. Send a @command from the page instead.`)}constructor(e,t,n){this.local=e,this.words=t,this.#e=n}},mv=class{byLineage=new Map;add(e){let t=hv(e.words[2]),n=this.byLineage.get(t);n===void 0?this.byLineage.set(t,e):Array.isArray(n)?n.push(e):this.byLineage.set(t,[n,e])}remove(e){let t=hv(e.words[2]),n=this.byLineage.get(t);if(n===e)this.byLineage.delete(t);else if(Array.isArray(n)){let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length===1&&this.byLineage.set(t,n[0])}}get(e,t,n,r){let i=this.byLineage.get(hv(n));if(i!==void 0){if(!Array.isArray(i))return gv(i,e,t,n,r)?i:void 0;for(let a=0;a<i.length;a++)if(gv(i[a],e,t,n,r))return i[a]}}get size(){return this.byLineage.size}clear(){this.byLineage.clear()}},hv=e=>e&0x3fffffff;function gv(e,t,n,r,i){let a=e.words;return a[2]===r&&a[3]===i&&a[0]===t&&a[1]===n}var _v=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function vv(e,t,n){let r=e.byteOffset+t;if(_v&&!(r&3))return new Uint32Array(e.buffer,r,n);let i=new Uint32Array(n);for(let r=0;r<n;r++)i[r]=e.getUint32(t+r*4,!0);return i}function yv(e,t,n){let r=0;for(;r<n&&e[r]===t[r];)r++;return r}function bv(e,t){if(e.length>=t)return e;let n=new Uint32Array(Math.max(t,e.length*2));return n.set(e),n}var xv=class{type;verified;at;entity=void 0;constructor(e,t,n){this.type=e,this.verified=t,this.at=n}moved(e){this.at=e}get value(){return this.at+40}target(e){if(this.entity===void 0){let t=e.view,n=this.at+16;this.entity=e.heardEntity(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0))}return this.entity}},Sv=class{host;constructor(e){this.host=e}frame=0;versions=0;lastRead=[];view=null;held=!1;header=null;entities=[];sections=new Map;sectionByType=[];localSections=new Map;strings=-1;stringsCount=0;stringsEntries=0;stringsData=0;heard=[];match=new mv;own=new mv;entitiesStamp=0;rows=new Uint32Array;before=[];arrangement=0;typeRows=[];localTypeRows=[];gone=[];fresh=[];hold(e){if(this.gone.length=0,this.fresh.length=0,this.heard.length=0,this.held=e&&this.view!==null,this.forget(),this.held){let{buffer:e,byteOffset:t,byteLength:n}=this.view;this.view=new DataView(new Uint8Array(e,t,n).slice().buffer)}else this.view=null,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0}forget(){this.entitiesStamp=0,this.lastRead.length=0;for(let e of[...this.typeRows,...this.localTypeRows])e&&(e.stamp=0);for(let e of this.sections.values())e.version=++this.versions,e.cached=null}static inMatch(e){return e!==null&&!!(av(e,20)&1)}parse(e){if(this.frame++,this.held=!1,this.gone.length=0,this.fresh.length=0,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.heard.length=0,this.past.size&&this.past.clear(),!e||e.length<48){if(this.view=null,this.header=null,this.entitiesStamp=0,this.entities.length){this.arrangement++;for(let e of this.entities)this.retire(e);this.entities.length=0}return null}let t=new DataView(e.buffer,e.byteOffset,e.length);if(t.getUint32(0,!0)!==0x56444954||t.getUint32(4,!0)!==6)return`game.js and the game program are from different builds (view packet version ${t.getUint32(4,!0)}, expected 6). Build the game again with the purr this package came with.`;this.view=t,this.header={gameHash:t.getBigUint64(8,!0),inMatch:!!(t.getUint32(20,!0)&1),tick:t.getUint32(24,!0),alpha:t.getFloat32(32,!0)};let n=t.getUint32(36,!0),r=t.getUint32(40,!0),i=t.getUint32(dv,!0);return i&&i===this.entitiesStamp||this.readEntities(t,n),this.entitiesStamp=i,this.readSections(t,48+n*32,r,e.length),null}reread(e){if(!e||e.length<48||!this.view)return this.parse(e);let t=new DataView(e.buffer,e.byteOffset,e.length);if(t.getUint32(0,!0)!==0x56444954||t.getUint32(4,!0)!==6)return`game.js and the game program are from different builds (view packet version ${t.getUint32(4,!0)}, expected 6). Build the game again with the purr this package came with.`;let n=t.getUint32(36,!0),r=t.getUint32(40,!0),i=t.getBigUint64(8,!0);return n!==this.entities.length||this.header&&this.header.gameHash!==i?this.parse(e):(this.view=t,this.header={gameHash:i,inMatch:!!(t.getUint32(20,!0)&1),tick:t.getUint32(24,!0),alpha:t.getFloat32(32,!0)},this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.readSections(t,48+n*32,r,e.length),null)}readSections(e,t,n,r){let i=0,a=t;for(let t=0;t<n&&a+24<=r;t++){a=a+7&-8;let t=e.getUint32(a,!0),n=e.getUint32(a+4,!0),r=e.getUint32(a+8,!0),o=e.getUint32(a+12,!0),s=e.getUint32(a+16,!0),c=a+24;if(t===v0.Component||t===v0.ComponentLocal){let i=c+r*4+7&-8,s=e.getUint32(a+fv,!0),l={kind:t,type:n,count:r,stride:o,rows:c,values:i,stamp:s,version:t===v0.Component?this.versionOf(n,s):++this.versions,known:null,cached:null};t===v0.Component?(this.sections.set(n,l),this.sectionByType[n]=l):this.localSections.set(n,l)}else if(t===v0.Singleton||t===v0.SingletonLocal){let e={kind:t,type:n,count:1,stride:o,rows:0,values:c,stamp:0,version:++this.versions,known:null,cached:null};t===v0.Singleton?(this.sections.set(n,e),this.sectionByType[n]=e):this.localSections.set(n,e)}else t===v0.Strings?(this.strings=a,this.stringsCount=r,this.stringsEntries=c,this.stringsData=c+r*8):t===v0.Events&&(i=this.readHeard(e,c,r,s));a=c+s}this.heard.length=i}versionOf(e,t){let n=this.lastRead[e]??={stamp:0,version:0,arrangement:0};return t&&t===n.stamp&&n.arrangement===this.arrangement||(n.version=++this.versions),n.stamp=t,n.arrangement=this.arrangement,n.version}readHeard(e,t,n,r){let i=0,a=0;for(;a<n&&i+40<=r;a++){let n=e.getUint32(t+i,!0);if(n<40||n&7||i+n>r)break;let o=t+i;a<this.heard.length?this.heard[a].moved(o):this.heard.push(new xv(e.getUint32(o+4,!0),!!(e.getUint32(o+8,!0)&2),o)),i+=n}return a}readEntities(e,t){let n=vv(e,48,t*cv),r=this.entities,i=this.rows,a=r.length,o=Math.floor(yv(n,i,Math.min(t,a)*cv)/cv);if(o===t&&t===a)return;this.arrangement++;let s=this.before,c=a-o;for(let e=0;e<c;e++)s[e]=r[o+e];r.length=t;let l=0;for(let e=o;e<t;e++){let t=e*cv,c=n[t],u=n[t+1],d=n[t+2],f=n[t+3],p=n[t+lv],m=!!(p&4),h=e+l,g=h*cv,_;h>=o&&h<a&&i[g]===c&&i[g+1]===u&&i[g+2]===d&&i[g+3]===f&&!((i[g+lv]^p)&4)?_=s[h-o]:(_=(m?this.own:this.match).get(c,u,d,f))?l=_.row-e:(_=this.meet(new pv(m,[c,u,d,f],this.host)),l--),_.row=e,_.isOwner=!!(p&1),_.parent=null,r[e]=_}for(let e=0;e<c;e++){let t=s[e];t.alive&&r[t.row]!==t&&this.retire(t),s[e]=void 0}this.rows=bv(i,t*cv),this.rows.set(n.subarray(o*cv),o*cv),this.linkParents()}linkParents(){let{rows:e,entities:t}=this,n=t.length;for(let r=0;r<n;r++){let i=e[r*cv+uv];i!==0xffffffff&&(t[r].parent=i<n?t[i]:null)}}renew(e){for(let t of e){let{row:e,isOwner:n,local:r,words:i}=t;this.retire(t);let a=this.meet(new pv(r,i,this.host));a.row=e,a.isOwner=n,this.entities[e]=a}this.arrangement++,this.linkParents();for(let e of[...this.sections.values(),...this.localSections.values()])e.version=++this.versions,e.cached=null}meet(e){return(e.local?this.own:this.match).add(e),this.fresh.push(e),e}retire(e){e.alive=!1,e.parent=null,(e.local?this.own:this.match).remove(e),this.gone.push(e)}entityOf(e,t,n,r){return!e&&!t&&!n&&!r?null:this.match.get(e,t,n,r)??null}localEntityOf(e,t,n,r){return this.own.get(e,t,n,r)??null}heardEntity(e,t,n,r){if(!e&&!t&&!n&&!r)return null;let i=this.match.get(e,t,n,r);if(i)return i;let a=this.past;if(!a.size)for(let e of this.gone)e.local||a.add(e);let o=a.get(e,t,n,r);return o||(o=new pv(!1,[e,t,n,r],this.host),o.alive=!1,a.add(o)),o}past=new mv;entry(e){let t=this.view;if(!e||!t||this.strings<0)return null;let n=t.getUint32(this.strings+8,!0);if(e>n)return null;let r=this.strings+24,i=t.getUint32(r+(e-1)*8,!0),a=t.getUint32(r+(e-1)*8+4,!0);return{at:r+n*8+i,length:a}}rowsOf(e,t=!1){let n=t?this.localTypeRows:this.typeRows,r=n[e]??={rows:new Uint32Array,count:0,index:new Int32Array,version:0,stamp:0},i=this.view?t?this.localSections.get(e):this.sectionByType[e]:void 0;if(i?.known)return r;let a=i?.count??0,o=this.entities.length;if(i?.stamp&&i.stamp===r.stamp&&r.index.length>=o)return i.known=r,r;let s=a?vv(this.view,i.rows,a):null;if(a!==r.count||s&&yv(s,r.rows,a)!==a||r.index.length<o){r.version++,r.count=a,r.index.length<o&&(r.index=new Int32Array(Math.max(o,r.index.length*2)));let e=r.index.fill(-1);if(s){r.rows=bv(r.rows,a),r.rows.set(s);for(let t=0;t<a;t++)s[t]<o&&(e[s[t]]=t)}}return r.stamp=i?.stamp??0,i&&(i.known=r),r}entryIndexOf(e,t){return(e.known??this.rowsOf(e.type,e.kind===v0.ComponentLocal)).index[t.row]??-1}valueOf(e,t,n=!1){let r=n?this.localSections.get(e):this.sectionByType[e];if(!r||!this.view||!t.alive)return-1;let i=this.entryIndexOf(r,t);return i<0?-1:r.values+i*r.stride}entitiesWith(e,t){let{rows:n,count:r}=this.rowsOf(e),i=this.entities,a=0;for(let e=0;e<r;e++){let r=i[n[e]];r&&(t[a++]=r)}return t.length=a,t}},Cv=[`x`,`y`,`z`,`w`],wv=[`r`,`g`,`b`,`a`],Tv=[`x`,`y`,`width`,`height`],Ev=Object.freeze([]),ey=Object.freeze({}),ty=new TextDecoder,ny=new TextEncoder,ry=new Uint8Array(4096);function iy(e,t){return new Y(`PWB0076`,`${e}'s ${t.name} is a ${t.type}, which the page isn't given. Keep what the page shows of it in a list or a map beside it, and read that.`)}var ay={size:1,isNumber:!1,get:(e,t)=>e.getUint8(t)!==0,set:(e,t,n)=>e.setUint8(t,+!!n)},oy={size:8,isNumber:!1,get:(e,t)=>e.getBigInt64(t,!0),set:(e,t,n)=>e.setBigInt64(t,BigInt(n),!0)},sy={size:8,isNumber:!0,get:(e,t)=>e.getFloat64(t,!0),set:(e,t,n)=>e.setFloat64(t,Number(n),!0)},cy={size:4,isNumber:!0,typed:Float32Array,get:(e,t)=>e.getFloat32(t,!0),set:(e,t,n)=>e.setFloat32(t,Number(n),!0)},ly={size:1,isNumber:!0,get:(e,t)=>e.getUint8(t),set:(e,t,n)=>e.setUint8(t,Number(n))},uy={size:2,isNumber:!0,get:(e,t)=>e.getUint16(t,!0),set:(e,t,n)=>e.setUint16(t,Number(n),!0)},dy={size:4,isNumber:!0,typed:Int32Array,get:(e,t)=>e.getInt32(t,!0),set:(e,t,n)=>e.setInt32(t,Number(n),!0)},fy={size:4,isNumber:!0,typed:Uint32Array,get:(e,t)=>e.getUint32(t,!0),set:(e,t,n)=>e.setUint32(t,Number(n),!0)},py=(e,t,n)=>t.getUint8(n)!==0,my=(e,t,n)=>t.getBigInt64(n,!0),hy=(e,t,n)=>t.getFloat64(n,!0),gy=(e,t,n)=>t.getFloat32(n,!0),_y=(e,t,n)=>t.getUint8(n),vy=(e,t,n)=>t.getUint16(n,!0),yy=(e,t,n)=>t.getInt32(n,!0),by=(e,t,n)=>t.getUint32(n,!0),xy=(e,t,n)=>new Tg(t.getFloat32(n,!0),t.getFloat32(n+4,!0)),Sy=(e,t,n)=>new Z(t.getFloat32(n,!0),t.getFloat32(n+4,!0),t.getFloat32(n+8,!0)),Cy=(e,t,n)=>new Eg(t.getFloat32(n,!0),t.getFloat32(n+4,!0),t.getFloat32(n+8,!0),t.getFloat32(n+12,!0)),wy=(e,t,n)=>{let r=t.getUint32(n,!0);return r<=1114111?String.fromCodePoint(r):`�`},Ty=(e,t,n)=>Object.freeze({r:t.getFloat32(n,!0),g:t.getFloat32(n+4,!0),b:t.getFloat32(n+8,!0),a:t.getFloat32(n+12,!0)}),Ey=(e,t,n)=>Object.freeze({x:t.getFloat32(n,!0),y:t.getFloat32(n+4,!0),width:t.getFloat32(n+8,!0),height:t.getFloat32(n+12,!0)}),e2=(e,t,n)=>{let r=t.getUint32(n,!0);if(!r||e.strings<0||r>e.stringsCount)return``;let i=e.stringsEntries+(r-1)*8,a=t.getUint32(i+4,!0);if(!a)return``;let o=t.getUint32(i,!0);return function(e,t,n){let r=e.buffer;if(typeof SharedArrayBuffer<`u`&&r instanceof SharedArrayBuffer){let e=new Uint8Array(r,t,n);return n<=ry.length?(ry.set(e),ty.decode(ry.subarray(0,n))):ty.decode(e.slice())}return ty.decode(new Uint8Array(r,t,n))}(t,t.byteOffset+e.stringsData+o,a)},t2=(e,t,n)=>e.entityOf(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0)),n2=(e,t,n)=>e.localEntityOf(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0));function r2(e){if(e===dy)return yy;if(e===cy)return gy;if(e===fy)return by;if(e===ay)return py;if(e===sy)return hy;if(e===oy)return my;if(e===ly)return _y;if(e===uy)return vy;let t=e.get;return(e,n,r)=>t(n,r)}function i2(e){switch(e.kind){case`bool`:return ay;case`byte`:return ly;case`int`:return dy;case`long`:case`object`:return oy;case`double`:case`doubleMatrix`:return sy;case`float`:case`quaternion`:case`color`:case`rect`:case`matrix`:return cy;case`player`:case`prefab`:return fy;case`enum`:return e.size===1?ly:e.size===2?uy:dy;default:return null}}function a2(e,t,n){let r=e.fields.find(e=>e.name===n),i=r&&t[r.shape];if(i&&!/^(long|object|player|prefab)$/.test(i.kind)){let t=i2(i);if(t?.isNumber&&r.offset>=0&&r.offset+r.size<=e.size)return{offset:r.offset,width:r.size/t.size,scalar:t}}throw new Y(`PWB0006`,`Choose a numeric field or vector of ${e.name} instead of '${n}'. Use sim.get for other values.`)}function o2(e){return/^(bool|byte|int|long|float|double|player|prefab|object)$/.test(e.kind)&&e.dim<=3?i2(e):null}function s2(e,t,n){let r=o2(n),i=Math.max(1,n.dim);if(r!==cy&&r!==dy)return!1;let a=r===dy,o=new r.typed(e.buffer);if(i===1){for(let e=0;e<t.length;e++){let n=t[e];if(typeof n!=`number`||!Number.isFinite(n)||a&&(n|0)!==n)return!1;o[e]=n}return!0}for(let e=0;e<t.length;e++){let n=t[e];if(!n||typeof n!=`object`)return!1;for(let t=0;t<i;t++){let r=n[Cv[t]];if(typeof r!=`number`||!Number.isFinite(r)||a&&(r|0)!==r)return!1;o[e*i+t]=r}}return!0}var c2;{let e=c2||={};e[e.None=0]=`None`,e[e.F32=1]=`F32`,e[e.I32=2]=`I32`,e[e.U32=3]=`U32`,e[e.Bool=4]=`Bool`,e[e.F64=5]=`F64`}var l2=class{type;offset;plain;read;copies;fresh;made=[];versions=new Uint32Array;constructor(e,t,n,r,i,a){this.type=e,this.offset=t,this.plain=n,this.read=r,this.copies=i,this.fresh=a}of(e,t,n){let r=e.view,i=t.values+n*t.stride+this.offset;switch(this.plain){case c2.F32:return r.getFloat32(i,!0);case c2.I32:return r.getInt32(i,!0);case c2.U32:return r.getUint32(i,!0);case c2.Bool:return r.getUint8(i)!==0;case c2.F64:return r.getFloat64(i,!0)}if(this.fresh)return this.read(e,r,i);if(n>=this.versions.length){let e=Math.max(t.count,this.versions.length*2);this.versions=new Uint32Array(e),this.made=Array(e)}this.versions[n]!==t.version&&(this.made[n]=this.read(e,r,i),this.versions[n]=t.version);let a=this.made[n];return this.copies===0?a:this.copies===1?new Map(a):new Set(a)}},u2=class{types;shapes;enums;flags;simulated;freeze;cloneMaps;resolveEntity;recordReaders;structReaders;compilingStructs=new Set;holders=new Map;constructor(e,t,n,r,i=!1){this.types=e,this.shapes=t,this.enums=n,this.flags=new Set(r),typeof i==`boolean`?(this.simulated=i,this.freeze=!1,this.cloneMaps=!1,this.resolveEntity=void 0):(this.simulated=i.simulated??!1,this.freeze=i.freeze??!1,this.cloneMaps=i.cloneMaps??!1,this.resolveEntity=i.resolveEntity),this.recordReaders=Array(e.length),this.structReaders=Array(e.length)}typescriptEnum(e){return this.simulated&&!e.includes(`.`)}read(e,t,n){let r=this.recordReaders[t];return r===void 0&&(r=this.compileRecord(t,!1,this.cloneMaps),t>=0&&t<this.recordReaders.length&&(this.recordReaders[t]=r)),r(e,e.view,n)}shown(e){let t=this.shapes[e];return t.kind!==`grid`&&t.kind!==`other`&&(t.item<0||this.shown(t.item))&&(t.value<0||this.shown(t.value))}fieldNames(e){return(this.types[e]?.fields??[]).filter(e=>this.shown(e.shape)).map(e=>e.name)}field(e,t){let n=this.types[e]?.fields.find(e=>e.name===t);if(!n||!this.shown(n.shape))return null;let r=this.compileShape(n.shape),i=this.shapes[n.shape].kind,a=this.cloneMaps?i===`set`?2:+(i===`map`):0;return new l2(e,n.offset,r===gy?c2.F32:r===yy?c2.I32:r===by?c2.U32:r===py?c2.Bool:r===hy?c2.F64:c2.None,r,a,!this.freeze)}given(e,t){let n=this.types[e],r=n?.fields.find(e=>e.name===t);if(r&&!this.shown(r.shape))throw iy(n.name,r)}reader(e,t){let n=this.types[e]?.fields.find(e=>e.name===t);if(!n||!this.shown(n.shape))return null;let r=this.compileShape(n.shape),i=n.offset;return i?(e,t,n)=>r(e,t,n+i):r}holderOf(e){let{name:t,fields:n}=this.types[e],r=n.filter(e=>!this.shown(e.shape));if(!r.length)return null;let i=this.holders.get(e);if(!i){this.holders.set(e,i=Object.create(Object.prototype));for(let e of r)Object.defineProperty(i,e.name,{get(){throw iy(t,e)}})}return i}structReader(e){let t=this.structReaders[e];if(t!==void 0)return t;if(this.compilingStructs.has(e))return(t,n,r)=>this.structReaders[e](t,n,r);this.compilingStructs.add(e);try{return t=this.compileRecord(e,this.freeze,!1),e>=0&&e<this.structReaders.length&&(this.structReaders[e]=t),t}finally{this.compilingStructs.delete(e)}}compileRecord(e,t,n){let r=this.types[e]?.fields;if(!r||r.length===0)return t?()=>ey:()=>({});let i=[],a=[],o=[],s=[],c=!1;for(let e of r){if(!this.shown(e.shape))continue;i.push(e.name),a.push(e.offset),o.push(this.compileShape(e.shape));let t=this.shapes[e.shape].kind;s.push(n?t===`set`?2:+(t===`map`):0),c||=s[s.length-1]!==0}let l=i.length,u=this.holderOf(e);if(u){let e=this.recordOf(i,a,o,s,!1,()=>Object.create(u));return t?(t,n,r)=>Object.freeze(e(t,n,r)):e}if(l===0)return t?()=>ey:()=>({});if(!c){if(l===1){let e=i[0],n=a[0],r=o[0];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o}}if(l===2){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o}}if(l===3){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1],u=i[2],d=a[2],f=o[2];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o}}if(l===4){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1],u=i[2],d=a[2],f=o[2],p=i[3],m=a[3],h=o[3];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o[p]=h(t,i,a+m),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o[p]=h(t,i,a+m),o}}return t?(e,t,n)=>{let r={};for(let s=0;s<l;s++)r[i[s]]=o[s](e,t,n+a[s]);return Object.freeze(r)}:(e,t,n)=>{let r={};for(let s=0;s<l;s++)r[i[s]]=o[s](e,t,n+a[s]);return r}}return this.recordOf(i,a,o,s,t,()=>({}))}recordOf(e,t,n,r,i,a){let o=e.length;return(s,c,l)=>{let u=a();for(let i=0;i<o;i++){let a=n[i](s,c,l+t[i]),o=r[i];if(o===1){let t=a;Object.defineProperty(u,e[i],{enumerable:!0,get:()=>new Map(t)})}else if(o===2){let t=a;Object.defineProperty(u,e[i],{enumerable:!0,get:()=>new Set(t)})}else u[e[i]]=a}return i?Object.freeze(u):u}}compileShape(e){let t=this.freeze,n=this.shapes[e];switch(n.kind){case`struct`:return this.structReader(n.ref);case`optional`:{let[e,t]=this.types[n.ref].fields,r=e.offset,i=t.offset,a=this.compileShape(e.shape);return(e,t,n)=>t.getUint8(n+i)?a(e,t,n+r):null}case`text`:return e2;case`list`:{let e=this.shapes[n.item],r=e.size;if(!r)return t?()=>Ev:()=>[];if(e.kind===`struct`){let n=e.ref,i;return(e,a,o)=>{let s=a.getUint32(o,!0);if(!s||e.strings<0||s>e.stringsCount)return t?Ev:[];let c=e.stringsEntries+(s-1)*8,l=a.getUint32(c+4,!0),u=Math.floor(l/r);if(!u)return t?Ev:[];let d=e.stringsData+a.getUint32(c,!0),f=i??=this.structReader(n),p=Array(u);for(let t=0,n=d;t<u;t++,n+=r)p[t]=f(e,a,n);return t?Object.freeze(p):p}}let i=o2(e);if(i){let n=Math.max(1,e.dim),a=i.typed,o=i.get;if(n===1){let e=!!a&&r===4;return(n,i,s)=>{let c=i.getUint32(s,!0);if(!c||n.strings<0||c>n.stringsCount)return t?Ev:[];let l=n.stringsEntries+(c-1)*8,u=i.getUint32(l+4,!0),d=Math.floor(u/r);if(!d)return t?Ev:[];let f=n.stringsData+i.getUint32(l,!0),p=Array(d),m=i.byteOffset+f;if(e&&!(m&3)){let e=new a(i.buffer,m,d);for(let t=0;t<d;t++)p[t]=e[t]}else for(let e=0,t=f;e<d;e++,t+=r)p[e]=o(i,t);return t?Object.freeze(p):p}}if(i.isNumber){let e=i.size,s=!!a&&r===n*4;return(i,c,l)=>{let u=c.getUint32(l,!0);if(!u||i.strings<0||u>i.stringsCount)return t?Ev:[];let d=i.stringsEntries+(u-1)*8,f=c.getUint32(d+4,!0),p=Math.floor(f/r);if(!p)return t?Ev:[];let m=i.stringsData+c.getUint32(d,!0),h=Array(p),g=c.byteOffset+m;if(s&&!(g&3)){let e=new a(c.buffer,g,p*n);if(n===2)for(let t=0,n=0;t<p;t++,n+=2)h[t]=new Tg(e[n],e[n+1]);else for(let t=0,n=0;t<p;t++,n+=3)h[t]=new Z(e[n],e[n+1],e[n+2])}else if(n===2)for(let t=0,n=m;t<p;t++,n+=r)h[t]=new Tg(o(c,n),o(c,n+e));else for(let t=0,n=m;t<p;t++,n+=r)h[t]=new Z(o(c,n),o(c,n+e),o(c,n+2*e));return t?Object.freeze(h):h}}}let a=this.compileShape(n.item);return(e,n,i)=>{let o=n.getUint32(i,!0);if(!o||e.strings<0||o>e.stringsCount)return t?Ev:[];let s=e.stringsEntries+(o-1)*8,c=n.getUint32(s+4,!0),l=Math.floor(c/r);if(!l)return t?Ev:[];let u=e.stringsData+n.getUint32(s,!0),d=Array(l);for(let t=0,i=u;t<l;t++,i+=r)d[t]=a(e,n,i);return t?Object.freeze(d):d}}case`array`:{let e=n.count,r=this.shapes[n.item].size,i=this.compileShape(n.item);return(n,a,o)=>{let s=Array(e);for(let t=0,c=o;t<e;t++,c+=r)s[t]=i(n,a,c);return t?Object.freeze(s):s}}case`set`:{let e=this.shapes[n.item].size,t;return(r,i,a)=>{let o=new Set,s=i.getUint32(a,!0);if(!s||r.strings<0||s>r.stringsCount)return o;let c=r.stringsEntries+(s-1)*8,l=i.getUint32(c+4,!0);if(l<8)return o;let u=r.stringsData+i.getUint32(c,!0),d=i.getUint32(u,!0);if(!d)return o;let f=t??=this.compileShape(n.item),p=Math.min(d,Math.floor((l-8)/e));for(let t=0,n=u+8;t<p;t++,n+=e)o.add(f(r,i,n));return o}}case`map`:{let e=this.shapes[n.item].size,t=this.shapes[n.value].size,r,i;return(a,o,s)=>{let c=new Map,l=o.getUint32(s,!0);if(!l||a.strings<0||l>a.stringsCount)return c;let u=a.stringsEntries+(l-1)*8,d=o.getUint32(u+4,!0);if(d<8)return c;let f=a.stringsData+o.getUint32(u,!0),p=o.getUint32(f,!0);if(!p)return c;let m=r??=this.compileShape(n.item),h=i??=this.compileShape(n.value),g=p*e+7&-8,_=f+8+g,v=d-8-g,y=v<=0?0:Math.min(p,Math.floor(v/t));for(let n=0,r=f+8,i=_;n<y;n++,r+=e,i+=t)c.set(m(a,o,r),h(a,o,i));return c}}case`entity`:{let e=this.resolveEntity;return e?(t,n,r)=>{let i=t.entityOf(n.getUint32(r,!0),n.getUint32(r+4,!0),n.getUint32(r+8,!0),n.getUint32(r+12,!0));return i?e(i):null}:t2}case`localEntity`:return n2;case`char`:return wy;case`color`:return Ty;case`rect`:return Ey;case`quaternion`:return Cy;case`matrix`:case`doubleMatrix`:{let e=n.dim*n.dim,{get:t,size:r}=i2(n);return(n,i,a)=>{let o=Array(e);for(let n=0;n<e;n++)o[n]=t(i,a+n*r);return Object.freeze(o)}}case`enum`:{let e=i2(n);if(this.flags.has(n.type)||this.typescriptEnum(n.type))return r2(e);let t=this.enums[n.ref];if(!t)return r2(e);let r=e.get,i=new Map;for(let e=0;e<t.values.length;e++)i.set(t.values[e],t.members[e]);return(e,t,n)=>{let a=r(t,n);return i.get(a)??a}}default:{let e=i2(n);if(!e)throw Error(`a ${n.type} was to be read, which the page isn't given`);let t=Math.max(1,n.dim);if(t===1)return r2(e);let r=e.get,i=e.size;if(e.isNumber){if(t===2)return e===cy?xy:(e,t,n)=>new Tg(r(t,n),r(t,n+i));if(t===3)return e===cy?Sy:(e,t,n)=>new Z(r(t,n),r(t,n+i),r(t,n+2*i))}let a=Math.min(t,4);return(e,t,n)=>{let o={};for(let e=0;e<a;e++)o[Cv[e]]=r(t,n+e*i);return Object.freeze(o)}}}}write(e,t,n,r,i){let a=this.types[e],o=new Uint8Array(a.size);if(a.defaults)for(let e=0;e<a.size;e++)o[e]=parseInt(a.defaults.slice(e*2,e*2+2),16)||0;let s={name:t,path:[],tail:[]},c=s.tail,l=new DataView(o.buffer),u=new Set(a.fields.map(e=>e.name));for(let e of Object.keys(n))if(!u.has(e))throw new Y(`PWB0013`,`${t} has no value "${e}". It takes ${[...u].join(`, `)||`nothing`}.`);for(let e of a.fields){let t=n[e.name];t===void 0&&r[e.name]!==void 0&&(t=r[e.name]),t!==void 0&&(s.path[0]=i?.[e.name]??e.name,this.writeShape(l,e.shape,e.offset,t,s))}if(!c.length)return o;let d=0,f=c.map(e=>{let t=d;return d+=e.length+7&-8,t}),p=new Uint8Array(o.length+4+c.length*8+d);p.set(o);let m=new DataView(p.buffer),h=o.length;return m.setUint32(h,c.length,!0),h+=4,c.forEach((e,t)=>{m.setUint32(h+t*8,f[t],!0),m.setUint32(h+t*8+4,e.length,!0)}),h+=c.length*8,c.forEach((e,t)=>p.set(e,h+f[t])),p}writeInput(e,t,n,r,i){new Uint8Array(i.buffer,i.byteOffset,i.byteLength).fill(0);let a=this.types[e];for(let e in r){let o=a.fields.find(t=>t.name===r[e]);if(!o)throw new Y(`PWB0007`,`${t}.${e} isn't in the running game. Build the game again and reload the page.`);this.writeShape(i,o.shape,o.offset,n[e],{name:t,path:[e],tail:[]})}}label(e){let t=e.dim<4?`, like a THREE.Vector${e.dim}`:``;switch(e.kind){case`bool`:return`a boolean`;case`char`:return`a string of one character`;case`byte`:case`int`:return e.dim>1?`an object of whole numbers ${Cv.slice(0,e.dim).join(`, `)}${t}`:`a whole number`;case`float`:case`double`:return e.dim>1?`an object with ${Cv.slice(0,e.dim).join(`, `)}${t}`:`a finite number`;case`long`:case`object`:return`a bigint`;case`quaternion`:return`an object with x, y, z, w, like a THREE.Quaternion`;case`color`:return`an object with r, g, b, like a THREE.Color`;case`rect`:return`an object with x, y, width, height`;case`matrix`:case`doubleMatrix`:return`an array of ${e.dim*e.dim} finite numbers${e.dim>2?`, or a THREE.Matrix${e.dim}`:``}`;case`player`:return`a player's number`;case`prefab`:return`a prefab's number`;case`text`:return`a string`;case`list`:return`an array (\`${e.type}\`)`;case`array`:return`an array of ${e.count} (\`${e.type}\`)`;case`map`:return`a Map (\`${e.type}\`)`;case`set`:return`a Set (\`${e.type}\`)`;case`struct`:return`an object (\`${e.type}\`)`;case`optional`:return`${this.label(this.shapes[e.item])}, or null`;case`entity`:return`an entity from sim.entities or sim.get, or null`;case`enum`:{let t=this.enums[e.ref];return this.flags.has(e.type)?`a number, as \`${e.type}\` is a flags enum,`:!t||this.typescriptEnum(e.type)?`a member of \`${e.type}\``:`one of ${t.members.map(e=>JSON.stringify(e)).join(`, `)}`}default:return`a \`${e.type}\``}}unlike(e,t,n,r=bg(t)){let i=n.path.join(``);return e.kind===`grid`||e.kind===`other`||e.kind===`localEntity`?new Y(`PWB0013`,`${n.name} takes ${this.label(e)} for \`${i}\`, which can't be given from here. Take ${e.kind===`grid`?`a list, and fill the grid from it,`:`numbers, vectors, text, entities, or structs and lists of those`} in its place`):new Y(`PWB0013`,`${n.name} takes ${this.label(e)} for \`${i}\`, not ${r}`)}number(e,t,n,r){let i=e.kind===`float`||e.kind===`double`||e.dim===0&&i2(e)===cy||e.kind.endsWith(`atrix`);if(typeof t==`number`&&(i?Number.isFinite(t):Number.isInteger(t))){if(i)return t;let a=e.size/Math.max(1,e.dim)*8,o=e.kind===`int`||e.kind===`enum`&&a===32,s=o?-(2**31):0,c=o?2**31-1:2**a-1;if(t>=s&&t<=c)return t;r&&n.path.push(r);let l=e.kind===`byte`||e.kind===`int`?`a whole number`:this.label(e).replace(/,$/,``);throw new Y(`PWB0013`,`${n.name} takes ${l} from ${s} to ${c} for \`${n.path.join(``)}\`, not ${t}`)}throw r===void 0?this.unlike(e,t,n):(n.path.push(r),new Y(`PWB0013`,`${n.name} takes ${i?`a finite number`:`a whole number`} for \`${n.path.join(``)}\`, not ${bg(t)}`))}writeShape(e,t,n,r,i){let a=this.shapes[t],{path:o,tail:s}=i;switch(a.kind){case`struct`:if(!r||typeof r!=`object`)throw this.unlike(a,r,i);for(let t of this.types[a.ref].fields){let s=r[t.name];if(o.push(`.${t.name}`),s===void 0)throw new Y(`PWB0013`,`${i.name} was given no \`${o.join(``)}\`: a \`${a.type}\` needs each of its fields`);this.writeShape(e,t.shape,n+t.offset,s,i),o.pop()}return;case`optional`:{let[t,o]=this.types[a.ref].fields;if(new Uint8Array(e.buffer,e.byteOffset+n,a.size).fill(0),r===null)return;e.setUint8(n+o.offset,1),this.writeShape(e,t.shape,n+t.offset,r,i);return}case`text`:if(typeof r!=`string`)throw this.unlike(a,r,i);r.length&&(s.push(ny.encode(r)),e.setUint32(n,s.length,!0));return;case`array`:{if(!Array.isArray(r))throw this.unlike(a,r,i);if(r.length!==a.count)throw this.unlike(a,r,i,`${r.length} value${r.length===1?``:`s`}`);let{size:t}=this.shapes[a.item];for(let o=0;o<r.length;o++)this.writeItem(e,a.item,n+o*t,r[o],i,o);return}case`list`:{if(!Array.isArray(r))throw this.unlike(a,r,i);if(!r.length)return;let t=this.shapes[a.item],o=new Uint8Array(r.length*t.size);if(!s2(o,r,t)){let e=new DataView(o.buffer);for(let n=0;n<r.length;n++)this.writeItem(e,a.item,n*t.size,r[n],i,n)}s.push(o),e.setUint32(n,s.length,!0);return}case`set`:case`map`:{if(!(a.kind===`set`?r instanceof Set:r instanceof Map))throw this.unlike(a,r,i);if(!r.size)return;let t=this.shapes[a.item].size,o=a.kind===`map`?this.shapes[a.value].size:0,c=r.size*t+7&-8,l=new Uint8Array(8+c+r.size*o),u=new DataView(l.buffer);u.setUint32(0,r.size,!0);let d=0;for(let[e,n]of r.entries())o?(this.writeItem(u,a.item,8+d*t,e,i,d,`'s key`),this.writeItem(u,a.value,8+c+d*o,n,i,d,`'s value`)):this.writeItem(u,a.item,8+d*t,e,i,d),d++;s.push(l),e.setUint32(n,s.length,!0);return}case`entity`:{if(r===null)return;let t=t1(r)??r,o=t?.words;if(!o||t.local)throw this.unlike(a,r,i);o.forEach((t,r)=>e.setUint32(n+r*4,t,!0));return}case`enum`:{let t=i2(a);if(this.flags.has(a.type)||this.typescriptEnum(a.type)){t.set(e,n,this.number(a,r,i));return}let o=this.enums[a.ref],s=o?o.members.indexOf(r):-1;if(s<0)throw this.unlike(a,r,i);t.set(e,n,o.values[s]);return}case`bool`:if(typeof r!=`boolean`)throw this.unlike(a,r,i);e.setUint8(n,+!!r);return;case`char`:{let t=typeof r==`string`?r.codePointAt(0):void 0;if(t===void 0||String.fromCodePoint(t)!==r)throw this.unlike(a,r,i);e.setUint32(n,t,!0);return}case`long`:case`object`:if(typeof r!=`bigint`)throw this.unlike(a,r,i);if(BigInt.asIntN(64,r)!==r)throw new Y(`PWB0013`,`${i.name} takes a bigint from ${-(2n**63n)} to ${2n**63n-1n} for \`${o.join(``)}\`, not ${r}`);e.setBigInt64(n,r,!0);return;case`matrix`:case`doubleMatrix`:{let t=r?.elements??r,o=i2(a),s=a.dim*a.dim;if(!Array.isArray(t)||t.length!==s)throw this.unlike(a,r,i);for(let r=0;r<s;r++)o.set(e,n+r*o.size,this.number(a,t[r],i,`[${r}]`));return}case`other`:case`grid`:case`localEntity`:throw this.unlike(a,r,i);default:{let t=i2(a),o=a.kind===`color`?wv:a.kind===`rect`?Tv:a.kind===`quaternion`?Cv:null,s=o?4:Math.max(1,a.dim);if(s===1){t.set(e,n,this.number(a,r,i));return}if(!r||typeof r!=`object`)throw this.unlike(a,r,i);for(let c=0;c<s;c++){let s=(o??Cv)[c],l=r[s];l===void 0&&s===`a`&&(l=1),t.set(e,n+c*t.size,this.number(a,l,i,`.${s}`))}}}}writeItem(e,t,n,r,i,a,o=``){i.path.push(`[${a}]${o}`),this.writeShape(e,t,n,r,i),i.path.pop()}},d2=new Uint8Array(new Uint16Array([1]).buffer)[0]===1,f2=class{packet;type;layout;shapes;refresh;frame;constructor(e,t,n,r,i){this.packet=e,this.type=t,this.layout=n,this.shapes=r,this.refresh=i,this.frame=e.frame}section(){if(this.refresh(),this.packet.frame!==this.frame)throw new Y(`PWB0012`,`These rows belong to an earlier frame. Call sim.findAll again.`);let e=this.packet.sectionByType[this.type];if(e&&(e.stride<this.layout.size||!this.packet.view||e.values+e.count*e.stride>this.packet.view.byteLength))throw new Y(`PWB0007`,`The component rows do not match the game. Rebuild and reload the page.`);return e}get count(){return this.section()?.count??0}copyTo(e,t){let n=this.section(),{offset:r,width:i,scalar:a}=a2(this.layout,this.shapes,t);if(!n)return 0;let{count:o,stride:s,values:c}=n;if(e.length<o*i)throw RangeError(`Pass room for ${o*i} numbers to copy ${o} rows of ${t}.`);let l=this.packet.view,u=l.byteOffset+c+r;if(d2&&a.typed===Float32Array&&e instanceof Float32Array&&!((u|s)&3)){if(s===i*4)return e.set(new Float32Array(l.buffer,u,o*i)),o;if(i===3&&o>0){let t=s/4;return function(e,t,n,r){for(let i=0,a=0;i<r;++i,a+=n)e[3*i]=t[a],e[3*i+1]=t[a+1],e[3*i+2]=t[a+2]}(e,new Float32Array(l.buffer,u,(o-1)*t+3),t,o),o}}let d=0;for(let t=0,n=c+r;t<o;t++,n+=s)for(let t=0;t<i;t++)e[d++]=a.get(l,n+t*a.size);return o}read(e){let t=this.section(),n=t?.count??0,r=this.packet,i=this.type,a=r.view,o=!0;try{e({count:n,field:e=>{let{offset:s,width:c,scalar:l}=a2(this.layout,this.shapes,e);return(u,d=0)=>{if(!o||r.view!==a||r.sectionByType[i]!==t)throw new Y(`PWB0012`,`Read these fields inside read(), before requesting another packet.`);if(!Number.isInteger(u)||u<0||u>=n||!Number.isInteger(d)||d<0||d>=c)throw RangeError(`Choose a row in [0, ${n}) and an axis in [0, ${c}) for ${e}.`);return l.get(a,t.values+u*t.stride+s+d*l.size)}}})}finally{o=!1}}},p2=new Set,m2=Object.freeze({}),h2="The page's bundle and the game were built from different code. Build the game again (`purr web`, or let the dev server finish), then reload the page without its cache.",g2={position:null,rotation:null,scale:null,body3dPosition:null,body3dRotation:null,body2dPosition:null,body2dAngle:null,owner:null},_2=new Uint8Array(1),v2=class{reloads;constructor(e){this.reloads=e}game;schema;boundValues;workerOf=new Map;works=new Map;workPacket=null;bind(e,t,n){this.game=e,this.schema=t,this.boundValues=n,this.workerOf.clear(),t.workers?.forEach((e,t)=>this.workerOf.set(e.name,t))}get pending(){return this.works.size!==0}startWork(e,t,n,r,i,a,o){let s=this.workerOf.get(e);if(s===void 0)throw new Y(`PWB0018`,`${t} can't start: the running game has no worker ${e}. ${h2}`);let{inputs:c,result:l,shape:u}=this.schema.workers[s],d=c>=0?this.boundValues.write(c,t,n,m2,r):null;if(d&&d.length>=this.game.most)throw new Y(`PWB0013`,`${t} was passed ${d.length} bytes of values, and a worker takes 64 MiB at most. Pass less.`);let f=this.game.start(s,i,d);if(!f)throw new Y(`PWB0018`,`${t} can't start: ${ov(this.game.refused())}`);let p={resolve:a,reject:o,asking:t,worker:e,shape:u??``,inputs:this.reloads?d:null,priority:i,again:!1,result:l,number:f};return this.works.set(f,p),p}startAgain(){if(!this.works.size)return;let e=[...this.works.values()];this.works.clear();for(let t of e)t.number=this.game.again(t.worker,t.shape,t.priority,t.inputs),t.number?(t.again=!0,t.result=this.schema.workers?.[this.workerOf.get(t.worker)??-1]?.result??-1,this.works.set(t.number,t)):t.reject(new Y(`PWB0019`,`${t.asking} has no result: ${ov(this.game.refused())}`))}endWork(e){let t=this.awaitedWork(e);t&&(this.works.delete(t.number),this.game.end(t.number))}workPriority(e,t){let n=this.awaitedWork(e);n&&(n.priority=t,this.game.priority(n.number,t))}awaitedWork(e){return this.works.get(e.number)===e?e:void 0}takeWork(){for(;;){let e=this.game.next();if(!e)return;let t=this.works.get(e);if(!t){this.game.end(e);continue}let{state:n,bytes:r}=this.game.result(e);this.works.delete(e);let i,a=null;if(n===h0.Result)try{i=this.workValue(r,t)}catch(e){a=e}else a=new Y(t.again?`PWB0019`:`PWB0018`,`${t.asking} has no result: ${ov(this.game.refused())}`);this.game.end(e),a?t.reject(a):t.resolve(i)}}workValue(e,t){if(t.result<0)return;let n=this.workPacket??=new Sv,r=n.parse(e),i=r?void 0:n.sections.get(t.result);if(!i)throw new Y(`PWB0007`,`${t.asking}'s result can't be read. ${r??h2}`);return this.boundValues.read(n,t.result,i.values).value}dropWork(e){if(!this.works.size)return;let t=[...this.works.values()];this.works.clear();for(let n of t)n.reject(e(n.asking))}},y2=null,b2=class e{_game;get game(){return this._game}objects=new Map;definedObjects=new Map;schemaGen=0;fields=new Map;namedFields=new Map;place=g2;singletonTypeCache=new Map;classGen=1;inHand=_2;cameraNumber=-1;cameraToWorld=null;cameraPlace=new Float64Array(6);cameraMissing=0;namedCamera=null;cameraOffsets=[];sendsCamera=!1;playerCamera=[0,0,0,0,0,0,0,0,0,0,0,0];cameraKnown=!1;page;options;previousHashes=new Set;desyncCheckOn=!1;smoothing=1;timeTravelKeepSeconds=0;devices;detachConsole;packet=new Sv(this);typeOf=new Map;partOf=new Map;schema;bundled=new Set;hearers=new Map;verifiedHearers=new Map;hearersOf=-1;staticViews=[];viewWaits=new Map;workQueue=new v2(!0);classes=[];values;boundValues;pageValues;classValues;asked=new Map;listeners=[];wanted=new Uint32Array;sent=new Uint32Array;wantedNames=new Set;wantedDirty=!1;wantedSent=!1;sentAll=!0;viewWantEnabled=!0;lastGameHash=null;closed=!1;reloadNumber=0;pendingHotReload=null;failure=null;lastStatus=null;statusFrame=-1;heldUntil=0;editsHeard=null;registers=null;registering=``;authentication=null;disconnects=0;constructor(e,t,n,r){this._game=e,this.page=t,this.options=r,this.devices=new iv(window,r.canvas??null),this.namedCamera=r.camera??null,this.applySchema(n),this.authenticate(),r.desyncCheck&&this.setDesyncCheck(!0),r.correctionSmoothing!==void 0&&(this.correctionSmoothing=r.correctionSmoothing),r.checkpoint&&r.checkpoint.byteLength>0&&this.loadCheckpoint(r.checkpoint),r.timeTravel?.keepSeconds&&r.timeTravel.keepSeconds>0&&this.setTimeTravel(r.timeTravel.keepSeconds),function(e){y_.push(e)}(this)}authenticate(){let e=function(e){return w0.get(e)?.()??null}(this._game);this.authentication=e?new E0(e,this.page.host):null,this.disconnects=0}get correctionSmoothing(){return this.smoothing}set correctionSmoothing(e){this.check(),this.smoothing=e,this.page.host.ask(`correction_smoothing`,e)}setDesyncCheck(e){this.check(),this.desyncCheckOn=e,this.page.host.ask(`desync_check`,+!!e)}setTimeTravel(e){this.check(),this.timeTravelKeepSeconds=e,this.page.host.ask(`travel_keep`,e)}pause(){return this.check(),!!this.page.host.ask(`pause`,1)}resume(){return this.check(),!!this.page.host.ask(`pause`,0)}step(){return this.check(),!!this.page.host.ask(`step`)}showTick(e){return this.check(),!!this.page.host.ask(`show`,e>>>0)}continueFromHere(){return this.check(),!!this.page.host.ask(`continue`)}recording(){return this.check(),this.page.host.recording()?.slice()??null}replay(e){return this.check(),e.byteLength>0&&!!this.page.host.ask(`replay`,e)}endReplay(){this.check(),this.page.host.ask(`replay_end`)}inspect(){return this.check(),this.page.host.inspect()?.slice()??null}saveCheckpoint(){this.check();let e=this.page.host.checkpointSave()?.slice()??null;return e||this.checkpointFailed(),e}checkpointFailed(){let e=this.page.host.checkpoint(),t=e?`${sv(e,p0.said,m0.said)}.`:ov(this.page.host.refused());t&&console.warn(`purr: ${t}`)}loadCheckpoint(e){return this.check(),this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),this.page.host.ask(`checkpoint_load`,e)?!0:(this.checkpointFailed(),!1)}async reload(e,t){this.check(),S2(e);let n=++this.reloadNumber,r,i;if(t){if(!(r=t).host.ready())throw new Y(`PWB0003`,`Can't reload. The new build isn't ready.`);i=t4(e,r.host.work)}else{if(typeof window>`u`||typeof document>`u`)throw new Y(`PWB0001`,`Simulation.reload only works in a web page`);let t=null,a=await r4(e,this.options,()=>t&&this.page===t?this:null,!!this.page.room);if(t=a.page,r=a.page,i=a.schema,this.closed||n!==this.reloadNumber)return r.dispose?.(),!1}if(this.hostless){for(window.dispatchEvent(new CustomEvent(`purr:waits`));this.hostless&&n===this.reloadNumber;)await new Promise(e=>setTimeout(e,100));if(this.closed||n!==this.reloadNumber)return r.dispose?.(),!1}let{server:a,state:o}=this.status,s,c,l;try{s=a?this.saveCheckpoint():null,l=this.page.host.inputKept()?.slice()??null,c=this.page.room?this.page.host.carry()?.slice()??null:null}catch(e){throw t||r.dispose?.(),e}this._game.name===e.name&&this.previousHashes.add(this._game.typesHash);let u=c!==null&&r!==this.page&&r.host.has(`carried`)&&(r.takeRoom?.(this.page)??!1),d=r!==this.page;d&&this.page.dispose?.(),function(e,t){let n=w0.get(e);n&&!w0.has(t)&&w0.set(t,n)}(this._game,e),this._game=e,this.page=r,this.packet.hold(i.typesHash===this.schema.typesHash),this.takeInHand(),this.applySchema(i),d&&this.workQueue.startAgain(),this.authenticate(),this.desyncCheckOn&&this.setDesyncCheck(!0),this.smoothing!==1&&(this.correctionSmoothing=this.smoothing);let f=u&&!!r.host.ask(`carried`,c);u&&!f&&r.leaveRoom?.(),this.heldUntil=f&&!a?performance.now()+5e3:0;let p=f&&!a;return!p&&s!==null&&s.byteLength>0?p=this.loadCheckpoint(s):!p&&o===`offline`&&r.host.has(`request`)&&(this.request(x0.Leave,`reload`),p=!0),l&&r.host.ask(`input_again`,l),this.registers&&this.registered(this.registers),this.timeTravelKeepSeconds>0&&this.setTimeTravel(this.timeTravelKeepSeconds),this.lastGameHash=null,this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),this.onLayoutReload(this.schema),function(e,t){for(let{type:n,info:r}of i1){if(!e.matchesGame(r.game))continue;let i=t.find(e=>e.name===r.component.name);if(i){let e=n.prototype;for(let t of i.fields)t.name.startsWith(`_`)||t.name in e||o1(e,t.name,r.component,t.name)}let a=r.statics?.name??`${r.name}Statics`,o=t.find(e=>e.name===a);if(o)for(let e of o.fields){if(e.name.startsWith(`_`)||e.name in n)continue;let t=e.name;Object.defineProperty(n,t,{configurable:!0,get(){let e=y_.find(e=>e.matchesGame(r.game));return e?e.singleValuesByName(a)?.[t]:void 0},set(e){throw new Y(`PWB0015`,`The page can't set ${r.name}.${t}. Change it in a @command method the page calls.`)}})}}}(this,this.schema.types),this.viewWantEnabled&&this.sendWant(),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`purr:reloaded`,{detail:{typesHash:e.typesHash,restored:p}})),p}async prepare(e){this.check(),S2(e);let t=null;return t=(await r4(e,this.options,()=>t&&this.page===t?this:null,!!this.page.room)).page,{game:e,page:t}}hearEdits(e){this.editsHeard=e}takeEdits(e){return this.closed||this.page.host.ask(`edits_take`,e)===1}timed(e){this.closed||this.page.host.ask(`profile`,+!!e)}timeSpent(e,t){return this.closed?null:(t&&this.page.host.ask(`profile_clear`),this.page.host.profileWindow(e))}registered(e){this.registers=e,this.page.host.ask(`consensus_registers`,1)}get hostless(){return!this.closed&&!!this.page.host.status()?.[l0.consensus]}askToRegister(e){let t=this.page.host.unregistered();if(!t){this.registering=``;return}let n=[...t.build].map(e=>e.toString(16).padStart(2,`0`)).join(``);if(this.registering===n)return;this.registering=n;let r=this.page,i=e=>{this.closed||this.page!==r||this.registering!==n||(this.registering=``,r.host.ask(`consensus_registered`,e))};e(this.options.projectKey??``,n,t.players).then(i,e=>i(`The dev server didn't register the build (${e?.message??e}). Try again.`))}takeEditsSaid(){for(let e=0;e<64&&this.editsHeard;e++){let e=this.page.host.editsNext();if(!e)return;this.editsHeard(new TextDecoder().decode(e.slice()))}}static async hotReload(e,t){if(!y2||y2===`loading`)return!1;let n=y2,r=()=>n.reload(e,t),i=n.pendingHotReload?n.pendingHotReload.then(r,r):r();n.pendingHotReload=i;try{return await i}finally{n.pendingHotReload===i&&(n.pendingHotReload=null)}}get travel(){this.check();let e=this.page.host.travel()?.slice();if(!e)return{state:`off`,first:0,kept:0,last:0,shown:0,tickRate:0,paused:!1,replaying:!1,playing:!1,checked:0,differs:0,unreadable:0,otherBuild:0,background:!1,followed:0,hash:`0000000000000000`,expected:`0000000000000000`,got:`0000000000000000`,why:``,refused:``,fieldsReset:0,entitiesDropped:0,tasksDropped:0};let t=d0,n=t=>av(e,t+4).toString(16).padStart(8,`0`)+av(e,t).toString(16).padStart(8,`0`),r=g0[av(e,t.state)]??`off`,i=e[t.playing]!==0;return{state:r,first:av(e,t.first),kept:av(e,t.kept),last:av(e,t.last),shown:av(e,t.shown),tickRate:av(e,t.tickRate),paused:r===`paused`||r===`replay`&&!i,replaying:r===`replay`,playing:i,checked:av(e,t.checked),differs:av(e,t.differs),unreadable:av(e,t.unreadable),otherBuild:e[t.otherBuild],background:e[t.background]!==0,followed:e[t.followed],hash:n(t.hash),expected:n(t.expected),got:n(t.got),why:sv(e,t.why,f0.why),refused:sv(e,t.refused,f0.refused),fieldsReset:av(e,t.fieldsReset),entitiesDropped:av(e,t.entitiesDropped),tasksDropped:av(e,t.tasksDropped)}}static async load(e,t){let n=t??{};if(S2(e),function(e,t){if(!e||typeof e!=`object`)throw new Y(`PWB0010`,`Simulation.load's options must be an object, like { canvas: renderer.domElement }, not ${bg(e)}`);for(let n of Object.keys(e)){if(n===`host`||n===`join`)throw new Y(`PWB0010`,`Simulation.load has no \`${n}\` option. Call \`await Simulation.load(game)\`, then \`Session.${n===`host`?`open()`:`join(code)`}\`.`);if(!t.includes(n))throw new Y(`PWB0010`,`Simulation.load has no option "${n}". Use ${t.join(`, `)}.`)}if(e.canvas!==void 0&&(typeof HTMLElement>`u`||!(e.canvas instanceof HTMLElement)))throw new Y(`PWB0010`,`Simulation.load's \`canvas\` must be an element, like renderer.domElement, not ${bg(e.canvas)}`);e.camera!==void 0&&C2(e.camera,"Simulation.load's `camera`");for(let t of[`relay`,`projectKey`,`region`])if(e[t]!==void 0&&typeof e[t]!=`string`)throw new Y(`PWB0010`,`Simulation.load's \`${t}\` must be a string, not ${bg(e[t])}`);if(e.hosting!==void 0&&e.hosting!==`consensus`&&e.hosting!==`player-hosted`)throw new Y(`PWB0010`,`Simulation.load's \`hosting\` must be "consensus" or "player-hosted", not ${bg(e.hosting)}`);if(e.region&&e.hosting===`player-hosted`)throw new Y(`PWB0010`,'Simulation.load\'s `region` is where a Consensus room opens. Remove `region`, or `hosting: "player-hosted"`.');if(e.checkpoint!==void 0&&!(e.checkpoint instanceof Uint8Array))throw new Y(`PWB0010`,`Simulation.load's \`checkpoint\` must be a Uint8Array from sim.saveCheckpoint(), not ${bg(e.checkpoint)}`)}(n,this.optionNames),this.checkOwnOptions(n),typeof window>`u`||typeof document>`u`)throw new Y(`PWB0001`,`Simulation.load only works in a web page. Call it from the page's own script, not on a server or in a worker.`);if(y2)throw new Y(`PWB0002`,`This page already has a simulation. Call close() on it before loading another.`);y2=`loading`;try{let t=await a4(e,n,(t,r)=>this.create(e,t,r,n));return y2=t,window.dispatchEvent(new CustomEvent(`purr:loaded`,{detail:t})),t}catch(e){throw y2=null,e}}static optionNames=[`relay`,`projectKey`,`hosting`,`region`,`print`,`printErr`,`canvas`,`camera`,`correctionSmoothing`,`desyncCheck`,`timeTravel`,`checkpoint`];static checkOwnOptions(e){}static create(t,n,r,i){return new e(t,n,r,i)}frame(){this.check();let e=this.page.host;if(!e.ready())return;this.hearersOf!==i1.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant();let t=this.devices.read(),[n,r]=this.devices.size();if(this.namedCamera&&(this.cameraNumber>=0||this.sendsCamera)&&this.askNamedCamera(this.namedCamera),this.cameraNumber>=0&&this.writeCamera(n,r),this.cameraKnown&&this.sendsCamera&&e.ask(`player_camera`,...this.playerCamera),e.frame(0,n,r,t),this.failure)throw this.failure;this.syncPacket()}pageCamera(e,t,n,r){r&&this.takeCamera(r),this.cameraToWorld??=new Float64Array(16);for(let t=0;t<16;t++)this.cameraToWorld[t]=e[t]??0;let i=this.cameraPlace;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=n.x,i[4]=n.y,i[5]=n.z}camera(e){this.check(),C2(e,`sim.camera(camera)`),this.namedCamera=e}setInput(e){this.check();let t=e instanceof t_?e.constructor[h_]??null:null,n=this.schema.inputs??[],r=n.map(e=>this.schema.types[e].name),i=r[0];if(!t)throw e instanceof t_?new Y(`PWB0016`,`sim.setInput was given ${bg(e)}, whose class isn't part of the game. Declare the class in a file that @purrnet/vite builds, as \`export class Controls extends Input { ... }\`.`):new Y(`PWB0013`,`sim.setInput needs an object of the game's input class, like ${i?`sim.setInput(new ${i}())`:`sim.setInput(new Controls())`}, not ${bg(e)}`);if(!this.isOurGame(t.game))throw new Y(`PWB0008`,`${t.name} is another game's input. Pass ${i?`this game's, ${r.join(` or `)}`:`the input of the game this page loaded`}.`);let a=n[r.indexOf(t.name)];if(a===void 0)throw new Y(`PWB0013`,i?`${t.name} isn't ${r.length>1?`an input of this game`:`this game's input`}, so sim.setInput can't send it. Pass a ${r.join(` or `)}.`:`This game takes no input, so sim.setInput can't send ${t.name}. Read it in simulated code: @simulate move(controls: ${t.name}).`);let o=this.scratchOf(this.schema.types[a].size);if(this.values.writeInput(a,t.name,e,t.fields,o),!this.giveLocal(a,o)&&this.page.host.ready())throw new Y(`PWB0007`,`sim.setInput didn't set ${t.name}: ${ov(this.page.host.refused())}`)}askNamedCamera(e){let t=e.matrixWorld.elements,n=e.projectionMatrixInverse.elements,r=this.cameraToWorld??=new Float64Array(16);for(let e=0;e<4;e++)for(let i=0;i<4;i++)r[e*4+i]=t[i]*n[e*4]+t[4+i]*n[e*4+1]+t[8+i]*n[e*4+2]+t[12+i]*n[e*4+3];let i=this.cameraPlace;i[0]=t[12],i[1]=t[13],i[2]=t[14];let a=Math.hypot(t[8],t[9],t[10])||1;i[3]=-t[8]/a,i[4]=-t[9]/a,i[5]=-t[10]/a,this.takeCamera(e)}takeCamera(e){let t=e.matrixWorld.elements,n=Math.hypot(t[0],t[1],t[2]),r=Math.hypot(t[4],t[5],t[6]),i=Math.hypot(t[8],t[9],t[10]),a=t[0]*(t[5]*t[10]-t[9]*t[6])-t[4]*(t[1]*t[10]-t[9]*t[2])+t[8]*(t[1]*t[6]-t[5]*t[2]);a<0&&(n=-n);let o=NaN,s=NaN,c=NaN;if(n&&r&&i&&Number.isFinite(a)){let e=-t[0]/n,a=-t[1]/n,l=-t[2]/n,u=t[5]/r,d=-t[8]/i,f=-t[9]/i,p=-t[10]/i,m=Math.abs(f)<.9999999,h=180/Math.PI;o=Math.asin(-Math.min(Math.max(f,-1),1))*h,s=(m?Math.atan2(d,p):Math.atan2(-l,e))*h,c=m?Math.atan2(a,u)*h:0}let l=0,u=0,d=0,f=0,p=0,m=!1;if(e.isPerspectiveCamera===!0)l=e.fov??0,u=e.aspect??0,d=e.near??0,f=e.far??0;else if(e.isOrthographicCamera===!0){m=!0;let t=e.zoom||1,n=(e.top??0)-(e.bottom??0);p=n/2/t,u=n?((e.right??0)-(e.left??0))/n:0,d=e.near??0,f=e.far??0}else{let t=e.projectionMatrixInverse.elements,n=t[15]-t[11],r=t[15]+t[11];d=-(t[14]-t[10])/n,f=-(t[14]+t[10])/r;let i=(t[5]+t[13]-t[9])/(t[7]+n)-(t[13]-t[9])/n,a=(t[0]+t[12]-t[8])/(t[3]+n)-(t[12]-t[8])/n;m=Math.abs(t[11])<1e-12,u=i?a/i:0,m?p=i:l=2*Math.atan(i/d)*(180/Math.PI)}let h=this.playerCamera;h[0]=t[12],h[1]=t[13],h[2]=t[14],h[3]=o,h[4]=s,h[5]=c,h[6]=l,h[7]=u,h[8]=d,h[9]=f,h[10]=p,h[11]=+!!m,this.cameraKnown=!0}writeCamera(e,t){let n=this.schema.types[this.cameraNumber]?.size??0;if(!n)return;!this.cameraToWorld&&++this.cameraMissing===120&&console.warn(`The game's input reads devices.camera, but the page hasn't said which camera it draws with, so the camera's answers are zero. Name it: Simulation.load(game, { canvas, camera }), or sim.camera(camera) (again to switch cameras). With @purrnet/three's Simulation, drawing its scene with renderer.render(scene, camera) is enough.`);let r=this.scratchOf(n),i=this.cameraOffsets,a=this.cameraToWorld;if(a){for(let e=0;e<4;e++)if(!(i[e]<0))for(let t=0;t<4;t++)r.setFloat32(i[e]+t*4,a[e*4+t],!0);for(let e=0;e<2;e++)if(!(i[4+e]<0))for(let t=0;t<3;t++)r.setFloat32(i[4+e]+t*4,this.cameraPlace[e*3+t],!0)}i[6]>=0&&(r.setFloat32(i[6],e,!0),r.setFloat32(i[6]+4,t,!0)),this.giveLocal(this.cameraNumber,r)}scratch=new DataView(new ArrayBuffer(0));scratchOf(e){return this.scratch.byteLength===e?(new Uint8Array(this.scratch.buffer).fill(0),this.scratch):this.scratch=new DataView(new ArrayBuffer(e))}giveLocal(e,t){return this.page.host.localValue(e,0,0,0,0,new Uint8Array(t.buffer))!==0}backgroundFrame(){this.closed||this.failure||(this.hearersOf!==i1.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant(),this.syncPacket())}syncPacket(){let e=this.page.host;if(this.closed||!e.ready())return;let t=e.view();if(this.packet.held&&performance.now()<this.heldUntil&&!Sv.inMatch(t)){this.workQueue.pending&&this.workQueue.takeWork(),this.authentication?.frame(),this.editsHeard&&this.takeEditsSaid(),this.registers&&this.askToRegister(this.registers);return}let n=this.packet.parse(t);if(n)throw this.fail(new Y(`PWB0007`,n));this.takeInHand();let r=this.packet.header?.gameHash??null;r!==null&&this.lastGameHash!==null&&r!==this.lastGameHash?(this.lastGameHash=r,this.reloadLayout()):(r!==null&&(this.lastGameHash=r),this.takeSent()),this.workQueue.pending&&this.workQueue.takeWork(),this.authentication?.frame(),this.meet(),this.atHand(),this.placeFrame(this.packet),this.hear(),this.hearDisconnects();for(let e of this.staticViews)this.atHand(),e();this.atHand();for(let e of this.listeners)e(this.packet);this.editsHeard&&this.takeEditsSaid(),this.registers&&this.askToRegister(this.registers)}hearDisconnects(){let e=this.page.host.status(),t=e?av(e,l0.disconnects):this.disconnects;if(t===this.disconnects)return;this.disconnects=t;let n=[];for(let e=this.page.host.disconnectNext();e;e=this.page.host.disconnectNext())n.push({reason:b0[e.reason]??`failed`,message:ov(e.message)});for(let e of n)for(let t of[...p2])t(e)}takeInHand(){let e=this.packet.view;this.inHand=e?new Uint8Array(e.buffer,e.byteOffset,1):_2}atHand(){if(this.inHand[0]!==void 0||!this.page.host.ready())return;let e=this.packet.reread(this.page.host.view());if(e)throw this.fail(new Y(`PWB0007`,e));this.takeInHand()}placeFrame(e){}meet(){this.hearersOf!==i1.length&&(this.bindHearers(),this.syncWantAfterBind()),this.findTurned();for(let e of this.packet.fresh)this.classify(e)}hear(){if(this.packet.heard.length&&(this.hearers.size||this.verifiedHearers.size)){for(let e=0;e<this.packet.heard.length;e++){let t=this.packet.heard[e],n=(t.verified?this.verifiedHearers:this.hearers).get(t.type);if(n)for(let e of n)this.atHand(),e(t)}this.lastHeard=null}}valuesHeard(e){return this.lastHeard!==e&&(this.lastHeard=e,this.lastValues=this.pageValues.read(this.packet,e.type,e.value)),this.lastValues}lastHeard=null;lastValues={};classify(e){let t;for(let n of this.classes)if(!(this.packet.valueOf(n.component,e)<0)){if(t)Array.isArray(t)?t.push(n.type):t.prototype instanceof n.type||(t=[t,n.type]);else if(t=n.type,!this.bundled.has(n.type))break}return t&&(e.classes=t),t}findTurned(){let e=this.packet;if(!e.view)return;let t=null,n=e=>this.sentAll||!!(this.sent[e.component>>>5]&1<<(e.component&31));for(let r of this.classes){if(!n(r))continue;let{version:i,index:a}=e.rowsOf(r.component),o=r.version<0;if(i===r.version)continue;r.version=i;for(let e of r.entities)e.alive&&(a[e.row]??-1)<0&&(t??=new Set).add(e);let s=e.entitiesWith(r.component,r.entities);for(let e=0;e<s.length;e++){let n=s[e],i=n.classes;i&&i!==r.type&&!(Array.isArray(i)?i:[i]).some(e=>e===r.type||e.prototype instanceof r.type)&&(o?n.classes=void 0:(t??=new Set).add(n))}}if(t){e.renew(t);for(let t of this.classes)n(t)&&e.entitiesWith(t.component,t.entities)}}classOf(e,t){let n=e.classes;if(!n&&e.alive&&(this.hearersOf!==i1.length&&(this.bindHearers(),this.syncWantAfterBind()),n=this.classify(e)),Array.isArray(n)){if(!t)return n[0];for(let e of n)if(e===t||e.prototype instanceof t)return e}else return!t||n===t||n?.prototype instanceof t?n:void 0}bindHearers(){this.hearersOf=i1.length,this.classGen++,this.hearers=new Map,this.verifiedHearers=new Map,this.classes=[],this.staticViews.length=0;let e=e=>this.isOurGame(e);this.bundled.clear();for(let{info:t}of n1){if(!e(t.game))continue;let n=t.slots.filter(e=>e.simulated);if(n.length>1)for(let e of n)this.bundled.add(e.simulated)}for(let{type:t,info:n}of i1){if(!e(n.game))continue;let r=this.typeOf.get(n.component.name);r!==void 0&&(this.classes.push({type:t,info:n,component:r,version:-1,entities:[]}),this.markWanted(r))}let t=e=>{let t=0;for(let n=Object.getPrototypeOf(e);n&&n!==Function.prototype;n=Object.getPrototypeOf(n))t++;return t};this.classes.sort((e,n)=>t(n.type)-t(e.type));let n=(e,t,n)=>{let r=this.typeOf.get(e);if(r===void 0)return;this.markWanted(r);let i=t?this.verifiedHearers:this.hearers,a=i.get(r)??[];a.push(n),i.set(r,a)};for(let{type:t,info:r,component:i}of this.classes){let a=t,o=(e,n,r=null)=>{let i=n.map(e=>{let[t,n]=typeof e==`string`?[e,void 0]:[e.of,e.part],r=this.typeOf.get(n??t)??-1;for(let e of[...n?[n]:[],...E1(t)])this.markWanted(this.typeOf.get(e)??-1);return{index:r,script:this.classes.find(e=>e.component===r),name:t,part:n}}),o=[],s=[],c=(n,o)=>{if(r?.waiting(n))return;for(let e of i)if(n.alive?this.packet.valueOf(e.index,n)<0:!e.script||!this.classOf(n,e.script.type))return;s.length=0;for(let e of o)s.push(e);for(let e of i){let t=e.script?this.objectOf(e.script.type,n):this.componentOf(n,e.name,e.part);if(!t)return;s.push(t)}if(!r){a[e].apply(t,s);return}let c=r.enter(n),l;try{l=a[e].apply(t,s)}finally{r.leave(c,l)}};return(e,t)=>{if(t)c(t,e);else for(let t of this.packet.entitiesWith(i[0].index,o))c(t,e)}};for(let e of r.staticViews??[]){let t=null;if(e.waits){let n=`${r.name}.${e.method}`;(t=this.viewWaits.get(n)??null)||this.viewWaits.set(n,t=new c1)}let n=o(e.method,e.components,t),i=[];this.staticViews.push(()=>n(i))}for(let s of r.heard){let r=a1.get(s.event),c=s.changedParams===0?()=>[]:s.changedParams===1?e=>[this.valuesHeard(e).value]:s.changedParams===void 0?r&&e(r.info.game)?this.eventsOf(r.type,r.info,s.event):e=>[Object.freeze({...this.valuesHeard(e)})]:e=>{let t=this.valuesHeard(e);return[t.old,t.value]};if(s.components){let e=o(s.method,s.components),t=s.eventParam||s.changedParams!==void 0;n(s.event,s.verified,n=>e(t?c(n):[],n.target(this.packet)??void 0));continue}let l=t.prototype[s.method];n(s.event,s.verified,s.isStatic?e=>a[s.method].apply(t,c(e)):e=>{let n=e.target(this.packet);if(!n||(n.alive?this.packet.valueOf(i,n)<0:!this.classOf(n,t)))return;let r=this.objectOf(t,n);r[s.method]===l&&r[s.method].apply(r,c(e))})}for(let e of r.shown){let r=(this.schema.types[this.typeOf.get(e.event)??-1]?.fields??[]).find(e=>e.name===`self`),i=this.pageValues.fieldNames(this.typeOf.get(e.event)??-1).filter(e=>e!==`self`&&e!==`line`);n(e.event,e.verified,n=>{let o=this.valuesHeard(n),s=e.args===void 0?null:Array.from({length:e.args},(e,t)=>o[`a${t}`]),c=null;if(!s){let e={};for(let t=0;t<i.length;t++){let n=i[t];e[n]=o[n]}c=Object.freeze(e)}if(e.isStatic){s?a[e.method].apply(t,s):a[e.method].call(t,c);return}let l=this.packet.view,u=n.value+(r?.offset??0),d=r&&this.packet.heardEntity(l.getUint32(u,!0),l.getUint32(u+4,!0),l.getUint32(u+8,!0),l.getUint32(u+12,!0));if(!d)return;let f=this.objectOf(t,d);s?f[e.method].apply(f,s):t.prototype[e.method].call(f,c)})}}}eventsOf(e,t,n){let r=this.typeOf.get(n)??-1,i=Object.entries(t.fields).map(([e,t])=>({field:e,read:this.pageValues.reader(r,t)})),a=function(e){let t=function(){};return t.prototype=e.prototype,e=>{let n=new t;return e(n),Object.freeze(n)}}(e);return e=>[a(t=>{let n=this.packet;for(let r=0;r<i.length;r++){let{field:a,read:o}=i[r];t[a]=o?.(n,n.view,e.value)}})]}entityObject(e){if(e.pageGen===this.classGen&&this.hearersOf===i1.length)return e.pageObj;let t=this.classOf(e);if(!t)return e;let n=this.madeObject(t,e);return e.pageGen=this.classGen,e.pageObj=n,n}pageValue(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return Object.isFrozen(e)?e:Object.freeze(e.map(e=>this.pageValue(e)));if(e instanceof Map){let t=new Map;for(let[n,r]of e)t.set(this.pageValue(n),this.pageValue(r));return t}if(e instanceof Set){let t=new Set;for(let n of e)t.add(this.pageValue(n));return t}if(e instanceof pv)return this.entityObject(e);if(e.constructor===Object&&!Object.isFrozen(e)){for(let t in e)e[t]=this.pageValue(e[t]);Object.freeze(e)}return e}get status(){if(this.check(),this.atHand(),this.lastStatus&&this.statusFrame===this.packet.frame)return this.lastStatus;let e=this.page.host.status()?.slice();if(!e)throw this.failure??new Y(`PWB0009`,`The game isn't running, so it has no status.`);let t=l0;return this.lastStatus={state:y0[av(e,t.state)]??`offline`,player:av(e,t.player),ping:av(e,t.pingMs),server:e[t.server]!==0,room:sv(e,t.room,u0.room),message:sv(e,t.message,u0.message),reason:b0[av(e,t.reason)]??`failed`},this.statusFrame=this.packet.frame,this.lastStatus}entities(e){let t=r1(e,`entities`),n=this.typeNumber(e,`entities`,`component`);this.atHand(),this.wantType(n);let r=this.packet.entitiesWith(n,[]);if(t)for(let e=0;e<r.length;e++)r[e]=this.definedObjectOf(t,r[e]);else if(typeof e==`function`)for(let t=0;t<r.length;t++)r[t]=this.objectOf(e,r[t]);return r}findAll(e){let t=this.typeNumber(e,`findAll`,`component`);return this.atHand(),this.wantType(t),new f2(this.packet,t,this.schema.types[t],this.schema.shapes,this.refreshRows)}refreshRows=()=>{this.check(),this.atHand()};definedObjectOf(e,t){let n=this.definedObjects.get(e);n||this.definedObjects.set(e,n=new WeakMap);let r=n.get(t);return r||n.set(t,r=function(e,t,n){let r={[g_]:t,[__]:n,get parent(){return n.parentOf(t)},setParent(){throw S_(`setParent(...)`)},get localPosition(){return n.localPositionOf(t)??Z.zero},get localRotation(){return n.localRotationOf(t)??Eg.identity},get localScale(){return n.localScaleOf(t)??Z.one},get position(){return n.positionOf(t)??Z.zero},get rotation(){return n.rotationOf(t)??Eg.identity},get owner(){return n.ownerOf(t)},get isOwner(){return n.isOwner(t)},get alive(){return n.isAlive(t)},get local(){return!1},send(){throw S_(`${e.name}.send(...)`)},giveOwnership(){throw S_(`${e.name}.giveOwnership(...)`)},removeOwnership(){throw S_(`${e.name}.removeOwnership()`)},snap(){throw S_(`${e.name}.snap()`)},destroy(){throw S_(`${e.name}.destroy()`)}};for(let i of e.slots)if(i.kind===`simulated`&&i.simulated){let e=i.simulated;Object.defineProperty(r,i.key,{enumerable:!0,get:()=>n.simulatedFor(e,t)})}else if(i.kind===`component`&&i.componentName){let{componentName:a,part:o,key:s}=i;Object.defineProperty(r,s,o===null?{get(){throw new Y(`PWB0016`,`${e.name}.${s} is a collider of its own that no TypeScript of the game names, so the match doesn't keep which it is. Add the file that reads it to tsconfig.json.`)}}:{enumerable:!0,get:()=>n.componentOf(t,a,o)})}return r}(e,t,this)),r}objectOf(e,t){let n=this.entityObject(t);return n instanceof e?n:this.madeObject(this.classOf(t,e)??e,t)}madeObject(e,t){let n=this.objects.get(e);n||this.objects.set(e,n=new WeakMap);let r=n.get(t);return r||n.set(t,r=function(e,t,n){v_=!0;try{let r=new e;return Object.defineProperty(r,g_,{value:t}),Object.defineProperty(r,__,{value:n}),r}finally{v_=!1}}(e,t,this)),r}get(e,t,n){if(n!==void 0){let r=this.asked.get(t)?.get(n)??this.askField(t,n);return this.fieldOf(e instanceof pv?e:this.entity(e,`get(entity, ${x2(t)}, "${n}")`),r)}let r=this.typeNumber(t,`get`,`component`),i=e instanceof pv?e:this.entity(e,`get(entity, ${x2(t)})`);if(this.atHand(),this.wantType(r),typeof t==`function`)return this.classValue(t,r,i);let a=this.packet.valueOf(r,i);return a<0?void 0:this.values.read(this.packet,r,a)}classValue(e,t,n){let r=this.packet.valueOf(t,n);if(r<0)return;if(function(e){let t=e1.get(e);if(t===void 0){let{component:n}=e[d_];t=[...T_(e)].every(([e,t])=>t.component===n&&t.purr===e),e1.set(e,t)}return t}(e))return this.classValues.read(this.packet,t,r);let i={},a,o;for(let[t,{component:r,purr:s}]of T_(e)){if(r!==a){let e=this.typeNumber(a=r,`get`,`component`);this.wantType(e);let t=this.packet.valueOf(e,n);o=t<0?void 0:this.classValues.read(this.packet,e,t)}if(!o||!(s in o))continue;let e=o;Object.hasOwn(e,s)?i[t]=e[s]:Object.defineProperty(i,t,{get:()=>e[s]})}return i}askField(e,t){let n=this.typeNumber(e,`get`,`component`),r=x2(e),i,a;if(typeof e==`function`){let n=T_(e),r=n.get(t);i=r?this.classField(r.component,r.purr):null,a=[...n].filter(([,e])=>this.classField(e.component,e.purr)).map(([e])=>e)}else i=this.values.field(n,t),a=this.values.fieldNames(n);if(!i)throw new Y(`PWB0006`,`get(entity, ${r}, ${typeof t==`string`?`"${t}"`:bg(t)}): ${r} has no such field the page can read. `+(a.length?`It has ${a.join(`, `)}.`:r1(e,`get`)?`Name one of its parts' classes, which have the fields.`:`It has none.`)+(typeof e==`function`?` What isn't the match's is on its object, from sim.entities(${r}).`:``));let o=this.asked.get(e);return o||this.asked.set(e,o=new Map),o.set(t,i),i}single(e){let t=this.typeNumber(e,`single`,`singleton`);this.atHand(),this.wantType(t);let n=this.packet.sections.get(t);return n?this.values.read(this.packet,t,n.values):void 0}send(e,...[t,n]){this.sendValues(e,t,n,this.values)}sendValues(e,t,n,r){let i=this.typeNumber(e,`send`,`command`),a=`send(${e.name}, ...)`;if(t!==void 0&&(typeof t!=`object`||!t))throw new Y(`PWB0013`,`${a} needs its values in an object, like sim.send(${e.name}, { ... }), not ${bg(t)}`);let o=[0,0,0,0];if(e.perEntity){if(n===void 0)throw new Y(`PWB0013`,`${e.name} runs on an entity. Pass one: sim.send(${e.name}, { ... }, entity).`);let t=this.entity(n,a);if(t.local)throw new Y(`PWB0013`,`${a} needs an entity of the match, not one of this machine's local entities`);o=t.words}else if(n!==void 0)throw new Y(`PWB0013`,`${e.name} isn't for an entity, so leave the entity out: sim.send(${e.name}, { ... })`);let s=r.write(i,e.name,t??{},e.texts??{});if(!this.page.host.command(i,o[0],o[1],o[2],o[3],s)){let e=ov(this.page.host.refused());throw this.check(),new Y(`PWB0014`,`${a} wasn't sent: ${e}`)}}close(){this.closed||(this.closed=!0,this.workQueue.dropWork(e=>new Y(`PWB0019`,`${e} has no result: the simulation was closed while it ran.`)),this.page.dispose?.(),this.detachConsole?.(),this.devices.close(),this.listeners.length=0,function(e){y_=y_.filter(t=>t!==e)}(this),y2===this&&(y2=null))}listen(e){return this.check(),this.listeners.push(e),()=>{let t=this.listeners.indexOf(e);t>=0&&this.listeners.splice(t,1)}}entity(e,t){let n=t1(e);if(n)return n;if(!(e instanceof pv))throw new Y(`PWB0012`,`${t} needs an entity from sim.entities or a model's function, not ${bg(e)}`);return e}typeNumber(e,t,n){this.check();let r;if(typeof e==`function`){let i=w_(e,t);if(!i||n===`singleton`||n===`command`){let r=i?`${i.name}, a simulated class`:bg(e);throw new Y(`PWB0006`,`${t} needs one of the game's ${n??`component`}s, not ${r}`)}r=i.component}else if(typeof e==`object`&&e&&r1(e,t)){let i=r1(e,t);if(n===`singleton`||n===`command`)throw new Y(`PWB0006`,`${t} needs one of the game's ${n}s, not ${i.name}, a defined entity`);r=i.component}else r=e;if(typeof r!=`string`){if(!r||!(n?[n]:[`component`,`singleton`,`command`]).includes(r.kind)||typeof r.name!=`string`){let e=n===`singleton`?`Tally`:n===`command`?`Mark`:`Runner`,i=r&&typeof r==`object`&&`kind`in r&&typeof r.name==`string`?`${r.name}, a ${r.kind}`:bg(r);throw new Y(`PWB0006`,`${t} needs one of the game's ${n??`component`}s, like \`import { ${e} } from "./game/game.js"\`, not ${i}`)}if(!this.isOurGame(r.game))throw new Y(`PWB0008`,`${t}: ${r.name} is from the game "${r.game?.name}", but "${this.game.name}" is loaded. Import ${r.name} from the same game.js as the game.`)}let i=typeof r==`string`?r:r.name,a=this.typeOf.get(i);if(a===void 0)throw new Y(`PWB0006`,`${t}: the running game has no ${i}. Check the name, or run \`purr web\` again and reload the page.`);return a}fieldAt(e,t){let n=this.classField(e,t);return n||this.pageValues.given(this.typeNumber(e,`a simulated class's field`,`component`),t),n}classField(e,t){let n=this.fields.get(e);n||this.fields.set(e,n=new Map);let r=n.get(t);return r===void 0&&(r=this.pageValues.field(this.typeNumber(e,`a simulated class's field`,`component`),t),n.set(t,r)),r}fieldOf(e,t){if(this.check(),this.atHand(),!t||!e.alive)return;let{packet:n}=this,r=t.type,i=n.sectionByType[r];if(!i&&(this.wantType(r),!(i=n.sectionByType[r]??n.localSections.get(r))))return;let a=n.entryIndexOf(i,e);return a<0?void 0:t.of(n,i,a)}valuesByName(e,t){let n=this.typeOf.get(t);if(n!==void 0)return this.cached(e,n)}componentField(e,t,n){let r=this.namedFields.get(t);r||this.namedFields.set(t,r=new Map);let i=r.get(n);if(i===void 0){let e=this.typeOf.get(t)??-1;r.set(n,i=this.pageValues.field(e,n)??this.pageValues.field(this.schema.types[e]?.local??-1,n))}return this.fieldOf(e,i)}componentOf(e,t,n){return n?function(e,t,n,r){e.valuesByName(t,r);let i=e.valuesByName(t,n)?.of;if(!i)return;if(r!==n0)return t0(e,i,r);let a=i0.get(i);return a||(a=Object.create(a0,{[r0]:{value:{host:e,car:t,part:i,kept:n}}}),i0.set(i,a)),a}(this,e,n,t):t0(this,e,t)}simulatedFor(e,t){return this.objectOf(e,t)}singleValues(e){let t=this.singletonTypeCache.get(e);return t===void 0&&(t=this.typeNumber(e,`single`,`singleton`),this.singletonTypeCache.set(e,t)),this.boundSingleton(t)}parentOf(e){this.check(),this.atHand();let t=e.alive&&e.parent;if(!t)return null;for(let{info:e}of n1){if(!this.isOurGame(e.game))continue;let n=this.typeOf.get(e.component.name);if(n!==void 0&&(this.wantType(n),this.packet.valueOf(n,t)>=0))return this.definedObjectOf(e,t)}return this.entityObject(t)}localPositionOf(e){return this.fieldOf(e,this.place.position)}localRotationOf(e){return this.fieldOf(e,this.place.rotation)}localScaleOf(e){return this.fieldOf(e,this.place.scale)}positionOf(e){let t=this.localPositionOf(e);if(t){for(let n=e.parent;n;n=n.parent){let e=this.localPositionOf(n);e&&(t=e.add(this.localRotationOf(n).rotate(this.localScaleOf(n).mul(t))))}return t}let{body3dPosition:n,body2dPosition:r}=this.place;if(t=this.fieldOf(e,n))return t;let i=this.fieldOf(e,r);return i&&new Z(i.x,i.y,0)}rotationOf(e){let t=this.localRotationOf(e);if(t){for(let n=e.parent;n;n=n.parent){let e=this.localRotationOf(n);e&&(t=e.mul(t))}return t}let{body3dRotation:n,body2dAngle:r}=this.place;if(t=this.fieldOf(e,n))return t;let i=this.fieldOf(e,r);return i===void 0?void 0:Eg.axisAngle(Z.forward,i)}ownerOf(e){return Number(this.fieldOf(e,this.place.owner)??0)}isOwner(e){return e.isOwner}request(e,t,n=null,r=0){this.check();let i=this.page.host;if(!i.has(`request`))throw new Y(`PWB0003`,`${t} isn't in this build. Build the game again with \`purr web\`.`);let a=this.page.initialJoin;if(!(a&&(this.page.initialJoin=``,e===x0.Join&&this.packet.frame===0&&n===a))&&(this.statusFrame=-1,!i.ask(`request`,e,n??0,r>>>0))){let e=ov(i.refused());throw this.check(),new Y(`PWB0014`,e)}}isAlive(e){return e.alive}sendCommand(e,t,n){this.sendValues(e,t,n,this.boundValues)}wantType(e){if((e=this.partOf.get(e)??e)<0||e>=this.schema.types.length)return;let t=e>>>5,n=1<<(e&31);(this.wanted[t]&n)===0&&(this.markWanted(e),this.viewWantEnabled&&this.packet.view&&!this.sentAll&&(this.sent[t]&n)===0&&(this.sendWant(),this.reread()))}setViewWant(e){this.check(),this.viewWantEnabled!==e&&(this.viewWantEnabled=e,e?(this.wantedDirty=this.schema.types.length>0,this.wantedDirty&&this.sendWant(),this.packet.view&&this.reread()):(this.wantedDirty=!1,this.wantedSent=!1,this.page.host.viewWant(0,null),this.packet.view?this.reread():this.sentAll=!0))}markWanted(e){if((e=this.partOf.get(e)??e)<0||e>=this.schema.types.length)return;let t=e>>>5,n=1<<(e&31);if((this.wanted[t]&n)!==0)return;this.wanted[t]|=n;let r=this.schema.types[e]?.name;r&&this.wantedNames.add(r),this.wantedDirty=!0}syncWantAfterBind(){if(!this.wantedDirty||!this.viewWantEnabled||!this.packet.view||this.sentAll)return;let e=!1;for(let t=0;t<this.wanted.length;t++)if((this.wanted[t]&~this.sent[t])!==0){e=!0;break}e&&(this.sendWant(),this.reread())}sendWant(){let e=this.schema.types.length;this.wantedDirty=!1,this.wantedSent=e>0&&this.page.host.viewWant(e,new Uint8Array(this.wanted.buffer))}reread(){if(this.packet.held||!this.page.host.ask(`view_again`))return!1;let e=this.packet.reread(this.page.host.view());if(e)throw this.fail(new Y(`PWB0007`,e));return this.takeInHand(),this.takeSent(),!0}takeSent(){this.wantedSent?(this.sent.length!==this.wanted.length&&(this.sent=new Uint32Array(this.wanted.length)),this.sent.set(this.wanted),this.sentAll=!1):this.sentAll=!0}startWork(...e){return this.check(),this.workQueue.startWork(...e)}endWork(e){this.workQueue.endWork(e)}workPriority(e,t){this.workQueue.workPriority(e,t)}matchesGame(e){return this.isOurGame(e)}singleValuesByName(e){this.check();let t=this.typeOf.get(e);return t===void 0?void 0:this.boundSingleton(t)}boundSingleton(e){this.check(),this.atHand(),this.wantType(e);let t=this.packet.sectionByType[e];if(!t)return;let n=t.cached;if(n!==null){let e=n[0];if(e!==void 0)return e}else t.cached=n=[void 0];let r=this.pageValues.read(this.packet,e,t.values);return n[0]=r,r}isOurGame(e){return e?e===this._game||e.typesHash===this._game.typesHash||e.name===this._game.name&&this.previousHashes.has(e.typesHash):!1}applySchema(e){this.schema=e,this.typeOf.clear(),this.partOf.clear(),e.types.forEach((e,t)=>{e.local!==void 0&&e.local>=0&&this.partOf.set(e.local,t),this.typeOf.has(e.name)||this.typeOf.set(e.name,t)}),this.values=new u2(e.types,e.shapes,e.enums??[],this._game.flags??[]),this.boundValues=e.enums?.length?new u2(e.types,e.shapes,e.enums,this._game.flags??[],!0):this.values,this.workQueue.bind(this.page.host.work,e,this.boundValues),this.pageValues=new u2(e.types,e.shapes,e.enums??[],this._game.flags??[],{simulated:!0,freeze:!0,cloneMaps:!0,resolveEntity:e=>this.entityObject(e)}),this.classValues=new u2(e.types,e.shapes,e.enums??[],this._game.flags??[],{simulated:!0,resolveEntity:e=>this.entityObject(e)}),this.schemaGen++,this.fields.clear(),this.namedFields.clear(),this.asked.clear(),this.singletonTypeCache.clear();let t=(e,t)=>this.pageValues.field(this.typeOf.get(e)??-1,t);this.place={position:t(`Transform`,`localPosition`),rotation:t(`Transform`,`localRotation`),scale:t(`Transform`,`localScale`),body3dPosition:t(`Box3D.Body`,`position`),body3dRotation:t(`Box3D.Body`,`rotation`),body2dPosition:t(`Box2D.Body`,`position`),body2dAngle:t(`Box2D.Body`,`angle`),owner:t(`Owner`,`player`)},this.cameraNumber=this.typeOf.get(`PurrPageCamera`)??-1;let n=e.types[this.cameraNumber],r=e=>n?.fields.find(t=>t.name===e)?.offset??-1;this.cameraOffsets=n?[`toWorld0`,`toWorld1`,`toWorld2`,`toWorld3`,`position`,`forward`,`screen`].map(r):[],this.sendsCamera=this.typeOf.has(`PurrCameraNow`);let i=e.types.length+63>>>6;this.wanted=new Uint32Array(i*2),this.sent=new Uint32Array(i*2),this.sentAll=!0,this.wantedSent=!1,this.wantedDirty=e.types.length>0;for(let e of[`Transform`,`Box3D.Body`,`Box2D.Body`])this.markWanted(this.typeOf.get(e)??-1);for(let e of this.wantedNames){let t=this.typeOf.get(e);t!==void 0&&this.markWanted(t)}this.bindHearers()}reloadLayout(){let e=this.page.host.work.schema();this.applySchema(e?JSON.parse(new TextDecoder().decode(e.slice())):this.schema),this.clearReadCache(),this.onLayoutReload(this.schema),this.viewWantEnabled&&this.sendWant()}onLayoutReload(e){}clearReadCache(){this.packet.forget()}cached(e,t){this.check(),this.atHand(),this.wantType(t);let n=this.packet.sectionByType[t];if(!n||!e.alive)return;let r=this.packet.entryIndexOf(n,e);if(r<0)return;let i=n.cached;if(i!==null){let e=i[r];if(e!==void 0)return e}else n.cached=i=Array(n.count);let a=this.pageValues.read(this.packet,t,n.values+r*n.stride);return i[r]=a,a}check(){if(this.closed)throw new Y(`PWB0009`,`This simulation is closed. Call Simulation.load to start the game again.`);if(this.failure)throw this.failure}fail(e){return this.failure||=e,this.workQueue.dropWork(()=>this.failure),this.failure}};function x2(e){return r1(e,`get`)?.name??w_(e,`get`)?.name??e.name}function S2(e){if(!e||typeof e!=`object`||typeof e.runtime!=`string`||!e.program||typeof e.program.url!=`string`||typeof e.typesHash!=`string`){let t=e&&typeof e==`object`&&`kind`in e;throw new Y(`PWB0003`,`Simulation.load needs the game, \`import { game } from "./game/game.js"\`, not ${bg(e)}`+(t?". Pass `game` itself.":``))}}function C2(e,t){let n=t=>{let n=e[t]?.elements;return!!n&&typeof n==`object`&&n.length===16&&typeof n[0]==`number`};if(!e||typeof e!=`object`||!n(`matrixWorld`)||!n(`projectionMatrixInverse`))throw new Y(`PWB0010`,`${t} must be the camera the page draws with, like the THREE.PerspectiveCamera it gives renderer.render(scene, camera) (anything with Three.js's matrixWorld and projectionMatrixInverse), not ${bg(e)}`)}function w2(e){if(!y2||y2===`loading`)throw new Y(`PWB0009`,`${e} needs a running simulation. Call \`await Simulation.load(game)\` first.`);return y2}function T2(e,t){if(typeof t!=`number`||!Number.isInteger(t)||t<1)throw new Y(`PWB0010`,`${e} needs a player number from 1, not ${bg(t)}`);return t}var E2=Object.freeze({open(){w2(`Session.open()`).request(x0.Open,`Session.open()`)},join(e){let t=w2(`Session.join(...)`);if(typeof e!=`string`||!/^[\w-]+(\/[0-9]+)?$/.test(e.trim()))throw new Y(`PWB0010`,`Session.join needs a room code from the host's Session.room, like "K7QF2M", not ${bg(e)}`);t.request(x0.Join,`Session.join(...)`,e.trim())},leave(){w2(`Session.leave()`).request(x0.Leave,`Session.leave()`)},kick(e,t=``){w2(`Session.kick(...)`).request(x0.Kick,`Session.kick(...)`,t,T2(`Session.kick(...)`,e))},kickAll(e=``){w2(`Session.kickAll()`).request(x0.KickAll,`Session.kickAll()`,e)},ban(e,t=``){w2(`Session.ban(...)`).request(x0.Ban,`Session.ban(...)`,t,T2(`Session.ban(...)`,e))},unban(e){w2(`Session.unban(...)`).request(x0.Unban,`Session.unban(...)`,null,T2(`Session.unban(...)`,e))},close(){w2(`Session.close()`).request(x0.Close,`Session.close()`)},end(){w2(`Session.end()`).request(x0.End,`Session.end()`)},start(){w2(`Session.start()`).request(x0.Start,`Session.start()`)},onDisconnected(e){if(typeof e!=`function`)throw new Y(`PWB0010`,`Session.onDisconnected needs a function that takes ({ reason, message }), not ${bg(e)}`);let t=t=>e(t);return p2.add(t),()=>{p2.delete(t)}},get room(){return!y2||y2===`loading`?``:y2.status.room}}),e4=Promise.resolve();function t4(e,t){let n=JSON.parse(new TextDecoder().decode(t.schema()?.slice())||`{}`);if(n.typesHash!==e.typesHash)throw new Y(`PWB0007`,`game.js and the game program are from different builds (${e.typesHash} and ${n.typesHash}). Run \`purr web\` again, then reload the page without its cache.`);return n}var n4=`Call Simulation.load to start again.`;async function r4(e,t,n,r=!1){let i=r||typeof location>`u`?``:(new URLSearchParams(location.search).get(`join`)??``).replace(/[^0-9a-z/]/gi,``),a=i?[`--join`,i]:[];t.hosting!==`player-hosted`&&a.push(`--hosting`,`consensus`),t.region&&a.push(`--region`,t.region);let o=()=>{},s=new Promise((e,t)=>{o=t});s.catch(()=>{});let c=!1,l=(e,t=!0)=>{if(c)return;c=!0;let r=n?.()??null;r?r.fail(e):o(e),t&&function(e){typeof window<`u`&&typeof CustomEvent<`u`&&window.dispatchEvent(new CustomEvent(`purr:failure`,{detail:e}))}(e)},u={wait:!0,pageFrames:!0,arguments:a,initialJoin:i,unlinked:globalThis.PURR_DEV_SERVER===!0,resumes:r,onBackgroundFrame:()=>{let e=n?.()??null;e&&e.backgroundFrame()},print:t.print??(e=>console.log(e)),printErr:t.printErr??(e=>console.error(e)),again:n4,onAbort:(e,{message:t,...n})=>l(new Y(`PWB0005`,t,{cause:e,...n})),onExit:(e,t)=>{let{message:n,...r}=t??{message:`the game ended itself.
${n4}`};l(new Y(`PWB0005`,n,r),e!==0)}};t.relay&&(u.relay=t.relay),t.projectKey&&(u.projectKey=t.projectKey);let d=e4.then(()=>(globalThis.Purr=u,globalThis.PURR_FILES={program:e.program,...e.pack?{pack:e.pack}:{}},function(e){return new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.async=!0,r.onload=()=>{r.remove(),t()},r.onerror=()=>{r.remove(),n(new Y(`PWB0004`,`Couldn't download ${e}, which runs the game. Open the page from a web server, not from disk. If the file is missing, run \`purr web\` again.`))},document.head.appendChild(r)})}(e.runtime)));e4=d.catch(()=>{});try{if(await Promise.race([d,s]),!u.host)throw new Y(`PWB0003`,`${e.runtime} is from another version of PurrNet Cheetah than this package. Build the game again with \`purr web\`, then reload the page without its cache.`);return await i4(e,u,s)}catch(e){throw u.dispose?.(),e}}async function i4(e,t,n){for(t.start().catch(()=>{});!t.host.ready();){let e=t.exports();if(e&&!e.purr_page_ready)throw new Y(`PWB0003`,"This build isn't for a web page. Build the game with `purr web`, not `purr build --web` or `purr unity --web`.");await Promise.race([new Promise(e=>setTimeout(e,4)),n])}return{page:t,schema:t4(e,t.host.work)}}async function a4(e,t,n){let r=null,{page:i,schema:a}=await r4(e,t,()=>r);try{r=n(i,a)}catch(e){throw i.dispose?.(),e}return r}var o4=10,s4=new Float64Array(16);s4[15]=1;var c4=class{model;entities=[];drawn=new Uint8Array;views=[];last=new Float32Array;sizes=new Float32Array;read={arrangement:-1,rows:-1,transform:-1,body3d:-1,body2d:-1};bounds={min:new Float64Array(3),max:new Float64Array(3),scale:0};place=new Float64Array(o4);world=new Float64Array(16);above=new Float64Array(16);constructor(e){this.model=e}arrange(){let e=this.entities.length;if(this.drawn.length<e&&(this.drawn=new Uint8Array(Math.max(e,this.drawn.length*2))),this.drawn.fill(1,0,e),this.last.length<e*o4){let t=new Float32Array(Math.max(e,this.drawn.length)*o4).fill(NaN);t.set(this.last),this.last=t;let n=new Float32Array(t.length/o4);n.set(this.sizes),this.sizes=n}this.model.show(e),this.forget()}forget(){this.read.arrangement=-1}put(e,t,n){this.model.settle();let{sectionByType:r}=e,i=this.read,a=n.transform>=0?r[n.transform]:void 0,o=a?e.rowsOf(n.transform):void 0,s=o?.version??0,c=a?.version??0,l=n.body3d>=0?r[n.body3d]?.version??0:0,u=n.body2d>=0?r[n.body2d]?.version??0:0;if(i.arrangement===e.arrangement&&i.rows===s&&i.transform===c&&i.body3d===l&&i.body2d===u)return;i.arrangement=e.arrangement,i.rows=s,i.transform=c,i.body3d=l,i.body2d=u;let{entities:d,drawn:f,last:p,sizes:m,bounds:h,model:g}=this,{matrices:_}=g,{min:v,max:y}=h,b=o?.index,x=a?a.values>>2:0,S=a?a.stride>>2:0,C=d.length,w=0,T=0,E=1/0,D=1/0,ee=1/0,O=-1/0,k=-1/0,A=-1/0;for(let r=0,i=0,a=0;r<d.length;r++,i+=16,a+=o4){let o=d[r],s=f[r]&&b&&!o.parent?b[o.row]:-1,c=!1;if(s>=0){let e=x+s*S;if(c=p[a]!==t[e]||p[a+1]!==t[e+1]||p[a+2]!==t[e+2]||p[a+3]!==t[e+3]||p[a+4]!==t[e+4]||p[a+5]!==t[e+5]||p[a+6]!==t[e+6]||p[a+7]!==t[e+7]||p[a+8]!==t[e+8]||p[a+9]!==t[e+9]){for(let n=0;n<o4;n++)p[a+n]=t[e+n];l4(p,a,_,i),m[r]=d4(_,i)}}else p[a]=NaN,f[r]&&this.placeUnder(e,o,t,n),c=f4(f[r]?this.world:s4,_,i),m[r]=d4(_,i);if(c&&(r<C&&(C=r),w=r+1),!f[r])continue;let l=_[i+12],u=_[i+13],h=_[i+14],g=m[r];l<E&&(E=l),l>O&&(O=l),u<D&&(D=u),u>k&&(k=u),h<ee&&(ee=h),h>A&&(A=h),g>T&&(T=g)}v[0]=E,v[1]=D,v[2]=ee,y[0]=O,y[1]=k,y[2]=A,h.scale=Math.sqrt(T),g.moved(Math.min(C,w),w,h)}placeUnder(e,t,n,r){r.read(e,t,n,this.place),l4(this.place,0,this.world,0);for(let i=t.parent;i;i=i.parent)r.read(e,i,n,this.place),l4(this.place,0,this.above,0),u4(this.above,this.world)}};function l4(e,t,n,r){let i=e[t+3],a=e[t+4],o=e[t+5],s=e[t+6],c=e[t+7],l=e[t+8],u=e[t+9],d=i+i,f=a+a,p=o+o,m=i*d,h=i*f,g=i*p,_=a*f,v=a*p,y=o*p,b=s*d,x=s*f,S=s*p;n[r]=(1-(_+y))*c,n[r+1]=(h+S)*c,n[r+2]=(g-x)*c,n[r+3]=0,n[r+4]=(h-S)*l,n[r+5]=(1-(m+y))*l,n[r+6]=(v+b)*l,n[r+7]=0,n[r+8]=(g+x)*u,n[r+9]=(v-b)*u,n[r+10]=(1-(m+_))*u,n[r+11]=0,n[r+12]=e[t],n[r+13]=e[t+1],n[r+14]=e[t+2],n[r+15]=1}function u4(e,t){for(let n=0;n<16;n+=4){let r=t[n],i=t[n+1],a=t[n+2],o=+(n===12);for(let s=0;s<3;s++)t[n+s]=e[s]*r+e[4+s]*i+e[8+s]*a+e[12+s]*o}}function d4(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+4],o=e[t+5],s=e[t+6],c=e[t+8],l=e[t+9],u=e[t+10],d=Math.abs(n*a+r*o+i*s),f=Math.abs(a*c+o*l+s*u),p=Math.abs(c*n+l*r+u*i);return Math.max(n*n+r*r+i*i+d+p,a*a+o*o+s*s+d+f,c*c+l*l+u*u+f+p)}function f4(e,t,n){let r=!1;for(let i=0;i<16;i++){let a=Math.fround(e[i]);t[n+i]!==a&&(t[n+i]=a,r=!0)}return r}var p4=class extends b2{factories=[];shown=[];viewed=[];instancing=[];instancedIn=new Int32Array;leaving=!1;arrangement=-1;under=null;standing=new WeakSet;parts;transformType=-1;body3dType=-1;body3dPosOffset=-1;body3dRotOffset=-1;body2dType=-1;body2dPosOffset=-1;body2dAngleOffset=-1;animatedType=-1;animatedLocalType=-1;animPoseOffset=-1;animPoseElem=0;animBonesOffset=-1;animBonesElem=0;animControllerOffset=-1;animControllerSize=0;animLayout=0;textDecoder=new TextDecoder;with=[];passes=0;places={transform:-1,body3d:-1,body2d:-1,read:()=>{}};constructor(e,t,n,r){super(e,t,n,r),this.parts=this.makeParts({want:e=>this.wantType(e),isOurs:e=>this.matchesGame(e),isModel:e=>this.standsForEntity(e)}),this.cachePoseOffsets(n),this.listen(e=>this.show(e))}discard(e){this.detach(e)}destroyed(e){return!1}bonesOf(e){return new Map}makeParts(e){return null}standsForEntity(e){return this.standing.has(e)}flat={view:new Float64Array(16),lens:new Float64Array(16),toWorld:new Float64Array(16)};flatCamera(e,t,n,r,i,a){let o=Math.hypot(n-e,r-t),s=Math.hypot(i-e,a-t);if(this.namedCamera||!(o>0&&s>0))return;let{view:c,lens:l,toWorld:u}=this.flat,d=(n-e)/o,f=(r-t)/o;c.set([d,f,0,0,-f,d,0,0,0,0,1,0,e,t,10,1]),l.set([o,0,0,0,0,s,0,0,0,0,-10,0,0,0,-10,1]),u.set([n-e,r-t,0,0,i-e,a-t,0,0,0,0,-10,0,e,t,0,1]),this.pageCamera(u,{x:e,y:t,z:10},{x:0,y:0,z:-1},{matrixWorld:{elements:c},projectionMatrixInverse:{elements:l}})}onLayoutReload(e){this.cachePoseOffsets(e);for(let t of this.factories)t.type=e.types.findIndex(e=>e.name===t.name);this.factories.length&&this.wantShown();for(let e of this.instancing)e.forget();for(let e of this.shown)e.bones=null;this.arrangement=-1}wantShown(){for(let e of this.factories)this.wantType(e.type);for(let e of[this.body3dType,this.body2dType,this.animatedType,this.animatedLocalType])this.wantType(e);this.parts?.ready()}cachePoseOffsets(e){this.parts?.layout(e),this.transformType=e.types.findIndex(e=>e.name===`Transform`),this.body3dType=e.types.findIndex(e=>e.name===`Box3D.Body`);let t=this.body3dType>=0?e.types[this.body3dType]:void 0;this.body3dPosOffset=t?.fields.find(e=>e.name===`position`)?.offset??-1,this.body3dRotOffset=t?.fields.find(e=>e.name===`rotation`)?.offset??-1,this.body2dType=e.types.findIndex(e=>e.name===`Box2D.Body`);let n=this.body2dType>=0?e.types[this.body2dType]:void 0;this.body2dPosOffset=n?.fields.find(e=>e.name===`position`)?.offset??-1,this.body2dAngleOffset=n?.fields.find(e=>e.name===`angle`)?.offset??-1,this.animatedType=e.types.findIndex(e=>e.name===`Animator.Animated`);let r=this.animatedType>=0?e.types[this.animatedType]:void 0;this.animatedLocalType=typeof r?.local==`number`?r.local:-1;let i=this.animatedLocalType>=0?e.types[this.animatedLocalType]:void 0,a=t=>e.shapes[e.shapes[t?.shape??-1]?.item??-1]?.size??0,o=i?.fields.find(e=>e.name===`pose`),s=i?.fields.find(e=>e.name===`boneNames`);this.animPoseOffset=o?.offset??-1,this.animPoseElem=a(o),this.animBonesOffset=s?.offset??-1,this.animBonesElem=a(s);let c=i?.fields.find(e=>e.name===`shownController`);this.animControllerOffset=c?.offset??-1,this.animControllerSize=c?.size??0,this.animLayout++,this.places={transform:this.transformType,body3d:this.body3dType,body2d:this.body2dType,read:(e,t,n,r)=>this.readPlace(e,t,n,r)}}models(e,t){let n=this.kindOf(e,`models`);if(typeof t!=`function`)throw new Y(`PWB0011`,`models(${n.name}, ...) needs a function that makes a model, like \`() => model.clone()\`, not ${bg(t)}`);this.factories.push({...n,create:t,instances:null,version:-1}),this.wantShown(),!this.parts&&n.defined&&this.sayUnmoved(n.defined)}instanced(e,t){let n=this.kindOf(e,`instances`);n.simulated&&this.checkViews(n.simulated,n.name);for(let{simulated:e}of n.defined?.views??[])this.checkViews(e,n.name);let r=n.defined?h4(n.defined)[0]:void 0;if(r)throw new Y(`PWB0011`,`instances(${n.name}, ...): ${n.name}.${r.key} moves "${r.mesh}" of its car's model, and an instance has no parts to move. Show it with sim.models(${n.name}, ...).`);let i=new c4(t(n.name));this.factories.push({...n,create:null,instances:i,version:-1}),this.instancing.push(i),this.wantShown()}kindOf(e,t){let n=r1(e,t),r=n?null:w_(e,t),i=n?n.component:r?r.component:e,a=this.typeNumber(i,t),o=i.name;if(i.kind!==`component`)throw new Y(`PWB0011`,`${t} needs a component, and ${o} is a ${i.kind}. `+(i.kind===`singleton`?`A singleton has no entities to show.`:`Send a command with sim.send.`));let s=this.factories.find(e=>e.type===a);if(s){let e=s.create?`models`:`instances`;throw new Y(`PWB0011`,e===t&&t===`models`?`models was called twice for ${o}. Use one function and pick the model by its entity.`:e===t?`instances was called twice for ${o}. The first call draws its entities.`:`${t}(${o}, ...): ${e}(${o}, ...) shows its entities already. Keep the one of the two you want.`)}return{type:a,name:o,simulated:r?e:null,defined:n}}checkViews(e,t){let{name:n,views:r}=w_(e,`instances`),i=e.prototype,a=r.find(e=>i[e].length>0);if(a!==void 0)throw new Y(`PWB0011`,`instances(${t}, ...): ${n}.${a} is a @view that takes the model, and instances are one object for every ${t}, so there is no model of each to give it. Show them with sim.models(${t}, ...), or take the parameter out of ${n}.${a} and leave to it what isn't the model's.`)}sayUnmoved(e){for(let{key:t,mesh:n}of h4(e))console.error(new Y(`PWB0011`,`${e.name}.${t} moves "${n}", and this renderer's binding moves no wheels. Leave \`mesh\` out and place the wheel in a @view by its worldPose(), or give the binding a makeParts, as @purrnet/three has.`).message)}modelOf(e){let t=this.entity(e,`modelOf`).shown;return t?.by?t.object:void 0}close(){for(let e of this.shown)this.drop(e);this.shown.length=this.viewed.length=0;for(let{model:e}of this.instancing)this.detach(e.object),e.dispose();this.instancing.length=0,super.close()}placeFrame(e){this.factories.length&&this.parts?.ready();for(let e=this.shown.length-1;e>=0;e--)this.destroyed(this.shown[e].object)&&(this.takeOut(this.shown[e]),this.arrangement=-1);if(this.rearranged(e)){this.collectModels(e),this.attachParents(),this.leaving=!0,this.arrangement=e.arrangement,this.under=this.root;for(let t of this.factories)t.version=e.rowsOf(t.type).version}else for(let e of this.shown)if(this.modelParent(e.object)!==e.under){this.attachParents();break}this.placeModels(e),this.instancing.length&&this.placeInstances(e)}show(e){this.rearranged(e)&&this.placeFrame(e),this.leaving&&this.dropUnseen(),this.leaving=!1;let t=this.viewed;for(let e=0;e<t.length;e++){let{views:n,object:r}=t[e];for(let e of n){let t=e.of;for(let n of e.names)t[n].call(t,r)}}for(let{views:e}of this.instancing)for(let t=0;t<e.length;t++){let n=e[t].of;for(let r of e[t].names)n[r].call(n)}}rearranged(e){if(e.arrangement!==this.arrangement||this.root!==this.under)return!0;for(let t of this.factories)if(e.rowsOf(t.type).version!==t.version)return!0;return!1}collectModels(e){let t=++this.passes;this.instancing.length&&this.instancedIn.length<e.entities.length&&(this.instancedIn=new Int32Array(e.entities.length*2));for(let n of this.factories){if(n.instances){this.collectInstances(e,n,n.instances);continue}let r=e.entitiesWith(n.type,this.with);for(let e=0;e<r.length;e++){let i=r[e];if(this.instancedIn[i.row]===t)continue;let a=i.shown;if(a&&a.by!==n&&!(a.by&&a.seen===t)&&(this.takeOut(a),a=void 0),!a){let e=n.defined?this.definedObjectOf(n.defined,i):null,t=n.simulated?this.objectOf(n.simulated,i):null,r=n.create(e??t??i);if(this.atHand(),!this.isModel(r))throw new Y(`PWB0011`,`models(${n.name}, ...) must return ${this.modelKind}, not ${bg(r)}`);let o=[];if(t){let e=w_(t.constructor,`models`)?.views??[];e.length&&o.push({of:t,names:e})}else if(n.defined)for(let e of n.defined.views)e.names.length&&o.push({of:this.objectOf(e.simulated,i),names:e.names});a=this.showWith(i,r,n,o),o.length&&this.viewed.push(a)}a.seen=t}}}collectInstances(e,t,n){let r=this.passes,{views:i}=n,a=e.entitiesWith(t.type,n.entities);n.arrange(),i.length=0;let o=t.simulated,s=!!o&&i1.some(e=>e.info.views.length>0&&(e.type===o||e.type.prototype instanceof o)),c=this.animatedType>=0&&e.sectionByType[this.animatedType]!==void 0;for(let l=0;l<a.length;l++){let u=a[l],d=u.shown;if(this.instancedIn[u.row]===r||d?.by&&d.seen===r)n.drawn[l]=0;else{if(c&&e.valueOf(this.animatedType,u)>=0)throw new Y(`PWB0011`,`instances(${t.name}, ...): an entity of ${t.name} has an animator, which moves the bones of a model, and an instance has none. Show it with sim.models(${t.name}, ...).`);if(this.instancedIn[u.row]=r,d?.by&&this.takeOut(d),s){let e=this.objectOf(o,u),{names:n}=this.viewsOf(e.constructor,t.name);n.length&&i.push({of:e,names:n})}for(let e of t.defined?.views??[])e.names.length&&i.push({of:this.objectOf(e.simulated,u),names:e.names})}}}viewsOf(e,t){let n=this.instanceViews.get(e);return n||(this.checkViews(e,t),this.instanceViews.set(e,n={names:w_(e,`instances`).views})),n}instanceViews=new Map;showWith(e,t,n,r){let i={entity:e,object:t,under:this.root,by:n,seen:this.passes,views:r,boneLookup:null,bones:null,boneCount:0,boneController:-1,boneLayout:0,boneWait:0,parts:null,partsOf:-1};return this.standing.add(t),e.shown=i,this.shown.push(i),i}attachParents(){let e=this.passes,t=this.root;for(let n of this.shown){if(n.seen!==e||!n.by)continue;let r=n;for(let t=r.entity.parent;t;t=t.parent){let n=t.shown??this.showWith(t,this.makeGroup(),null,[]);if(n.seen=e,r.under=n.object,this.modelParent(r.object)!==n.object){for(let e=this.modelParent(n.object);e;e=this.modelParent(e))if(e===r.object){this.detach(n.object);break}this.attach(n.object,r.object)}r=n}r.under=t,this.modelParent(r.object)!==t&&this.attach(t,r.object)}}dropUnseen(){let e=this.passes,t=!1;for(let n of this.shown)n.seen!==e&&(this.drop(n),t=!0);t&&(m4(this.shown,e),m4(this.viewed,e))}takeOut(e){this.drop(e),this.shown.splice(this.shown.indexOf(e),1);let t=this.viewed.indexOf(e);t>=0&&this.viewed.splice(t,1)}drop(e){this.discard(e.object),e.entity.shown=void 0}placeModels(e){let t=e.view;if(!t)return;let n=this.transformType>=0?e.sectionByType[this.transformType]:void 0,r=n?e.rowsOf(this.transformType).index:g4,i=y4(t),a=n?n.values>>2:0,o=n?n.stride>>2:0,s=this.animatedLocalType>=0&&e.localSections.has(this.animatedLocalType),c=this.shown,l=this.parts,u=this.leaving,d=this.passes;for(let t=0;t<c.length;t++){let n=c[t],{entity:f,object:p}=n;if(u&&n.seen!==d)continue;let m=r[f.row]??-1;if(m>=0){let e=a+m*o;this.placeAt(p,i,e,e+3,e+7)}else this.placeBody(e,f,p,i);s&&this.applyBones(e,n,i),l&&(n.partsOf!==l.version&&(n.parts=n.by?l.of(e,f):null,n.partsOf=l.version),n.parts&&l.place(e,f,p,n.parts))}}placeInstances(e){if(!e.view)return;let t=y4(e.view),n=this.root;for(let r of this.instancing){let{object:i}=r.model;this.modelParent(i)!==n&&this.attach(n,i),r.put(e,t,this.places)}}readPlace(e,t,n,r){let i=this.transformType>=0?e.valueOf(this.transformType,t)>>2:-1;if(i>=0){for(let e=0;e<10;e++)r[e]=n[i+e];return}r.set(_4);let a=this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,t):-1,o=a<0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,t):-1;if(a>=0){for(let e=0;e<3;e++)r[e]=n[(a+this.body3dPosOffset>>2)+e];for(let e=0;e<4;e++)r[3+e]=n[(a+this.body3dRotOffset>>2)+e]}else if(o>=0){for(let e=0;e<2;e++)r[e]=n[(o+this.body2dPosOffset>>2)+e];let e=n[o+this.body2dAngleOffset>>2]*.5;r[5]=Math.sin(e),r[6]=Math.cos(e)}}placeBody(e,t,n,r){let i=this.body3dType>=0&&this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,t):-1;if(i>=0){this.placeAt(n,r,i+this.body3dPosOffset>>2,i+this.body3dRotOffset>>2,-1);return}let a=this.body2dType>=0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,t):-1;if(a>=0){let e=a+this.body2dPosOffset>>2,t=r[a+this.body2dAngleOffset>>2]*.5;this.move(n,r[e],r[e+1],0,0,0,Math.sin(t),Math.cos(t))}}placeAt(e,t,n,r,i){this.move(e,t[n],t[n+1],t[n+2],t[r],t[r+1],t[r+2],t[r+3]),i>=0&&this.resize(e,t[i],t[i+1],t[i+2])}controllerAt(e,t){let n=t+this.animControllerOffset;return this.animControllerOffset<0?-1:this.animControllerSize===1?e.getUint8(n):this.animControllerSize===2?e.getUint16(n,!0):e.getUint32(n,!0)}applyBones(e,t,n){if(this.animPoseOffset<0||this.animPoseElem!==40||!e.view)return;let r=e.view,i=e.valueOf(this.animatedLocalType,t.entity,!0);if(i<0)return;let a=e.entry(r.getUint32(i+this.animPoseOffset,!0));if(!a||a.length<40)return;let o=Math.floor(a.length/40);t.boneWait&&--t.boneWait===0&&(t.bones=null,t.boneLookup=null);let s=this.controllerAt(r,i);if(!t.bones||t.boneCount!==o||t.boneController!==s||t.boneLayout!==this.animLayout){let n=t.boneLookup??=this.bonesOf(t.object),a=Array(o).fill(null);if(this.animBonesOffset>=0&&this.animBonesElem>0){let t=e.entry(r.getUint32(i+this.animBonesOffset,!0));if(t){let i=Math.min(o,Math.floor(t.length/this.animBonesElem));for(let o=0;o<i;o++){let i=e.entry(r.getUint32(t.at+o*this.animBonesElem,!0));if(!i)continue;let s=this.textDecoder.decode(new Uint8Array(r.buffer,r.byteOffset+i.at,i.length).slice());a[o]=n.get(s)??null}}}t.bones=a,t.boneWait=a.some(e=>e)?0:10,t.boneCount=o,t.boneController=s,t.boneLayout=this.animLayout}let c=t.bones;for(let e=0;e<o;e++){let t=c[e],r=(a.at>>2)+e*10;t&&this.placeAt(t,n,r,r+3,r+7)}}};function m4(e,t){let n=0;for(let r of e)r.seen===t&&(e[n++]=r);e.length=n}function h4(e){let t=n1.find(t=>t.info===e)?.def;return e.slots.flatMap(({key:e,componentName:n})=>{let r=n===`Box3D.Wheel`?t?.components[e]?.mesh:void 0;return r===void 0?[]:[{key:e,mesh:r}]})}var g4=new Int32Array,_4=[0,0,0,0,0,0,1,1,1,1],v4=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function y4(e){let t=e.byteLength>>2;if(v4&&!(e.byteOffset&3))return new Float32Array(e.buffer,e.byteOffset,t);let n=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e.getFloat32(r*4,!0);return n}var b4=Number.parseInt(`187`)<186,x4=new WeakSet,S4=new WeakSet,C4=64,w4=class{object;sphere=new Sa;colors=null;constructor(e,t,n){(function(e,t,n){let r=`instances(${e}, geometry, material)`;if(!t?.isBufferGeometry){let n=t?.isMesh;throw new Y(`PWB0011`,`${r} needs a Three.js BufferGeometry, not ${bg(t)}. `+(n?`Pass the mesh's parts: mesh.geometry, mesh.material.`:typeof t==`function`?`Every instance is drawn with the same one, so pass it and not a function that makes it.`:`Like \`sim.instances(${e}, new BoxGeometry(), new MeshStandardMaterial())\`.`))}let i=Array.isArray(n)?n:[n],a=i.find(e=>!e?.isMaterial);if(a!==void 0||!i.length||n===void 0)throw new Y(`PWB0011`,`${r} needs a Three.js Material, or an array of them for the geometry's groups, not ${bg(Array.isArray(n)?a:n)}`)})(e,t,n),this.object=new Ss(t,n,C4),this.object.count=0,this.object.instanceMatrix.setUsage(_t),this.object.boundingSphere=this.sphere.makeEmpty(),function(e){if(!b4)return;x4.add(e);let t=e=>function(...t){(function(e){let t=e._objects;if(!t||S4.has(t))return;S4.add(t);let n=t.createRenderObject;t.createRenderObject=function(...e){let t=n.apply(this,e),r=t.object;if(!x4.has(r))return t;let i=()=>t.dispose(),{onDispose:a,getNodeBuilderState:o}=t;return r.addEventListener(`dispose`,i),t.onDispose=()=>{r.removeEventListener(`dispose`,i),a.call(t)},t.getNodeBuilderState=()=>{let{count:e}=r;r.count=r.instanceMatrix.count;try{return o.call(t)}finally{r.count=e}},t}})(t[0]),e.apply(this,t)},n=t(e.onBeforeRender);Object.defineProperty(e,"onBeforeRender",{enumerable:!0,configurable:!0,get:()=>n,set:e=>{n=t(e)}})}(this.object),Object.defineProperty(this.object,"instanceColor",{enumerable:!0,configurable:!0,get:()=>this.colors,set:e=>{e!==this.colors&&(this.release(),this.colors=e)}})}get matrices(){return this.object.instanceMatrix.array}show(e){let t=this.object.instanceMatrix.count;e>t&&this.grow(Math.max(e,t*2)),this.object.count=e}grow(e){let t=this.object,{colors:n}=this;this.release();let r=new Float32Array(e*16);if(r.set(t.instanceMatrix.array),t.instanceMatrix=new ms(r,16).setUsage(_t),!n)return;let{itemSize:i}=n,a=new Float32Array(e*i).fill(1);a.set(n.array),this.colors=new ms(a,i).setUsage(n.usage)}release(){let e=this.object,{morphTexture:t}=e;e.morphTexture=null,e.dispose(),e.morphTexture=t}moved(e,t,{min:n,max:r,scale:i}){let a=this.object,o=a.instanceMatrix;if(t>e){for(let n of o.updateRanges)e=Math.min(e,n.start/16),t=Math.max(t,(n.start+n.count)/16);o.clearUpdateRanges(),o.addUpdateRange(e*16,(t-e)*16),o.needsUpdate=!0}if(a.boundingBox=null,a.boundingSphere=this.sphere,n[0]>r[0]){this.sphere.makeEmpty();return}a.geometry.boundingSphere||a.geometry.computeBoundingSphere();let{center:s,radius:c}=a.geometry.boundingSphere;this.sphere.center.set((n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2),this.sphere.radius=Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])/2+(s.length()+c)*i}settle(){let{position:e,quaternion:t,scale:n}=this.object;e.equals(T4)||e.set(0,0,0),(t.x||t.y||t.z||t.w!==1)&&t.set(0,0,0,1),n.equals(E4)||n.set(1,1,1)}dispose(){this.object.dispose()}},T4=new U,E4=new U(1,1,1),e3=`Box3D.Wheel`;function t3(e,t,n){for(let r of e.children)t(r)||(n(r),t3(r,t,n))}var n3=class{host;version=0;bound=-1;schema={typesHash:``,types:[],shapes:[],enums:[]};wheelType=-1;center=0;rotation=0;distance=0;target=0;steer=0;compression=0;angle=0;cars=[];turns=new WeakMap;said=new Set;at=new U;turned=new on;by=new on;constructor(e){this.host=e}layout(e){this.schema=e,this.bound=-1,this.wheelType=this.typeOf(e3),this.center=this.offset(e3,`center`),this.rotation=this.offset(e3,`rotation`),this.distance=this.offset(e3,`suspensionDistance`),this.target=this.offset(e3,`targetPosition`),this.steer=this.offset(e3,`steerAngle`),this.compression=this.offset(e3,`compression`);let t=e.types[this.wheelType]?.fields.find(e=>e.name===`turned`);this.angle=this.offset(e3,`turned`)+(e.types[t?.ref??-1]?.fields.find(e=>e.name===`angle`)?.offset??0)}typeOf(e){return this.schema.types.findIndex(t=>t.name===e)}offset(e,t){return this.schema.types[this.typeOf(e)]?.fields.find(e=>e.name===t)?.offset??0}ready(){if(!(this.bound===n1.length||this.wheelType<0)){this.bound=n1.length,this.version++,this.cars=[];for(let{def:e,info:t}of[...n1].reverse()){let n=this.host.isOurs(t.game)?this.typeOf(t.component.name):-1;if(n<0||this.cars.some(e=>e.type===n))continue;let r=[];for(let{key:n,componentName:i,part:a}of t.slots){let o=i===e3?e.components[n].mesh:void 0;o!==void 0&&a&&r.push({car:t.name,key:n,mesh:o,kept:this.typeOf(a),of:this.offset(a,`of`)})}if(this.cars.push({type:n,wheels:r}),r.length)for(let e of[n,this.wheelType,...r.map(e=>e.kept)])this.host.want(e)}}}of(e,t){return this.cars.find(n=>n.wheels.length&&e.valueOf(n.type,t)>=0)?.wheels.map(e=>({wheel:e,entity:null,child:null,between:[],turn:new on,searched:-1,wait:0}))??null}place(e,t,n,r){let i=e.view;if(!i)return;let{at:a,turned:o,by:s}=this;for(let c of r){if(!(c.child&&r3(n,c))&&!this.find(n,c))continue;c.entity?.alive||(c.entity=this.entityOf(e,i,t,c.wheel));let r=c.entity?e.valueOf(this.wheelType,c.entity):-1;if(r<0)continue;let l=Math.min(Math.max(i.getFloat32(r+this.target,!0),0),1),u=i.getFloat32(r+this.distance,!0)*(1-l)-i.getFloat32(r+this.compression,!0),d=r+this.rotation,f=r+this.center;o.set(i.getFloat32(d,!0),i.getFloat32(d+4,!0),i.getFloat32(d+8,!0),i.getFloat32(d+12,!0)),a.set(0,-u,0).applyQuaternion(o),a.x+=i.getFloat32(f,!0),a.y+=i.getFloat32(f+4,!0),a.z+=i.getFloat32(f+8,!0);let p=i.getFloat32(r+this.steer,!0)*(Math.PI/360),m=i.getFloat32(r+this.angle,!0)/2,h=Math.sin(p),g=Math.cos(p),_=Math.sin(m),v=Math.cos(m);o.multiply(s.set(g*_,h*v,-h*_,g*v)),i3(n.scale,a,o);for(let e of c.between)s.copy(e.quaternion).conjugate(),a.sub(e.position).applyQuaternion(s),o.premultiply(s).multiply(e.quaternion),i3(e.scale,a,o);c.child.position.copy(a),c.child.quaternion.multiplyQuaternions(o,c.turn)}}entityOf(e,t,n,r){let i=r.kept<0?-1:e.valueOf(r.kept,n);if(i<0)return null;let a=i+r.of;return e.entityOf(t.getUint32(a,!0),t.getUint32(a+4,!0),t.getUint32(a+8,!0),t.getUint32(a+12,!0))}find(e,t){if(t.searched===e.children.length&&t.wait-->0)return!1;let{mesh:n,car:r,key:i}=t.wheel,a=Eu.sanitizeNodeName(n),o=null,s=null,c=!1,l=new Set;t3(e,e=>this.host.isModel(e),e=>{c=!0,e.name&&l.add(e.name),e.name===n?o??=e:e.name===a&&(s??=e)});let u=o??s;if(t.child=u,t.between.length=0,!u){if(t.searched=e.children.length,t.wait=30,(c||`isMesh`in e)&&!this.said.has(`${r}.${i}`)){this.said.add(`${r}.${i}`);let e=[...l];console.error(new Y(`PWB0011`,`${r}.${i} moves "${n}", and the model that models(${r}, ...) made has nothing of that name in it. `+(e.length?`It has ${e.slice(0,20).join(`, `)}${e.length>20?` and ${e.length-20} more`:``}. Give \`mesh\` one of these names, or name the wheel's object so.`:`Name the wheel's object so (\`wheel.name = "${n}"\`), or leave \`mesh\` out.`)).message)}return!1}for(let n=u.parent;n&&n!==e;n=n.parent)t.between.unshift(n);let d=this.turns.get(u);return d||this.turns.set(u,d=u.quaternion.clone()),t.turn=d,!0}};function r3(e,t){let n=t.child.parent;for(let e=t.between.length-1;e>=0;e--){if(n!==t.between[e])return!1;n=n.parent}return n===e}function i3(e,t,n){t.set(t.x/(e.x||1),t.y/(e.y||1),t.z/(e.z||1));let r=e.x<0,i=e.y<0,a=e.z<0;i!==a&&(n.x=-n.x),r!==a&&(n.y=-n.y),r!==i&&(n.z=-n.z)}var a3=class e extends p4{scene;constructor(e,t,n,r){super(e,t,n,r),this.scene=r.scene}static optionNames=[...b2.optionNames,`scene`];static checkOwnOptions(e){let t=e.scene;if(!(t instanceof ei))throw new Y(`PWB0011`,`Simulation.load from @purrnet/three needs a scene, \`Simulation.load(game, { scene })\`, not ${bg(t)}`+(t&&typeof t==`object`&&`isObject3D`in t?` from another copy of three. Make the page and @purrnet/three share one (your bundler's dedupe).`:``))}static create(t,n,r,i){return new e(t,n,r,i)}modelKind=`a Three.js Object3D, like a Mesh, a Group or model.clone()`;get root(){return this.scene}isModel(e){return e instanceof ei}makeGroup(){return new ti}modelParent(e){return e.parent}attach(e,t){e.add(t)}detach(e){e.removeFromParent()}move(e,t,n,r,i,a,o,s){let c=e.position,l=e.quaternion;(c.x!==t||c.y!==n||c.z!==r)&&c.set(t,n,r),(l.x!==i||l.y!==a||l.z!==o||l.w!==s)&&l.set(i,a,o,s)}resize(e,t,n,r){let i=e.scale;(i.x!==t||i.y!==n||i.z!==r)&&i.set(t,n,r)}placeAt(e,t,n,r,i){let a=e.position,o=e.quaternion,s=e.scale;(a.x!==t[n]||a.y!==t[n+1]||a.z!==t[n+2])&&a.fromArray(t,n),(o.x!==t[r]||o.y!==t[r+1]||o.z!==t[r+2]||o.w!==t[r+3])&&o.fromArray(t,r),i>=0&&(s.x!==t[i]||s.y!==t[i+1]||s.z!==t[i+2])&&s.fromArray(t,i)}bonesOf(e){let t=new Map,n=e=>{if(e.name&&!t.has(e.name)&&t.set(e.name,e),e instanceof fs&&e.skeleton)for(let n of e.skeleton.bones)n.name&&t.set(n.name,n)};return n(e),t3(e,e=>this.standsForEntity(e),n),t}instances(e,t,n){let r;return this.instanced(e,e=>r=new w4(e,t,n)),r.object}makeParts(e){return new n3(e)}drawn=null;toWorld=new er;eye=new U;look=new U;frame(){this.followDrawing(),super.frame()}followDrawing(){let e=this.scene;for(;e.parent;)e=e.parent;if(!(e instanceof li)||this.drawn?.scene===e)return;this.stopFollowing();let t=e.onBeforeRender;this.drawn={scene:e,before:t},e.onBeforeRender=(n,r,i,...a)=>{this.drawnWith(i),t.call(e,n,r,i,...a)}}stopFollowing(){this.drawn&&(this.drawn.scene.onBeforeRender=this.drawn.before),this.drawn=null}drawnWith(e){this.namedCamera||(this.toWorld.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),e.getWorldPosition(this.eye),e.getWorldDirection(this.look),this.pageCamera(this.toWorld.elements,this.eye,this.look,e))}close(){this.stopFollowing(),super.close()}},Q=Object.freeze({name:`game`,typesHash:`880202848E592387`,simulation:`d1b49a764dbd34d8db4a58d521ac3c365c8503e550f076a095831df6658266a0`,players:4,runtime:new URL(new URL(`purr-8be2bcb738825152-DPNYw_8d.js`,import.meta.url).href,``+import.meta.url).href,program:Object.freeze({url:new URL(new URL(`game-dd33b01ecf9614e9-ClTR47xo.wasm`,import.meta.url).href,``+import.meta.url).href,size:1295942}),pack:null,flags:Object.freeze([])}),o3=Object.freeze({kind:`component`,name:`Catalog`,game:Q}),s3=Object.freeze({kind:`singleton`,name:`CatalogStatics`,game:Q}),c3=Object.freeze({kind:`component`,name:`Pickup`,game:Q}),l3=Object.freeze({kind:`component`,name:`Bullet`,game:Q}),u3=Object.freeze({kind:`component`,name:`EnemyShot`,game:Q}),d3=Object.freeze({kind:`component`,name:`Blast`,game:Q}),f3=Object.freeze({kind:`component`,name:`Turret`,game:Q}),p3=Object.freeze({kind:`component`,name:`ItemEffects`,game:Q}),m3=Object.freeze({kind:`component`,name:`Shop`,game:Q}),h3=Object.freeze({kind:`component`,name:`Hero`,game:Q}),g3=Object.freeze({kind:`component`,name:`Enemy`,game:Q}),_3=Object.freeze({kind:`component`,name:`Director`,game:Q}),v3=Object.freeze({kind:`singleton`,name:`DirectorStatics`,game:Q}),y3=Object.freeze({kind:`command`,name:`Hero_setReady`,perEntity:!0,game:Q}),b3=Object.freeze({kind:`command`,name:`Hero_pickCharacter`,perEntity:!0,game:Q}),x3=Object.freeze({kind:`command`,name:`Hero_setDanger`,perEntity:!0,game:Q}),S3=Object.freeze({kind:`command`,name:`Hero_togglePause`,perEntity:!0,game:Q}),C3=Object.freeze({kind:`command`,name:`Hero_endless`,perEntity:!0,game:Q}),w3=Object.freeze({kind:`command`,name:`Hero_openCrate`,perEntity:!0,game:Q}),T3=Object.freeze({kind:`command`,name:`Hero_pickUpgrade`,perEntity:!0,game:Q}),E3=Object.freeze({kind:`command`,name:`Hero_buy`,perEntity:!0,game:Q}),e6=Object.freeze({kind:`command`,name:`Hero_lock`,perEntity:!0,game:Q}),t6=Object.freeze({kind:`command`,name:`Hero_reroll`,perEntity:!0,game:Q}),n6=Object.freeze({kind:`command`,name:`Hero_combine`,perEntity:!0,game:Q}),r6=Object.freeze({kind:`command`,name:`Hero_sell`,perEntity:!0,game:Q}),i6=new U;function a6(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;i6.copy(t),i6[r]=0,i6.normalize();let l=.5*o/(o+s),u=1-i6.angleTo(e)/c;return Math.sign(i6[n])===1?u*l:s/(o+s)+l+l*(1-u)}var o6=class e extends sc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=a6(m,c,`z`,`y`,i,n),f[a+1]=1-a6(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-a6(m,c,`z`,`y`,i,n),f[a+1]=1-a6(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-a6(m,c,`x`,`z`,i,e),f[a+1]=a6(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-a6(m,c,`x`,`z`,i,e),f[a+1]=1-a6(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-a6(m,c,`x`,`y`,i,e),f[a+1]=1-a6(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=a6(m,c,`x`,`y`,i,e),f[a+1]=1-a6(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function s6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ro;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function c6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ha(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var l6={dt:1/60},u6=e=>1-Math.exp(-e*l6.dt),d6=new ps(new Uint8Array([120,190,255]),3,1,ee);d6.minFilter=d6.magFilter=i,d6.needsUpdate=!0;var f6=new el({vertexColors:!0,gradientMap:d6}),p6=new el({vertexColors:!0,gradientMap:d6,color:`#7fc4ff`,emissive:`#1c5c9c`}),m6=new el({vertexColors:!0,gradientMap:d6,emissive:`#ffffff`,emissiveIntensity:.3}),h6=new go({color:`#ffffff`}),g6=(e,t=1)=>new go({color:e,transparent:t<1,opacity:t,depthWrite:t===1}),_6=new go({color:`#20121c`,side:1});_6.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 line;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        float thick = length(line);
        if (thick > 0.001) mvPosition.xyz += normalize(normalMatrix * line) * thick * 0.05;
        gl_Position = projectionMatrix * mvPosition;
        vec4 behind = projectionMatrix * (mvPosition - vec4(0.0, 0.0, 0.14, 0.0));
        gl_Position.z = behind.z / behind.w * gl_Position.w;`)};var v6=new fc(1,4),y6=new fc(1,2),b6=new fc(1,2),x6=new n(1,1,20),S6=new lc(1,1,1,24),C6=new _c(1,.2,8,32).rotateX(Math.PI/2),w6=new o6(1,1,1,2,.16),T6=new gc(1,16,12).scale(.32,1,.1).translate(0,.9,0),E6=(()=>{let e=new fc(1,5),t=e.getAttribute(`position`),n=new U;for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let r=1+.02*Math.sin(n.x*2+1)*Math.sin(n.y*2.5),i=1-n.y*.13;t.setXYZ(e,n.x*i*r,n.y*1.24,n.z*i*r)}let r=e.getAttribute(`normal`);for(let e=0;e<t.count;e++)n.set(t.getX(e),t.getY(e)/1.5,t.getZ(e)).normalize(),r.setXYZ(e,n.x,n.y,n.z);return e})(),eb=new er,tb=new on,nb=new ur,rb=new U,ib=new U,ab=new K;function ob(e){return s6(e.map(e=>{let t=e.g.index?e.g.toNonIndexed():e.g.clone();for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);let n=e.s??1;typeof n==`number`?ib.setScalar(n):ib.set(...n),t.applyMatrix4(eb.compose(rb.set(...e.at??[0,0,0]),tb.setFromEuler(nb.set(...e.r??[0,0,0])),ib)),t.computeBoundingBox();let[,r]=t.boundingBox.getSize(rb).toArray().sort((e,t)=>e-t);t.setAttribute(`line`,function(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=new Map,a=new Float32Array(n.count*3),o=new U,s=e=>`${Math.round(n.getX(e)*2e3)},${Math.round(n.getY(e)*2e3)},${Math.round(n.getZ(e)*2e3)}`;for(let e=0;e<n.count;e++){let t=i.get(s(e));t?t.add(o.fromBufferAttribute(r,e)):i.set(s(e),new U().fromBufferAttribute(r,e))}for(let e of i.values())e.normalize().multiplyScalar(t);for(let e=0;e<n.count;e++)i.get(s(e)).toArray(a,e*3);return new ha(a,3)}(t,e.line??Math.min(1,r/.3))),ab.set(e.c);let i=t.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e++)ab.toArray(a,e*3);return t.setAttribute(`color`,new ha(a,3)),t}))}function sb(e,t=!0){let n=new ti,r=new ts(e,f6);return r.castShadow=t,n.add(r,new ts(e,_6)),n}function cb(e,t,n,r,i=0,a=`#20121c`){return[-1,1].flatMap(o=>{let s=[{g:b6,c:`#ffffff`,at:[o*n,e,t],s:[r,r*1.2,r*.6],line:.5},{g:b6,c:`#1a0f16`,at:[o*n*.86,e-r*.1,t+r*.5],s:[r*.45,r*.55,r*.25],line:0}];return i>0&&s.push({g:w6,c:a,at:[o*n,e+r*1.12,t+r*.3],s:[r*2.1,r*.42,r*.4],r:[0,0,o*i],line:0}),s})}var lb=class e extends b_{static modStat=[];static modAmount=[];static itemTier=[];static itemPrice=[];static itemMax=[];static itemFrom=[];static itemTo=[];static charWeapon=[];static charItem=[];static charFrom=[];static charTo=[];static weaponMelee=[];static weaponDamage=[];static weaponCooldown=[];static weaponRange=[];static weaponCrit=[];static weaponShots=[];static weaponSpread=[];static weaponPierce=[];static weaponKnock=[];static weaponScale=[];static weaponPrice=[];static enemyHp=[];static enemyHpWave=[];static enemyPower=[];static enemyPowerWave=[];static enemySpeed=[];static enemyRadius=[];static enemyGems=[];static enemyFirst=[];static enemyWeight=[];static upgradeStat=[];static upgradeAmount=[];static tierDamage(e){return e>=4?3:e===3?2.1:e===2?1.5:1}static weaponCost(t,n){return e.weaponPrice[t]*(n>=4?7:n===3?4:n===2?2:1)}};s1(lb,{name:`Catalog`,game:Q,component:o3,statics:s3,fields:{},staticFields:{modStat:`modStat`,modAmount:`modAmount`,itemTier:`itemTier`,itemPrice:`itemPrice`,itemMax:`itemMax`,itemFrom:`itemFrom`,itemTo:`itemTo`,charWeapon:`charWeapon`,charItem:`charItem`,charFrom:`charFrom`,charTo:`charTo`,weaponMelee:`weaponMelee`,weaponDamage:`weaponDamage`,weaponCooldown:`weaponCooldown`,weaponRange:`weaponRange`,weaponCrit:`weaponCrit`,weaponShots:`weaponShots`,weaponSpread:`weaponSpread`,weaponPierce:`weaponPierce`,weaponKnock:`weaponKnock`,weaponScale:`weaponScale`,weaponPrice:`weaponPrice`,enemyHp:`enemyHp`,enemyHpWave:`enemyHpWave`,enemyPower:`enemyPower`,enemyPowerWave:`enemyPowerWave`,enemySpeed:`enemySpeed`,enemyRadius:`enemyRadius`,enemyGems:`enemyGems`,enemyFirst:`enemyFirst`,enemyWeight:`enemyWeight`,upgradeStat:`upgradeStat`,upgradeAmount:`upgradeAmount`},commands:{},views:[],staticViews:[],heard:[],shown:[]});var ub=null,db,fb,pb,mb=new Map,hb={sound:localStorage.getItem(`sound`)!==`0`,music:localStorage.getItem(`music`)!==`0`};for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{if(!ub){ub=new AudioContext;let e=ub.createDynamicsCompressor();e.connect(ub.destination),db=ub.createGain(),fb=ub.createGain(),db.connect(e),fb.connect(e),pb=ub.createBuffer(1,ub.sampleRate*.5,ub.sampleRate);let t=pb.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;gb(),setInterval(a8,60)}ub.resume()});function gb(){ub&&(db.gain.value=hb.sound?.9:0,fb.gain.value=hb.music?.34:0)}var _b=e=>hb[e];function vb(e){hb[e]=!hb[e],localStorage.setItem(e,hb[e]?`1`:`0`),gb()}function yb(e,t,n,r,i,a,o){let s=ub.createOscillator(),c=ub.createGain();s.type=o,s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(r,t+i),c.gain.setValueAtTime(a,t),c.gain.exponentialRampToValueAtTime(8e-4,t+i),s.connect(c).connect(e),s.start(t),s.stop(t+i)}function bb(e,t,n,r,i,a=`lowpass`){let o=ub.createBufferSource(),s=ub.createBiquadFilter(),c=ub.createGain();o.buffer=pb,s.type=a,s.frequency.setValueAtTime(n,t),a===`lowpass`&&s.frequency.exponentialRampToValueAtTime(Math.max(60,n/6),t+r),c.gain.setValueAtTime(i,t),c.gain.exponentialRampToValueAtTime(8e-4,t+r),o.connect(s).connect(c).connect(e),o.start(t,Math.random()*.2,r)}var xb=e=>e*(.92+Math.random()*.16),Sb={shoot:e=>{yb(db,e,xb(620),170,.08,.05,`square`),bb(db,e,3200,.06,.07)},swing:e=>bb(db,e,xb(1500),.14,.16,`bandpass`),hit:e=>{yb(db,e,xb(260),110,.06,.08,`triangle`),bb(db,e,1800,.05,.06)},crit:e=>{yb(db,e,xb(880),300,.12,.08,`square`),bb(db,e,4200,.09,.12)},splat:e=>{yb(db,e,xb(210),48,.16,.2,`sine`),bb(db,e,xb(1100),.15,.17)},boom:e=>{yb(db,e,130,32,.45,.42,`sine`),bb(db,e,1400,.42,.34)},hurt:e=>{yb(db,e,210,58,.26,.26,`sawtooth`),bb(db,e,900,.18,.25)},gem:e=>{let t=xb(1100);yb(db,e,t,t,.05,.06,`sine`),yb(db,e+.045,t*1.5,t*1.5,.1,.06,`sine`)},fruit:e=>[523,659,784].forEach((t,n)=>yb(db,e+n*.06,t,t,.12,.09,`triangle`)),crate:e=>[392,523,659,1047].forEach((t,n)=>yb(db,e+n*.08,t,t,.2,.11,`square`)),level:e=>[523,659,784,1047].forEach((t,n)=>yb(db,e+n*.055,t,t*1.01,.25,.09,`triangle`)),click:e=>yb(db,e,480,720,.05,.1,`triangle`),buy:e=>{yb(db,e,988,988,.07,.09,`square`),yb(db,e+.07,1319,1319,.22,.09,`square`)},tick:e=>yb(db,e,900,900,.05,.08,`square`),start:e=>{[196,262,330].forEach(t=>yb(db,e,t,t,.5,.08,`sawtooth`)),bb(db,e,700,.4,.22)},cleared:e=>[392,494,587,784,988].forEach((t,n)=>yb(db,e+n*.09,t,t,.32,.1,`triangle`)),boss:e=>[98,104,98,82].forEach((t,n)=>yb(db,e+n*.24,t,t*.94,.45,.28,`sawtooth`)),won:e=>[523,523,523,659,784,1047].forEach((t,n)=>yb(db,e+n*.13,t,t,.4,.12,`square`)),lost:e=>[392,349,311,196].forEach((t,n)=>yb(db,e+n*.24,t,t*.97,.5,.13,`sawtooth`))};function Cb(e){if(!ub||ub.state!==`running`||!hb.sound)return;let t=ub.currentTime;t-(mb.get(e)??-1)<.05||(mb.set(e,t),Sb[e](t))}var wb=`menu`,Tb=0,Eb=0;function e8(e){wb=e}var t8=e=>440*2**((e-69)/12),n8={menu:[45,41,48,43],fight:[45,45,41,43],boss:[40,40,41,38]},r8=[0,7,12,15,12,7,19,15],i8=[76,0,0,74,0,72,0,0,69,0,72,0,74,0,0,0,72,0,0,69,0,67,0,0,69,0,0,0,0,0,0,0];function a8(){if(ub&&ub.state===`running`)for(Eb<ub.currentTime&&(Eb=ub.currentTime+.05);Eb<ub.currentTime+.2;){let e=60/{menu:92,fight:132,boss:150}[wb]/4,t=Tb%16,n=n8[wb][Math.floor(Tb/16)%4],r=Eb;if(hb.music){if(wb===`menu`){if(t%8==0&&yb(fb,r,t8(n),t8(n),e*7,.3,`triangle`),t%2==0){let i=t8(n+24+r8[t/2%8]);yb(fb,r,i,i,e*3,.07,`triangle`)}(t===4||t===12)&&bb(fb,r,5e3,.05,.08,`highpass`)}else{t%4==0&&yb(fb,r,130,40,.16,.65,`sine`),t%8==4&&bb(fb,r,2600,.13,.32),t%2==0&&bb(fb,r,7e3,.03,.12,`highpass`),(t%4!=0||t===0)&&yb(fb,r,t8(n-12+(t%8==6?12:0)),t8(n-12),e*1.6,.22,`sawtooth`);let i=i8[Tb%32];if(i&&wb===`fight`&&Math.floor(Tb/32)%4!=3&&yb(fb,r,t8(i),t8(i),e*3,.08,`square`),wb===`boss`&&t%2==0){let i=t8(n+24+[0,1,0,6,0,1,7,6][t/2]);yb(fb,r,i,i,e*1.5,.08,`square`)}}}Tb++,Eb+=e}}var o8=(e,t)=>e+Math.random()*(t-e),s8={0:`#b25bcc`,1:`#ee3f38`,2:`#9ed23e`,3:`#ff8a26`,4:`#72cc8e`,5:`#ffa22e`,6:`#c21a4c`},c8=new U,l8=0,u8=e=>{l8=Math.min(1,l8+e)},d8=e=>Math.hypot(e.x-c8.x,e.z-c8.z),f8=500,p8=110,m8=Array.from({length:f8},()=>({x:0,y:-9,z:0,vx:0,vy:0,vz:0,size:0,age:1,life:1,heavy:0})),h8=new Ss(y6,new go,f8),g8=new Ss((()=>{let e=new cc(1,48),t=e.getAttribute(`position`);for(let e=1;e<t.count;e++){let n=Math.atan2(t.getY(e),t.getX(e)),r=.8+.13*Math.sin(n*5+1)+.1*Math.sin(n*3);t.setXY(e,Math.cos(n)*r,Math.sin(n)*r)}return e.rotateX(-Math.PI/2)})(),new go({transparent:!0,opacity:.5,depthWrite:!1}),p8),_8=0,v8=0,y8=new er,b8=new K,x8=new er().makeScale(0,0,0);function S8(e,t,n,r,i,a,o=14,s=o8(0,6.283)){let c=_8++%f8,l=m8[c],u=n*o8(.4,1);Object.assign(l,{x:e.x,y:Math.max(.3,e.y),z:e.z,vx:Math.sin(s)*u,vz:Math.cos(s)*u,vy:r*o8(.5,1),size:i*o8(.6,1.2),age:0,life:a*o8(.7,1.2),heavy:o}),h8.setColorAt(c,b8.set(t)),h8.instanceColor.needsUpdate=!0}function C8(e,t,n){let r=v8++%p8;g8.setMatrixAt(r,y8.makeRotationY(o8(0,6)).scale(new U(n,1,n*.85)).setPosition(e.x,.02+r*2e-4,e.z)),g8.setColorAt(r,b8.set(t).multiplyScalar(.72)),g8.instanceMatrix.needsUpdate=!0,g8.instanceColor.needsUpdate=!0}function w8(){for(let e=0;e<p8;e++)g8.setMatrixAt(e,x8);g8.instanceMatrix.needsUpdate=!0}var T8=new hc(.82,1,40).rotateX(-Math.PI/2),E8=[],ex=0,tx=null;function nx(e,t,n,r,i,a,o,s=0){if(!tx)return;if(E8.length<40){let t=new ts(e,new go({transparent:!0,depthWrite:!1,side:2}));tx.add(t),E8.push({mesh:t,age:0,life:o,from:i,to:a})}let c=E8[ex++%E8.length];c.mesh.geometry=e,c.mesh.material.color.set(n),c.mesh.position.set(t.x,r,t.z),c.mesh.rotation.y=s,Object.assign(c,{age:0,life:o,from:i,to:a})}var rx=new Map,ix=48,ax=.75,ox=[],sx=0,cx=new U;function lx(e,t,n){if(ox.length<ix){let e=document.createElement(`div`);document.body.append(e),ox.push({el:e,at:new U,born:0,drift:0})}let r=ox[sx++%ox.length];r.el.className=`float ${n}`,r.el.textContent=t,r.at.set(e.x+o8(-.3,.3),1.6,e.z),r.born=performance.now(),r.drift=o8(-.6,.6)}var ux=performance.now(),dx=class extends t_{move=Tg.zero};Object.defineProperty(dx,h_,{value:Object.freeze({name:`Controls`,game:Q,fields:{move:`move`}})});var fx=class extends b_{__purrShown0(e){return function(e,t){let n=e===2?`#ffd34d`:e===1?`#ff6d6d`:`#7ff5d5`;for(let r=0;r<(e===2?16:4);r++)S8({...t,y:.7},n,3,5,.1,.35,6);Cb(e===2?`crate`:e===1?`fruit`:`gem`)}(e.a0,e.a1)}show(e){{let t=this,n=e.children[0],r=xx()-e.userData.born,i=xx()*2.2+e.userData.phase;n.rotation.y=t.kind===2?Math.sin(i)*.2:i,n.position.y=.4+Math.sin(i*1.3)*.07+Math.max(0,Math.sin(Math.min(1,r*2.5)*Math.PI))*.8,n.scale.setScalar(Math.min(1,r*5))}}};s1(fx,{name:`Pickup`,game:Q,component:c3,statics:null,fields:{kind:`kind`,worth:`worth`},staticFields:{},commands:{},views:[`show`],staticViews:[],heard:[],shown:[{event:`PurrShown_Pickup_0`,method:`__purrShown0`,isStatic:!1,verified:!1}]});var px=[`#ff5d5d`,`#4db4ff`,`#7fe05f`,`#ffcf3f`],mx=[`#cfc6d6`,`#4aa3ff`,`#b766ff`,`#ff4b57`],hx=[`Common`,`Uncommon`,`Rare`,`Legendary`],gx=[`Normal`,`Hard`,`Brutal`,`Hopeless`],_x=[{name:`Max HP`,icon:`hearts`},{name:`Regeneration`,icon:`healing`},{name:`Life steal`,icon:`bleeding-heart`,percent:!0},{name:`Damage`,icon:`punch-blast`,percent:!0},{name:`Melee damage`,icon:`biceps`},{name:`Ranged damage`,icon:`crosshair`},{name:`Engineering`,icon:`monkey-wrench`},{name:`Attack speed`,icon:`bullets`,percent:!0},{name:`Crit chance`,icon:`bullseye`,percent:!0},{name:`Range`,icon:`telescope`},{name:`Armor`,icon:`checked-shield`},{name:`Dodge`,icon:`dodging`,percent:!0},{name:`Speed`,icon:`run`,percent:!0},{name:`Luck`,icon:`clover`},{name:`Harvesting`,icon:`wheat`},{name:`Pickup range`,icon:`magnet`,percent:!0},{name:`XP gain`,icon:`brain`,percent:!0},{name:`Projectiles`,icon:`heavy-bullets`},{name:`Piercing`,icon:`arrow-cluster`},{name:`Knockback`,icon:`armor-punch`,percent:!0}],vx=[`Pistol`,`Shotgun`,`SMG`,`Knife`,`Club`],yx=[{name:`Spiked Gloves`,icon:`boxing-glove`},{name:`Espresso`,icon:`coffee-cup`},{name:`Running Shoes`,icon:`running-shoe`},{name:`Hearty Stew`,icon:`camp-cooking-pot`},{name:`Scope`,icon:`spyglass`},{name:`Saucepan Helmet`,icon:`cooking-pot`},{name:`Bandage`,icon:`bandage-roll`},{name:`Piggy Bank`,icon:`piggy-bank`},{name:`Glass Cannon`,icon:`cut-diamond`},{name:`Clover`,icon:`clover`},{name:`Vampire Fangs`,icon:`fangs`},{name:`Cactus Skin`,icon:`cactus`,text:`Shoots spikes all around you when you get hurt.`},{name:`Frost Rounds`,icon:`snowflake-2`,text:`Your weapons slow the enemies they hit.`},{name:`Twin Barrel`,icon:`double-shot`},{name:`Volatile Remains`,icon:`spiky-explosion`,text:`Enemies you kill explode. Explosions can chain.`},{name:`Garden Turret`,icon:`sentry-gun`,text:`A turret fights beside you each wave.`},{name:`Golden Crown`,icon:`crown`}],bx=[{name:`All-rounder`,text:`A bit of everything. A good first potato.`},{name:`Brawler`,text:`Tough and strong. Wants to be close.`},{name:`Gunner`,text:`Fast and sharp. Keep your distance.`},{name:`Tinkerer`,text:`Lets the machines do the work.`}],xx=()=>performance.now()/1e3,Sx=`#c98637`,Cx=[{g:E6,c:`#e9ab57`,at:[0,.8,0],s:.55},{g:y6,c:Sx,at:[.36,.55,.36],s:[.07,.05,.05],line:0},{g:y6,c:Sx,at:[-.42,1.12,.12],s:[.05,.07,.06],line:0},{g:y6,c:Sx,at:[-.3,.42,.4],s:[.05,.04,.04],line:0},{g:y6,c:Sx,at:[.1,.7,-.58],s:[.09,.07,.05],line:0},{g:y6,c:Sx,at:[-.2,1.05,-.45],s:[.06,.08,.05],line:0}],wx={g:y6,c:`#7a2b2b`,at:[0,.62,.55],s:[.12,.05,.05],line:0},Tx={0:[...Cx,...cb(.93,.44,.17,.14),wx,{g:T6,c:`#5fbf4a`,at:[0,1.42,0],s:.24,r:[0,.3,.6]},{g:T6,c:`#7ad65c`,at:[0,1.42,0],s:.28,r:[.2,-.2,-.5]}],1:[...Cx,...cb(.88,.45,.17,.12,.35),{g:C6,c:`#d8353a`,at:[0,1.12,0],s:[.47,.5,.47]},{g:T6,c:`#d8353a`,at:[.12,1.12,-.48],s:.22,r:[-2.2,0,.4]},{g:T6,c:`#b32630`,at:[-.08,1.1,-.48],s:.2,r:[-2.5,0,-.3]},{g:y6,c:`#5b3420`,at:[.12,.66,.56],s:[.15,.06,.06],r:[0,0,-.3]},{g:y6,c:`#5b3420`,at:[-.12,.66,.56],s:[.15,.06,.06],r:[0,0,.3]}],2:[...Cx,{...wx,at:[.06,.62,.55]},{g:w6,c:`#1c1a26`,at:[.17,.92,.5],s:[.3,.2,.12]},{g:w6,c:`#1c1a26`,at:[-.17,.92,.5],s:[.3,.2,.12]},{g:w6,c:`#1c1a26`,at:[0,.97,.5],s:[.5,.06,.1]},{g:w6,c:`#7fd0ff`,at:[.21,.96,.56],s:[.08,.05,.03]},{g:w6,c:`#7fd0ff`,at:[-.13,.96,.56],s:[.08,.05,.03]},{g:v6,c:`#3f6d4e`,at:[0,1.16,-.02],s:[.47,.36,.47]},{g:S6,c:`#31573e`,at:[0,1.17,.36],s:[.36,.05,.3]}],3:[...Cx,wx,...cb(.9,.42,.18,.13),{g:v6,c:`#f5c431`,at:[0,1.15,0],s:[.48,.38,.48]},{g:S6,c:`#d99f1b`,at:[0,1.16,.06],s:[.56,.05,.6]},{g:w6,c:`#d99f1b`,at:[0,1.46,0],s:[.14,.14,.7]},{g:C6,c:`#6b7a8c`,at:[.18,.9,.5],s:[.17,.3,.17],r:[Math.PI/2,0,0]},{g:C6,c:`#6b7a8c`,at:[-.18,.9,.5],s:[.17,.3,.17],r:[Math.PI/2,0,0]}]},Ex=new Map;function e5(e,t){let n=`${e}.${t}`,r=Ex.get(n);return r||Ex.set(n,r=ob([...Tx[e],{g:C6,c:px[t],at:[0,.48,0],s:[.5,.65,.5]}])),r}var t5=ob([{g:y6,c:`#a5652a`,s:[.17,.12,.24],at:[0,.1,.05]}]),n5=`#c3ccd9`,r5=`#4a4f63`,i5=`#8f5a33`,a5={0:[{g:w6,c:`tier`,at:[0,.06,.2],s:[.17,.2,.62]},{g:w6,c:r5,at:[0,-.13,0],s:[.14,.32,.18],r:[.25,0,0]},{g:S6,c:r5,at:[0,.07,.54],s:[.06,.12,.06],r:[Math.PI/2,0,0]}],1:[{g:w6,c:i5,at:[0,-.03,-.2],s:[.16,.22,.42],r:[-.15,0,0]},{g:w6,c:`tier`,at:[0,.04,.12],s:[.24,.22,.34]},{g:S6,c:n5,at:[.07,.07,.52],s:[.07,.6,.07],r:[Math.PI/2,0,0]},{g:S6,c:n5,at:[-.07,.07,.52],s:[.07,.6,.07],r:[Math.PI/2,0,0]}],2:[{g:w6,c:`tier`,at:[0,.05,.1],s:[.18,.22,.56]},{g:w6,c:r5,at:[0,-.22,.16],s:[.11,.42,.14]},{g:w6,c:r5,at:[0,0,-.3],s:[.1,.14,.3]},{g:S6,c:n5,at:[0,.06,.52],s:[.05,.34,.05],r:[Math.PI/2,0,0]}],3:[{g:x6,c:n5,at:[0,0,.5],s:[.15,.75,.05],r:[Math.PI/2,0,0]},{g:w6,c:`tier`,at:[0,0,.12],s:[.36,.12,.1]},{g:S6,c:i5,at:[0,0,-.08],s:[.07,.3,.07],r:[Math.PI/2,0,0]}],4:[{g:S6,c:i5,at:[0,0,.1],s:[.08,.7,.08],r:[Math.PI/2,0,0]},{g:v6,c:`#b0713d`,at:[0,0,.62],s:[.24,.24,.36]},{g:C6,c:`tier`,at:[0,0,.42],s:[.19,.3,.19],r:[Math.PI/2,0,0]},{g:x6,c:n5,at:[.24,0,.66],s:[.07,.2,.07],r:[0,0,-Math.PI/2]},{g:x6,c:n5,at:[-.24,0,.66],s:[.07,.2,.07],r:[0,0,Math.PI/2]},{g:x6,c:n5,at:[0,.24,.7],s:[.07,.2,.07]}]},o5=new Map;function s5(e,t){let n=`${e}.${t}`,r=o5.get(n);return r||o5.set(n,r=ob(a5[e].map(e=>e.c===`tier`?{...e,c:mx[t-1]}:e))),r}var c5=new mc(1,1).translate(.5,0,0),l5=g6(`#20121c`),u5=g6(`#ef4b42`),d5=new hc(.62,.76,36).rotateX(-Math.PI/2),f5=px.map(e=>g6(e,.85)),p5=(e,t,n,r=5)=>Array.from({length:r},(i,a)=>({g:T6,c:n,at:[0,e,0],s:t,r:[.5,a*6.283/r,0]})),m5=(e,t,n,r,i)=>[{g:y6,c:`#3b0d18`,at:[0,e,t],s:[n,i*1.5,.12],line:.4},...Array.from({length:r},(a,o)=>({g:x6,c:`#fff6e0`,at:[((o+.5)/r-.5)*n*1.7,e+(o%2?-i*.6:i*.6),t+.08],s:[i*.55,i*1.4,i*.4],r:[o%2?0:Math.PI,0,0],line:0}))],h5={0:[{g:v6,c:`#a94fc4`,at:[0,.58,0],s:[.52,.48,.52]},{g:v6,c:`#f1dcf2`,at:[0,.4,0],s:[.49,.36,.49]},...p5(.98,.26,`#58b84b`,4),...cb(.66,.42,.18,.13,.4)],1:[{g:v6,c:`#ee3f38`,at:[0,.46,.05],s:[.32,.42,.42]},{g:x6,c:`#ee3f38`,at:[0,.44,-.5],s:[.26,.75,.26],r:[-Math.PI/2-.25,0,0]},{g:S6,c:`#4f9e3e`,at:[0,.92,.05],s:[.07,.24,.07],r:[.3,0,0]},{g:v6,c:`#4f9e3e`,at:[0,.82,.05],s:[.22,.1,.22]},...cb(.56,.4,.14,.11,.5)],2:[{g:v6,c:`#9ed23e`,at:[0,.6,0],s:.5},{g:S6,c:`#7bb02b`,at:[0,.5,.56],s:[.18,.36,.18],r:[Math.PI/2,0,0]},{g:S6,c:`#2f4413`,at:[0,.5,.75],s:[.13,.03,.13],r:[Math.PI/2,0,0]},{g:T6,c:`#5c9a2c`,at:[0,1.02,-.05],s:.3,r:[-.8,0,0]},{g:T6,c:`#6fb535`,at:[0,1.02,-.05],s:.26,r:[-.3,1,.5]},...cb(.82,.4,.2,.13,.25)],3:[{g:v6,c:`#ff8a26`,at:[0,.62,0],s:[.58,.54,.6]},{g:C6,c:`#d96a12`,at:[0,.5,0],s:[.53,.3,.55]},{g:x6,c:`#fff3d6`,at:[.42,.98,.3],s:[.13,.55,.13],r:[.9,0,-.35]},{g:x6,c:`#fff3d6`,at:[-.42,.98,.3],s:[.13,.55,.13],r:[.9,0,.35]},...p5(1.08,.24,`#4c9b45`,3),{g:y6,c:`#ffb978`,at:[0,.46,.55],s:[.24,.16,.14]},...cb(.74,.5,.22,.12,.55)],4:[{g:v6,c:`#4fae72`,at:[0,.86,0],s:[.86,.8,.86]},...Array.from({length:5},(e,t)=>{let n=t*1.2566+.63;return{g:v6,c:t%2?`#72cc8e`:`#61bd80`,at:[Math.sin(n)*.45,.72,Math.cos(n)*.45],s:[.56,.72,.56]}}),{g:v6,c:`#a5e5ae`,at:[0,1.36,0],s:[.5,.34,.5]},...cb(1.02,.88,.27,.17,.4),...m5(.62,.96,.32,4,.1)],5:[...Array.from({length:7},(e,t)=>{let n=t*.8976;return{g:v6,c:t%2?`#f08a1d`:`#ffa22e`,at:[Math.sin(n)*.55,1.05,Math.cos(n)*.55],s:[.68,.95,.68]}}),{g:S6,c:`#5d8a35`,at:[0,2.1,0],s:[.14,.4,.14],r:[.25,0,.2]},...Array.from({length:6},(e,t)=>{let n=t*1.0472+.52;return{g:x6,c:`#fff3d6`,at:[Math.sin(n)*1.2,1.35,Math.cos(n)*1.2],s:[.15,.5,.15],r:[Math.cos(n)*1.35,0,-Math.sin(n)*1.35]}}),...cb(1.35,1.14,.38,.22,.5),...m5(.8,1.18,.5,6,.15)],6:[{g:v6,c:`#a3123f`,at:[0,1.65,0],s:[1.8,1.6,1.7]},{g:C6,c:`#7d0b30`,at:[0,1.2,0],s:[1.62,.9,1.55]},{g:C6,c:`#c62a57`,at:[0,2.2,0],s:[1.6,.8,1.52]},{g:x6,c:`#7d0b30`,at:[0,.25,0],s:[.9,.9,.9],r:[Math.PI,0,0]},{g:S6,c:`#ffc93c`,at:[0,3.2,0],s:[.82,.42,.82]},...Array.from({length:7},(e,t)=>{let n=t*.8976;return{g:x6,c:`#ffd964`,at:[Math.sin(n)*.74,3.6,Math.cos(n)*.74],s:[.2,.55,.2]}}),{g:y6,c:`#45d6e8`,at:[0,3.22,.82],s:.18},{g:x6,c:`#fff3d6`,at:[1.45,2.6,.5],s:[.3,1.3,.3],r:[.8,0,-.75]},{g:x6,c:`#fff3d6`,at:[-1.45,2.6,.5],s:[.3,1.3,.3],r:[.8,0,.75]},...cb(2.05,1.5,.58,.34,.45),...m5(1.15,1.55,.85,8,.24)]},g5=new Map(Object.entries(h5).map(([e,t])=>[Number(e),ob(t)])),_5={0:.5,1:.4,2:.5,3:.6,4:.9,5:1.3,6:1.9},v5=ob([{g:w6,c:`#ff3b3b`,s:[1.3,.05,.26],r:[0,Math.PI/4,0]},{g:w6,c:`#ff3b3b`,s:[1.3,.05,.26],r:[0,-Math.PI/4,0]}]),y5=new go({color:`#ff3b3b`,transparent:!0,opacity:.8}),b5=ob([{g:new r(1),c:`#2fe3b4`,s:[.2,.28,.2]}]),x5=ob([{g:new r(1),c:`#49c8ff`,s:[.34,.46,.34]}]),S5=ob([{g:v6,c:`#ef3b3b`,s:[.27,.25,.27]},{g:S6,c:`#6b4324`,at:[0,.27,0],s:[.03,.14,.03]},{g:T6,c:`#67c24c`,at:[0,.28,0],s:.13,r:[0,0,-1]}]),C5=ob([{g:w6,c:`#c08447`,s:.68},...[-1,1].flatMap(e=>[{g:w6,c:`#8a5628`,at:[0,e*.27,0],s:[.76,.14,.76]},{g:w6,c:`#8a5628`,at:[e*.3,0,0],s:[.14,.7,.76]}]),{g:w6,c:`#ffd34d`,at:[0,.05,.38],s:[.18,.22,.06]}]),w5=g6(`#ffb02e`,.75),T5=g6(`#fff3c4`,.9),E5=ob([{g:S6,c:`#6d5a78`,at:[0,.14,0],s:[.46,.28,.46]},{g:S6,c:`#8fa0b8`,at:[0,.42,0],s:[.2,.4,.2]}]),e7=ob([{g:v6,c:`#f5c431`,s:[.34,.28,.36]},{g:S6,c:r5,at:[.12,.02,.42],s:[.07,.5,.07],r:[Math.PI/2,0,0]},{g:S6,c:r5,at:[-.12,.02,.42],s:[.07,.5,.07],r:[Math.PI/2,0,0]},{g:y6,c:`#ff4d4d`,at:[0,.2,.24],s:.08}]),t7=4,n7=class extends b_{},r7=class extends b_{},i7=class extends b_{show(e){{let t=this.radius*(this.age<t7?.15:1-(this.age-t7)/8*.8),n=this.age>=t7;e.children[0].scale.setScalar(t),e.children[1].scale.setScalar(t*.62),n&&!e.userData.done&&(e.userData.done=!0,function(e,t){for(let n=0;n<16;n++)S8({...e,y:.6},[`#ffd15c`,`#ff8a26`,`#ff5a2c`,`#5b4552`][n%4],t*3.4,6,.24,.55,8);nx(T8,e,`#fff0c0`,.15,t*.4,t*1.25,.35),C8(e,`#4a3540`,t*.6),u8(.28*Math.max(0,1-d8(e)/12)),Cb(`boom`)}(e.position,t))}}},a7=class extends b_{show(e){{let t=this,n=e;n.children[1].rotation.y=t.aim}}};s1(n7,{name:`Bullet`,game:Q,component:l3,statics:null,fields:{way:`way`,power:`power`,crit:`crit`,left:`left`,pierce:`pierce`,knock:`knock`,shooter:`shooter`,struck:`struck`},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]}),s1(r7,{name:`EnemyShot`,game:Q,component:u3,statics:null,fields:{way:`way`,power:`power`,left:`left`},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]}),s1(i7,{name:`Blast`,game:Q,component:d3,statics:null,fields:{radius:`radius`,power:`power`,age:`age`,by:`by`},staticFields:{},commands:{},views:[`show`],staticViews:[],heard:[],shown:[]}),s1(a7,{name:`Turret`,game:Q,component:f3,statics:null,fields:{cooldown:`cooldown`,aim:`aim`,by:`by`},staticFields:{},commands:{},views:[`show`],staticViews:[],heard:[],shown:[]}),s1(class extends b_{},{name:`ItemEffects`,game:Q,component:p3,statics:null,fields:{},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]}),s1(class extends b_{static rollTier(e){let t=c7.wave,n=Math.max(.1,1+e.luck()/100),r=Math.random(),i=Math.min(.1,Math.max(0,t-6)*.015*n),a=i+Math.min(.25,Math.max(0,t-2)*.03*n),o=a+Math.min(.5,t*.07*n);return r<i?4:r<a?3:r<o?2:1}static rollItem(e,t){for(let n=t;n>=1;n--){let t=[];for(let r=0;r<17;r++){if(lb.itemTier[r]!==n)continue;let i=lb.itemMax[r];if(i>0&&e.count(r)>=i)continue;let a=!1;for(let t=0;t<4;t++)e.offerKind[t]===0&&e.offerId[t]===r&&(a=!0);a||t.push(r)}if(t.length>0)return t[Math.floor(Math.random()*t.length)]}return-1}static price(e){return Math.round(e+c7.wave-1+e*(c7.wave-1)*.15)}static sameWeapon(e,t,n,r){for(let i=0;i<e.weaponId.length;i++)if(i!==r&&e.weaponId[i]===t&&e.weaponTier[i]===n)return i;return-1}},{name:`Shop`,game:Q,component:m3,statics:null,fields:{},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]});var o7=class extends b_{hurtFlash=0;count(e){return this.items[e]}luck(){return this.stats[13]}__purrShown0(e){return function(e){lx(e,`LEVEL UP!`,`level`),nx(T8,e,`#8cf06b`,.1,.3,2.6,.6);for(let t=0;t<18;t++)S8({...e,y:.3},t%2?`#8cf06b`:`#fff6a0`,2.5,9,.13,.8,9);d8(e)<1&&Cb(`level`)}(e.a0)}__purrShown1(e){return function(e,t,n,r,i){let a=Math.sin(n),o=Math.cos(n);if(e){nx(function(e){let t=rx.get(e);return t||rx.set(e,t=new hc(.62,1,20,1,Math.PI/2-e,e*2).rotateX(-Math.PI/2).rotateY(Math.PI)),t}(Math.max(.35,i)),t,`#fffbe8`,.7,r*.75,r*1.05,.16,n),Cb(`swing`);return}let s={x:t.x+a*1.5,y:.8,z:t.z+o*1.5};for(let e=0;e<3;e++)S8(s,e?`#ffd15c`:`#ffffff`,6,1.5,e?.12:.2,.12,2,n+o8(-.5,.5));Cb(`shoot`)}(e.a0,e.a1,e.a2,e.a3,e.a4)}__purrShown2(e){return function(e){lx(e,`dodge`,`dodge`),Cb(`swing`)}(e.a0)}__purrShown3(e){return function(e,t){lx(e,`-${t}`,`hurt`);for(let t=0;t<8;t++)S8({...e,y:.9},t%2?`#e9ab57`:`#fff0c9`,5,5,.13,.45);d8(e)>1||(u8(.55),document.body.classList.remove(`ouch`),document.body.offsetWidth,document.body.classList.add(`ouch`),Cb(`hurt`))}(e.a0,e.a1)}shopping(){return c7.phase===2&&!this.ready&&this.crateItem<0&&this.upgradeId.length===0}hpChanged(e,t){t<e&&(this.hurtFlash=1)}show(e){this.hurtFlash=Math.max(0,this.hurtFlash-.08),function(e,t,n){let r=t.userData,{body:i,feet:a,hands:o,fill:s,bar:c}=r;t.visible=e.standing,r.look!==e.character&&(r.look=e.character,i.clear(),i.add(sb(e5(e.character,e.seat%4))));let l=t.position.x-r.x,u=t.position.z-r.z,d=Math.hypot(l,u);r.x=t.position.x,r.z=t.position.z;let f=d>.5*l6.dt;if(r.pace+=(+!!f-r.pace)*u6(14),r.walk+=d*3.4,f){let e=Math.atan2(l,u);r.turn+=Math.atan2(Math.sin(e-r.turn),Math.cos(e-r.turn))*u6(13)}let p=Math.sin(r.walk),m=Math.sin(xx()*3+e.seat)*.012*(1-r.pace);i.rotation.set(-.36,Math.sin(r.turn)*.8,p*.05*r.pace,`YXZ`),i.position.y=.08+p*p*.08*r.pace,i.scale.set(1+n*.12-m,1-n*.12+m,1+n*.12-m),i.children[0].children[0].material=n>.6?h6:f6,a.forEach((e,t)=>{let n=t?1:-1,i=Math.sin(r.walk+(t?Math.PI:0))*r.pace;e.position.set(n*.24+Math.sin(r.turn)*i*.25,Math.max(0,Math.cos(r.walk+(t?Math.PI:0)))*.16*r.pace,.12+Math.cos(r.turn)*i*.25),e.rotation.y=Math.sin(r.turn)*.8}),c.visible=e.hp<e.maxHp,s.scale.x=Math.max(.001,1.08*e.hp/e.maxHp);let h=e.weaponId.map((t,n)=>`${t}.${e.weaponTier[n]}`).join();r.held!==h&&(r.held=h,o.clear(),e.weaponId.forEach((t,n)=>o.add(sb(s5(t,e.weaponTier[n])))));let g=o.children.length;o.children.forEach((t,n)=>{let i=g===1?.6:n*Math.PI*2/g+Math.PI/6,a=e.weaponKick[n]??99,o=e.weaponId[n],s=o===3||o===4,c=a<40?e.weaponAim[n]??0:r.turn,l=t.userData.aim??c,u=t.userData.aim=a<3?c:l+Math.atan2(Math.sin(c-l),Math.cos(c-l))*u6(17),d=o===3?Math.max(0,1-Math.abs(a-2)/5)*1.5:o===4?Math.max(0,1-a/10)*.8:-Math.max(0,1-a/5)*.28;t.position.set(Math.sin(i)*.92+Math.sin(u)*d,.72,Math.cos(i)*.85+Math.cos(u)*d),t.rotation.set(s?0:-Math.max(0,1-a/5)*.4,u+(o===4&&a<9?1.4-a/9*2.8:0),0,`YXZ`),t.scale.setScalar(1.05)})}(this,e,this.hurtFlash)}};s1(o7,{name:`Hero`,game:Q,component:h3,statics:null,fields:{seat:`seat`,player:`player`,away:`away`,ready:`ready`,standing:`standing`,character:`character`,hp:`hp`,maxHp:`maxHp`,gems:`gems`,kills:`kills`,level:`level`,xp:`xp`,xpNeeded:`xpNeeded`,stats:`stats`,items:`items`,healing:`healing`,safeTicks:`safeTicks`,weaponId:`weaponId`,weaponTier:`weaponTier`,weaponWait:`weaponWait`,weaponAim:`weaponAim`,weaponKick:`weaponKick`,crates:`crates`,crateItem:`crateItem`,levelUps:`levelUps`,upgradeId:`upgradeId`,upgradeTier:`upgradeTier`,offerKind:`offerKind`,offerId:`offerId`,offerTier:`offerTier`,offerPrice:`offerPrice`,offerLock:`offerLock`,rerollPrice:`rerollPrice`},staticFields:{},commands:{setReady:{command:y3,values:{ready:`ready`}},pickCharacter:{command:b3,values:{id:`id`}},setDanger:{command:x3,values:{danger:`danger`}},togglePause:{command:S3,values:{}},endless:{command:C3,values:{}},openCrate:{command:w3,values:{keep:`keep`}},pickUpgrade:{command:T3,values:{slot:`slot`}},buy:{command:E3,values:{slot:`slot`}},lock:{command:e6,values:{slot:`slot`}},reroll:{command:t6,values:{}},combine:{command:n6,values:{slot:`slot`}},sell:{command:r6,values:{slot:`slot`}}},views:[`show`],staticViews:[],heard:[{event:`Changed<Hero.hp>`,method:`hpChanged`,isStatic:!1,verified:!1,changedParams:2}],shown:[{event:`PurrShown_Hero_0`,method:`__purrShown0`,isStatic:!1,verified:!1},{event:`PurrShown_Hero_1`,method:`__purrShown1`,isStatic:!1,verified:!1},{event:`PurrShown_Hero_2`,method:`__purrShown2`,isStatic:!1,verified:!1},{event:`PurrShown_Hero_3`,method:`__purrShown3`,isStatic:!1,verified:!1}]});var s7=class extends b_{radius(){return lb.enemyRadius[this.kind]}__purrShown0(e){return function(e,t,n){lx(e,n?`${t}!`:String(t),n?`crit`:`hit`);for(let t=0;t<(n?7:3);t++)S8({...e,y:.8},n?`#ffb52e`:`#fff6d8`,n?7:4,4,n?.13:.09,.3);n&&nx(T8,e,`#ffd15c`,.8,.2,1.1,.2),Cb(n?`crit`:`hit`)}(e.a0,e.a1,e.a2)}__purrShown1(e){return function(e,t){let n=s8[t]??`#ffffff`,r=t===6?4:t===5?2.6:t===4?1.7:1;for(let t=0;t<10*r;t++)S8({...e,y:.7*r},t%4?n:`#fff1e0`,5*Math.sqrt(r),6.5*Math.sqrt(r),.15*Math.sqrt(r),.55);nx(T8,e,`#ffffff`,.3,.3*r,1.3*r,.25),C8(e,n,o8(.6,.95)*r),r>2?(u8(.8),Cb(`boom`)):Cb(`splat`)}(e.a0,e.a1)}show(e){(function(e,t){let n=t.userData,r=n.body,i=n.cross,a=_5[e.kind]??.5,o=xx();if(e.emerging>0){r.visible=!1,i.visible=!0,i.scale.setScalar(a*1.5*(.85+.15*Math.sin(o*14))),i.rotation.y=-t.rotation.y;return}r.visible||(r.visible=!0,i.visible=!1,n.born=o,function(e,t){for(let n=0;n<6*t+3;n++)S8({x:e.x,y:.2,z:e.z},n%2?`#b89aa4`:`#7d626c`,3.5*Math.sqrt(t),4,.15,.45);t>1&&(u8(.6),Cb(`boom`))}(t.position,a)),e.hp<n.hp&&(n.flash=1);let s=e.kind>=5;n.hp=e.hp,n.flash=Math.max(0,n.flash-8.4*l6.dt),r.children[0].material=n.flash>.45?s?m6:h6:e.slowed>0?p6:f6;let c=o*(8/(.6+a))*(e.slowed>0?.5:1)+n.phase,l=Math.sin(c)**2,u=Math.min(1,(o-n.born)*6),d=n.flash*(s?.015:.08),f=e.windup>0?.35:0,p=(1-l)*.045;r.position.set(f?Math.sin(o*60)*.05:0,f?0:l*.16*Math.min(1,a*1.4),0),r.scale.set((1+p+d+f*.5)*u,(1-p-d-f)*u,(1+p+d+f*.5)*u);let m=2*Math.atan2(t.quaternion.y,t.quaternion.w);n.face+=(Math.sin(m)-n.face)*u6(9),r.rotation.set(e.dash>0?.25:-.42,n.face*.85-m,Math.sin(c)*.03,`YXZ`)})(this,e)}};s1(s7,{name:`Enemy`,game:Q,component:g3,statics:null,fields:{kind:`kind`,hp:`hp`,maxHp:`maxHp`,power:`power`,emerging:`emerging`,dead:`dead`,slowed:`slowed`,act:`act`,windup:`windup`,dash:`dash`,dashWay:`dashWay`,knock:`knock`},staticFields:{},commands:{},views:[`show`],staticViews:[],heard:[],shown:[{event:`PurrShown_Enemy_0`,method:`__purrShown0`,isStatic:!1,verified:!1},{event:`PurrShown_Enemy_1`,method:`__purrShown1`,isStatic:!1,verified:!1}]});var c7=class e extends b_{static phase=0;static wave=0;static ticksLeft=0;static spawnIn=0;static won=!1;static endless=!1;static danger=0;static paused=!1;static bossDown=!1;static bag=0;static pickKind(){let t=0;for(let n=0;n<=4;n++)e.wave>=lb.enemyFirst[n]&&(t+=lb.enemyWeight[n]);let n=Math.random()*t;for(let t=0;t<=4;t++)if(!(e.wave<lb.enemyFirst[t])&&(n-=lb.enemyWeight[t])<0)return t;return 0}};s1(c7,{name:`Director`,game:Q,component:_3,statics:v3,fields:{},staticFields:{phase:`phase`,wave:`wave`,ticksLeft:`ticksLeft`,spawnIn:`spawnIn`,won:`won`,endless:`endless`,danger:`danger`,paused:`paused`,bossDown:`bossDown`,bag:`bag`},commands:{},views:[],staticViews:[],heard:[],shown:[]});var l7=e=>`${location.origin}${location.pathname.replace(/\/index\.html$/,`/`)}?join=${encodeURIComponent(e)}`,u7={"boxing-glove":`<path fill="currentColor" d="M141.977 56.943q-.952.005-1.905.053c-2.903.145-5.805.58-8.7 1.326c-28.33 7.294-56.425 29.248-77.058 57.844c-20.632 28.596-33.67 63.593-33.554 95.455c.06 16.533 6.94 27.84 18.886 36.927c7.29 5.544 16.59 9.97 27.032 13.23c-1.023-14.32-.482-29.776 3.957-42.71l16.844 5.783c-15.886 57.862 18.713 102.134 69.65 142.007c-2.305-28.866 2.355-59.986 15.7-91.345c-1.265-7.76-1.14-16.392.57-25.664c4.65-25.21 20.01-56.115 49.88-93.414l14.59 11.68c-28.65 35.777-42.302 64.575-46.09 85.122c-3.79 20.548 1.342 31.848 10.048 38.176s23.24 8.047 40.315 2.526c17.073-5.522 36.13-18.136 52.42-38.405c40.154-49.957 56.8-91.026 58.064-120.484c1.265-29.46-11.115-47.414-32.752-56.937C276.602 59.067 191.21 80.82 119.7 162.938l-14.095-12.272c26.81-30.786 55.632-54.11 84.143-70.29c-15.18-14.578-31.464-23.538-47.77-23.433zm230.76 85.89c-.65-.005-1.303.005-1.956.01c-3.553 34.283-22.66 75.888-61.65 124.397c-18.358 22.844-40.163 37.666-61.237 44.48c-21.075 6.816-41.974 5.77-57.053-5.19a42 42 0 0 1-7.387-6.887c-20.753 63.805-2.12 122.793 34.906 158.587c25.613 24.76 60.005 38.354 97.472 34.727s78.5-24.527 116.943-70.998c84.462-102.102 71.214-199.61 19.823-247.646c-21.08-19.702-48.703-31.302-79.862-31.482z"/>`,"coffee-cup":`<path fill="currentColor" d="M144 32S94.11 69.4 96 96c1.604 22.57 44.375 25.665 48 48c1.91 11.772-16 32-16 32s48-25.373 48-48s-42.8-25.978-48-48c-3.875-16.414 16-48 16-48m80 0s-49.89 37.4-48 64c1.604 22.57 44.375 25.665 48 48c1.91 11.772-16 32-16 32s48-25.373 48-48s-42.8-25.978-48-48c-3.875-16.414 16-48 16-48m80 0s-49.89 37.4-48 64c1.604 22.57 44.375 25.665 48 48c1.91 11.772-16 32-16 32s48-25.373 48-48s-42.8-25.978-48-48c-3.875-16.414 16-48 16-48M73.293 201c1.43 63.948 18.943 179.432 74.707 238h152c55.764-58.568 73.278-174.052 74.707-238zm319.598.445c-.186 9.152-.652 19.252-1.472 30.057C419.312 235.162 441 259.142 441 288c0 31.374-25.626 57-57 57a56.7 56.7 0 0 1-12.764-1.465c-2.912 9.62-6.176 19.165-9.84 28.51A87.5 87.5 0 0 0 384 375c48.155 0 87-38.845 87-87c0-45.153-34.153-82.12-78.11-86.555zM42.763 457c1.507 5.193 3.854 11.2 6.955 16.37c2.637 4.394 5.69 8.207 8.428 10.58C60.882 486.32 63 487 64 487h320c1 0 3.118-.678 5.855-3.05c2.738-2.373 5.79-6.186 8.428-10.58c3.1-5.17 5.448-11.177 6.955-16.37z"/>`,"running-shoe":`<path fill="currentColor" d="m135.6 38.35l-17 6.17c6.2 16.99 9.1 34.17 2.3 51.32c4.5 4.76 8.9 9.46 13.3 14.06c12.5-24.41 9.2-50.15 1.4-71.55m-25.8 71.95c-6.8 2.6-12.82 5.9-18.27 9.7c27.17 29.8 50.17 61.6 63.77 92.1c12.7 28.7 17.4 57.3 7.2 81.1l219.8 158.9c27.5-1.4 45.3-8.1 57.5-17.5c12.8-9.8 20.1-22.9 25.4-38.4c-2.9-3.2-6.1-6.3-9.6-9.4c-25.7 4.5-48.2-.6-66.9-12.4c-19.5-12.2-34.8-31.1-47.8-53c-24.5-41.3-41-94-57.7-137.5c-44.5 4.5-77.1-1.7-102.7-14.2c-30.6-15-50.7-38.1-70.7-59.4m-31.92 21.5c-4.57 4.9-8.65 10.3-12.34 16.1c-10.56 16.7-17.8 37-23.99 57.9l105.85 76.5c5.7-17.1 2.3-38.5-8.6-62.9c-12.5-27.9-34.6-58.6-60.92-87.6m238.92 47c-5.2 1-10.2 1.9-15.2 2.7c3.7 9.7 7.4 19.7 11.1 29.8l26 13.1c-6.9-16.1-13.7-31.5-21.9-45.6m-285.29 42c-2.72 2.9-4.48 5.9-5.39 9c-1.23 4-1.07 8.4 1.01 13.8L266 398c21.8 14 41.4 25.6 59.2 35.1zm290.29 15.3c6.9 18.3 14.2 36.4 22.3 53.1l33.2 14.7c-11.2-18.1-19.8-36.1-27.5-53.7zm36.2 78.8c11.7 19.2 25 34.7 40.3 44.3c11 6.9 22.9 10.9 36.8 11.3c-14.8-12.4-27.1-25.2-37.6-38.2zm119.8 98.4c-5.9 13.3-14.2 25.8-27 35.6c-11.4 8.7-26 15.2-44.7 18.6c17.5 4.9 31.2 6.5 41.6 6.1c14.9-.6 23.4-4.7 28.6-8.8s7.2-8.2 8.1-10.2c3.5-7.8 3.2-19.9-2.5-33.3c-1.1-2.6-2.5-5.3-4.1-8"/>`,"camp-cooking-pot":`<path fill="currentColor" d="M151.7 16.73s-20.6 14.12-22 25.18c-1.4 11.33 17.6 19.24 15.6 30.48c-1.3 7.43-16.6 15.38-16.6 15.38s38.7-3.36 42.3-18.3c2.9-11.82-19.8-16.61-23-28.35c-2.1-7.94 3.7-24.39 3.7-24.39m214.4 4.89s-24.8 13.58-24.9 25.45c-.1 7.24 14.4 8.67 14.8 15.9c.5 8.56-15.3 20.68-15.3 20.68s33.6-3.81 38.1-16.97c2.7-7.77-9.4-13.81-11.6-21.73c-2.1-7.5-1.1-23.33-1.1-23.33m-106.9.26s-26.9 13.75-24.9 25.45c1.4 7.93 20.6 2.62 21.7 10.6c1.7 13.01-29.6 25.98-29.6 25.98s56.5-1.44 58.8-22.27c1.1-9.88-20-7.79-24.9-16.43c-3.9-6.77-1.1-23.33-1.1-23.33M48 105.6v18h416v-18zm16 37c-14.48 86.9 16.9 138.1 58.6 168.2c-3.6-24.8-14.1-49.1-35.06-72.2c39.96 10.5 71.36 48.8 85.36 87.2c2.3-18.8 2.3-27.5 19.5-44.2c-3.1 24.8 11.2 26.5 21.2 23.4c25.3-7.9 35.6-39.5 10.6-78.9c47.6 22.7 48.3 48.4 56.3 83.7c-2.4-33.2 24.3-46.5 43.7-34c-45.1 22.7-8.2 42.2 6.9 47c40 12.8 70-46.3 87.2-91c4.7 19.8.8 39.7-6.5 59.5C441.4 260 459.7 213 448 142.6zm184.3 175.2L75 417.5c2.7 18.4 9 34.4 18.8 48.5l92-44.1l-78.7 59.9c3.4 3.4 7.1 6.6 11 9.7l74.7-42.9c0-.7-.1-1.5-.1-2.2c0-37.2 30.5-67.6 67.8-67.6c10.6 0 20.6 2.4 29.5 6.7c-2.4-13.4-7.3-27.1-14.8-39.2l-94.9 40.1l82.5-56.5c-4.4-4.5-9.2-8.6-14.5-12.1m58.9 57.6c1.6 7.2 2.6 14.4 3 21.4l.2 3.9c11.1 12 17.9 28.1 17.9 45.7c0 7.8-1.3 15.3-3.8 22.2l91.4 24.4c4.6-6.3 8.6-12.8 11.8-19.4l-63.1-24.7l70.1 6.9c.9-3 1.6-5.9 2.2-8.9l-97.1-34.3l99.2 15.5c.2-5.8-.1-11.7-.8-17.7zm-46.7 22.1c-27.2 0-49.1 21.8-49.1 48.9s21.9 48.9 49.1 48.9c27.3 0 49.2-21.8 49.2-48.9s-21.9-48.9-49.2-48.9m-4.9 11.8c43.8 0 58.4 71.6 0 71.6c26.6-23.1 29.8-46.9 0-71.6m.2 9.8c-21.6 17.9-19.3 35.2 0 52c-42.4 0-31.8-52 0-52"/>`,spyglass:`<path fill="currentColor" d="M84.438 20.78c-.414.005-.824.01-1.25.032c-2.273.113-4.742.477-7.376 1.094C65.28 24.373 52.858 31.236 42.094 42C31.33 52.763 24.467 65.186 22 75.72c-2.467 10.532-.738 18.23 3.75 22.718c3.93 3.93 10.33 5.763 18.938 4.5c-1.82-5.496-1.757-11.592-.407-17.282c2.182-9.194 7.5-18.247 15.314-26.062s16.836-13.13 26.03-15.313c2.3-.544 4.695-.876 7.064-.968c3.515-.135 7.022.307 10.312 1.407c1.3-8.664-.52-15.082-4.47-19.032c-3.154-3.156-7.896-4.97-14.093-4.907zm9.937 41.126c-.332-.006-.694.01-1.063.032c-.98.06-2.08.23-3.343.53c-5.057 1.2-11.542 4.728-17.157 10.344c-5.616 5.617-9.145 12.1-10.344 17.157c-1.2 5.054-.25 7.718 1.03 9l.344.343l.312.406l41.344 51.25c4.423-9.226 10.846-18.254 19.03-26.44c8.186-8.183 17.214-14.607 26.44-19.03L99.72 64.156l-.407-.312l-.344-.344c-.84-.84-2.273-1.552-4.595-1.594zm85.22 55.344a31 31 0 0 0-2.376.03c-2.168.115-4.54.465-7.064 1.064c-10.095 2.394-22.042 9.042-32.406 19.406s-17.012 22.31-19.406 32.406s-.727 17.367 3.5 21.594l.344.375l.312.375l3.75 4.625c.046-.207.076-.418.125-.625c3.576-15.268 12.593-30.935 26.125-44.47c13.467-13.468 29.05-22.452 44.25-26.06l-4.25-3.44l-.375-.343l-.375-.343c-2.774-2.775-6.828-4.448-12.156-4.594zm31.186 25.656c-2.895-.01-6.086.374-9.56 1.188c-11.122 2.604-24.185 9.838-35.5 21.156c-11.318 11.318-18.552 24.378-21.157 35.5c-2.117 9.036-1.316 16.178 1.656 21.125l.093.156l48.375 59.94c6.217-18.252 17.894-36.74 34.218-53.064c16.332-16.33 34.835-28.003 53.094-34.22L219.75 144.5c-2.557-1.017-5.562-1.583-8.97-1.594zm99.25 65.344c-.697.007-1.41.027-2.124.063c-3.814.188-7.85.798-12.125 1.812c-17.098 4.056-36.72 15.005-53.686 31.97c-16.965 16.963-27.913 36.586-31.97 53.686c-4.055 17.102-1.384 30.74 6.94 39.064l.342.344l.313.406l.31.406a93 93 0 0 1 1.907-11c5.25-22.406 18.652-45.87 38.907-66.125s43.718-33.658 66.125-38.906c3.702-.87 7.4-1.513 11.06-1.907l-.436-.344l-.406-.314l-.344-.344c-5.853-5.852-14.346-8.918-24.813-8.812zm35.22 27.97c-4.95-.034-10.325.6-16.03 1.936c-18.262 4.278-39.118 15.898-57.158 33.938s-29.66 38.896-33.937 57.156c-3.19 13.618-2.38 25.28 1.97 34.063l55.874 69.28c.46-3.185 1.058-6.378 1.81-9.593c6.32-26.98 22.565-55.408 47.126-79.97c24.56-24.56 52.96-40.773 79.938-47.092c2.055-.482 4.108-.89 6.156-1.25l-67.53-54.5h-.033c-5.132-2.575-11.256-3.924-18.187-3.97zm103.094 75.5c-.947.005-1.907.017-2.875.06c-5.166.236-10.637 1.008-16.345 2.345c-22.832 5.348-48.686 19.78-71.03 42.125c-22.347 22.345-36.778 48.2-42.126 71.03c-5.35 22.833-1.77 41.703 9.905 53.376c7.86 7.862 18.996 12.047 32.406 12.313a47 47 0 0 1-2-1.876c-13.45-13.452-16.224-33.735-11.5-53.906c4.726-20.172 16.757-41.163 34.908-59.313c18.15-18.15 39.172-30.213 59.343-34.938c5.044-1.18 10.086-1.898 15.033-2.093c14.84-.586 28.754 3.505 38.843 13.594a43 43 0 0 1 1.938 2.062c-.245-13.438-4.44-24.595-12.313-32.47c-8.207-8.207-19.98-12.4-34.186-12.31zm8.28 47.717c-.65.005-1.3.032-1.968.063c-3.564.167-7.37.687-11.375 1.625c-16.024 3.754-34.44 14.003-50.374 29.938c-7.822 7.822-14.263 16.238-19.25 24.687a91 91 0 0 1 5.438-5.938c17.012-17.01 38.125-24.96 53.22-21.5c-5.877 2.765-11.803 6.865-17.158 12.22c-16.19 16.19-21.17 37.454-11.125 47.5c7.735 7.733 22.152 6.587 35.75-1.75c-3.07 4.568-6.748 9.03-10.967 13.25c-18.512 18.51-41.876 26.32-57.063 20.343c7.814 6.11 19.617 7.906 34.156 4.5c16.025-3.754 34.44-14.003 50.375-29.938s26.185-34.35 29.94-50.375c3.752-16.024 1.195-28.71-6.5-36.406c-5.413-5.41-13.32-8.293-23.095-8.22z"/>`,"cooking-pot":`<path fill="currentColor" d="M256 100c-8 0-16 4-32 12l10.848 32.543C179.665 147.226 112.76 160.04 98.68 183h314.625c-7.012-11.422-27.093-20.334-52.305-26.738V135h-18v17.266c-21.203-4.107-44.4-6.68-65.848-7.723L288 112c-16-8-24-12-32-12M96 201v14H55v18h41v151c0 16 16 32 32 32h256c16 0 32-16 32-32V233h41v-18h-41v-14z"/>`,"bandage-roll":`<path fill="currentColor" d="M127.188 18.313c-8.222 0-16.5 3.85-25.032 12.437s-16.84 21.775-23.875 38.5c-14.066 33.45-23.093 80.826-23.093 133.156s9.027 99.706 23.094 133.156c7.035 16.726 15.343 29.914 23.876 38.5c8.533 8.587 16.81 12.47 25.03 12.47v-.094l94.376-.313c-18.79-47.396-26.065-99.457-23.562-153.25c3.1-66.628-19.302-124.256-39.97-144.03c-5.878-5.628-10.952-7.44-15.655-7.314s-9.867 2.34-15.563 7.97c-11.39 11.257-22.954 36.056-28.312 72.22c-4.08 27.54-3.72 58.607.53 84.874c4.254 26.267 13.205 47.6 21.814 55.25c3.035 2.697 5.07 3.17 6.937 3.03c1.87-.14 4.35-1.137 7.44-4.343c5.937-6.163 12.586-20.27 15.75-41c-.034.033-.062.064-.095.095c1.357-6.102 2.156-13.236 2.156-20.906c0-22.24-6.582-40.282-14.686-40.282c-7.717 0-14.007 16.364-14.594 37.125c-1.525-7.025-2.406-14.984-2.406-23.438c0-28.282 9.638-51.22 21.53-51.22c3.08 0 6.008 1.545 8.657 4.314c.024.018.042.042.064.06c10.234 8.79 14.545 23.184 17.375 39.69c2.92 17.036 3.31 36.562.874 54.56c-3.327 24.59-10.434 42.807-21.188 53.97c-5.377 5.58-12.07 9.44-19.5 10s-14.833-2.46-20.72-7.688c-15.272-13.57-23.25-37.857-27.842-66.218s-4.96-60.907-.563-90.594c5.727-38.64 17.375-66.752 33.626-82.813c8.126-8.03 17.88-13.068 28.25-13.343s20.508 4.343 29.03 12.5c28.06 26.85 49.026 87.37 45.72 158.406c-2.993 64.328 8.4 124.96 37.25 177.563a258.6 258.6 0 0 0 34.656 47.437l.282.313l33.03 36.875l13.907-12.5l-8.53-9.5l13.594-12.063l-14.813-16.656c6.013-2.02 12.352-3.612 18.94-4.97c1.095 1.165 2.424 2.65 4.06 4.438c3.54 3.866 8.06 8.854 12.47 13.78c8.82 9.854 17.28 19.438 17.28 19.438l14-12.375s-8.506-9.59-17.374-19.5c-2.563-2.863-5.104-5.673-7.53-8.374c.135.076.205.11.343.188c5.966 3.335 13.645 7.65 21.217 11.937c15.145 8.573 29.875 16.97 29.875 16.97l8.844-15.53a41259 41259 0 0 1 26.22 14.874l9.28-16.25s-14.762-8.41-29.937-17c-4.854-2.747-9.15-5.17-13.626-7.688c4.505-1.526 8.917-3.26 13.22-5.28l52.217 1.843l.626-18.69L456.97 402c-49.716-10.47-87.035-74.35-88.69-145.563c2.41-17.077 3.72-35.217 3.72-54.03c0-51.184-9.69-97.434-24.875-130.532c-15.143-33.01-35.198-51.554-54.375-52.938l-165.563-.53v-.095z"/>`,"piggy-bank":`<path fill="currentColor" d="M255.55 22.36c-30.93 0-56 25.07-56 56c0 30.927 25.07 56 56 56c30.927 0 56-25.073 56-56c0-30.93-25.073-56-56-56M105.067 144.47c-3.047.028-6.012.55-8.748 1.536c-7.296 2.627-12.95 7.77-17.562 13.617c-3.63 4.602-6.523 9.754-9.012 14.992c-6.79-6.374-14.215-15.785-21.8-30.117l-15.91 8.418c10.115 19.112 20.597 31.962 31.292 40.066c-.405 1.802-.907 3.66-1.164 5.364c-2.005 13.302 2.913 24.966 9.637 34.736c5.34 7.757 11.825 14.87 18.132 22.367c-7.497 15.76-11.35 32.49-11.368 49.366c.07 28.777 11.283 56.823 32.082 80.243l3.655-13.117l17.34 4.832l-25.13 90.18c20.857 6.423 41.04 6.52 61.62-1.072l18.727-66.73l17.33 4.865l-8.892 31.69c17.887 4.99 36.674 7.578 55.607 7.657a212.7 212.7 0 0 0 36.81-3.396l-8.942-39.63l17.558-3.963l14.996 66.473c24.936 11.267 48.496 10.575 72.764 1.222l-25.115-78.986l17.152-5.455l4.97 15.636c21.796-38.09 68.757-29.083 91.825-40.08c11.686-3.894 5.42-69.874 4.916-73.04c-.38-2.39-29.734-3.818-40.16-2.248c-5.975.9-16.344-12.078-27.39-27.597c-5.387-10.488-12.357-20.405-20.753-29.527c-3.988-5.276-2.735-3.092-6.533-6.474c.715 6.697 2.12 12.306 4.152 16.23l-15.986 8.277c-7.378-14.252-7.98-32.853-5.662-52.858c1.583-13.67 4.81-27.957 9.03-41.733c-11.81 6.755-22.626 17.48-32.02 30.586c-13.665 19.064-24.126 42.55-30.647 62.644l-17.12-5.556c2.777-8.56 6.2-17.655 10.255-26.835c-14.467-6.574-35.467-9.76-57.426-8.826c-23.852 1.01-48.83 6.716-68.043 16.2l-7.97-16.143c22.13-10.923 49.122-16.934 75.25-18.043c3.267-.138 6.52-.203 9.747-.19c20.69.086 40.372 3.378 56.274 10.78a227 227 0 0 1 7.125-12.537c-21.74-7.8-45.253-11.897-69.058-12.03c-63.206.056-121.303 27.923-151.383 72.614c-4.954-5.81-9.525-11.11-12.89-16c-5.26-7.64-7.608-13.682-6.695-21.126c10.458 3.152 20.632 2.07 28.694-1.87c10.316-5.044 17.423-13.85 20.473-23.39c1.526-4.77 2.056-9.862.813-14.928c-1.243-5.065-4.63-10.034-9.598-12.953c-4.862-2.856-10.17-4.187-15.25-4.142zm.328 17.805a7 7 0 0 1 1 .03c1.362.138 2.86.687 4.803 1.828c.864.508.986.713 1.234 1.722c.247 1.01.248 2.895-.475 5.157c-1.447 4.523-5.713 10-11.235 12.7c-4.346 2.125-9.372 2.917-15.66.847c2.174-5.033 4.823-9.984 7.824-13.787c3.257-4.13 6.74-6.828 9.528-7.832c1.045-.375 1.995-.623 2.978-.665zm278.153 98.647c8.835 0 16 7.163 16 16s-7.165 16-16 16c-8.838 0-16-7.164-16-16s7.162-16 16-16"/>`,"cut-diamond":`<path fill="currentColor" d="m92.906 94.813l60.438 79.75l78.125-79.75H92.905zm189.25 0L359.25 173.5l58.688-78.688H282.155zm-25.344.843l-84.718 86.47H341.53zm177.907 7.906l-58.626 78.563H494.53zm-358.064.75l-57.78 77.813h116.78zm-58.5 96.5L226.562 429.22l-83.218-228.41H18.156zm145.063 0l93.593 256.844l93.593-256.844H163.22zm207.06 0L287.064 429.22l208.405-228.41H370.28z"/>`,clover:`<path fill="currentColor" d="M256 16c-24 0-72 24-72 48s48 24 72 96c24-72 72-72 72-96s-48-48-72-48M64 184c-24 0-48 48-48 72s24 72 48 72s24-48 96-72c-72-24-72-72-96-72m384 0c-24 0-24 48-96 72c72 24 72 72 96 72s48-48 48-72s-24-72-48-72m-189.906.03A72 72 0 0 0 184 256a72 72 0 0 0 144 0a72 72 0 0 0-69.906-71.97M256 352c-24 72-72 72-72 96s48 48 72 48s72-24 72-48s-48-24-72-96"/>`,fangs:`<path fill="currentColor" d="M169.57 106.12c-1.882-14.48-28.184-30.424-41.092-30.424c-2.54 0-4.56.612-5.773 1.974c-21.81 24.385 14.225 81.262 14.225 81.262s35.746-28.785 32.64-52.812m128.832 60.524s34.315-54.186 13.544-77.36c-1.155-1.292-3.083-1.88-5.496-1.88c-12.308 0-37.352 15.183-39.142 28.98c-2.967 22.78 31.094 50.26 31.094 50.26m-53.724-50.352c-1.79-13.798-26.845-28.98-39.14-28.98c-2.414 0-4.343.588-5.497 1.88c-20.782 23.22 13.544 77.36 13.544 77.36s34.06-27.387 31.094-50.26zM58.128 58.896a17 17 0 0 0-1.664.08c-87.75 8.937 11.373 286.056 40.55 304.484c0 0-16.984-151.636 2.795-244.236c7.238-34.107-24.006-60.328-41.683-60.328zm397.394.08a17 17 0 0 0-1.663-.08c-17.678 0-48.968 26.198-41.682 60.328c19.778 92.6 2.794 244.236 2.794 244.236c29.223-18.416 128.312-295.535 40.55-304.483zm-72.013 16.72c-12.92 0-39.258 15.945-41.094 30.424c-3.106 23.97 32.652 52.823 32.652 52.823s36.024-56.888 14.225-81.26c-1.224-1.375-3.244-1.987-5.784-1.987zm-148.3 348.98c-2.032-11.37-25.598-35.353-25.598-35.353s-20.54 23.97-20.32 33.727c0 2.147-1.155 23.092 2.03 26c2.876 2.645 12.84 4.043 22.62 4.043c9.468 0 18.75-1.305 21.268-4.042c2.31-2.47.335-22.733 0-24.373zm-60.04-24.35c-12.065-20.69-19.155-51.01-23.092-73.733c-3.094-17.966-4.19-31.174-4.19-31.174c-15.127 11.81-44.292 137.675 2.54 137.675a30 30 0 0 0 4.952-.428c4.62-.762 10.46-4.295 15.01-9.236c5.935-6.43 9.456-15.17 4.78-23.103zm188.85-104.93s-1.006 12.03-3.777 28.738c-3.81 22.965-10.98 54.74-23.485 76.204c-3.764 6.466-2.136 13.417 1.744 19.236c4.618 6.86 12.308 12.135 18.035 13.082c1.636.279 3.293.421 4.953.427c46.912-.046 17.677-125.91 2.563-137.734zm-41.406 127.7c.22-9.757-20.32-33.726-20.32-33.726s-23.532 23.935-25.518 35.307c-.254 1.444-2.563 21.592 0 24.386s11.812 4.04 21.268 4.04c9.78 0 19.744-1.396 22.62-4.04c4.387-4.088 1.962-25.286 1.985-26.002z"/>`,cactus:`<path fill="currentColor" d="m348.77 14.06l-5.854 17.163C332.126 22.93 318.623 18.01 304 18c-15.35.016-29.457 5.454-40.496 14.512l-15.602-13.567l-11.81 13.584l15.228 13.238a63.6 63.6 0 0 0-10.465 26.306h-23.263v18H240V192h-16.023c-24.42 0-31.977-5.767-31.977-31.857v-26.127h9.064v-18h-10.59c-1.455-5.342-3.874-9.798-6.947-13.358l-7.373 13.358h-3.334l-13.203-7.286l8.63-15.636c-9.775-2.624-20.645-.482-28.624 6.412l-13.264-11.53l-11.81 13.583l15.31 13.31c-1.187 3.886-1.86 8.254-1.86 13.13v21.71h-19.46v18H128V192c0 31.09 6.727 48.742 24.484 57.33L141.5 267.068l15.303 9.477l13.62-21.99c6.328.98 13.464 1.445 21.522 1.445c21.323-.077 42.648.162 63.97 0l.17 18s-8.49.07-16.085.137v75.052h-25.68v18H240v60.587h-15.488v18H240v49.368h128v-12.057h13.7v-18H368v-26.48h23.572v-18H368V316.62h-25.99v-18H368v-15.71h14.97v-18H368v-28.89h25.504v-18H368V137h16v-18h-16V88.008h-23.488v-18h22.314a63.65 63.65 0 0 0-9.945-23.975l8.927-26.16l-17.036-5.812zm-39.42 29.033l.875 31.986l-17.994.492l-.876-31.988zm-46.627 61.306h32v18h-32zm53.852 69.182h32v18h-32zm-169.717 11.035h32v18h-32zm88.553 30.184h32v18h-32zm230.022 12.733l-9.116 20.48c-.105 0-.21-.013-.314-.013c-6.622 0-13.238 2.44-17.844 7.313l-12.76-11.094l-11.81 13.583L432 273.813v46.275c0 12.18-7.97 15.912-16.395 15.912H386v48h32.994l.12 19.742l18-.11l-.12-19.786C465.712 382.176 480 366.232 480 336v-18.223h16.512v-18H480V272c0-7.636-2.736-13.446-6.898-17.438l8.773-19.71l-16.445-7.32zm-19.61 83.985l18 .113l-.2 32l-18-.112l.2-32zm-152.472 19.574l.875 31.986l-17.994.492l-.876-31.988zm26.312 49.496h32v18h-32zm-62.574 32.453h32v18h-32z"/>`,"snowflake-2":`<path fill="currentColor" d="M308.375 15.094L242.937 36.53l-14.156 67.376l38.814 34.78a115.7 115.7 0 0 0-37.063 2.783l12.157 37.093a77.2 77.2 0 0 0-17.75 5.843l-12.156-37.094a116.8 116.8 0 0 0-31.56 19.657L191.937 116l-51.25-45.938L75.25 91.47l-14.156 67.374l51.25 45.937l49.594-16.218c-6.804 9.87-12.145 20.955-15.688 32.97l38.25 8.062c-.99 2.92-1.85 5.905-2.5 9a78 78 0 0 0-1.375 9.28l-38.25-8.06a115.6 115.6 0 0 0 1.28 37.467L104.5 242.157l-65.438 21.438l-14.156 67.344l51.25 45.968l65.438-21.406l10.844-51.656a117 117 0 0 0 20.968 30.75L199.47 305.5a77.4 77.4 0 0 0 13.874 12.5l-26.03 29.063a115.5 115.5 0 0 0 32.374 17.343l-49.657 16.25l-14.155 67.375l51.25 45.97l65.438-21.438l14.156-67.343l-38.845-34.845a115.6 115.6 0 0 0 37-2.78L272.75 330.56a77.3 77.3 0 0 0 17.78-5.812l12.126 37.03a116.7 116.7 0 0 0 31.656-19.75l-10.75 51.064l51.282 45.937l65.406-21.405l14.156-67.375l-51.25-45.938l-49.72 16.282a115.5 115.5 0 0 0 15.783-33.063l-38.126-8.03c.99-2.92 1.85-5.938 2.5-9.03c.65-3.1 1.074-6.175 1.344-9.25l38.125 8.03a115.7 115.7 0 0 0-1.313-37.5l39.28 35.188L476.44 245.5l14.187-67.344l-51.28-45.97l-65.408 21.408l-10.875 51.687a116.8 116.8 0 0 0-21.03-30.81l-26 29.03a77.5 77.5 0 0 0-13.938-12.5l26.03-29.03a115.6 115.6 0 0 0-32.312-17.282l49.657-16.25l14.155-67.375zm-64 189.375l49.906 13.374l13.376 49.906l-36.53 36.53l-49.907-13.374L207.843 241l36.53-36.53z"/>`,"double-shot":`<path fill="currentColor" d="M414.834 18.08c-29.377.15-59.012 16.6-73.164 58.87c-18.758 56.028 67.407 137.784 33.57 221.206l48.215 41.87c35.646-92.954-52.048-200.4-34.2-251.44c12.36-35.35 35.672-38.21 56.05-26.44c19.942 11.51 30.406 30.664 17.974 54.99c33.043-12.62 37.255-51.444 9.52-77.197c-3.96-3.68-9.02-7.016-14.277-10.05c-12.984-7.496-28.3-11.89-43.69-11.81zm-80.77 32.01L65.937 62.16l-12.52 268.254c6.35-3.422 12.764-6.356 19.128-8.965L83.81 80.063l240.33-10.82c2.91-6.817 6.27-13.176 9.924-19.154zM104.686 87.955l324.392 330.04a208 208 0 0 1-13.62 12.8L91.132 100.825l-.268.267L389.03 450.41c-14.866 9.56-31 17.84-48.122 25.12l116.04 19.41l-7.018-44.188l44.187 7.02L474.71 341.73c-5.74 17.768-13.425 33.603-22.753 47.803L104.687 87.955zm-6.608 248.54a65 65 0 0 0-2.57.015c-5.58.14-10.955.986-16.106 2.71c-64.408 21.564-68.868 79.083-47.06 116.854c24.26 42.03 72.824 42.517 87.244 4.76c-24.33 12.43-43.474 1.958-54.99-17.98c-11.763-20.378-8.91-43.69 26.435-56.045c50.177-17.548 154.964 66.773 248.366 34.237l-40.757-47.75c-73.316 27.468-146.275-36.113-200.562-36.803z"/>`,"spiky-explosion":`<path fill="currentColor" d="M454.547 16.027C406.8 37.25 381.052 75.064 369.135 123.303c42.096-24.196 72.15-58.61 85.412-107.276M95.56 19.03c15.534 34.478 41.673 62.266 76.506 84.683c1.576-31.216-1.92-59.57-11.097-84.682H95.56zm223.674 9.507c-27.494 57.123-49.87 115.225-67.9 174.162c-13.04-40.243-29.32-79.83-49.25-118.68c.247 36.447 3.52 71.91 9.445 106.51c-38.943-35.318-79.96-68.894-123.292-100.52c29.922 43.868 62.24 84.967 96.64 123.656c-26.502-8.224-56.91-10.145-88.08-5.97c19.645 14.96 42.703 28.156 67.192 36c-48.423 2.757-97.046 7.823-145.888 15.45c41.51 7.845 82.85 13.375 124.043 16.842a797 797 0 0 0-65.536 29.946c40.608-.275 79.997-4.3 118.33-11.577c-16.74 21.736-31.644 45.162-44.99 70.028c25.735-15.12 49.978-31.88 72.554-50.477c-12.504 58.248-21.31 117.203-27.092 176.738c21.65-50.587 41.044-101.993 57.877-154.328c11.282 28.076 24.197 55.62 38.556 82.696c-2.48-37.338-7-74.264-13.793-110.73c46.832 43.08 96.5 82.882 148.472 120.017c-38.845-51.87-80.238-101.596-124.584-148.84c65.17-2.498 130.007-9.56 194.576-20.314c-47.5-6.818-95.158-11.807-142.99-14.775c19.607-8.637 38.96-18.06 58.078-28.198c-36.566 2.427-72.737 6.804-108.467 13.363a477 477 0 0 0 33.715-52.05a398 398 0 0 0-47.317 27.36c13.228-57.563 23.26-116.284 29.7-176.308zm175.05 29.625c-48.748 27.205-89.195 69.08-119.934 128.35c46.33-.998 85.935-12.905 119.933-33.666zM25.36 124.676q-1.928-.014-3.878.015c24.13 35.622 56.432 55.136 101.748 49.035c-24.56-34.196-57.994-48.75-97.87-49.05m374.08 179.517c-10.527-.03-21.428 1.062-32.66 3.15c34.93 36.464 77.04 54.27 129.158 46.053c-26.086-34.646-58.903-49.093-96.5-49.203zM113.774 326.62c-8.008.004-15.842.556-23.472 1.32c-25.435 2.57-48.993 9.59-70.666 21.062v70.666c38.192-19.716 72.544-49.83 102.203-92.86c-2.708-.13-5.395-.19-8.065-.19zm57.727 49.855c-50.455 23.15-70.933 64.14-72.57 116.345c43.08-26.34 69.47-63.673 72.57-116.345m157.664 15.744c.832 38.58 10.744 71.555 28.033 99.866h78.843c-22.654-40.592-57.522-74.27-106.877-99.867z"/>`,"sentry-gun":`<path fill="currentColor" d="M94 67.656v78.094h124.063V67.656zm-74.156 49.5v75.875l97.78 98.032h144.44l-.002-173.906H236.75v47.281H75.312v-47.283H19.844zM280.75 136.03v89.407h99l-46.625 46.75H280.75v18.688h60.125l2.75-2.75l58.625-58.78l2.72-2.72v-1.188h.342V136.03zM424 154.407v51.75h68.53v-51.75zM165.906 309.75a47.86 47.86 0 0 0 14.938 34.125L115.75 429.97c-25.832 2.44-47.42 20.308-56.97 45.217h126.064c-8.29-21.625-25.665-37.942-47-43.468l23.125-30.564h101.31l23.095 30.563c-21.332 5.527-38.68 21.844-46.97 43.467h126.032c-9.546-24.906-31.11-42.775-56.937-45.218l-63.28-83.658c10.65-8.667 17.47-21.81 17.686-36.562h-96zm30.813 44.156c5.34 2.05 11.124 3.156 17.186 3.156c4.702 0 9.237-.678 13.53-1.937l20.69 27.344h-73l21.593-28.564z"/>`,crown:`<path fill="currentColor" d="m408.256 119.46l-37.7 52.165l19.57 44.426l34.8-37.214l-16.67-59.375zm86.074 12.513L384.44 249.498L334.01 135.02l-75.162 132.947l-86.948-131.78l-33.334 114.122L17.922 132.83l39.3 127.6c1.945-.348 3.94-.54 5.98-.54c18.812 0 34.26 15.452 34.26 34.262c0 13.823-8.346 25.822-20.235 31.22l5.337 17.33c12.425 25.466 71.863 45.152 176.582 47.206c110.805 2.174 178.12-17.54 189.854-47.207h-.002l4.357-20.26c-16.836-2.114-30.02-16.612-30.02-33.986c0-18.81 15.45-34.262 34.263-34.262c3.513 0 6.91.54 10.11 1.54l26.622-123.762zm-391.77 2.04l1.22 56.337l25.56 24.89l9.592-32.842l-36.37-48.386zm150.585 2.91l-24.483 51.36l28.955 43.885l24.922-44.08l-29.395-51.166zm204.453 135.962c-8.712 0-15.575 6.862-15.575 15.572s6.863 15.574 15.575 15.574s15.572-6.863 15.572-15.573s-6.86-15.572-15.572-15.572zM63.2 278.58c-8.71 0-15.573 6.864-15.573 15.574s6.862 15.573 15.574 15.573s15.573-6.862 15.573-15.573s-6.86-15.574-15.572-15.574zm130.33 17.842c18.812 0 34.26 15.45 34.26 34.262c0 18.81-15.448 34.26-34.26 34.26c-18.813 0-34.262-15.45-34.262-34.26s15.45-34.262 34.26-34.262zm131.234 0c18.812 0 34.26 15.45 34.26 34.262c0 18.81-15.448 34.26-34.26 34.26c-18.813 0-34.262-15.45-34.262-34.26s15.45-34.262 34.262-34.262m-131.235 18.69c-8.713 0-15.573 6.86-15.573 15.572c0 8.71 6.86 15.574 15.572 15.574c8.71 0 15.572-6.864 15.572-15.574s-6.86-15.573-15.573-15.573zm131.234 0c-8.712 0-15.573 6.86-15.573 15.572c0 8.71 6.862 15.574 15.574 15.574s15.574-6.864 15.574-15.574s-6.862-15.573-15.574-15.573z"/>`,hearts:`<path fill="currentColor" d="M480.25 156.355c0 161.24-224.25 324.43-224.25 324.43S31.75 317.595 31.75 156.355c0-91.41 70.63-125.13 107.77-125.13c77.65 0 116.48 65.72 116.48 65.72s38.83-65.73 116.48-65.73c37.14.01 107.77 33.72 107.77 125.14"/>`,healing:`<path fill="currentColor" d="M250.9 18.9c-23.9 2.99-45.3 30.65-45.3 66.99c0 19.91 6.8 37.41 16.8 49.61l12.2 14.5l-18.7 3.5c-13 2.5-22.6 9.5-30.7 20.8c-8.5 11.5-14.8 26.9-19.1 45.2c-8 32.7-9.9 72.7-9.9 108.2h43.6l11.7 160.5c30.4 7 63.1 6.5 92.3 0l10.7-160.5H356c0-35.7-.5-76.4-7.8-109.7c-3.9-17.9-10-33.7-18.2-45.1c-8.2-11.1-18.5-17.8-33.3-20.1l-18.9-3l11.9-14.9c9.9-12.1 16.4-29.6 16.4-49.01c0-38.54-24-66.99-50.3-66.99zm145 3.59v41.85h-41.8v50.16h41.8v41.6h49.9v-41.6h41.9V64.34h-41.9V22.49zM52.92 62.89v30.58H22.39v36.63h30.53v30.4h36.4v-30.4h30.58V93.47H89.32V62.89zM92.63 199.7v21.8H70.75v26.3h21.88v21.9h26.27v-21.9h21.8v-26.3h-21.8v-21.8zm355.07 62.4v21.8h-21.9v26.3h21.9v21.9H474v-21.9h21.8v-26.3H474v-21.8zm-307.5 99.4v15h-15v18h15v15h18.1v-15h15v-18h-15v-15zm230 45.8v15h-15v18h15v15h18v-15h15v-18h-15v-15zM49.32 431.8v15h-15v18h15v15h18.01v-15h15v-18h-15v-15z"/>`,"bleeding-heart":`<path fill="currentColor" d="M227.438 18.594L207.313 87.97c-51.705 15-93.266 51.876-115.188 99.06l-73.406 9.814l58 43.094c-1.834 13.845-2.095 28.103-.626 42.593a182.9 182.9 0 0 0 13.5 52.845l-33.563 63.22l62.69-15.97a185 185 0 0 0 34.155 31.22l4.063 72l44.656-47.5a183 183 0 0 0 10.687 3.155v51.094h18.69v-47.25c9.448 1.436 19.105 2.11 28.905 2.03v45.22h18.688V446.28c16.735-1.836 32.71-5.878 47.656-11.81l48.31 30.5l1.814 2.186v25.438h18.687V460.5l-2.092-2.563l-12.594-15.437l-8.47-34.344a184.6 184.6 0 0 0 47.813-56.687l67.438 2.655l-49.313-51.406c3.958-18.31 5.146-37.53 3.157-57.158c-1.816-17.9-6.148-34.947-12.626-50.812l.75 1.063l45.094-59.063l-73.094 12.03c-33.67-41.52-84.87-67.627-140.97-68.06l-32.687-62.126zm31.343 80.78c18.82 0 37.02 3.223 54.033 9.157l4.625 40.595l34.187-20.97c38.577 26.43 65.657 69.033 70.75 119.282c.18 1.775.346 3.546.47 5.313l-48.283 16.125l45.188 29.03c-8.816 42.143-33.876 78.896-68.97 102.626V235.75c1.017-6.205 1.21-12.552.408-19.03c-7.203-58.14-80.477-59.517-100.844-6.75c-36.378-45.1-100.77-19.982-93.656 37.186c3.574 28.718 29.094 49.678 55.593 67.22v107.78C157.405 406.133 113.557 362.12 99 305l29.72-24.97l-34.814-21.405c.983-31.41 10.888-60.917 27.47-85.813l41.31 3.782l-15.81-33.625c25.302-23.35 58.116-39.006 95.06-42.75a167 167 0 0 1 16.845-.845m73.314 178.94v133.123c-16.367 8.158-34.377 13.722-53.53 16.063l-.002-79.063c10.236-20.103 35.553-43.51 53.532-70.125zM230.97 326.31c10.877 6.818 21.026 13.216 28.905 19.5v82.907a164.7 164.7 0 0 1-28.906-2.283V326.313z"/>`,"punch-blast":`<path fill="currentColor" d="M91.773 25.994C189.313 167.854 104.52 157.17 65.64 169.2c38.8 52.918 16.554 102.644-44.503 133.788c52.5 21.085 122.25 30.452 42.027 141.707c79.578-45.024 134.707-48.82 127.13 53.15c57.795-58.495 133.043-87.973 208.054-38.53c-8.558-73.916 12.66-106.284 86.88-74.4c-79.58-73.01-46.696-116.363.458-158.83c-81.492-3.232-92.92-65.497-89.922-139.92c-49.183 53.518-86.497 47.756-104.002-56.962c-33.806 76.857-79.335 125.91-199.99-3.21zM202.15 135.336c16.1.356 25.565 12.198 34.666 24.678L177.312 263.08c-20.422 1.985-35.31-4.577-41.787-24.123l59.51-103.074a39 39 0 0 1 5.537-.545a33 33 0 0 1 1.578-.002m69.037 11.197c16.1.352 25.567 12.2 34.668 24.676L238.947 290.24c-20.423 1.985-35.31-4.586-41.785-24.127l66.91-119.03a39 39 0 0 1 5.537-.55a35 35 0 0 1 1.577-.002zm58.704 32.05c16.102.357 25.567 12.198 34.67 24.673l-65.945 117.547c-20.423 1.98-35.31-4.58-41.783-24.123l65.94-117.55a39 39 0 0 1 5.54-.544q.799-.019 1.58-.002zm46.342 55.233c16.773.098 26.746 11.977 36.354 24.485l-55.557 96.227c-20.026 1.297-34.856-5.367-41.786-24.125l55.56-96.224a39 39 0 0 1 5.428-.362zM127.55 271.713l105.83 47.52c3.015 21.69-2.782 38.788-21.958 48.91L105.588 320.62c-4.508-21.618 8.273-35.485 21.96-48.907z"/>`,biceps:`<path fill="currentColor" d="M211.832 39.06c-15.022 15.31-15.894 22.83-23.473 43.903c2.69 9.14 5.154 16.927 9.148 25.117c5.158.283 10.765.47 15.342.43c-6.11-10.208-8.276-19.32-4.733-35.274c4.3 19.05 12.847 29.993 21.203 34.332q4.548-.5 8.776-1.146c-6.255-10.337-8.494-19.47-4.914-35.588c3.897 17.27 11.287 27.876 18.86 32.94c4.658-1.043 9.283-2.243 13.927-3.534c-5.517-9.69-7.36-18.692-3.97-33.957c3.357 14.876 9.307 24.81 15.732 30.516a1528 1528 0 0 0 13.852-4.347c-.685-5.782-.416-12.187 1.064-19.115l1.883-8.8l17.603 3.76l-1.88 8.804c-3.636 17.008 1.324 24.42 7.306 28.666c5.98 4.244 14.69 3.46 16.03 2.6l7.576-4.86l9.72 15.15c-3.857 2.34-7.9 5.44-11.822 7.06c18.65 27.678 32.183 61.465 24.756 93.55c-2.365 9.474-6.03 18.243-11.715 24.986c12.725 12.13 21.215 22.026 31.032 34.5a692 692 0 0 0-11.692-7.37c-11.397-7.01-23.832-14.214-34.98-19.802c-16.012-7.8-31.367-18.205-47.73-20.523c-22.552-2.967-46.27 4.797-73.32 21.06c7.872 8.72 13.282 15.474 20.312 24.288c-6.98-4.338-14.652-9.07-23.16-14.23c-32.554-17.48-65.39-48.227-100.438-49.99c-30.56-1.092-59.952 14.955-89.677 38.568L18 254.293V494h31.963c45.184-17.437 80.287-57.654 97.03-94.52l.25-.564l.325-.52c9.463-15.252 11.148-29.688 16.79-44.732c5.645-15.044 16.907-29.718 41.884-38.756c4.353-2.16 5.07-1.415 8.633 1.395c30.468 24.01 57.29 32.02 83.24 32.35c32.61-1.557 58.442-9.882 85.682-19.38c-3.966 3.528-8.77 7.21-13.986 10.762c-15.323 10.436-34.217 19.928-46.304 24.8c-14.716 2.006-28.36 2.416-41.967.616c-9.96 12.09-25.574 20.358-37.35 26.673c63.92 14.023 115.88.91 167.386-22.896c-9.522-1.817-19.008-3.692-27.994-5.42c31.634-4.422 64.984-3.766 94.705-3.53c4.084-.02 7.213-.453 8.7-.886c14.167-51.072-4.095-97.893-34.294-145.216c-30.263-47.425-72.18-94.107-101.896-143.04c-21.1-17.257-48.6-31.455-77.522-46.175c-20.386 4.25-41.026 9.336-61.443 14.1zm85.385 70.49c-11.678 3.6-23.71 7.425-33.852 10.012c2.527 4.93 3.735 10.664 3.395 16.202c11.028.877 21.082-2.018 28.965-6.356c4.845-2.666 8.74-6.048 11.414-8.96c-3.854-2.735-7.26-6.41-9.923-10.9zm-54.213 14.698c-11.76 1.143-24.59 2.362-35.06 2.236c2.39 4.772 3.78 12.067 8.51 14.84c11.18 1.164 20.6 1.997 29.91-1.746c5.435-3.214 1.818-15.058-3.36-15.33m-34.98 209.332c-17.593 7.233-22.586 15.14-26.813 26.406c-3.998 10.66-6.227 25.076-14.48 41.014c32.29-6.38 69.625-21.23 93.852-40.088c-17.017-5.098-34.553-13.852-52.557-27.332zm9.318 71.385c-18.723 7.237-40.836 16.144-59.696 14.062C143.774 446.68 124.012 474.03 91.762 494h84.68c21.564-29.798 38.067-56.575 40.9-89.035"/>`,crosshair:`<path fill="currentColor" d="M247 32v23.21C143.25 59.8 59.798 143.25 55.21 247H32v18h23.21C59.8 368.75 143.25 452.202 247 456.79V480h18v-23.21C368.75 452.2 452.202 368.75 456.79 265H480v-18h-23.21C452.2 143.25 368.75 59.798 265 55.21V32zm0 41.223V128h18V73.223C359 77.76 434.24 153 438.777 247H384v18h54.777C434.24 359 359 434.24 265 438.777V384h-18v54.777C153 434.24 77.76 359 73.223 265H128v-18H73.223C77.76 153 153 77.76 247 73.223M247 224v23h-23v18h23v23h18v-23h23v-18h-23v-23z"/>`,"monkey-wrench":`<path fill="currentColor" d="M417.972 37.51c-1.67-.02-3.093.17-4.218.544l-20.127 6.71l63.95 63.948l-22.628 22.627l21.212 21.212l27.576-27.578c6.01-6.01 7.04-13.12 4.383-23.152c-2.655-10.033-9.698-21.883-18.933-32.438c-9.235-10.554-20.62-19.874-31.123-25.603c-7.878-4.297-15.083-6.214-20.092-6.27m-63.634 61.3l-45.952 45.95c5.99 1.255 12.28 2.304 18.506 2.534c12.166.45 23.204-1.815 32.397-11.008l6.362-6.363l17.64 17.64l.073.073l4.914 4.914l9.9-9.9l-43.842-43.84zm67.884 45.254l-21.214 21.215l21.212 21.213l21.213-21.214l-21.21-21.214zm-56.57 14.156c-1.773 0-3.545.703-4.95 2.107c-2.808 2.808-2.808 7.09 0 9.9c2.81 2.81 7.09 2.81 9.9 0c2.808-2.81 2.808-7.092 0-9.9c-1.405-1.405-3.177-2.108-4.95-2.108zm-72.32 1.596l-28.09 28.09l93.516 93.513c1.927-.694 5.33-2.472 9.257-5.14c4.036-2.746 8.643-6.35 13.44-10.464c-7.204 2.642-15.128 1.97-21.463-4.366l-33.942-33.94c-16.086-16.088 4.237-42.443 23.043-41.142c1.67.116 3.328.455 4.948 1.034a24.6 24.6 0 0 1-6.066-4.446c-5.053-5.053-7.464-11.816-7.246-18.507c-4.92.785-9.81 1.008-14.502.834c-12.924-.478-24.25-3.404-32.894-5.466zm94.226 17.47a24.6 24.6 0 0 1-4.228 5.668c-7.18 7.18-17.813 9.033-26.78 5.573c1.688.903 3.32 2.09 4.856 3.624l33.94 33.94c6.817 6.816 7.093 15.475 3.722 23.093c8.43-8.698 16.1-17.75 21.014-24.975c2.67-3.925 4.45-7.328 5.144-9.256l-37.668-37.668zM254.3 202.42l-26.195 43.66l4.04 19.296l17.374 3.31l35.523-35.523zm93.024 1.96c-3.75.04-11.022 7.926-8.547 10.4l33.94 33.942c2.83 2.828 12.73-7.07 9.902-9.898l-33.943-33.942c-.353-.353-.817-.508-1.353-.502zm-38.24 52.824l-4.95 4.95c-7.424 7.424-10.522 14.256-11.244 19.304c-.72 5.05.637 8.274 2.758 10.395c2.12 2.12 5.346 3.48 10.395 2.758c5.048-.72 11.88-3.82 19.304-11.244l4.95-4.95zm-95.91 5.4L47.7 428.076a32.62 32.62 0 0 1 21.212 21.216l165.215-165.215l-17.143-3.265l-3.81-18.21zM37.554 444.377c-3.82 0-7.638 1.485-10.605 4.45c-5.934 5.935-5.934 15.28 0 21.214c5.932 5.934 15.28 5.934 21.212 0c5.933-5.933 5.933-15.28 0-21.213c-2.967-2.967-6.788-4.452-10.608-4.452z"/>`,bullets:`<path fill="currentColor" d="m162.322 17.943l-28.316 105.682l18.053 4.838l4.194-15.654l169.764 45.487l11.28-42.088l-169.872-45.105l4.838-18.052l169.87 45.103l4.038-15.066L176.404 37.6l3.97-14.82zM361.336 98.7l-14.453 53.943c53.99 13.97 102.986 20.59 150.95 10.964c-37.1-32.648-82.453-50.034-136.497-64.906zM128.676 145l-41.82 101.104l17.27 7.142l6.216-15.023L272.75 305.4l16.36-39.556l-162.43-67.12l7.142-17.27l162.432 67.118l6.254-15.12l-162.406-67.18l5.843-14.13zm186.818 105.95l-21.344 51.605c51.717 20.872 99.435 33.81 148.24 30.502c-32.538-37.196-75.244-60.332-126.896-82.106zM77.107 266.067l-54.705 94.752l16.186 9.346l8.133-14.086l152.23 87.893l20.472-35.452l-152.435-87.55l9.344-16.183l152.434 87.545l9.117-15.79L85.65 288.647l7.643-13.238l-16.186-9.344zM248.46 395.594l-27.92 48.363c48.526 27.46 94.13 46.532 142.942 49.647c-27.38-41.132-66.678-69.662-115.02-98.01z"/>`,bullseye:`<path fill="currentColor" d="M311.133 257.95a15.074 15.074 0 0 1-12.845 17.026l-147.248 20.61l-21.33 32.522l-82.637 11.57l21.33-32.568l-24.547 3.44c-.278 0-.555.12-.843.165a15 15 0 0 1-2.108.144a15.074 15.074 0 0 1-2.074-30.016c.29 0 .567 0 .855-.078l24.547-3.438l-29.45-25.512l82.582-11.547l29.45 25.51l147.26-20.608a15 15 0 0 1 2.107-.145a15.085 15.085 0 0 1 14.953 12.923zm-36.704-38.546a32.4 32.4 0 0 1 10.847-10.326a23.43 23.43 0 0 1 13.422-3.04a27.9 27.9 0 0 1 13.542 5.047a44.6 44.6 0 0 1 11.924 12.59a66.3 66.3 0 0 1 8.386 19.134a77.5 77.5 0 0 1 2.562 21.995a67.9 67.9 0 0 1-3.494 19.966a46.1 46.1 0 0 1-8.54 15.352a28.16 28.16 0 0 1-12.402 8.552a23.4 23.4 0 0 1-13.765.255a32 32 0 0 1-12.512-7.122a45.5 45.5 0 0 1-5.734-6.2l-32.278 4.514a131 131 0 0 0 7.1 15.973a104.6 104.6 0 0 0 18.656 25.512a69 69 0 0 0 23.893 15.806a48.37 48.37 0 0 0 27.597 2.22a53.43 53.43 0 0 0 26.31-14.876c7.898-7.853 14.42-18.258 19.112-30.514a132 132 0 0 0 8.32-41.995a153.3 153.3 0 0 0-5.48-46.92a128.8 128.8 0 0 0-18.49-39.932c-7.6-10.726-16.417-18.946-25.78-24.403a53 53 0 0 0-27.962-7.62a48.57 48.57 0 0 0-26.278 8.718a69.9 69.9 0 0 0-20.165 21.897a107.5 107.5 0 0 0-11.99 29.516A137 137 0 0 0 237.68 235l31.192-4.37a49.2 49.2 0 0 1 5.557-11.226m198.305-34.984c-10.926-35.274-27.287-64.757-46.842-87.374c-18.557-21.518-39.544-36.26-61.118-44.213c-20.155-7.41-40.564-8.74-59.953-4.248c-18.058 4.204-35.196 13.466-50.603 27.62c-14.42 13.21-26.09 29.626-35.185 47.807a233.2 233.2 0 0 0-19.29 56.57a286 286 0 0 0-5.856 60.674l22.582-3.16a209 209 0 0 1 5.047-40.344a166.3 166.3 0 0 1 15.972-42.926c7.365-13.4 16.716-25.124 27.997-34.087c11.89-9.44 24.88-14.986 38.3-16.64c14.165-1.774 28.773.744 42.938 7.51c14.863 7.1 29.084 18.78 41.485 34.774c12.856 16.572 23.515 37.46 30.66 61.917a225.5 225.5 0 0 1 8.74 74.65c-1.254 24.05-6.4 46.422-14.72 65.656c-8.042 18.58-18.857 33.887-31.824 44.88c-12.313 10.47-26.345 16.915-41.463 18.656a76.23 76.23 0 0 1-41.163-7.1c-12.313-5.722-23.826-14.485-34.03-25.51a162.2 162.2 0 0 1-25.724-37.637a204.6 204.6 0 0 1-14.542-38.578l-22.484 3.106a281 281 0 0 0 19.966 57.823a228.2 228.2 0 0 0 32.168 50.092c12.99 15.186 27.82 27.83 43.914 36.793c17.18 9.574 36.027 15.064 55.705 14.865c21.263-.21 41.44-7.022 59.52-19.778c19.356-13.654 36.005-33.897 48.617-59.432c13.244-26.82 21.697-58.788 24.048-93.64a300.7 300.7 0 0 0-12.856-108.76z"/>`,telescope:`<path fill="currentColor" d="M275.3 19.02c-1 0-1.6.19-1.9.37c-.5.35-1.5 1.93-.9 6.16c.7 4.17 3.4 9.96 8 15.36s10.1 9.2 14.3 10.81c4.4 1.55 6.3 1.04 6.8.69s1.5-1.93.9-6.16c-.7-4.17-3.4-9.96-8-15.36s-10.1-9.2-14.3-10.81c-2.2-.78-3.8-1.04-4.9-1.06M404.4 35.2c-.7.1-1.1.24-1.5.45c-.7.42-1.5 1.25-2.2 3.91c-.7 2.75-.9 6.99-.1 12.13c.5 3.22 1.4 6.85 2.5 10.63a35.08 13.15 58.61 0 1 3.2-8.44a35.08 13.15 58.61 0 1 29.5 23.09a35.08 13.15 58.61 0 1 7 36.83a35.08 13.15 58.61 0 1-8.8-1c2.8 2.7 5.6 5.2 8.2 7c4.2 3.1 8.1 4.8 10.8 5.5c2.7.6 3.8.2 4.5-.2s1.4-1.2 2.2-3.9c.6-2.7.8-7 .1-12.1c-1.5-10.32-6.6-24.17-14.9-37.74c-8.2-13.57-18.2-24.35-26.7-30.41c-4.2-3.05-8.1-4.79-10.8-5.45c-1.3-.29-2.3-.36-3-.3m-146.6 3.98l-10 8.93c-.2.17-.6.3.4 3.65s3.9 8.19 7.5 12.28s8.1 7.46 11.3 8.85c3.2 1.37 3.3.98 3.4.84l10.6-9.49c-5.5-3.2-10.6-7.54-15.1-12.85c-3.4-3.95-6.1-8.05-8.1-12.21m125.5 18.34l-28.5 17.47c-1.8 1.1-2.8 2.36-3.6 4.83s-1 6.16-.5 10.59c1.2 8.87 5.7 20.39 12 30.79s14.5 19.7 21.9 24.8c3.6 2.5 7 3.9 9.6 4.4c2.5.4 4.1.1 5.9-1l28.4-17.4c-10.1-7.9-20-19.3-28.4-33.22c-8.7-14.16-14.4-28.41-16.8-41.26M234.6 65.3l-48.5 49.9l-.2.2c-1.3 1.2-1.4 1.6-1.2 3.2s1.3 4.1 3.1 6.2c1.8 2 4.2 3.4 5.8 3.8s2.1.4 3.6-.9l.2-.2l54.7-42.54c-3.6-2.55-6.8-5.62-9.8-8.98c-3-3.31-5.6-6.89-7.7-10.68m98.9 30.96L214.7 181.1l-.3.2c-15.4 9.4-3 38.2 13 45L169 489l17.6 4l34.3-154.3l63.2 31.5l12.8 121.7l17.9-1.8l-13.1-123.9l44.9-27.9l47.6 143.9l17-5.6l-90-271.8l-16.1 8.3l35.6 107.6l-41.1 25.6l-13-123.6l-17.1 8.8L281.9 349l-57-28.5l21.7-97.4l124.8-64.6c-7.1-5.4-13.5-12.5-19.1-20.4l-45 27.4l-9.4-15.4l45-27.4c-4.4-8.6-7.8-17.6-9.4-26.44m-90.9 18.94l-14.1 10.9l11.7 14.7l14.5-10.4zm-52.4 87.4L74.44 287.5l-.33.2c-4.7 2.8 4.27 17.4 8.94 14.6l.29-.2l128.16-64.5c-10.8-8.3-18.9-21.6-21.3-35M65.44 221.9c-3.46.2-7.08 2.2-9.92 5.1c-2.16 2.2-3.41 4.8-3.65 6.3c-.25 1.4-.3 1.5.82 2.6l.12.1l26.11 25.8l21.98-16.1l-30.59-22.9c-1.07-.5-2.21-.9-3.4-.9z"/>`,"checked-shield":`<path fill="currentColor" d="M48.906 19.656v10.782c0 103.173 10.53 206.07 41.313 289.53c30.78 83.463 82.763 148.094 164.53 170.563l2.188.626l2.25-.5c89.686-19.12 142.322-84.028 171.187-168.344S465.78 133.657 465.78 30.438v-10.78l-10.655 1.53C323.26 39.954 191.452 40 59.595 21.188l-10.69-1.53zM67.75 41.03c63.242 8.536 126.495 12.792 189.75 12.782v184.532h174.78c-4.905 27.572-11.31 53.747-19.592 77.937c-27.348 79.884-73.757 137.33-155.157 155.564c-.008-.003-.02.003-.03 0v-233.5H86.53c-12.87-60.99-18.277-128.81-18.78-197.313z"/>`,dodging:`<path fill="currentColor" d="M396.082 17.326c-.166-.025-1.922.108-4.977.108c-21.975 0-42.158 18.904-49.437 46.595l75.713 12.61l-78.526 13.085c.564 16.248 5.55 30.99 13.062 42.367l54.39 9.603l-41.277 7.29l.484.607l-15.91 2.47c-15.262 2.366-25.866 9.63-34.46 21.165c-2.534 3.4-4.848 7.198-6.962 11.328l90.798 13.2l-100.976 14.684a198 198 0 0 0-1.627 6.874c-1.662 7.613-2.953 15.622-3.982 23.854l115.275 14.107l-117.81 14.418c-.525 9.083-.84 18.236-1.022 27.31l114.07 16.407l-113.304 16.3h40.826l2.144 32.532l82.026 11.38l-80.54 11.173l2.512 38.14l75.582 10.897l-74.158 10.69l2.938 44.59h96.306l11.875-159.403h43.983c-.228-36.033-1.914-77.32-10.137-111.194c-4.462-18.384-10.84-34.42-19.314-46.063c-8.472-11.642-18.583-18.958-32.248-21.53l-15.59-2.933l10.124-12.213c10.435-12.587 17.49-30.688 17.49-51.127c0-37.056-22.084-66.04-47.127-69.295l-.106-.013l-.108-.016zm-53.535 5.055L16.785 45.968l304.93 22.082c3.073-17.672 10.43-33.57 20.832-45.67zm-22.402 62.114L16.783 106.46l312.28 22.612c-5.686-12.618-8.96-27.047-8.96-42.422c0-.722.027-1.437.042-2.156zm-2.612 60.688L16.783 166.96l269.96 19.546c3.583-8.906 7.975-17.144 13.415-24.445c4.868-6.532 10.676-12.254 17.375-16.878m-37.79 63.228l-262.96 19.04L273.19 246.02c1.18-10.497 2.77-20.808 4.927-30.69q.764-3.494 1.625-6.918zm-8.327 57.803L16.783 284.65l253.225 18.336c.18-12.057.585-24.438 1.408-36.773zm-1.562 60.605l-253.07 18.325l297.22 21.52l-1.072-16.267H269.86v-9.343c0-4.62-.01-9.38-.006-14.235m45.294 57.22L16.783 405.64l301.227 21.81l-2.862-43.413zm3.97 60.202L16.782 466.13l305.233 22.102l-2.9-43.992z"/>`,run:`<path fill="currentColor" d="M372.97 24.938c-8.67.168-17.816 3.644-26.69 10.28c-12.618 9.44-24.074 25.203-30.5 44.844c-6.424 19.642-6.48 39.12-1.874 54.157c4.608 15.036 13.375 25.225 24.97 29c11.593 3.772 24.724.72 37.343-8.72c12.618-9.44 24.074-25.234 30.5-44.875c6.424-19.642 6.512-39.12 1.905-54.156c-4.607-15.038-13.404-25.196-25-28.97a32 32 0 0 0-8.938-1.563c-.573-.018-1.14-.01-1.718 0zm-155.69 69.78c-21.696.024-43.394 2.203-65.093 7.094c-24.91 29.824-43.848 60.255-52.875 98.47l37.376 17.812c8.273-30.735 21.485-53.817 43.375-77c22.706-7.844 45.418-6.237 68.125 1.5c-74.24 65.137-51.17 120.676-80.344 226.47c-42.653 17.867-85.098 20.53-123.25-.002L23 415.625c59.418 27.09 125.736 29.818 190.844 0c20.368-43.443 27.214-88.603 25-132.906C295.31 354.663 323.11 398.2 338.78 498.56h57.94c-3.12-14.706-6.21-28.394-9.345-41.218c-22.522-92.133-47.263-139.63-100.22-198.406c9.695-36.13 22.143-59.665 52.44-74.282c11.167 19.767 29.982 36.682 51.092 48.906l97.375 1.563l.47-41.03L402 191.968c-8.05-5.556-14.925-11.73-20.75-18.314c-14.886 9.08-32.024 12.563-48.156 7.313c-18.422-5.997-31.143-21.962-37.063-41.282c-3.482-11.37-4.742-24.05-3.686-37.25c-25.017-4.884-50.047-7.746-75.063-7.72z"/>`,wheat:`<path fill="currentColor" d="M98.344 16.688C79.692 43.785 68.498 69.01 65.5 89.56l23.938 39.157l28.624-33.47c.868-21.213-5.49-48.677-19.718-78.563zM472.5 19.625C444.04 36.055 423.112 54 411.562 71.25l4.75 45.688L456.563 99c9.89-18.777 15.938-46.29 15.938-79.375zm-91.75 27.28c-10.153 21.036-16.8 40.84-20.156 58.314l18.375 57.686l19.78-34.25l-6.5-62.22h.03a277 277 0 0 0-11.53-19.53zM27.25 80.782c-.125 23.364 2.393 44.102 6.875 61.314L75.5 186.25l3.125-39.406L46 93.47l.03-.032a280 280 0 0 0-18.78-12.657zm132.844 10.532c-8.415 3.504-16.29 7.213-23.594 11.094l-39.25 45.97l-3.094 39.374l50.438-39.094c6.712-15.904 12.09-35.263 15.5-57.344m177.22 21.626c-24.024 58.09-16.16 97.86 7.873 108.5l21.157-36.625l-19.594-61.438a274 274 0 0 0-9.438-10.438zm146.03.218c-4.55-.028-8.97.084-13.28.28L414.935 138l-19.78 34.28l62.343-13.655c12.897-11.47 26.09-26.626 38.656-45.094c-4.358-.216-8.64-.348-12.812-.374zm-226.094 8.72c-23.24 23.238-38.832 46.003-45.53 65.655l16.436 42.907l34.22-27.75c4.695-20.704 3.436-48.856-5.126-80.812M16.406 159.06c3.28 62.77 27.482 95.31 53.75 94.594l3.344-42.22l-44.063-47a279 279 0 0 0-13.03-5.374zm143.22 11.375a272 272 0 0 0-18.5 4.563l-48.97 37.938l-3.312 41.75c26.492 7.51 57.16-20.567 70.78-84.25zm16.06 1.563c-4.36 22.935-5.65 43.762-4.374 61.5l32.688 51l10.22-38.188l-22.407-58.437h.03a277 277 0 0 0-16.155-15.875zm267.408 8.938l-60.563 13.218l-20.936 36.25c20.682 18.195 60.438 6.035 100.125-45.625a275 275 0 0 0-18.626-3.843m-138.688 25.53c-8.912 1.92-17.304 4.16-25.187 6.657l-46.97 38.03l-10.22 38.19l56.69-29.283c9.493-14.424 18.323-32.49 25.686-53.593zm155.125 25.063c-25.85 20.324-44.046 41.06-53.03 59.782l11.22 44.532l37.28-23.47c7.126-19.99 9.236-48.088 4.53-80.843zm-123.342 8.595c-34.435 77.573-59.394 159.06-62.97 253.03h18.72c3.558-90.792 27.573-169.428 61.312-245.436l-17.063-7.595zm-185.375 6.906c-8.173 62.347 9.714 98.713 35.687 102.75l10.97-40.874l-34.814-54.25a279 279 0 0 0-11.844-7.625zm221.75 24.532c-7.053 22.243-10.817 42.77-11.657 60.532l26.406 54.594L402 349.967l-15.28-60.687h.06c-4.3-5.848-9.033-11.76-14.217-17.717zm-302.47 1.532c-8.664 74.584-8.13 147.835 12.188 220.062h19.44c-20.877-70.772-21.764-143.02-13.064-217.906l-18.562-2.156zm219.47 11.094c-6.613.16-12.953.54-19.032 1.125L215.5 313.78l-10.844 40.408c24.69 12.23 59.938-9.82 84.906-70zm206.718 36.937c-9.072.844-17.664 2.052-25.78 3.594l-51.156 32.217l-14.688 36.657l59.75-22.313c11.14-13.193 22.055-30.075 31.875-50.155zm-157.31 22c-15.528 60.938-2.096 99.19 23.217 106.28l15.72-39.28l-28.094-58.03c-3.43-3-7.053-5.985-10.844-8.97zM183.25 368.72c-12.674 41.233-22.26 82.547-26.844 124.436h18.813c4.507-39.722 13.69-79.23 25.905-118.97l-17.875-5.467zm270 26.655l-58 21.688l-15.563 38.875c23.056 15.098 60.673-2.606 92.625-59.407a273 273 0 0 0-19.062-1.155zM356.5 469.03c-1.874 7.713-3.185 15.757-3.656 24.126h18.687c.45-6.686 1.55-13.206 3.126-19.687l-18.156-4.44z"/>`,magnet:`<path fill="currentColor" d="M146.063 25.656c-30.86.074-60.556 12.052-85.094 36.313C3.285 119 12.986 194.422 63.905 245.343c12.042 12.04 47.124 35.39 78.75 55.437l36.938-36.967c-23.064-18.33-46.265-37.235-54.375-45.344c-38.193-38.193-42.604-75.96-13.44-105.126c29.167-29.166 66.482-24.61 105.126 14.03c8.09 8.09 26.932 31.048 45.22 53.907l37.03-37.03c-20.045-31.623-43.335-66.74-55.375-78.78c-30.685-26.483-64.868-39.892-97.718-39.814zM309.375 160.47L273.845 196c13.103 16.54 24.525 31.2 29.5 37.656l31.53-31.53s-10.95-18.314-25.5-41.657zm54.125 33.124c-31.963 73.943-90.175 135.65-167.313 169.22c96.67-10.858 166.86-86.763 167.313-169.22m58.438 0C378.812 293.36 300.23 376.616 196.155 421.906c130.426-14.648 225.167-117.06 225.78-228.312zm72.53 0C437.49 325.414 333.7 435.407 196.19 495.25c172.33-19.356 297.47-154.66 298.28-301.656zM194.345 275.5l-35.438 35.438c23.348 14.552 41.656 25.5 41.656 25.5l31.532-31.532a4741 4741 0 0 1-37.75-29.406"/>`,brain:`<path fill="currentColor" d="M241.063 54.406a294 294 0 0 0-12.313.282c-8.814 1.567-12.884 5.426-15.094 9.843c-2.435 4.87-2.34 11.423.375 17.25c2.717 5.83 7.7 10.596 14.657 12.376c6.958 1.78 16.536.86 29.125-7.187l10.063 15.75c-15.818 10.11-31.124 12.777-43.813 9.53c-12.688-3.247-22.103-12.123-26.968-22.563c-4.584-9.836-5.426-21.376-1.03-31.624c-42.917 6.94-81.777 23.398-111.626 46.562c-9.81 10.688-10.77 23.11-6.47 31.594c4.83 9.526 16.21 16.48 38.97 9.28l5.656 17.813c-28.58 9.04-52.137-.588-61.28-18.625c-2.23-4.397-3.592-9.156-4.127-14.063c-4.814 5.712-9.16 11.658-13 17.844l.126.06c-8.614 19.616-8.81 33.203-5.376 42.032c3.436 8.83 10.635 14.44 21.72 17.532c22.168 6.18 58.065-1.277 83.343-20.156c10.82-8.08 21.077-27.677 21.97-42.875c.445-7.6-1.165-13.604-4.345-17.438s-8.272-6.703-18.813-6.594l-.187-18.686c14.487-.15 26.25 4.754 33.375 13.344c7.124 8.59 9.26 19.652 8.625 30.468c-1.27 21.633-12.595 44.172-29.438 56.75c-29.876 22.314-69.336 31.606-99.53 23.188c-13.988-3.9-26.37-12.386-32.75-25.53c-9.546 45.446 4.323 87.66 30.718 116.874c3.45 3.82 7.122 7.43 10.97 10.78c-2.754-7.887-4.016-16.1-3.72-24.093c.53-14.325 6.082-28.346 17.22-38.03c9.134-7.946 21.752-12.53 36.843-12.5c1.006 0 2.034.018 3.062.06c2.35.1 4.763.304 7.22.626l-2.44 18.532c-15.588-2.048-25.705 1.522-32.436 7.375c-6.73 5.854-10.443 14.614-10.813 24.625c-.74 20.024 12.07 43.406 39.69 50.188l-.032.188c27.192 5.19 57.536.372 88-18.22c.018-.012.043-.017.062-.03c6.34-4.45 9.755-8.808 11.438-12.563c1.985-4.432 1.943-8.292.53-12.438c-2.824-8.29-12.94-16.812-22.218-19.187c-15.002-3.84-24.532 1.436-29 7.72c-4.468 6.28-4.74 12.45 2.156 17.81l-11.47 14.75c-14.187-11.033-15.092-30.487-5.905-43.405c6.892-9.688 18.985-16.326 33.564-16.75a47 47 0 0 1 1.844-.03c4.306.03 8.79.622 13.437 1.81c15.505 3.97 29.84 15.277 35.28 31.25a36.2 36.2 0 0 1 1.876 13.314c16.71-8.538 34.332-16.12 52.282-21.814c30.156-13.78 43.23-37.938 42.72-58.28c-.515-20.493-13.187-37.74-42.376-40.626l1.844-18.594c36.666 3.626 58.462 29.848 59.188 58.75c.422 16.84-5.754 34.363-18.188 49.28c16.072-1.8 32.044-1.495 47.53 1.627c-3.152-6.472-4.68-13.478-4.467-20.438c.677-22.036 19.42-42.593 48.875-42.906a66 66 0 0 1 6.03.218l-1.5 18.625c-24.927-1.998-34.3 11.086-34.718 24.656c-.412 13.42 8.545 28.442 34.22 30.436c28.3.25 48.588-15.098 58.53-37.906c13.31-30.536 6.997-76.317-34.844-118.188c-.792-.793-1.578-1.593-2.375-2.375a40.4 40.4 0 0 1-2.842 10.844c-7.25 17.39-24.233 29.128-41.875 32.407c-24.335 4.522-44.29-5.347-53.5-20.406c-9.21-15.057-6.792-36.35 9.78-47.56l10.47 15.5c-8.913 6.028-9.28 14.19-4.313 22.31c4.967 8.122 16.17 15.156 34.156 11.814c11.306-2.102 23.896-11.33 28.03-21.25c2.07-4.96 2.47-9.862.408-15.47c-1.675-4.555-5.187-9.764-11.72-15.25l-.187-.155c-27.316-20.587-56.338-35.393-85.75-45.157c.018.032.045.06.063.093c6.684 12.22 7.18 26.082 3.063 38.344c-8.233 24.525-34.07 43.848-66.032 42.78c-6.948-.23-13.56 3.12-19.186 9.657c-5.627 6.537-9.735 16.113-10.688 26.313c-1.905 20.4 6.923 42.886 41.344 54L277 258.28c-41.083-13.264-56.83-45.546-54.22-73.5c1.307-13.975 6.706-26.962 15.157-36.78s20.475-16.603 33.97-16.156c24.04.802 42.323-14.084 47.687-30.063c2.682-7.988 2.335-15.937-1.75-23.405c-3.968-7.252-11.83-14.423-25.906-19.656a292.6 292.6 0 0 0-50.875-4.314M342.28 306.344c-41.915 3.41-87.366 23.4-125.28 46.562c-55.98 34.198-114.89 26.733-156.688-4.28c16.444 58.844 74.712 70.788 135.5 55.905c6.083-2.285 12.06-6.538 17.157-12.03c7.057-7.607 12.17-17.47 13.78-25.625l18.344 3.625c-2.445 12.383-9.078 24.666-18.406 34.72c-8.95 9.645-20.61 17.35-34.094 19.374c-6.766 15.07-12.334 29.68-14.594 39.906c-3.55 16.06 14.206 22.225 22.156 6.03c19.022-38.743 45.87-73.23 79.406-102.967c26.064-17.153 48.406-38.303 62.72-61.22z"/>`,"heavy-bullets":`<path fill="currentColor" d="M96 36.61L41.21 173.6c.26.6.84 1.4 2.15 2.5c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zm160 0L201.2 173.6c.3.6.9 1.3 2.2 2.5c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zm160 0L361.2 173.6c.3.6.9 1.3 2.2 2.5c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zM41 195.7v17c0 1 .2 1.8 2.36 3.7c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5c-16.75 0-33.42-2-46.85-6.5c-2.87-.9-5.59-2-8.15-3.2m160 0v17c0 1 .2 1.8 2.4 3.7c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2m160 0v17c0 1 .2 1.8 2.4 3.7c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2M41 236v158.3l17.06 34.1l-16.71 33.4c.3.6.87 1.3 2.01 2.3c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5c-16.75 0-33.42-2-46.85-6.5c-2.87-.9-5.59-2-8.15-3.2m160 0v158.3l17.1 34.1l-16.8 33.4c.4.6.9 1.3 2.1 2.3c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2m160 0v158.3l17.1 34.1l-16.8 33.4c.4.6.9 1.3 2.1 2.3c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2"/>`,"arrow-cluster":`<path fill="currentColor" d="m257.313 15.688l-50.375 87.53l28.156-8.53l22.28-38.72l22.407 38.782l28.126 8.47zm-138.938 77.75l18.5 99.28l14.156-22.093L141.595 120l48.97 17.313l23.124-10.157l-95.313-33.72zm278.72 0l-95.314 33.718l23.876 10.5L375.562 120l-9.812 52.688l12.844 20.03l18.5-99.28zm-139.72 2.03l-9.344 2.844v104.47l9.69 11.343l9-10.5V98.28l-9.345-2.81zm81.22 52.032l-54.345 63.688l.344.28l-14.563 17l12.033 14.063l71.093-83.343l-4.75-7.375zm-161.25.53l-8.595 3.782l-5.47 8.532l255.5 299.469L433 447.688l-8.094-9.47l22.688-10.03l11.47-5.063l-8.158-9.53l-44.125-51.783l-2.31-2.718l-3.564-.47l-49.562-6.655l-174-203.94zm56.06 123.22l-62.218 72.688l-.125-.094l-6.625 7.75l-49.718 6.687l-3.564.47l-2.312 2.72l-44.28 51.936l-8.158 9.563l11.5 5.06l22.75 10.064l-8.187 9.594l14.218 12.156L245.594 285.28l-12.188-14.03zm24.376 28.125l-9.75 11.28v178.75h18.69v-15.092l24.874 7.437l12.03 3.594v-87l-2.374-2.656l-34.53-38.47v-47.5zm-111.5 73.5l-42.936 50.375L86.906 416l33.844-39.688l25.53-3.437zm223.22.375l25.406 3.438l33.656 39.468l-16.312 7.22zm-140.03 4.375l-16.064 18.094l-2.344 2.655v87.031l12.063-3.656l6.344-1.906v-102.22zm37.25 7.563l18.217 20.312v54.75l-18.218-5.438v-69.625zm-87.75 5.406l-64.564 74.687l3.5 5.44l6.813 10.592l8.155-9.593l44.28-51.94l2.314-2.686l-.064-3.563l-.437-22.936zm157.905.156l-.438 22.97l-.093 3.53l2.312 2.72l44.125 51.75l8.19 9.592l6.78-10.625l3.53-5.5z"/>`,"armor-punch":`<path fill="currentColor" d="M133.3 20c20.4 39.94 50.2 88.8 47 132c20.4 8.9 40.4 18.5 59.5 28.6c3.1-23.6 2.8-48.5 0-73.8c-29.9-35.27-69.1-68.47-106.5-86.8M27.4 22.65c16.94 24.76 29.56 53.6 27.64 82.45c35.91 11.4 72.26 24.5 107.56 39.3c-1.8-29.8-14.3-56.26-26.3-80.38c-34-19.23-74.17-32.04-108.9-41.37m385 22.24c23.1 43.88 38.9 95.21 35.3 116.61c-10.1-14.6-28.1-52.3-88.4-68.53c41 41.13 68 115.63 60.8 137.43c-14.9-36.5-38.9-55.1-80.5-71c18.7 24.4 31.5 56.4 36.3 87.9c29.3 17.4 55.2 37.4 78.1 57.5c9.6-.8 18.8 7.4 21.9 14.6c2.8 7.1 3.4 15.4 1.6 24.3c-2.8 9.1-6.6 17.4-12.5 23.3c-5.4 23.8-10.9 42.6-21.2 61.1L385.5 443c-2.3 33.3-63.6 21.5-81.4 10.1c-22.9-14.7-61-49.7-56.6-81.1c-29.4-3.5-59.1-13.6-82.7-29.2c18.8 40.4 39.1 62.9 76.6 75.2c-21.2 8.8-97.5-12.8-141.3-50.7c20.3 59 59.2 74.2 74.7 83.2c-21.2 5.1-73.6-6.9-119.06-26.8C161.7 537.2 482.3 475 482.3 475s54.9-329.2-69.9-430.11m-157 41.93c5.2 34.68 6.5 69.68 1.1 102.88c30 18.6 43.7 26.8 64.2 41c-10.5-69.3-35.5-104.8-65.3-143.88M17.65 112.7C40.39 170 40.22 219.2 47.8 268.9c55.5 14.3 112.7 42.4 161.6 67.5c13.5-41.5 39.3-82.1 61.5-117.2c-73.2-45-166.1-80.9-253.25-106.5m59.1 39.8c24.35 25.8 45.45 54.1 49.75 84.2c-10.9 19.5-41.55 24.1-58.75 24.6l-.34-18c13.41-1.3 30.86-.1 40.29-10.5c-3.8-22.3-18.02-44.6-42.95-66.9zm103.95 43.9c19.5 19.1 28.8 42.1 32.6 66c-10.8 23.7-42.9 29-59.2 27.4l2-17.8c22 2.5 34.1-4 38.5-11.8c-3.4-18.6-7.4-34.5-25.7-50.2zm105.4 32.5c-22.7 36-48.2 76.8-60.5 115.8c8.4 4.2 16.5 8.4 24.2 12.4c9.1-41.4 37.3-77.5 61.5-110.6c-8-6-16.4-11.9-25.2-17.6m48 16.5c-26.7 38-58.8 77.1-67.1 118.2l42.3 3c11.5-18.3 27.8-21 47.6-23.1c3.8 9.5 26.5 26.9 34.2 31.4c4.9-2.1 9.5-5 14.6-8.3c7.6 14.7 20.1 26.1 30.6 36.1c3.7-8.8 6.5-18.2 8.7-27.8c-7.9-.7-15.8-8.7-18.4-14.6c-2.9-7.1-3.4-15.5-1.6-24.3c2.6-8.5 6.3-16.9 11.6-22.4c-29.3-25.1-63-49.3-102.5-68.2m115.2 80.1c-2.7 2.8-5.3 7.4-6.5 13.1c-.5 4.7-1.9 17.1 4.8 18.5c6.8-1.5 10.7-10 12.1-16c1.2-5.7.6-10.8-.7-14.2c-2.7-5.9-6.4-4.5-9.7-1.4m-98.9 38.8c-10 .2-21.6 3.4-23.4 11.5c5.2 18.4 27 29.4 40 39.8c.2-9.6 1-20.6 6.3-30.7c-8.7-6.3-16-13.7-22.9-20.6m-83.1 17.4c5.6 14.7 14 25.4 24.5 38.5c13.8-3.3 21.3-10.7 27.8-18.5c-5.6-6.1-10-11.5-14.1-17.3zm132.4 9.1c-3.3 1.5-6.9 2.8-10.8 3.7c-3.1 7.8-3 18.6-3.8 30l37.4-9.6c-7.9-7.1-16.6-14.8-22.8-24.1m-68.2 24.5c-5.9 6.6-13.8 13.9-25 18.8c12.8 11.4 64 15.7 59.6 5.9c-13.6-8-25.3-15.8-34.6-24.7"/>`,"wooden-crate":`<path fill="currentColor" d="m37.727 25l78 78h280.546l78-78zM25 37.727v436.546l78-78V115.727zm462 0l-78 78v280.546l78 78zM79.957 40a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M432 40.793a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M112 72a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m287.45 0a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m63.42 0a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M48 73.047a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M79.395 104a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m352.605.2a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M121 121v193.273l53.7-53.7L174.065 121zm71.064 0l.555 121.654l54.38-54.38V121h-54.936zM265 121v49.273L314.273 121zm74.727 0L121 339.727V391h51.273L391 172.273V121zM391 197.727l-53.023 53.023V391H391zm-71.023 71.023L265 323.727V391h54.977zM247 341.727L197.727 391H247zM77.97 392a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m354.03.658a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M115.727 409l-78 78h436.546l-78-78zM48 423.752a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m64 .8a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m288 .712a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m64 4.74a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8M432 456a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m-352 2.56a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8"/>`,speaker:`<path fill="currentColor" d="m275.5 96l-96 96h-96v128h96l96 96zm51.46 27.668l-4.66 17.387c52.066 13.95 88.2 61.04 88.2 114.945s-36.134 100.994-88.2 114.945l4.66 17.387C386.81 372.295 428.5 317.962 428.5 256c0-61.963-41.69-116.295-101.54-132.332m-12.425 46.365l-4.658 17.387C340.96 195.748 362.5 223.822 362.5 256s-21.54 60.252-52.623 68.58l4.658 17.387C353.402 331.552 380.5 296.237 380.5 256s-27.098-75.552-65.965-85.967m-12.424 46.363l-4.657 17.387C307.55 236.49 314.5 245.547 314.5 256s-6.95 19.51-17.047 22.217l4.658 17.387c17.884-4.792 30.39-21.09 30.39-39.604s-12.506-34.812-30.39-39.604"/>`,"speaker-off":`<path fill="currentColor" d="m275.5 96l-96 96h-96v128h96l96 96zm50.863 89.637l-12.726 12.726L371.273 256l-57.636 57.637l12.726 12.726L384 268.727l57.637 57.636l12.726-12.726L396.727 256l57.636-57.637l-12.726-12.726L384 243.273z"/>`,"pause-button":`<path fill="currentColor" d="M120.16 45A20.16 20.16 0 0 0 100 65.16v381.68A20.16 20.16 0 0 0 120.16 467h65.68A20.16 20.16 0 0 0 206 446.84V65.16A20.16 20.16 0 0 0 185.84 45zm206 0A20.16 20.16 0 0 0 306 65.16v381.68A20.16 20.16 0 0 0 326.16 467h65.68A20.16 20.16 0 0 0 412 446.84V65.16A20.16 20.16 0 0 0 391.84 45z"/>`,"skull-crossed-bones":`<path fill="currentColor" d="M425.344 22.22c-9.027.085-18.7 5.826-24.344 19.405c-11.143 26.803-31.93 59.156-58.563 93.47a141.2 141.2 0 0 1 27.5 30.31c35.1-26.57 68.882-46.81 98.125-56.75c44.6-15.16 12.02-69.72-35.343-35.343c26.91-27.842 11.107-51.27-7.376-51.093zm-341.22.03c-18.5.378-37.604 23.962-16.343 49.875C31.523 38.635-.802 85.48 37.095 102.813c28.085 12.844 62.54 35.66 99.062 64.343c8.125-12.5 18.207-23.61 29.78-32.937c-26.782-35.743-48.44-69.835-61.78-98.47c-4.515-9.69-12.22-13.66-20.03-13.5zm169.5 99.688c-67.104 0-121.31 54.21-121.31 121.312c0 44.676 24.04 83.613 59.905 104.656v56.406h18.718v-47.468a120 120 0 0 0 16.093 4.78v42.688h18.69v-40.03a124 124 0 0 0 15.749 0v40.03h18.686v-42.687a121 121 0 0 0 16.094-4.78v47.467h18.688V347.97c35.92-21.03 60-60.003 60-104.72c0-67.105-54.208-121.313-121.313-121.313zm-66.874 88.218c19.88 0 36 16.12 36 36s-16.12 36-36 36s-36-16.12-36-36s16.12-36 36-36m133.563 0c19.878 0 36 16.12 36 36s-16.122 36-36 36c-19.88 0-36-16.12-36-36s16.12-36 36-36m-66.72 52.344l29.938 48.188h-59.874l29.938-48.188zm-107.28 70.563c-40.263 32.472-78.546 58.41-109.22 72.437c-37.896 17.334-5.57 64.146 30.688 30.656c-30.237 36.854 21.167 69.05 36.376 36.406c15.072-32.352 40.727-71.7 72.438-112.5a141 141 0 0 1-30.28-27zm213.156 1.718a141 141 0 0 1-27.908 24.69c31.846 39.39 56.82 76.862 69.438 107.217c17.203 41.383 71.774 9.722 31.72-31.718c47.363 34.376 79.94-20.185 35.342-35.345c-32.146-10.926-69.758-34.3-108.593-64.844z"/>`,padlock:`<path fill="currentColor" d="M254.28 17.313c-81.048 0-146.624 65.484-146.624 146.406V236h49.594v-69.094c0-53.658 43.47-97.187 97.03-97.187c53.563 0 97.032 44.744 97.032 97.186V236h49.594v-72.28c0-78.856-65.717-146.407-146.625-146.407zM85.157 254.688c-14.61 22.827-22.844 49.148-22.844 76.78c0 88.358 84.97 161.5 191.97 161.5c106.998 0 191.968-73.142 191.968-161.5c0-27.635-8.26-53.95-22.875-76.78H85.155zM254 278.625c22.34 0 40.875 17.94 40.875 40.28c0 16.756-10.6 31.23-25.125 37.376l32.72 98.126h-96.376l32.125-98.125c-14.526-6.145-24.532-20.62-24.532-37.374c0-22.338 17.972-40.28 40.312-40.28z"/>`,"padlock-open":`<path fill="currentColor" d="M402.6 164.6c0-78.92-65.7-146.47-146.6-146.47c-81.1 0-146.6 65.49-146.6 146.47v72.3H159v-69.1c0-53.7 43.4-97.26 97-97.26c53.5 0 97 41.66 97 94.06zm-315.7 91C72.2 278.4 64 304.7 64 332.4c0 88.3 85 161.5 192 161.5s192-73.2 192-161.5c0-27.7-8.3-54-22.9-76.8zm168.8 23.9c22.3 0 40.9 18 40.9 40.3c0 16.8-10.6 31.2-25.1 37.3l32.7 98.2h-96.4l32.1-98.2c-14.5-6.1-24.5-20.6-24.5-37.3c0-22.3 18-40.3 40.3-40.3"/>`,"perspective-dice-six-faces-random":`<path fill="currentColor" d="M255.76 44.764c-6.176 0-12.353 1.384-17.137 4.152L85.87 137.276c-9.57 5.536-9.57 14.29 0 19.826l152.753 88.36c9.57 5.536 24.703 5.536 34.272 0l152.753-88.36c9.57-5.535 9.57-14.29 0-19.825l-152.753-88.36c-4.785-2.77-10.96-4.153-17.135-4.153m-.824 53.11q13.52.146 24.31 6.192q7.38 4.136 9.666 9.438q2.21 5.261.26 13.865l-1.6 5.706q-1.59 6.125-.66 8.81q.854 2.645 4.242 4.544l3.39 1.898l-33.235 18.62l-3.693-2.067q-6.176-3.459-7.883-7.82q-1.782-4.402.594-14.005l1.524-5.748q1.33-5.135.26-8.418q-.98-3.336-4.444-5.277q-5.273-2.954-12.63-2.123q-7.433.79-15.35 5.225q-7.457 4.178-13.55 10.46q-6.167 6.243-10.587 14.288L171.9 138.21q7.977-8.01 15.676-14.013q7.7-6 16.262-10.8q22.464-12.586 41.78-14.967a69 69 0 0 1 9.32-.557zm50.757 56.7l26.815 15.024l-33.235 18.62l-26.816-15.023l33.236-18.62zM75.67 173.84c-5.753-.155-9.664 4.336-9.664 12.28v157.696c0 11.052 7.57 24.163 17.14 29.69l146.93 84.848c9.57 5.526 17.14 1.156 17.14-9.895V290.76c0-11.052-7.57-24.16-17.14-29.688l-146.93-84.847c-2.69-1.555-5.225-2.327-7.476-2.387zm360.773.002c-2.25.06-4.783.83-7.474 2.385l-146.935 84.847c-9.57 5.527-17.14 18.638-17.14 29.69v157.7c0 11.05 7.57 15.418 17.14 9.89L428.97 373.51c9.57-5.527 17.137-18.636 17.137-29.688v-157.7c0-7.942-3.91-12.432-9.664-12.278zm-321.545 63.752q9.83 2.05 17.954 5.013a99.6 99.6 0 0 1 15.68 7.325q19.82 11.445 30.218 26.082q10.398 14.55 10.398 31.04q0 8.46-3.168 13.364q-3.169 4.818-10.804 8.094l-5.2 1.92q-5.524 2.163-7.23 4.46q-1.705 2.207-1.705 6.092v3.885l-29.325-16.933v-4.23q-.001-7.08 2.68-10.97q2.681-3.977 11.292-7.467l5.2-2.006q4.63-1.815 6.742-4.567q2.191-2.704 2.192-6.676q0-6.041-3.9-11.66q-3.899-5.705-10.885-9.74q-6.58-3.798-14.217-5.272q-7.636-1.56-15.922-.645v-27.11zm269.54 8.607q2.282 0 4.232.493q10.398 2.543 10.398 19.034q0 8.46-3.168 17.023q-3.168 8.476-10.804 20.568l-5.2 7.924q-5.524 8.542-7.23 12.807q-1.705 4.178-1.705 8.063v3.885l-29.325 16.932v-4.23q0-7.08 2.68-14.067q2.683-7.073 11.292-20.504l5.2-8.01q4.63-7.164 6.742-12.354q2.191-5.238 2.192-9.21q0-6.042-3.898-7.158q-3.9-1.201-10.887 2.83q-6.58 3.801-14.215 11.145q-7.635 7.259-15.922 17.74v-27.11q9.83-9.3 17.95-15.718q8.126-6.417 15.68-10.777q16.106-9.3 25.99-9.307zm-252.723 94.515l29.326 16.93v30.736l-29.325-16.93v-30.735zm239.246 8.06v30.735l-29.325 16.93v-30.733l29.326-16.932z"/>`,"crossed-swords":`<path fill="currentColor" d="M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75l.063-.062c21.827 21.93 44.04 43.923 66.405 66.25c-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53l68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938l-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593c-43.852-43.8-86.462-85.842-130.125-125.47c-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562l56.81-56.812l13.22 13.187l-56.438 56.44l24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53a403 403 0 0 1-13.405 13.032L148.875 153.53zm-76.69 113.28l-28.5 28.532l68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717l28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313c17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655l-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844l-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594c-15.068-18.587-28.38-38.758-39.5-60.625z"/>`,"musical-notes":`<path fill="currentColor" d="M98.05 18.54c-11.46-.08-23.59 1.28-36.08 3.99L130.1 261.1c-14.2-5.1-31.18-6.2-48.09-3.2c-39.17 6.9-67.15 33.8-62.52 59.8c4.64 26.1 40.14 41.7 79.33 34.7c39.08-6.9 67.08-33.7 62.38-59.8c-22.1-80.8-44.4-163-66.39-244.21c50.69 3.59 72.59 31.58 90.59 60.31c-.5-62.33-37.7-89.81-87.35-90.16m310.65 30.7c-13.9.1-28.8 2.59-44.1 7.22l87.1 232.44c-14.6-3.9-31.6-3.7-48.3.7c-38.4 10-64.2 39-57.5 64.6c6.7 25.7 43.4 38.3 81.8 28.2c38.5-10 64.2-39 57.5-64.6c-28.6-78.8-57.3-158.9-85.8-238.2c50.8-.5 74.9 25.7 95.2 52.9c-5.2-58.55-40.4-83.61-85.9-83.26M258.4 163.5l1.8 248.1c-12.3-8.6-28.4-14.3-45.6-15.9c-39.4-3.8-73.7 14.5-76.2 41c-2.5 26.3 27.7 50.8 67.1 54.5c39.7 3.9 73.7-14.5 76.3-40.9c.2-83.8.8-168.9 1.3-253.1c47.9 17 61.6 49.8 71.2 82.4c19.9-74.1-27.9-112.3-95.9-116.1"/>`,fire:`<path fill="currentColor" d="M256 16c-52.5 252.632-210 277.845 0 454.688C466 293.845 308.5 268.63 256 16M124.75 167.407C98.5 243.197 46 294.117 46 369.907S151 496 229.75 496c-157.5-126.317-105-202.278-105-328.593m262.5 0c0 126.317 52.5 202.278-105 328.593C361 496 466 445.696 466 369.907c0-75.79-52.5-126.71-78.75-202.5"/>`},d7=e=>`<svg class="ic" viewBox="0 0 512 512">${u7[e]}</svg>`,f7=e=>document.querySelector(`#${e}`),p7=f7(`top`),m7=f7(`mine`),h7=f7(`panel`),g7=f7(`tools`),_7=f7(`banner`),v7=f7(`team`),y7=``,b7=``,x7=!new URLSearchParams(location.search).has(`join`),S7=`<i class="gem pic-gem"></i>`,C7=e=>(e>0?`+`:``)+e,w7=e=>px[e%px.length];function T7(e,t){let{name:n,percent:r}=_x[e];return`<div><b class="${t<0?`bad`:`good`}">${C7(t)}${r?`%`:``}</b> ${n}</div>`}function E7(e,t){let n=``;for(let r=e;r<t;r++)n+=T7(lb.modStat[r],lb.modAmount[r]);return n}function e9(e){let{text:t}=yx[e],n=lb.itemMax[e];return E7(lb.itemFrom[e],lb.itemTo[e])+(t?`<div class="special">${t}</div>`:``)+(n?`<small>Limit ${n}</small>`:``)}function t9(e,t,n={}){return`<button data-do="${e}" ${n.slot===void 0?``:`data-slot="${n.slot}"`} ${n.off?`disabled`:``}
        class="${n.look??``}" title="${n.title??``}">${t}</button>`}function n9(e,t,n,r,i,a,o=``){return`<div class="card ${o}" style="--tier:${mx[n-1]}"><div class="tile">${e}</div>
        <h4>${t}</h4><small class="kind">${r}</small><div class="text">${i}</div>${a}</div>`}var r9=(e,t)=>`<i class="pic pic-weapon${e}t${t}"></i>`,i9=(e,t)=>t9(`ready`,e.ready?`Waiting… (cancel)`:t,{look:e.ready?`big quiet`:`big go`});function a9(e){return`<div class="party">${e.map(e=>`<div class="mate ${e.ready?`set`:``}" style="--seat:${w7(e.seat)}"><i class="pic pic-hero${e.character}s${e.seat%4}"></i>
        <span>${e.isOwner?`You`:`Player ${e.seat+1}`}<small>${e.away?`away`:e.ready?`Ready!`:`choosing…`}</small></span></div>`).join(``)}</div>`}function o9(e){return`<div class="stats"><h3>Level ${e.level}</h3>${_x.map(({name:t,icon:n,percent:r},i)=>{let a=e.stats[i];return`<div>${d7(n)}<span>${t}</span><b class="${a<0?`bad`:a>0?`good`:``}">${a}${r?`%`:``}</b></div>`}).join(``)}</div>`}function s9(e){let t=e.items.map((e,t)=>e>0?`<span class="chip" style="--tier:${mx[lb.itemTier[t]-1]}" title="${yx[t].name}">${d7(yx[t].icon)}${e>1?`<b>${e}</b>`:``}</span>`:``).join(``);return t?`<h3>Items</h3><div class="chips">${t}</div>`:``}var c9=new Map;function l9(e,t){return c9.get(e)!==t&&(c9.set(e,t),e.innerHTML=t,!0)}function u9(e,t,n=``){_7.className=``,_7.offsetWidth,_7.innerHTML=`<b>${e}</b><span>${t}</span>`,_7.className=`show ${n}`}var d9=7,f9=()=>(d9=d9*16807%0x7fffffff)/0x7fffffff,$=(e,t)=>e+f9()*(t-e);function p9(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`));let r=new rc(n);return r.colorSpace=pt,r.anisotropy=8,r}function m9(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<=48;i++){let a=i/48*Math.PI*2,o=r*(.8+.25*Math.sin(a*3+t)+.12*Math.sin(a*5+n));e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o*.75)}e.fill()}var h9=document.querySelector(`#game`),g9=new yg({canvas:h9,antialias:!0});g9.shadowMap.enabled=!0,g9.shadowMap.type=1;var _9=new li;_9.background=new K(`#3d7350`);var v9=new uu(36,1,1,120);_9.add(new Tl(`#fff3df`,`#8f7ba6`,1.9));var y9=new pu(`#fff0d2`,2.3);y9.castShadow=!0,y9.shadow.mapSize.set(2048,2048),y9.shadow.bias=-8e-4,y9.shadow.normalBias=.03,Object.assign(y9.shadow.camera,{left:-24,right:24,top:21,bottom:-21,near:1,far:70}),y9.position.set(-9,26,7),_9.add(y9,y9.target),function(e){let t=p9(2048,e=>{e.fillStyle=`#8b6f78`,e.fillRect(0,0,2048,2048);for(let t=0;t<46;t++)m9(e,$(0,2048),$(0,2048),$(70,230),t%2?`#957984`:`#81656f`);e.lineCap=`round`;for(let t=0;t<260;t++){let t=$(0,2048),n=$(0,2048),r=$(24,90);e.strokeStyle=f9()<.5?`#775b66`:`#a18590`,e.lineWidth=$(4,8),e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+r/2,n+$(-10,10),t+r,n),e.stroke()}for(let t=0;t<420;t++)m9(e,$(0,2048),$(0,2048),$(3,10),f9()<.5?`#6d525d`:`#b1969f`)}),n=new ts(new mc(29.6,29.6).rotateX(-Math.PI/2),new tl({map:t}));n.receiveShadow=!0;let r=p9(1024,e=>{e.fillStyle=`#4d8a5b`,e.fillRect(0,0,1024,1024);for(let t=0;t<40;t++)m9(e,$(80,944),$(80,944),$(30,80),t%2?`#569565`:`#457f53`);e.lineCap=`round`,e.lineWidth=5;for(let t=0;t<300;t++){let t=$(10,1014),n=$(20,1014);e.strokeStyle=f9()<.5?`#6bab74`:`#3c7349`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+$(-6,6),n-$(8,18)),e.stroke()}});r.wrapS=r.wrapT=ho,r.repeat.set(6,6);let i=new ts(new mc(110,110).rotateX(-Math.PI/2),new tl({map:r}));i.position.y=-.06,i.receiveShadow=!0,e.add(i,n);let a=[],o=14.9;for(let e=-14.9;e<=14.91;e+=1.15)for(let[t,n,r]of[[e,-14.9,0],[-14.9,e,1],[o,e,1],[e,o,2]]){let e=r===2?.45:$(1.05,1.4),i=f9()<.5?`#c98d55`:`#b97c47`;a.push({g:w6,c:i,at:[t,e/2,n],s:r===1?[.2,e,.72]:[.72,e,.2],r:[$(-.04,.04),$(-.06,.06),$(-.04,.04)]})}for(let e of[-1,1])a.push({g:w6,c:`#96602f`,at:[e*o,.66,0],s:[.3,.2,o*2]});a.push({g:w6,c:`#96602f`,at:[0,.66,-14.9],s:[o*2,.2,.3]});let s=(e,t,n,r=`#6cb35b`)=>{for(let i=0;i<4;i++)a.push({g:T6,c:r,at:[e,0,t],s:n*$(.7,1.1),r:[$(-.5,.5),f9()*6,$(-.6,.6)]})},c=(e,t,n)=>a.push({g:y6,c:f9()<.5?`#b9aebc`:`#9f94a6`,at:[e,n*.2,t],s:[n,n*.6,n*.8],r:[0,f9()*6,0]});for(let e=0;e<26;e++)s($(-13,13),$(-13,13),.24,f9()<.5?`#5f9d62`:`#77b368`);for(let e=0;e<22;e++)c($(-13,13),$(-13,13),$(.1,.24));let l=()=>{for(;;){let e=$(-32,32),t=$(-30,27);if(Math.abs(e)>17.3||Math.abs(t)>17.3)return[e,t]}};for(let e=0;e<90;e++)s(...l(),$(.35,.6),f9()<.5?`#63ad62`:`#7cc46c`);for(let e=0;e<24;e++)c(...l(),$(.4,1));for(let e=0;e<40;e++){let[t,n]=l(),r=[`#ffd45e`,`#ff8fb4`,`#fff5ea`,`#9c8cff`][e%4];a.push({g:S6,c:`#4f8f4d`,at:[t,.25,n],s:[.04,.5,.04]},{g:y6,c:r,at:[t,.55,n],s:[.22,.12,.22]},{g:y6,c:`#ffb300`,at:[t,.64,n],s:.08})}for(let e=0;e<16;e++){let[e,t]=l(),n=$(.9,1.5);a.push({g:S6,c:`#7a5238`,at:[e,n*.8,t],s:[.28*n,1.6*n,.28*n]},{g:v6,c:`#3f8f5c`,at:[e,n*2.3,t],s:[1.3*n,1.1*n,1.3*n]},{g:v6,c:`#4fa56b`,at:[e+.5*n,n*2.8,t+.2],s:.8*n},{g:v6,c:`#5fb878`,at:[e-.4*n,n*3,t+.3],s:.65*n})}for(let e=0;e<9;e++){let[e,t]=l();for(let n=0;n<6;n++)a.push({g:v6,c:n%2?`#f0871d`:`#ff9d2c`,at:[e+Math.sin(n*1.047)*.3,.45,t+Math.cos(n*1.047)*.3],s:[.38,.5,.38]});a.push({g:x6,c:`#5d8a35`,at:[e,1.05,t],s:[.1,.35,.1]})}let u=sb(ob(a));u.children[0].receiveShadow=!0,e.add(u)}(_9),function(e){tx=e,h8.frustumCulled=g8.frustumCulled=!1;for(let e=0;e<f8;e++)h8.setMatrixAt(e,x8),h8.setColorAt(e,b8.set(`#ffffff`));for(let e=0;e<p8;e++)g8.setColorAt(e,b8);w8(),e.add(h8,g8)}(_9);var b9=new URLSearchParams(location.search).has(`desync`),x9=new URLSearchParams(location.search).has(`measure`);(function(e=!1){let t=new yg({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setSize(220,220);let n=new li,r=new uu(24,1,.1,50),i=[],a=new pu(`#ffffff`,2.6);a.position.set(3,5,6),n.add(new Tl(`#fff6e6`,`#8d7aa0`,1.7),a);let o=(e,a,o)=>{let s=sb(a,!1);s.rotation.set(...o),n.add(s);let c=new wi().setFromObject(s),l=c.getCenter(new U),u=c.getSize(new U);r.position.set(l.x,l.y+.3,l.z+Math.max(u.x,u.y)*1.1/.425+u.z/2),r.lookAt(l),t.render(n,r),i.push(`.pic-${e}{background-image:url(${t.domElement.toDataURL()})}`),n.remove(s)};for(let e=0;e<4;e++)for(let t=0;t<px.length;t++)o(`hero${e}s${t}`,e5(e,t),[.05,.35,0]);for(let e=0;e<5;e++)for(let t=1;t<=4;t++)o(`weapon${e}t${t}`,s5(e,t),e===3||e===4?[1.15,.75,.5]:[.3,1.15,.12]);if(o(`gem`,b5,[.2,.5,0]),o(`crate`,C5,[.35,.5,0]),o(`boss`,g5.get(6),[0,.2,0]),e)for(let[e,t]of g5)o(`enemy${e}`,t,[0,.25,0]);t.dispose(),t.forceContextLoss();let s=document.createElement(`style`);s.textContent=i.join(`
`),document.head.append(s)})(b9);var S9=await a3.load(Q,{scene:_9,canvas:h9,projectKey:`pk_pub_2e009d4fe11b340a6e6acf97bbcba87cbb1bb516d725550f1e9403b4edcfed1a`,desyncCheck:b9,...b9?{timeTravel:{keepSeconds:10}}:{}});(function(e){let t=document.createElement(`div`),n=document.createElement(`button`),r=document.createElement(`output`),i=document.createElement(`style`);i.textContent=`
#invite { position: fixed; top: 12px; right: 12px; display: grid; justify-items: end; gap: 6px; max-width: min(320px, 60vw); font: 14px system-ui, sans-serif; }
#invite button { font: inherit; font-weight: 600; padding: 8px 14px; border: 0; border-radius: 8px; background: #f2a33a; color: #101418; cursor: pointer; }
#invite button:disabled { opacity: .6; cursor: default; }
#invite output { color: #e8edf2; text-align: right; overflow-wrap: anywhere; user-select: text; text-shadow: 0 1px 2px #000; }`,t.id=`invite`,n.type=`button`,n.textContent=`Invite`,t.append(i,n,r),document.body.append(t),n.addEventListener(`click`,async()=>{n.blur(),n.disabled=!0,r.textContent=`Opening a room...`;let e=(E2.room||E2.open(),new Promise((e,t)=>{let n=performance.now()+2e4,r=()=>{clearInterval(a),i()},i=E2.onDisconnected(({message:e})=>{r(),t(Error(e||`The room could not be opened.`))}),a=setInterval(()=>{E2.room?(r(),e(E2.room)):performance.now()>n&&(r(),t(Error(`The room is taking too long to open. Check the connection and try again.`)))},100)})).then(l7),t=navigator.clipboard?.write([new ClipboardItem({"text/plain":e})]).then(()=>!0,()=>!1)??Promise.resolve(!1);try{let n=await e,i=/^(localhost|127\.|\[::1\])/.test(location.hostname)?` It works on this computer only: npm run share makes one for everybody.`:``;r.textContent=`${await t?`Link copied`:`Send this link`}: ${n}${i}`}catch(e){r.textContent=e instanceof Error?e.message:String(e)}n.disabled=!1});let a=E2.onDisconnected(({message:t})=>{r.textContent=`${t||`You left the room.`} You're now playing alone.`,e.status.state===`offline`&&E2.start()});return()=>{a(),t.remove()}})(S9),function(e){let t=ob([{g:new gc(1,16,12),c:`#ffffff`,line:.8}]),n=t,r=g6(`#fff2a8`),i=g6(`#ff8f1f`),a=g6(`#ff4fd0`),o=g6(`#ffd9f7`),s=(e,t,n,r)=>{let i=new ti,a=new ti,o=new ts(e,t);if(a.add(o,new ts(e,_6)),a.scale.set(...n),a.position.y=.75,r){let t=new ts(e,r);t.scale.setScalar(.55),t.position.y=.7,a.add(t)}return i.add(a),i};e.models(o7,e=>function(e){let t=new ti,n=new ti,r=[sb(t5),sb(t5)],i=new ti,a=new ti,o=new ts(c5,l5),s=new ts(c5,u5),c=new ts(d5,f5[e.seat%4]);return o.scale.set(1.14,.2,1),o.position.x=-.03,s.scale.set(1.08,.12,1),s.position.z=.01,a.add(o,s),a.position.set(-.54,2.1,0),a.rotation.x=-1,c.position.y=.05,c.visible=e.isOwner,t.add(n,...r,i,a,c),Object.assign(t.userData,{body:n,feet:r,hands:i,fill:s,bar:a,look:-1,held:``,x:t.position.x,z:t.position.z,turn:0,walk:0,pace:0}),t}(e)),e.models(s7,e=>{var t=new ti,n=sb(g5.get(e.kind)),r=new ts(v5,y5);return n.visible=!1,r.position.y=.06,t.add(n,r),Object.assign(t.userData,{body:n,cross:r,hp:e.hp,face:0,flash:0,born:0,phase:Math.random()*6}),t}),e.models(fx,e=>{var t=new ti;return t.add(sb(e.kind===2?C5:e.kind===1?S5:e.kind===0&&e.worth>3?x5:b5)),Object.assign(t.userData,{born:xx(),phase:Math.random()*6}),t}),e.models(n7,e=>{let{crit:n,way:a}=e,o=s(t,n?i:r,n?[.15,.15,.42]:[.11,.11,.32]);return o.children[0].rotation.y=Math.atan2(a.x,a.z),o}),e.models(r7,()=>s(n,a,[.24,.24,.24],o)),e.models(i7,()=>{let e=new ti,t=new ts(v6,w5),n=new ts(v6,T5);return t.position.y=n.position.y=.3,e.add(t,n),e}),e.models(a7,()=>{let e=new ti,t=sb(e7);return t.position.y=.78,e.add(sb(E5),t),e})}(S9);var C9=function(e){let t=()=>e.entities(o7).find(e=>e.isOwner),n=()=>{c7.phase===1&&t()?.togglePause()},r=0,i=0,a=0,o=0,s=!1,c=``;return E2.onDisconnected(({message:e})=>{y7=`${e||`You left the room.`}${b7?` To go back, join ${b7} again.`:``}`,x7=!0,c9.delete(h7)}),addEventListener(`keydown`,e=>{e.repeat||e.code!==`Escape`&&e.code!==`KeyP`||e.target instanceof HTMLInputElement||n()}),document.body.addEventListener(`click`,e=>{let r=e.target.closest(`button[data-do]`),i=t();if(!r)return;r.blur();let a=Number(r.dataset.slot),o=r.dataset.do;switch(Cb(o===`buy`||o===`combine`||o===`upgrade`||o===`crate-keep`?`buy`:`click`),o){case`play`:x7=!1,y7=``;break;case`back`:x7=!0;break;case`ready`:i?.setReady(!i.ready);break;case`character`:i?.pickCharacter(a);break;case`character-again`:s=!0;break;case`danger`:i?.setDanger(a);break;case`endless`:i?.endless();break;case`crate-keep`:i?.openCrate(!0);break;case`crate-sell`:i?.openCrate(!1);break;case`upgrade`:i?.pickUpgrade(a);break;case`buy`:i?.buy(a);break;case`lock`:i?.lock(a);break;case`reroll`:i?.reroll();break;case`combine`:i?.combine(a);break;case`sell`:i?.sell(a);break;case`pause`:n();break;case`sound`:vb(`sound`);break;case`music`:vb(`music`);break;case`leave`:E2.leave();break;case`host`:y7=`Opening a room…`,E2.open();break;case`join`:{let e=h7.querySelector(`#code`).value.trim();e&&(y7=`Joining…`,E2.join(e))}}}),()=>{let n=t(),l=[...e.entities(o7)].sort((e,t)=>e.seat-t.seat),u=c7.phase===1;E2.room&&E2.room!==b7&&(x7=!1),E2.room&&(b7=E2.room,y7=``,e.status.state===`connected`&&(x7=!1)),function(){if(c7.phase===r&&c7.wave===i)return;let e=r;if(r=c7.phase,i=c7.wave,r===1){let e=i%10==0,t=!e&&i%5==0;s=!1,x7=!1,w8(),u9(e?`The Beet King`:`Wave ${i}`,e?`He is not amused`:t?`Something big is coming`:i===1?`Stay alive!`:``,e||t?`bad`:``),Cb(e?`boss`:`start`),e8(e||t?`boss`:`fight`)}else{if(e8(`menu`),e!==1)return;let t=r===3&&c7.won;u9(r===2?`Wave cleared!`:t?`Victory!`:`Mashed.`,``,r===2||t?`good`:`bad`),Cb(r===2?`cleared`:t?`won`:`lost`),o=performance.now()+(r===2?1100:1700)}}(),document.body.classList.toggle(`fighting`,u),document.body.classList.toggle(`weak`,!!n&&u&&n.standing&&n.hp<=n.maxHp*.3);let d=Math.ceil(c7.ticksLeft/30),f=u?e.entities(s7).find(e=>e.kind>=5):void 0;u&&d!==a&&d<=5&&d>0&&Cb(`tick`),a=d,l9(p7,u?`<small>Wave ${c7.wave}</small><b class="${d<=5?`last`:``}">${d}</b>`+(f?`<div class="boss"><span>${f.kind===6?`The Beet King`:`Pumpkin Brute`}</span><div class="bar"><i style="width:${100*Math.max(0,f.hp)/f.maxHp}%"></i></div></div>`:``):``),l9(m7,!n||!u?``:`<div class="bar hp"><i style="width:${100*n.hp/n.maxHp}%"></i><span>${n.hp} / ${n.maxHp}</span></div>
            <div class="bar xp"><i style="width:${100*n.xp/n.xpNeeded}%"></i><span>LV ${n.level}</span></div>
            <div class="wealth">${S7}<b>${n.gems}</b>${c7.bag?`<small>+${c7.bag}</small>`:``}${`<em></em>`.repeat(Math.min(6,n.levelUps))}${`<i class="gem pic-crate"></i>`.repeat(Math.min(4,n.crates))}</div>
            ${n.standing?``:`<div class="down">You're down! Back after this wave.</div>`}`),l9(v7,u?l.filter(e=>!e.isOwner).map(e=>`<div class="mate" style="--seat:${w7(e.seat)}"><i class="pic pic-hero${e.character}s${e.seat%4}"></i><div class="bar hp"><i style="width:${e.standing?100*e.hp/e.maxHp:0}%"></i><span>${e.away?`away`:e.standing?e.hp:`down`}</span></div></div>`).join(``):``),l9(g7,(u?t9(`pause`,d7(`pause-button`),{look:`quiet`,title:`Pause (Esc or P)`}):``)+t9(`music`,d7(`musical-notes`),{look:_b(`music`)?`quiet`:`quiet mute`,title:`Music`})+t9(`sound`,d7(_b(`sound`)?`speaker`:`speaker-off`),{look:_b(`sound`)?`quiet`:`quiet mute`,title:`Sound`}));let p=performance.now()<o?``:c7.phase===2?`shop`:c7.phase===0?x7?`title`:`choose`:c7.phase===3?x7?`title`:s?`choose`:`over`:c7.paused?`pause`:``,m=!n||!p?``:p===`title`?`<div class="front"><h1 class="logo"><span>SPUD</span><span>LIKE</span></h1><p class="tag">One potato. 10 waves. Very angry vegetables.</p>
        <div class="menu">${t9(`play`,`Play`,{look:`big go`})}${t9(`host`,`Host a room`,{look:`big`})}
        <div class="join"><input id="code" placeholder="Room code" value="${b7}" autocomplete="off" spellcheck="false" />${t9(`join`,`Join`)}</div><div id="note"></div></div>
        <p class="keys touch">Drag anywhere to move. Weapons fire by themselves.</p><p class="keys mouse"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move &nbsp; <kbd>Esc</kbd> pause &nbsp; Weapons fire by themselves</p></div>`:p===`choose`?function(e,t){let n=bx.map(({name:t,text:n},r)=>{let i=lb.charItem[r];return`<button class="potato ${e.character===r?`on`:``}" data-do="character" data-slot="${r}" ${e.ready?`disabled`:``}><i class="pic pic-hero${r}s${e.seat%4}"></i><h4>${t}</h4><p>${n}</p>
            <div class="text">${E7(lb.charFrom[r],lb.charTo[r])}</div>
            <div class="kit">${r9(lb.charWeapon[r],1)}${i>=0?`<span class="chip" style="--tier:${mx[lb.itemTier[i]-1]}" title="${yx[i].name}">${d7(yx[i].icon)}</span>`:``}</div></button>`}).join(``);return`<div class="sheet"><h1>Choose your potato</h1>${E2.room?`<p class="roomline">Room code <b id="room">${E2.room}</b></p>`:``}<div class="potatoes">${n}</div>
        <div class="row danger">${d7(`skull-crossed-bones`)}${gx.map((e,t)=>t9(`danger`,e,{slot:t,look:c7.danger===t?`on`:`quiet`})).join(``)}</div>
        ${t.length>1?a9(t):``}<div class="row">${t9(E2.room?`leave`:`back`,E2.room?`Leave room`:`Back`,{look:`quiet`})}${i9(e,`Start`)}</div><div id="note"></div></div>`}(n,l):p===`shop`?function(e,t){if(e.crateItem>=0){let t=e.crateItem,n=lb.itemTier[t];return`<div class="sheet"><h1>You found a crate!</h1><div class="cards one">${n9(d7(yx[t].icon),yx[t].name,n,hx[n-1],e9(t),t9(`crate-keep`,`Take it`,{look:`go`})+t9(`crate-sell`,`Recycle ${S7}`,{look:`quiet`}),`reveal`)}</div></div>`}if(e.upgradeId.length>0)return`<div class="sheet"><h1>Level up!</h1><p>${e.levelUps>0?`Pick one. ${e.levelUps} more after this.`:`Pick one.`}</p><div class="split"><div class="cards">${e.upgradeId.map((t,n)=>{let r=lb.upgradeStat[t],i=e.upgradeTier[n];return n9(d7(_x[r].icon),_x[r].name,i,hx[i-1],T7(r,lb.upgradeAmount[t]*i),t9(`upgrade`,`Pick`,{slot:n,look:`go`}),`reveal`)}).join(``)}</div>${o9(e)}</div></div>`;let n=e.offerKind.map((t,n)=>{if(t===-1)return`<div class="card sold"><h4>Sold</h4></div>`;let r=e.offerId[n],i=e.offerTier[n],a=e.offerPrice[n],o=e.offerLock[n]===1,s=t===0,c=!s&&e.weaponId.length>=6&&(i>=4||!e.weaponId.some((t,n)=>t===r&&e.weaponTier[n]===i));return n9(s?d7(yx[r].icon):r9(r,i),s?yx[r].name:vx[r],i,`${hx[i-1]} ${s?`item`:`weapon`}`,s?e9(r):function(e,t){let n=Math.round(lb.weaponDamage[e]*[1,1.5,2.1,3][t-1]),r=lb.weaponShots[e];return`<div><b>${n}${r>1?` × ${r}`:``}</b> damage</div><div><b>${(1/(lb.weaponCooldown[e]*(1.07-t*.07))).toFixed(1)}</b> per second</div>
        <div><b>${lb.weaponCrit[e]}%</b> crit</div><small>${lb.weaponMelee[e]?`Melee`:`Ranged`}</small>`}(r,i)+(c?`<div class="bad">Hands are full</div>`:``),`<div class="buy">${t9(`buy`,`${S7}${a}`,{slot:n,off:e.gems<a||e.ready||c,look:`go`})}${t9(`lock`,d7(o?`padlock`:`padlock-open`),{slot:n,look:o?`on`:`quiet`,off:e.ready,title:`Keeps this offer for the next shop`})}</div>`,o?`locked`:``)}).join(``),r=Array.from({length:6},(t,n)=>{if(n>=e.weaponId.length)return`<div class="hand empty"></div>`;let r=e.weaponId[n],i=e.weaponTier[n],a=i<4&&e.weaponId.some((t,a)=>a!==n&&t===r&&e.weaponTier[a]===i);return`<div class="hand" style="--tier:${mx[i-1]}" title="${vx[r]}">${r9(r,i)}${a?t9(`combine`,`Combine`,{slot:n,off:e.ready,look:`go`}):``}
            ${t9(`sell`,`Sell`,{slot:n,look:`quiet`,off:e.ready||e.weaponId.length<2})}</div>`}).join(``);return`<div class="sheet wide"><div class="head"><h1>Shop <small>Wave ${c7.wave}</small></h1>${(e=>`<div class="purse">${S7}<b id="gems">${e.gems}</b></div>`)(e)}${t9(`reroll`,`${d7(`perspective-dice-six-faces-random`)} Reroll ${S7}${e.rerollPrice}`,{off:e.gems<e.rerollPrice||e.ready})}</div>
        <div class="split"><div><div class="cards">${n}</div><h3>Weapons ${e.weaponId.length}/6</h3><div class="hands">${r}</div>${s9(e)}${t.length>1?a9(t):``}</div>
        <div>${o9(e)}${i9(e,`Wave ${c7.wave+1}`)}</div></div></div>`}(n,l):p===`over`?`<div class="sheet"><h1 class="${c7.won?`won`:`lost`}">${c7.won?`Victory!`:`Mashed.`}</h1><p>${c7.won?`The garden is yours.`:`The vegetables got you in wave ${c7.wave}.`}</p>
        <div class="results">${l.map(e=>`<div class="result" style="--seat:${w7(e.seat)}"><i class="pic pic-hero${e.character}s${e.seat%4}"></i><h4>${e.isOwner?`You`:`Player ${e.seat+1}`}</h4>
            <div><b>${e.kills}</b> kills</div><div>Level <b>${e.level}</b></div><div class="kit">${e.weaponId.map((t,n)=>r9(t,e.weaponTier[n])).join(``)}</div></div>`).join(``)}</div>${s9(n)}
        <div class="row">${t9(`character-again`,`Change potato`,{look:`quiet`})}${c7.won&&!c7.endless?t9(`endless`,`Endless mode`):``}${i9(n,`New run`)}</div><div id="note"></div></div>`:`<div class="sheet"><h1>Paused</h1><div class="split"><div>${s9(n)||`<p>No items yet.</p>`}</div>${o9(n)}</div>
    <div class="row">${E2.room?t9(`leave`,`Leave room`,{look:`quiet`}):``}${t9(`pause`,`Go on`,{look:`big go`})}</div></div>`;h7.className=m?`open ${p}${p===c?``:` fresh`}`:``;let h=h7.querySelector(`#code`),g=h?.value,_=!!h&&document.activeElement===h,v=h7.scrollTop;if(l9(h7,m)){h7.scrollTop=p===c?v:0;let e=h7.querySelector(`#code`);e&&g&&(e.value=g,_&&e.focus())}document.body.classList.toggle(`inviting`,p===`choose`),c=p;let y=h7.querySelector(`#note`);y&&y.textContent!==y7&&(y.textContent=y7)}}(S9),w9=function(e,t){let n=document.createElement(`div`),r=document.createElement(`div`);n.id=`stick`,n.append(r),document.body.append(n);let i=new dx,a=-1,o=0,s=0;t.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`||a>=0||(a=e.pointerId,o=e.clientX,s=e.clientY,n.style.cssText=`display:block;left:${o}px;top:${s}px`,r.style.transform=``)}),addEventListener(`pointermove`,e=>{if(e.pointerId!==a)return;let t=e.clientX-o,n=e.clientY-s,c=Math.max(50,Math.hypot(t,n));i.move=new Tg(t/c,-n/c),r.style.transform=`translate(${t/c*50}px, ${n/c*50}px)`});let c=e=>{e.pointerId===a&&(a=-1,i.move=Tg.zero,n.style.display=`none`)};return addEventListener(`pointerup`,c),addEventListener(`pointercancel`,c),()=>e.setInput(i)}(S9,h9),T9=new URLSearchParams(location.search).get(`quality`),E9=T9===null?3:Number(T9);function eS(e){E9=e,g9.setPixelRatio([.6,1,1,2][e]*(e===0?1:Math.min(1,window.devicePixelRatio/(e===3?2:1)))),y9.castShadow=e>=2;let t=e===3?2048:1024;y9.shadow.mapSize.x!==t&&(y9.shadow.mapSize.set(t,t),y9.shadow.map?.dispose(),y9.shadow.map=null)}var tS=0,nS=performance.now(),rS=1;function iS(){g9.setSize(innerWidth,innerHeight,!1),v9.aspect=innerWidth/innerHeight,v9.updateProjectionMatrix(),rS=v9.aspect<1?1.35:1}addEventListener(`resize`,iS),eS(E9),iS();var aS=new U,oS=.6,sS=!1,cS=performance.now();g9.setAnimationLoop(()=>{let e=performance.now();l6.dt=Math.min(.1,(e-cS)/1e3),cS=e,function(){let e=performance.now(),t=e-nS;nS=e,T9!==null||E9===0||t>500||(tS=Math.max(0,tS+(t>24?1:-1)))<60||(tS=0,eS(E9-1),iS())}(),w9(),S9.frame();let t=S9.entities(o7),n=t.find(e=>e.isOwner),r=n?.standing?n:t.find(e=>e.standing)??n,i=r&&S9.modelOf(r);i&&(c8.copy(i.position),sS?aS.lerp(i.position,u6(8)):aS.copy(i.position),sS=!0),oS+=((c7.phase===1?1:.72)-oS)*u6(2.4),v9.position.set(aS.x,21*oS*rS,aS.z+14.5*oS*rS),v9.lookAt(aS),C9(),function(e){let t=performance.now(),n=Math.min(.05,(t-ux)/1e3);ux=t,l8=Math.max(0,l8-n*1.9);let r=l8*l8*.4;e.position.x+=Math.sin(t*.061)*r,e.position.y+=Math.sin(t*.047+2)*r,e.updateMatrixWorld(),m8.forEach((e,t)=>{if(e.age>=e.life)return;e.age+=n,e.vy-=e.heavy*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<.08&&(e.y=.08,e.vy*=-.4,e.vx*=.6,e.vz*=.6);let r=e.age>=e.life?0:e.size*(1-(e.age/e.life)**2);h8.setMatrixAt(t,y8.makeScale(r,r,r).setPosition(e.x,e.y,e.z))}),h8.instanceMatrix.needsUpdate=!0;for(let e of E8){e.age+=n;let t=Math.min(1,e.age/e.life);e.mesh.visible=t<1,e.mesh.scale.setScalar(e.from+(e.to-e.from)*(1-(1-t)**3)),e.mesh.material.opacity=(1-t)*.85}for(let{el:n,at:r,born:i,drift:a}of ox){let o=(t-i)/1e3/ax;if(o>=1){n.style.display!==`none`&&(n.style.display=`none`);continue}cx.set(r.x+a*o,r.y+o*1.5-o*o*.5,r.z).project(e);let s=o<.15?.6+o/.15*.8:1.4-Math.min(1,(o-.15)/.15)*.4;n.style.display=`block`,n.style.opacity=String(Math.min(1,(1-o)*2.5)),n.style.transform=`translate(${(cx.x+1)/2*innerWidth}px, ${(1-cx.y)/2*innerHeight}px) translate(-50%, -50%) scale(${s})`}}(v9),g9.render(_9,v9)}),(b9||x9)&&Object.assign(window,{sim:S9,renderer:g9,spud:{Catalog:lb,Director:c7,Hero:o7,Enemy:s7,Pickup:fx,Blast:i7,Bullet:n7,EnemyShot:r7,Turret:a7}});