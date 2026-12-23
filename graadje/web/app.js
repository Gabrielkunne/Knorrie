(()=>{var zt=0,_8=1,Mt=2;var H8=1,bt=2,y2=3,D2=0,_0=1,J0=2,I2=0,d3=1,V8=2,E8=3,k8=4,xt=5,Q2=100,wt=101,yt=102,Ct=103,At=104,Lt=200,St=201,_t=202,Ht=203,e6=204,a6=205,Vt=206,Et=207,kt=208,Tt=209,Ft=210,Zt=211,Dt=212,Rt=213,Pt=214,H6=0,V6=1,E6=2,f3=3,k6=4,T6=5,F6=6,Z6=7,T8=0,Bt=1,It=2,N2=0,Nt=1,Ot=2,Ut=3,Gt=4,qt=5,Wt=6,D6=7;var F8=300,C3=301,A3=302,R6=303,P6=304,g5=306,K3=1e3,$2=1001,c6=1002,O0=1003,jt=1004;var v5=1005;var X0=1006,B6=1007;var s3=1008;var u2=1009,Z8=1010,D8=1011,n4=1012,I6=1013,i3=1014,m2=1015,h4=1016,N6=1017,O6=1018,o4=1020,R8=35902,P8=35899,B8=1021,I8=1022,U0=1023,J3=1026,u4=1027,U6=1028,G6=1029,N8=1030,q6=1031;var W6=1033,d5=33776,f5=33777,z5=33778,M5=33779,j6=35840,X6=35841,Y6=35842,K6=35843,J6=36196,$6=37492,Q6=37496,t7=37808,e7=37809,a7=37810,c7=37811,s7=37812,i7=37813,l7=37814,r7=37815,n7=37816,h7=37817,o7=37818,u7=37819,m7=37820,p7=37821,g7=36492,v7=36494,d7=36495,f7=36283,z7=36284,M7=36285,b7=36286;var R4=2300,s6=2301,t6=2302,g8=2400,v8=2401,d8=2402;var Xt=3200,Yt=3201;var O8=0,Kt=1,O2="",w0="srgb",z3="srgb-linear",P4="linear",n0="srgb";var v3=7680;var f8=519,Jt=512,$t=513,Qt=514,U8=515,te=516,ee=517,ae=518,ce=519,z8=35044;var G8="300 es",r2=2e3,B4=2001;var R2=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let s=a[t];if(s!==void 0){let i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let s=a.slice(0);for(let i=0,l=s.length;i<l;i++)s[i].call(this,t);t.target=null}}},H0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var N7=Math.PI/180,i6=180/Math.PI;function m4(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(H0[c&255]+H0[c>>8&255]+H0[c>>16&255]+H0[c>>24&255]+"-"+H0[t&255]+H0[t>>8&255]+"-"+H0[t>>16&15|64]+H0[t>>24&255]+"-"+H0[e&63|128]+H0[e>>8&255]+"-"+H0[e>>16&255]+H0[e>>24&255]+H0[a&255]+H0[a>>8&255]+H0[a>>16&255]+H0[a>>24&255]).toLowerCase()}function $1(c,t,e){return Math.max(t,Math.min(e,c))}function Ra(c,t){return(c%t+t)%t}function O7(c,t,e){return(1-e)*c+e*t}function S4(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return c/4294967295;case Uint16Array:return c/65535;case Uint8Array:return c/255;case Int32Array:return Math.max(c/2147483647,-1);case Int16Array:return Math.max(c/32767,-1);case Int8Array:return Math.max(c/127,-1);default:throw new Error("Invalid component type.")}}function I0(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return Math.round(c*4294967295);case Uint16Array:return Math.round(c*65535);case Uint8Array:return Math.round(c*255);case Int32Array:return Math.round(c*2147483647);case Int16Array:return Math.round(c*32767);case Int8Array:return Math.round(c*127);default:throw new Error("Invalid component type.")}}var d1=class c{constructor(t=0,e=0){c.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,a=this.y,s=t.elements;return this.x=s[0]*e+s[3]*a+s[6],this.y=s[1]*e+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$1(this.x,t.x,e.x),this.y=$1(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$1(this.x,t,e),this.y=$1(this.y,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar($1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos($1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let a=Math.cos(e),s=Math.sin(e),i=this.x-t.x,l=this.y-t.y;return this.x=i*a-l*s+t.x,this.y=i*s+l*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},P2=class{constructor(t=0,e=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=s}static slerpFlat(t,e,a,s,i,l,r){let h=a[s+0],n=a[s+1],o=a[s+2],u=a[s+3],p=i[l+0],v=i[l+1],d=i[l+2],f=i[l+3];if(r===0){t[e+0]=h,t[e+1]=n,t[e+2]=o,t[e+3]=u;return}if(r===1){t[e+0]=p,t[e+1]=v,t[e+2]=d,t[e+3]=f;return}if(u!==f||h!==p||n!==v||o!==d){let g=1-r,m=h*p+n*v+o*d+u*f,L=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let _=Math.sqrt(M),S=Math.atan2(_,m*L);g=Math.sin(g*S)/_,r=Math.sin(r*S)/_}let z=r*L;if(h=h*g+p*z,n=n*g+v*z,o=o*g+d*z,u=u*g+f*z,g===1-r){let _=1/Math.sqrt(h*h+n*n+o*o+u*u);h*=_,n*=_,o*=_,u*=_}}t[e]=h,t[e+1]=n,t[e+2]=o,t[e+3]=u}static multiplyQuaternionsFlat(t,e,a,s,i,l){let r=a[s],h=a[s+1],n=a[s+2],o=a[s+3],u=i[l],p=i[l+1],v=i[l+2],d=i[l+3];return t[e]=r*d+o*u+h*v-n*p,t[e+1]=h*d+o*p+n*u-r*v,t[e+2]=n*d+o*v+r*p-h*u,t[e+3]=o*d-r*u-h*p-n*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,s){return this._x=t,this._y=e,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,s=t._y,i=t._z,l=t._order,r=Math.cos,h=Math.sin,n=r(a/2),o=r(s/2),u=r(i/2),p=h(a/2),v=h(s/2),d=h(i/2);switch(l){case"XYZ":this._x=p*o*u+n*v*d,this._y=n*v*u-p*o*d,this._z=n*o*d+p*v*u,this._w=n*o*u-p*v*d;break;case"YXZ":this._x=p*o*u+n*v*d,this._y=n*v*u-p*o*d,this._z=n*o*d-p*v*u,this._w=n*o*u+p*v*d;break;case"ZXY":this._x=p*o*u-n*v*d,this._y=n*v*u+p*o*d,this._z=n*o*d+p*v*u,this._w=n*o*u-p*v*d;break;case"ZYX":this._x=p*o*u-n*v*d,this._y=n*v*u+p*o*d,this._z=n*o*d-p*v*u,this._w=n*o*u+p*v*d;break;case"YZX":this._x=p*o*u+n*v*d,this._y=n*v*u+p*o*d,this._z=n*o*d-p*v*u,this._w=n*o*u-p*v*d;break;case"XZY":this._x=p*o*u-n*v*d,this._y=n*v*u-p*o*d,this._z=n*o*d+p*v*u,this._w=n*o*u+p*v*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],s=e[4],i=e[8],l=e[1],r=e[5],h=e[9],n=e[2],o=e[6],u=e[10],p=a+r+u;if(p>0){let v=.5/Math.sqrt(p+1);this._w=.25/v,this._x=(o-h)*v,this._y=(i-n)*v,this._z=(l-s)*v}else if(a>r&&a>u){let v=2*Math.sqrt(1+a-r-u);this._w=(o-h)/v,this._x=.25*v,this._y=(s+l)/v,this._z=(i+n)/v}else if(r>u){let v=2*Math.sqrt(1+r-a-u);this._w=(i-n)/v,this._x=(s+l)/v,this._y=.25*v,this._z=(h+o)/v}else{let v=2*Math.sqrt(1+u-a-r);this._w=(l-s)/v,this._x=(i+n)/v,this._y=(h+o)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($1(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let s=Math.min(1,e/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,s=t._y,i=t._z,l=t._w,r=e._x,h=e._y,n=e._z,o=e._w;return this._x=a*o+l*r+s*n-i*h,this._y=s*o+l*h+i*r-a*n,this._z=i*o+l*n+a*h-s*r,this._w=l*o-a*r-s*h-i*n,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let a=this._x,s=this._y,i=this._z,l=this._w,r=l*t._w+a*t._x+s*t._y+i*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=l,this._x=a,this._y=s,this._z=i,this;let h=1-r*r;if(h<=Number.EPSILON){let v=1-e;return this._w=v*l+e*this._w,this._x=v*a+e*this._x,this._y=v*s+e*this._y,this._z=v*i+e*this._z,this.normalize(),this}let n=Math.sqrt(h),o=Math.atan2(n,r),u=Math.sin((1-e)*o)/n,p=Math.sin(e*o)/n;return this._w=l*u+this._w*p,this._x=a*u+this._x*p,this._y=s*u+this._y*p,this._z=i*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class c{constructor(t=0,e=0,a=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(U9.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(U9.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*a+i[6]*s,this.y=i[1]*e+i[4]*a+i[7]*s,this.z=i[2]*e+i[5]*a+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=t.elements,l=1/(i[3]*e+i[7]*a+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*a+i[8]*s+i[12])*l,this.y=(i[1]*e+i[5]*a+i[9]*s+i[13])*l,this.z=(i[2]*e+i[6]*a+i[10]*s+i[14])*l,this}applyQuaternion(t){let e=this.x,a=this.y,s=this.z,i=t.x,l=t.y,r=t.z,h=t.w,n=2*(l*s-r*a),o=2*(r*e-i*s),u=2*(i*a-l*e);return this.x=e+h*n+l*u-r*o,this.y=a+h*o+r*n-i*u,this.z=s+h*u+i*o-l*n,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*a+i[8]*s,this.y=i[1]*e+i[5]*a+i[9]*s,this.z=i[2]*e+i[6]*a+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$1(this.x,t.x,e.x),this.y=$1(this.y,t.y,e.y),this.z=$1(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$1(this.x,t,e),this.y=$1(this.y,t,e),this.z=$1(this.z,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar($1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let a=t.x,s=t.y,i=t.z,l=e.x,r=e.y,h=e.z;return this.x=s*h-i*r,this.y=i*l-a*h,this.z=a*r-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return U7.copy(this).projectOnVector(t),this.sub(U7)}reflect(t){return this.sub(U7.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos($1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return e*e+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){let s=Math.sin(e)*t;return this.x=s*Math.sin(a),this.y=Math.cos(e)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},U7=new q,U9=new P2,O1=class c{constructor(t,e,a,s,i,l,r,h,n){c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,l,r,h,n)}set(t,e,a,s,i,l,r,h,n){let o=this.elements;return o[0]=t,o[1]=s,o[2]=r,o[3]=e,o[4]=i,o[5]=h,o[6]=a,o[7]=l,o[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,l=a[0],r=a[3],h=a[6],n=a[1],o=a[4],u=a[7],p=a[2],v=a[5],d=a[8],f=s[0],g=s[3],m=s[6],L=s[1],M=s[4],z=s[7],_=s[2],S=s[5],k=s[8];return i[0]=l*f+r*L+h*_,i[3]=l*g+r*M+h*S,i[6]=l*m+r*z+h*k,i[1]=n*f+o*L+u*_,i[4]=n*g+o*M+u*S,i[7]=n*m+o*z+u*k,i[2]=p*f+v*L+d*_,i[5]=p*g+v*M+d*S,i[8]=p*m+v*z+d*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8];return e*l*o-e*r*n-a*i*o+a*r*h+s*i*n-s*l*h}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],u=o*l-r*n,p=r*h-o*i,v=n*i-l*h,d=e*u+a*p+s*v;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/d;return t[0]=u*f,t[1]=(s*n-o*a)*f,t[2]=(r*a-s*l)*f,t[3]=p*f,t[4]=(o*e-s*h)*f,t[5]=(s*i-r*e)*f,t[6]=v*f,t[7]=(a*h-n*e)*f,t[8]=(l*e-a*i)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,s,i,l,r){let h=Math.cos(i),n=Math.sin(i);return this.set(a*h,a*n,-a*(h*l+n*r)+l+t,-s*n,s*h,-s*(-n*l+h*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(G7.makeScale(t,e)),this}rotate(t){return this.premultiply(G7.makeRotation(-t)),this}translate(t,e){return this.premultiply(G7.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<9;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},G7=new O1;function q8(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function I4(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function se(){let c=I4("canvas");return c.style.display="block",c}var G9={};function $3(c){c in G9||(G9[c]=!0,console.warn(c))}function ie(c,t,e){return new Promise(function(a,s){function i(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:s();break;case c.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:a()}}setTimeout(i,e)})}var q9=new O1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W9=new O1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pa(){let c={enabled:!0,workingColorSpace:z3,spaces:{},convert:function(s,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===n0&&(s.r=T2(s.r),s.g=T2(s.g),s.b=T2(s.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===n0&&(s.r=Y3(s.r),s.g=Y3(s.g),s.b=Y3(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===O2?P4:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,l){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return $3("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),c.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return $3("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),c.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return c.define({[z3]:{primaries:t,whitePoint:a,transfer:P4,toXYZ:q9,fromXYZ:W9,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:w0},outputColorSpaceConfig:{drawingBufferColorSpace:w0}},[w0]:{primaries:t,whitePoint:a,transfer:n0,toXYZ:q9,fromXYZ:W9,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:w0}}}),c}var c0=Pa();function T2(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function Y3(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var D3,l6=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{D3===void 0&&(D3=I4("canvas")),D3.width=t.width,D3.height=t.height;let s=D3.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=D3}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=I4("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let s=a.getImageData(0,0,t.width,t.height),i=s.data;for(let l=0;l<i.length;l++)i[l]=T2(i[l]/255)*255;return a.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(T2(e[a]/255)*255):e[a]=T2(e[a]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ba=0,Q3=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ba++}),this.uuid=m4(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let l=0,r=s.length;l<r;l++)s[l].isDataTexture?i.push(q7(s[l].image)):i.push(q7(s[l]))}else i=q7(s);a.url=i}return e||(t.images[this.uuid]=a),a}};function q7(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?l6.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ia=0,W7=new q,D0=class c extends R2{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,a=$2,s=$2,i=X0,l=s3,r=U0,h=u2,n=c.DEFAULT_ANISOTROPY,o=O2){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ia++}),this.uuid=m4(),this.name="",this.source=new Q3(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=i,this.minFilter=l,this.anisotropy=n,this.format=r,this.internalFormat=null,this.type=h,this.offset=new d1(0,0),this.repeat=new d1(1,1),this.center=new d1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new O1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(W7).x}get height(){return this.source.getSize(W7).y}get depth(){return this.source.getSize(W7).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let a=t[e];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==F8)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case K3:t.x=t.x-Math.floor(t.x);break;case $2:t.x=t.x<0?0:1;break;case c6:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case K3:t.y=t.y-Math.floor(t.y);break;case $2:t.y=t.y<0?0:1;break;case c6:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};D0.DEFAULT_IMAGE=null;D0.DEFAULT_MAPPING=F8;D0.DEFAULT_ANISOTROPY=1;var z0=class c{constructor(t=0,e=0,a=0,s=1){c.prototype.isVector4=!0,this.x=t,this.y=e,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,s){return this.x=t,this.y=e,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=this.w,l=t.elements;return this.x=l[0]*e+l[4]*a+l[8]*s+l[12]*i,this.y=l[1]*e+l[5]*a+l[9]*s+l[13]*i,this.z=l[2]*e+l[6]*a+l[10]*s+l[14]*i,this.w=l[3]*e+l[7]*a+l[11]*s+l[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,a,s,i,h=t.elements,n=h[0],o=h[4],u=h[8],p=h[1],v=h[5],d=h[9],f=h[2],g=h[6],m=h[10];if(Math.abs(o-p)<.01&&Math.abs(u-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(o+p)<.1&&Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(n+v+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(n+1)/2,z=(v+1)/2,_=(m+1)/2,S=(o+p)/4,k=(u+f)/4,Z=(d+g)/4;return M>z&&M>_?M<.01?(a=0,s=.707106781,i=.707106781):(a=Math.sqrt(M),s=S/a,i=k/a):z>_?z<.01?(a=.707106781,s=0,i=.707106781):(s=Math.sqrt(z),a=S/s,i=Z/s):_<.01?(a=.707106781,s=.707106781,i=0):(i=Math.sqrt(_),a=k/i,s=Z/i),this.set(a,s,i,e),this}let L=Math.sqrt((g-d)*(g-d)+(u-f)*(u-f)+(p-o)*(p-o));return Math.abs(L)<.001&&(L=1),this.x=(g-d)/L,this.y=(u-f)/L,this.z=(p-o)/L,this.w=Math.acos((n+v+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$1(this.x,t.x,e.x),this.y=$1(this.y,t.y,e.y),this.z=$1(this.z,t.z,e.z),this.w=$1(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$1(this.x,t,e),this.y=$1(this.y,t,e),this.z=$1(this.z,t,e),this.w=$1(this.w,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar($1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},r6=class extends R2{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:X0,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new z0(0,0,t,e),this.scissorTest=!1,this.viewport=new z0(0,0,t,e);let s={width:t,height:e,depth:a.depth},i=new D0(s);this.textures=[];let l=a.count;for(let r=0;r<l;r++)this.textures[r]=i.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(t={}){let e={minFilter:X0,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=a,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Q3(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},z2=class extends r6{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}},N4=class extends D0{constructor(t=null,e=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=O0,this.minFilter=O0,this.wrapR=$2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var n6=class extends D0{constructor(t=null,e=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=O0,this.minFilter=O0,this.wrapR=$2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var M2=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint(s2.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint(s2.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=s2.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let i=a.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let l=0,r=i.count;l<r;l++)t.isMesh===!0?t.getVertexPosition(l,s2):s2.fromBufferAttribute(i,l),s2.applyMatrix4(t.matrixWorld),this.expandByPoint(s2);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),k5.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),k5.copy(a.boundingBox)),k5.applyMatrix4(t.matrixWorld),this.union(k5)}let s=t.children;for(let i=0,l=s.length;i<l;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,s2),s2.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_4),T5.subVectors(this.max,_4),R3.subVectors(t.a,_4),P3.subVectors(t.b,_4),B3.subVectors(t.c,_4),q2.subVectors(P3,R3),W2.subVectors(B3,P3),u3.subVectors(R3,B3);let e=[0,-q2.z,q2.y,0,-W2.z,W2.y,0,-u3.z,u3.y,q2.z,0,-q2.x,W2.z,0,-W2.x,u3.z,0,-u3.x,-q2.y,q2.x,0,-W2.y,W2.x,0,-u3.y,u3.x,0];return!j7(e,R3,P3,B3,T5)||(e=[1,0,0,0,1,0,0,0,1],!j7(e,R3,P3,B3,T5))?!1:(F5.crossVectors(q2,W2),e=[F5.x,F5.y,F5.z],j7(e,R3,P3,B3,T5))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,s2).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(s2).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(S2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),S2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),S2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),S2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),S2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),S2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),S2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),S2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(S2),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},S2=[new q,new q,new q,new q,new q,new q,new q,new q],s2=new q,k5=new M2,R3=new q,P3=new q,B3=new q,q2=new q,W2=new q,u3=new q,_4=new q,T5=new q,F5=new q,m3=new q;function j7(c,t,e,a,s){for(let i=0,l=c.length-3;i<=l;i+=3){m3.fromArray(c,i);let r=s.x*Math.abs(m3.x)+s.y*Math.abs(m3.y)+s.z*Math.abs(m3.z),h=t.dot(m3),n=e.dot(m3),o=a.dot(m3);if(Math.max(-Math.max(h,n,o),Math.min(h,n,o))>r)return!1}return!0}var Na=new M2,H4=new q,X7=new q,t3=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):Na.setFromPoints(t).getCenter(a);let s=0;for(let i=0,l=t.length;i<l;i++)s=Math.max(s,a.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;H4.subVectors(t,this.center);let e=H4.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),s=(a-this.radius)*.5;this.center.addScaledVector(H4,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(X7.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(H4.copy(t.center).add(X7)),this.expandByPoint(H4.copy(t.center).sub(X7))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_2=new q,Y7=new q,Z5=new q,j2=new q,K7=new q,D5=new q,J7=new q,O4=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_2)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_2.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_2.copy(this.origin).addScaledVector(this.direction,e),_2.distanceToSquared(t))}distanceSqToSegment(t,e,a,s){Y7.copy(t).add(e).multiplyScalar(.5),Z5.copy(e).sub(t).normalize(),j2.copy(this.origin).sub(Y7);let i=t.distanceTo(e)*.5,l=-this.direction.dot(Z5),r=j2.dot(this.direction),h=-j2.dot(Z5),n=j2.lengthSq(),o=Math.abs(1-l*l),u,p,v,d;if(o>0)if(u=l*h-r,p=l*r-h,d=i*o,u>=0)if(p>=-d)if(p<=d){let f=1/o;u*=f,p*=f,v=u*(u+l*p+2*r)+p*(l*u+p+2*h)+n}else p=i,u=Math.max(0,-(l*p+r)),v=-u*u+p*(p+2*h)+n;else p=-i,u=Math.max(0,-(l*p+r)),v=-u*u+p*(p+2*h)+n;else p<=-d?(u=Math.max(0,-(-l*i+r)),p=u>0?-i:Math.min(Math.max(-i,-h),i),v=-u*u+p*(p+2*h)+n):p<=d?(u=0,p=Math.min(Math.max(-i,-h),i),v=p*(p+2*h)+n):(u=Math.max(0,-(l*i+r)),p=u>0?i:Math.min(Math.max(-i,-h),i),v=-u*u+p*(p+2*h)+n);else p=l>0?-i:i,u=Math.max(0,-(l*p+r)),v=-u*u+p*(p+2*h)+n;return a&&a.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Y7).addScaledVector(Z5,p),v}intersectSphere(t,e){_2.subVectors(t.center,this.origin);let a=_2.dot(this.direction),s=_2.dot(_2)-a*a,i=t.radius*t.radius;if(s>i)return null;let l=Math.sqrt(i-s),r=a-l,h=a+l;return h<0?null:r<0?this.at(h,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,s,i,l,r,h,n=1/this.direction.x,o=1/this.direction.y,u=1/this.direction.z,p=this.origin;return n>=0?(a=(t.min.x-p.x)*n,s=(t.max.x-p.x)*n):(a=(t.max.x-p.x)*n,s=(t.min.x-p.x)*n),o>=0?(i=(t.min.y-p.y)*o,l=(t.max.y-p.y)*o):(i=(t.max.y-p.y)*o,l=(t.min.y-p.y)*o),a>l||i>s||((i>a||isNaN(a))&&(a=i),(l<s||isNaN(s))&&(s=l),u>=0?(r=(t.min.z-p.z)*u,h=(t.max.z-p.z)*u):(r=(t.max.z-p.z)*u,h=(t.min.z-p.z)*u),a>h||r>s)||((r>a||a!==a)&&(a=r),(h<s||s!==s)&&(s=h),s<0)?null:this.at(a>=0?a:s,e)}intersectsBox(t){return this.intersectBox(t,_2)!==null}intersectTriangle(t,e,a,s,i){K7.subVectors(e,t),D5.subVectors(a,t),J7.crossVectors(K7,D5);let l=this.direction.dot(J7),r;if(l>0){if(s)return null;r=1}else if(l<0)r=-1,l=-l;else return null;j2.subVectors(this.origin,t);let h=r*this.direction.dot(D5.crossVectors(j2,D5));if(h<0)return null;let n=r*this.direction.dot(K7.cross(j2));if(n<0||h+n>l)return null;let o=-r*j2.dot(J7);return o<0?null:this.at(o/l,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},r0=class c{constructor(t,e,a,s,i,l,r,h,n,o,u,p,v,d,f,g){c.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,l,r,h,n,o,u,p,v,d,f,g)}set(t,e,a,s,i,l,r,h,n,o,u,p,v,d,f,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=a,m[12]=s,m[1]=i,m[5]=l,m[9]=r,m[13]=h,m[2]=n,m[6]=o,m[10]=u,m[14]=p,m[3]=v,m[7]=d,m[11]=f,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){let e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,a=t.elements,s=1/I3.setFromMatrixColumn(t,0).length(),i=1/I3.setFromMatrixColumn(t,1).length(),l=1/I3.setFromMatrixColumn(t,2).length();return e[0]=a[0]*s,e[1]=a[1]*s,e[2]=a[2]*s,e[3]=0,e[4]=a[4]*i,e[5]=a[5]*i,e[6]=a[6]*i,e[7]=0,e[8]=a[8]*l,e[9]=a[9]*l,e[10]=a[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,a=t.x,s=t.y,i=t.z,l=Math.cos(a),r=Math.sin(a),h=Math.cos(s),n=Math.sin(s),o=Math.cos(i),u=Math.sin(i);if(t.order==="XYZ"){let p=l*o,v=l*u,d=r*o,f=r*u;e[0]=h*o,e[4]=-h*u,e[8]=n,e[1]=v+d*n,e[5]=p-f*n,e[9]=-r*h,e[2]=f-p*n,e[6]=d+v*n,e[10]=l*h}else if(t.order==="YXZ"){let p=h*o,v=h*u,d=n*o,f=n*u;e[0]=p+f*r,e[4]=d*r-v,e[8]=l*n,e[1]=l*u,e[5]=l*o,e[9]=-r,e[2]=v*r-d,e[6]=f+p*r,e[10]=l*h}else if(t.order==="ZXY"){let p=h*o,v=h*u,d=n*o,f=n*u;e[0]=p-f*r,e[4]=-l*u,e[8]=d+v*r,e[1]=v+d*r,e[5]=l*o,e[9]=f-p*r,e[2]=-l*n,e[6]=r,e[10]=l*h}else if(t.order==="ZYX"){let p=l*o,v=l*u,d=r*o,f=r*u;e[0]=h*o,e[4]=d*n-v,e[8]=p*n+f,e[1]=h*u,e[5]=f*n+p,e[9]=v*n-d,e[2]=-n,e[6]=r*h,e[10]=l*h}else if(t.order==="YZX"){let p=l*h,v=l*n,d=r*h,f=r*n;e[0]=h*o,e[4]=f-p*u,e[8]=d*u+v,e[1]=u,e[5]=l*o,e[9]=-r*o,e[2]=-n*o,e[6]=v*u+d,e[10]=p-f*u}else if(t.order==="XZY"){let p=l*h,v=l*n,d=r*h,f=r*n;e[0]=h*o,e[4]=-u,e[8]=n*o,e[1]=p*u+f,e[5]=l*o,e[9]=v*u-d,e[2]=d*u-v,e[6]=r*o,e[10]=f*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Oa,t,Ua)}lookAt(t,e,a){let s=this.elements;return W0.subVectors(t,e),W0.lengthSq()===0&&(W0.z=1),W0.normalize(),X2.crossVectors(a,W0),X2.lengthSq()===0&&(Math.abs(a.z)===1?W0.x+=1e-4:W0.z+=1e-4,W0.normalize(),X2.crossVectors(a,W0)),X2.normalize(),R5.crossVectors(W0,X2),s[0]=X2.x,s[4]=R5.x,s[8]=W0.x,s[1]=X2.y,s[5]=R5.y,s[9]=W0.y,s[2]=X2.z,s[6]=R5.z,s[10]=W0.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,l=a[0],r=a[4],h=a[8],n=a[12],o=a[1],u=a[5],p=a[9],v=a[13],d=a[2],f=a[6],g=a[10],m=a[14],L=a[3],M=a[7],z=a[11],_=a[15],S=s[0],k=s[4],Z=s[8],w=s[12],C=s[1],D=s[5],F=s[9],U=s[13],X=s[2],a1=s[6],J=s[10],$=s[14],B=s[3],g1=s[7],f1=s[11],H1=s[15];return i[0]=l*S+r*C+h*X+n*B,i[4]=l*k+r*D+h*a1+n*g1,i[8]=l*Z+r*F+h*J+n*f1,i[12]=l*w+r*U+h*$+n*H1,i[1]=o*S+u*C+p*X+v*B,i[5]=o*k+u*D+p*a1+v*g1,i[9]=o*Z+u*F+p*J+v*f1,i[13]=o*w+u*U+p*$+v*H1,i[2]=d*S+f*C+g*X+m*B,i[6]=d*k+f*D+g*a1+m*g1,i[10]=d*Z+f*F+g*J+m*f1,i[14]=d*w+f*U+g*$+m*H1,i[3]=L*S+M*C+z*X+_*B,i[7]=L*k+M*D+z*a1+_*g1,i[11]=L*Z+M*F+z*J+_*f1,i[15]=L*w+M*U+z*$+_*H1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[4],s=t[8],i=t[12],l=t[1],r=t[5],h=t[9],n=t[13],o=t[2],u=t[6],p=t[10],v=t[14],d=t[3],f=t[7],g=t[11],m=t[15];return d*(+i*h*u-s*n*u-i*r*p+a*n*p+s*r*v-a*h*v)+f*(+e*h*v-e*n*p+i*l*p-s*l*v+s*n*o-i*h*o)+g*(+e*n*u-e*r*v-i*l*u+a*l*v+i*r*o-a*n*o)+m*(-s*r*o-e*h*u+e*r*p+s*l*u-a*l*p+a*h*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=a),this}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],u=t[9],p=t[10],v=t[11],d=t[12],f=t[13],g=t[14],m=t[15],L=u*g*n-f*p*n+f*h*v-r*g*v-u*h*m+r*p*m,M=d*p*n-o*g*n-d*h*v+l*g*v+o*h*m-l*p*m,z=o*f*n-d*u*n+d*r*v-l*f*v-o*r*m+l*u*m,_=d*u*h-o*f*h-d*r*p+l*f*p+o*r*g-l*u*g,S=e*L+a*M+s*z+i*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/S;return t[0]=L*k,t[1]=(f*p*i-u*g*i-f*s*v+a*g*v+u*s*m-a*p*m)*k,t[2]=(r*g*i-f*h*i+f*s*n-a*g*n-r*s*m+a*h*m)*k,t[3]=(u*h*i-r*p*i-u*s*n+a*p*n+r*s*v-a*h*v)*k,t[4]=M*k,t[5]=(o*g*i-d*p*i+d*s*v-e*g*v-o*s*m+e*p*m)*k,t[6]=(d*h*i-l*g*i-d*s*n+e*g*n+l*s*m-e*h*m)*k,t[7]=(l*p*i-o*h*i+o*s*n-e*p*n-l*s*v+e*h*v)*k,t[8]=z*k,t[9]=(d*u*i-o*f*i-d*a*v+e*f*v+o*a*m-e*u*m)*k,t[10]=(l*f*i-d*r*i+d*a*n-e*f*n-l*a*m+e*r*m)*k,t[11]=(o*r*i-l*u*i-o*a*n+e*u*n+l*a*v-e*r*v)*k,t[12]=_*k,t[13]=(o*f*s-d*u*s+d*a*p-e*f*p-o*a*g+e*u*g)*k,t[14]=(d*r*s-l*f*s-d*a*h+e*f*h+l*a*g-e*r*g)*k,t[15]=(l*u*s-o*r*s+o*a*h-e*u*h-l*a*p+e*r*p)*k,this}scale(t){let e=this.elements,a=t.x,s=t.y,i=t.z;return e[0]*=a,e[4]*=s,e[8]*=i,e[1]*=a,e[5]*=s,e[9]*=i,e[2]*=a,e[6]*=s,e[10]*=i,e[3]*=a,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,s))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let a=Math.cos(e),s=Math.sin(e),i=1-a,l=t.x,r=t.y,h=t.z,n=i*l,o=i*r;return this.set(n*l+a,n*r-s*h,n*h+s*r,0,n*r+s*h,o*r+a,o*h-s*l,0,n*h-s*r,o*h+s*l,i*h*h+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,s,i,l){return this.set(1,a,i,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,a){let s=this.elements,i=e._x,l=e._y,r=e._z,h=e._w,n=i+i,o=l+l,u=r+r,p=i*n,v=i*o,d=i*u,f=l*o,g=l*u,m=r*u,L=h*n,M=h*o,z=h*u,_=a.x,S=a.y,k=a.z;return s[0]=(1-(f+m))*_,s[1]=(v+z)*_,s[2]=(d-M)*_,s[3]=0,s[4]=(v-z)*S,s[5]=(1-(p+m))*S,s[6]=(g+L)*S,s[7]=0,s[8]=(d+M)*k,s[9]=(g-L)*k,s[10]=(1-(p+f))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,a){let s=this.elements,i=I3.set(s[0],s[1],s[2]).length(),l=I3.set(s[4],s[5],s[6]).length(),r=I3.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],i2.copy(this);let n=1/i,o=1/l,u=1/r;return i2.elements[0]*=n,i2.elements[1]*=n,i2.elements[2]*=n,i2.elements[4]*=o,i2.elements[5]*=o,i2.elements[6]*=o,i2.elements[8]*=u,i2.elements[9]*=u,i2.elements[10]*=u,e.setFromRotationMatrix(i2),a.x=i,a.y=l,a.z=r,this}makePerspective(t,e,a,s,i,l,r=r2,h=!1){let n=this.elements,o=2*i/(e-t),u=2*i/(a-s),p=(e+t)/(e-t),v=(a+s)/(a-s),d,f;if(h)d=i/(l-i),f=l*i/(l-i);else if(r===r2)d=-(l+i)/(l-i),f=-2*l*i/(l-i);else if(r===B4)d=-l/(l-i),f=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=p,n[12]=0,n[1]=0,n[5]=u,n[9]=v,n[13]=0,n[2]=0,n[6]=0,n[10]=d,n[14]=f,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(t,e,a,s,i,l,r=r2,h=!1){let n=this.elements,o=2/(e-t),u=2/(a-s),p=-(e+t)/(e-t),v=-(a+s)/(a-s),d,f;if(h)d=1/(l-i),f=l/(l-i);else if(r===r2)d=-2/(l-i),f=-(l+i)/(l-i);else if(r===B4)d=-1/(l-i),f=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=0,n[12]=p,n[1]=0,n[5]=u,n[9]=0,n[13]=v,n[2]=0,n[6]=0,n[10]=d,n[14]=f,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<16;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}},I3=new q,i2=new r0,Oa=new q(0,0,0),Ua=new q(1,1,1),X2=new q,R5=new q,W0=new q,j9=new r0,X9=new P2,n2=class c{constructor(t=0,e=0,a=0,s=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,s=this._order){return this._x=t,this._y=e,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){let s=t.elements,i=s[0],l=s[4],r=s[8],h=s[1],n=s[5],o=s[9],u=s[2],p=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin($1(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-o,v),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(p,n),this._z=0);break;case"YXZ":this._x=Math.asin(-$1(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(r,v),this._z=Math.atan2(h,n)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin($1(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,v),this._z=Math.atan2(-l,n)):(this._y=0,this._z=Math.atan2(h,i));break;case"ZYX":this._y=Math.asin(-$1(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,v),this._z=Math.atan2(h,i)):(this._x=0,this._z=Math.atan2(-l,n));break;case"YZX":this._z=Math.asin($1(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,n),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(r,v));break;case"XZY":this._z=Math.asin(-$1(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(p,n),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-o,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return j9.makeRotationFromQuaternion(t),this.setFromRotationMatrix(j9,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return X9.setFromEuler(this),this.setFromQuaternion(X9,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};n2.DEFAULT_ORDER="XYZ";var t4=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ga=0,Y9=new q,N3=new P2,H2=new r0,P5=new q,V4=new q,qa=new q,Wa=new P2,K9=new q(1,0,0),J9=new q(0,1,0),$9=new q(0,0,1),Q9={type:"added"},ja={type:"removed"},O3={type:"childadded",child:null},$7={type:"childremoved",child:null},R0=class c extends R2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=m4(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new q,e=new n2,a=new P2,s=new q(1,1,1);function i(){a.setFromEuler(e,!1)}function l(){e.setFromQuaternion(a,void 0,!1)}e._onChange(i),a._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new r0},normalMatrix:{value:new O1}}),this.matrix=new r0,this.matrixWorld=new r0,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new t4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return N3.setFromAxisAngle(t,e),this.quaternion.multiply(N3),this}rotateOnWorldAxis(t,e){return N3.setFromAxisAngle(t,e),this.quaternion.premultiply(N3),this}rotateX(t){return this.rotateOnAxis(K9,t)}rotateY(t){return this.rotateOnAxis(J9,t)}rotateZ(t){return this.rotateOnAxis($9,t)}translateOnAxis(t,e){return Y9.copy(t).applyQuaternion(this.quaternion),this.position.add(Y9.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(K9,t)}translateY(t){return this.translateOnAxis(J9,t)}translateZ(t){return this.translateOnAxis($9,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(H2.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?P5.copy(t):P5.set(t,e,a);let s=this.parent;this.updateWorldMatrix(!0,!1),V4.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?H2.lookAt(V4,P5,this.up):H2.lookAt(P5,V4,this.up),this.quaternion.setFromRotationMatrix(H2),s&&(H2.extractRotation(s.matrixWorld),N3.setFromRotationMatrix(H2),this.quaternion.premultiply(N3.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Q9),O3.child=t,this.dispatchEvent(O3),O3.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ja),$7.child=t,this.dispatchEvent($7),$7.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),H2.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),H2.multiply(t.parent.matrixWorld)),t.applyMatrix4(H2),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Q9),O3.child=t,this.dispatchEvent(O3),O3.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,s=this.children.length;a<s;a++){let l=this.children[a].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V4,t,qa),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V4,Wa,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let i=0,l=s.length;i<l;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let h=r.shapes;if(Array.isArray(h))for(let n=0,o=h.length;n<o;n++){let u=h[n];i(t.shapes,u)}else i(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let h=0,n=this.material.length;h<n;h++)r.push(i(t.materials,this.material[h]));s.material=r}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let h=this.animations[r];s.animations.push(i(t.animations,h))}}if(e){let r=l(t.geometries),h=l(t.materials),n=l(t.textures),o=l(t.images),u=l(t.shapes),p=l(t.skeletons),v=l(t.animations),d=l(t.nodes);r.length>0&&(a.geometries=r),h.length>0&&(a.materials=h),n.length>0&&(a.textures=n),o.length>0&&(a.images=o),u.length>0&&(a.shapes=u),p.length>0&&(a.skeletons=p),v.length>0&&(a.animations=v),d.length>0&&(a.nodes=d)}return a.object=s,a;function l(r){let h=[];for(let n in r){let o=r[n];delete o.metadata,h.push(o)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){let s=t.children[a];this.add(s.clone())}return this}};R0.DEFAULT_UP=new q(0,1,0);R0.DEFAULT_MATRIX_AUTO_UPDATE=!0;R0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var l2=new q,V2=new q,Q7=new q,E2=new q,U3=new q,G3=new q,tt=new q,t8=new q,e8=new q,a8=new q,c8=new z0,s8=new z0,i8=new z0,J2=class c{constructor(t=new q,e=new q,a=new q){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,s){s.subVectors(a,e),l2.subVectors(t,e),s.cross(l2);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,a,s,i){l2.subVectors(s,e),V2.subVectors(a,e),Q7.subVectors(t,e);let l=l2.dot(l2),r=l2.dot(V2),h=l2.dot(Q7),n=V2.dot(V2),o=V2.dot(Q7),u=l*n-r*r;if(u===0)return i.set(0,0,0),null;let p=1/u,v=(n*h-r*o)*p,d=(l*o-r*h)*p;return i.set(1-v-d,d,v)}static containsPoint(t,e,a,s){return this.getBarycoord(t,e,a,s,E2)===null?!1:E2.x>=0&&E2.y>=0&&E2.x+E2.y<=1}static getInterpolation(t,e,a,s,i,l,r,h){return this.getBarycoord(t,e,a,s,E2)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(i,E2.x),h.addScaledVector(l,E2.y),h.addScaledVector(r,E2.z),h)}static getInterpolatedAttribute(t,e,a,s,i,l){return c8.setScalar(0),s8.setScalar(0),i8.setScalar(0),c8.fromBufferAttribute(t,e),s8.fromBufferAttribute(t,a),i8.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(c8,i.x),l.addScaledVector(s8,i.y),l.addScaledVector(i8,i.z),l}static isFrontFacing(t,e,a,s){return l2.subVectors(a,e),V2.subVectors(t,e),l2.cross(V2).dot(s)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,s){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,a,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return l2.subVectors(this.c,this.b),V2.subVectors(this.a,this.b),l2.cross(V2).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,s,i){return c.getInterpolation(t,this.a,this.b,this.c,e,a,s,i)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let a=this.a,s=this.b,i=this.c,l,r;U3.subVectors(s,a),G3.subVectors(i,a),t8.subVectors(t,a);let h=U3.dot(t8),n=G3.dot(t8);if(h<=0&&n<=0)return e.copy(a);e8.subVectors(t,s);let o=U3.dot(e8),u=G3.dot(e8);if(o>=0&&u<=o)return e.copy(s);let p=h*u-o*n;if(p<=0&&h>=0&&o<=0)return l=h/(h-o),e.copy(a).addScaledVector(U3,l);a8.subVectors(t,i);let v=U3.dot(a8),d=G3.dot(a8);if(d>=0&&v<=d)return e.copy(i);let f=v*n-h*d;if(f<=0&&n>=0&&d<=0)return r=n/(n-d),e.copy(a).addScaledVector(G3,r);let g=o*d-v*u;if(g<=0&&u-o>=0&&v-d>=0)return tt.subVectors(i,s),r=(u-o)/(u-o+(v-d)),e.copy(s).addScaledVector(tt,r);let m=1/(g+f+p);return l=f*m,r=p*m,e.copy(a).addScaledVector(U3,l).addScaledVector(G3,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},le={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Y2={h:0,s:0,l:0},B5={h:0,s:0,l:0};function l8(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var q1=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=w0){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,c0.colorSpaceToWorking(this,e),this}setRGB(t,e,a,s=c0.workingColorSpace){return this.r=t,this.g=e,this.b=a,c0.colorSpaceToWorking(this,s),this}setHSL(t,e,a,s=c0.workingColorSpace){if(t=Ra(t,1),e=$1(e,0,1),a=$1(a,0,1),e===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+e):a+e-a*e,l=2*a-i;this.r=l8(l,i,t+1/3),this.g=l8(l,i,t),this.b=l8(l,i,t-1/3)}return c0.colorSpaceToWorking(this,s),this}setStyle(t,e=w0){function a(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=s[1],r=s[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=s[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=w0){let a=le[t.toLowerCase()];return a!==void 0?this.setHex(a,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=T2(t.r),this.g=T2(t.g),this.b=T2(t.b),this}copyLinearToSRGB(t){return this.r=Y3(t.r),this.g=Y3(t.g),this.b=Y3(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=w0){return c0.workingToColorSpace(V0.copy(this),t),Math.round($1(V0.r*255,0,255))*65536+Math.round($1(V0.g*255,0,255))*256+Math.round($1(V0.b*255,0,255))}getHexString(t=w0){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=c0.workingColorSpace){c0.workingToColorSpace(V0.copy(this),e);let a=V0.r,s=V0.g,i=V0.b,l=Math.max(a,s,i),r=Math.min(a,s,i),h,n,o=(r+l)/2;if(r===l)h=0,n=0;else{let u=l-r;switch(n=o<=.5?u/(l+r):u/(2-l-r),l){case a:h=(s-i)/u+(s<i?6:0);break;case s:h=(i-a)/u+2;break;case i:h=(a-s)/u+4;break}h/=6}return t.h=h,t.s=n,t.l=o,t}getRGB(t,e=c0.workingColorSpace){return c0.workingToColorSpace(V0.copy(this),e),t.r=V0.r,t.g=V0.g,t.b=V0.b,t}getStyle(t=w0){c0.workingToColorSpace(V0.copy(this),t);let e=V0.r,a=V0.g,s=V0.b;return t!==w0?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,e,a){return this.getHSL(Y2),this.setHSL(Y2.h+t,Y2.s+e,Y2.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL(Y2),t.getHSL(B5);let a=O7(Y2.h,B5.h,e),s=O7(Y2.s,B5.s,e),i=O7(Y2.l,B5.l,e);return this.setHSL(a,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*a+i[6]*s,this.g=i[1]*e+i[4]*a+i[7]*s,this.b=i[2]*e+i[5]*a+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},V0=new q1;q1.NAMES=le;var Xa=0,e3=class extends R2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xa++}),this.uuid=m4(),this.name="",this.type="Material",this.blending=d3,this.side=D2,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=e6,this.blendDst=a6,this.blendEquation=Q2,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q1(0,0,0),this.blendAlpha=0,this.depthFunc=f3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f8,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=v3,this.stencilZFail=v3,this.stencilZPass=v3,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==d3&&(a.blending=this.blending),this.side!==D2&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==e6&&(a.blendSrc=this.blendSrc),this.blendDst!==a6&&(a.blendDst=this.blendDst),this.blendEquation!==Q2&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==f3&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f8&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==v3&&(a.stencilFail=this.stencilFail),this.stencilZFail!==v3&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==v3&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(i){let l=[];for(let r in i){let h=i[r];delete h.metadata,l.push(h)}return l}if(e){let i=s(t.textures),l=s(t.images);i.length>0&&(a.textures=i),l.length>0&&(a.images=l)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let s=e.length;a=new Array(s);for(let i=0;i!==s;++i)a[i]=e[i].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},a2=class extends e3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new n2,this.combine=T8,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var x0=new q,I5=new d1,Ya=0,N0=class{constructor(t,e,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ya++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=z8,this.updateRanges=[],this.gpuType=m2,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)I5.fromBufferAttribute(this,e),I5.applyMatrix3(t),this.setXY(e,I5.x,I5.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)x0.fromBufferAttribute(this,e),x0.applyMatrix3(t),this.setXYZ(e,x0.x,x0.y,x0.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)x0.fromBufferAttribute(this,e),x0.applyMatrix4(t),this.setXYZ(e,x0.x,x0.y,x0.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)x0.fromBufferAttribute(this,e),x0.applyNormalMatrix(t),this.setXYZ(e,x0.x,x0.y,x0.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)x0.fromBufferAttribute(this,e),x0.transformDirection(t),this.setXYZ(e,x0.x,x0.y,x0.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=S4(a,this.array)),a}setComponent(t,e,a){return this.normalized&&(a=I0(a,this.array)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=S4(e,this.array)),e}setX(t,e){return this.normalized&&(e=I0(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=S4(e,this.array)),e}setY(t,e){return this.normalized&&(e=I0(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=S4(e,this.array)),e}setZ(t,e){return this.normalized&&(e=I0(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=S4(e,this.array)),e}setW(t,e){return this.normalized&&(e=I0(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=I0(e,this.array),a=I0(a,this.array)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,s){return t*=this.itemSize,this.normalized&&(e=I0(e,this.array),a=I0(a,this.array),s=I0(s,this.array)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,e,a,s,i){return t*=this.itemSize,this.normalized&&(e=I0(e,this.array),a=I0(a,this.array),s=I0(s,this.array),i=I0(i,this.array)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==z8&&(t.usage=this.usage),t}};var U4=class extends N0{constructor(t,e,a){super(new Uint16Array(t),e,a)}};var G4=class extends N0{constructor(t,e,a){super(new Uint32Array(t),e,a)}};var s0=class extends N0{constructor(t,e,a){super(new Float32Array(t),e,a)}},Ka=0,e2=new r0,r8=new R0,q3=new q,j0=new M2,E4=new M2,L0=new q,S0=class c extends R2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ka++}),this.uuid=m4(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q8(t)?G4:U4)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let i=new O1().getNormalMatrix(t);a.applyNormalMatrix(i),a.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return e2.makeRotationFromQuaternion(t),this.applyMatrix4(e2),this}rotateX(t){return e2.makeRotationX(t),this.applyMatrix4(e2),this}rotateY(t){return e2.makeRotationY(t),this.applyMatrix4(e2),this}rotateZ(t){return e2.makeRotationZ(t),this.applyMatrix4(e2),this}translate(t,e,a){return e2.makeTranslation(t,e,a),this.applyMatrix4(e2),this}scale(t,e,a){return e2.makeScale(t,e,a),this.applyMatrix4(e2),this}lookAt(t){return r8.lookAt(t),r8.updateMatrix(),this.applyMatrix4(r8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q3).negate(),this.translate(q3.x,q3.y,q3.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let a=[];for(let s=0,i=t.length;s<i;s++){let l=t[s];a.push(l.x,l.y,l.z||0)}this.setAttribute("position",new s0(a,3))}else{let a=Math.min(t.length,e.count);for(let s=0;s<a;s++){let i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new M2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let i=e[a];j0.setFromBufferAttribute(i),this.morphTargetsRelative?(L0.addVectors(this.boundingBox.min,j0.min),this.boundingBox.expandByPoint(L0),L0.addVectors(this.boundingBox.max,j0.max),this.boundingBox.expandByPoint(L0)):(this.boundingBox.expandByPoint(j0.min),this.boundingBox.expandByPoint(j0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new t3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let a=this.boundingSphere.center;if(j0.setFromBufferAttribute(t),e)for(let i=0,l=e.length;i<l;i++){let r=e[i];E4.setFromBufferAttribute(r),this.morphTargetsRelative?(L0.addVectors(j0.min,E4.min),j0.expandByPoint(L0),L0.addVectors(j0.max,E4.max),j0.expandByPoint(L0)):(j0.expandByPoint(E4.min),j0.expandByPoint(E4.max))}j0.getCenter(a);let s=0;for(let i=0,l=t.count;i<l;i++)L0.fromBufferAttribute(t,i),s=Math.max(s,a.distanceToSquared(L0));if(e)for(let i=0,l=e.length;i<l;i++){let r=e[i],h=this.morphTargetsRelative;for(let n=0,o=r.count;n<o;n++)L0.fromBufferAttribute(r,n),h&&(q3.fromBufferAttribute(t,n),L0.add(q3)),s=Math.max(s,a.distanceToSquared(L0))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new N0(new Float32Array(4*a.count),4));let l=this.getAttribute("tangent"),r=[],h=[];for(let Z=0;Z<a.count;Z++)r[Z]=new q,h[Z]=new q;let n=new q,o=new q,u=new q,p=new d1,v=new d1,d=new d1,f=new q,g=new q;function m(Z,w,C){n.fromBufferAttribute(a,Z),o.fromBufferAttribute(a,w),u.fromBufferAttribute(a,C),p.fromBufferAttribute(i,Z),v.fromBufferAttribute(i,w),d.fromBufferAttribute(i,C),o.sub(n),u.sub(n),v.sub(p),d.sub(p);let D=1/(v.x*d.y-d.x*v.y);isFinite(D)&&(f.copy(o).multiplyScalar(d.y).addScaledVector(u,-v.y).multiplyScalar(D),g.copy(u).multiplyScalar(v.x).addScaledVector(o,-d.x).multiplyScalar(D),r[Z].add(f),r[w].add(f),r[C].add(f),h[Z].add(g),h[w].add(g),h[C].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let Z=0,w=L.length;Z<w;++Z){let C=L[Z],D=C.start,F=C.count;for(let U=D,X=D+F;U<X;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new q,z=new q,_=new q,S=new q;function k(Z){_.fromBufferAttribute(s,Z),S.copy(_);let w=r[Z];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),z.crossVectors(S,w);let D=z.dot(h[Z])<0?-1:1;l.setXYZW(Z,M.x,M.y,M.z,D)}for(let Z=0,w=L.length;Z<w;++Z){let C=L[Z],D=C.start,F=C.count;for(let U=D,X=D+F;U<X;U+=3)k(t.getX(U+0)),k(t.getX(U+1)),k(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new N0(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let p=0,v=a.count;p<v;p++)a.setXYZ(p,0,0,0);let s=new q,i=new q,l=new q,r=new q,h=new q,n=new q,o=new q,u=new q;if(t)for(let p=0,v=t.count;p<v;p+=3){let d=t.getX(p+0),f=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),i.fromBufferAttribute(e,f),l.fromBufferAttribute(e,g),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),r.fromBufferAttribute(a,d),h.fromBufferAttribute(a,f),n.fromBufferAttribute(a,g),r.add(o),h.add(o),n.add(o),a.setXYZ(d,r.x,r.y,r.z),a.setXYZ(f,h.x,h.y,h.z),a.setXYZ(g,n.x,n.y,n.z)}else for(let p=0,v=e.count;p<v;p+=3)s.fromBufferAttribute(e,p+0),i.fromBufferAttribute(e,p+1),l.fromBufferAttribute(e,p+2),o.subVectors(l,i),u.subVectors(s,i),o.cross(u),a.setXYZ(p+0,o.x,o.y,o.z),a.setXYZ(p+1,o.x,o.y,o.z),a.setXYZ(p+2,o.x,o.y,o.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)L0.fromBufferAttribute(t,e),L0.normalize(),t.setXYZ(e,L0.x,L0.y,L0.z)}toNonIndexed(){function t(r,h){let n=r.array,o=r.itemSize,u=r.normalized,p=new n.constructor(h.length*o),v=0,d=0;for(let f=0,g=h.length;f<g;f++){r.isInterleavedBufferAttribute?v=h[f]*r.data.stride+r.offset:v=h[f]*o;for(let m=0;m<o;m++)p[d++]=n[v++]}return new N0(p,o,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,a=this.index.array,s=this.attributes;for(let r in s){let h=s[r],n=t(h,a);e.setAttribute(r,n)}let i=this.morphAttributes;for(let r in i){let h=[],n=i[r];for(let o=0,u=n.length;o<u;o++){let p=n[o],v=t(p,a);h.push(v)}e.morphAttributes[r]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let r=0,h=l.length;r<h;r++){let n=l[r];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let n in h)h[n]!==void 0&&(t[n]=h[n]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let a=this.attributes;for(let h in a){let n=a[h];t.data.attributes[h]=n.toJSON(t.data)}let s={},i=!1;for(let h in this.morphAttributes){let n=this.morphAttributes[h],o=[];for(let u=0,p=n.length;u<p;u++){let v=n[u];o.push(v.toJSON(t.data))}o.length>0&&(s[h]=o,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let s=t.attributes;for(let n in s){let o=s[n];this.setAttribute(n,o.clone(e))}let i=t.morphAttributes;for(let n in i){let o=[],u=i[n];for(let p=0,v=u.length;p<v;p++)o.push(u[p].clone(e));this.morphAttributes[n]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let n=0,o=l.length;n<o;n++){let u=l[n];this.addGroup(u.start,u.count,u.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},et=new r0,p3=new O4,N5=new t3,at=new q,O5=new q,U5=new q,G5=new q,n8=new q,q5=new q,ct=new q,W5=new q,u0=class extends R0{constructor(t=new S0,e=new a2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=s.length;i<l;i++){let r=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(t,e){let a=this.geometry,s=a.attributes.position,i=a.morphAttributes.position,l=a.morphTargetsRelative;e.fromBufferAttribute(s,t);let r=this.morphTargetInfluences;if(i&&r){q5.set(0,0,0);for(let h=0,n=i.length;h<n;h++){let o=r[h],u=i[h];o!==0&&(n8.fromBufferAttribute(u,t),l?q5.addScaledVector(n8,o):q5.addScaledVector(n8.sub(e),o))}e.add(q5)}return e}raycast(t,e){let a=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),N5.copy(a.boundingSphere),N5.applyMatrix4(i),p3.copy(t.ray).recast(t.near),!(N5.containsPoint(p3.origin)===!1&&(p3.intersectSphere(N5,at)===null||p3.origin.distanceToSquared(at)>(t.far-t.near)**2))&&(et.copy(i).invert(),p3.copy(t.ray).applyMatrix4(et),!(a.boundingBox!==null&&p3.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,p3)))}_computeIntersections(t,e,a){let s,i=this.geometry,l=this.material,r=i.index,h=i.attributes.position,n=i.attributes.uv,o=i.attributes.uv1,u=i.attributes.normal,p=i.groups,v=i.drawRange;if(r!==null)if(Array.isArray(l))for(let d=0,f=p.length;d<f;d++){let g=p[d],m=l[g.materialIndex],L=Math.max(g.start,v.start),M=Math.min(r.count,Math.min(g.start+g.count,v.start+v.count));for(let z=L,_=M;z<_;z+=3){let S=r.getX(z),k=r.getX(z+1),Z=r.getX(z+2);s=j5(this,m,t,a,n,o,u,S,k,Z),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,v.start),f=Math.min(r.count,v.start+v.count);for(let g=d,m=f;g<m;g+=3){let L=r.getX(g),M=r.getX(g+1),z=r.getX(g+2);s=j5(this,l,t,a,n,o,u,L,M,z),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(l))for(let d=0,f=p.length;d<f;d++){let g=p[d],m=l[g.materialIndex],L=Math.max(g.start,v.start),M=Math.min(h.count,Math.min(g.start+g.count,v.start+v.count));for(let z=L,_=M;z<_;z+=3){let S=z,k=z+1,Z=z+2;s=j5(this,m,t,a,n,o,u,S,k,Z),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,v.start),f=Math.min(h.count,v.start+v.count);for(let g=d,m=f;g<m;g+=3){let L=g,M=g+1,z=g+2;s=j5(this,l,t,a,n,o,u,L,M,z),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ja(c,t,e,a,s,i,l,r){let h;if(t.side===_0?h=a.intersectTriangle(l,i,s,!0,r):h=a.intersectTriangle(s,i,l,t.side===D2,r),h===null)return null;W5.copy(r),W5.applyMatrix4(c.matrixWorld);let n=e.ray.origin.distanceTo(W5);return n<e.near||n>e.far?null:{distance:n,point:W5.clone(),object:c}}function j5(c,t,e,a,s,i,l,r,h,n){c.getVertexPosition(r,O5),c.getVertexPosition(h,U5),c.getVertexPosition(n,G5);let o=Ja(c,t,e,a,O5,U5,G5,ct);if(o){let u=new q;J2.getBarycoord(ct,O5,U5,G5,u),s&&(o.uv=J2.getInterpolatedAttribute(s,r,h,n,u,new d1)),i&&(o.uv1=J2.getInterpolatedAttribute(i,r,h,n,u,new d1)),l&&(o.normal=J2.getInterpolatedAttribute(l,r,h,n,u,new q),o.normal.dot(a.direction)>0&&o.normal.multiplyScalar(-1));let p={a:r,b:h,c:n,normal:new q,materialIndex:0};J2.getNormal(O5,U5,G5,p.normal),o.face=p,o.barycoord=u}return o}var B2=class c extends S0{constructor(t=1,e=1,a=1,s=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:s,heightSegments:i,depthSegments:l};let r=this;s=Math.floor(s),i=Math.floor(i),l=Math.floor(l);let h=[],n=[],o=[],u=[],p=0,v=0;d("z","y","x",-1,-1,a,e,t,l,i,0),d("z","y","x",1,-1,a,e,-t,l,i,1),d("x","z","y",1,1,t,a,e,s,l,2),d("x","z","y",1,-1,t,a,-e,s,l,3),d("x","y","z",1,-1,t,e,a,s,i,4),d("x","y","z",-1,-1,t,e,-a,s,i,5),this.setIndex(h),this.setAttribute("position",new s0(n,3)),this.setAttribute("normal",new s0(o,3)),this.setAttribute("uv",new s0(u,2));function d(f,g,m,L,M,z,_,S,k,Z,w){let C=z/k,D=_/Z,F=z/2,U=_/2,X=S/2,a1=k+1,J=Z+1,$=0,B=0,g1=new q;for(let f1=0;f1<J;f1++){let H1=f1*D-U;for(let R1=0;R1<a1;R1++){let a0=R1*C-F;g1[f]=a0*L,g1[g]=H1*M,g1[m]=X,n.push(g1.x,g1.y,g1.z),g1[f]=0,g1[g]=0,g1[m]=S>0?1:-1,o.push(g1.x,g1.y,g1.z),u.push(R1/k),u.push(1-f1/Z),$+=1}}for(let f1=0;f1<Z;f1++)for(let H1=0;H1<k;H1++){let R1=p+H1+a1*f1,a0=p+H1+a1*(f1+1),N=p+(H1+1)+a1*(f1+1),R=p+(H1+1)+a1*f1;h.push(R1,a0,R),h.push(a0,N,R),B+=6}r.addGroup(v,B,w),v+=B,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function L3(c){let t={};for(let e in c){t[e]={};for(let a in c[e]){let s=c[e][a];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=s.clone():Array.isArray(s)?t[e][a]=s.slice():t[e][a]=s}}return t}function T0(c){let t={};for(let e=0;e<c.length;e++){let a=L3(c[e]);for(let s in a)t[s]=a[s]}return t}function $a(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}function W8(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:c0.workingColorSpace}var re={clone:L3,merge:T0},Qa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,h2=class extends e3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qa,this.fragmentShader=tc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=L3(t.uniforms),this.uniformsGroups=$a(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let a={};for(let s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}},q4=class extends R0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new r0,this.projectionMatrix=new r0,this.projectionMatrixInverse=new r0,this.coordinateSystem=r2,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},K2=new q,st=new d1,it=new d1,E0=class extends q4{constructor(t=50,e=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=i6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(N7*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return i6*2*Math.atan(Math.tan(N7*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){K2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(K2.x,K2.y).multiplyScalar(-t/K2.z),K2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(K2.x,K2.y).multiplyScalar(-t/K2.z)}getViewSize(t,e){return this.getViewBounds(t,st,it),e.subVectors(it,st)}setViewOffset(t,e,a,s,i,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(N7*.5*this.fov)/this.zoom,a=2*e,s=this.aspect*a,i=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,n=l.fullHeight;i+=l.offsetX*s/h,e-=l.offsetY*a/n,s*=l.width/h,a*=l.height/n}let r=this.filmOffset;r!==0&&(i+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},W3=-90,j3=1,h6=class extends R0{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new E0(W3,j3,t,e);s.layers=this.layers,this.add(s);let i=new E0(W3,j3,t,e);i.layers=this.layers,this.add(i);let l=new E0(W3,j3,t,e);l.layers=this.layers,this.add(l);let r=new E0(W3,j3,t,e);r.layers=this.layers,this.add(r);let h=new E0(W3,j3,t,e);h.layers=this.layers,this.add(h);let n=new E0(W3,j3,t,e);n.layers=this.layers,this.add(n)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[a,s,i,l,r,h]=e;for(let n of e)this.remove(n);if(t===r2)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===B4)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let n of e)this.add(n),n.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,l,r,h,n,o]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let f=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,s),t.render(e,i),t.setRenderTarget(a,1,s),t.render(e,l),t.setRenderTarget(a,2,s),t.render(e,r),t.setRenderTarget(a,3,s),t.render(e,h),t.setRenderTarget(a,4,s),t.render(e,n),a.texture.generateMipmaps=f,t.setRenderTarget(a,5,s),t.render(e,o),t.setRenderTarget(u,p,v),t.xr.enabled=d,a.texture.needsPMREMUpdate=!0}},W4=class extends D0{constructor(t=[],e=C3,a,s,i,l,r,h,n,o){super(t,e,a,s,i,l,r,h,n,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},o6=class extends z2{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new W4(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new B2(5,5,5),i=new h2({name:"CubemapFromEquirect",uniforms:L3(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:_0,blending:I2});i.uniforms.tEquirect.value=e;let l=new u0(s,i),r=e.minFilter;return e.minFilter===s3&&(e.minFilter=X0),new h6(1,10,this).update(t,l),e.minFilter=r,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,a=!0,s=!0){let i=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,a,s);t.setRenderTarget(i)}},k0=class extends R0{constructor(){super(),this.isGroup=!0,this.type="Group"}},ec={type:"move"},e4=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new k0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new k0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new k0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let s=null,i=null,l=null,r=this._targetRay,h=this._grip,n=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(n&&t.hand){l=!0;for(let f of t.hand.values()){let g=e.getJointPose(f,a),m=this._getHandJoint(n,f);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let o=n.joints["index-finger-tip"],u=n.joints["thumb-tip"],p=o.position.distanceTo(u.position),v=.02,d=.005;n.inputState.pinching&&p>v+d?(n.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!n.inputState.pinching&&p<=v-d&&(n.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,a),i!==null&&(h.matrix.fromArray(i.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,i.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(i.linearVelocity)):h.hasLinearVelocity=!1,i.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(i.angularVelocity)):h.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,a),s===null&&i!==null&&(s=i),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(ec)))}return r!==null&&(r.visible=s!==null),h!==null&&(h.visible=i!==null),n!==null&&(n.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let a=new k0;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}};var a4=class extends R0{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new n2,this.environmentIntensity=1,this.environmentRotation=new n2,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var c4=class extends D0{constructor(t=null,e=1,a=1,s,i,l,r,h,n=O0,o=O0,u,p){super(null,l,r,h,n,o,s,i,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var j4=class extends N0{constructor(t,e,a,s=1){super(t,e,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},X3=new r0,lt=new r0,X5=[],rt=new M2,ac=new r0,k4=new u0,T4=new t3,X4=class extends u0{constructor(t,e,a){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new j4(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<a;s++)this.setMatrixAt(s,ac)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new M2),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,X3),rt.copy(t.boundingBox).applyMatrix4(X3),this.boundingBox.union(rt)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new t3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,X3),T4.copy(t.boundingSphere).applyMatrix4(X3),this.boundingSphere.union(T4)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let a=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=a.length+1,l=t*i+1;for(let r=0;r<a.length;r++)a[r]=s[l+r]}raycast(t,e){let a=this.matrixWorld,s=this.count;if(k4.geometry=this.geometry,k4.material=this.material,k4.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),T4.copy(this.boundingSphere),T4.applyMatrix4(a),t.ray.intersectsSphere(T4)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,X3),lt.multiplyMatrices(a,X3),k4.matrixWorld=lt,k4.raycast(t,X5);for(let l=0,r=X5.length;l<r;l++){let h=X5[l];h.instanceId=i,h.object=this,e.push(h)}X5.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new j4(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let a=e.morphTargetInfluences,s=a.length+1;this.morphTexture===null&&(this.morphTexture=new c4(new Float32Array(s*this.count),s,this.count,U6,m2));let i=this.morphTexture.source.data.data,l=0;for(let n=0;n<a.length;n++)l+=a[n];let r=this.geometry.morphTargetsRelative?1:1-l,h=s*t;i[h]=r,i.set(a,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},h8=new q,cc=new q,sc=new O1,f2=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,s){return this.normal.set(t,e,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let s=h8.subVectors(a,e).cross(cc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let a=t.delta(h8),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(a,i)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||sc.getNormalMatrix(t),s=this.coplanarPoint(h8).applyMatrix4(t),i=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},g3=new t3,ic=new d1(.5,.5),Y5=new q,s4=class{constructor(t=new f2,e=new f2,a=new f2,s=new f2,i=new f2,l=new f2){this.planes=[t,e,a,s,i,l]}set(t,e,a,s,i,l){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(a),r[3].copy(s),r[4].copy(i),r[5].copy(l),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=r2,a=!1){let s=this.planes,i=t.elements,l=i[0],r=i[1],h=i[2],n=i[3],o=i[4],u=i[5],p=i[6],v=i[7],d=i[8],f=i[9],g=i[10],m=i[11],L=i[12],M=i[13],z=i[14],_=i[15];if(s[0].setComponents(n-l,v-o,m-d,_-L).normalize(),s[1].setComponents(n+l,v+o,m+d,_+L).normalize(),s[2].setComponents(n+r,v+u,m+f,_+M).normalize(),s[3].setComponents(n-r,v-u,m-f,_-M).normalize(),a)s[4].setComponents(h,p,g,z).normalize(),s[5].setComponents(n-h,v-p,m-g,_-z).normalize();else if(s[4].setComponents(n-h,v-p,m-g,_-z).normalize(),e===r2)s[5].setComponents(n+h,v+p,m+g,_+z).normalize();else if(e===B4)s[5].setComponents(h,p,g,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),g3.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),g3.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(g3)}intersectsSprite(t){g3.center.set(0,0,0);let e=ic.distanceTo(t.center);return g3.radius=.7071067811865476+e,g3.applyMatrix4(t.matrixWorld),this.intersectsSphere(g3)}intersectsSphere(t){let e=this.planes,a=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let s=e[a];if(Y5.x=s.normal.x>0?t.max.x:t.min.x,Y5.y=s.normal.y>0?t.max.y:t.min.y,Y5.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Y5)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Y4=class extends D0{constructor(t,e,a,s,i,l,r,h,n){super(t,e,a,s,i,l,r,h,n),this.isCanvasTexture=!0,this.needsUpdate=!0}},K4=class extends D0{constructor(t,e,a=i3,s,i,l,r=O0,h=O0,n,o=J3,u=1){if(o!==J3&&o!==u4)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,i,l,r,h,o,a,n),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Q3(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},J4=class extends D0{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var $4=class c extends S0{constructor(t=1,e=32,a=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:a,thetaLength:s},e=Math.max(3,e);let i=[],l=[],r=[],h=[],n=new q,o=new d1;l.push(0,0,0),r.push(0,0,1),h.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let v=a+u/e*s;n.x=t*Math.cos(v),n.y=t*Math.sin(v),l.push(n.x,n.y,n.z),r.push(0,0,1),o.x=(l[p]/t+1)/2,o.y=(l[p+1]/t+1)/2,h.push(o.x,o.y)}for(let u=1;u<=e;u++)i.push(u,u+1,0);this.setIndex(i),this.setAttribute("position",new s0(l,3)),this.setAttribute("normal",new s0(r,3)),this.setAttribute("uv",new s0(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Q4=class c extends S0{constructor(t=1,e=1,a=1,s=32,i=1,l=!1,r=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:a,radialSegments:s,heightSegments:i,openEnded:l,thetaStart:r,thetaLength:h};let n=this;s=Math.floor(s),i=Math.floor(i);let o=[],u=[],p=[],v=[],d=0,f=[],g=a/2,m=0;L(),l===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(o),this.setAttribute("position",new s0(u,3)),this.setAttribute("normal",new s0(p,3)),this.setAttribute("uv",new s0(v,2));function L(){let z=new q,_=new q,S=0,k=(e-t)/a;for(let Z=0;Z<=i;Z++){let w=[],C=Z/i,D=C*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,X=U*h+r,a1=Math.sin(X),J=Math.cos(X);_.x=D*a1,_.y=-C*a+g,_.z=D*J,u.push(_.x,_.y,_.z),z.set(a1,k,J).normalize(),p.push(z.x,z.y,z.z),v.push(U,1-C),w.push(d++)}f.push(w)}for(let Z=0;Z<s;Z++)for(let w=0;w<i;w++){let C=f[w][Z],D=f[w+1][Z],F=f[w+1][Z+1],U=f[w][Z+1];(t>0||w!==0)&&(o.push(C,D,U),S+=3),(e>0||w!==i-1)&&(o.push(D,F,U),S+=3)}n.addGroup(m,S,0),m+=S}function M(z){let _=d,S=new d1,k=new q,Z=0,w=z===!0?t:e,C=z===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*C,0),p.push(0,C,0),v.push(.5,.5),d++;let D=d;for(let F=0;F<=s;F++){let X=F/s*h+r,a1=Math.cos(X),J=Math.sin(X);k.x=w*J,k.y=g*C,k.z=w*a1,u.push(k.x,k.y,k.z),p.push(0,C,0),S.x=a1*.5+.5,S.y=J*.5*C+.5,v.push(S.x,S.y),d++}for(let F=0;F<s;F++){let U=_+F,X=D+F;z===!0?o.push(X,X+1,U):o.push(X+1,X,U),Z+=3}n.addGroup(m,Z,z===!0?1:2),m+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Y0=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let a=this.getUtoTmapping(t);return this.getPoint(a,e)}getPoints(t=5){let e=[];for(let a=0;a<=t;a++)e.push(this.getPoint(a/t));return e}getSpacedPoints(t=5){let e=[];for(let a=0;a<=t;a++)e.push(this.getPointAt(a/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],a,s=this.getPoint(0),i=0;e.push(0);for(let l=1;l<=t;l++)a=this.getPoint(l/t),i+=a.distanceTo(s),e.push(i),s=a;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let a=this.getLengths(),s=0,i=a.length,l;e?l=e:l=t*a[i-1];let r=0,h=i-1,n;for(;r<=h;)if(s=Math.floor(r+(h-r)/2),n=a[s]-l,n<0)r=s+1;else if(n>0)h=s-1;else{h=s;break}if(s=h,a[s]===l)return s/(i-1);let o=a[s],p=a[s+1]-o,v=(l-o)/p;return(s+v)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);let l=this.getPoint(s),r=this.getPoint(i),h=e||(l.isVector2?new d1:new q);return h.copy(r).sub(l).normalize(),h}getTangentAt(t,e){let a=this.getUtoTmapping(t);return this.getTangent(a,e)}computeFrenetFrames(t,e=!1){let a=new q,s=[],i=[],l=[],r=new q,h=new r0;for(let v=0;v<=t;v++){let d=v/t;s[v]=this.getTangentAt(d,new q)}i[0]=new q,l[0]=new q;let n=Number.MAX_VALUE,o=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);o<=n&&(n=o,a.set(1,0,0)),u<=n&&(n=u,a.set(0,1,0)),p<=n&&a.set(0,0,1),r.crossVectors(s[0],a).normalize(),i[0].crossVectors(s[0],r),l[0].crossVectors(s[0],i[0]);for(let v=1;v<=t;v++){if(i[v]=i[v-1].clone(),l[v]=l[v-1].clone(),r.crossVectors(s[v-1],s[v]),r.length()>Number.EPSILON){r.normalize();let d=Math.acos($1(s[v-1].dot(s[v]),-1,1));i[v].applyMatrix4(h.makeRotationAxis(r,d))}l[v].crossVectors(s[v],i[v])}if(e===!0){let v=Math.acos($1(i[0].dot(i[t]),-1,1));v/=t,s[0].dot(r.crossVectors(i[0],i[t]))>0&&(v=-v);for(let d=1;d<=t;d++)i[d].applyMatrix4(h.makeRotationAxis(s[d],v*d)),l[d].crossVectors(s[d],i[d])}return{tangents:s,normals:i,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},i4=class extends Y0{constructor(t=0,e=0,a=1,s=1,i=0,l=Math.PI*2,r=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=a,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=l,this.aClockwise=r,this.aRotation=h}getPoint(t,e=new d1){let a=e,s=Math.PI*2,i=this.aEndAngle-this.aStartAngle,l=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(l?i=0:i=s),this.aClockwise===!0&&!l&&(i===s?i=-s:i=i-s);let r=this.aStartAngle+t*i,h=this.aX+this.xRadius*Math.cos(r),n=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let o=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=h-this.aX,v=n-this.aY;h=p*o-v*u+this.aX,n=p*u+v*o+this.aY}return a.set(h,n)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},u6=class extends i4{constructor(t,e,a,s,i,l){super(t,e,a,a,s,i,l),this.isArcCurve=!0,this.type="ArcCurve"}};function j8(){let c=0,t=0,e=0,a=0;function s(i,l,r,h){c=i,t=r,e=-3*i+3*l-2*r-h,a=2*i-2*l+r+h}return{initCatmullRom:function(i,l,r,h,n){s(l,r,n*(r-i),n*(h-l))},initNonuniformCatmullRom:function(i,l,r,h,n,o,u){let p=(l-i)/n-(r-i)/(n+o)+(r-l)/o,v=(r-l)/o-(h-l)/(o+u)+(h-r)/u;p*=o,v*=o,s(l,r,p,v)},calc:function(i){let l=i*i,r=l*i;return c+t*i+e*l+a*r}}}var K5=new q,o8=new j8,u8=new j8,m8=new j8,m6=class extends Y0{constructor(t=[],e=!1,a="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=a,this.tension=s}getPoint(t,e=new q){let a=e,s=this.points,i=s.length,l=(i-(this.closed?0:1))*t,r=Math.floor(l),h=l-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/i)+1)*i:h===0&&r===i-1&&(r=i-2,h=1);let n,o;this.closed||r>0?n=s[(r-1)%i]:(K5.subVectors(s[0],s[1]).add(s[0]),n=K5);let u=s[r%i],p=s[(r+1)%i];if(this.closed||r+2<i?o=s[(r+2)%i]:(K5.subVectors(s[i-1],s[i-2]).add(s[i-1]),o=K5),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,d=Math.pow(n.distanceToSquared(u),v),f=Math.pow(u.distanceToSquared(p),v),g=Math.pow(p.distanceToSquared(o),v);f<1e-4&&(f=1),d<1e-4&&(d=f),g<1e-4&&(g=f),o8.initNonuniformCatmullRom(n.x,u.x,p.x,o.x,d,f,g),u8.initNonuniformCatmullRom(n.y,u.y,p.y,o.y,d,f,g),m8.initNonuniformCatmullRom(n.z,u.z,p.z,o.z,d,f,g)}else this.curveType==="catmullrom"&&(o8.initCatmullRom(n.x,u.x,p.x,o.x,this.tension),u8.initCatmullRom(n.y,u.y,p.y,o.y,this.tension),m8.initCatmullRom(n.z,u.z,p.z,o.z,this.tension));return a.set(o8.calc(h),u8.calc(h),m8.calc(h)),a}copy(t){super.copy(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,a=this.points.length;e<a;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nt(c,t,e,a,s){let i=(a-t)*.5,l=(s-e)*.5,r=c*c,h=c*r;return(2*e-2*a+i+l)*h+(-3*e+3*a-2*i-l)*r+i*c+e}function lc(c,t){let e=1-c;return e*e*t}function rc(c,t){return 2*(1-c)*c*t}function nc(c,t){return c*c*t}function Z4(c,t,e,a){return lc(c,t)+rc(c,e)+nc(c,a)}function hc(c,t){let e=1-c;return e*e*e*t}function oc(c,t){let e=1-c;return 3*e*e*c*t}function uc(c,t){return 3*(1-c)*c*c*t}function mc(c,t){return c*c*c*t}function D4(c,t,e,a,s){return hc(c,t)+oc(c,e)+uc(c,a)+mc(c,s)}var t5=class extends Y0{constructor(t=new d1,e=new d1,a=new d1,s=new d1){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=a,this.v3=s}getPoint(t,e=new d1){let a=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return a.set(D4(t,s.x,i.x,l.x,r.x),D4(t,s.y,i.y,l.y,r.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},p6=class extends Y0{constructor(t=new q,e=new q,a=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=a,this.v3=s}getPoint(t,e=new q){let a=e,s=this.v0,i=this.v1,l=this.v2,r=this.v3;return a.set(D4(t,s.x,i.x,l.x,r.x),D4(t,s.y,i.y,l.y,r.y),D4(t,s.z,i.z,l.z,r.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},e5=class extends Y0{constructor(t=new d1,e=new d1){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new d1){let a=e;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new d1){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},g6=class extends Y0{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let a=e;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},a5=class extends Y0{constructor(t=new d1,e=new d1,a=new d1){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=a}getPoint(t,e=new d1){let a=e,s=this.v0,i=this.v1,l=this.v2;return a.set(Z4(t,s.x,i.x,l.x),Z4(t,s.y,i.y,l.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},v6=class extends Y0{constructor(t=new q,e=new q,a=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=a}getPoint(t,e=new q){let a=e,s=this.v0,i=this.v1,l=this.v2;return a.set(Z4(t,s.x,i.x,l.x),Z4(t,s.y,i.y,l.y),Z4(t,s.z,i.z,l.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},c5=class extends Y0{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new d1){let a=e,s=this.points,i=(s.length-1)*t,l=Math.floor(i),r=i-l,h=s[l===0?l:l-1],n=s[l],o=s[l>s.length-2?s.length-1:l+1],u=s[l>s.length-3?s.length-1:l+2];return a.set(nt(r,h.x,n.x,o.x,u.x),nt(r,h.y,n.y,o.y,u.y)),a}copy(t){super.copy(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,a=this.points.length;e<a;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(new d1().fromArray(s))}return this}},ht=Object.freeze({__proto__:null,ArcCurve:u6,CatmullRomCurve3:m6,CubicBezierCurve:t5,CubicBezierCurve3:p6,EllipseCurve:i4,LineCurve:e5,LineCurve3:g6,QuadraticBezierCurve:a5,QuadraticBezierCurve3:v6,SplineCurve:c5}),d6=class extends Y0{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ht[a](e,t))}return this}getPoint(t,e){let a=t*this.getLength(),s=this.getCurveLengths(),i=0;for(;i<s.length;){if(s[i]>=a){let l=s[i]-a,r=this.curves[i],h=r.getLength(),n=h===0?0:1-l/h;return r.getPointAt(n,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let a=0,s=this.curves.length;a<s;a++)e+=this.curves[a].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let a=0;a<=t;a++)e.push(this.getPoint(a/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],a;for(let s=0,i=this.curves;s<i.length;s++){let l=i[s],r=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(r);for(let n=0;n<h.length;n++){let o=h[n];a&&a.equals(o)||(e.push(o),a=o)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,a=t.curves.length;e<a;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,a=this.curves.length;e<a;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,a=t.curves.length;e<a;e++){let s=t.curves[e];this.curves.push(new ht[s.type]().fromJSON(s))}return this}},b2=class extends d6{constructor(t){super(),this.type="Path",this.currentPoint=new d1,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,a=t.length;e<a;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let a=new e5(this.currentPoint.clone(),new d1(t,e));return this.curves.push(a),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,a,s){let i=new a5(this.currentPoint.clone(),new d1(t,e),new d1(a,s));return this.curves.push(i),this.currentPoint.set(a,s),this}bezierCurveTo(t,e,a,s,i,l){let r=new t5(this.currentPoint.clone(),new d1(t,e),new d1(a,s),new d1(i,l));return this.curves.push(r),this.currentPoint.set(i,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),a=new c5(e);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,a,s,i,l){let r=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+r,e+h,a,s,i,l),this}absarc(t,e,a,s,i,l){return this.absellipse(t,e,a,a,s,i,l),this}ellipse(t,e,a,s,i,l,r,h){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(t+n,e+o,a,s,i,l,r,h),this}absellipse(t,e,a,s,i,l,r,h){let n=new i4(t,e,a,s,i,l,r,h);if(this.curves.length>0){let u=n.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(n);let o=n.getPoint(1);return this.currentPoint.copy(o),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},F2=class extends b2{constructor(t){super(t),this.uuid=m4(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let a=0,s=this.holes.length;a<s;a++)e[a]=this.holes[a].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,a=t.holes.length;e<a;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,a=this.holes.length;e<a;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,a=t.holes.length;e<a;e++){let s=t.holes[e];this.holes.push(new b2().fromJSON(s))}return this}};function pc(c,t,e=2){let a=t&&t.length,s=a?t[0]*e:c.length,i=ne(c,0,s,e,!0),l=[];if(!i||i.next===i.prev)return l;let r,h,n;if(a&&(i=zc(c,t,i,e)),c.length>80*e){r=1/0,h=1/0;let o=-1/0,u=-1/0;for(let p=e;p<s;p+=e){let v=c[p],d=c[p+1];v<r&&(r=v),d<h&&(h=d),v>o&&(o=v),d>u&&(u=d)}n=Math.max(o-r,u-h),n=n!==0?32767/n:0}return s5(i,l,e,r,h,n,0),l}function ne(c,t,e,a,s){let i;if(s===Hc(c,t,e,a)>0)for(let l=t;l<e;l+=a)i=ot(l/a|0,c[l],c[l+1],i);else for(let l=e-a;l>=t;l-=a)i=ot(l/a|0,c[l],c[l+1],i);return i&&l4(i,i.next)&&(l5(i),i=i.next),i}function M3(c,t){if(!c)return c;t||(t=c);let e=c,a;do if(a=!1,!e.steiner&&(l4(e,e.next)||f0(e.prev,e,e.next)===0)){if(l5(e),e=t=e.prev,e===e.next)break;a=!0}else e=e.next;while(a||e!==t);return t}function s5(c,t,e,a,s,i,l){if(!c)return;!l&&i&&yc(c,a,s,i);let r=c;for(;c.prev!==c.next;){let h=c.prev,n=c.next;if(i?vc(c,a,s,i):gc(c)){t.push(h.i,c.i,n.i),l5(c),c=n.next,r=n.next;continue}if(c=n,c===r){l?l===1?(c=dc(M3(c),t),s5(c,t,e,a,s,i,2)):l===2&&fc(c,t,e,a,s,i):s5(M3(c),t,e,a,s,i,1);break}}}function gc(c){let t=c.prev,e=c,a=c.next;if(f0(t,e,a)>=0)return!1;let s=t.x,i=e.x,l=a.x,r=t.y,h=e.y,n=a.y,o=Math.min(s,i,l),u=Math.min(r,h,n),p=Math.max(s,i,l),v=Math.max(r,h,n),d=a.next;for(;d!==t;){if(d.x>=o&&d.x<=p&&d.y>=u&&d.y<=v&&F4(s,r,i,h,l,n,d.x,d.y)&&f0(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function vc(c,t,e,a){let s=c.prev,i=c,l=c.next;if(f0(s,i,l)>=0)return!1;let r=s.x,h=i.x,n=l.x,o=s.y,u=i.y,p=l.y,v=Math.min(r,h,n),d=Math.min(o,u,p),f=Math.max(r,h,n),g=Math.max(o,u,p),m=M8(v,d,t,e,a),L=M8(f,g,t,e,a),M=c.prevZ,z=c.nextZ;for(;M&&M.z>=m&&z&&z.z<=L;){if(M.x>=v&&M.x<=f&&M.y>=d&&M.y<=g&&M!==s&&M!==l&&F4(r,o,h,u,n,p,M.x,M.y)&&f0(M.prev,M,M.next)>=0||(M=M.prevZ,z.x>=v&&z.x<=f&&z.y>=d&&z.y<=g&&z!==s&&z!==l&&F4(r,o,h,u,n,p,z.x,z.y)&&f0(z.prev,z,z.next)>=0))return!1;z=z.nextZ}for(;M&&M.z>=m;){if(M.x>=v&&M.x<=f&&M.y>=d&&M.y<=g&&M!==s&&M!==l&&F4(r,o,h,u,n,p,M.x,M.y)&&f0(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;z&&z.z<=L;){if(z.x>=v&&z.x<=f&&z.y>=d&&z.y<=g&&z!==s&&z!==l&&F4(r,o,h,u,n,p,z.x,z.y)&&f0(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function dc(c,t){let e=c;do{let a=e.prev,s=e.next.next;!l4(a,s)&&oe(a,e,e.next,s)&&i5(a,s)&&i5(s,a)&&(t.push(a.i,e.i,s.i),l5(e),l5(e.next),e=c=s),e=e.next}while(e!==c);return M3(e)}function fc(c,t,e,a,s,i){let l=c;do{let r=l.next.next;for(;r!==l.prev;){if(l.i!==r.i&&Lc(l,r)){let h=ue(l,r);l=M3(l,l.next),h=M3(h,h.next),s5(l,t,e,a,s,i,0),s5(h,t,e,a,s,i,0);return}r=r.next}l=l.next}while(l!==c)}function zc(c,t,e,a){let s=[];for(let i=0,l=t.length;i<l;i++){let r=t[i]*a,h=i<l-1?t[i+1]*a:c.length,n=ne(c,r,h,a,!1);n===n.next&&(n.steiner=!0),s.push(Ac(n))}s.sort(Mc);for(let i=0;i<s.length;i++)e=bc(s[i],e);return e}function Mc(c,t){let e=c.x-t.x;if(e===0&&(e=c.y-t.y,e===0)){let a=(c.next.y-c.y)/(c.next.x-c.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=a-s}return e}function bc(c,t){let e=xc(c,t);if(!e)return t;let a=ue(e,c);return M3(a,a.next),M3(e,e.next)}function xc(c,t){let e=t,a=c.x,s=c.y,i=-1/0,l;if(l4(c,e))return e;do{if(l4(c,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=a&&u>i&&(i=u,l=e.x<e.next.x?e:e.next,u===a))return l}e=e.next}while(e!==t);if(!l)return null;let r=l,h=l.x,n=l.y,o=1/0;e=l;do{if(a>=e.x&&e.x>=h&&a!==e.x&&he(s<n?a:i,s,h,n,s<n?i:a,s,e.x,e.y)){let u=Math.abs(s-e.y)/(a-e.x);i5(e,c)&&(u<o||u===o&&(e.x>l.x||e.x===l.x&&wc(l,e)))&&(l=e,o=u)}e=e.next}while(e!==r);return l}function wc(c,t){return f0(c.prev,c,t.prev)<0&&f0(t.next,c,c.next)<0}function yc(c,t,e,a){let s=c;do s.z===0&&(s.z=M8(s.x,s.y,t,e,a)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==c);s.prevZ.nextZ=null,s.prevZ=null,Cc(s)}function Cc(c){let t,e=1;do{let a=c,s;c=null;let i=null;for(t=0;a;){t++;let l=a,r=0;for(let n=0;n<e&&(r++,l=l.nextZ,!!l);n++);let h=e;for(;r>0||h>0&&l;)r!==0&&(h===0||!l||a.z<=l.z)?(s=a,a=a.nextZ,r--):(s=l,l=l.nextZ,h--),i?i.nextZ=s:c=s,s.prevZ=i,i=s;a=l}i.nextZ=null,e*=2}while(t>1);return c}function M8(c,t,e,a,s){return c=(c-e)*s|0,t=(t-a)*s|0,c=(c|c<<8)&16711935,c=(c|c<<4)&252645135,c=(c|c<<2)&858993459,c=(c|c<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,c|t<<1}function Ac(c){let t=c,e=c;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==c);return e}function he(c,t,e,a,s,i,l,r){return(s-l)*(t-r)>=(c-l)*(i-r)&&(c-l)*(a-r)>=(e-l)*(t-r)&&(e-l)*(i-r)>=(s-l)*(a-r)}function F4(c,t,e,a,s,i,l,r){return!(c===l&&t===r)&&he(c,t,e,a,s,i,l,r)}function Lc(c,t){return c.next.i!==t.i&&c.prev.i!==t.i&&!Sc(c,t)&&(i5(c,t)&&i5(t,c)&&_c(c,t)&&(f0(c.prev,c,t.prev)||f0(c,t.prev,t))||l4(c,t)&&f0(c.prev,c,c.next)>0&&f0(t.prev,t,t.next)>0)}function f0(c,t,e){return(t.y-c.y)*(e.x-t.x)-(t.x-c.x)*(e.y-t.y)}function l4(c,t){return c.x===t.x&&c.y===t.y}function oe(c,t,e,a){let s=$5(f0(c,t,e)),i=$5(f0(c,t,a)),l=$5(f0(e,a,c)),r=$5(f0(e,a,t));return!!(s!==i&&l!==r||s===0&&J5(c,e,t)||i===0&&J5(c,a,t)||l===0&&J5(e,c,a)||r===0&&J5(e,t,a))}function J5(c,t,e){return t.x<=Math.max(c.x,e.x)&&t.x>=Math.min(c.x,e.x)&&t.y<=Math.max(c.y,e.y)&&t.y>=Math.min(c.y,e.y)}function $5(c){return c>0?1:c<0?-1:0}function Sc(c,t){let e=c;do{if(e.i!==c.i&&e.next.i!==c.i&&e.i!==t.i&&e.next.i!==t.i&&oe(e,e.next,c,t))return!0;e=e.next}while(e!==c);return!1}function i5(c,t){return f0(c.prev,c,c.next)<0?f0(c,t,c.next)>=0&&f0(c,c.prev,t)>=0:f0(c,t,c.prev)<0||f0(c,c.next,t)<0}function _c(c,t){let e=c,a=!1,s=(c.x+t.x)/2,i=(c.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&s<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(a=!a),e=e.next;while(e!==c);return a}function ue(c,t){let e=b8(c.i,c.x,c.y),a=b8(t.i,t.x,t.y),s=c.next,i=t.prev;return c.next=t,t.prev=c,e.next=s,s.prev=e,a.next=e,e.prev=a,i.next=a,a.prev=i,a}function ot(c,t,e,a){let s=b8(c,t,e);return a?(s.next=a.next,s.prev=a,a.next.prev=s,a.next=s):(s.prev=s,s.next=s),s}function l5(c){c.next.prev=c.prev,c.prev.next=c.next,c.prevZ&&(c.prevZ.nextZ=c.nextZ),c.nextZ&&(c.nextZ.prevZ=c.prevZ)}function b8(c,t,e){return{i:c,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hc(c,t,e,a){let s=0;for(let i=t,l=e-a;i<e;i+=a)s+=(c[l]-c[i])*(c[i+1]+c[l+1]),l=i;return s}var x8=class{static triangulate(t,e,a=2){return pc(t,e,a)}},Z2=class c{static area(t){let e=t.length,a=0;for(let s=e-1,i=0;i<e;s=i++)a+=t[s].x*t[i].y-t[i].x*t[s].y;return a*.5}static isClockWise(t){return c.area(t)<0}static triangulateShape(t,e){let a=[],s=[],i=[];ut(t),mt(a,t);let l=t.length;e.forEach(ut);for(let h=0;h<e.length;h++)s.push(l),l+=e[h].length,mt(a,e[h]);let r=x8.triangulate(a,s);for(let h=0;h<r.length;h+=3)i.push(r.slice(h,h+3));return i}};function ut(c){let t=c.length;t>2&&c[t-1].equals(c[0])&&c.pop()}function mt(c,t){for(let e=0;e<t.length;e++)c.push(t[e].x),c.push(t[e].y)}var x2=class c extends S0{constructor(t=1,e=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:s};let i=t/2,l=e/2,r=Math.floor(a),h=Math.floor(s),n=r+1,o=h+1,u=t/r,p=e/h,v=[],d=[],f=[],g=[];for(let m=0;m<o;m++){let L=m*p-l;for(let M=0;M<n;M++){let z=M*u-i;d.push(z,-L,0),f.push(0,0,1),g.push(M/r),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let L=0;L<r;L++){let M=L+n*m,z=L+n*(m+1),_=L+1+n*(m+1),S=L+1+n*m;v.push(M,z,S),v.push(z,_,S)}this.setIndex(v),this.setAttribute("position",new s0(d,3)),this.setAttribute("normal",new s0(f,3)),this.setAttribute("uv",new s0(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}},b3=class c extends S0{constructor(t=.5,e=1,a=32,s=1,i=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:a,phiSegments:s,thetaStart:i,thetaLength:l},a=Math.max(3,a),s=Math.max(1,s);let r=[],h=[],n=[],o=[],u=t,p=(e-t)/s,v=new q,d=new d1;for(let f=0;f<=s;f++){for(let g=0;g<=a;g++){let m=i+g/a*l;v.x=u*Math.cos(m),v.y=u*Math.sin(m),h.push(v.x,v.y,v.z),n.push(0,0,1),d.x=(v.x/e+1)/2,d.y=(v.y/e+1)/2,o.push(d.x,d.y)}u+=p}for(let f=0;f<s;f++){let g=f*(a+1);for(let m=0;m<a;m++){let L=m+g,M=L,z=L+a+1,_=L+a+2,S=L+1;r.push(M,z,S),r.push(z,_,S)}}this.setIndex(r),this.setAttribute("position",new s0(h,3)),this.setAttribute("normal",new s0(n,3)),this.setAttribute("uv",new s0(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},r5=class c extends S0{constructor(t=new F2([new d1(0,.5),new d1(-.5,-.5),new d1(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let a=[],s=[],i=[],l=[],r=0,h=0;if(Array.isArray(t)===!1)n(t);else for(let o=0;o<t.length;o++)n(t[o]),this.addGroup(r,h,o),r+=h,h=0;this.setIndex(a),this.setAttribute("position",new s0(s,3)),this.setAttribute("normal",new s0(i,3)),this.setAttribute("uv",new s0(l,2));function n(o){let u=s.length/3,p=o.extractPoints(e),v=p.shape,d=p.holes;Z2.isClockWise(v)===!1&&(v=v.reverse());for(let g=0,m=d.length;g<m;g++){let L=d[g];Z2.isClockWise(L)===!0&&(d[g]=L.reverse())}let f=Z2.triangulateShape(v,d);for(let g=0,m=d.length;g<m;g++){let L=d[g];v=v.concat(L)}for(let g=0,m=v.length;g<m;g++){let L=v[g];s.push(L.x,L.y,0),i.push(0,0,1),l.push(L.x,L.y)}for(let g=0,m=f.length;g<m;g++){let L=f[g],M=L[0]+u,z=L[1]+u,_=L[2]+u;a.push(M,z,_),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vc(e,t)}static fromJSON(t,e){let a=[];for(let s=0,i=t.shapes.length;s<i;s++){let l=e[t.shapes[s]];a.push(l)}return new c(a,t.curveSegments)}};function Vc(c,t){if(t.shapes=[],Array.isArray(c))for(let e=0,a=c.length;e<a;e++){let s=c[e];t.shapes.push(s.uuid)}else t.shapes.push(c.uuid);return t}var n5=class c extends S0{constructor(t=1,e=32,a=16,s=0,i=Math.PI*2,l=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:a,phiStart:s,phiLength:i,thetaStart:l,thetaLength:r},e=Math.max(3,Math.floor(e)),a=Math.max(2,Math.floor(a));let h=Math.min(l+r,Math.PI),n=0,o=[],u=new q,p=new q,v=[],d=[],f=[],g=[];for(let m=0;m<=a;m++){let L=[],M=m/a,z=0;m===0&&l===0?z=.5/e:m===a&&h===Math.PI&&(z=-.5/e);for(let _=0;_<=e;_++){let S=_/e;u.x=-t*Math.cos(s+S*i)*Math.sin(l+M*r),u.y=t*Math.cos(l+M*r),u.z=t*Math.sin(s+S*i)*Math.sin(l+M*r),d.push(u.x,u.y,u.z),p.copy(u).normalize(),f.push(p.x,p.y,p.z),g.push(S+z,1-M),L.push(n++)}o.push(L)}for(let m=0;m<a;m++)for(let L=0;L<e;L++){let M=o[m][L+1],z=o[m][L],_=o[m+1][L],S=o[m+1][L+1];(m!==0||l>0)&&v.push(M,z,S),(m!==a-1||h<Math.PI)&&v.push(z,_,S)}this.setIndex(v),this.setAttribute("position",new s0(d,3)),this.setAttribute("normal",new s0(f,3)),this.setAttribute("uv",new s0(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var w2=class extends e3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=O8,this.normalScale=new d1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new n2,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},x3=class extends w2{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new d1(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $1(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new q1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var f6=class extends e3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},z6=class extends e3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Q5(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Ec(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}var w3=class{constructor(t,e,a,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,s=e[a],i=e[a-1];a:{t:{let l;e:{c:if(!(t<s)){for(let r=a+2;;){if(s===void 0){if(t<i)break c;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===r)break;if(i=s,s=e[++a],t<s)break t}l=e.length;break e}if(!(t>=i)){let r=e[1];t<r&&(a=2,i=r);for(let h=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===h)break;if(s=i,i=e[--a-1],t>=i)break t}l=a,a=0;break e}break a}for(;a<l;){let r=a+l>>>1;t<e[r]?l=r:a=r+1}if(s=e[a],i=e[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,s)}return this.interpolate_(a,i,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=t*s;for(let l=0;l!==s;++l)e[l]=a[i+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},M6=class extends w3{constructor(t,e,a,s){super(t,e,a,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g8,endingEnd:g8}}intervalChanged_(t,e,a){let s=this.parameterPositions,i=t-2,l=t+1,r=s[i],h=s[l];if(r===void 0)switch(this.getSettings_().endingStart){case v8:i=t,r=2*e-a;break;case d8:i=s.length-2,r=e+s[i]-s[i+1];break;default:i=t,r=a}if(h===void 0)switch(this.getSettings_().endingEnd){case v8:l=t,h=2*a-e;break;case d8:l=1,h=a+s[1]-s[0];break;default:l=t-1,h=e}let n=(a-e)*.5,o=this.valueSize;this._weightPrev=n/(e-r),this._weightNext=n/(h-a),this._offsetPrev=i*o,this._offsetNext=l*o}interpolate_(t,e,a,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,v=this._weightNext,d=(a-e)/(s-e),f=d*d,g=f*d,m=-p*g+2*p*f-p*d,L=(1+p)*g+(-1.5-2*p)*f+(-.5+p)*d+1,M=(-1-v)*g+(1.5+v)*f+.5*d,z=v*g-v*f;for(let _=0;_!==r;++_)i[_]=m*l[o+_]+L*l[n+_]+M*l[h+_]+z*l[u+_];return i}},b6=class extends w3{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=(a-e)/(s-e),u=1-o;for(let p=0;p!==r;++p)i[p]=l[n+p]*u+l[h+p]*o;return i}},x6=class extends w3{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t){return this.copySampleValue_(t-1)}},K0=class{constructor(t,e,a,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Q5(e,this.TimeBufferType),this.values=Q5(a,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:Q5(t.times,Array),values:Q5(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(a.interpolation=s)}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new x6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new b6(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new M6(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case R4:e=this.InterpolantFactoryMethodDiscrete;break;case s6:e=this.InterpolantFactoryMethodLinear;break;case t6:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R4;case this.InterpolantFactoryMethodLinear:return s6;case this.InterpolantFactoryMethodSmooth:return t6}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]*=t}return this}trim(t,e){let a=this.times,s=a.length,i=0,l=s-1;for(;i!==s&&a[i]<t;)++i;for(;l!==-1&&a[l]>e;)--l;if(++l,i!==0||l!==s){i>=l&&(l=Math.max(l,1),i=l-1);let r=this.getValueSize();this.times=a.slice(i,l),this.values=this.values.slice(i*r,l*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,s=this.values,i=a.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let r=0;r!==i;r++){let h=a[r];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,h,l),t=!1;break}l=h}if(s!==void 0&&Ec(s))for(let r=0,h=s.length;r!==h;++r){let n=s[r];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,n),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),s=this.getInterpolation()===t6,i=t.length-1,l=1;for(let r=1;r<i;++r){let h=!1,n=t[r],o=t[r+1];if(n!==o&&(r!==1||n!==t[0]))if(s)h=!0;else{let u=r*a,p=u-a,v=u+a;for(let d=0;d!==a;++d){let f=e[u+d];if(f!==e[p+d]||f!==e[v+d]){h=!0;break}}}if(h){if(r!==l){t[l]=t[r];let u=r*a,p=l*a;for(let v=0;v!==a;++v)e[p+v]=e[u+v]}++l}}if(i>0){t[l]=t[i];for(let r=i*a,h=l*a,n=0;n!==a;++n)e[h+n]=e[r+n];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,s=new a(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};K0.prototype.ValueTypeName="";K0.prototype.TimeBufferType=Float32Array;K0.prototype.ValueBufferType=Float32Array;K0.prototype.DefaultInterpolation=s6;var a3=class extends K0{constructor(t,e,a){super(t,e,a)}};a3.prototype.ValueTypeName="bool";a3.prototype.ValueBufferType=Array;a3.prototype.DefaultInterpolation=R4;a3.prototype.InterpolantFactoryMethodLinear=void 0;a3.prototype.InterpolantFactoryMethodSmooth=void 0;var w6=class extends K0{constructor(t,e,a,s){super(t,e,a,s)}};w6.prototype.ValueTypeName="color";var y6=class extends K0{constructor(t,e,a,s){super(t,e,a,s)}};y6.prototype.ValueTypeName="number";var C6=class extends w3{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=(a-e)/(s-e),n=t*r;for(let o=n+r;n!==o;n+=4)P2.slerpFlat(i,0,l,n-r,l,n,h);return i}},h5=class extends K0{constructor(t,e,a,s){super(t,e,a,s)}InterpolantFactoryMethodLinear(t){return new C6(this.times,this.values,this.getValueSize(),t)}};h5.prototype.ValueTypeName="quaternion";h5.prototype.InterpolantFactoryMethodSmooth=void 0;var c3=class extends K0{constructor(t,e,a){super(t,e,a)}};c3.prototype.ValueTypeName="string";c3.prototype.ValueBufferType=Array;c3.prototype.DefaultInterpolation=R4;c3.prototype.InterpolantFactoryMethodLinear=void 0;c3.prototype.InterpolantFactoryMethodSmooth=void 0;var A6=class extends K0{constructor(t,e,a,s){super(t,e,a,s)}};A6.prototype.ValueTypeName="vector";var w8={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(this.files[c]=t)},get:function(c){if(this.enabled!==!1)return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}},L6=class{constructor(t,e,a){let s=this,i=!1,l=0,r=0,h,n=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this.abortController=new AbortController,this.itemStart=function(o){r++,i===!1&&s.onStart!==void 0&&s.onStart(o,l,r),i=!0},this.itemEnd=function(o){l++,s.onProgress!==void 0&&s.onProgress(o,l,r),l===r&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return h?h(o):o},this.setURLModifier=function(o){return h=o,this},this.addHandler=function(o,u){return n.push(o,u),this},this.removeHandler=function(o){let u=n.indexOf(o);return u!==-1&&n.splice(u,2),this},this.getHandler=function(o){for(let u=0,p=n.length;u<p;u+=2){let v=n[u],d=n[u+1];if(v.global&&(v.lastIndex=0),v.test(o))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},me=new L6,y3=class{constructor(t){this.manager=t!==void 0?t:me,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let a=this;return new Promise(function(s,i){a.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};y3.DEFAULT_MATERIAL_NAME="__DEFAULT";var k2={},y8=class extends Error{constructor(t,e){super(t),this.response=e}},o5=class extends y3{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,a,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=w8.get(`file:${t}`);if(i!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(i),this.manager.itemEnd(t)},0),i;if(k2[t]!==void 0){k2[t].push({onLoad:e,onProgress:a,onError:s});return}k2[t]=[],k2[t].push({onLoad:e,onProgress:a,onError:s});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,h=this.responseType;fetch(l).then(n=>{if(n.status===200||n.status===0){if(n.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||n.body===void 0||n.body.getReader===void 0)return n;let o=k2[t],u=n.body.getReader(),p=n.headers.get("X-File-Size")||n.headers.get("Content-Length"),v=p?parseInt(p):0,d=v!==0,f=0,g=new ReadableStream({start(m){L();function L(){u.read().then(({done:M,value:z})=>{if(M)m.close();else{f+=z.byteLength;let _=new ProgressEvent("progress",{lengthComputable:d,loaded:f,total:v});for(let S=0,k=o.length;S<k;S++){let Z=o[S];Z.onProgress&&Z.onProgress(_)}m.enqueue(z),L()}},M=>{m.error(M)})}}});return new Response(g)}else throw new y8(`fetch for "${n.url}" responded with ${n.status}: ${n.statusText}`,n)}).then(n=>{switch(h){case"arraybuffer":return n.arrayBuffer();case"blob":return n.blob();case"document":return n.text().then(o=>new DOMParser().parseFromString(o,r));case"json":return n.json();default:if(r==="")return n.text();{let u=/charset="?([^;"\s]*)"?/i.exec(r),p=u&&u[1]?u[1].toLowerCase():void 0,v=new TextDecoder(p);return n.arrayBuffer().then(d=>v.decode(d))}}}).then(n=>{w8.add(`file:${t}`,n);let o=k2[t];delete k2[t];for(let u=0,p=o.length;u<p;u++){let v=o[u];v.onLoad&&v.onLoad(n)}}).catch(n=>{let o=k2[t];if(o===void 0)throw this.manager.itemError(t),n;delete k2[t];for(let u=0,p=o.length;u<p;u++){let v=o[u];v.onError&&v.onError(n)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var S6=class extends R0{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new q1(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var p8=new r0,pt=new q,gt=new q,C8=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new d1(512,512),this.mapType=u2,this.map=null,this.mapPass=null,this.matrix=new r0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new s4,this._frameExtents=new d1(1,1),this._viewportCount=1,this._viewports=[new z0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,a=this.matrix;pt.setFromMatrixPosition(t.matrixWorld),e.position.copy(pt),gt.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gt),e.updateMatrixWorld(),p8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(p8,e.coordinateSystem,e.reversedDepth),e.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(p8)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var u5=class extends q4{constructor(t=-1,e=1,a=1,s=-1,i=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=s,this.near=i,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,s,i,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=a-t,l=a+t,r=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let n=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=n*this.view.offsetX,l=i+n*this.view.width,r-=o*this.view.offsetY,h=r-o*this.view.height}this.projectionMatrix.makeOrthographic(i,l,r,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},A8=class extends C8{constructor(){super(new u5(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},r4=class extends S6{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R0.DEFAULT_UP),this.updateMatrix(),this.target=new R0,this.shadow=new A8}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _6=class extends E0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var X8="\\[\\]\\.:\\/",kc=new RegExp("["+X8+"]","g"),Y8="[^"+X8+"]",Tc="[^"+X8.replace("\\.","")+"]",Fc=/((?:WC+[\/:])*)/.source.replace("WC",Y8),Zc=/(WCOD+)?/.source.replace("WCOD",Tc),Dc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Y8),Rc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Y8),Pc=new RegExp("^"+Fc+Zc+Dc+Rc+"$"),Bc=["material","materials","bones","map"],L8=class{constructor(t,e,a){let s=a||g0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,s=this._bindings[a];s!==void 0&&s.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=a.length;s!==i;++s)a[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},g0=class c{constructor(t,e,a){this.path=e,this.parsedPath=a||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,a){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,a):new c(t,e,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kc,"")}static parseTrackName(t){let e=Pc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=a.nodeName&&a.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=a.nodeName.substring(s+1);Bc.indexOf(i)!==-1&&(a.nodeName=a.nodeName.substring(0,s),a.objectName=i)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(e);if(a!==void 0)return a}if(t.children){let a=function(i){for(let l=0;l<i.length;l++){let r=i[l];if(r.name===e||r.uuid===e)return r;let h=a(r.children);if(h)return h}return null},s=a(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)t[e++]=a[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,a=e.objectName,s=e.propertyName,i=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let n=e.objectIndex;switch(a){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===n){n=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(n!==void 0){if(t[n]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[n]}}let l=t[s];if(l===void 0){let n=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};g0.Composite=L8;g0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};g0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};g0.prototype.GetterByBindingType=[g0.prototype._getValue_direct,g0.prototype._getValue_array,g0.prototype._getValue_arrayElement,g0.prototype._getValue_toArray];g0.prototype.SetterByBindingTypeAndVersioning=[[g0.prototype._setValue_direct,g0.prototype._setValue_direct_setNeedsUpdate,g0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[g0.prototype._setValue_array,g0.prototype._setValue_array_setNeedsUpdate,g0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[g0.prototype._setValue_arrayElement,g0.prototype._setValue_arrayElement_setNeedsUpdate,g0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[g0.prototype._setValue_fromArray,g0.prototype._setValue_fromArray_setNeedsUpdate,g0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yn=new Float32Array(1);var vt=new r0,m5=class{constructor(t,e,a=0,s=1/0){this.ray=new O4(t,e),this.near=a,this.far=s,this.camera=null,this.layers=new t4,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vt.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vt),this}intersectObject(t,e=!0,a=[]){return S8(t,this,a,e),a.sort(dt),a}intersectObjects(t,e=!0,a=[]){for(let s=0,i=t.length;s<i;s++)S8(t[s],this,a,e);return a.sort(dt),a}};function dt(c,t){return c.distance-t.distance}function S8(c,t,e,a){let s=!0;if(c.layers.test(t.layers)&&c.raycast(t,e)===!1&&(s=!1),s===!0&&a===!0){let i=c.children;for(let l=0,r=i.length;l<r;l++)S8(i[l],t,e,!0)}}var ft=new d1,p5=class{constructor(t=new d1(1/0,1/0),e=new d1(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=ft.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ft).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var o2=class{constructor(){this.type="ShapePath",this.color=new q1,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new b2,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,a,s){return this.currentPath.quadraticCurveTo(t,e,a,s),this}bezierCurveTo(t,e,a,s,i,l){return this.currentPath.bezierCurveTo(t,e,a,s,i,l),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(m){let L=[];for(let M=0,z=m.length;M<z;M++){let _=m[M],S=new F2;S.curves=_.curves,L.push(S)}return L}function a(m,L){let M=L.length,z=!1;for(let _=M-1,S=0;S<M;_=S++){let k=L[_],Z=L[S],w=Z.x-k.x,C=Z.y-k.y;if(Math.abs(C)>Number.EPSILON){if(C<0&&(k=L[S],w=-w,Z=L[_],C=-C),m.y<k.y||m.y>Z.y)continue;if(m.y===k.y){if(m.x===k.x)return!0}else{let D=C*(m.x-k.x)-w*(m.y-k.y);if(D===0)return!0;if(D<0)continue;z=!z}}else{if(m.y!==k.y)continue;if(Z.x<=m.x&&m.x<=k.x||k.x<=m.x&&m.x<=Z.x)return!0}}return z}let s=Z2.isClockWise,i=this.subPaths;if(i.length===0)return[];let l,r,h,n=[];if(i.length===1)return r=i[0],h=new F2,h.curves=r.curves,n.push(h),n;let o=!s(i[0].getPoints());o=t?!o:o;let u=[],p=[],v=[],d=0,f;p[d]=void 0,v[d]=[];for(let m=0,L=i.length;m<L;m++)r=i[m],f=r.getPoints(),l=s(f),l=t?!l:l,l?(!o&&p[d]&&d++,p[d]={s:new F2,p:f},p[d].s.curves=r.curves,o&&d++,v[d]=[]):v[d].push({h:r,p:f[0]});if(!p[0])return e(i);if(p.length>1){let m=!1,L=0;for(let M=0,z=p.length;M<z;M++)u[M]=[];for(let M=0,z=p.length;M<z;M++){let _=v[M];for(let S=0;S<_.length;S++){let k=_[S],Z=!0;for(let w=0;w<p.length;w++)a(k.p,p[w].p)&&(M!==w&&L++,Z?(Z=!1,u[w].push(k)):m=!0);Z&&u[M].push(k)}}L>0&&m===!1&&(v=u)}let g;for(let m=0,L=p.length;m<L;m++){h=p[m].s,n.push(h),g=v[m];for(let M=0,z=g.length;M<z;M++)h.holes.push(g[M].h)}return n}};function K8(c,t,e,a){let s=Ic(a);switch(e){case B8:return c*t;case U6:return c*t/s.components*s.byteLength;case G6:return c*t/s.components*s.byteLength;case N8:return c*t*2/s.components*s.byteLength;case q6:return c*t*2/s.components*s.byteLength;case I8:return c*t*3/s.components*s.byteLength;case U0:return c*t*4/s.components*s.byteLength;case W6:return c*t*4/s.components*s.byteLength;case d5:case f5:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case z5:case M5:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case X6:case K6:return Math.max(c,16)*Math.max(t,8)/4;case j6:case Y6:return Math.max(c,8)*Math.max(t,8)/2;case J6:case $6:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case Q6:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case t7:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case e7:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case a7:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case c7:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case s7:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case i7:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case l7:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case r7:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case n7:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case h7:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case o7:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case u7:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case m7:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case p7:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case g7:case v7:case d7:return Math.ceil(c/4)*Math.ceil(t/4)*16;case f7:case z7:return Math.ceil(c/4)*Math.ceil(t/4)*8;case M7:case b7:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ic(c){switch(c){case u2:case Z8:return{byteLength:1,components:1};case n4:case D8:case h4:return{byteLength:2,components:1};case N6:case O6:return{byteLength:2,components:4};case i3:case I6:case m2:return{byteLength:4,components:1};case R8:case P8:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function De(){let c=null,t=!1,e=null,a=null;function s(i,l){e(i,l),a=c.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(a=c.requestAnimationFrame(s),t=!0)},stop:function(){c.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){c=i}}}function Oc(c){let t=new WeakMap;function e(r,h){let n=r.array,o=r.usage,u=n.byteLength,p=c.createBuffer();c.bindBuffer(h,p),c.bufferData(h,n,o),r.onUploadCallback();let v;if(n instanceof Float32Array)v=c.FLOAT;else if(typeof Float16Array<"u"&&n instanceof Float16Array)v=c.HALF_FLOAT;else if(n instanceof Uint16Array)r.isFloat16BufferAttribute?v=c.HALF_FLOAT:v=c.UNSIGNED_SHORT;else if(n instanceof Int16Array)v=c.SHORT;else if(n instanceof Uint32Array)v=c.UNSIGNED_INT;else if(n instanceof Int32Array)v=c.INT;else if(n instanceof Int8Array)v=c.BYTE;else if(n instanceof Uint8Array)v=c.UNSIGNED_BYTE;else if(n instanceof Uint8ClampedArray)v=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+n);return{buffer:p,type:v,bytesPerElement:n.BYTES_PER_ELEMENT,version:r.version,size:u}}function a(r,h,n){let o=h.array,u=h.updateRanges;if(c.bindBuffer(n,r),u.length===0)c.bufferSubData(n,0,o);else{u.sort((v,d)=>v.start-d.start);let p=0;for(let v=1;v<u.length;v++){let d=u[p],f=u[v];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++p,u[p]=f)}u.length=p+1;for(let v=0,d=u.length;v<d;v++){let f=u[v];c.bufferSubData(n,f.start*o.BYTES_PER_ELEMENT,o,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);let h=t.get(r);h&&(c.deleteBuffer(h.buffer),t.delete(r))}function l(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let o=t.get(r);(!o||o.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,e(r,h));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(n.buffer,r,h),n.version=r.version}}return{get:s,remove:i,update:l}}var Uc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gc=`#ifdef USE_ALPHAHASH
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
#endif`,qc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yc=`#ifdef USE_AOMAP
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
#endif`,Kc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jc=`#ifdef USE_BATCHING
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
#endif`,$c=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ts=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,es=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,as=`#ifdef USE_IRIDESCENCE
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
#endif`,cs=`#ifdef USE_BUMPMAP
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
#endif`,ss=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,is=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ls=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ns=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,os=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,us=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ms=`#define PI 3.141592653589793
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
} // validated`,ps=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gs=`vec3 transformedNormal = objectNormal;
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
#endif`,vs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ds=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ms="gl_FragColor = linearToOutputTexel( gl_FragColor );",bs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xs=`#ifdef USE_ENVMAP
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
#endif`,ws=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ys=`#ifdef USE_ENVMAP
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
#endif`,Cs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,As=`#ifdef USE_ENVMAP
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
#endif`,Ls=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ss=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_s=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vs=`#ifdef USE_GRADIENTMAP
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
}`,Es=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ks=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ts=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fs=`uniform bool receiveShadow;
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
#endif`,Zs=`#ifdef USE_ENVMAP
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
#endif`,Ds=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ps=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Is=`PhysicalMaterial material;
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
#endif`,Ns=`struct PhysicalMaterial {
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
}`,Os=`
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
#endif`,Us=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ws=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,js=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ys=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ks=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Js=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$s=`#if defined( USE_POINTS_UV )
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
#endif`,Qs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ti=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ei=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ai=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ci=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,si=`#ifdef USE_MORPHTARGETS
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
#endif`,ii=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,li=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ri=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ni=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hi=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oi=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ui=`#ifdef USE_NORMALMAP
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
#endif`,mi=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pi=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gi=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vi=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,di=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fi=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zi=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mi=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bi=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xi=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wi=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yi=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ci=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ai=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Li=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Si=`float getShadowMask() {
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
}`,_i=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hi=`#ifdef USE_SKINNING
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
#endif`,Vi=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ei=`#ifdef USE_SKINNING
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
#endif`,ki=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ti=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fi=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zi=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Di=`#ifdef USE_TRANSMISSION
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
#endif`,Ri=`#ifdef USE_TRANSMISSION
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
#endif`,Pi=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bi=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ii=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ni=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oi=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ui=`uniform sampler2D t2D;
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
}`,Gi=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qi=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wi=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ji=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xi=`#include <common>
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
}`,Yi=`#if DEPTH_PACKING == 3200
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
}`,Ki=`#define DISTANCE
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
}`,Ji=`#define DISTANCE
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
}`,$i=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qi=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tl=`uniform float scale;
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
}`,el=`uniform vec3 diffuse;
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
}`,al=`#include <common>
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
}`,cl=`uniform vec3 diffuse;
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
}`,sl=`#define LAMBERT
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
}`,il=`#define LAMBERT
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
}`,ll=`#define MATCAP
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
}`,rl=`#define MATCAP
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
}`,nl=`#define NORMAL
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
}`,hl=`#define NORMAL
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
}`,ol=`#define PHONG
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
}`,ul=`#define PHONG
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
}`,ml=`#define STANDARD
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
}`,pl=`#define STANDARD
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
}`,gl=`#define TOON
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
}`,vl=`#define TOON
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
}`,dl=`uniform float size;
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
}`,fl=`uniform vec3 diffuse;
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
}`,zl=`#include <common>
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
}`,Ml=`uniform vec3 color;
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
}`,bl=`uniform float rotation;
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
}`,xl=`uniform vec3 diffuse;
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
}`,K1={alphahash_fragment:Uc,alphahash_pars_fragment:Gc,alphamap_fragment:qc,alphamap_pars_fragment:Wc,alphatest_fragment:jc,alphatest_pars_fragment:Xc,aomap_fragment:Yc,aomap_pars_fragment:Kc,batching_pars_vertex:Jc,batching_vertex:$c,begin_vertex:Qc,beginnormal_vertex:ts,bsdfs:es,iridescence_fragment:as,bumpmap_pars_fragment:cs,clipping_planes_fragment:ss,clipping_planes_pars_fragment:is,clipping_planes_pars_vertex:ls,clipping_planes_vertex:rs,color_fragment:ns,color_pars_fragment:hs,color_pars_vertex:os,color_vertex:us,common:ms,cube_uv_reflection_fragment:ps,defaultnormal_vertex:gs,displacementmap_pars_vertex:vs,displacementmap_vertex:ds,emissivemap_fragment:fs,emissivemap_pars_fragment:zs,colorspace_fragment:Ms,colorspace_pars_fragment:bs,envmap_fragment:xs,envmap_common_pars_fragment:ws,envmap_pars_fragment:ys,envmap_pars_vertex:Cs,envmap_physical_pars_fragment:Zs,envmap_vertex:As,fog_vertex:Ls,fog_pars_vertex:Ss,fog_fragment:_s,fog_pars_fragment:Hs,gradientmap_pars_fragment:Vs,lightmap_pars_fragment:Es,lights_lambert_fragment:ks,lights_lambert_pars_fragment:Ts,lights_pars_begin:Fs,lights_toon_fragment:Ds,lights_toon_pars_fragment:Rs,lights_phong_fragment:Ps,lights_phong_pars_fragment:Bs,lights_physical_fragment:Is,lights_physical_pars_fragment:Ns,lights_fragment_begin:Os,lights_fragment_maps:Us,lights_fragment_end:Gs,logdepthbuf_fragment:qs,logdepthbuf_pars_fragment:Ws,logdepthbuf_pars_vertex:js,logdepthbuf_vertex:Xs,map_fragment:Ys,map_pars_fragment:Ks,map_particle_fragment:Js,map_particle_pars_fragment:$s,metalnessmap_fragment:Qs,metalnessmap_pars_fragment:ti,morphinstance_vertex:ei,morphcolor_vertex:ai,morphnormal_vertex:ci,morphtarget_pars_vertex:si,morphtarget_vertex:ii,normal_fragment_begin:li,normal_fragment_maps:ri,normal_pars_fragment:ni,normal_pars_vertex:hi,normal_vertex:oi,normalmap_pars_fragment:ui,clearcoat_normal_fragment_begin:mi,clearcoat_normal_fragment_maps:pi,clearcoat_pars_fragment:gi,iridescence_pars_fragment:vi,opaque_fragment:di,packing:fi,premultiplied_alpha_fragment:zi,project_vertex:Mi,dithering_fragment:bi,dithering_pars_fragment:xi,roughnessmap_fragment:wi,roughnessmap_pars_fragment:yi,shadowmap_pars_fragment:Ci,shadowmap_pars_vertex:Ai,shadowmap_vertex:Li,shadowmask_pars_fragment:Si,skinbase_vertex:_i,skinning_pars_vertex:Hi,skinning_vertex:Vi,skinnormal_vertex:Ei,specularmap_fragment:ki,specularmap_pars_fragment:Ti,tonemapping_fragment:Fi,tonemapping_pars_fragment:Zi,transmission_fragment:Di,transmission_pars_fragment:Ri,uv_pars_fragment:Pi,uv_pars_vertex:Bi,uv_vertex:Ii,worldpos_vertex:Ni,background_vert:Oi,background_frag:Ui,backgroundCube_vert:Gi,backgroundCube_frag:qi,cube_vert:Wi,cube_frag:ji,depth_vert:Xi,depth_frag:Yi,distanceRGBA_vert:Ki,distanceRGBA_frag:Ji,equirect_vert:$i,equirect_frag:Qi,linedashed_vert:tl,linedashed_frag:el,meshbasic_vert:al,meshbasic_frag:cl,meshlambert_vert:sl,meshlambert_frag:il,meshmatcap_vert:ll,meshmatcap_frag:rl,meshnormal_vert:nl,meshnormal_frag:hl,meshphong_vert:ol,meshphong_frag:ul,meshphysical_vert:ml,meshphysical_frag:pl,meshtoon_vert:gl,meshtoon_frag:vl,points_vert:dl,points_frag:fl,shadow_vert:zl,shadow_frag:Ml,sprite_vert:bl,sprite_frag:xl},C1={common:{diffuse:{value:new q1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new O1},alphaMap:{value:null},alphaMapTransform:{value:new O1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new O1}},envmap:{envMap:{value:null},envMapRotation:{value:new O1},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new O1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new O1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new O1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new O1},normalScale:{value:new d1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new O1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new O1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new O1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new O1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new O1},alphaTest:{value:0},uvTransform:{value:new O1}},sprite:{diffuse:{value:new q1(16777215)},opacity:{value:1},center:{value:new d1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new O1},alphaMap:{value:null},alphaMapTransform:{value:new O1},alphaTest:{value:0}}},C2={basic:{uniforms:T0([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.fog]),vertexShader:K1.meshbasic_vert,fragmentShader:K1.meshbasic_frag},lambert:{uniforms:T0([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,C1.lights,{emissive:{value:new q1(0)}}]),vertexShader:K1.meshlambert_vert,fragmentShader:K1.meshlambert_frag},phong:{uniforms:T0([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,C1.lights,{emissive:{value:new q1(0)},specular:{value:new q1(1118481)},shininess:{value:30}}]),vertexShader:K1.meshphong_vert,fragmentShader:K1.meshphong_frag},standard:{uniforms:T0([C1.common,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.roughnessmap,C1.metalnessmap,C1.fog,C1.lights,{emissive:{value:new q1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K1.meshphysical_vert,fragmentShader:K1.meshphysical_frag},toon:{uniforms:T0([C1.common,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.gradientmap,C1.fog,C1.lights,{emissive:{value:new q1(0)}}]),vertexShader:K1.meshtoon_vert,fragmentShader:K1.meshtoon_frag},matcap:{uniforms:T0([C1.common,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,{matcap:{value:null}}]),vertexShader:K1.meshmatcap_vert,fragmentShader:K1.meshmatcap_frag},points:{uniforms:T0([C1.points,C1.fog]),vertexShader:K1.points_vert,fragmentShader:K1.points_frag},dashed:{uniforms:T0([C1.common,C1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K1.linedashed_vert,fragmentShader:K1.linedashed_frag},depth:{uniforms:T0([C1.common,C1.displacementmap]),vertexShader:K1.depth_vert,fragmentShader:K1.depth_frag},normal:{uniforms:T0([C1.common,C1.bumpmap,C1.normalmap,C1.displacementmap,{opacity:{value:1}}]),vertexShader:K1.meshnormal_vert,fragmentShader:K1.meshnormal_frag},sprite:{uniforms:T0([C1.sprite,C1.fog]),vertexShader:K1.sprite_vert,fragmentShader:K1.sprite_frag},background:{uniforms:{uvTransform:{value:new O1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K1.background_vert,fragmentShader:K1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new O1}},vertexShader:K1.backgroundCube_vert,fragmentShader:K1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K1.cube_vert,fragmentShader:K1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K1.equirect_vert,fragmentShader:K1.equirect_frag},distanceRGBA:{uniforms:T0([C1.common,C1.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K1.distanceRGBA_vert,fragmentShader:K1.distanceRGBA_frag},shadow:{uniforms:T0([C1.lights,C1.fog,{color:{value:new q1(0)},opacity:{value:1}}]),vertexShader:K1.shadow_vert,fragmentShader:K1.shadow_frag}};C2.physical={uniforms:T0([C2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new O1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new O1},clearcoatNormalScale:{value:new d1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new O1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new O1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new O1},sheen:{value:0},sheenColor:{value:new q1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new O1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new O1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new O1},transmissionSamplerSize:{value:new d1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new O1},attenuationDistance:{value:0},attenuationColor:{value:new q1(0)},specularColor:{value:new q1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new O1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new O1},anisotropyVector:{value:new d1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new O1}}]),vertexShader:K1.meshphysical_vert,fragmentShader:K1.meshphysical_frag};var x7={r:0,b:0,g:0},S3=new n2,wl=new r0;function yl(c,t,e,a,s,i,l){let r=new q1(0),h=i===!0?0:1,n,o,u=null,p=0,v=null;function d(M){let z=M.isScene===!0?M.background:null;return z&&z.isTexture&&(z=(M.backgroundBlurriness>0?e:t).get(z)),z}function f(M){let z=!1,_=d(M);_===null?m(r,h):_&&_.isColor&&(m(_,1),z=!0);let S=c.xr.getEnvironmentBlendMode();S==="additive"?a.buffers.color.setClear(0,0,0,1,l):S==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,l),(c.autoClear||z)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function g(M,z){let _=d(z);_&&(_.isCubeTexture||_.mapping===g5)?(o===void 0&&(o=new u0(new B2(1,1,1),new h2({name:"BackgroundCubeMaterial",uniforms:L3(C2.backgroundCube.uniforms),vertexShader:C2.backgroundCube.vertexShader,fragmentShader:C2.backgroundCube.fragmentShader,side:_0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,k,Z){this.matrixWorld.copyPosition(Z.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(o)),S3.copy(z.backgroundRotation),S3.x*=-1,S3.y*=-1,S3.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(S3.y*=-1,S3.z*=-1),o.material.uniforms.envMap.value=_,o.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(wl.makeRotationFromEuler(S3)),o.material.toneMapped=c0.getTransfer(_.colorSpace)!==n0,(u!==_||p!==_.version||v!==c.toneMapping)&&(o.material.needsUpdate=!0,u=_,p=_.version,v=c.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):_&&_.isTexture&&(n===void 0&&(n=new u0(new x2(2,2),new h2({name:"BackgroundMaterial",uniforms:L3(C2.background.uniforms),vertexShader:C2.background.vertexShader,fragmentShader:C2.background.fragmentShader,side:D2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(n)),n.material.uniforms.t2D.value=_,n.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,n.material.toneMapped=c0.getTransfer(_.colorSpace)!==n0,_.matrixAutoUpdate===!0&&_.updateMatrix(),n.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||v!==c.toneMapping)&&(n.material.needsUpdate=!0,u=_,p=_.version,v=c.toneMapping),n.layers.enableAll(),M.unshift(n,n.geometry,n.material,0,0,null))}function m(M,z){M.getRGB(x7,W8(c)),a.buffers.color.setClear(x7.r,x7.g,x7.b,z,l)}function L(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,z=1){r.set(M),h=z,m(r,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,m(r,h)},render:f,addToRenderList:g,dispose:L}}function Cl(c,t){let e=c.getParameter(c.MAX_VERTEX_ATTRIBS),a={},s=p(null),i=s,l=!1;function r(C,D,F,U,X){let a1=!1,J=u(U,F,D);i!==J&&(i=J,n(i.object)),a1=v(C,U,F,X),a1&&d(C,U,F,X),X!==null&&t.update(X,c.ELEMENT_ARRAY_BUFFER),(a1||l)&&(l=!1,z(C,D,F,U),X!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function h(){return c.createVertexArray()}function n(C){return c.bindVertexArray(C)}function o(C){return c.deleteVertexArray(C)}function u(C,D,F){let U=F.wireframe===!0,X=a[C.id];X===void 0&&(X={},a[C.id]=X);let a1=X[D.id];a1===void 0&&(a1={},X[D.id]=a1);let J=a1[U];return J===void 0&&(J=p(h()),a1[U]=J),J}function p(C){let D=[],F=[],U=[];for(let X=0;X<e;X++)D[X]=0,F[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:U,object:C,attributes:{},index:null}}function v(C,D,F,U){let X=i.attributes,a1=D.attributes,J=0,$=F.getAttributes();for(let B in $)if($[B].location>=0){let f1=X[B],H1=a1[B];if(H1===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(H1=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(H1=C.instanceColor)),f1===void 0||f1.attribute!==H1||H1&&f1.data!==H1.data)return!0;J++}return i.attributesNum!==J||i.index!==U}function d(C,D,F,U){let X={},a1=D.attributes,J=0,$=F.getAttributes();for(let B in $)if($[B].location>=0){let f1=a1[B];f1===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(f1=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(f1=C.instanceColor));let H1={};H1.attribute=f1,f1&&f1.data&&(H1.data=f1.data),X[B]=H1,J++}i.attributes=X,i.attributesNum=J,i.index=U}function f(){let C=i.newAttributes;for(let D=0,F=C.length;D<F;D++)C[D]=0}function g(C){m(C,0)}function m(C,D){let F=i.newAttributes,U=i.enabledAttributes,X=i.attributeDivisors;F[C]=1,U[C]===0&&(c.enableVertexAttribArray(C),U[C]=1),X[C]!==D&&(c.vertexAttribDivisor(C,D),X[C]=D)}function L(){let C=i.newAttributes,D=i.enabledAttributes;for(let F=0,U=D.length;F<U;F++)D[F]!==C[F]&&(c.disableVertexAttribArray(F),D[F]=0)}function M(C,D,F,U,X,a1,J){J===!0?c.vertexAttribIPointer(C,D,F,X,a1):c.vertexAttribPointer(C,D,F,U,X,a1)}function z(C,D,F,U){f();let X=U.attributes,a1=F.getAttributes(),J=D.defaultAttributeValues;for(let $ in a1){let B=a1[$];if(B.location>=0){let g1=X[$];if(g1===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(g1=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(g1=C.instanceColor)),g1!==void 0){let f1=g1.normalized,H1=g1.itemSize,R1=t.get(g1);if(R1===void 0)continue;let a0=R1.buffer,N=R1.type,R=R1.bytesPerElement,y=N===c.INT||N===c.UNSIGNED_INT||g1.gpuType===I6;if(g1.isInterleavedBufferAttribute){let x=g1.data,W=x.stride,r1=g1.offset;if(x.isInstancedInterleavedBuffer){for(let G=0;G<B.locationSize;G++)m(B.location+G,x.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=x.meshPerAttribute*x.count)}else for(let G=0;G<B.locationSize;G++)g(B.location+G);c.bindBuffer(c.ARRAY_BUFFER,a0);for(let G=0;G<B.locationSize;G++)M(B.location+G,H1/B.locationSize,N,f1,W*R,(r1+H1/B.locationSize*G)*R,y)}else{if(g1.isInstancedBufferAttribute){for(let x=0;x<B.locationSize;x++)m(B.location+x,g1.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=g1.meshPerAttribute*g1.count)}else for(let x=0;x<B.locationSize;x++)g(B.location+x);c.bindBuffer(c.ARRAY_BUFFER,a0);for(let x=0;x<B.locationSize;x++)M(B.location+x,H1/B.locationSize,N,f1,H1*R,H1/B.locationSize*x*R,y)}}else if(J!==void 0){let f1=J[$];if(f1!==void 0)switch(f1.length){case 2:c.vertexAttrib2fv(B.location,f1);break;case 3:c.vertexAttrib3fv(B.location,f1);break;case 4:c.vertexAttrib4fv(B.location,f1);break;default:c.vertexAttrib1fv(B.location,f1)}}}}L()}function _(){Z();for(let C in a){let D=a[C];for(let F in D){let U=D[F];for(let X in U)o(U[X].object),delete U[X];delete D[F]}delete a[C]}}function S(C){if(a[C.id]===void 0)return;let D=a[C.id];for(let F in D){let U=D[F];for(let X in U)o(U[X].object),delete U[X];delete D[F]}delete a[C.id]}function k(C){for(let D in a){let F=a[D];if(F[C.id]===void 0)continue;let U=F[C.id];for(let X in U)o(U[X].object),delete U[X];delete F[C.id]}}function Z(){w(),l=!0,i!==s&&(i=s,n(i.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:Z,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:k,initAttributes:f,enableAttribute:g,disableUnusedAttributes:L}}function Al(c,t,e){let a;function s(n){a=n}function i(n,o){c.drawArrays(a,n,o),e.update(o,a,1)}function l(n,o,u){u!==0&&(c.drawArraysInstanced(a,n,o,u),e.update(o,a,u))}function r(n,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,n,0,o,0,u);let v=0;for(let d=0;d<u;d++)v+=o[d];e.update(v,a,1)}function h(n,o,u,p){if(u===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let d=0;d<n.length;d++)l(n[d],o[d],p[d]);else{v.multiDrawArraysInstancedWEBGL(a,n,0,o,0,p,0,u);let d=0;for(let f=0;f<u;f++)d+=o[f]*p[f];e.update(d,a,1)}}this.setMode=s,this.render=i,this.renderInstances=l,this.renderMultiDraw=r,this.renderMultiDrawInstances=h}function Ll(c,t,e,a){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=c.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(k){return!(k!==U0&&a.convert(k)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(k){let Z=k===h4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==u2&&a.convert(k)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==m2&&!Z)}function h(k){if(k==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=e.precision!==void 0?e.precision:"highp",o=h(n);o!==n&&(console.warn("THREE.WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),d=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=c.getParameter(c.MAX_TEXTURE_SIZE),g=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),m=c.getParameter(c.MAX_VERTEX_ATTRIBS),L=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),M=c.getParameter(c.MAX_VARYING_VECTORS),z=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,S=c.getParameter(c.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:r,precision:n,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:L,maxVaryings:M,maxFragmentUniforms:z,vertexTextures:_,maxSamples:S}}function Sl(c){let t=this,e=null,a=0,s=!1,i=!1,l=new f2,r=new O1,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let v=u.length!==0||p||a!==0||s;return s=p,a=u.length,v},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,p){e=o(u,p,0)},this.setState=function(u,p,v){let d=u.clippingPlanes,f=u.clipIntersection,g=u.clipShadows,m=c.get(u);if(!s||d===null||d.length===0||i&&!g)i?o(null):n();else{let L=i?0:a,M=L*4,z=m.clippingState||null;h.value=z,z=o(d,p,M,v);for(let _=0;_!==M;++_)z[_]=e[_];m.clippingState=z,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=L}};function n(){h.value!==e&&(h.value=e,h.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function o(u,p,v,d){let f=u!==null?u.length:0,g=null;if(f!==0){if(g=h.value,d!==!0||g===null){let m=v+f*4,L=p.matrixWorldInverse;r.getNormalMatrix(L),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,z=v;M!==f;++M,z+=4)l.copy(u[M]).applyMatrix4(L,r),l.normal.toArray(g,z),g[z+3]=l.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,g}}function _l(c){let t=new WeakMap;function e(l,r){return r===R6?l.mapping=C3:r===P6&&(l.mapping=A3),l}function a(l){if(l&&l.isTexture){let r=l.mapping;if(r===R6||r===P6)if(t.has(l)){let h=t.get(l).texture;return e(h,l.mapping)}else{let h=l.image;if(h&&h.height>0){let n=new o6(h.height);return n.fromEquirectangularTexture(c,l),t.set(l,n),l.addEventListener("dispose",s),e(n.texture,l.mapping)}else return null}}return l}function s(l){let r=l.target;r.removeEventListener("dispose",s);let h=t.get(r);h!==void 0&&(t.delete(r),h.dispose())}function i(){t=new WeakMap}return{get:a,dispose:i}}var g4=4,pe=[.125,.215,.35,.446,.526,.582],V3=20,J8=new u5,ge=new q1,$8=null,Q8=0,t9=0,e9=!1,H3=(1+Math.sqrt(5))/2,p4=1/H3,ve=[new q(-H3,p4,0),new q(H3,p4,0),new q(-p4,0,H3),new q(p4,0,H3),new q(0,H3,-p4),new q(0,H3,p4),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Hl=new q,d4=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,a=.1,s=100,i={}){let{size:l=256,position:r=Hl}=i;$8=this._renderer.getRenderTarget(),Q8=this._renderer.getActiveCubeFace(),t9=this._renderer.getActiveMipmapLevel(),e9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,a,s,h,r),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ze(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fe(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($8,Q8,t9),this._renderer.xr.enabled=e9,t.scissorTest=!1,w7(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===C3||t.mapping===A3?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$8=this._renderer.getRenderTarget(),Q8=this._renderer.getActiveCubeFace(),t9=this._renderer.getActiveMipmapLevel(),e9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=e||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,a={magFilter:X0,minFilter:X0,generateMipmaps:!1,type:h4,format:U0,colorSpace:z3,depthBuffer:!1},s=de(t,e,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=de(t,e,a);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vl(i)),this._blurMaterial=El(i,t,e)}return s}_compileMaterial(t){let e=new u0(this._lodPlanes[0],t);this._renderer.compile(e,J8)}_sceneToCubeUV(t,e,a,s,i){let h=new E0(90,1,e,a),n=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,v=u.toneMapping;u.getClearColor(ge),u.toneMapping=N2,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let f=new a2({name:"PMREM.Background",side:_0,depthWrite:!1,depthTest:!1}),g=new u0(new B2,f),m=!1,L=t.background;L?L.isColor&&(f.color.copy(L),t.background=null,m=!0):(f.color.copy(ge),m=!0);for(let M=0;M<6;M++){let z=M%3;z===0?(h.up.set(0,n[M],0),h.position.set(i.x,i.y,i.z),h.lookAt(i.x+o[M],i.y,i.z)):z===1?(h.up.set(0,0,n[M]),h.position.set(i.x,i.y,i.z),h.lookAt(i.x,i.y+o[M],i.z)):(h.up.set(0,n[M],0),h.position.set(i.x,i.y,i.z),h.lookAt(i.x,i.y,i.z+o[M]));let _=this._cubeSize;w7(s,z*_,M>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(g,h),u.render(t,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=v,u.autoClear=p,t.background=L}_textureToCubeUV(t,e){let a=this._renderer,s=t.mapping===C3||t.mapping===A3;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ze()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fe());let i=s?this._cubemapMaterial:this._equirectMaterial,l=new u0(this._lodPlanes[0],i),r=i.uniforms;r.envMap.value=t;let h=this._cubeSize;w7(e,0,0,3*h,2*h),a.setRenderTarget(e),a.render(l,J8)}_applyPMREM(t){let e=this._renderer,a=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let i=1;i<s;i++){let l=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),r=ve[(s-i-1)%ve.length];this._blur(t,i-1,i,l,r)}e.autoClear=a}_blur(t,e,a,s,i){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,a,s,"latitudinal",i),this._halfBlur(l,t,a,a,s,"longitudinal",i)}_halfBlur(t,e,a,s,i,l,r){let h=this._renderer,n=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,u=new u0(this._lodPlanes[s],n),p=n.uniforms,v=this._sizeLods[a]-1,d=isFinite(i)?Math.PI/(2*v):2*Math.PI/(2*V3-1),f=i/d,g=isFinite(i)?1+Math.floor(o*f):V3;g>V3&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${V3}`);let m=[],L=0;for(let k=0;k<V3;++k){let Z=k/f,w=Math.exp(-Z*Z/2);m.push(w),k===0?L+=w:k<g&&(L+=2*w)}for(let k=0;k<m.length;k++)m[k]=m[k]/L;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=l==="latitudinal",r&&(p.poleAxis.value=r);let{_lodMax:M}=this;p.dTheta.value=d,p.mipInt.value=M-a;let z=this._sizeLods[s],_=3*z*(s>M-g4?s-M+g4:0),S=4*(this._cubeSize-z);w7(e,_,S,3*z,2*z),h.setRenderTarget(e),h.render(u,J8)}};function Vl(c){let t=[],e=[],a=[],s=c,i=c-g4+1+pe.length;for(let l=0;l<i;l++){let r=Math.pow(2,s);e.push(r);let h=1/r;l>c-g4?h=pe[l-c+g4-1]:l===0&&(h=0),a.push(h);let n=1/(r-2),o=-n,u=1+n,p=[o,o,u,o,u,u,o,o,u,u,o,u],v=6,d=6,f=3,g=2,m=1,L=new Float32Array(f*d*v),M=new Float32Array(g*d*v),z=new Float32Array(m*d*v);for(let S=0;S<v;S++){let k=S%3*2/3-1,Z=S>2?0:-1,w=[k,Z,0,k+2/3,Z,0,k+2/3,Z+1,0,k,Z,0,k+2/3,Z+1,0,k,Z+1,0];L.set(w,f*d*S),M.set(p,g*d*S);let C=[S,S,S,S,S,S];z.set(C,m*d*S)}let _=new S0;_.setAttribute("position",new N0(L,f)),_.setAttribute("uv",new N0(M,g)),_.setAttribute("faceIndex",new N0(z,m)),t.push(_),s>g4&&s--}return{lodPlanes:t,sizeLods:e,sigmas:a}}function de(c,t,e){let a=new z2(c,t,e);return a.texture.mapping=g5,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function w7(c,t,e,a,s){c.viewport.set(t,e,a,s),c.scissor.set(t,e,a,s)}function El(c,t,e){let a=new Float32Array(V3),s=new q(0,1,0);return new h2({name:"SphericalGaussianBlur",defines:{n:V3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${c}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:u9(),fragmentShader:`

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
		`,blending:I2,depthTest:!1,depthWrite:!1})}function fe(){return new h2({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:u9(),fragmentShader:`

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
		`,blending:I2,depthTest:!1,depthWrite:!1})}function ze(){return new h2({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:u9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:I2,depthTest:!1,depthWrite:!1})}function u9(){return`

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
	`}function kl(c){let t=new WeakMap,e=null;function a(r){if(r&&r.isTexture){let h=r.mapping,n=h===R6||h===P6,o=h===C3||h===A3;if(n||o){let u=t.get(r),p=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new d4(c)),u=n?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{let v=r.image;return n&&v&&v.height>0||o&&v&&s(v)?(e===null&&(e=new d4(c)),u=n?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",i),u.texture):null}}}return r}function s(r){let h=0,n=6;for(let o=0;o<n;o++)r[o]!==void 0&&h++;return h===n}function i(r){let h=r.target;h.removeEventListener("dispose",i);let n=t.get(h);n!==void 0&&(t.delete(h),n.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:a,dispose:l}}function Tl(c){let t={};function e(a){if(t[a]!==void 0)return t[a];let s;switch(a){case"WEBGL_depth_texture":s=c.getExtension("WEBGL_depth_texture")||c.getExtension("MOZ_WEBGL_depth_texture")||c.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=c.getExtension("EXT_texture_filter_anisotropic")||c.getExtension("MOZ_EXT_texture_filter_anisotropic")||c.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=c.getExtension("WEBGL_compressed_texture_s3tc")||c.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||c.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=c.getExtension("WEBGL_compressed_texture_pvrtc")||c.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=c.getExtension(a)}return t[a]=s,s}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){let s=e(a);return s===null&&$3("THREE.WebGLRenderer: "+a+" extension not supported."),s}}}function Fl(c,t,e,a){let s={},i=new WeakMap;function l(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",l),delete s[p.id];let v=i.get(p);v&&(t.remove(v),i.delete(p)),a.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(u,p){return s[p.id]===!0||(p.addEventListener("dispose",l),s[p.id]=!0,e.memory.geometries++),p}function h(u){let p=u.attributes;for(let v in p)t.update(p[v],c.ARRAY_BUFFER)}function n(u){let p=[],v=u.index,d=u.attributes.position,f=0;if(v!==null){let L=v.array;f=v.version;for(let M=0,z=L.length;M<z;M+=3){let _=L[M+0],S=L[M+1],k=L[M+2];p.push(_,S,S,k,k,_)}}else if(d!==void 0){let L=d.array;f=d.version;for(let M=0,z=L.length/3-1;M<z;M+=3){let _=M+0,S=M+1,k=M+2;p.push(_,S,S,k,k,_)}}else return;let g=new(q8(p)?G4:U4)(p,1);g.version=f;let m=i.get(u);m&&t.remove(m),i.set(u,g)}function o(u){let p=i.get(u);if(p){let v=u.index;v!==null&&p.version<v.version&&n(u)}else n(u);return i.get(u)}return{get:r,update:h,getWireframeAttribute:o}}function Zl(c,t,e){let a;function s(p){a=p}let i,l;function r(p){i=p.type,l=p.bytesPerElement}function h(p,v){c.drawElements(a,v,i,p*l),e.update(v,a,1)}function n(p,v,d){d!==0&&(c.drawElementsInstanced(a,v,i,p*l,d),e.update(v,a,d))}function o(p,v,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,i,p,0,d);let g=0;for(let m=0;m<d;m++)g+=v[m];e.update(g,a,1)}function u(p,v,d,f){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)n(p[m]/l,v[m],f[m]);else{g.multiDrawElementsInstancedWEBGL(a,v,0,i,p,0,f,0,d);let m=0;for(let L=0;L<d;L++)m+=v[L]*f[L];e.update(m,a,1)}}this.setMode=s,this.setIndex=r,this.render=h,this.renderInstances=n,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Dl(c){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(i,l,r){switch(e.calls++,l){case c.TRIANGLES:e.triangles+=r*(i/3);break;case c.LINES:e.lines+=r*(i/2);break;case c.LINE_STRIP:e.lines+=r*(i-1);break;case c.LINE_LOOP:e.lines+=r*i;break;case c.POINTS:e.points+=r*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:a}}function Rl(c,t,e){let a=new WeakMap,s=new z0;function i(l,r,h){let n=l.morphTargetInfluences,o=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=o!==void 0?o.length:0,p=a.get(r);if(p===void 0||p.count!==u){let w=function(){k.dispose(),a.delete(r),r.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let v=r.morphAttributes.position!==void 0,d=r.morphAttributes.normal!==void 0,f=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],L=r.morphAttributes.color||[],M=0;v===!0&&(M=1),d===!0&&(M=2),f===!0&&(M=3);let z=r.attributes.position.count*M,_=1;z>t.maxTextureSize&&(_=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);let S=new Float32Array(z*_*4*u),k=new N4(S,z,_,u);k.type=m2,k.needsUpdate=!0;let Z=M*4;for(let C=0;C<u;C++){let D=g[C],F=m[C],U=L[C],X=z*_*4*C;for(let a1=0;a1<D.count;a1++){let J=a1*Z;v===!0&&(s.fromBufferAttribute(D,a1),S[X+J+0]=s.x,S[X+J+1]=s.y,S[X+J+2]=s.z,S[X+J+3]=0),d===!0&&(s.fromBufferAttribute(F,a1),S[X+J+4]=s.x,S[X+J+5]=s.y,S[X+J+6]=s.z,S[X+J+7]=0),f===!0&&(s.fromBufferAttribute(U,a1),S[X+J+8]=s.x,S[X+J+9]=s.y,S[X+J+10]=s.z,S[X+J+11]=U.itemSize===4?s.w:1)}}p={count:u,texture:k,size:new d1(z,_)},a.set(r,p),r.addEventListener("dispose",w)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(c,"morphTexture",l.morphTexture,e);else{let v=0;for(let f=0;f<n.length;f++)v+=n[f];let d=r.morphTargetsRelative?1:1-v;h.getUniforms().setValue(c,"morphTargetBaseInfluence",d),h.getUniforms().setValue(c,"morphTargetInfluences",n)}h.getUniforms().setValue(c,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(c,"morphTargetsTextureSize",p.size)}return{update:i}}function Pl(c,t,e,a){let s=new WeakMap;function i(h){let n=a.render.frame,o=h.geometry,u=t.get(h,o);if(s.get(u)!==n&&(t.update(u),s.set(u,n)),h.isInstancedMesh&&(h.hasEventListener("dispose",r)===!1&&h.addEventListener("dispose",r),s.get(h)!==n&&(e.update(h.instanceMatrix,c.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,c.ARRAY_BUFFER),s.set(h,n))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==n&&(p.update(),s.set(p,n))}return u}function l(){s=new WeakMap}function r(h){let n=h.target;n.removeEventListener("dispose",r),e.remove(n.instanceMatrix),n.instanceColor!==null&&e.remove(n.instanceColor)}return{update:i,dispose:l}}var Re=new D0,Me=new K4(1,1),Pe=new N4,Be=new n6,Ie=new W4,be=[],xe=[],we=new Float32Array(16),ye=new Float32Array(9),Ce=new Float32Array(4);function f4(c,t,e){let a=c[0];if(a<=0||a>0)return c;let s=t*e,i=be[s];if(i===void 0&&(i=new Float32Array(s),be[s]=i),t!==0){a.toArray(i,0);for(let l=1,r=0;l!==t;++l)r+=e,c[l].toArray(i,r)}return i}function y0(c,t){if(c.length!==t.length)return!1;for(let e=0,a=c.length;e<a;e++)if(c[e]!==t[e])return!1;return!0}function C0(c,t){for(let e=0,a=t.length;e<a;e++)c[e]=t[e]}function A7(c,t){let e=xe[t];e===void 0&&(e=new Int32Array(t),xe[t]=e);for(let a=0;a!==t;++a)e[a]=c.allocateTextureUnit();return e}function Bl(c,t){let e=this.cache;e[0]!==t&&(c.uniform1f(this.addr,t),e[0]=t)}function Il(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(y0(e,t))return;c.uniform2fv(this.addr,t),C0(e,t)}}function Nl(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(y0(e,t))return;c.uniform3fv(this.addr,t),C0(e,t)}}function Ol(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(y0(e,t))return;c.uniform4fv(this.addr,t),C0(e,t)}}function Ul(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(y0(e,t))return;c.uniformMatrix2fv(this.addr,!1,t),C0(e,t)}else{if(y0(e,a))return;Ce.set(a),c.uniformMatrix2fv(this.addr,!1,Ce),C0(e,a)}}function Gl(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(y0(e,t))return;c.uniformMatrix3fv(this.addr,!1,t),C0(e,t)}else{if(y0(e,a))return;ye.set(a),c.uniformMatrix3fv(this.addr,!1,ye),C0(e,a)}}function ql(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(y0(e,t))return;c.uniformMatrix4fv(this.addr,!1,t),C0(e,t)}else{if(y0(e,a))return;we.set(a),c.uniformMatrix4fv(this.addr,!1,we),C0(e,a)}}function Wl(c,t){let e=this.cache;e[0]!==t&&(c.uniform1i(this.addr,t),e[0]=t)}function jl(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(y0(e,t))return;c.uniform2iv(this.addr,t),C0(e,t)}}function Xl(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(y0(e,t))return;c.uniform3iv(this.addr,t),C0(e,t)}}function Yl(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(y0(e,t))return;c.uniform4iv(this.addr,t),C0(e,t)}}function Kl(c,t){let e=this.cache;e[0]!==t&&(c.uniform1ui(this.addr,t),e[0]=t)}function Jl(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(y0(e,t))return;c.uniform2uiv(this.addr,t),C0(e,t)}}function $l(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(y0(e,t))return;c.uniform3uiv(this.addr,t),C0(e,t)}}function Ql(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(y0(e,t))return;c.uniform4uiv(this.addr,t),C0(e,t)}}function tr(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s);let i;this.type===c.SAMPLER_2D_SHADOW?(Me.compareFunction=U8,i=Me):i=Re,e.setTexture2D(t||i,s)}function er(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture3D(t||Be,s)}function ar(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTextureCube(t||Ie,s)}function cr(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture2DArray(t||Pe,s)}function sr(c){switch(c){case 5126:return Bl;case 35664:return Il;case 35665:return Nl;case 35666:return Ol;case 35674:return Ul;case 35675:return Gl;case 35676:return ql;case 5124:case 35670:return Wl;case 35667:case 35671:return jl;case 35668:case 35672:return Xl;case 35669:case 35673:return Yl;case 5125:return Kl;case 36294:return Jl;case 36295:return $l;case 36296:return Ql;case 35678:case 36198:case 36298:case 36306:case 35682:return tr;case 35679:case 36299:case 36307:return er;case 35680:case 36300:case 36308:case 36293:return ar;case 36289:case 36303:case 36311:case 36292:return cr}}function ir(c,t){c.uniform1fv(this.addr,t)}function lr(c,t){let e=f4(t,this.size,2);c.uniform2fv(this.addr,e)}function rr(c,t){let e=f4(t,this.size,3);c.uniform3fv(this.addr,e)}function nr(c,t){let e=f4(t,this.size,4);c.uniform4fv(this.addr,e)}function hr(c,t){let e=f4(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,e)}function or(c,t){let e=f4(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,e)}function ur(c,t){let e=f4(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,e)}function mr(c,t){c.uniform1iv(this.addr,t)}function pr(c,t){c.uniform2iv(this.addr,t)}function gr(c,t){c.uniform3iv(this.addr,t)}function vr(c,t){c.uniform4iv(this.addr,t)}function dr(c,t){c.uniform1uiv(this.addr,t)}function fr(c,t){c.uniform2uiv(this.addr,t)}function zr(c,t){c.uniform3uiv(this.addr,t)}function Mr(c,t){c.uniform4uiv(this.addr,t)}function br(c,t,e){let a=this.cache,s=t.length,i=A7(e,s);y0(a,i)||(c.uniform1iv(this.addr,i),C0(a,i));for(let l=0;l!==s;++l)e.setTexture2D(t[l]||Re,i[l])}function xr(c,t,e){let a=this.cache,s=t.length,i=A7(e,s);y0(a,i)||(c.uniform1iv(this.addr,i),C0(a,i));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||Be,i[l])}function wr(c,t,e){let a=this.cache,s=t.length,i=A7(e,s);y0(a,i)||(c.uniform1iv(this.addr,i),C0(a,i));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||Ie,i[l])}function yr(c,t,e){let a=this.cache,s=t.length,i=A7(e,s);y0(a,i)||(c.uniform1iv(this.addr,i),C0(a,i));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||Pe,i[l])}function Cr(c){switch(c){case 5126:return ir;case 35664:return lr;case 35665:return rr;case 35666:return nr;case 35674:return hr;case 35675:return or;case 35676:return ur;case 5124:case 35670:return mr;case 35667:case 35671:return pr;case 35668:case 35672:return gr;case 35669:case 35673:return vr;case 5125:return dr;case 36294:return fr;case 36295:return zr;case 36296:return Mr;case 35678:case 36198:case 36298:case 36306:case 35682:return br;case 35679:case 36299:case 36307:return xr;case 35680:case 36300:case 36308:case 36293:return wr;case 36289:case 36303:case 36311:case 36292:return yr}}var c9=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=sr(e.type)}},s9=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cr(e.type)}},i9=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){let s=this.seq;for(let i=0,l=s.length;i!==l;++i){let r=s[i];r.setValue(t,e[r.id],a)}}},a9=/(\w+)(\])?(\[|\.)?/g;function Ae(c,t){c.seq.push(t),c.map[t.id]=t}function Ar(c,t,e){let a=c.name,s=a.length;for(a9.lastIndex=0;;){let i=a9.exec(a),l=a9.lastIndex,r=i[1],h=i[2]==="]",n=i[3];if(h&&(r=r|0),n===void 0||n==="["&&l+2===s){Ae(e,n===void 0?new c9(r,c,t):new s9(r,c,t));break}else{let u=e.map[r];u===void 0&&(u=new i9(r),Ae(e,u)),e=u}}}var v4=class{constructor(t,e){this.seq=[],this.map={};let a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let i=t.getActiveUniform(e,s),l=t.getUniformLocation(e,i.name);Ar(i,l,this)}}setValue(t,e,a,s){let i=this.map[e];i!==void 0&&i.setValue(t,a,s)}setOptional(t,e,a){let s=e[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,e,a,s){for(let i=0,l=e.length;i!==l;++i){let r=e[i],h=a[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,s)}}static seqWithValue(t,e){let a=[];for(let s=0,i=t.length;s!==i;++s){let l=t[s];l.id in e&&a.push(l)}return a}};function Le(c,t,e){let a=c.createShader(t);return c.shaderSource(a,e),c.compileShader(a),a}var Lr=37297,Sr=0;function _r(c,t){let e=c.split(`
`),a=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let l=s;l<i;l++){let r=l+1;a.push(`${r===t?">":" "} ${r}: ${e[l]}`)}return a.join(`
`)}var Se=new O1;function Hr(c){c0._getMatrix(Se,c0.workingColorSpace,c);let t=`mat3( ${Se.elements.map(e=>e.toFixed(4))} )`;switch(c0.getTransfer(c)){case P4:return[t,"LinearTransferOETF"];case n0:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function _e(c,t,e){let a=c.getShaderParameter(t,c.COMPILE_STATUS),i=(c.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let l=/ERROR: 0:(\d+)/.exec(i);if(l){let r=parseInt(l[1]);return e.toUpperCase()+`

`+i+`

`+_r(c.getShaderSource(t),r)}else return i}function Vr(c,t){let e=Hr(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Er(c,t){let e;switch(t){case Nt:e="Linear";break;case Ot:e="Reinhard";break;case Ut:e="Cineon";break;case Gt:e="ACESFilmic";break;case Wt:e="AgX";break;case D6:e="Neutral";break;case qt:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+c+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var y7=new q;function kr(){c0.getLuminanceCoefficients(y7);let c=y7.x.toFixed(4),t=y7.y.toFixed(4),e=y7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tr(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(b5).join(`
`)}function Fr(c){let t=[];for(let e in c){let a=c[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function Zr(c,t){let e={},a=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){let i=c.getActiveAttrib(t,s),l=i.name,r=1;i.type===c.FLOAT_MAT2&&(r=2),i.type===c.FLOAT_MAT3&&(r=3),i.type===c.FLOAT_MAT4&&(r=4),e[l]={type:i.type,location:c.getAttribLocation(t,l),locationSize:r}}return e}function b5(c){return c!==""}function He(c,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ve(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dr=/^[ \t]*#include +<([\w\d./]+)>/gm;function l9(c){return c.replace(Dr,Pr)}var Rr=new Map;function Pr(c,t){let e=K1[t];if(e===void 0){let a=Rr.get(t);if(a!==void 0)e=K1[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return l9(e)}var Br=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ee(c){return c.replace(Br,Ir)}function Ir(c,t,e,a){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function ke(c){let t=`precision ${c.precision} float;
	precision ${c.precision} int;
	precision ${c.precision} sampler2D;
	precision ${c.precision} samplerCube;
	precision ${c.precision} sampler3D;
	precision ${c.precision} sampler2DArray;
	precision ${c.precision} sampler2DShadow;
	precision ${c.precision} samplerCubeShadow;
	precision ${c.precision} sampler2DArrayShadow;
	precision ${c.precision} isampler2D;
	precision ${c.precision} isampler3D;
	precision ${c.precision} isamplerCube;
	precision ${c.precision} isampler2DArray;
	precision ${c.precision} usampler2D;
	precision ${c.precision} usampler3D;
	precision ${c.precision} usamplerCube;
	precision ${c.precision} usampler2DArray;
	`;return c.precision==="highp"?t+=`
#define HIGH_PRECISION`:c.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:c.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nr(c){let t="SHADOWMAP_TYPE_BASIC";return c.shadowMapType===H8?t="SHADOWMAP_TYPE_PCF":c.shadowMapType===bt?t="SHADOWMAP_TYPE_PCF_SOFT":c.shadowMapType===y2&&(t="SHADOWMAP_TYPE_VSM"),t}function Or(c){let t="ENVMAP_TYPE_CUBE";if(c.envMap)switch(c.envMapMode){case C3:case A3:t="ENVMAP_TYPE_CUBE";break;case g5:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ur(c){let t="ENVMAP_MODE_REFLECTION";if(c.envMap)switch(c.envMapMode){case A3:t="ENVMAP_MODE_REFRACTION";break}return t}function Gr(c){let t="ENVMAP_BLENDING_NONE";if(c.envMap)switch(c.combine){case T8:t="ENVMAP_BLENDING_MULTIPLY";break;case Bt:t="ENVMAP_BLENDING_MIX";break;case It:t="ENVMAP_BLENDING_ADD";break}return t}function qr(c){let t=c.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:a,maxMip:e}}function Wr(c,t,e,a){let s=c.getContext(),i=e.defines,l=e.vertexShader,r=e.fragmentShader,h=Nr(e),n=Or(e),o=Ur(e),u=Gr(e),p=qr(e),v=Tr(e),d=Fr(i),f=s.createProgram(),g,m,L=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(b5).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(b5).join(`
`),m.length>0&&(m+=`
`)):(g=[ke(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(b5).join(`
`),m=[ke(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==N2?"#define TONE_MAPPING":"",e.toneMapping!==N2?K1.tonemapping_pars_fragment:"",e.toneMapping!==N2?Er("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",K1.colorspace_pars_fragment,Vr("linearToOutputTexel",e.outputColorSpace),kr(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(b5).join(`
`)),l=l9(l),l=He(l,e),l=Ve(l,e),r=l9(r),r=He(r,e),r=Ve(r,e),l=Ee(l),r=Ee(r),e.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===G8?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===G8?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=L+g+l,z=L+m+r,_=Le(s,s.VERTEX_SHADER,M),S=Le(s,s.FRAGMENT_SHADER,z);s.attachShader(f,_),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function k(D){if(c.debug.checkShaderErrors){let F=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(_)||"",X=s.getShaderInfoLog(S)||"",a1=F.trim(),J=U.trim(),$=X.trim(),B=!0,g1=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(s,f,_,S);else{let f1=_e(s,_,"vertex"),H1=_e(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+a1+`
`+f1+`
`+H1)}else a1!==""?console.warn("THREE.WebGLProgram: Program Info Log:",a1):(J===""||$==="")&&(g1=!1);g1&&(D.diagnostics={runnable:B,programLog:a1,vertexShader:{log:J,prefix:g},fragmentShader:{log:$,prefix:m}})}s.deleteShader(_),s.deleteShader(S),Z=new v4(s,f),w=Zr(s,f)}let Z;this.getUniforms=function(){return Z===void 0&&k(this),Z};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,Lr)),C},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sr++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=S,this}var jr=0,r9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,a=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(a),l=this._getShaderCacheForMaterial(t);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){let e=this.shaderCache,a=e.get(t);return a===void 0&&(a=new n9(t),e.set(t,a)),a}},n9=class{constructor(t){this.id=jr++,this.code=t,this.usedTimes=0}};function Xr(c,t,e,a,s,i,l){let r=new t4,h=new r9,n=new Set,o=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,v=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(w){return n.add(w),w===0?"uv":`uv${w}`}function g(w,C,D,F,U){let X=F.fog,a1=U.geometry,J=w.isMeshStandardMaterial?F.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),B=$&&$.mapping===g5?$.image.height:null,g1=d[w.type];w.precision!==null&&(v=s.getMaxPrecision(w.precision),v!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",v,"instead."));let f1=a1.morphAttributes.position||a1.morphAttributes.normal||a1.morphAttributes.color,H1=f1!==void 0?f1.length:0,R1=0;a1.morphAttributes.position!==void 0&&(R1=1),a1.morphAttributes.normal!==void 0&&(R1=2),a1.morphAttributes.color!==void 0&&(R1=3);let a0,N,R,y;if(g1){let l0=C2[g1];a0=l0.vertexShader,N=l0.fragmentShader}else a0=w.vertexShader,N=w.fragmentShader,h.update(w),R=h.getVertexShaderID(w),y=h.getFragmentShaderID(w);let x=c.getRenderTarget(),W=c.state.buffers.depth.getReversed(),r1=U.isInstancedMesh===!0,G=U.isBatchedMesh===!0,u1=!!w.map,w1=!!w.matcap,H=!!$,i1=!!w.aoMap,c1=!!w.lightMap,o1=!!w.bumpMap,h1=!!w.normalMap,O=!!w.displacementMap,V=!!w.emissiveMap,p1=!!w.metalnessMap,Z1=!!w.roughnessMap,J1=w.anisotropy>0,E=w.clearcoat>0,b=w.dispersion>0,K=w.iridescence>0,l1=w.sheen>0,T=w.transmission>0,P=J1&&!!w.anisotropyMap,n1=E&&!!w.clearcoatMap,Q=E&&!!w.clearcoatNormalMap,b1=E&&!!w.clearcoatRoughnessMap,_1=K&&!!w.iridescenceMap,v1=K&&!!w.iridescenceThicknessMap,A1=l1&&!!w.sheenColorMap,U1=l1&&!!w.sheenRoughnessMap,D1=!!w.specularMap,L1=!!w.specularColorMap,j1=!!w.specularIntensityMap,I=T&&!!w.transmissionMap,x1=T&&!!w.thicknessMap,y1=!!w.gradientMap,E1=!!w.alphaMap,z1=w.alphaTest>0,m1=!!w.alphaHash,F1=!!w.extensions,W1=N2;w.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(W1=c.toneMapping);let m0={shaderID:g1,shaderType:w.type,shaderName:w.name,vertexShader:a0,fragmentShader:N,defines:w.defines,customVertexShaderID:R,customFragmentShaderID:y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:v,batching:G,batchingColor:G&&U._colorsTexture!==null,instancing:r1,instancingColor:r1&&U.instanceColor!==null,instancingMorph:r1&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:x===null?c.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:z3,alphaToCoverage:!!w.alphaToCoverage,map:u1,matcap:w1,envMap:H,envMapMode:H&&$.mapping,envMapCubeUVHeight:B,aoMap:i1,lightMap:c1,bumpMap:o1,normalMap:h1,displacementMap:p&&O,emissiveMap:V,normalMapObjectSpace:h1&&w.normalMapType===Kt,normalMapTangentSpace:h1&&w.normalMapType===O8,metalnessMap:p1,roughnessMap:Z1,anisotropy:J1,anisotropyMap:P,clearcoat:E,clearcoatMap:n1,clearcoatNormalMap:Q,clearcoatRoughnessMap:b1,dispersion:b,iridescence:K,iridescenceMap:_1,iridescenceThicknessMap:v1,sheen:l1,sheenColorMap:A1,sheenRoughnessMap:U1,specularMap:D1,specularColorMap:L1,specularIntensityMap:j1,transmission:T,transmissionMap:I,thicknessMap:x1,gradientMap:y1,opaque:w.transparent===!1&&w.blending===d3&&w.alphaToCoverage===!1,alphaMap:E1,alphaTest:z1,alphaHash:m1,combine:w.combine,mapUv:u1&&f(w.map.channel),aoMapUv:i1&&f(w.aoMap.channel),lightMapUv:c1&&f(w.lightMap.channel),bumpMapUv:o1&&f(w.bumpMap.channel),normalMapUv:h1&&f(w.normalMap.channel),displacementMapUv:O&&f(w.displacementMap.channel),emissiveMapUv:V&&f(w.emissiveMap.channel),metalnessMapUv:p1&&f(w.metalnessMap.channel),roughnessMapUv:Z1&&f(w.roughnessMap.channel),anisotropyMapUv:P&&f(w.anisotropyMap.channel),clearcoatMapUv:n1&&f(w.clearcoatMap.channel),clearcoatNormalMapUv:Q&&f(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b1&&f(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_1&&f(w.iridescenceMap.channel),iridescenceThicknessMapUv:v1&&f(w.iridescenceThicknessMap.channel),sheenColorMapUv:A1&&f(w.sheenColorMap.channel),sheenRoughnessMapUv:U1&&f(w.sheenRoughnessMap.channel),specularMapUv:D1&&f(w.specularMap.channel),specularColorMapUv:L1&&f(w.specularColorMap.channel),specularIntensityMapUv:j1&&f(w.specularIntensityMap.channel),transmissionMapUv:I&&f(w.transmissionMap.channel),thicknessMapUv:x1&&f(w.thicknessMap.channel),alphaMapUv:E1&&f(w.alphaMap.channel),vertexTangents:!!a1.attributes.tangent&&(h1||J1),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!a1.attributes.color&&a1.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!a1.attributes.uv&&(u1||E1),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:U.isSkinnedMesh===!0,morphTargets:a1.morphAttributes.position!==void 0,morphNormals:a1.morphAttributes.normal!==void 0,morphColors:a1.morphAttributes.color!==void 0,morphTargetsCount:H1,morphTextureStride:R1,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:w.dithering,shadowMapEnabled:c.shadowMap.enabled&&D.length>0,shadowMapType:c.shadowMap.type,toneMapping:W1,decodeVideoTexture:u1&&w.map.isVideoTexture===!0&&c0.getTransfer(w.map.colorSpace)===n0,decodeVideoTextureEmissive:V&&w.emissiveMap.isVideoTexture===!0&&c0.getTransfer(w.emissiveMap.colorSpace)===n0,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===J0,flipSided:w.side===_0,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:F1&&w.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F1&&w.extensions.multiDraw===!0||G)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return m0.vertexUv1s=n.has(1),m0.vertexUv2s=n.has(2),m0.vertexUv3s=n.has(3),n.clear(),m0}function m(w){let C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)C.push(D),C.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(L(C,w),M(C,w),C.push(c.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function L(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function M(w,C){r.disableAll(),C.supportsVertexTextures&&r.enable(0),C.instancing&&r.enable(1),C.instancingColor&&r.enable(2),C.instancingMorph&&r.enable(3),C.matcap&&r.enable(4),C.envMap&&r.enable(5),C.normalMapObjectSpace&&r.enable(6),C.normalMapTangentSpace&&r.enable(7),C.clearcoat&&r.enable(8),C.iridescence&&r.enable(9),C.alphaTest&&r.enable(10),C.vertexColors&&r.enable(11),C.vertexAlphas&&r.enable(12),C.vertexUv1s&&r.enable(13),C.vertexUv2s&&r.enable(14),C.vertexUv3s&&r.enable(15),C.vertexTangents&&r.enable(16),C.anisotropy&&r.enable(17),C.alphaHash&&r.enable(18),C.batching&&r.enable(19),C.dispersion&&r.enable(20),C.batchingColor&&r.enable(21),C.gradientMap&&r.enable(22),w.push(r.mask),r.disableAll(),C.fog&&r.enable(0),C.useFog&&r.enable(1),C.flatShading&&r.enable(2),C.logarithmicDepthBuffer&&r.enable(3),C.reversedDepthBuffer&&r.enable(4),C.skinning&&r.enable(5),C.morphTargets&&r.enable(6),C.morphNormals&&r.enable(7),C.morphColors&&r.enable(8),C.premultipliedAlpha&&r.enable(9),C.shadowMapEnabled&&r.enable(10),C.doubleSided&&r.enable(11),C.flipSided&&r.enable(12),C.useDepthPacking&&r.enable(13),C.dithering&&r.enable(14),C.transmission&&r.enable(15),C.sheen&&r.enable(16),C.opaque&&r.enable(17),C.pointsUvs&&r.enable(18),C.decodeVideoTexture&&r.enable(19),C.decodeVideoTextureEmissive&&r.enable(20),C.alphaToCoverage&&r.enable(21),w.push(r.mask)}function z(w){let C=d[w.type],D;if(C){let F=C2[C];D=re.clone(F.uniforms)}else D=w.uniforms;return D}function _(w,C){let D;for(let F=0,U=o.length;F<U;F++){let X=o[F];if(X.cacheKey===C){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Wr(c,C,w,i),o.push(D)),D}function S(w){if(--w.usedTimes===0){let C=o.indexOf(w);o[C]=o[o.length-1],o.pop(),w.destroy()}}function k(w){h.remove(w)}function Z(){h.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:z,acquireProgram:_,releaseProgram:S,releaseShaderCache:k,programs:o,dispose:Z}}function Yr(){let c=new WeakMap;function t(l){return c.has(l)}function e(l){let r=c.get(l);return r===void 0&&(r={},c.set(l,r)),r}function a(l){c.delete(l)}function s(l,r,h){c.get(l)[r]=h}function i(){c=new WeakMap}return{has:t,get:e,remove:a,update:s,dispose:i}}function Kr(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.z!==t.z?c.z-t.z:c.id-t.id}function Te(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function Fe(){let c=[],t=0,e=[],a=[],s=[];function i(){t=0,e.length=0,a.length=0,s.length=0}function l(u,p,v,d,f,g){let m=c[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:v,groupOrder:d,renderOrder:u.renderOrder,z:f,group:g},c[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=v,m.groupOrder=d,m.renderOrder=u.renderOrder,m.z=f,m.group=g),t++,m}function r(u,p,v,d,f,g){let m=l(u,p,v,d,f,g);v.transmission>0?a.push(m):v.transparent===!0?s.push(m):e.push(m)}function h(u,p,v,d,f,g){let m=l(u,p,v,d,f,g);v.transmission>0?a.unshift(m):v.transparent===!0?s.unshift(m):e.unshift(m)}function n(u,p){e.length>1&&e.sort(u||Kr),a.length>1&&a.sort(p||Te),s.length>1&&s.sort(p||Te)}function o(){for(let u=t,p=c.length;u<p;u++){let v=c[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:a,transparent:s,init:i,push:r,unshift:h,finish:o,sort:n}}function Jr(){let c=new WeakMap;function t(a,s){let i=c.get(a),l;return i===void 0?(l=new Fe,c.set(a,[l])):s>=i.length?(l=new Fe,i.push(l)):l=i[s],l}function e(){c=new WeakMap}return{get:t,dispose:e}}function $r(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new q1};break;case"SpotLight":e={position:new q,direction:new q,color:new q1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new q1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new q1,groundColor:new q1};break;case"RectAreaLight":e={color:new q1,position:new q,halfWidth:new q,halfHeight:new q};break}return c[t.id]=e,e}}}function Qr(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d1,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=e,e}}}var tn=0;function en(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function an(c){let t=new $r,e=Qr(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let n=0;n<9;n++)a.probe.push(new q);let s=new q,i=new r0,l=new r0;function r(n){let o=0,u=0,p=0;for(let w=0;w<9;w++)a.probe[w].set(0,0,0);let v=0,d=0,f=0,g=0,m=0,L=0,M=0,z=0,_=0,S=0,k=0;n.sort(en);for(let w=0,C=n.length;w<C;w++){let D=n[w],F=D.color,U=D.intensity,X=D.distance,a1=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)o+=F.r*U,u+=F.g*U,p+=F.b*U;else if(D.isLightProbe){for(let J=0;J<9;J++)a.probe[J].addScaledVector(D.sh.coefficients[J],U);k++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,B=e.get(D);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,a.directionalShadow[v]=B,a.directionalShadowMap[v]=a1,a.directionalShadowMatrix[v]=D.shadow.matrix,L++}a.directional[v]=J,v++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(F).multiplyScalar(U),J.distance=X,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,a.spot[f]=J;let $=D.shadow;if(D.map&&(a.spotLightMap[_]=D.map,_++,$.updateMatrices(D),D.castShadow&&S++),a.spotLightMatrix[f]=$.matrix,D.castShadow){let B=e.get(D);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,a.spotShadow[f]=B,a.spotShadowMap[f]=a1,z++}f++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(F).multiplyScalar(U),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),a.rectArea[g]=J,g++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let $=D.shadow,B=e.get(D);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,a.pointShadow[d]=B,a.pointShadowMap[d]=a1,a.pointShadowMatrix[d]=D.shadow.matrix,M++}a.point[d]=J,d++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(U),J.groundColor.copy(D.groundColor).multiplyScalar(U),a.hemi[m]=J,m++}}g>0&&(c.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=C1.LTC_FLOAT_1,a.rectAreaLTC2=C1.LTC_FLOAT_2):(a.rectAreaLTC1=C1.LTC_HALF_1,a.rectAreaLTC2=C1.LTC_HALF_2)),a.ambient[0]=o,a.ambient[1]=u,a.ambient[2]=p;let Z=a.hash;(Z.directionalLength!==v||Z.pointLength!==d||Z.spotLength!==f||Z.rectAreaLength!==g||Z.hemiLength!==m||Z.numDirectionalShadows!==L||Z.numPointShadows!==M||Z.numSpotShadows!==z||Z.numSpotMaps!==_||Z.numLightProbes!==k)&&(a.directional.length=v,a.spot.length=f,a.rectArea.length=g,a.point.length=d,a.hemi.length=m,a.directionalShadow.length=L,a.directionalShadowMap.length=L,a.pointShadow.length=M,a.pointShadowMap.length=M,a.spotShadow.length=z,a.spotShadowMap.length=z,a.directionalShadowMatrix.length=L,a.pointShadowMatrix.length=M,a.spotLightMatrix.length=z+_-S,a.spotLightMap.length=_,a.numSpotLightShadowsWithMaps=S,a.numLightProbes=k,Z.directionalLength=v,Z.pointLength=d,Z.spotLength=f,Z.rectAreaLength=g,Z.hemiLength=m,Z.numDirectionalShadows=L,Z.numPointShadows=M,Z.numSpotShadows=z,Z.numSpotMaps=_,Z.numLightProbes=k,a.version=tn++)}function h(n,o){let u=0,p=0,v=0,d=0,f=0,g=o.matrixWorldInverse;for(let m=0,L=n.length;m<L;m++){let M=n[m];if(M.isDirectionalLight){let z=a.directional[u];z.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(g),u++}else if(M.isSpotLight){let z=a.spot[v];z.position.setFromMatrixPosition(M.matrixWorld),z.position.applyMatrix4(g),z.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(g),v++}else if(M.isRectAreaLight){let z=a.rectArea[d];z.position.setFromMatrixPosition(M.matrixWorld),z.position.applyMatrix4(g),l.identity(),i.copy(M.matrixWorld),i.premultiply(g),l.extractRotation(i),z.halfWidth.set(M.width*.5,0,0),z.halfHeight.set(0,M.height*.5,0),z.halfWidth.applyMatrix4(l),z.halfHeight.applyMatrix4(l),d++}else if(M.isPointLight){let z=a.point[p];z.position.setFromMatrixPosition(M.matrixWorld),z.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let z=a.hemi[f];z.direction.setFromMatrixPosition(M.matrixWorld),z.direction.transformDirection(g),f++}}}return{setup:r,setupView:h,state:a}}function Ze(c){let t=new an(c),e=[],a=[];function s(o){n.camera=o,e.length=0,a.length=0}function i(o){e.push(o)}function l(o){a.push(o)}function r(){t.setup(e)}function h(o){t.setupView(e,o)}let n={lightsArray:e,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:n,setupLights:r,setupLightsView:h,pushLight:i,pushShadow:l}}function cn(c){let t=new WeakMap;function e(s,i=0){let l=t.get(s),r;return l===void 0?(r=new Ze(c),t.set(s,[r])):i>=l.length?(r=new Ze(c),l.push(r)):r=l[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}var sn=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ln=`uniform sampler2D shadow_pass;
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
}`;function rn(c,t,e){let a=new s4,s=new d1,i=new d1,l=new z0,r=new f6({depthPacking:Yt}),h=new z6,n={},o=e.maxTextureSize,u={[D2]:_0,[_0]:D2,[J0]:J0},p=new h2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new d1},radius:{value:4}},vertexShader:sn,fragmentShader:ln}),v=p.clone();v.defines.HORIZONTAL_PASS=1;let d=new S0;d.setAttribute("position",new N0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new u0(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H8;let m=this.type;this.render=function(S,k,Z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=c.getRenderTarget(),C=c.getActiveCubeFace(),D=c.getActiveMipmapLevel(),F=c.state;F.setBlending(I2),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=m!==y2&&this.type===y2,X=m===y2&&this.type!==y2;for(let a1=0,J=S.length;a1<J;a1++){let $=S[a1],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let g1=B.getFrameExtents();if(s.multiply(g1),i.copy(B.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(i.x=Math.floor(o/g1.x),s.x=i.x*g1.x,B.mapSize.x=i.x),s.y>o&&(i.y=Math.floor(o/g1.y),s.y=i.y*g1.y,B.mapSize.y=i.y)),B.map===null||U===!0||X===!0){let H1=this.type!==y2?{minFilter:O0,magFilter:O0}:{};B.map!==null&&B.map.dispose(),B.map=new z2(s.x,s.y,H1),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}c.setRenderTarget(B.map),c.clear();let f1=B.getViewportCount();for(let H1=0;H1<f1;H1++){let R1=B.getViewport(H1);l.set(i.x*R1.x,i.y*R1.y,i.x*R1.z,i.y*R1.w),F.viewport(l),B.updateMatrices($,H1),a=B.getFrustum(),z(k,Z,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===y2&&L(B,Z),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,c.setRenderTarget(w,C,D)};function L(S,k){let Z=t.update(f);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,v.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new z2(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,c.setRenderTarget(S.mapPass),c.clear(),c.renderBufferDirect(k,null,Z,p,f,null),v.uniforms.shadow_pass.value=S.mapPass.texture,v.uniforms.resolution.value=S.mapSize,v.uniforms.radius.value=S.radius,c.setRenderTarget(S.map),c.clear(),c.renderBufferDirect(k,null,Z,v,f,null)}function M(S,k,Z,w){let C=null,D=Z.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=Z.isPointLight===!0?h:r,c.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let F=C.uuid,U=k.uuid,X=n[F];X===void 0&&(X={},n[F]=X);let a1=X[U];a1===void 0&&(a1=C.clone(),X[U]=a1,k.addEventListener("dispose",_)),C=a1}if(C.visible=k.visible,C.wireframe=k.wireframe,w===y2?C.side=k.shadowSide!==null?k.shadowSide:k.side:C.side=k.shadowSide!==null?k.shadowSide:u[k.side],C.alphaMap=k.alphaMap,C.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,C.map=k.map,C.clipShadows=k.clipShadows,C.clippingPlanes=k.clippingPlanes,C.clipIntersection=k.clipIntersection,C.displacementMap=k.displacementMap,C.displacementScale=k.displacementScale,C.displacementBias=k.displacementBias,C.wireframeLinewidth=k.wireframeLinewidth,C.linewidth=k.linewidth,Z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=c.properties.get(C);F.light=Z}return C}function z(S,k,Z,w,C){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===y2)&&(!S.frustumCulled||a.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld);let U=t.update(S),X=S.material;if(Array.isArray(X)){let a1=U.groups;for(let J=0,$=a1.length;J<$;J++){let B=a1[J],g1=X[B.materialIndex];if(g1&&g1.visible){let f1=M(S,g1,w,C);S.onBeforeShadow(c,S,k,Z,U,f1,B),c.renderBufferDirect(Z,null,U,f1,S,B),S.onAfterShadow(c,S,k,Z,U,f1,B)}}}else if(X.visible){let a1=M(S,X,w,C);S.onBeforeShadow(c,S,k,Z,U,a1,null),c.renderBufferDirect(Z,null,U,a1,S,null),S.onAfterShadow(c,S,k,Z,U,a1,null)}}let F=S.children;for(let U=0,X=F.length;U<X;U++)z(F[U],k,Z,w,C)}function _(S){S.target.removeEventListener("dispose",_);for(let Z in n){let w=n[Z],C=S.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}var nn={[H6]:V6,[E6]:F6,[k6]:Z6,[f3]:T6,[V6]:H6,[F6]:E6,[Z6]:k6,[T6]:f3};function hn(c,t){function e(){let I=!1,x1=new z0,y1=null,E1=new z0(0,0,0,0);return{setMask:function(z1){y1!==z1&&!I&&(c.colorMask(z1,z1,z1,z1),y1=z1)},setLocked:function(z1){I=z1},setClear:function(z1,m1,F1,W1,m0){m0===!0&&(z1*=W1,m1*=W1,F1*=W1),x1.set(z1,m1,F1,W1),E1.equals(x1)===!1&&(c.clearColor(z1,m1,F1,W1),E1.copy(x1))},reset:function(){I=!1,y1=null,E1.set(-1,0,0,0)}}}function a(){let I=!1,x1=!1,y1=null,E1=null,z1=null;return{setReversed:function(m1){if(x1!==m1){let F1=t.get("EXT_clip_control");m1?F1.clipControlEXT(F1.LOWER_LEFT_EXT,F1.ZERO_TO_ONE_EXT):F1.clipControlEXT(F1.LOWER_LEFT_EXT,F1.NEGATIVE_ONE_TO_ONE_EXT),x1=m1;let W1=z1;z1=null,this.setClear(W1)}},getReversed:function(){return x1},setTest:function(m1){m1?x(c.DEPTH_TEST):W(c.DEPTH_TEST)},setMask:function(m1){y1!==m1&&!I&&(c.depthMask(m1),y1=m1)},setFunc:function(m1){if(x1&&(m1=nn[m1]),E1!==m1){switch(m1){case H6:c.depthFunc(c.NEVER);break;case V6:c.depthFunc(c.ALWAYS);break;case E6:c.depthFunc(c.LESS);break;case f3:c.depthFunc(c.LEQUAL);break;case k6:c.depthFunc(c.EQUAL);break;case T6:c.depthFunc(c.GEQUAL);break;case F6:c.depthFunc(c.GREATER);break;case Z6:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}E1=m1}},setLocked:function(m1){I=m1},setClear:function(m1){z1!==m1&&(x1&&(m1=1-m1),c.clearDepth(m1),z1=m1)},reset:function(){I=!1,y1=null,E1=null,z1=null,x1=!1}}}function s(){let I=!1,x1=null,y1=null,E1=null,z1=null,m1=null,F1=null,W1=null,m0=null;return{setTest:function(l0){I||(l0?x(c.STENCIL_TEST):W(c.STENCIL_TEST))},setMask:function(l0){x1!==l0&&!I&&(c.stencilMask(l0),x1=l0)},setFunc:function(l0,L2,d2){(y1!==l0||E1!==L2||z1!==d2)&&(c.stencilFunc(l0,L2,d2),y1=l0,E1=L2,z1=d2)},setOp:function(l0,L2,d2){(m1!==l0||F1!==L2||W1!==d2)&&(c.stencilOp(l0,L2,d2),m1=l0,F1=L2,W1=d2)},setLocked:function(l0){I=l0},setClear:function(l0){m0!==l0&&(c.clearStencil(l0),m0=l0)},reset:function(){I=!1,x1=null,y1=null,E1=null,z1=null,m1=null,F1=null,W1=null,m0=null}}}let i=new e,l=new a,r=new s,h=new WeakMap,n=new WeakMap,o={},u={},p=new WeakMap,v=[],d=null,f=!1,g=null,m=null,L=null,M=null,z=null,_=null,S=null,k=new q1(0,0,0),Z=0,w=!1,C=null,D=null,F=null,U=null,X=null,a1=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,$=0,B=c.getParameter(c.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),J=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),J=$>=2);let g1=null,f1={},H1=c.getParameter(c.SCISSOR_BOX),R1=c.getParameter(c.VIEWPORT),a0=new z0().fromArray(H1),N=new z0().fromArray(R1);function R(I,x1,y1,E1){let z1=new Uint8Array(4),m1=c.createTexture();c.bindTexture(I,m1),c.texParameteri(I,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(I,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let F1=0;F1<y1;F1++)I===c.TEXTURE_3D||I===c.TEXTURE_2D_ARRAY?c.texImage3D(x1,0,c.RGBA,1,1,E1,0,c.RGBA,c.UNSIGNED_BYTE,z1):c.texImage2D(x1+F1,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,z1);return m1}let y={};y[c.TEXTURE_2D]=R(c.TEXTURE_2D,c.TEXTURE_2D,1),y[c.TEXTURE_CUBE_MAP]=R(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),y[c.TEXTURE_2D_ARRAY]=R(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),y[c.TEXTURE_3D]=R(c.TEXTURE_3D,c.TEXTURE_3D,1,1),i.setClear(0,0,0,1),l.setClear(1),r.setClear(0),x(c.DEPTH_TEST),l.setFunc(f3),o1(!1),h1(_8),x(c.CULL_FACE),i1(I2);function x(I){o[I]!==!0&&(c.enable(I),o[I]=!0)}function W(I){o[I]!==!1&&(c.disable(I),o[I]=!1)}function r1(I,x1){return u[I]!==x1?(c.bindFramebuffer(I,x1),u[I]=x1,I===c.DRAW_FRAMEBUFFER&&(u[c.FRAMEBUFFER]=x1),I===c.FRAMEBUFFER&&(u[c.DRAW_FRAMEBUFFER]=x1),!0):!1}function G(I,x1){let y1=v,E1=!1;if(I){y1=p.get(x1),y1===void 0&&(y1=[],p.set(x1,y1));let z1=I.textures;if(y1.length!==z1.length||y1[0]!==c.COLOR_ATTACHMENT0){for(let m1=0,F1=z1.length;m1<F1;m1++)y1[m1]=c.COLOR_ATTACHMENT0+m1;y1.length=z1.length,E1=!0}}else y1[0]!==c.BACK&&(y1[0]=c.BACK,E1=!0);E1&&c.drawBuffers(y1)}function u1(I){return d!==I?(c.useProgram(I),d=I,!0):!1}let w1={[Q2]:c.FUNC_ADD,[wt]:c.FUNC_SUBTRACT,[yt]:c.FUNC_REVERSE_SUBTRACT};w1[Ct]=c.MIN,w1[At]=c.MAX;let H={[Lt]:c.ZERO,[St]:c.ONE,[_t]:c.SRC_COLOR,[e6]:c.SRC_ALPHA,[Ft]:c.SRC_ALPHA_SATURATE,[kt]:c.DST_COLOR,[Vt]:c.DST_ALPHA,[Ht]:c.ONE_MINUS_SRC_COLOR,[a6]:c.ONE_MINUS_SRC_ALPHA,[Tt]:c.ONE_MINUS_DST_COLOR,[Et]:c.ONE_MINUS_DST_ALPHA,[Zt]:c.CONSTANT_COLOR,[Dt]:c.ONE_MINUS_CONSTANT_COLOR,[Rt]:c.CONSTANT_ALPHA,[Pt]:c.ONE_MINUS_CONSTANT_ALPHA};function i1(I,x1,y1,E1,z1,m1,F1,W1,m0,l0){if(I===I2){f===!0&&(W(c.BLEND),f=!1);return}if(f===!1&&(x(c.BLEND),f=!0),I!==xt){if(I!==g||l0!==w){if((m!==Q2||z!==Q2)&&(c.blendEquation(c.FUNC_ADD),m=Q2,z=Q2),l0)switch(I){case d3:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case V8:c.blendFunc(c.ONE,c.ONE);break;case E8:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case k8:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case d3:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case V8:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case E8:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case k8:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}L=null,M=null,_=null,S=null,k.set(0,0,0),Z=0,g=I,w=l0}return}z1=z1||x1,m1=m1||y1,F1=F1||E1,(x1!==m||z1!==z)&&(c.blendEquationSeparate(w1[x1],w1[z1]),m=x1,z=z1),(y1!==L||E1!==M||m1!==_||F1!==S)&&(c.blendFuncSeparate(H[y1],H[E1],H[m1],H[F1]),L=y1,M=E1,_=m1,S=F1),(W1.equals(k)===!1||m0!==Z)&&(c.blendColor(W1.r,W1.g,W1.b,m0),k.copy(W1),Z=m0),g=I,w=!1}function c1(I,x1){I.side===J0?W(c.CULL_FACE):x(c.CULL_FACE);let y1=I.side===_0;x1&&(y1=!y1),o1(y1),I.blending===d3&&I.transparent===!1?i1(I2):i1(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),i.setMask(I.colorWrite);let E1=I.stencilWrite;r.setTest(E1),E1&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),V(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?x(c.SAMPLE_ALPHA_TO_COVERAGE):W(c.SAMPLE_ALPHA_TO_COVERAGE)}function o1(I){C!==I&&(I?c.frontFace(c.CW):c.frontFace(c.CCW),C=I)}function h1(I){I!==zt?(x(c.CULL_FACE),I!==D&&(I===_8?c.cullFace(c.BACK):I===Mt?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):W(c.CULL_FACE),D=I}function O(I){I!==F&&(J&&c.lineWidth(I),F=I)}function V(I,x1,y1){I?(x(c.POLYGON_OFFSET_FILL),(U!==x1||X!==y1)&&(c.polygonOffset(x1,y1),U=x1,X=y1)):W(c.POLYGON_OFFSET_FILL)}function p1(I){I?x(c.SCISSOR_TEST):W(c.SCISSOR_TEST)}function Z1(I){I===void 0&&(I=c.TEXTURE0+a1-1),g1!==I&&(c.activeTexture(I),g1=I)}function J1(I,x1,y1){y1===void 0&&(g1===null?y1=c.TEXTURE0+a1-1:y1=g1);let E1=f1[y1];E1===void 0&&(E1={type:void 0,texture:void 0},f1[y1]=E1),(E1.type!==I||E1.texture!==x1)&&(g1!==y1&&(c.activeTexture(y1),g1=y1),c.bindTexture(I,x1||y[I]),E1.type=I,E1.texture=x1)}function E(){let I=f1[g1];I!==void 0&&I.type!==void 0&&(c.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{c.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{c.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function l1(){try{c.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function T(){try{c.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function P(){try{c.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function n1(){try{c.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{c.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function b1(){try{c.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _1(){try{c.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function v1(){try{c.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function A1(I){a0.equals(I)===!1&&(c.scissor(I.x,I.y,I.z,I.w),a0.copy(I))}function U1(I){N.equals(I)===!1&&(c.viewport(I.x,I.y,I.z,I.w),N.copy(I))}function D1(I,x1){let y1=n.get(x1);y1===void 0&&(y1=new WeakMap,n.set(x1,y1));let E1=y1.get(I);E1===void 0&&(E1=c.getUniformBlockIndex(x1,I.name),y1.set(I,E1))}function L1(I,x1){let E1=n.get(x1).get(I);h.get(x1)!==E1&&(c.uniformBlockBinding(x1,E1,I.__bindingPointIndex),h.set(x1,E1))}function j1(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),l.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),o={},g1=null,f1={},u={},p=new WeakMap,v=[],d=null,f=!1,g=null,m=null,L=null,M=null,z=null,_=null,S=null,k=new q1(0,0,0),Z=0,w=!1,C=null,D=null,F=null,U=null,X=null,a0.set(0,0,c.canvas.width,c.canvas.height),N.set(0,0,c.canvas.width,c.canvas.height),i.reset(),l.reset(),r.reset()}return{buffers:{color:i,depth:l,stencil:r},enable:x,disable:W,bindFramebuffer:r1,drawBuffers:G,useProgram:u1,setBlending:i1,setMaterial:c1,setFlipSided:o1,setCullFace:h1,setLineWidth:O,setPolygonOffset:V,setScissorTest:p1,activeTexture:Z1,bindTexture:J1,unbindTexture:E,compressedTexImage2D:b,compressedTexImage3D:K,texImage2D:_1,texImage3D:v1,updateUBOMapping:D1,uniformBlockBinding:L1,texStorage2D:Q,texStorage3D:b1,texSubImage2D:l1,texSubImage3D:T,compressedTexSubImage2D:P,compressedTexSubImage3D:n1,scissor:A1,viewport:U1,reset:j1}}function on(c,t,e,a,s,i,l){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),n=new d1,o=new WeakMap,u,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,b){return v?new OffscreenCanvas(E,b):I4("canvas")}function f(E,b,K){let l1=1,T=J1(E);if((T.width>K||T.height>K)&&(l1=K/Math.max(T.width,T.height)),l1<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(l1*T.width),n1=Math.floor(l1*T.height);u===void 0&&(u=d(P,n1));let Q=b?d(P,n1):u;return Q.width=P,Q.height=n1,Q.getContext("2d").drawImage(E,0,0,P,n1),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+P+"x"+n1+")."),Q}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){c.generateMipmap(E)}function L(E){return E.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?c.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function M(E,b,K,l1,T=!1){if(E!==null){if(c[E]!==void 0)return c[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=b;if(b===c.RED&&(K===c.FLOAT&&(P=c.R32F),K===c.HALF_FLOAT&&(P=c.R16F),K===c.UNSIGNED_BYTE&&(P=c.R8)),b===c.RED_INTEGER&&(K===c.UNSIGNED_BYTE&&(P=c.R8UI),K===c.UNSIGNED_SHORT&&(P=c.R16UI),K===c.UNSIGNED_INT&&(P=c.R32UI),K===c.BYTE&&(P=c.R8I),K===c.SHORT&&(P=c.R16I),K===c.INT&&(P=c.R32I)),b===c.RG&&(K===c.FLOAT&&(P=c.RG32F),K===c.HALF_FLOAT&&(P=c.RG16F),K===c.UNSIGNED_BYTE&&(P=c.RG8)),b===c.RG_INTEGER&&(K===c.UNSIGNED_BYTE&&(P=c.RG8UI),K===c.UNSIGNED_SHORT&&(P=c.RG16UI),K===c.UNSIGNED_INT&&(P=c.RG32UI),K===c.BYTE&&(P=c.RG8I),K===c.SHORT&&(P=c.RG16I),K===c.INT&&(P=c.RG32I)),b===c.RGB_INTEGER&&(K===c.UNSIGNED_BYTE&&(P=c.RGB8UI),K===c.UNSIGNED_SHORT&&(P=c.RGB16UI),K===c.UNSIGNED_INT&&(P=c.RGB32UI),K===c.BYTE&&(P=c.RGB8I),K===c.SHORT&&(P=c.RGB16I),K===c.INT&&(P=c.RGB32I)),b===c.RGBA_INTEGER&&(K===c.UNSIGNED_BYTE&&(P=c.RGBA8UI),K===c.UNSIGNED_SHORT&&(P=c.RGBA16UI),K===c.UNSIGNED_INT&&(P=c.RGBA32UI),K===c.BYTE&&(P=c.RGBA8I),K===c.SHORT&&(P=c.RGBA16I),K===c.INT&&(P=c.RGBA32I)),b===c.RGB&&(K===c.UNSIGNED_INT_5_9_9_9_REV&&(P=c.RGB9_E5),K===c.UNSIGNED_INT_10F_11F_11F_REV&&(P=c.R11F_G11F_B10F)),b===c.RGBA){let n1=T?P4:c0.getTransfer(l1);K===c.FLOAT&&(P=c.RGBA32F),K===c.HALF_FLOAT&&(P=c.RGBA16F),K===c.UNSIGNED_BYTE&&(P=n1===n0?c.SRGB8_ALPHA8:c.RGBA8),K===c.UNSIGNED_SHORT_4_4_4_4&&(P=c.RGBA4),K===c.UNSIGNED_SHORT_5_5_5_1&&(P=c.RGB5_A1)}return(P===c.R16F||P===c.R32F||P===c.RG16F||P===c.RG32F||P===c.RGBA16F||P===c.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function z(E,b){let K;return E?b===null||b===i3||b===o4?K=c.DEPTH24_STENCIL8:b===m2?K=c.DEPTH32F_STENCIL8:b===n4&&(K=c.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===i3||b===o4?K=c.DEPTH_COMPONENT24:b===m2?K=c.DEPTH_COMPONENT32F:b===n4&&(K=c.DEPTH_COMPONENT16),K}function _(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==O0&&E.minFilter!==X0?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function S(E){let b=E.target;b.removeEventListener("dispose",S),Z(b),b.isVideoTexture&&o.delete(b)}function k(E){let b=E.target;b.removeEventListener("dispose",k),C(b)}function Z(E){let b=a.get(E);if(b.__webglInit===void 0)return;let K=E.source,l1=p.get(K);if(l1){let T=l1[b.__cacheKey];T.usedTimes--,T.usedTimes===0&&w(E),Object.keys(l1).length===0&&p.delete(K)}a.remove(E)}function w(E){let b=a.get(E);c.deleteTexture(b.__webglTexture);let K=E.source,l1=p.get(K);delete l1[b.__cacheKey],l.memory.textures--}function C(E){let b=a.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),a.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let l1=0;l1<6;l1++){if(Array.isArray(b.__webglFramebuffer[l1]))for(let T=0;T<b.__webglFramebuffer[l1].length;T++)c.deleteFramebuffer(b.__webglFramebuffer[l1][T]);else c.deleteFramebuffer(b.__webglFramebuffer[l1]);b.__webglDepthbuffer&&c.deleteRenderbuffer(b.__webglDepthbuffer[l1])}else{if(Array.isArray(b.__webglFramebuffer))for(let l1=0;l1<b.__webglFramebuffer.length;l1++)c.deleteFramebuffer(b.__webglFramebuffer[l1]);else c.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&c.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&c.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let l1=0;l1<b.__webglColorRenderbuffer.length;l1++)b.__webglColorRenderbuffer[l1]&&c.deleteRenderbuffer(b.__webglColorRenderbuffer[l1]);b.__webglDepthRenderbuffer&&c.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=E.textures;for(let l1=0,T=K.length;l1<T;l1++){let P=a.get(K[l1]);P.__webglTexture&&(c.deleteTexture(P.__webglTexture),l.memory.textures--),a.remove(K[l1])}a.remove(E)}let D=0;function F(){D=0}function U(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function X(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function a1(E,b){let K=a.get(E);if(E.isVideoTexture&&p1(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&K.__version!==E.version){let l1=E.image;if(l1===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(l1.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{y(K,E,b);return}}else E.isExternalTexture&&(K.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(c.TEXTURE_2D,K.__webglTexture,c.TEXTURE0+b)}function J(E,b){let K=a.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&K.__version!==E.version){y(K,E,b);return}e.bindTexture(c.TEXTURE_2D_ARRAY,K.__webglTexture,c.TEXTURE0+b)}function $(E,b){let K=a.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&K.__version!==E.version){y(K,E,b);return}e.bindTexture(c.TEXTURE_3D,K.__webglTexture,c.TEXTURE0+b)}function B(E,b){let K=a.get(E);if(E.version>0&&K.__version!==E.version){x(K,E,b);return}e.bindTexture(c.TEXTURE_CUBE_MAP,K.__webglTexture,c.TEXTURE0+b)}let g1={[K3]:c.REPEAT,[$2]:c.CLAMP_TO_EDGE,[c6]:c.MIRRORED_REPEAT},f1={[O0]:c.NEAREST,[jt]:c.NEAREST_MIPMAP_NEAREST,[v5]:c.NEAREST_MIPMAP_LINEAR,[X0]:c.LINEAR,[B6]:c.LINEAR_MIPMAP_NEAREST,[s3]:c.LINEAR_MIPMAP_LINEAR},H1={[Jt]:c.NEVER,[ce]:c.ALWAYS,[$t]:c.LESS,[U8]:c.LEQUAL,[Qt]:c.EQUAL,[ae]:c.GEQUAL,[te]:c.GREATER,[ee]:c.NOTEQUAL};function R1(E,b){if(b.type===m2&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===X0||b.magFilter===B6||b.magFilter===v5||b.magFilter===s3||b.minFilter===X0||b.minFilter===B6||b.minFilter===v5||b.minFilter===s3)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),c.texParameteri(E,c.TEXTURE_WRAP_S,g1[b.wrapS]),c.texParameteri(E,c.TEXTURE_WRAP_T,g1[b.wrapT]),(E===c.TEXTURE_3D||E===c.TEXTURE_2D_ARRAY)&&c.texParameteri(E,c.TEXTURE_WRAP_R,g1[b.wrapR]),c.texParameteri(E,c.TEXTURE_MAG_FILTER,f1[b.magFilter]),c.texParameteri(E,c.TEXTURE_MIN_FILTER,f1[b.minFilter]),b.compareFunction&&(c.texParameteri(E,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(E,c.TEXTURE_COMPARE_FUNC,H1[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===O0||b.minFilter!==v5&&b.minFilter!==s3||b.type===m2&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");c.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function a0(E,b){let K=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",S));let l1=b.source,T=p.get(l1);T===void 0&&(T={},p.set(l1,T));let P=X(b);if(P!==E.__cacheKey){T[P]===void 0&&(T[P]={texture:c.createTexture(),usedTimes:0},l.memory.textures++,K=!0),T[P].usedTimes++;let n1=T[E.__cacheKey];n1!==void 0&&(T[E.__cacheKey].usedTimes--,n1.usedTimes===0&&w(b)),E.__cacheKey=P,E.__webglTexture=T[P].texture}return K}function N(E,b,K){return Math.floor(Math.floor(E/K)/b)}function R(E,b,K,l1){let P=E.updateRanges;if(P.length===0)e.texSubImage2D(c.TEXTURE_2D,0,0,0,b.width,b.height,K,l1,b.data);else{P.sort((v1,A1)=>v1.start-A1.start);let n1=0;for(let v1=1;v1<P.length;v1++){let A1=P[n1],U1=P[v1],D1=A1.start+A1.count,L1=N(U1.start,b.width,4),j1=N(A1.start,b.width,4);U1.start<=D1+1&&L1===j1&&N(U1.start+U1.count-1,b.width,4)===L1?A1.count=Math.max(A1.count,U1.start+U1.count-A1.start):(++n1,P[n1]=U1)}P.length=n1+1;let Q=c.getParameter(c.UNPACK_ROW_LENGTH),b1=c.getParameter(c.UNPACK_SKIP_PIXELS),_1=c.getParameter(c.UNPACK_SKIP_ROWS);c.pixelStorei(c.UNPACK_ROW_LENGTH,b.width);for(let v1=0,A1=P.length;v1<A1;v1++){let U1=P[v1],D1=Math.floor(U1.start/4),L1=Math.ceil(U1.count/4),j1=D1%b.width,I=Math.floor(D1/b.width),x1=L1,y1=1;c.pixelStorei(c.UNPACK_SKIP_PIXELS,j1),c.pixelStorei(c.UNPACK_SKIP_ROWS,I),e.texSubImage2D(c.TEXTURE_2D,0,j1,I,x1,y1,K,l1,b.data)}E.clearUpdateRanges(),c.pixelStorei(c.UNPACK_ROW_LENGTH,Q),c.pixelStorei(c.UNPACK_SKIP_PIXELS,b1),c.pixelStorei(c.UNPACK_SKIP_ROWS,_1)}}function y(E,b,K){let l1=c.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(l1=c.TEXTURE_2D_ARRAY),b.isData3DTexture&&(l1=c.TEXTURE_3D);let T=a0(E,b),P=b.source;e.bindTexture(l1,E.__webglTexture,c.TEXTURE0+K);let n1=a.get(P);if(P.version!==n1.__version||T===!0){e.activeTexture(c.TEXTURE0+K);let Q=c0.getPrimaries(c0.workingColorSpace),b1=b.colorSpace===O2?null:c0.getPrimaries(b.colorSpace),_1=b.colorSpace===O2||Q===b1?c.NONE:c.BROWSER_DEFAULT_WEBGL;c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,b.flipY),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),c.pixelStorei(c.UNPACK_ALIGNMENT,b.unpackAlignment),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,_1);let v1=f(b.image,!1,s.maxTextureSize);v1=Z1(b,v1);let A1=i.convert(b.format,b.colorSpace),U1=i.convert(b.type),D1=M(b.internalFormat,A1,U1,b.colorSpace,b.isVideoTexture);R1(l1,b);let L1,j1=b.mipmaps,I=b.isVideoTexture!==!0,x1=n1.__version===void 0||T===!0,y1=P.dataReady,E1=_(b,v1);if(b.isDepthTexture)D1=z(b.format===u4,b.type),x1&&(I?e.texStorage2D(c.TEXTURE_2D,1,D1,v1.width,v1.height):e.texImage2D(c.TEXTURE_2D,0,D1,v1.width,v1.height,0,A1,U1,null));else if(b.isDataTexture)if(j1.length>0){I&&x1&&e.texStorage2D(c.TEXTURE_2D,E1,D1,j1[0].width,j1[0].height);for(let z1=0,m1=j1.length;z1<m1;z1++)L1=j1[z1],I?y1&&e.texSubImage2D(c.TEXTURE_2D,z1,0,0,L1.width,L1.height,A1,U1,L1.data):e.texImage2D(c.TEXTURE_2D,z1,D1,L1.width,L1.height,0,A1,U1,L1.data);b.generateMipmaps=!1}else I?(x1&&e.texStorage2D(c.TEXTURE_2D,E1,D1,v1.width,v1.height),y1&&R(b,v1,A1,U1)):e.texImage2D(c.TEXTURE_2D,0,D1,v1.width,v1.height,0,A1,U1,v1.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&x1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,E1,D1,j1[0].width,j1[0].height,v1.depth);for(let z1=0,m1=j1.length;z1<m1;z1++)if(L1=j1[z1],b.format!==U0)if(A1!==null)if(I){if(y1)if(b.layerUpdates.size>0){let F1=K8(L1.width,L1.height,b.format,b.type);for(let W1 of b.layerUpdates){let m0=L1.data.subarray(W1*F1/L1.data.BYTES_PER_ELEMENT,(W1+1)*F1/L1.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,z1,0,0,W1,L1.width,L1.height,1,A1,m0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,z1,0,0,0,L1.width,L1.height,v1.depth,A1,L1.data)}else e.compressedTexImage3D(c.TEXTURE_2D_ARRAY,z1,D1,L1.width,L1.height,v1.depth,0,L1.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?y1&&e.texSubImage3D(c.TEXTURE_2D_ARRAY,z1,0,0,0,L1.width,L1.height,v1.depth,A1,U1,L1.data):e.texImage3D(c.TEXTURE_2D_ARRAY,z1,D1,L1.width,L1.height,v1.depth,0,A1,U1,L1.data)}else{I&&x1&&e.texStorage2D(c.TEXTURE_2D,E1,D1,j1[0].width,j1[0].height);for(let z1=0,m1=j1.length;z1<m1;z1++)L1=j1[z1],b.format!==U0?A1!==null?I?y1&&e.compressedTexSubImage2D(c.TEXTURE_2D,z1,0,0,L1.width,L1.height,A1,L1.data):e.compressedTexImage2D(c.TEXTURE_2D,z1,D1,L1.width,L1.height,0,L1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?y1&&e.texSubImage2D(c.TEXTURE_2D,z1,0,0,L1.width,L1.height,A1,U1,L1.data):e.texImage2D(c.TEXTURE_2D,z1,D1,L1.width,L1.height,0,A1,U1,L1.data)}else if(b.isDataArrayTexture)if(I){if(x1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,E1,D1,v1.width,v1.height,v1.depth),y1)if(b.layerUpdates.size>0){let z1=K8(v1.width,v1.height,b.format,b.type);for(let m1 of b.layerUpdates){let F1=v1.data.subarray(m1*z1/v1.data.BYTES_PER_ELEMENT,(m1+1)*z1/v1.data.BYTES_PER_ELEMENT);e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,m1,v1.width,v1.height,1,A1,U1,F1)}b.clearLayerUpdates()}else e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,v1.width,v1.height,v1.depth,A1,U1,v1.data)}else e.texImage3D(c.TEXTURE_2D_ARRAY,0,D1,v1.width,v1.height,v1.depth,0,A1,U1,v1.data);else if(b.isData3DTexture)I?(x1&&e.texStorage3D(c.TEXTURE_3D,E1,D1,v1.width,v1.height,v1.depth),y1&&e.texSubImage3D(c.TEXTURE_3D,0,0,0,0,v1.width,v1.height,v1.depth,A1,U1,v1.data)):e.texImage3D(c.TEXTURE_3D,0,D1,v1.width,v1.height,v1.depth,0,A1,U1,v1.data);else if(b.isFramebufferTexture){if(x1)if(I)e.texStorage2D(c.TEXTURE_2D,E1,D1,v1.width,v1.height);else{let z1=v1.width,m1=v1.height;for(let F1=0;F1<E1;F1++)e.texImage2D(c.TEXTURE_2D,F1,D1,z1,m1,0,A1,U1,null),z1>>=1,m1>>=1}}else if(j1.length>0){if(I&&x1){let z1=J1(j1[0]);e.texStorage2D(c.TEXTURE_2D,E1,D1,z1.width,z1.height)}for(let z1=0,m1=j1.length;z1<m1;z1++)L1=j1[z1],I?y1&&e.texSubImage2D(c.TEXTURE_2D,z1,0,0,A1,U1,L1):e.texImage2D(c.TEXTURE_2D,z1,D1,A1,U1,L1);b.generateMipmaps=!1}else if(I){if(x1){let z1=J1(v1);e.texStorage2D(c.TEXTURE_2D,E1,D1,z1.width,z1.height)}y1&&e.texSubImage2D(c.TEXTURE_2D,0,0,0,A1,U1,v1)}else e.texImage2D(c.TEXTURE_2D,0,D1,A1,U1,v1);g(b)&&m(l1),n1.__version=P.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function x(E,b,K){if(b.image.length!==6)return;let l1=a0(E,b),T=b.source;e.bindTexture(c.TEXTURE_CUBE_MAP,E.__webglTexture,c.TEXTURE0+K);let P=a.get(T);if(T.version!==P.__version||l1===!0){e.activeTexture(c.TEXTURE0+K);let n1=c0.getPrimaries(c0.workingColorSpace),Q=b.colorSpace===O2?null:c0.getPrimaries(b.colorSpace),b1=b.colorSpace===O2||n1===Q?c.NONE:c.BROWSER_DEFAULT_WEBGL;c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,b.flipY),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),c.pixelStorei(c.UNPACK_ALIGNMENT,b.unpackAlignment),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,b1);let _1=b.isCompressedTexture||b.image[0].isCompressedTexture,v1=b.image[0]&&b.image[0].isDataTexture,A1=[];for(let m1=0;m1<6;m1++)!_1&&!v1?A1[m1]=f(b.image[m1],!0,s.maxCubemapSize):A1[m1]=v1?b.image[m1].image:b.image[m1],A1[m1]=Z1(b,A1[m1]);let U1=A1[0],D1=i.convert(b.format,b.colorSpace),L1=i.convert(b.type),j1=M(b.internalFormat,D1,L1,b.colorSpace),I=b.isVideoTexture!==!0,x1=P.__version===void 0||l1===!0,y1=T.dataReady,E1=_(b,U1);R1(c.TEXTURE_CUBE_MAP,b);let z1;if(_1){I&&x1&&e.texStorage2D(c.TEXTURE_CUBE_MAP,E1,j1,U1.width,U1.height);for(let m1=0;m1<6;m1++){z1=A1[m1].mipmaps;for(let F1=0;F1<z1.length;F1++){let W1=z1[F1];b.format!==U0?D1!==null?I?y1&&e.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1,0,0,W1.width,W1.height,D1,W1.data):e.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1,j1,W1.width,W1.height,0,W1.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?y1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1,0,0,W1.width,W1.height,D1,L1,W1.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1,j1,W1.width,W1.height,0,D1,L1,W1.data)}}}else{if(z1=b.mipmaps,I&&x1){z1.length>0&&E1++;let m1=J1(A1[0]);e.texStorage2D(c.TEXTURE_CUBE_MAP,E1,j1,m1.width,m1.height)}for(let m1=0;m1<6;m1++)if(v1){I?y1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,0,0,A1[m1].width,A1[m1].height,D1,L1,A1[m1].data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,j1,A1[m1].width,A1[m1].height,0,D1,L1,A1[m1].data);for(let F1=0;F1<z1.length;F1++){let m0=z1[F1].image[m1].image;I?y1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1+1,0,0,m0.width,m0.height,D1,L1,m0.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1+1,j1,m0.width,m0.height,0,D1,L1,m0.data)}}else{I?y1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,0,0,D1,L1,A1[m1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,j1,D1,L1,A1[m1]);for(let F1=0;F1<z1.length;F1++){let W1=z1[F1];I?y1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1+1,0,0,D1,L1,W1.image[m1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,F1+1,j1,D1,L1,W1.image[m1])}}}g(b)&&m(c.TEXTURE_CUBE_MAP),P.__version=T.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function W(E,b,K,l1,T,P){let n1=i.convert(K.format,K.colorSpace),Q=i.convert(K.type),b1=M(K.internalFormat,n1,Q,K.colorSpace),_1=a.get(b),v1=a.get(K);if(v1.__renderTarget=b,!_1.__hasExternalTextures){let A1=Math.max(1,b.width>>P),U1=Math.max(1,b.height>>P);T===c.TEXTURE_3D||T===c.TEXTURE_2D_ARRAY?e.texImage3D(T,P,b1,A1,U1,b.depth,0,n1,Q,null):e.texImage2D(T,P,b1,A1,U1,0,n1,Q,null)}e.bindFramebuffer(c.FRAMEBUFFER,E),V(b)?r.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,l1,T,v1.__webglTexture,0,O(b)):(T===c.TEXTURE_2D||T>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,l1,T,v1.__webglTexture,P),e.bindFramebuffer(c.FRAMEBUFFER,null)}function r1(E,b,K){if(c.bindRenderbuffer(c.RENDERBUFFER,E),b.depthBuffer){let l1=b.depthTexture,T=l1&&l1.isDepthTexture?l1.type:null,P=z(b.stencilBuffer,T),n1=b.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Q=O(b);V(b)?r.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,Q,P,b.width,b.height):K?c.renderbufferStorageMultisample(c.RENDERBUFFER,Q,P,b.width,b.height):c.renderbufferStorage(c.RENDERBUFFER,P,b.width,b.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,n1,c.RENDERBUFFER,E)}else{let l1=b.textures;for(let T=0;T<l1.length;T++){let P=l1[T],n1=i.convert(P.format,P.colorSpace),Q=i.convert(P.type),b1=M(P.internalFormat,n1,Q,P.colorSpace),_1=O(b);K&&V(b)===!1?c.renderbufferStorageMultisample(c.RENDERBUFFER,_1,b1,b.width,b.height):V(b)?r.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,_1,b1,b.width,b.height):c.renderbufferStorage(c.RENDERBUFFER,b1,b.width,b.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function G(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(c.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let l1=a.get(b.depthTexture);l1.__renderTarget=b,(!l1.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),a1(b.depthTexture,0);let T=l1.__webglTexture,P=O(b);if(b.depthTexture.format===J3)V(b)?r.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.TEXTURE_2D,T,0,P):c.framebufferTexture2D(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.TEXTURE_2D,T,0);else if(b.depthTexture.format===u4)V(b)?r.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,c.DEPTH_STENCIL_ATTACHMENT,c.TEXTURE_2D,T,0,P):c.framebufferTexture2D(c.FRAMEBUFFER,c.DEPTH_STENCIL_ATTACHMENT,c.TEXTURE_2D,T,0);else throw new Error("Unknown depthTexture format")}function u1(E){let b=a.get(E),K=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let l1=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),l1){let T=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,l1.removeEventListener("dispose",T)};l1.addEventListener("dispose",T),b.__depthDisposeCallback=T}b.__boundDepthTexture=l1}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let l1=E.texture.mipmaps;l1&&l1.length>0?G(b.__webglFramebuffer[0],E):G(b.__webglFramebuffer,E)}else if(K){b.__webglDepthbuffer=[];for(let l1=0;l1<6;l1++)if(e.bindFramebuffer(c.FRAMEBUFFER,b.__webglFramebuffer[l1]),b.__webglDepthbuffer[l1]===void 0)b.__webglDepthbuffer[l1]=c.createRenderbuffer(),r1(b.__webglDepthbuffer[l1],E,!1);else{let T=E.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,P=b.__webglDepthbuffer[l1];c.bindRenderbuffer(c.RENDERBUFFER,P),c.framebufferRenderbuffer(c.FRAMEBUFFER,T,c.RENDERBUFFER,P)}}else{let l1=E.texture.mipmaps;if(l1&&l1.length>0?e.bindFramebuffer(c.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(c.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=c.createRenderbuffer(),r1(b.__webglDepthbuffer,E,!1);else{let T=E.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,P=b.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,P),c.framebufferRenderbuffer(c.FRAMEBUFFER,T,c.RENDERBUFFER,P)}}e.bindFramebuffer(c.FRAMEBUFFER,null)}function w1(E,b,K){let l1=a.get(E);b!==void 0&&W(l1.__webglFramebuffer,E,E.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),K!==void 0&&u1(E)}function H(E){let b=E.texture,K=a.get(E),l1=a.get(b);E.addEventListener("dispose",k);let T=E.textures,P=E.isWebGLCubeRenderTarget===!0,n1=T.length>1;if(n1||(l1.__webglTexture===void 0&&(l1.__webglTexture=c.createTexture()),l1.__version=b.version,l.memory.textures++),P){K.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[Q]=[];for(let b1=0;b1<b.mipmaps.length;b1++)K.__webglFramebuffer[Q][b1]=c.createFramebuffer()}else K.__webglFramebuffer[Q]=c.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)K.__webglFramebuffer[Q]=c.createFramebuffer()}else K.__webglFramebuffer=c.createFramebuffer();if(n1)for(let Q=0,b1=T.length;Q<b1;Q++){let _1=a.get(T[Q]);_1.__webglTexture===void 0&&(_1.__webglTexture=c.createTexture(),l.memory.textures++)}if(E.samples>0&&V(E)===!1){K.__webglMultisampledFramebuffer=c.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(c.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Q=0;Q<T.length;Q++){let b1=T[Q];K.__webglColorRenderbuffer[Q]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,K.__webglColorRenderbuffer[Q]);let _1=i.convert(b1.format,b1.colorSpace),v1=i.convert(b1.type),A1=M(b1.internalFormat,_1,v1,b1.colorSpace,E.isXRRenderTarget===!0),U1=O(E);c.renderbufferStorageMultisample(c.RENDERBUFFER,U1,A1,E.width,E.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Q,c.RENDERBUFFER,K.__webglColorRenderbuffer[Q])}c.bindRenderbuffer(c.RENDERBUFFER,null),E.depthBuffer&&(K.__webglDepthRenderbuffer=c.createRenderbuffer(),r1(K.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(c.FRAMEBUFFER,null)}}if(P){e.bindTexture(c.TEXTURE_CUBE_MAP,l1.__webglTexture),R1(c.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let b1=0;b1<b.mipmaps.length;b1++)W(K.__webglFramebuffer[Q][b1],E,b,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Q,b1);else W(K.__webglFramebuffer[Q],E,b,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(b)&&m(c.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(n1){for(let Q=0,b1=T.length;Q<b1;Q++){let _1=T[Q],v1=a.get(_1),A1=c.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(A1=E.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(A1,v1.__webglTexture),R1(A1,_1),W(K.__webglFramebuffer,E,_1,c.COLOR_ATTACHMENT0+Q,A1,0),g(_1)&&m(A1)}e.unbindTexture()}else{let Q=c.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(Q,l1.__webglTexture),R1(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let b1=0;b1<b.mipmaps.length;b1++)W(K.__webglFramebuffer[b1],E,b,c.COLOR_ATTACHMENT0,Q,b1);else W(K.__webglFramebuffer,E,b,c.COLOR_ATTACHMENT0,Q,0);g(b)&&m(Q),e.unbindTexture()}E.depthBuffer&&u1(E)}function i1(E){let b=E.textures;for(let K=0,l1=b.length;K<l1;K++){let T=b[K];if(g(T)){let P=L(E),n1=a.get(T).__webglTexture;e.bindTexture(P,n1),m(P),e.unbindTexture()}}}let c1=[],o1=[];function h1(E){if(E.samples>0){if(V(E)===!1){let b=E.textures,K=E.width,l1=E.height,T=c.COLOR_BUFFER_BIT,P=E.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,n1=a.get(E),Q=b.length>1;if(Q)for(let _1=0;_1<b.length;_1++)e.bindFramebuffer(c.FRAMEBUFFER,n1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+_1,c.RENDERBUFFER,null),e.bindFramebuffer(c.FRAMEBUFFER,n1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+_1,c.TEXTURE_2D,null,0);e.bindFramebuffer(c.READ_FRAMEBUFFER,n1.__webglMultisampledFramebuffer);let b1=E.texture.mipmaps;b1&&b1.length>0?e.bindFramebuffer(c.DRAW_FRAMEBUFFER,n1.__webglFramebuffer[0]):e.bindFramebuffer(c.DRAW_FRAMEBUFFER,n1.__webglFramebuffer);for(let _1=0;_1<b.length;_1++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(T|=c.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(T|=c.STENCIL_BUFFER_BIT)),Q){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,n1.__webglColorRenderbuffer[_1]);let v1=a.get(b[_1]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,v1,0)}c.blitFramebuffer(0,0,K,l1,0,0,K,l1,T,c.NEAREST),h===!0&&(c1.length=0,o1.length=0,c1.push(c.COLOR_ATTACHMENT0+_1),E.depthBuffer&&E.resolveDepthBuffer===!1&&(c1.push(P),o1.push(P),c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,o1)),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,c1))}if(e.bindFramebuffer(c.READ_FRAMEBUFFER,null),e.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),Q)for(let _1=0;_1<b.length;_1++){e.bindFramebuffer(c.FRAMEBUFFER,n1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+_1,c.RENDERBUFFER,n1.__webglColorRenderbuffer[_1]);let v1=a.get(b[_1]).__webglTexture;e.bindFramebuffer(c.FRAMEBUFFER,n1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+_1,c.TEXTURE_2D,v1,0)}e.bindFramebuffer(c.DRAW_FRAMEBUFFER,n1.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&h){let b=E.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[b])}}}function O(E){return Math.min(s.maxSamples,E.samples)}function V(E){let b=a.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function p1(E){let b=l.render.frame;o.get(E)!==b&&(o.set(E,b),E.update())}function Z1(E,b){let K=E.colorSpace,l1=E.format,T=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||K!==z3&&K!==O2&&(c0.getTransfer(K)===n0?(l1!==U0||T!==u2)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function J1(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(n.width=E.naturalWidth||E.width,n.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(n.width=E.displayWidth,n.height=E.displayHeight):(n.width=E.width,n.height=E.height),n}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=a1,this.setTexture2DArray=J,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=w1,this.setupRenderTarget=H,this.updateRenderTargetMipmap=i1,this.updateMultisampleRenderTarget=h1,this.setupDepthRenderbuffer=u1,this.setupFrameBufferTexture=W,this.useMultisampledRTT=V}function un(c,t){function e(a,s=O2){let i,l=c0.getTransfer(s);if(a===u2)return c.UNSIGNED_BYTE;if(a===N6)return c.UNSIGNED_SHORT_4_4_4_4;if(a===O6)return c.UNSIGNED_SHORT_5_5_5_1;if(a===R8)return c.UNSIGNED_INT_5_9_9_9_REV;if(a===P8)return c.UNSIGNED_INT_10F_11F_11F_REV;if(a===Z8)return c.BYTE;if(a===D8)return c.SHORT;if(a===n4)return c.UNSIGNED_SHORT;if(a===I6)return c.INT;if(a===i3)return c.UNSIGNED_INT;if(a===m2)return c.FLOAT;if(a===h4)return c.HALF_FLOAT;if(a===B8)return c.ALPHA;if(a===I8)return c.RGB;if(a===U0)return c.RGBA;if(a===J3)return c.DEPTH_COMPONENT;if(a===u4)return c.DEPTH_STENCIL;if(a===U6)return c.RED;if(a===G6)return c.RED_INTEGER;if(a===N8)return c.RG;if(a===q6)return c.RG_INTEGER;if(a===W6)return c.RGBA_INTEGER;if(a===d5||a===f5||a===z5||a===M5)if(l===n0)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(a===d5)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===f5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===z5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===M5)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(a===d5)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===f5)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===z5)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===M5)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===j6||a===X6||a===Y6||a===K6)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(a===j6)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===X6)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Y6)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===K6)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===J6||a===$6||a===Q6)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(a===J6||a===$6)return l===n0?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(a===Q6)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===t7||a===e7||a===a7||a===c7||a===s7||a===i7||a===l7||a===r7||a===n7||a===h7||a===o7||a===u7||a===m7||a===p7)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(a===t7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===e7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===a7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===c7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===s7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===l7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===r7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===n7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===h7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===o7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===u7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===m7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===p7)return l===n0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===g7||a===v7||a===d7)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(a===g7)return l===n0?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===v7)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===d7)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===f7||a===z7||a===M7||a===b7)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(a===f7)return i.COMPRESSED_RED_RGTC1_EXT;if(a===z7)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===M7)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===b7)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===o4?c.UNSIGNED_INT_24_8:c[a]!==void 0?c[a]:null}return{convert:e}}var mn=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pn=`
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

}`,h9=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let a=new J4(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,a=new h2({vertexShader:mn,fragmentShader:pn,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new u0(new x2(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o9=class extends R2{constructor(t,e){super();let a=this,s=null,i=1,l=null,r="local-floor",h=1,n=null,o=null,u=null,p=null,v=null,d=null,f=typeof XRWebGLBinding<"u",g=new h9,m={},L=e.getContextAttributes(),M=null,z=null,_=[],S=[],k=new d1,Z=null,w=new E0;w.viewport=new z0;let C=new E0;C.viewport=new z0;let D=[w,C],F=new _6,U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let x=_[y];return x===void 0&&(x=new e4,_[y]=x),x.getTargetRaySpace()},this.getControllerGrip=function(y){let x=_[y];return x===void 0&&(x=new e4,_[y]=x),x.getGripSpace()},this.getHand=function(y){let x=_[y];return x===void 0&&(x=new e4,_[y]=x),x.getHandSpace()};function a1(y){let x=S.indexOf(y.inputSource);if(x===-1)return;let W=_[x];W!==void 0&&(W.update(y.inputSource,y.frame,n||l),W.dispatchEvent({type:y.type,data:y.inputSource}))}function J(){s.removeEventListener("select",a1),s.removeEventListener("selectstart",a1),s.removeEventListener("selectend",a1),s.removeEventListener("squeeze",a1),s.removeEventListener("squeezestart",a1),s.removeEventListener("squeezeend",a1),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",$);for(let y=0;y<_.length;y++){let x=S[y];x!==null&&(S[y]=null,_[y].disconnect(x))}U=null,X=null,g.reset();for(let y in m)delete m[y];t.setRenderTarget(M),v=null,p=null,u=null,s=null,z=null,R.stop(),a.isPresenting=!1,t.setPixelRatio(Z),t.setSize(k.width,k.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){i=y,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){r=y,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return n||l},this.setReferenceSpace=function(y){n=y},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(y){if(s=y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",a1),s.addEventListener("selectstart",a1),s.addEventListener("selectend",a1),s.addEventListener("squeeze",a1),s.addEventListener("squeezestart",a1),s.addEventListener("squeezeend",a1),s.addEventListener("end",J),s.addEventListener("inputsourceschange",$),L.xrCompatible!==!0&&await e.makeXRCompatible(),Z=t.getPixelRatio(),t.getSize(k),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,r1=null,G=null;L.depth&&(G=L.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=L.stencil?u4:J3,r1=L.stencil?o4:i3);let u1={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:i};u=this.getBinding(),p=u.createProjectionLayer(u1),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),z=new z2(p.textureWidth,p.textureHeight,{format:U0,type:u2,depthTexture:new K4(p.textureWidth,p.textureHeight,r1,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let W={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),z=new z2(v.framebufferWidth,v.framebufferHeight,{format:U0,type:u2,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(h),n=null,l=await s.requestReferenceSpace(r),R.setContext(s),R.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(y){for(let x=0;x<y.removed.length;x++){let W=y.removed[x],r1=S.indexOf(W);r1>=0&&(S[r1]=null,_[r1].disconnect(W))}for(let x=0;x<y.added.length;x++){let W=y.added[x],r1=S.indexOf(W);if(r1===-1){for(let u1=0;u1<_.length;u1++)if(u1>=S.length){S.push(W),r1=u1;break}else if(S[u1]===null){S[u1]=W,r1=u1;break}if(r1===-1)break}let G=_[r1];G&&G.connect(W)}}let B=new q,g1=new q;function f1(y,x,W){B.setFromMatrixPosition(x.matrixWorld),g1.setFromMatrixPosition(W.matrixWorld);let r1=B.distanceTo(g1),G=x.projectionMatrix.elements,u1=W.projectionMatrix.elements,w1=G[14]/(G[10]-1),H=G[14]/(G[10]+1),i1=(G[9]+1)/G[5],c1=(G[9]-1)/G[5],o1=(G[8]-1)/G[0],h1=(u1[8]+1)/u1[0],O=w1*o1,V=w1*h1,p1=r1/(-o1+h1),Z1=p1*-o1;if(x.matrixWorld.decompose(y.position,y.quaternion,y.scale),y.translateX(Z1),y.translateZ(p1),y.matrixWorld.compose(y.position,y.quaternion,y.scale),y.matrixWorldInverse.copy(y.matrixWorld).invert(),G[10]===-1)y.projectionMatrix.copy(x.projectionMatrix),y.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{let J1=w1+p1,E=H+p1,b=O-Z1,K=V+(r1-Z1),l1=i1*H/E*J1,T=c1*H/E*J1;y.projectionMatrix.makePerspective(b,K,l1,T,J1,E),y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}}function H1(y,x){x===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(x.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(s===null)return;let x=y.near,W=y.far;g.texture!==null&&(g.depthNear>0&&(x=g.depthNear),g.depthFar>0&&(W=g.depthFar)),F.near=C.near=w.near=x,F.far=C.far=w.far=W,(U!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,X=F.far),F.layers.mask=y.layers.mask|6,w.layers.mask=F.layers.mask&3,C.layers.mask=F.layers.mask&5;let r1=y.parent,G=F.cameras;H1(F,r1);for(let u1=0;u1<G.length;u1++)H1(G[u1],r1);G.length===2?f1(F,w,C):F.projectionMatrix.copy(w.projectionMatrix),R1(y,F,r1)};function R1(y,x,W){W===null?y.matrix.copy(x.matrixWorld):(y.matrix.copy(W.matrixWorld),y.matrix.invert(),y.matrix.multiply(x.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(x.projectionMatrix),y.projectionMatrixInverse.copy(x.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=i6*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&v===null))return h},this.setFoveation=function(y){h=y,p!==null&&(p.fixedFoveation=y),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(y){return m[y]};let a0=null;function N(y,x){if(o=x.getViewerPose(n||l),d=x,o!==null){let W=o.views;v!==null&&(t.setRenderTargetFramebuffer(z,v.framebuffer),t.setRenderTarget(z));let r1=!1;W.length!==F.cameras.length&&(F.cameras.length=0,r1=!0);for(let H=0;H<W.length;H++){let i1=W[H],c1=null;if(v!==null)c1=v.getViewport(i1);else{let h1=u.getViewSubImage(p,i1);c1=h1.viewport,H===0&&(t.setRenderTargetTextures(z,h1.colorTexture,h1.depthStencilTexture),t.setRenderTarget(z))}let o1=D[H];o1===void 0&&(o1=new E0,o1.layers.enable(H),o1.viewport=new z0,D[H]=o1),o1.matrix.fromArray(i1.transform.matrix),o1.matrix.decompose(o1.position,o1.quaternion,o1.scale),o1.projectionMatrix.fromArray(i1.projectionMatrix),o1.projectionMatrixInverse.copy(o1.projectionMatrix).invert(),o1.viewport.set(c1.x,c1.y,c1.width,c1.height),H===0&&(F.matrix.copy(o1.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),r1===!0&&F.cameras.push(o1)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=a.getBinding();let H=u.getDepthInformation(W[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(G&&G.includes("camera-access")&&f){t.state.unbindTexture(),u=a.getBinding();for(let H=0;H<W.length;H++){let i1=W[H].camera;if(i1){let c1=m[i1];c1||(c1=new J4,m[i1]=c1);let o1=u.getCameraImage(i1);c1.sourceTexture=o1}}}}for(let W=0;W<_.length;W++){let r1=S[W],G=_[W];r1!==null&&G!==void 0&&G.update(r1,x,n||l)}a0&&a0(y,x),x.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:x}),d=null}let R=new De;R.setAnimationLoop(N),this.setAnimationLoop=function(y){a0=y},this.dispose=function(){}}},_3=new n2,gn=new r0;function vn(c,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function a(g,m){m.color.getRGB(g.fogColor.value,W8(c)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,L,M,z){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(g,m):m.isMeshToonMaterial?(i(g,m),u(g,m)):m.isMeshPhongMaterial?(i(g,m),o(g,m)):m.isMeshStandardMaterial?(i(g,m),p(g,m),m.isMeshPhysicalMaterial&&v(g,m,z)):m.isMeshMatcapMaterial?(i(g,m),d(g,m)):m.isMeshDepthMaterial?i(g,m):m.isMeshDistanceMaterial?(i(g,m),f(g,m)):m.isMeshNormalMaterial?i(g,m):m.isLineBasicMaterial?(l(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?h(g,m,L,M):m.isSpriteMaterial?n(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_0&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_0&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let L=t.get(m),M=L.envMap,z=L.envMapRotation;M&&(g.envMap.value=M,_3.copy(z),_3.x*=-1,_3.y*=-1,_3.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_3.y*=-1,_3.z*=-1),g.envMapRotation.value.setFromMatrix4(gn.makeRotationFromEuler(_3)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,L,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*L,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function v(g,m,L){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_0&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function f(g,m){let L=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function dn(c,t,e,a){let s={},i={},l=[],r=c.getParameter(c.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,M){let z=M.program;a.uniformBlockBinding(L,z)}function n(L,M){let z=s[L.id];z===void 0&&(d(L),z=o(L),s[L.id]=z,L.addEventListener("dispose",g));let _=M.program;a.updateUBOMapping(L,_);let S=t.render.frame;i[L.id]!==S&&(p(L),i[L.id]=S)}function o(L){let M=u();L.__bindingPointIndex=M;let z=c.createBuffer(),_=L.__size,S=L.usage;return c.bindBuffer(c.UNIFORM_BUFFER,z),c.bufferData(c.UNIFORM_BUFFER,_,S),c.bindBuffer(c.UNIFORM_BUFFER,null),c.bindBufferBase(c.UNIFORM_BUFFER,M,z),z}function u(){for(let L=0;L<r;L++)if(l.indexOf(L)===-1)return l.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(L){let M=s[L.id],z=L.uniforms,_=L.__cache;c.bindBuffer(c.UNIFORM_BUFFER,M);for(let S=0,k=z.length;S<k;S++){let Z=Array.isArray(z[S])?z[S]:[z[S]];for(let w=0,C=Z.length;w<C;w++){let D=Z[w];if(v(D,S,w,_)===!0){let F=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],X=0;for(let a1=0;a1<U.length;a1++){let J=U[a1],$=f(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,c.bufferSubData(c.UNIFORM_BUFFER,F+X,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,X),X+=$.storage/Float32Array.BYTES_PER_ELEMENT)}c.bufferSubData(c.UNIFORM_BUFFER,F,D.__data)}}}c.bindBuffer(c.UNIFORM_BUFFER,null)}function v(L,M,z,_){let S=L.value,k=M+"_"+z;if(_[k]===void 0)return typeof S=="number"||typeof S=="boolean"?_[k]=S:_[k]=S.clone(),!0;{let Z=_[k];if(typeof S=="number"||typeof S=="boolean"){if(Z!==S)return _[k]=S,!0}else if(Z.equals(S)===!1)return Z.copy(S),!0}return!1}function d(L){let M=L.uniforms,z=0,_=16;for(let k=0,Z=M.length;k<Z;k++){let w=Array.isArray(M[k])?M[k]:[M[k]];for(let C=0,D=w.length;C<D;C++){let F=w[C],U=Array.isArray(F.value)?F.value:[F.value];for(let X=0,a1=U.length;X<a1;X++){let J=U[X],$=f(J),B=z%_,g1=B%$.boundary,f1=B+g1;z+=g1,f1!==0&&_-f1<$.storage&&(z+=_-f1),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=z,z+=$.storage}}}let S=z%_;return S>0&&(z+=_-S),L.__size=z,L.__cache={},this}function f(L){let M={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(M.boundary=4,M.storage=4):L.isVector2?(M.boundary=8,M.storage=8):L.isVector3||L.isColor?(M.boundary=16,M.storage=12):L.isVector4?(M.boundary=16,M.storage=16):L.isMatrix3?(M.boundary=48,M.storage=48):L.isMatrix4?(M.boundary=64,M.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),M}function g(L){let M=L.target;M.removeEventListener("dispose",g);let z=l.indexOf(M.__bindingPointIndex);l.splice(z,1),c.deleteBuffer(s[M.id]),delete s[M.id],delete i[M.id]}function m(){for(let L in s)c.deleteBuffer(s[L]);l=[],s={},i={}}return{bind:h,update:n,dispose:m}}var C7=class{constructor(t={}){let{canvas:e=se(),context:a=null,depth:s=!0,stencil:i=!1,alpha:l=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:n=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let v;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=a.getContextAttributes().alpha}else v=l;let d=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,L=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N2,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,_=!1;this._outputColorSpace=w0;let S=0,k=0,Z=null,w=-1,C=null,D=new z0,F=new z0,U=null,X=new q1(0),a1=0,J=e.width,$=e.height,B=1,g1=null,f1=null,H1=new z0(0,0,J,$),R1=new z0(0,0,J,$),a0=!1,N=new s4,R=!1,y=!1,x=new r0,W=new q,r1=new z0,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},u1=!1;function w1(){return Z===null?B:1}let H=a;function i1(A,j){return e.getContext(A,j)}try{let A={alpha:!0,depth:s,stencil:i,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:n,powerPreference:o,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",y1,!1),e.addEventListener("webglcontextrestored",E1,!1),e.addEventListener("webglcontextcreationerror",z1,!1),H===null){let j="webgl2";if(H=i1(j,A),H===null)throw i1(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let c1,o1,h1,O,V,p1,Z1,J1,E,b,K,l1,T,P,n1,Q,b1,_1,v1,A1,U1,D1,L1,j1;function I(){c1=new Tl(H),c1.init(),D1=new un(H,c1),o1=new Ll(H,c1,t,D1),h1=new hn(H,c1),o1.reversedDepthBuffer&&p&&h1.buffers.depth.setReversed(!0),O=new Dl(H),V=new Yr,p1=new on(H,c1,h1,V,o1,D1,O),Z1=new _l(z),J1=new kl(z),E=new Oc(H),L1=new Cl(H,E),b=new Fl(H,E,O,L1),K=new Pl(H,b,E,O),v1=new Rl(H,o1,p1),Q=new Sl(V),l1=new Xr(z,Z1,J1,c1,o1,L1,Q),T=new vn(z,V),P=new Jr,n1=new cn(c1),_1=new yl(z,Z1,J1,h1,K,v,h),b1=new rn(z,K,o1),j1=new dn(H,O,o1,h1),A1=new Al(H,c1,O),U1=new Zl(H,c1,O),O.programs=l1.programs,z.capabilities=o1,z.extensions=c1,z.properties=V,z.renderLists=P,z.shadowMap=b1,z.state=h1,z.info=O}I();let x1=new o9(z,H);this.xr=x1,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=c1.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=c1.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(J,$,!1))},this.getSize=function(A){return A.set(J,$)},this.setSize=function(A,j,t1=!0){if(x1.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,$=j,e.width=Math.floor(A*B),e.height=Math.floor(j*B),t1===!0&&(e.style.width=A+"px",e.style.height=j+"px"),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(J*B,$*B).floor()},this.setDrawingBufferSize=function(A,j,t1){J=A,$=j,B=t1,e.width=Math.floor(A*t1),e.height=Math.floor(j*t1),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(H1)},this.setViewport=function(A,j,t1,e1){A.isVector4?H1.set(A.x,A.y,A.z,A.w):H1.set(A,j,t1,e1),h1.viewport(D.copy(H1).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(R1)},this.setScissor=function(A,j,t1,e1){A.isVector4?R1.set(A.x,A.y,A.z,A.w):R1.set(A,j,t1,e1),h1.scissor(F.copy(R1).multiplyScalar(B).round())},this.getScissorTest=function(){return a0},this.setScissorTest=function(A){h1.setScissorTest(a0=A)},this.setOpaqueSort=function(A){g1=A},this.setTransparentSort=function(A){f1=A},this.getClearColor=function(A){return A.copy(_1.getClearColor())},this.setClearColor=function(){_1.setClearColor(...arguments)},this.getClearAlpha=function(){return _1.getClearAlpha()},this.setClearAlpha=function(){_1.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,t1=!0){let e1=0;if(A){let Y=!1;if(Z!==null){let M1=Z.texture.format;Y=M1===W6||M1===q6||M1===G6}if(Y){let M1=Z.texture.type,S1=M1===u2||M1===i3||M1===n4||M1===o4||M1===N6||M1===O6,T1=_1.getClearColor(),V1=_1.getClearAlpha(),N1=T1.r,G1=T1.g,P1=T1.b;S1?(d[0]=N1,d[1]=G1,d[2]=P1,d[3]=V1,H.clearBufferuiv(H.COLOR,0,d)):(f[0]=N1,f[1]=G1,f[2]=P1,f[3]=V1,H.clearBufferiv(H.COLOR,0,f))}else e1|=H.COLOR_BUFFER_BIT}j&&(e1|=H.DEPTH_BUFFER_BIT),t1&&(e1|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(e1)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",y1,!1),e.removeEventListener("webglcontextrestored",E1,!1),e.removeEventListener("webglcontextcreationerror",z1,!1),_1.dispose(),P.dispose(),n1.dispose(),V.dispose(),Z1.dispose(),J1.dispose(),K.dispose(),L1.dispose(),j1.dispose(),l1.dispose(),x1.dispose(),x1.removeEventListener("sessionstart",d2),x1.removeEventListener("sessionend",R9),h3.stop()};function y1(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function E1(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=O.autoReset,j=b1.enabled,t1=b1.autoUpdate,e1=b1.needsUpdate,Y=b1.type;I(),O.autoReset=A,b1.enabled=j,b1.autoUpdate=t1,b1.needsUpdate=e1,b1.type=Y}function z1(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function m1(A){let j=A.target;j.removeEventListener("dispose",m1),F1(j)}function F1(A){W1(A),V.remove(A)}function W1(A){let j=V.get(A).programs;j!==void 0&&(j.forEach(function(t1){l1.releaseProgram(t1)}),A.isShaderMaterial&&l1.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,t1,e1,Y,M1){j===null&&(j=G);let S1=Y.isMesh&&Y.matrixWorld.determinant()<0,T1=Ea(A,j,t1,e1,Y);h1.setMaterial(e1,S1);let V1=t1.index,N1=1;if(e1.wireframe===!0){if(V1=b.getWireframeAttribute(t1),V1===void 0)return;N1=2}let G1=t1.drawRange,P1=t1.attributes.position,Q1=G1.start*N1,h0=(G1.start+G1.count)*N1;M1!==null&&(Q1=Math.max(Q1,M1.start*N1),h0=Math.min(h0,(M1.start+M1.count)*N1)),V1!==null?(Q1=Math.max(Q1,0),h0=Math.min(h0,V1.count)):P1!=null&&(Q1=Math.max(Q1,0),h0=Math.min(h0,P1.count));let M0=h0-Q1;if(M0<0||M0===1/0)return;L1.setup(Y,e1,T1,t1,V1);let p0,o0=A1;if(V1!==null&&(p0=E.get(V1),o0=U1,o0.setIndex(p0)),Y.isMesh)e1.wireframe===!0?(h1.setLineWidth(e1.wireframeLinewidth*w1()),o0.setMode(H.LINES)):o0.setMode(H.TRIANGLES);else if(Y.isLine){let B1=e1.linewidth;B1===void 0&&(B1=1),h1.setLineWidth(B1*w1()),Y.isLineSegments?o0.setMode(H.LINES):Y.isLineLoop?o0.setMode(H.LINE_LOOP):o0.setMode(H.LINE_STRIP)}else Y.isPoints?o0.setMode(H.POINTS):Y.isSprite&&o0.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$3("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),o0.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(c1.get("WEBGL_multi_draw"))o0.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let B1=Y._multiDrawStarts,v0=Y._multiDrawCounts,i0=Y._multiDrawCount,G0=V1?E.get(V1).bytesPerElement:1,Z3=V.get(e1).currentProgram.getUniforms();for(let q0=0;q0<i0;q0++)Z3.setValue(H,"_gl_DrawID",q0),o0.render(B1[q0]/G0,v0[q0])}else if(Y.isInstancedMesh)o0.renderInstances(Q1,M0,Y.count);else if(t1.isInstancedBufferGeometry){let B1=t1._maxInstanceCount!==void 0?t1._maxInstanceCount:1/0,v0=Math.min(t1.instanceCount,B1);o0.renderInstances(Q1,M0,v0)}else o0.render(Q1,M0)};function m0(A,j,t1){A.transparent===!0&&A.side===J0&&A.forceSinglePass===!1?(A.side=_0,A.needsUpdate=!0,E5(A,j,t1),A.side=D2,A.needsUpdate=!0,E5(A,j,t1),A.side=J0):E5(A,j,t1)}this.compile=function(A,j,t1=null){t1===null&&(t1=A),m=n1.get(t1),m.init(j),M.push(m),t1.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),A!==t1&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let e1=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let M1=Y.material;if(M1)if(Array.isArray(M1))for(let S1=0;S1<M1.length;S1++){let T1=M1[S1];m0(T1,t1,Y),e1.add(T1)}else m0(M1,t1,Y),e1.add(M1)}),m=M.pop(),e1},this.compileAsync=function(A,j,t1=null){let e1=this.compile(A,j,t1);return new Promise(Y=>{function M1(){if(e1.forEach(function(S1){V.get(S1).currentProgram.isReady()&&e1.delete(S1)}),e1.size===0){Y(A);return}setTimeout(M1,10)}c1.get("KHR_parallel_shader_compile")!==null?M1():setTimeout(M1,10)})};let l0=null;function L2(A){l0&&l0(A)}function d2(){h3.stop()}function R9(){h3.start()}let h3=new De;h3.setAnimationLoop(L2),typeof self<"u"&&h3.setContext(self),this.setAnimationLoop=function(A){l0=A,x1.setAnimationLoop(A),A===null?h3.stop():h3.start()},x1.addEventListener("sessionstart",d2),x1.addEventListener("sessionend",R9),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),x1.enabled===!0&&x1.isPresenting===!0&&(x1.cameraAutoUpdate===!0&&x1.updateCamera(j),j=x1.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,j,Z),m=n1.get(A,M.length),m.init(j),M.push(m),x.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),N.setFromProjectionMatrix(x,r2,j.reversedDepth),y=this.localClippingEnabled,R=Q.init(this.clippingPlanes,y),g=P.get(A,L.length),g.init(),L.push(g),x1.enabled===!0&&x1.isPresenting===!0){let M1=z.xr.getDepthSensingMesh();M1!==null&&B7(M1,j,-1/0,z.sortObjects)}B7(A,j,0,z.sortObjects),g.finish(),z.sortObjects===!0&&g.sort(g1,f1),u1=x1.enabled===!1||x1.isPresenting===!1||x1.hasDepthSensing()===!1,u1&&_1.addToRenderList(g,A),this.info.render.frame++,R===!0&&Q.beginShadows();let t1=m.state.shadowsArray;b1.render(t1,A,j),R===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let e1=g.opaque,Y=g.transmissive;if(m.setupLights(),j.isArrayCamera){let M1=j.cameras;if(Y.length>0)for(let S1=0,T1=M1.length;S1<T1;S1++){let V1=M1[S1];B9(e1,Y,A,V1)}u1&&_1.render(A);for(let S1=0,T1=M1.length;S1<T1;S1++){let V1=M1[S1];P9(g,A,V1,V1.viewport)}}else Y.length>0&&B9(e1,Y,A,j),u1&&_1.render(A),P9(g,A,j);Z!==null&&k===0&&(p1.updateMultisampleRenderTarget(Z),p1.updateRenderTargetMipmap(Z)),A.isScene===!0&&A.onAfterRender(z,A,j),L1.resetDefaultState(),w=-1,C=null,M.pop(),M.length>0?(m=M[M.length-1],R===!0&&Q.setGlobalState(z.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function B7(A,j,t1,e1){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)t1=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||N.intersectsSprite(A)){e1&&r1.setFromMatrixPosition(A.matrixWorld).applyMatrix4(x);let S1=K.update(A),T1=A.material;T1.visible&&g.push(A,S1,T1,t1,r1.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||N.intersectsObject(A))){let S1=K.update(A),T1=A.material;if(e1&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),r1.copy(A.boundingSphere.center)):(S1.boundingSphere===null&&S1.computeBoundingSphere(),r1.copy(S1.boundingSphere.center)),r1.applyMatrix4(A.matrixWorld).applyMatrix4(x)),Array.isArray(T1)){let V1=S1.groups;for(let N1=0,G1=V1.length;N1<G1;N1++){let P1=V1[N1],Q1=T1[P1.materialIndex];Q1&&Q1.visible&&g.push(A,S1,Q1,t1,r1.z,P1)}}else T1.visible&&g.push(A,S1,T1,t1,r1.z,null)}}let M1=A.children;for(let S1=0,T1=M1.length;S1<T1;S1++)B7(M1[S1],j,t1,e1)}function P9(A,j,t1,e1){let Y=A.opaque,M1=A.transmissive,S1=A.transparent;m.setupLightsView(t1),R===!0&&Q.setGlobalState(z.clippingPlanes,t1),e1&&h1.viewport(D.copy(e1)),Y.length>0&&V5(Y,j,t1),M1.length>0&&V5(M1,j,t1),S1.length>0&&V5(S1,j,t1),h1.buffers.depth.setTest(!0),h1.buffers.depth.setMask(!0),h1.buffers.color.setMask(!0),h1.setPolygonOffset(!1)}function B9(A,j,t1,e1){if((t1.isScene===!0?t1.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[e1.id]===void 0&&(m.state.transmissionRenderTarget[e1.id]=new z2(1,1,{generateMipmaps:!0,type:c1.has("EXT_color_buffer_half_float")||c1.has("EXT_color_buffer_float")?h4:u2,minFilter:s3,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:c0.workingColorSpace}));let M1=m.state.transmissionRenderTarget[e1.id],S1=e1.viewport||D;M1.setSize(S1.z*z.transmissionResolutionScale,S1.w*z.transmissionResolutionScale);let T1=z.getRenderTarget(),V1=z.getActiveCubeFace(),N1=z.getActiveMipmapLevel();z.setRenderTarget(M1),z.getClearColor(X),a1=z.getClearAlpha(),a1<1&&z.setClearColor(16777215,.5),z.clear(),u1&&_1.render(t1);let G1=z.toneMapping;z.toneMapping=N2;let P1=e1.viewport;if(e1.viewport!==void 0&&(e1.viewport=void 0),m.setupLightsView(e1),R===!0&&Q.setGlobalState(z.clippingPlanes,e1),V5(A,t1,e1),p1.updateMultisampleRenderTarget(M1),p1.updateRenderTargetMipmap(M1),c1.has("WEBGL_multisampled_render_to_texture")===!1){let Q1=!1;for(let h0=0,M0=j.length;h0<M0;h0++){let p0=j[h0],o0=p0.object,B1=p0.geometry,v0=p0.material,i0=p0.group;if(v0.side===J0&&o0.layers.test(e1.layers)){let G0=v0.side;v0.side=_0,v0.needsUpdate=!0,I9(o0,t1,e1,B1,v0,i0),v0.side=G0,v0.needsUpdate=!0,Q1=!0}}Q1===!0&&(p1.updateMultisampleRenderTarget(M1),p1.updateRenderTargetMipmap(M1))}z.setRenderTarget(T1,V1,N1),z.setClearColor(X,a1),P1!==void 0&&(e1.viewport=P1),z.toneMapping=G1}function V5(A,j,t1){let e1=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,M1=A.length;Y<M1;Y++){let S1=A[Y],T1=S1.object,V1=S1.geometry,N1=S1.group,G1=S1.material;G1.allowOverride===!0&&e1!==null&&(G1=e1),T1.layers.test(t1.layers)&&I9(T1,j,t1,V1,G1,N1)}}function I9(A,j,t1,e1,Y,M1){A.onBeforeRender(z,j,t1,e1,Y,M1),A.modelViewMatrix.multiplyMatrices(t1.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(z,j,t1,e1,A,M1),Y.transparent===!0&&Y.side===J0&&Y.forceSinglePass===!1?(Y.side=_0,Y.needsUpdate=!0,z.renderBufferDirect(t1,j,e1,Y,A,M1),Y.side=D2,Y.needsUpdate=!0,z.renderBufferDirect(t1,j,e1,Y,A,M1),Y.side=J0):z.renderBufferDirect(t1,j,e1,Y,A,M1),A.onAfterRender(z,j,t1,e1,Y,M1)}function E5(A,j,t1){j.isScene!==!0&&(j=G);let e1=V.get(A),Y=m.state.lights,M1=m.state.shadowsArray,S1=Y.state.version,T1=l1.getParameters(A,Y.state,M1,j,t1),V1=l1.getProgramCacheKey(T1),N1=e1.programs;e1.environment=A.isMeshStandardMaterial?j.environment:null,e1.fog=j.fog,e1.envMap=(A.isMeshStandardMaterial?J1:Z1).get(A.envMap||e1.environment),e1.envMapRotation=e1.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,N1===void 0&&(A.addEventListener("dispose",m1),N1=new Map,e1.programs=N1);let G1=N1.get(V1);if(G1!==void 0){if(e1.currentProgram===G1&&e1.lightsStateVersion===S1)return O9(A,T1),G1}else T1.uniforms=l1.getUniforms(A),A.onBeforeCompile(T1,z),G1=l1.acquireProgram(T1,V1),N1.set(V1,G1),e1.uniforms=T1.uniforms;let P1=e1.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(P1.clippingPlanes=Q.uniform),O9(A,T1),e1.needsLights=Ta(A),e1.lightsStateVersion=S1,e1.needsLights&&(P1.ambientLightColor.value=Y.state.ambient,P1.lightProbe.value=Y.state.probe,P1.directionalLights.value=Y.state.directional,P1.directionalLightShadows.value=Y.state.directionalShadow,P1.spotLights.value=Y.state.spot,P1.spotLightShadows.value=Y.state.spotShadow,P1.rectAreaLights.value=Y.state.rectArea,P1.ltc_1.value=Y.state.rectAreaLTC1,P1.ltc_2.value=Y.state.rectAreaLTC2,P1.pointLights.value=Y.state.point,P1.pointLightShadows.value=Y.state.pointShadow,P1.hemisphereLights.value=Y.state.hemi,P1.directionalShadowMap.value=Y.state.directionalShadowMap,P1.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,P1.spotShadowMap.value=Y.state.spotShadowMap,P1.spotLightMatrix.value=Y.state.spotLightMatrix,P1.spotLightMap.value=Y.state.spotLightMap,P1.pointShadowMap.value=Y.state.pointShadowMap,P1.pointShadowMatrix.value=Y.state.pointShadowMatrix),e1.currentProgram=G1,e1.uniformsList=null,G1}function N9(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=v4.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function O9(A,j){let t1=V.get(A);t1.outputColorSpace=j.outputColorSpace,t1.batching=j.batching,t1.batchingColor=j.batchingColor,t1.instancing=j.instancing,t1.instancingColor=j.instancingColor,t1.instancingMorph=j.instancingMorph,t1.skinning=j.skinning,t1.morphTargets=j.morphTargets,t1.morphNormals=j.morphNormals,t1.morphColors=j.morphColors,t1.morphTargetsCount=j.morphTargetsCount,t1.numClippingPlanes=j.numClippingPlanes,t1.numIntersection=j.numClipIntersection,t1.vertexAlphas=j.vertexAlphas,t1.vertexTangents=j.vertexTangents,t1.toneMapping=j.toneMapping}function Ea(A,j,t1,e1,Y){j.isScene!==!0&&(j=G),p1.resetTextureUnits();let M1=j.fog,S1=e1.isMeshStandardMaterial?j.environment:null,T1=Z===null?z.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:z3,V1=(e1.isMeshStandardMaterial?J1:Z1).get(e1.envMap||S1),N1=e1.vertexColors===!0&&!!t1.attributes.color&&t1.attributes.color.itemSize===4,G1=!!t1.attributes.tangent&&(!!e1.normalMap||e1.anisotropy>0),P1=!!t1.morphAttributes.position,Q1=!!t1.morphAttributes.normal,h0=!!t1.morphAttributes.color,M0=N2;e1.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(M0=z.toneMapping);let p0=t1.morphAttributes.position||t1.morphAttributes.normal||t1.morphAttributes.color,o0=p0!==void 0?p0.length:0,B1=V.get(e1),v0=m.state.lights;if(R===!0&&(y===!0||A!==C)){let Z0=A===C&&e1.id===w;Q.setState(e1,A,Z0)}let i0=!1;e1.version===B1.__version?(B1.needsLights&&B1.lightsStateVersion!==v0.state.version||B1.outputColorSpace!==T1||Y.isBatchedMesh&&B1.batching===!1||!Y.isBatchedMesh&&B1.batching===!0||Y.isBatchedMesh&&B1.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&B1.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&B1.instancing===!1||!Y.isInstancedMesh&&B1.instancing===!0||Y.isSkinnedMesh&&B1.skinning===!1||!Y.isSkinnedMesh&&B1.skinning===!0||Y.isInstancedMesh&&B1.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&B1.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&B1.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&B1.instancingMorph===!1&&Y.morphTexture!==null||B1.envMap!==V1||e1.fog===!0&&B1.fog!==M1||B1.numClippingPlanes!==void 0&&(B1.numClippingPlanes!==Q.numPlanes||B1.numIntersection!==Q.numIntersection)||B1.vertexAlphas!==N1||B1.vertexTangents!==G1||B1.morphTargets!==P1||B1.morphNormals!==Q1||B1.morphColors!==h0||B1.toneMapping!==M0||B1.morphTargetsCount!==o0)&&(i0=!0):(i0=!0,B1.__version=e1.version);let G0=B1.currentProgram;i0===!0&&(G0=E5(e1,j,Y));let Z3=!1,q0=!1,L4=!1,d0=G0.getUniforms(),Q0=B1.uniforms;if(h1.useProgram(G0.program)&&(Z3=!0,q0=!0,L4=!0),e1.id!==w&&(w=e1.id,q0=!0),Z3||C!==A){h1.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),d0.setValue(H,"projectionMatrix",A.projectionMatrix),d0.setValue(H,"viewMatrix",A.matrixWorldInverse);let B0=d0.map.cameraPosition;B0!==void 0&&B0.setValue(H,W.setFromMatrixPosition(A.matrixWorld)),o1.logarithmicDepthBuffer&&d0.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(e1.isMeshPhongMaterial||e1.isMeshToonMaterial||e1.isMeshLambertMaterial||e1.isMeshBasicMaterial||e1.isMeshStandardMaterial||e1.isShaderMaterial)&&d0.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,q0=!0,L4=!0)}if(Y.isSkinnedMesh){d0.setOptional(H,Y,"bindMatrix"),d0.setOptional(H,Y,"bindMatrixInverse");let Z0=Y.skeleton;Z0&&(Z0.boneTexture===null&&Z0.computeBoneTexture(),d0.setValue(H,"boneTexture",Z0.boneTexture,p1))}Y.isBatchedMesh&&(d0.setOptional(H,Y,"batchingTexture"),d0.setValue(H,"batchingTexture",Y._matricesTexture,p1),d0.setOptional(H,Y,"batchingIdTexture"),d0.setValue(H,"batchingIdTexture",Y._indirectTexture,p1),d0.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&d0.setValue(H,"batchingColorTexture",Y._colorsTexture,p1));let t2=t1.morphAttributes;if((t2.position!==void 0||t2.normal!==void 0||t2.color!==void 0)&&v1.update(Y,t1,G0),(q0||B1.receiveShadow!==Y.receiveShadow)&&(B1.receiveShadow=Y.receiveShadow,d0.setValue(H,"receiveShadow",Y.receiveShadow)),e1.isMeshGouraudMaterial&&e1.envMap!==null&&(Q0.envMap.value=V1,Q0.flipEnvMap.value=V1.isCubeTexture&&V1.isRenderTargetTexture===!1?-1:1),e1.isMeshStandardMaterial&&e1.envMap===null&&j.environment!==null&&(Q0.envMapIntensity.value=j.environmentIntensity),q0&&(d0.setValue(H,"toneMappingExposure",z.toneMappingExposure),B1.needsLights&&ka(Q0,L4),M1&&e1.fog===!0&&T.refreshFogUniforms(Q0,M1),T.refreshMaterialUniforms(Q0,e1,B,$,m.state.transmissionRenderTarget[A.id]),v4.upload(H,N9(B1),Q0,p1)),e1.isShaderMaterial&&e1.uniformsNeedUpdate===!0&&(v4.upload(H,N9(B1),Q0,p1),e1.uniformsNeedUpdate=!1),e1.isSpriteMaterial&&d0.setValue(H,"center",Y.center),d0.setValue(H,"modelViewMatrix",Y.modelViewMatrix),d0.setValue(H,"normalMatrix",Y.normalMatrix),d0.setValue(H,"modelMatrix",Y.matrixWorld),e1.isShaderMaterial||e1.isRawShaderMaterial){let Z0=e1.uniformsGroups;for(let B0=0,I7=Z0.length;B0<I7;B0++){let o3=Z0[B0];j1.update(o3,G0),j1.bind(o3,G0)}}return G0}function ka(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function Ta(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,j,t1){let e1=V.get(A);e1.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,e1.__autoAllocateDepthBuffer===!1&&(e1.__useRenderToTexture=!1),V.get(A.texture).__webglTexture=j,V.get(A.depthTexture).__webglTexture=e1.__autoAllocateDepthBuffer?void 0:t1,e1.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let t1=V.get(A);t1.__webglFramebuffer=j,t1.__useDefaultFramebuffer=j===void 0};let Fa=H.createFramebuffer();this.setRenderTarget=function(A,j=0,t1=0){Z=A,S=j,k=t1;let e1=!0,Y=null,M1=!1,S1=!1;if(A){let V1=V.get(A);if(V1.__useDefaultFramebuffer!==void 0)h1.bindFramebuffer(H.FRAMEBUFFER,null),e1=!1;else if(V1.__webglFramebuffer===void 0)p1.setupRenderTarget(A);else if(V1.__hasExternalTextures)p1.rebindTextures(A,V.get(A.texture).__webglTexture,V.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let P1=A.depthTexture;if(V1.__boundDepthTexture!==P1){if(P1!==null&&V.has(P1)&&(A.width!==P1.image.width||A.height!==P1.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");p1.setupDepthRenderbuffer(A)}}let N1=A.texture;(N1.isData3DTexture||N1.isDataArrayTexture||N1.isCompressedArrayTexture)&&(S1=!0);let G1=V.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(G1[j])?Y=G1[j][t1]:Y=G1[j],M1=!0):A.samples>0&&p1.useMultisampledRTT(A)===!1?Y=V.get(A).__webglMultisampledFramebuffer:Array.isArray(G1)?Y=G1[t1]:Y=G1,D.copy(A.viewport),F.copy(A.scissor),U=A.scissorTest}else D.copy(H1).multiplyScalar(B).floor(),F.copy(R1).multiplyScalar(B).floor(),U=a0;if(t1!==0&&(Y=Fa),h1.bindFramebuffer(H.FRAMEBUFFER,Y)&&e1&&h1.drawBuffers(A,Y),h1.viewport(D),h1.scissor(F),h1.setScissorTest(U),M1){let V1=V.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,V1.__webglTexture,t1)}else if(S1){let V1=j;for(let N1=0;N1<A.textures.length;N1++){let G1=V.get(A.textures[N1]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+N1,G1.__webglTexture,t1,V1)}}else if(A!==null&&t1!==0){let V1=V.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,V1.__webglTexture,t1)}w=-1},this.readRenderTargetPixels=function(A,j,t1,e1,Y,M1,S1,T1=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let V1=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&S1!==void 0&&(V1=V1[S1]),V1){h1.bindFramebuffer(H.FRAMEBUFFER,V1);try{let N1=A.textures[T1],G1=N1.format,P1=N1.type;if(!o1.textureFormatReadable(G1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!o1.textureTypeReadable(P1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-e1&&t1>=0&&t1<=A.height-Y&&(A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+T1),H.readPixels(j,t1,e1,Y,D1.convert(G1),D1.convert(P1),M1))}finally{let N1=Z!==null?V.get(Z).__webglFramebuffer:null;h1.bindFramebuffer(H.FRAMEBUFFER,N1)}}},this.readRenderTargetPixelsAsync=async function(A,j,t1,e1,Y,M1,S1,T1=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let V1=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&S1!==void 0&&(V1=V1[S1]),V1)if(j>=0&&j<=A.width-e1&&t1>=0&&t1<=A.height-Y){h1.bindFramebuffer(H.FRAMEBUFFER,V1);let N1=A.textures[T1],G1=N1.format,P1=N1.type;if(!o1.textureFormatReadable(G1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!o1.textureTypeReadable(P1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Q1=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Q1),H.bufferData(H.PIXEL_PACK_BUFFER,M1.byteLength,H.STREAM_READ),A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+T1),H.readPixels(j,t1,e1,Y,D1.convert(G1),D1.convert(P1),0);let h0=Z!==null?V.get(Z).__webglFramebuffer:null;h1.bindFramebuffer(H.FRAMEBUFFER,h0);let M0=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ie(H,M0,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Q1),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,M1),H.deleteBuffer(Q1),H.deleteSync(M0),M1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,t1=0){let e1=Math.pow(2,-t1),Y=Math.floor(A.image.width*e1),M1=Math.floor(A.image.height*e1),S1=j!==null?j.x:0,T1=j!==null?j.y:0;p1.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,t1,0,0,S1,T1,Y,M1),h1.unbindTexture()};let Za=H.createFramebuffer(),Da=H.createFramebuffer();this.copyTextureToTexture=function(A,j,t1=null,e1=null,Y=0,M1=null){M1===null&&(Y!==0?($3("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),M1=Y,Y=0):M1=0);let S1,T1,V1,N1,G1,P1,Q1,h0,M0,p0=A.isCompressedTexture?A.mipmaps[M1]:A.image;if(t1!==null)S1=t1.max.x-t1.min.x,T1=t1.max.y-t1.min.y,V1=t1.isBox3?t1.max.z-t1.min.z:1,N1=t1.min.x,G1=t1.min.y,P1=t1.isBox3?t1.min.z:0;else{let t2=Math.pow(2,-Y);S1=Math.floor(p0.width*t2),T1=Math.floor(p0.height*t2),A.isDataArrayTexture?V1=p0.depth:A.isData3DTexture?V1=Math.floor(p0.depth*t2):V1=1,N1=0,G1=0,P1=0}e1!==null?(Q1=e1.x,h0=e1.y,M0=e1.z):(Q1=0,h0=0,M0=0);let o0=D1.convert(j.format),B1=D1.convert(j.type),v0;j.isData3DTexture?(p1.setTexture3D(j,0),v0=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(p1.setTexture2DArray(j,0),v0=H.TEXTURE_2D_ARRAY):(p1.setTexture2D(j,0),v0=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);let i0=H.getParameter(H.UNPACK_ROW_LENGTH),G0=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Z3=H.getParameter(H.UNPACK_SKIP_PIXELS),q0=H.getParameter(H.UNPACK_SKIP_ROWS),L4=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,p0.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,p0.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,N1),H.pixelStorei(H.UNPACK_SKIP_ROWS,G1),H.pixelStorei(H.UNPACK_SKIP_IMAGES,P1);let d0=A.isDataArrayTexture||A.isData3DTexture,Q0=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let t2=V.get(A),Z0=V.get(j),B0=V.get(t2.__renderTarget),I7=V.get(Z0.__renderTarget);h1.bindFramebuffer(H.READ_FRAMEBUFFER,B0.__webglFramebuffer),h1.bindFramebuffer(H.DRAW_FRAMEBUFFER,I7.__webglFramebuffer);for(let o3=0;o3<V1;o3++)d0&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,V.get(A).__webglTexture,Y,P1+o3),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,V.get(j).__webglTexture,M1,M0+o3)),H.blitFramebuffer(N1,G1,S1,T1,Q1,h0,S1,T1,H.DEPTH_BUFFER_BIT,H.NEAREST);h1.bindFramebuffer(H.READ_FRAMEBUFFER,null),h1.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||V.has(A)){let t2=V.get(A),Z0=V.get(j);h1.bindFramebuffer(H.READ_FRAMEBUFFER,Za),h1.bindFramebuffer(H.DRAW_FRAMEBUFFER,Da);for(let B0=0;B0<V1;B0++)d0?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,t2.__webglTexture,Y,P1+B0):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t2.__webglTexture,Y),Q0?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Z0.__webglTexture,M1,M0+B0):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Z0.__webglTexture,M1),Y!==0?H.blitFramebuffer(N1,G1,S1,T1,Q1,h0,S1,T1,H.COLOR_BUFFER_BIT,H.NEAREST):Q0?H.copyTexSubImage3D(v0,M1,Q1,h0,M0+B0,N1,G1,S1,T1):H.copyTexSubImage2D(v0,M1,Q1,h0,N1,G1,S1,T1);h1.bindFramebuffer(H.READ_FRAMEBUFFER,null),h1.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Q0?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(v0,M1,Q1,h0,M0,S1,T1,V1,o0,B1,p0.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(v0,M1,Q1,h0,M0,S1,T1,V1,o0,p0.data):H.texSubImage3D(v0,M1,Q1,h0,M0,S1,T1,V1,o0,B1,p0):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,M1,Q1,h0,S1,T1,o0,B1,p0.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,M1,Q1,h0,p0.width,p0.height,o0,p0.data):H.texSubImage2D(H.TEXTURE_2D,M1,Q1,h0,S1,T1,o0,B1,p0);H.pixelStorei(H.UNPACK_ROW_LENGTH,i0),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,G0),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Z3),H.pixelStorei(H.UNPACK_SKIP_ROWS,q0),H.pixelStorei(H.UNPACK_SKIP_IMAGES,L4),M1===0&&j.generateMipmaps&&H.generateMipmap(v0),h1.unbindTexture()},this.initRenderTarget=function(A){V.get(A).__webglFramebuffer===void 0&&p1.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?p1.setTextureCube(A,0):A.isData3DTexture?p1.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?p1.setTexture2DArray(A,0):p1.setTexture2D(A,0),h1.unbindTexture()},this.resetState=function(){S=0,k=0,Z=null,h1.reset(),L1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return r2}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=c0._getDrawingBufferColorSpace(t),e.unpackColorSpace=c0._getUnpackColorSpace()}};var fn=w0,x5=class c extends y3{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,a,s){let i=this,l=new o5(i.manager);l.setPath(i.path),l.setRequestHeader(i.requestHeader),l.setWithCredentials(i.withCredentials),l.load(t,function(r){try{e(i.parse(r))}catch(h){s?s(h):console.error(h),i.manager.itemError(t)}},a,s)}parse(t){let e=this;function a(N,R){if(N.nodeType!==1)return;let y=z(N),x=!1,W=null;switch(N.nodeName){case"svg":R=d(N,R);break;case"style":i(N);break;case"g":R=d(N,R);break;case"path":R=d(N,R),N.hasAttribute("d")&&(W=s(N));break;case"rect":R=d(N,R),W=h(N);break;case"polygon":R=d(N,R),W=n(N);break;case"polyline":R=d(N,R),W=o(N);break;case"circle":R=d(N,R),W=u(N);break;case"ellipse":R=d(N,R),W=p(N);break;case"line":R=d(N,R),W=v(N);break;case"defs":x=!0;break;case"use":R=d(N,R);let u1=(N.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),w1=N.viewportElement.getElementById(u1);w1?a(w1,R):console.warn("SVGLoader: 'use node' references non-existent node id: "+u1);break;default:}W&&(R.fill!==void 0&&R.fill!=="none"&&W.color.setStyle(R.fill,fn),S(W,H1),F.push(W),W.userData={node:N,style:R});let r1=N.childNodes;for(let G=0;G<r1.length;G++){let u1=r1[G];x&&u1.nodeName!=="style"&&u1.nodeName!=="defs"||a(u1,R)}y&&(X.pop(),X.length>0?H1.copy(X[X.length-1]):H1.identity())}function s(N){let R=new o2,y=new d1,x=new d1,W=new d1,r1=!0,G=!1,u1=N.getAttribute("d");if(u1===""||u1==="none")return null;let w1=u1.match(/[a-df-z][^a-df-z]*/ig);for(let H=0,i1=w1.length;H<i1;H++){let c1=w1[H],o1=c1.charAt(0),h1=c1.slice(1).trim();r1===!0&&(G=!0,r1=!1);let O;switch(o1){case"M":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2)y.x=O[V+0],y.y=O[V+1],x.x=y.x,x.y=y.y,V===0?R.moveTo(y.x,y.y):R.lineTo(y.x,y.y),V===0&&W.copy(y);break;case"H":O=g(h1);for(let V=0,p1=O.length;V<p1;V++)y.x=O[V],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"V":O=g(h1);for(let V=0,p1=O.length;V<p1;V++)y.y=O[V],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"L":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2)y.x=O[V+0],y.y=O[V+1],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"C":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=6)R.bezierCurveTo(O[V+0],O[V+1],O[V+2],O[V+3],O[V+4],O[V+5]),x.x=O[V+2],x.y=O[V+3],y.x=O[V+4],y.y=O[V+5],V===0&&G===!0&&W.copy(y);break;case"S":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=4)R.bezierCurveTo(f(y.x,x.x),f(y.y,x.y),O[V+0],O[V+1],O[V+2],O[V+3]),x.x=O[V+0],x.y=O[V+1],y.x=O[V+2],y.y=O[V+3],V===0&&G===!0&&W.copy(y);break;case"Q":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=4)R.quadraticCurveTo(O[V+0],O[V+1],O[V+2],O[V+3]),x.x=O[V+0],x.y=O[V+1],y.x=O[V+2],y.y=O[V+3],V===0&&G===!0&&W.copy(y);break;case"T":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2){let Z1=f(y.x,x.x),J1=f(y.y,x.y);R.quadraticCurveTo(Z1,J1,O[V+0],O[V+1]),x.x=Z1,x.y=J1,y.x=O[V+0],y.y=O[V+1],V===0&&G===!0&&W.copy(y)}break;case"A":O=g(h1,[3,4],7);for(let V=0,p1=O.length;V<p1;V+=7){if(O[V+5]==y.x&&O[V+6]==y.y)continue;let Z1=y.clone();y.x=O[V+5],y.y=O[V+6],x.x=y.x,x.y=y.y,l(R,O[V],O[V+1],O[V+2],O[V+3],O[V+4],Z1,y),V===0&&G===!0&&W.copy(y)}break;case"m":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2)y.x+=O[V+0],y.y+=O[V+1],x.x=y.x,x.y=y.y,V===0?R.moveTo(y.x,y.y):R.lineTo(y.x,y.y),V===0&&W.copy(y);break;case"h":O=g(h1);for(let V=0,p1=O.length;V<p1;V++)y.x+=O[V],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"v":O=g(h1);for(let V=0,p1=O.length;V<p1;V++)y.y+=O[V],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"l":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2)y.x+=O[V+0],y.y+=O[V+1],x.x=y.x,x.y=y.y,R.lineTo(y.x,y.y),V===0&&G===!0&&W.copy(y);break;case"c":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=6)R.bezierCurveTo(y.x+O[V+0],y.y+O[V+1],y.x+O[V+2],y.y+O[V+3],y.x+O[V+4],y.y+O[V+5]),x.x=y.x+O[V+2],x.y=y.y+O[V+3],y.x+=O[V+4],y.y+=O[V+5],V===0&&G===!0&&W.copy(y);break;case"s":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=4)R.bezierCurveTo(f(y.x,x.x),f(y.y,x.y),y.x+O[V+0],y.y+O[V+1],y.x+O[V+2],y.y+O[V+3]),x.x=y.x+O[V+0],x.y=y.y+O[V+1],y.x+=O[V+2],y.y+=O[V+3],V===0&&G===!0&&W.copy(y);break;case"q":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=4)R.quadraticCurveTo(y.x+O[V+0],y.y+O[V+1],y.x+O[V+2],y.y+O[V+3]),x.x=y.x+O[V+0],x.y=y.y+O[V+1],y.x+=O[V+2],y.y+=O[V+3],V===0&&G===!0&&W.copy(y);break;case"t":O=g(h1);for(let V=0,p1=O.length;V<p1;V+=2){let Z1=f(y.x,x.x),J1=f(y.y,x.y);R.quadraticCurveTo(Z1,J1,y.x+O[V+0],y.y+O[V+1]),x.x=Z1,x.y=J1,y.x=y.x+O[V+0],y.y=y.y+O[V+1],V===0&&G===!0&&W.copy(y)}break;case"a":O=g(h1,[3,4],7);for(let V=0,p1=O.length;V<p1;V+=7){if(O[V+5]==0&&O[V+6]==0)continue;let Z1=y.clone();y.x+=O[V+5],y.y+=O[V+6],x.x=y.x,x.y=y.y,l(R,O[V],O[V+1],O[V+2],O[V+3],O[V+4],Z1,y),V===0&&G===!0&&W.copy(y)}break;case"Z":case"z":R.currentPath.autoClose=!0,R.currentPath.curves.length>0&&(y.copy(W),R.currentPath.currentPoint.copy(y),r1=!0);break;default:console.warn(c1)}G=!1}return R}function i(N){if(!(!N.sheet||!N.sheet.cssRules||!N.sheet.cssRules.length))for(let R=0;R<N.sheet.cssRules.length;R++){let y=N.sheet.cssRules[R];if(y.type!==1)continue;let x=y.selectorText.split(/,/gm).filter(Boolean).map(W=>W.trim());for(let W=0;W<x.length;W++){let r1=Object.fromEntries(Object.entries(y.style).filter(([,G])=>G!==""));U[x[W]]=Object.assign(U[x[W]]||{},r1)}}}function l(N,R,y,x,W,r1,G,u1){if(R==0||y==0){N.lineTo(u1.x,u1.y);return}x=x*Math.PI/180,R=Math.abs(R),y=Math.abs(y);let w1=(G.x-u1.x)/2,H=(G.y-u1.y)/2,i1=Math.cos(x)*w1+Math.sin(x)*H,c1=-Math.sin(x)*w1+Math.cos(x)*H,o1=R*R,h1=y*y,O=i1*i1,V=c1*c1,p1=O/o1+V/h1;if(p1>1){let Q=Math.sqrt(p1);R=Q*R,y=Q*y,o1=R*R,h1=y*y}let Z1=o1*V+h1*O,J1=(o1*h1-Z1)/Z1,E=Math.sqrt(Math.max(0,J1));W===r1&&(E=-E);let b=E*R*c1/y,K=-E*y*i1/R,l1=Math.cos(x)*b-Math.sin(x)*K+(G.x+u1.x)/2,T=Math.sin(x)*b+Math.cos(x)*K+(G.y+u1.y)/2,P=r(1,0,(i1-b)/R,(c1-K)/y),n1=r((i1-b)/R,(c1-K)/y,(-i1-b)/R,(-c1-K)/y)%(Math.PI*2);N.currentPath.absellipse(l1,T,R,y,P,P+n1,r1===0,x)}function r(N,R,y,x){let W=N*y+R*x,r1=Math.sqrt(N*N+R*R)*Math.sqrt(y*y+x*x),G=Math.acos(Math.max(-1,Math.min(1,W/r1)));return N*x-R*y<0&&(G=-G),G}function h(N){let R=M(N.getAttribute("x")||0),y=M(N.getAttribute("y")||0),x=M(N.getAttribute("rx")||N.getAttribute("ry")||0),W=M(N.getAttribute("ry")||N.getAttribute("rx")||0),r1=M(N.getAttribute("width")),G=M(N.getAttribute("height")),u1=1-.551915024494,w1=new o2;return w1.moveTo(R+x,y),w1.lineTo(R+r1-x,y),(x!==0||W!==0)&&w1.bezierCurveTo(R+r1-x*u1,y,R+r1,y+W*u1,R+r1,y+W),w1.lineTo(R+r1,y+G-W),(x!==0||W!==0)&&w1.bezierCurveTo(R+r1,y+G-W*u1,R+r1-x*u1,y+G,R+r1-x,y+G),w1.lineTo(R+x,y+G),(x!==0||W!==0)&&w1.bezierCurveTo(R+x*u1,y+G,R,y+G-W*u1,R,y+G-W),w1.lineTo(R,y+W),(x!==0||W!==0)&&w1.bezierCurveTo(R,y+W*u1,R+x*u1,y,R+x,y),w1}function n(N){function R(r1,G,u1){let w1=M(G),H=M(u1);W===0?x.moveTo(w1,H):x.lineTo(w1,H),W++}let y=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,x=new o2,W=0;return N.getAttribute("points").replace(y,R),x.currentPath.autoClose=!0,x}function o(N){function R(r1,G,u1){let w1=M(G),H=M(u1);W===0?x.moveTo(w1,H):x.lineTo(w1,H),W++}let y=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,x=new o2,W=0;return N.getAttribute("points").replace(y,R),x.currentPath.autoClose=!1,x}function u(N){let R=M(N.getAttribute("cx")||0),y=M(N.getAttribute("cy")||0),x=M(N.getAttribute("r")||0),W=new b2;W.absarc(R,y,x,0,Math.PI*2);let r1=new o2;return r1.subPaths.push(W),r1}function p(N){let R=M(N.getAttribute("cx")||0),y=M(N.getAttribute("cy")||0),x=M(N.getAttribute("rx")||0),W=M(N.getAttribute("ry")||0),r1=new b2;r1.absellipse(R,y,x,W,0,Math.PI*2);let G=new o2;return G.subPaths.push(r1),G}function v(N){let R=M(N.getAttribute("x1")||0),y=M(N.getAttribute("y1")||0),x=M(N.getAttribute("x2")||0),W=M(N.getAttribute("y2")||0),r1=new o2;return r1.moveTo(R,y),r1.lineTo(x,W),r1.currentPath.autoClose=!1,r1}function d(N,R){R=Object.assign({},R);let y={};if(N.hasAttribute("class")){let G=N.getAttribute("class").split(/\s/).filter(Boolean).map(u1=>u1.trim());for(let u1=0;u1<G.length;u1++)y=Object.assign(y,U["."+G[u1]])}N.hasAttribute("id")&&(y=Object.assign(y,U["#"+N.getAttribute("id")]));function x(G,u1,w1){w1===void 0&&(w1=function(i1){return i1.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),i1}),N.hasAttribute(G)&&(R[u1]=w1(N.getAttribute(G))),y[G]&&(R[u1]=w1(y[G])),N.style&&N.style[G]!==""&&(R[u1]=w1(N.style[G]))}function W(G){return Math.max(0,Math.min(1,M(G)))}function r1(G){return Math.max(0,M(G))}return x("fill","fill"),x("fill-opacity","fillOpacity",W),x("fill-rule","fillRule"),x("opacity","opacity",W),x("stroke","stroke"),x("stroke-opacity","strokeOpacity",W),x("stroke-width","strokeWidth",r1),x("stroke-linejoin","strokeLineJoin"),x("stroke-linecap","strokeLineCap"),x("stroke-miterlimit","strokeMiterLimit",r1),x("visibility","visibility"),R}function f(N,R){return N-(R-N)}function g(N,R,y){if(typeof N!="string")throw new TypeError("Invalid input: "+typeof N);let x={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},W=0,r1=1,G=2,u1=3,w1=W,H=!0,i1="",c1="",o1=[];function h1(Z1,J1,E){let b=new SyntaxError('Unexpected character "'+Z1+'" at index '+J1+".");throw b.partial=E,b}function O(){i1!==""&&(c1===""?o1.push(Number(i1)):o1.push(Number(i1)*Math.pow(10,Number(c1)))),i1="",c1=""}let V,p1=N.length;for(let Z1=0;Z1<p1;Z1++){if(V=N[Z1],Array.isArray(R)&&R.includes(o1.length%y)&&x.FLAGS.test(V)){w1=r1,i1=V,O();continue}if(w1===W){if(x.WHITESPACE.test(V))continue;if(x.DIGIT.test(V)||x.SIGN.test(V)){w1=r1,i1=V;continue}if(x.POINT.test(V)){w1=G,i1=V;continue}x.COMMA.test(V)&&(H&&h1(V,Z1,o1),H=!0)}if(w1===r1){if(x.DIGIT.test(V)){i1+=V;continue}if(x.POINT.test(V)){i1+=V,w1=G;continue}if(x.EXP.test(V)){w1=u1;continue}x.SIGN.test(V)&&i1.length===1&&x.SIGN.test(i1[0])&&h1(V,Z1,o1)}if(w1===G){if(x.DIGIT.test(V)){i1+=V;continue}if(x.EXP.test(V)){w1=u1;continue}x.POINT.test(V)&&i1[i1.length-1]==="."&&h1(V,Z1,o1)}if(w1===u1){if(x.DIGIT.test(V)){c1+=V;continue}if(x.SIGN.test(V)){if(c1===""){c1+=V;continue}c1.length===1&&x.SIGN.test(c1)&&h1(V,Z1,o1)}}x.WHITESPACE.test(V)?(O(),w1=W,H=!1):x.COMMA.test(V)?(O(),w1=W,H=!0):x.SIGN.test(V)?(O(),w1=r1,i1=V):x.POINT.test(V)?(O(),w1=G,i1=V):h1(V,Z1,o1)}return O(),o1}let m=["mm","cm","in","pt","pc","px"],L={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function M(N){let R="px";if(typeof N=="string"||N instanceof String)for(let x=0,W=m.length;x<W;x++){let r1=m[x];if(N.endsWith(r1)){R=r1,N=N.substring(0,N.length-r1.length);break}}let y;return R==="px"&&e.defaultUnit!=="px"?y=L.in[e.defaultUnit]/e.defaultDPI:(y=L[R][e.defaultUnit],y<0&&(y=L[R].in*e.defaultDPI)),y*parseFloat(N)}function z(N){if(!(N.hasAttribute("transform")||N.nodeName==="use"&&(N.hasAttribute("x")||N.hasAttribute("y"))))return null;let R=_(N);return X.length>0&&R.premultiply(X[X.length-1]),H1.copy(R),X.push(R),R}function _(N){let R=new O1,y=a1;if(N.nodeName==="use"&&(N.hasAttribute("x")||N.hasAttribute("y"))){let x=M(N.getAttribute("x")),W=M(N.getAttribute("y"));R.translate(x,W)}if(N.hasAttribute("transform")){let x=N.getAttribute("transform").split(")");for(let W=x.length-1;W>=0;W--){let r1=x[W].trim();if(r1==="")continue;let G=r1.indexOf("("),u1=r1.length;if(G>0&&G<u1){let w1=r1.slice(0,G),H=g(r1.slice(G+1));switch(y.identity(),w1){case"translate":if(H.length>=1){let i1=H[0],c1=0;H.length>=2&&(c1=H[1]),y.translate(i1,c1)}break;case"rotate":if(H.length>=1){let i1=0,c1=0,o1=0;i1=H[0]*Math.PI/180,H.length>=3&&(c1=H[1],o1=H[2]),J.makeTranslation(-c1,-o1),$.makeRotation(i1),B.multiplyMatrices($,J),J.makeTranslation(c1,o1),y.multiplyMatrices(J,B)}break;case"scale":if(H.length>=1){let i1=H[0],c1=i1;H.length>=2&&(c1=H[1]),y.scale(i1,c1)}break;case"skewX":H.length===1&&y.set(1,Math.tan(H[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":H.length===1&&y.set(1,0,0,Math.tan(H[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":H.length===6&&y.set(H[0],H[2],H[4],H[1],H[3],H[5],0,0,1);break}}R.premultiply(y)}}return R}function S(N,R){function y(G){f1.set(G.x,G.y,1).applyMatrix3(R),G.set(f1.x,f1.y)}function x(G){let u1=G.xRadius,w1=G.yRadius,H=Math.cos(G.aRotation),i1=Math.sin(G.aRotation),c1=new q(u1*H,u1*i1,0),o1=new q(-w1*i1,w1*H,0),h1=c1.applyMatrix3(R),O=o1.applyMatrix3(R),V=a1.set(h1.x,O.x,0,h1.y,O.y,0,0,0,1),p1=J.copy(V).invert(),E=$.copy(p1).transpose().multiply(p1).elements,b=D(E[0],E[1],E[4]),K=Math.sqrt(b.rt1),l1=Math.sqrt(b.rt2);if(G.xRadius=1/K,G.yRadius=1/l1,G.aRotation=Math.atan2(b.sn,b.cs),!((G.aEndAngle-G.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let P=J.set(K,0,0,0,l1,0,0,0,1),n1=$.set(b.cs,b.sn,0,-b.sn,b.cs,0,0,0,1),Q=P.multiply(n1).multiply(V),b1=_1=>{let{x:v1,y:A1}=new q(Math.cos(_1),Math.sin(_1),0).applyMatrix3(Q);return Math.atan2(A1,v1)};G.aStartAngle=b1(G.aStartAngle),G.aEndAngle=b1(G.aEndAngle),k(R)&&(G.aClockwise=!G.aClockwise)}}function W(G){let u1=w(R),w1=C(R);G.xRadius*=u1,G.yRadius*=w1;let H=u1>Number.EPSILON?Math.atan2(R.elements[1],R.elements[0]):Math.atan2(-R.elements[3],R.elements[4]);G.aRotation+=H,k(R)&&(G.aStartAngle*=-1,G.aEndAngle*=-1,G.aClockwise=!G.aClockwise)}let r1=N.subPaths;for(let G=0,u1=r1.length;G<u1;G++){let H=r1[G].curves;for(let i1=0;i1<H.length;i1++){let c1=H[i1];c1.isLineCurve?(y(c1.v1),y(c1.v2)):c1.isCubicBezierCurve?(y(c1.v0),y(c1.v1),y(c1.v2),y(c1.v3)):c1.isQuadraticBezierCurve?(y(c1.v0),y(c1.v1),y(c1.v2)):c1.isEllipseCurve&&(g1.set(c1.aX,c1.aY),y(g1),c1.aX=g1.x,c1.aY=g1.y,Z(R)?x(c1):W(c1))}}}function k(N){let R=N.elements;return R[0]*R[4]-R[1]*R[3]<0}function Z(N){let R=N.elements,y=R[0]*R[3]+R[1]*R[4];if(y===0)return!1;let x=w(N),W=C(N);return Math.abs(y/(x*W))>Number.EPSILON}function w(N){let R=N.elements;return Math.sqrt(R[0]*R[0]+R[1]*R[1])}function C(N){let R=N.elements;return Math.sqrt(R[3]*R[3]+R[4]*R[4])}function D(N,R,y){let x,W,r1,G,u1,w1=N+y,H=N-y,i1=Math.sqrt(H*H+4*R*R);return w1>0?(x=.5*(w1+i1),u1=1/x,W=N*u1*y-R*u1*R):w1<0?W=.5*(w1-i1):(x=.5*i1,W=-.5*i1),H>0?r1=H+i1:r1=H-i1,Math.abs(r1)>2*Math.abs(R)?(u1=-2*R/r1,G=1/Math.sqrt(1+u1*u1),r1=u1*G):Math.abs(R)===0?(r1=1,G=0):(u1=-.5*r1/R,r1=1/Math.sqrt(1+u1*u1),G=u1*r1),H>0&&(u1=r1,r1=-G,G=u1),{rt1:x,rt2:W,cs:r1,sn:G}}let F=[],U={},X=[],a1=new O1,J=new O1,$=new O1,B=new O1,g1=new d1,f1=new q,H1=new O1,R1=new DOMParser().parseFromString(t,"image/svg+xml");return a(R1.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:F,xml:R1.documentElement}}static createShapes(t){let a={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:a.ORIGIN,t:0};function i(f,g,m,L){let M=f.x,z=g.x,_=m.x,S=L.x,k=f.y,Z=g.y,w=m.y,C=L.y,D=(S-_)*(k-w)-(C-w)*(M-_),F=(z-M)*(k-w)-(Z-k)*(M-_),U=(C-w)*(z-M)-(S-_)*(Z-k),X=D/U,a1=F/U;if(U===0&&D!==0||X<=0||X>=1||a1<0||a1>1)return null;if(D===0&&U===0){for(let J=0;J<2;J++)if(l(J===0?m:L,f,g),s.loc==a.ORIGIN){let $=J===0?m:L;return{x:$.x,y:$.y,t:s.t}}else if(s.loc==a.BETWEEN){let $=+(M+s.t*(z-M)).toPrecision(10),B=+(k+s.t*(Z-k)).toPrecision(10);return{x:$,y:B,t:s.t}}return null}else{for(let B=0;B<2;B++)if(l(B===0?m:L,f,g),s.loc==a.ORIGIN){let g1=B===0?m:L;return{x:g1.x,y:g1.y,t:s.t}}let J=+(M+X*(z-M)).toPrecision(10),$=+(k+X*(Z-k)).toPrecision(10);return{x:J,y:$,t:X}}}function l(f,g,m){let L=m.x-g.x,M=m.y-g.y,z=f.x-g.x,_=f.y-g.y,S=L*_-z*M;if(f.x===g.x&&f.y===g.y){s.loc=a.ORIGIN,s.t=0;return}if(f.x===m.x&&f.y===m.y){s.loc=a.DESTINATION,s.t=1;return}if(S<-Number.EPSILON){s.loc=a.LEFT;return}if(S>Number.EPSILON){s.loc=a.RIGHT;return}if(L*z<0||M*_<0){s.loc=a.BEHIND;return}if(Math.sqrt(L*L+M*M)<Math.sqrt(z*z+_*_)){s.loc=a.BEYOND;return}let k;L!==0?k=z/L:k=_/M,s.loc=a.BETWEEN,s.t=k}function r(f,g){let m=[],L=[];for(let M=1;M<f.length;M++){let z=f[M-1],_=f[M];for(let S=1;S<g.length;S++){let k=g[S-1],Z=g[S],w=i(z,_,k,Z);w!==null&&m.find(C=>C.t<=w.t+Number.EPSILON&&C.t>=w.t-Number.EPSILON)===void 0&&(m.push(w),L.push(new d1(w.x,w.y)))}}return L}function h(f,g,m){let L=new d1;g.getCenter(L);let M=[];return m.forEach(z=>{z.boundingBox.containsPoint(L)&&r(f,z.points).forEach(S=>{M.push({identifier:z.identifier,isCW:z.isCW,point:S})})}),M.sort((z,_)=>z.point.x-_.point.x),M}function n(f,g,m,L,M){(M==null||M==="")&&(M="nonzero");let z=new d1;f.boundingBox.getCenter(z);let _=[new d1(m,z.y),new d1(L,z.y)],S=h(_,f.boundingBox,g);S.sort((F,U)=>F.point.x-U.point.x);let k=[],Z=[];S.forEach(F=>{F.identifier===f.identifier?k.push(F):Z.push(F)});let w=k[0].point.x,C=[],D=0;for(;D<Z.length&&Z[D].point.x<w;)C.length>0&&C[C.length-1]===Z[D].identifier?C.pop():C.push(Z[D].identifier),D++;if(C.push(f.identifier),M==="evenodd"){let F=C.length%2===0,U=C[C.length-2];return{identifier:f.identifier,isHole:F,for:U}}else if(M==="nonzero"){let F=!0,U=null,X=null;for(let a1=0;a1<C.length;a1++){let J=C[a1];F?(X=g[J].isCW,F=!1,U=J):X!==g[J].isCW&&(X=g[J].isCW,F=!0)}return{identifier:f.identifier,isHole:F,for:U}}else console.warn('fill-rule: "'+M+'" is currently not implemented.')}let o=999999999,u=-999999999,p=t.subPaths.map(f=>{let g=f.getPoints(),m=-999999999,L=999999999,M=-999999999,z=999999999;for(let _=0;_<g.length;_++){let S=g[_];S.y>m&&(m=S.y),S.y<L&&(L=S.y),S.x>M&&(M=S.x),S.x<z&&(z=S.x)}return u<=M&&(u=M+1),o>=z&&(o=z-1),{curves:f.curves,points:g,isCW:Z2.isClockWise(g),identifier:-1,boundingBox:new p5(new d1(z,L),new d1(M,m))}});p=p.filter(f=>f.points.length>1);for(let f=0;f<p.length;f++)p[f].identifier=f;let v=p.map(f=>n(f,p,o,u,t.userData?t.userData.style.fillRule:void 0)),d=[];return p.forEach(f=>{if(!v[f.identifier].isHole){let m=new F2;m.curves=f.curves,v.filter(M=>M.isHole&&M.for===f.identifier).forEach(M=>{let z=p[M.identifier],_=new b2;_.curves=z.curves,m.holes.push(_)}),d.push(m)}}),d}static getStrokeStyle(t,e,a,s,i){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",a=a!==void 0?a:"miter",s=s!==void 0?s:"butt",i=i!==void 0?i:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:a,strokeLineCap:s,strokeMiterLimit:i}}static pointsToStroke(t,e,a,s){let i=[],l=[],r=[];if(c.pointsToStrokeWithBuffers(t,e,a,s,i,l,r)===0)return null;let h=new S0;return h.setAttribute("position",new s0(i,3)),h.setAttribute("normal",new s0(l,3)),h.setAttribute("uv",new s0(r,2)),h}static pointsToStrokeWithBuffers(t,e,a,s,i,l,r,h){let n=new d1,o=new d1,u=new d1,p=new d1,v=new d1,d=new d1,f=new d1,g=new d1,m=new d1,L=new d1,M=new d1,z=new d1,_=new d1,S=new d1,k=new d1,Z=new d1,w=new d1;a=a!==void 0?a:12,s=s!==void 0?s:.001,h=h!==void 0?h:0,t=H(t);let C=t.length;if(C<2)return 0;let D=t[0].equals(t[C-1]),F,U=t[0],X,a1=e.strokeWidth/2,J=1/(C-1),$=0,B,g1,f1,H1,R1=!1,a0=0,N=h*3,R=h*2;y(t[0],t[1],n).multiplyScalar(a1),g.copy(t[0]).sub(n),m.copy(t[0]).add(n),L.copy(g),M.copy(m);for(let i1=1;i1<C;i1++){F=t[i1],i1===C-1?D?X=t[1]:X=void 0:X=t[i1+1];let c1=n;if(y(U,F,c1),u.copy(c1).multiplyScalar(a1),z.copy(F).sub(u),_.copy(F).add(u),B=$+J,g1=!1,X!==void 0){y(F,X,o),u.copy(o).multiplyScalar(a1),S.copy(F).sub(u),k.copy(F).add(u),f1=!0,u.subVectors(X,U),c1.dot(u)<0&&(f1=!1),i1===1&&(R1=f1),u.subVectors(X,F),u.normalize();let o1=Math.abs(c1.dot(u));if(o1>Number.EPSILON){let h1=a1/o1;u.multiplyScalar(-h1),p.subVectors(F,U),v.copy(p).setLength(h1).add(u),Z.copy(v).negate();let O=v.length(),V=p.length();p.divideScalar(V),d.subVectors(X,F);let p1=d.length();switch(d.divideScalar(p1),p.dot(Z)<V&&d.dot(Z)<p1&&(g1=!0),w.copy(v).add(F),Z.add(F),H1=!1,g1?f1?(k.copy(Z),_.copy(Z)):(S.copy(Z),z.copy(Z)):r1(),e.strokeLineJoin){case"bevel":G(f1,g1,B);break;case"round":u1(f1,g1),f1?W(F,z,S,B,0):W(F,k,_,B,1);break;case"miter":case"miter-clip":default:let Z1=a1*e.strokeMiterLimit/O;if(Z1<1)if(e.strokeLineJoin!=="miter-clip"){G(f1,g1,B);break}else u1(f1,g1),f1?(d.subVectors(w,z).multiplyScalar(Z1).add(z),f.subVectors(w,S).multiplyScalar(Z1).add(S),x(z,B,0),x(d,B,0),x(F,B,.5),x(F,B,.5),x(d,B,0),x(f,B,0),x(F,B,.5),x(f,B,0),x(S,B,0)):(d.subVectors(w,_).multiplyScalar(Z1).add(_),f.subVectors(w,k).multiplyScalar(Z1).add(k),x(_,B,1),x(d,B,1),x(F,B,.5),x(F,B,.5),x(d,B,1),x(f,B,1),x(F,B,.5),x(f,B,1),x(k,B,1));else g1?(f1?(x(m,$,1),x(g,$,0),x(w,B,0),x(m,$,1),x(w,B,0),x(Z,B,1)):(x(m,$,1),x(g,$,0),x(w,B,1),x(g,$,0),x(Z,B,0),x(w,B,1)),f1?S.copy(w):k.copy(w)):f1?(x(z,B,0),x(w,B,0),x(F,B,.5),x(F,B,.5),x(w,B,0),x(S,B,0)):(x(_,B,1),x(w,B,1),x(F,B,.5),x(F,B,.5),x(w,B,1),x(k,B,1)),H1=!0;break}}else r1()}else r1();!D&&i1===C-1&&w1(t[0],L,M,f1,!0,$),$=B,U=F,g.copy(S),m.copy(k)}if(!D)w1(F,z,_,f1,!1,B);else if(g1&&i){let i1=w,c1=Z;R1!==f1&&(i1=Z,c1=w),f1?(H1||R1)&&(c1.toArray(i,0),c1.toArray(i,9),H1&&i1.toArray(i,3)):(H1||!R1)&&(c1.toArray(i,3),c1.toArray(i,9),H1&&i1.toArray(i,0))}return a0;function y(i1,c1,o1){return o1.subVectors(c1,i1),o1.set(-o1.y,o1.x).normalize()}function x(i1,c1,o1){i&&(i[N]=i1.x,i[N+1]=i1.y,i[N+2]=0,l&&(l[N]=0,l[N+1]=0,l[N+2]=1),N+=3,r&&(r[R]=c1,r[R+1]=o1,R+=2)),a0+=3}function W(i1,c1,o1,h1,O){n.copy(c1).sub(i1).normalize(),o.copy(o1).sub(i1).normalize();let V=Math.PI,p1=n.dot(o);Math.abs(p1)<1&&(V=Math.abs(Math.acos(p1))),V/=a,u.copy(c1);for(let Z1=0,J1=a-1;Z1<J1;Z1++)p.copy(u).rotateAround(i1,V),x(u,h1,O),x(p,h1,O),x(i1,h1,.5),u.copy(p);x(p,h1,O),x(o1,h1,O),x(i1,h1,.5)}function r1(){x(m,$,1),x(g,$,0),x(z,B,0),x(m,$,1),x(z,B,0),x(_,B,1)}function G(i1,c1,o1){c1?i1?(x(m,$,1),x(g,$,0),x(z,B,0),x(m,$,1),x(z,B,0),x(Z,B,1),x(z,o1,0),x(S,o1,0),x(Z,o1,.5)):(x(m,$,1),x(g,$,0),x(_,B,1),x(g,$,0),x(Z,B,0),x(_,B,1),x(_,o1,1),x(Z,o1,0),x(k,o1,1)):i1?(x(z,o1,0),x(S,o1,0),x(F,o1,.5)):(x(_,o1,1),x(k,o1,0),x(F,o1,.5))}function u1(i1,c1){c1&&(i1?(x(m,$,1),x(g,$,0),x(z,B,0),x(m,$,1),x(z,B,0),x(Z,B,1),x(z,$,0),x(F,B,.5),x(Z,B,1),x(F,B,.5),x(S,$,0),x(Z,B,1)):(x(m,$,1),x(g,$,0),x(_,B,1),x(g,$,0),x(Z,B,0),x(_,B,1),x(_,$,1),x(Z,B,0),x(F,B,.5),x(F,B,.5),x(Z,B,0),x(k,$,1)))}function w1(i1,c1,o1,h1,O,V){switch(e.strokeLineCap){case"round":O?W(i1,o1,c1,V,.5):W(i1,c1,o1,V,.5);break;case"square":if(O)n.subVectors(c1,i1),o.set(n.y,-n.x),u.addVectors(n,o).add(i1),p.subVectors(o,n).add(i1),h1?(u.toArray(i,3),p.toArray(i,0),p.toArray(i,9)):(u.toArray(i,3),r[7]===1?p.toArray(i,9):u.toArray(i,9),p.toArray(i,0));else{n.subVectors(o1,i1),o.set(n.y,-n.x),u.addVectors(n,o).add(i1),p.subVectors(o,n).add(i1);let p1=i.length;h1?(u.toArray(i,p1-3),p.toArray(i,p1-6),p.toArray(i,p1-12)):(p.toArray(i,p1-6),u.toArray(i,p1-3),p.toArray(i,p1-12))}break;case"butt":default:break}}function H(i1){let c1=!1;for(let h1=1,O=i1.length-1;h1<O;h1++)if(i1[h1].distanceTo(i1[h1+1])<s){c1=!0;break}if(!c1)return i1;let o1=[];o1.push(i1[0]);for(let h1=1,O=i1.length-1;h1<O;h1++)i1[h1].distanceTo(i1[h1+1])>=s&&o1.push(i1[h1]);return o1.push(i1[i1.length-1]),o1}}};var z4='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',M4='</title><path d="',b4='"/></svg>';var Ne={title:"Apple",slug:"apple",get svg(){return z4+"Apple"+M4+this.path+b4},path:"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",source:"https://www.apple.com",hex:"000000"};var Oe={title:"Fairphone",slug:"fairphone",get svg(){return z4+"Fairphone"+M4+this.path+b4},path:"M3.25 12.358c.124-.306.25-.612.38-.918.058.306.12.613.185.918H3.25zm.129-1.943a46.426 46.426 0 0 0-1.396 3.151h.649a.234.234 0 0 0 .216-.154c.05-.137.102-.273.155-.41h.957l.103.411a.2.2 0 0 0 .195.155h.667a38.402 38.402 0 0 1-.752-3.152l-.794-.001zm1.935 3.152h.784c.062-1.044.17-2.089.321-3.134h-.783a36.666 36.666 0 0 0-.322 3.134m3.23-2.018c-.029.25-.201.407-.467.407h-.388c.028-.273.06-.546.094-.819h.384c.262 0 .41.134.378.402v.009m.793-.04c0-.008.002-.016.003-.023.037-.318-.026-.56-.172-.734-.17-.206-.461-.318-.871-.318H6.882c-.035.234-.067.468-.096.703h.218c-.103.81-.178 1.62-.226 2.43h.78c.02-.323.043-.646.07-.97h.278c.128.285.26.57.394.856a.2.2 0 0 0 .183.115h.756a53.18 53.18 0 0 1-.542-1.137 1.11 1.11 0 0 0 .64-.922m2.093.062c-.031.264-.212.43-.487.43h-.274c.03-.293.062-.572.099-.865h.27c.283 0 .427.134.393.42l-.001.014m-.257-1.137H9.866c-.033.23-.066.473-.096.703h.217a36.478 36.478 0 0 0-.224 2.432h.78c.018-.303.04-.606.065-.909h.3c.669-.009 1.225-.367 1.31-1.12l.002-.017c.083-.703-.326-1.088-1.046-1.088m3.032 1.19h-.866c.044-.396.096-.793.154-1.19h-.784a36.105 36.105 0 0 0-.32 3.134h.784c.023-.403.053-.806.09-1.209h.867c-.037.403-.067.806-.09 1.21h.788a36.75 36.75 0 0 1 .321-3.135h-.789c-.058.397-.11.794-.154 1.19m6.068.386a52.412 52.412 0 0 1-.847-1.631l-.718.12a36.018 36.018 0 0 0-.312 3.07h.773c.031-.547.076-1.095.133-1.642.278.516.566 1.032.865 1.548a.188.188 0 0 0 .163.094h.59a36.75 36.75 0 0 1 .32-3.134h-.772c-.076.526-.142 1.051-.196 1.576M.941 11.713c.02-.185.042-.37.066-.556h1.427c.031-.24.064-.482.1-.724H.104c-.036.242-.069.483-.1.725h.218A35.93 35.93 0 0 0 0 13.568h.784c.023-.386.052-.773.087-1.16h.845a.247.247 0 0 0 .236-.221c.016-.158.032-.315.05-.473H.94zm21.461 1.147c.015-.18.03-.359.047-.538h.859a.247.247 0 0 0 .237-.221c.014-.149.03-.297.047-.446h-1.075c.02-.172.04-.343.062-.515h1.324c.03-.235.063-.471.097-.707h-2.317c-.035.236-.067.471-.097.707h.218a35.363 35.363 0 0 0-.225 2.427h2.119c.013-.236.03-.471.048-.707h-1.344zm-5.079-.795-.005.049c-.054.542-.293.782-.66.782-.36 0-.59-.332-.535-.874 0-.016.003-.033.005-.049.056-.542.349-.869.71-.869a.46.46 0 0 1 .408.225l-.11.106c.093.15.217.357.188.63m.414-1.202.108-.105c-.212-.243-.52-.383-.903-.383-.818 0-1.52.658-1.616 1.593l-.007.068c-.095.94.463 1.59 1.286 1.59.822 0 1.419-.572 1.513-1.508l.007-.067a1.545 1.545 0 0 0-.388-1.188",source:"https://www.fairphone.com",hex:"4495D1"};var Ue={title:"Google",slug:"google",get svg(){return z4+"Google"+M4+this.path+b4},path:"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",source:"https://partnermarketinghub.withgoogle.com",hex:"4285F4",guidelines:"https://about.google/brand-resource-center/brand-elements/"};var Ge={title:"OnePlus",slug:"oneplus",get svg(){return z4+"OnePlus"+M4+this.path+b4},path:"M0 3.74V24h20.26V12.428h-2.256v9.317H2.254V5.995h9.318V3.742zM18.004 0v3.74h-3.758v2.256h3.758v3.758h2.255V5.996H24V3.74h-3.758V0zm-6.45 18.756V8.862H9.562c0 .682-.228 1.189-.577 1.504-.367.297-.91.437-1.556.437h-.245v1.625h2.133v6.31h2.237z",source:"https://www.oneplus.com/ca_en/brand/asset",hex:"F5010C"};var qe={title:"Samsung",slug:"samsung",get svg(){return z4+"Samsung"+M4+this.path+b4},path:"M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522",source:"https://www.samsung.com/us/about-us/brand-identity/logo/",hex:"1428A0",guidelines:"https://www.samsung.com/us/about-us/brand-identity/logo/"};var We={title:"Xiaomi",slug:"xiaomi",get svg(){return z4+"Xiaomi"+M4+this.path+b4},path:"M12 0C8.016 0 4.756.255 2.493 2.516.23 4.776 0 8.033 0 12.012c0 3.98.23 7.235 2.494 9.497C4.757 23.77 8.017 24 12 24c3.983 0 7.243-.23 9.506-2.491C23.77 19.247 24 15.99 24 12.012c0-3.984-.233-7.243-2.502-9.504C19.234.252 15.978 0 12 0zM4.906 7.405h5.624c1.47 0 3.007.068 3.764.827.746.746.827 2.233.83 3.676v4.54a.15.15 0 0 1-.152.147h-1.947a.15.15 0 0 1-.152-.148V11.83c-.002-.806-.048-1.634-.464-2.051-.358-.36-1.026-.441-1.72-.458H7.158a.15.15 0 0 0-.151.147v6.98a.15.15 0 0 1-.152.148H4.906a.15.15 0 0 1-.15-.148V7.554a.15.15 0 0 1 .15-.149zm12.131 0h1.949a.15.15 0 0 1 .15.15v8.892a.15.15 0 0 1-.15.148h-1.949a.15.15 0 0 1-.151-.148V7.554a.15.15 0 0 1 .151-.149zM8.92 10.948h2.046c.083 0 .15.066.15.147v5.352a.15.15 0 0 1-.15.148H8.92a.15.15 0 0 1-.152-.148v-5.352a.15.15 0 0 1 .152-.147Z",source:"https://www.mi.com/global",hex:"FF6900"};function E3(c,t,e,a=2,s=18){let i=Math.min(e*(1+(a-2)*.32),c/2,t/2),l=[],r=[[c/2-i,t/2-i,0],[-c/2+i,t/2-i,1],[-c/2+i,-t/2+i,2],[c/2-i,-t/2+i,3]],h=(n,o)=>Math.sign(n)*Math.abs(n)**o;for(let[n,o,u]of r)for(let p=0;p<=s;p++){let v=p/s*(Math.PI/2),d=Math.cos(v),f=Math.sin(v),g=h(d,2-2/a),m=h(f,2-2/a);d=h(d,2/a),f=h(f,2/a);for(let M=0;M<u;M++)[d,f]=[-f,d],[g,m]=[-m,g];let L=Math.hypot(g,m)||1;l.push({x:n+i*d,y:o+i*f,nx:g/L,ny:m/L})}return l}function l3(c,t,e,a,s=6){let i=[];for(let l=0;l<=s;l++){let r=l/s*(Math.PI/2);i.push([c+(e-c)*(1-Math.cos(r)),t+(a-t)*Math.sin(r)])}return i}function p2(c,t,{cap:e,floor:a,w:s=1,h:i=1,from:l=0,to:r=1}={}){let h=[],n=[],o=[],u=[],p=c.length,v=l!==0||r!==1,d=Math.floor(l*p),f=Math.floor(r*p),g=v?Array.from({length:f-d+1},(z,_)=>c[(d+_)%p]):[...c,c[0]],m=(z,_,S,k,Z)=>{let w=z.x-z.nx*_,C=z.y-z.ny*_;h.push(w,C,S),n.push(z.nx*k,z.ny*k,Z),o.push(w/s+.5,C/i+.5)};for(let z of t){let _=h.length/3;z.forEach(([k,Z],w)=>{let C=z[Math.max(0,w-1)],D=z[Math.min(z.length-1,w+1)],F=D[0]-C[0],U=D[1]-C[1],X=Math.hypot(F,U)||1;for(let a1 of g)m(a1,k,Z,U/X,F/X)});let S=g.length;for(let k=0;k<z.length-1;k++)for(let Z=0;Z<S-1;Z++){let w=_+k*S+Z;u.push(w,w+1,w+S,w+1,w+S+1,w+S)}}let L=(z,_,S)=>{let k=h.length/3;h.push(0,0,_),n.push(0,0,S),o.push(.5,.5);for(let Z of g)m(Z,z,_,0,S);for(let Z=1;Z<g.length;Z++)S>0?u.push(k,k+Z,k+Z+1):u.push(k,k+Z+1,k+Z)};e&&L(e[0],e[1],1),a&&L(a[0],a[1],-1);let M=new S0;return M.setAttribute("position",new s0(h,3)),M.setAttribute("normal",new s0(n,3)),M.setAttribute("uv",new s0(o,2)),M.setIndex(u),M}function A0(c,t,e,a,{n:s=2,soft:i=.3,seg:l=8}={}){let r=Math.min(i,a),h=E3(c,t,Math.max(e,.01),s,l);return p2(h,[[[0,0],[0,a-r]],l3(0,a-r,r,a,5)],{cap:[r,a],w:c,h:t})}function p9(c,t,e,a=.25){let s=E3(c*2,c*2,c,2,16),i=c-t,l=Math.min(a,i/2);return p2(s,[[[0,0],[0,e-l]],l3(0,e-l,l,e,5),[[l,e],[i-l*.5,e]],[[i-l*.5,e],[i,e-l*.5],[i,0]]])}var U2=(c,t=0)=>new $4(c,48).translate(0,0,t);function A2(c,t,e,{srgb:a=!0}={}){let s=document.createElement("canvas");s.width=c,s.height=t,e(s.getContext("2d"),c,t);let i=new Y4(s);return a&&(i.colorSpace=w0),i.anisotropy=8,i}var zn={apple:Ne,google:Ue,samsung:qe,oneplus:Ge,xiaomi:We,fairphone:Oe},x4=c=>new q1(c),Mn=c=>{let t=x4(c);return .3*t.r+.59*t.g+.11*t.b};function bn(c){let[t,e]=c.size,a=c.lenses,s={x0:Math.min(...a.map(n=>n.x-n.r)),x1:Math.max(...a.map(n=>n.x+n.r)),y0:Math.min(...a.map(n=>n.y-n.r)),y1:Math.max(...a.map(n=>n.y+n.r))},i=(n,o,u,p)=>({x:(n+u)/2,y:(o+p)/2,w:u-n,h:p-o}),l=4.2,r={camera:i(s.x0,s.y0,s.x1,s.y1)},h=e-25;if(r.speaker=i(t*.6,e-20.5,t-l-2,e-7),r.port=i(t/2-5.6,e-11.6,t/2+5.6,e-3.2),r.motor=i(l+2,e-20.5,t*.36,e-8),c.layout==="side"){let n=t*.585,o=Math.max(s.y1+4,e*.3);r.boards=[i(n,l+1,t-l,e*.6),i(s.x1+1,l+1,n+2,Math.min(s.y1,26))],s.x1>n-2&&(r.boards=[i(n,s.y1+1.5,t-l,e*.62),i(s.x1+1.5,l+1,t-l,s.y1+3)]);let u=Math.max(e*.34,s.y1+10),p=(n+t-l)/2;r.soc={x:p,y:u,w:14,h:14},r.memory={x:p,y:u+17.5,w:13,h:12},r.modem={x:p,y:Math.min(u+32,e*.6-6),w:10,h:9},r.battery=i(l+.5,o,n-1.6,h-1),r.battery2=i(n-4,e*.645,t-l-.5,h-1)}else if(c.layout==="bar"){let n=s.y1+2.5,o=n+24;r.boards=[i(l,n,t-l,o),i(t*.3,l,t-l,Math.max(s.y0-2,l+5))],r.soc={x:t*.62,y:n+12,w:15,h:15},r.memory={x:t*.37,y:n+11.4,w:13,h:13},r.modem={x:t*.86,y:n+11,w:10,h:11},r.battery=i(l+2,o+2,t-l-2,h-1)}else{let n=s.x1+1.6,o=t-l-n,u=Math.max(e*.335,s.y1+1.5);if(r.boards=[i(n,l+1,t-l,u)],o>34)r.soc={x:n+o*.58,y:u-10.4,w:15,h:15},r.memory={x:n+o*.58,y:u-26.8,w:14,h:12},r.modem={x:t-l-7.4,y:l+7.6,w:11,h:9};else{let p=n+o/2;r.boards.push(i(l,u-.5,t-l,u+13)),r.modem={x:p,y:l+8,w:Math.min(11,o-4),h:8},r.memory={x:p,y:l+21,w:Math.min(13,o-3),h:12},r.soc={x:p,y:l+37,w:Math.min(15,o-2),h:15}}r.battery=i(l+2,(o>34?u:u+13)+2,t-l-2,h-1)}return r.subboard=i(l,h+.5,t-l,e-l),r.display={x:t/2,y:e*.5,w:t-5,h:e-6},r}function g9(c,t,e=1){return c.onBeforeCompile=a=>{if(Object.assign(a.uniforms,t),a.uniforms.uAmount={value:e},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uToPhone; uniform vec2 uSize; varying vec2 vHeat;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 hp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hp = instanceMatrix * hp;
        #endif
        vHeat = (uToPhone * modelMatrix * hp).xy / uSize + 0.5;`),c.isMeshBasicMaterial){a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uHeat; uniform float uOutside; varying vec2 vHeat;`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
          diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.4 * dot(diffuseColor.rgb, vec3(0.33))), uOutside * 0.86);`);return}a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uHeat; uniform float uInside; uniform float uOutside; uniform float uAmount; varying vec2 vHeat;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float hk = ${c.userData.outside?"uOutside":"uInside"} * uAmount;
        vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
        float shade = dot(diffuseColor.rgb, vec3(0.33));
        ${c.userData.outside?`
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.5 * shade), hk * 0.9);
        metalnessFactor *= 1.0 - hk * 0.9;
        roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.4), hk);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, heat * 0.34, hk);`:`
        // Binnenin gloeit de warmte door de onderdelen; donker blijft donker, opdruk blijft leesbaar
        float lit = smoothstep(0.0, 0.5, shade);
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.2 + 1.1 * lit), hk * (0.5 + 0.35 * lit));
        metalnessFactor *= 1.0 - hk * 0.55;
        totalEmissiveRadiance += heat * (0.1 + 0.36 * lit) * hk;`}`)},c.customProgramCacheKey=()=>`heat-${c.type}-${c.userData.outside?"o":"i"}`,c}var L7;function xn(){if(L7)return L7;let c=A2(256,256,(l,r)=>{let h=r/2,n=(p,v)=>{l.beginPath(),l.arc(h,h,p*h,0,7),l.fillStyle=v,l.fill()};n(1,"#050608"),n(.86,"#0d0f13"),n(.82,"#060709");for(let p=.8;p>.56;p-=.035)l.beginPath(),l.arc(h,h,p*h,0,7),l.lineWidth=.8,l.strokeStyle="rgba(120,130,145,.22)",l.stroke();n(.55,"#101318");let o=l.createRadialGradient(h*.86,h*.8,2,h,h,h*.52);o.addColorStop(0,"#31558f"),o.addColorStop(.35,"#1b2b5c"),o.addColorStop(.7,"#251741"),o.addColorStop(1,"#07070c"),n(.5,o),n(.2,"#020203");let u=(p,v,d,f)=>{let g=l.createRadialGradient(p,v,0,p,v,d);g.addColorStop(0,f),g.addColorStop(1,"transparent"),l.fillStyle=g,l.fillRect(0,0,r,r)};u(h*.78,h*.72,17,"rgba(190,225,255,.95)"),u(h*1.26,h*1.3,24,"rgba(90,220,190,.42)"),u(h*1.1,h*.72,30,"rgba(180,90,255,.32)")}),t=A2(512,512,(l,r)=>{l.fillStyle="#123a37",l.fillRect(0,0,r,r);let h=7,n=()=>(h=h*16807%2147483647)/2147483647;l.lineWidth=2,l.lineCap="round";for(let o=0;o<150;o++){let u=Math.round(n()*32)*16,p=Math.round(n()*32)*16;l.strokeStyle=n()>.5?"rgba(66,140,124,.55)":"rgba(8,30,28,.6)",l.beginPath(),l.moveTo(u,p);for(let v=0;v<4;v++){let d=16+n()*60,f=Math.floor(n()*8)*Math.PI/4;u+=Math.cos(f)*d,p+=Math.sin(f)*d,l.lineTo(u,p)}l.stroke(),l.fillStyle="rgba(214,176,98,.85)",l.beginPath(),l.arc(u,p,2.6,0,7),l.fill()}});t.wrapS=t.wrapT=K3;let e=A2(64,128,(l,r,h)=>{let n=l.createLinearGradient(0,0,r,h);n.addColorStop(0,"#ffffff"),n.addColorStop(.42,"#f1f1f1"),n.addColorStop(.62,"#dcdcdc"),n.addColorStop(1,"#c4c4c4"),l.fillStyle=n,l.fillRect(0,0,r,h)}),a=(l,r)=>A2(256,256,(h,n)=>{h.fillStyle="#17191d",h.fillRect(0,0,n,n),h.strokeStyle="rgba(255,255,255,.12)",h.lineWidth=3,h.strokeRect(14,14,n-28,n-28),h.fillStyle="rgba(255,255,255,.72)",h.textAlign="center",h.font='600 50px "Geist Variable", sans-serif',h.fillText(l,n/2,n/2+8),h.font='500 24px "Geist Variable", sans-serif',h.fillStyle="rgba(255,255,255,.42)",h.fillText(r,n/2,n/2+46),h.beginPath(),h.arc(38,38,8,0,7),h.fill()}),s=A2(128,64,(l,r,h)=>{l.fillStyle="#24262a",l.fillRect(0,0,r,h),l.fillStyle="#08090a";for(let n=6;n<h;n+=9)for(let o=6+(n/9%2|0)*4;o<r;o+=9)l.beginPath(),l.arc(o,n,2.6,0,7),l.fill()}),i=A2(64,64,(l,r)=>{let h=l.createRadialGradient(r/2,r/2,2,r/2,r/2,r/2);h.addColorStop(0,"#fff6d8"),h.addColorStop(.45,"#f7e3a4"),h.addColorStop(.75,"#efeae0"),h.addColorStop(1,"#cfcac0"),l.fillStyle=h,l.fillRect(0,0,r,r),l.strokeStyle="rgba(160,140,90,.35)";for(let n=6;n<32;n+=5)l.beginPath(),l.arc(r/2,r/2,n,0,7),l.stroke()});return L7={lensTex:c,pcb:t,sheen:e,soc:a("SoC","processor"),ram:a("RAM","opslag"),rf:a("5G","modem"),holes:s,lamp:i}}function wn(c,t){return A2(Math.round(c*9),Math.round(t*9),(a,s,i)=>{a.fillStyle="#1d1f23",a.fillRect(0,0,s,i),a.fillStyle="#26292e",a.fillRect(0,0,s,45),a.strokeStyle="rgba(255,255,255,.13)",a.lineWidth=2,a.strokeRect(12,55,s-24,i-45-22),a.save(),a.translate(s/2,i/2),s<i*.62&&a.rotate(-Math.PI/2),a.textAlign="center",a.textBaseline="middle",a.fillStyle="rgba(255,255,255,.8)",a.font=`600 ${Math.min(s,i)*.155}px "Geist Variable", sans-serif`,a.fillText("Li-ion",0,0),a.restore()})}function yn(c,t){let[e,a]=c.size,s=9;return A2(Math.round((e-3)*s),Math.round((a-3)*s),(i,l,r)=>{let h=new q1(t.back),n={};h.getHSL(n);let o=n.s<.06?.55:n.h,u=n.s<.06?.3:Math.max(.35,Math.min(.7,n.s+.15)),p=(f,g,m)=>`hsl(${(o+f+1)%1*360} ${g*100}% ${m*100}%)`,v=i.createLinearGradient(0,0,l*.4,r);v.addColorStop(0,p(.03,u,.2)),v.addColorStop(1,p(-.05,u,.42)),i.fillStyle=v,i.fillRect(0,0,l,r),[[.62,.52],[.74,.62],[.86,.73],[1,.84]].forEach(([f,g],m)=>{let L=i.createLinearGradient(0,r*(f-.2),l,r*f);L.addColorStop(0,p(m*.022,u,g)),L.addColorStop(1,p(-.05+m*.02,u,g-.16)),i.fillStyle=L,i.beginPath(),i.moveTo(0,r*(f-.05)),i.bezierCurveTo(l*.3,r*(f-.24),l*.62,r*(f+.05),l,r*(f-.15)),i.lineTo(l,r),i.lineTo(0,r),i.fill()});let d=new Date;i.fillStyle="rgba(255,255,255,.95)",i.textAlign="center",i.font=`500 ${l*.052}px "Geist Variable", sans-serif`,i.fillText(d.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long"}),l/2,r*.135),i.font=`600 ${l*.25}px "Geist Variable", sans-serif`,i.fillText(d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),l/2,r*.235),i.fillStyle="rgba(255,255,255,.85)",i.beginPath(),i.roundRect(l*.32,r-24,l*.36,9,5),i.fill()})}var v9={};function Cn(c,t){if(c.text){let a=A2(512,96,(i,l,r)=>{i.fillStyle="#fff",i.font='600 74px "Geist Variable", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(c.text,l/2,r/2,l-10)}),s=t.clone();return s.alphaMap=null,s.map=a,s.transparent=!0,s.userData={...t.userData,seeThrough:!0},s.onBeforeCompile=t.onBeforeCompile,s.customProgramCacheKey=t.customProgramCacheKey,new u0(new x2(c.w,c.w*96/512),s)}if(!v9[c.icon]){let{path:a}=zn[c.icon],s=new x5().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${a}"/></svg>`),i=new r5(s.paths.flatMap(n=>x5.createShapes(n)),16);i.computeBoundingBox();let l=i.boundingBox;i.translate(-(l.min.x+l.max.x)/2,-(l.min.y+l.max.y)/2,0);let r=1/(l.max.x-l.min.x);i.scale(r,-r,1);let h=i.index.array;for(let n=0;n<h.length;n+=3)[h[n],h[n+1]]=[h[n+1],h[n]];i.computeVertexNormals(),v9[c.icon]=i}let e=new u0(v9[c.icon],t);return e.scale.set(c.w,c.w,1),e.userData.keepGeo=!0,e}function je(c,t,e){let[a,s,i]=c.size,l=i/2,r=l,h=xn(),n=new k0,o=new k0,u=new k0,p=new k0;n.add(o,u,p);let v=T=>T-a/2,d=T=>s/2-T,f=(T,P=1,n1=!1)=>{let Q=new(n1?x3:w2)(T);return Q.userData.outside=!0,g9(Q,e,P)},g=(T,P=1)=>g9(new w2(T),e,P),m=(T,P,n1,Q=0,b1=0,_1=0)=>{let v1=new u0(P,n1);return v1.position.set(Q,b1,_1),T.add(v1),v1},L=Mn(t.back)<.12,M=c.finish==="gloss",z={frame:f({color:t.frame,metalness:.92,roughness:c.polish?.13:.34}),back:f({color:t.back,map:h.sheen,metalness:c.unibody?.75:.05,roughness:M?.24:c.unibody?.42:.46,clearcoat:M?1:.25,clearcoatRoughness:M?.04:.45},1,!0),island:f({color:t.back,metalness:c.unibody?.75:.05,roughness:M?.24:.42,clearcoat:M?1:.25,clearcoatRoughness:.3},1,!0),islandGloss:f({color:t.back,metalness:.05,roughness:.2,clearcoat:1,clearcoatRoughness:.03},1,!0),glass:f({color:"#07080a",metalness:.1,roughness:.12,clearcoat:1,clearcoatRoughness:.02},.85,!0),antenna:f({color:x4(t.frame).multiplyScalar(L?1.7:.72),metalness:.1,roughness:.55}),logo:f({color:L?x4(t.back).lerp(x4("#ffffff"),.42):x4(t.back).multiplyScalar(.42),metalness:.65,roughness:.25},.8),black:f({color:"#0b0c0e",metalness:.2,roughness:.45},.7),lensRing:new w2({color:t.frame,metalness:1,roughness:.2}),lensBlack:new w2({color:"#4a4c52",metalness:1,roughness:.22}),lens:new x3({map:h.lensTex,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.01}),lamp:new w2({map:h.lamp,roughness:.4,emissive:"#fff1c8",emissiveIntensity:.12})},_=E3(a,s,c.r,c.n,22),S=Math.min(c.edge,l-.6),k=.35;o.add(new u0(p2(_,[l3(S,-l,0,-l+S,7).map((T,P,n1)=>{let Q=P/(n1.length-1)*(Math.PI/2);return[S*(1-Math.sin(Q)),-l+S*(1-Math.cos(Q))]}),[[0,-l+S],[0,l-S]],l3(0,l-S,S,l,7),[[S,l],[S+.5,l-k]],[[S+.5,l-k],[1.9,l-k]],[[1.9,l-k],[1.9,-l+1.6]]]),z.frame));let Z=(T,P,n1)=>{let Q=new B2(n1?1.1:.12,n1?.12:1.1,i-S*2-.1);m(o,Q,z.antenna,T,P,0)};for(let T of[-1,1])Z(T*(a/2-.02),s/2-c.r-9,!1),Z(T*(a/2-.02),-s/2+c.r+9,!1),Z(T*(a/2-c.r-5),s/2-.02,!0),Z(T*(a/2-c.r-5),-s/2+.02,!0);for(let T of c.buttons){let P=T.side==="right"?-1:1,n1=T.flush?.12:.55,Q=A0(Math.min(2.7,i-2.6),T.len,1.3,n1+.3,{soft:.35,seg:8});if(Q.rotateY(P*Math.PI/2),m(o,Q,z.frame,P*(a/2-.3),d(T.y*s),0),c.keyIsland&&T===c.buttons[0]){let b1=A0(i-2.2,42,2.6,.75,{soft:.7,seg:8});b1.rotateY(P*Math.PI/2),m(o,b1,z.frame,P*(a/2-.35),d(s*.31),0)}}let w=(T,P,n1)=>{T.rotateX(Math.PI/2),m(o,T,P,n1,-s/2-.02,0)};w(A0(9.2,3.1,1.55,.06),z.black,0),w(A0(6.6,.8,.4,.1),z.frame,0);for(let T=0;T<6;T++)w(A0(1.3,1.3,.65,.05),z.black,-a*.17-T*2.4);for(let T=0;T<(c.brand==="Apple"?4:1);T++)w(A0(1.3,1.3,.65,.05),z.black,a*.17+T*2.4);let C=new k0;C.rotation.y=Math.PI,o.add(C);let D=S+.02,F=E3(a,s,c.r,c.n,22);C.add(new u0(p2(F,[l3(D,l-.25,D+.55,l+.12,5)],{cap:[D+.55,l+.12]}),z.glass));let U=Math.max(c.bezel,D+.6),X=yn(c,t),a1=g9(new a2({map:X,toneMapped:!1}),e),J=new u0(p2(F,[],{cap:[U,l+.15],w:a-3,h:s-3}),a1);C.add(J);let $=c.hole,B=l+.17,g1=new x3({color:"#020203",roughness:.15,clearcoat:1});if($.kind==="island")m(C,A0($.w,$.h,$.h/2,.03,{soft:.02,seg:14}),g1,0,d(U+$.y-1.4),B);else if($.kind==="notch"){let T=D+.6,P=U+$.h;m(C,A0($.w,P-T,2.4,.03,{soft:.02}),g1,0,d((T+P)/2),B)}else $.kind==="drop"?(m(C,U2($.r+.7),g1,0,d(U+1.9),B),m(C,A0(6.4,2,.4,.02),g1,0,d(U+.2),B)):m(C,U2($.r),g1,0,d($.y),B);m(C,U2($.kind==="island"?1.5:1.05),z.lens,$.kind==="island"?6.2:0,$.kind==="island"?d(U+$.y-1.4):d($.kind==="notch"?U+2:$.kind==="drop"?U+1.9:$.y),B+.05),m(C,A0(11,.5,.25,.03),z.black,0,s/2-D-.75,l+.12);let f1=S+.04,H1=c.unibody?p2(_,[l3(f1-.05,r-.3,f1+.2,r,5)],{cap:[f1+.2,r],w:a,h:s}):p2(_,[l3(f1,r-.3,f1+.6,r+.12,6)],{cap:[f1+.6,r+.12],w:a,h:s});if(u.add(new u0(H1,z.back)),t.window&&c.window){let T=c.window,P=f({color:t.window,metalness:.05,roughness:.42,clearcoat:.35,clearcoatRoughness:.4},1,!0);m(u,A0(T.w,T.h,T.r,.16,{n:2.6,soft:.14,seg:16}),P,0,d(T.y*s),r-.02)}let R1=r+(c.unibody?.16:.12);for(let T of c.islands){let P=T.mat==="glass"?z.glass:T.mat==="frame"?z.frame:T.gloss?z.islandGloss:z.island;m(u,A0(T.w,T.h,T.r,T.up,{n:T.r*2>=Math.min(T.w,T.h)-.1?2:c.n,soft:T.soft??Math.min(.55,T.up*.6),seg:22}),P,T.center?0:v(T.x),d(T.y),r+.06)}if(c.glyph){let T=f({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.35,roughness:.5});for(let[n1,Q]of[[.35,1.15],[2.45,.9],[4.35,.55]])m(u,new b3(c.glyph.r-.75,c.glyph.r+.75,40,1,n1,Q),T,v(c.glyph.x),d(c.glyph.y),R1+.03);let P=f({color:x4(t.back).multiplyScalar(L?1.35:.93),roughness:.4,metalness:.2});m(u,A0(a*.4,s*.26,3,.05,{seg:6}),P,-a*.22,-s*.17,R1),m(u,A0(a*.34,s*.4,3,.05,{seg:6}),P,a*.24,-s*.16,R1),m(u,A0(a*.8,9,3,.05,{seg:6}),P,0,-s*.42,R1);for(let[n1,Q]of[[-.4,.12],[.4,.12],[-.4,-.36],[.4,-.36]])m(u,U2(1.1),z.frame,n1*a,Q*s,R1+.06)}if(c.screws)for(let T of[-1,1])m(u,U2(1.3),z.logo,T*(a/2-6),-s/2+6,R1+.02);if(c.logo){let T=Cn(c.logo,z.logo);T.position.set((c.logo.x?c.logo.x-.5:0)*a,d(c.logo.y*s),R1+(c.glyph?.12:.03)),u.add(T)}let a0=new k0;o.add(a0);for(let T of c.lenses){let P=r+T.up+.05,n1=T.up>1.4?.9:1.35,Q=v(T.x),b1=d(T.y);m(a0,p9(T.r,T.r-(T.ring==="black"?.55:.8),n1,.3),T.ring==="black"?z.lensBlack:z.lensRing,Q,b1,P),m(a0,U2(T.r-.5),z.lens,Q,b1,P+n1-.3),m(p,A0(T.r*2.05,T.r*2.05,1.6,1,{soft:.3}),g({color:"#2b2e34",metalness:.7,roughness:.4}),Q,b1,-l+2.4).scale.z=i-2.6,m(p,new Q4(T.r*.96,T.r*.96,T.up+.6,40).rotateX(Math.PI/2),z.lensBlack,Q,b1,r-.3+T.up/2)}for(let T of c.dots){let P=r+(T.up||0)+.2,n1=T.kind==="flash"?z.lamp:T.kind==="lidar"?z.lens:z.black;m(u,U2(T.r),n1,v(T.x),d(T.y),P),T.r>1&&m(u,p9(T.r+.22,T.r-.05,.12,.05),z.frame,v(T.x),d(T.y),P-.05)}let N=bn(c),R=-l+1.9,y=r-.5-R,x={tray:g({color:"#3b3f46",metalness:.75,roughness:.46}),pcb:g({map:h.pcb,metalness:.15,roughness:.55}),can:g({color:"#b9bdc4",metalness:.9,roughness:.32}),plastic:g({color:"#202226",roughness:.6}),copper:g({color:"#d98d55",metalness:.95,roughness:.3},.55),gold:g({color:"#e2b765",metalness:1,roughness:.3},.5),flex:g({color:"#c4722f",roughness:.45,metalness:.2},.8),smd:g({color:"#8a8175",metalness:.4,roughness:.5})};p.add(new u0(p2(_,[],{cap:[1.8,R]}),x.tray));let W=(T,P,n1,{z:Q=R,rad:b1=1,soft:_1=.25,n:v1=2}={})=>m(p,A0(T.w,T.h,b1,P,{soft:_1,n:v1}),n1,v(T.x),d(T.y),Q),r1=y*.42,G=R+r1;N.boards.forEach(T=>{if(T.w<3||T.h<3)return;let n1=W(T,r1,x.pcb,{rad:1.6}).geometry.attributes.uv;for(let Q=0;Q<n1.count;Q++)n1.setXY(Q,n1.getX(Q)*T.w/34,n1.getY(Q)*T.h/34)});let u1=[N.soc,N.memory,N.modem],w1=(T,P,n1)=>u1.some(Q=>Math.abs(T-Q.x)<Q.w/2+n1&&Math.abs(P-Q.y)<Q.h/2+n1),H=[],i1=11,c1=()=>(i1=i1*16807%2147483647)/2147483647;for(let T of N.boards){let P=Math.min(160,Math.round(T.w*T.h/5));for(let n1=0;n1<P;n1++){let Q=T.x-T.w/2+1.6+Math.round(c1()*(T.w-3.2)/1.5)*1.5,b1=T.y-T.h/2+1.6+Math.round(c1()*(T.h-3.2)/1.5)*1.5;w1(Q,b1,1.5)||H.push([Q,b1,.5+c1()*.7,c1()>.5])}}let o1=new X4(new B2(1,1,1),x.smd,H.length),h1=new r0,O=new q1;H.forEach(([T,P,n1,Q],b1)=>{h1.makeScale(Q?n1:n1*1.8,Q?n1*1.8:n1,.5+n1*.4).setPosition(v(T),d(P),G+.25),o1.setMatrixAt(b1,h1),o1.setColorAt(b1,O.set(["#b0a390","#3a3c40","#d8d2c6","#6d5a45"][b1%4]))}),p.add(o1);let V=Math.min(1.5,y-r1-.3),p1=(T,P)=>{W({...T,w:T.w+2.2,h:T.h+2.2},V*.45,x.can,{z:G,rad:.8}),W(T,V,g({map:P,roughness:.38,metalness:.25}),{z:G,rad:.7,soft:.15})};p1(N.soc,h.soc),p1(N.memory,h.ram),p1(N.modem,h.rf);let Z1=y*.84;for(let T of[N.battery,N.battery2]){if(!T)continue;let P=T===N.battery;W(T,Z1,g({map:P?wn(T.w,T.h):null,color:P?"#ffffff":"#1d1f23",roughness:.5,metalness:.15}),{rad:1.8,soft:.5}),P&&W({x:T.x,y:T.y-T.h/2+2.6,w:T.w-3,h:3.6},.12,x.gold,{z:R+Z1,rad:.5,soft:.05})}if(c.wireless&&c.layout!=="side"){let T=d(N.battery.y),P=R+Z1+.16,n1=Math.min(21.5,N.battery.w/2-6,N.battery.h/2-7);for(let Q=n1-7.6;Q<=n1;Q+=.95)m(p,new b3(Q,Q+.68,72),x.copper,0,T,P);if(c.magsafe){let Q=x.can,b1=n1+4.2;for(let _1=0;_1<18;_1++)m(p,new b3(b1-1.5,b1+1.3,6,1,_1/18*Math.PI*2,.31),Q,0,T,P)}}{let P=W(N.subboard,r1,x.pcb,{rad:c.r-3}).geometry.attributes.uv;for(let n1=0;n1<P.count;n1++)P.setXY(n1,P.getX(n1)*2,P.getY(n1)*.6+.3)}W(N.port,y*.72,x.can,{rad:1.4,soft:.6}),W({...N.port,y:N.port.y-5.6,w:9,h:1.8},y*.6,x.gold,{rad:.3}),W(N.speaker,y*.8,x.plastic,{rad:1.6,soft:.5}),m(p,A0(N.speaker.w-5,N.speaker.h-6,1,.12),g({map:h.holes,roughness:.6}),v(N.speaker.x),d(N.speaker.y),R+y*.8),W(N.motor,y*.78,x.can,{rad:1.6,soft:.5});let J1=(T,P,n1,Q,b1,_1)=>{W({x:T,y:(P+n1)/2,w:Q,h:n1-P},.14,_1,{z:b1,rad:.4,soft:.05});for(let v1 of[P+1,n1-1])W({x:T,y:v1,w:Q+2.4,h:2.8},.5,x.plastic,{z:b1-.05,rad:.4,soft:.1})},E=N.battery;c.layout==="side"?J1(a*.61,s*.585,s-21,2.6,R+Z1+.05,x.flex):(J1(a*.14,E.y-E.h/2-4,s-21,3,R+Z1+.05,x.flex),J1(a*.86,E.y-E.h/2-4,s-21,1.8,R+Z1+.05,x.plastic));for(let T of[...N.boards,N.subboard])for(let[P,n1]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let Q=T.x+P*(T.w/2-2),b1=T.y+n1*(T.h/2-2);w1(Q,b1,1.2)||m(p,U2(.95),x.can,v(Q),d(b1),G+.75)}let b={},K=[],l1=new a2({visible:!1});for(let T of["battery","soc","memory","modem","camera","port","speaker"]){let P=N[T];b[T]={x:v(P.x),y:d(P.y),z:r-.3,w:P.w,h:P.h};let n1=m(p,new x2(Math.max(P.w,11),Math.max(P.h,11)),l1,v(P.x),d(P.y),T==="battery"?r:r+.6);n1.userData.part=T,K.push(n1)}{let T=[...c.lenses].sort((P,n1)=>P.x-n1.x||n1.y-P.y)[0];b.camera.tip={x:v(T.x),y:d(T.y),w:T.r*2}}return b.display={x:0,y:s*.18,z:-l-.2,w:a-4,h:s-4},J.userData.part="display",K.push(J),{root:n,shell:o,exterior:u,internals:p,lay:N,anchors:b,targets:K,screen:J,size:{W:a,H:s,T:i},dispose(){let T=new Set(Object.values(L7));n.traverse(P=>{P.isMesh&&(P.userData.keepGeo||P.geometry.dispose(),P.material.map&&!T.has(P.material.map)&&P.material.map.dispose(),P.material.dispose(),P.isInstancedMesh&&P.dispose())})}}}var r3=[{id:"battery",name:"Batterij",cool:18,warm:38,hot:44,what:"Slijt het snelst van warmte. Onder de 38° blijft hij het langst goed."},{id:"soc",name:"Processor",cool:22,warm:58,hot:75,what:"Rekent alles uit en maakt de meeste warmte. Bij te veel hitte gaat hij vanzelf langzamer werken."},{id:"memory",name:"Geheugen",cool:22,warm:52,hot:68,what:"Zit tegen de processor aan en warmt daardoor mee op."},{id:"modem",name:"Modem",cool:22,warm:50,hot:65,what:"Regelt 4G, 5G en wifi. Wordt warm bij slecht bereik of als je een hotspot deelt."},{id:"camera",name:"Camera’s",cool:20,warm:44,hot:55,what:"Worden warm bij lang filmen, vooral in 4K."},{id:"display",name:"Scherm",cool:20,warm:40,hot:47,what:"Geeft warmte af als de helderheid hoog staat. Dit is de kant die je voelt."},{id:"port",name:"Laadpoort",cool:20,warm:42,hot:52,what:"Warmt op tijdens snelladen. Haal de kabel los als hij echt heet wordt."},{id:"speaker",name:"Luidspreker",cool:20,warm:42,hot:52,what:"Blijft meestal koel en volgt de temperatuur van de behuizing."}],Xe=c=>r3.find(t=>t.id===c),S7=[{id:"cool",name:"Koel"},{id:"fine",name:"Prettig"},{id:"warm",name:"Warm"},{id:"hot",name:"Te heet"}],w5=(c,t,e)=>c+(t-c)*e,$0=(c,t=0,e=1)=>Math.min(e,Math.max(t,c));function An(c,t){let{cool:e,warm:a,hot:s}=c;return t<=e?$0(w5(.2,0,(e-t)/15)):t<=a?w5(.2,.6,(t-e)/(a-e)):t<=s?w5(.6,.85,(t-a)/(s-a)):$0(w5(.85,1,(t-s)/12))}function Ln(c){return c<.2?S7[0]:c<.6?S7[1]:c<.85?S7[2]:S7[3]}var _7=[[0,43,86,245],[.2,31,155,242],[.38,24,196,192],[.5,111,214,156],[.6,255,194,61],[.72,255,134,34],[.85,247,56,36],[1,201,15,58]];function d9(c){let t=$0(c),e=1;for(;e<_7.length-1&&t>_7[e][0];)e++;let a=_7[e-1],s=_7[e],i=$0((t-a[0])/(s[0]-a[0]));return[1,2,3].map(l=>Math.round(w5(a[l],s[l],i)))}var f9=c=>`rgb(${d9(c).join(" ")})`;function Ye(c){let t=Number(c);return Number.isFinite(t)?(Math.abs(t)>=1e3?t/=1e3:Math.abs(t)>=200&&(t/=10),t>5&&t<130?t:null):null}var Sn={0:"soc",1:"soc",2:"battery",4:"port",5:"modem",9:"soc",10:"soc",11:"display",12:"modem",13:"soc",14:"modem",15:"camera",17:"speaker"};function _n(c){let t={};if(!c)return t;let e=c.indexOf("Current temperatures from HAL"),a=s=>{let i={};for(let l of s.matchAll(/\bTemperature\{mValue=(-?[\d.]+),\s*mType=(\d+)/g)){let r=Sn[l[2]],h=Ye(l[1]);r&&h!==null&&(i[r]=Math.max(i[r]??-1/0,h))}return i};return Object.assign(t,a(e>=0?c.slice(0,e):c)),e>=0&&Object.assign(t,a(c.slice(e))),t}var Hn=[[/batt|^bms/i,"battery"],[/usb|conn[-_]?therm|charg|chg/i,"port"],[/cam[-_]|camera|flash/i,"camera"],[/modem|mdm|[-_]?pa[-_]?therm|rf[-_]?pa|wifi|wlan|^mtktspa|^mtktswmt/i,"modem"],[/cpu|gpu|soc|^tsens|^big|^little|^mid$|^g3d|apc|npu|tpu/i,"soc"],[/disp|lcd|panel/i,"display"],[/ddr|dram|ufs|nand/i,"memory"],[/spk|speaker/i,"speaker"]];function Vn(c){var e;let t={};for(let{type:a,temp:s}of c||[]){let i=(e=Hn.find(([r])=>r.test(a)))==null?void 0:e[1],l=Ye(s);i&&l!==null&&(t[i]=Math.max(t[i]??-1/0,l))}return t}function z9(c){let t=(c||[]).filter(e=>e.max>e.min&&e.cur>0);return t.length?t.reduce((e,a)=>e+$0((a.cur-a.min)/(a.max-a.min)),0)/t.length:null}function Ke(c){let t=(c==null?void 0:c.battery)||{},e={...Vn(c==null?void 0:c.zones),..._n(c==null?void 0:c.thermal)};if(Number.isFinite(t.temp)&&t.temp>-40&&t.temp<110&&(e.battery=t.temp),e.battery===void 0)return null;let a=e.battery,s=c.load??z9(c.cores)??.25,i=Number.isFinite(c.headroom)?$0((c.headroom-.6)/.4,0,1.5):0,l=t.charging?$0(Math.abs(t.current||1500)/1e3,.3,6):0,r=$0(c.brightness??.4),h=e.soc??a+3+14*s+9*i,n=Math.max(0,h-a),o={battery:a,soc:h,memory:a+n*.68,modem:a+1.2+n*.34,camera:a-.6+n*.2,display:a-2.2+r*3.6+n*.08,port:a-1.4+(t.wireless?.6:l*1.5),speaker:a-1.8};return r3.map(u=>{let p=e[u.id]!==void 0,v=p?e[u.id]:o[u.id],d=An(u,v);return{...u,temp:v,measured:p,level:d,state:Ln(d)}})}var Je=c=>c.reduce((t,e)=>e.level>t.level?e:t),En=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),w4=(c,t=!0)=>t?En.format(c):String(Math.round(c));var y4={yaw:-.34,pitch:.1},y5=48,H7=96,V7=class{constructor(t,{onFrame:e,onPick:a,reducedMotion:s=!1}={}){this.canvas=t,this.onFrame=e,this.onPick=a,this.calm=s,this.renderer=new C7({canvas:t,antialias:!0,alpha:!0,powerPreference:"low-power"}),this.renderer.toneMapping=D6,this.renderer.toneMappingExposure=1.02,this.scene=new a4,this.camera=new E0(20,1,50,2e3),this.scene.environment=this.studio();let i=new r4("#fffaf2",1.5);i.position.set(-120,160,260);let l=new r4("#e4efff",.7);l.position.set(180,40,120),this.scene.add(i,l),this.pivot=new k0,this.scene.add(this.pivot);let r=new Uint8Array(y5*H7*4).fill(255);this.heatTex=new c4(r,y5,H7,U0),this.heatTex.colorSpace=w0,this.heatTex.magFilter=this.heatTex.minFilter=X0,this.shared={uHeat:{value:this.heatTex},uInside:{value:1},uOutside:{value:0},uToPhone:{value:new r0},uSize:{value:new d1(72,150)}},this.now={yaw:y4.yaw,pitch:y4.pitch,open:0,heat:0,zoom:1},this.to={...this.now},this.levels={},this.shown={},this.selected=null,this.marker=null,this.controls(),new ResizeObserver(()=>this.resize()).observe(t.parentElement),this.resize()}studio(){let t=new a4,e=(i,l,r,h,n,o,u="#ffffff")=>{let p=new u0(new x2(i,l),new a2({color:new q1(u).multiplyScalar(o),side:J0}));p.position.set(r,h,n),p.lookAt(0,0,0),t.add(p)};t.add(new u0(new n5(50,32,16),new a2({color:new q1("#8b9298").multiplyScalar(.62),side:_0}))),e(12,34,-26,6,12,5.5),e(5,36,27,0,8,6.5),e(34,12,0,30,8,4.5),e(12,26,26,6,-20,4),e(12,26,-24,0,-24,4),e(40,10,0,-30,4,.9,"#cfd6dc"),e(3,26,-9,8,34,2.4);let a=new d4(this.renderer),s=a.fromScene(t,.012).texture;return a.dispose(),s}setPhone(t,e,{keepPose:a=!0}={}){this.phone&&(this.pivot.remove(this.phone.root),this.phone.dispose(),this.marker=null),this.phone=je(t,e,this.shared),this.pivot.add(this.phone.root);let{W:s,H:i}=this.phone.size;this.shared.uSize.value.set(s,i),a||(Object.assign(this.now,y4),Object.assign(this.to,y4)),this.fade=[];let l=new Set;this.phone.exterior.traverse(n=>{n.isMesh&&!l.has(n.material)&&(l.add(n.material),this.fade.push(n))});let r=new Set;this.phone.shell.traverse(n=>n.isMesh&&r.add(n.material));let h=new Map;this.phone.exterior.traverse(n=>{if(!(!n.isMesh||!r.has(n.material))){if(!h.has(n.material)){let o=n.material,u=o.clone();u.onBeforeCompile=o.onBeforeCompile,u.customProgramCacheKey=o.customProgramCacheKey,h.set(o,u)}n.material=h.get(n.material)}}),this.fadeMats=new Set,this.phone.exterior.traverse(n=>n.isMesh&&this.fadeMats.add(n.material)),this.resize(),this.paintHeat(),this.mark()}setView(t,e=!1){this.view=t,this.to.open=t==="inside"?1:0,this.to.heat=t==="heat"?1:0,t==="inside"&&!this.facingBack()&&this.face("back"),(e||this.calm)&&Object.assign(this.now,{open:this.to.open,heat:this.to.heat}),this.kick()}facingBack(){return Math.cos(this.to.yaw)>0}face(t){let e=Math.round(this.to.yaw/(Math.PI*2))*Math.PI*2;this.to.yaw=e+(t==="front"?Math.PI+.34:y4.yaw),this.to.pitch=y4.pitch,this.calm&&Object.assign(this.now,{yaw:this.to.yaw,pitch:this.to.pitch}),this.kick()}flip(){return this.face(this.facingBack()?"front":"back"),this.facingBack()}setHeat(t){for(let e of t)this.levels[e.id]=e.level;(this.calm||!Object.keys(this.shown).length)&&(Object.assign(this.shown,this.levels),this.paintHeat()),this.kick()}paintHeat(){if(!this.phone||!Object.keys(this.shown).length)return;let{W:t,H:e}=this.phone.size,a=this.phone.lay,s=this.heatTex.image.data,i=[],l=(n,o,u,p=1)=>n&&o!==void 0&&i.push([n.x,n.y,n.w/2,n.h/2,o,2*u*u,p]),r=this.shown;l(a.battery,r.battery,9),l(a.battery2,r.battery,6),l(a.soc,r.soc,7.5,1.7),l(a.memory,r.memory,6,1.2),l(a.modem,r.modem,6,1.1),l(a.camera,r.camera,6),l(a.port,r.port,3.4,1.1),l(a.speaker,r.speaker,5),l(a.motor,r.speaker,5);let h=Math.max(0,(r.battery??.3)-.09);for(let n=0;n<H7;n++)for(let o=0;o<y5;o++){let u=(o+.5)/y5*t,p=(1-(n+.5)/H7)*e,v=h*.09,d=.09;for(let[m,L,M,z,_,S,k]of i){let Z=Math.max(0,Math.abs(u-m)-M),w=Math.max(0,Math.abs(p-L)-z),C=Math.exp(-(Z*Z+w*w)/S)*k;v+=_*C,d+=C}let f=d9(v/d),g=(n*y5+o)*4;s[g]=f[0],s[g+1]=f[1],s[g+2]=f[2]}this.heatTex.needsUpdate=!0}select(t){this.selected=t,this.mark(),this.kick()}mark(){if(!this.phone)return;this.marker&&(this.marker.removeFromParent(),this.marker.geometry.dispose(),this.marker.material.dispose(),this.marker=null);let t=this.phone.anchors[this.selected];if(!t||this.selected==="display")return;let e=E3(t.w+3.4,t.h+3.4,2.6,2,8),a=p2(e,[[[0,0],[.75,0]]]);this.marker=new u0(a,new a2({color:"#ffffff",side:J0,transparent:!0,depthTest:!1,toneMapped:!1})),this.marker.position.set(t.x,t.y,t.z+1.2),this.marker.renderOrder=10,this.phone.root.add(this.marker)}controls(){let t=this.canvas,e=null,a=0;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY],a=0,t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{if(!e)return;let l=i.clientX-e[0],r=i.clientY-e[1];e=[i.clientX,i.clientY],a+=Math.abs(l)+Math.abs(r),this.to.yaw+=l*.0095,this.to.pitch=$0(this.to.pitch+r*.005,-.6,.6),this.kick()});let s=i=>{e&&a<7&&i.type==="pointerup"&&this.pick(i),e=null};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("keydown",i=>{let l={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[i.key];l&&(i.preventDefault(),this.to.yaw+=l[0],this.to.pitch=$0(this.to.pitch+l[1],-.6,.6),this.kick())})}pick(t){var l;if(!this.phone||this.view==="outside")return;let e=this.canvas.getBoundingClientRect(),a=new m5;a.setFromCamera(new d1((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.camera);let s=Math.cos(this.now.yaw)>0,i=a.intersectObjects(this.phone.targets.filter(r=>r.userData.part==="display"!==s),!1)[0];(l=this.onPick)==null||l.call(this,i?i.object.userData.part:null)}resize(){var n;let t=this.canvas.parentElement,e=t.clientWidth,a=t.clientHeight;if(!e||!a)return;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),this.renderer.setSize(e,a,!1),this.camera.aspect=e/a;let{W:s,H:i}=((n=this.phone)==null?void 0:n.size)||{W:74,H:158},l=Math.tan(this.camera.fov*Math.PI/360),r=this.labelRoom??0,h=Math.max(.3,(e-r*2)/e);this.dist=Math.max(i*1.09/2/l,s*1.12/2/l/this.camera.aspect/h)+8,this.camera.position.set(0,0,this.dist),this.camera.updateProjectionMatrix(),this.kick(!0)}kick(t=!1){if(t&&this.draw(),this.raf)return;let e=performance.now(),a=s=>{let i=Math.min(.05,(s-e)/1e3);e=s;let l=this.tick(i);this.draw(),this.raf=l?requestAnimationFrame(a):0};this.raf=requestAnimationFrame(a)}tick(t){let e=!1,a=(i,l)=>{let r=this.to[i]-this.now[i];if(Math.abs(r)<6e-4){this.now[i]=this.to[i];return}this.now[i]+=r*(1-Math.exp(-t*l)),e=!0};a("yaw",9),a("pitch",9),a("open",4.2),a("heat",5);let s=!1;for(let i in this.levels){let l=this.levels[i]-(this.shown[i]??0);Math.abs(l)<.003||(this.shown[i]+=l*(1-Math.exp(-t*3)),s=e=!0)}return s&&this.paintHeat(),e}draw(){var r;let t=this.phone;if(!t)return;let{yaw:e,pitch:a,open:s,heat:i}=this.now;this.pivot.rotation.set(a,e,0),t.exterior.position.z=s*s*46;let l=$0(1-s*1.25);t.exterior.visible=l>.01;for(let h of this.fadeMats){let n=l<.995||!!h.userData.seeThrough;h.transparent!==n&&(h.transparent=n,h.needsUpdate=!0),h.opacity=l,h.depthWrite=!n||l>.5}t.internals.visible=s>.002,this.shared.uInside.value=$0(s*1.6-.6),this.shared.uOutside.value=Math.max(i,0),this.marker&&(this.marker.visible=Math.max(s,i)>.6&&Math.cos(e)>.15),this.scene.updateMatrixWorld(!0),this.shared.uToPhone.value.copy(t.root.matrixWorld).invert(),this.renderer.render(this.scene,this.camera),(r=this.onFrame)==null||r.call(this)}where(t,e=0){var r;let a=(r=this.phone)==null?void 0:r.anchors[t];if(!a)return null;let s={...a,...a.tip},i=new q(s.x+e*Math.max(0,s.w/2-.6),s.y,s.z);if(t==="display"){let h=Math.cos(this.now.yaw)>0;i.set(h?this.phone.size.W/2-1:-e*(this.phone.size.W/2-3),-this.phone.size.H*.04,-this.phone.size.T/2)}i.applyMatrix4(this.phone.root.matrixWorld).project(this.camera);let l=this.canvas.parentElement;return{x:(i.x*.5+.5)*l.clientWidth,y:(.5-i.y*.5)*l.clientHeight}}get backness(){return Math.cos(this.now.yaw)}snapshot(t="image/webp",e=.9){return this.draw(),this.canvas.toDataURL(t,e)}};var k1=(c,t,e,a=0,s="metal")=>({x:c,y:t,r:e,up:a,ring:s}),t0=(c,t,e,a="flash",s=0)=>({x:c,y:t,r:e,kind:a,up:s}),s1=(c,t,e,a={})=>({name:c,back:t,frame:e,...a}),c2={n:2.3,edge:.7,bezel:1.6,finish:"matte",layout:"left",wireless:!0,hole:{kind:"punch",r:1.8,y:4.6},islands:[],lenses:[],dots:[],buttons:[{side:"right",y:.255,len:20},{side:"right",y:.375,len:11}]},w9={icon:"samsung",w:19,y:.86},kn=(c,t=6.4)=>[k1(12.6,13.4,t,c),k1(12.6,29.2,t,c),k1(12.6,45,t,c)],Tn=c=>[k1(13.6,14.6,7.3,c),k1(13.6,33,7.3,c),k1(13.6,51.4,7.3,c),k1(30.6,42.4,4.3,0)],Fn=[t0(30.6,17.5,1.7,"sensor"),t0(30.6,27,2.3)],C4={...c2,brand:"Samsung",size:[70.5,146.9,7.2],r:9.6,logo:w9,lenses:kn(0),dots:[t0(26,21.3,2.3)]},$e={...C4,size:[71.7,149.6,7.2],r:10.4,islands:[{x:12.9,y:29.4,w:18,h:50.4,r:9,up:1.1,mat:"body"}],lenses:[k1(12.9,13.4,6.4,1.1),k1(12.9,29.4,6.4,1.1),k1(12.9,45.4,6.4,1.1)],dots:[t0(27,21.3,2.3)]},E7={...c2,brand:"Samsung",size:[77.6,162.8,8.2],r:8.4,logo:w9,bezel:1.4,lenses:Tn(0),dots:Fn},M9={...c2,brand:"Samsung",logo:w9,wireless:!1,bezel:2.2,r:10,finish:"gloss",keyIsland:!0},y9={icon:"google",w:10.5,y:.5},C9=[{side:"right",y:.3,len:10},{side:"right",y:.425,len:20}],A5=(c,t,e)=>({layout:"bar",islands:[{x:0,y:27,w:c,h:25,r:12.5,up:2.2,mat:"frame",center:!0},{x:0,y:27,w:c-3.4,h:21.6,r:10.8,up:2.6,mat:"glass",center:!0}],lenses:t.map(([a,s])=>k1(a,27,s,2.6,"black")),dots:e.map(([a,s,i,l])=>t0(a,s,i,l,2.6))}),C5={...c2,brand:"Google",size:[72,152.8,8.6],r:11.6,logo:y9,buttons:C9,polish:!0,bezel:1.4,...A5(63,[[15.6,6.6],[30.6,6.6],[44,5]],[[55,23,2.2,"flash"],[55,31,2,"sensor"]])},la={...C5,polish:!1,finish:"gloss",bezel:1.7,...A5(63,[[15.6,6.6],[30.6,6.2],[43.6,4.6]],[[54.6,27,2.3,"flash"]])},Zn={...la,size:[72,152.8,8.5],...A5(63,[[17,6.6],[36,6.6]],[[53,27,2.3,"flash"]])},Qe={...c2,brand:"Google",size:[70.8,150.5,8.9],r:12.6,edge:1.9,logo:y9,buttons:C9,finish:"gloss",layout:"bar",bezel:2,islands:[{x:0,y:27,w:70.4,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:24.5,y:27,w:36,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[k1(15.6,27,6,2.1,"black"),k1(33.4,27,6,2.1,"black")],dots:[t0(52,27,2.6,"flash",1.8)]},Dn={...c2,brand:"Google",size:[73.3,154.7,8.9],r:11.8,logo:y9,buttons:C9,bezel:2.4,layout:"bar",islands:[{x:22.5,y:18.6,w:34,h:15.4,r:7.7,up:.5,mat:"glass"}],lenses:[k1(14.2,18.6,5.6,.5,"black"),k1(30.6,18.6,5.2,.5,"black")],dots:[t0(46,18.6,2.3)]},ra={icon:"apple",w:12.6,y:.5},A9=[{side:"left",y:.31,len:9},{side:"left",y:.4,len:9},{side:"left",y:.225,len:5.4},{side:"right",y:.34,len:17},{side:"right",y:.585,len:15,flush:!0}],L5={...c2,brand:"Apple",n:2.7,edge:1.1,logo:ra,buttons:A9,finish:"matte",hole:{kind:"island",w:19.6,h:5.6,y:6.2},bezel:1.5,layout:"side",magsafe:!0},na=c=>({islands:[{x:21.4*c,y:21.4*c,w:38.6*c,h:38.6*c,r:10.6*c,up:1.6,mat:"body",gloss:!0}],lenses:[k1(12.6*c,12.6*c,7.8*c,1.6),k1(12.6*c,30.4*c,7.8*c,1.6),k1(30.8*c,21.5*c,7.8*c,1.6)],dots:[t0(31*c,8.6*c,2.6*c,"flash",1.6),t0(31*c,34.6*c,2.6*c,"lidar",1.6),t0(21.6*c,21.5*c,.6,"mic",1.6)]}),ta={...L5,size:[71.9,150,8.75],r:13.4,edge:1.9,layout:"left",unibody:!0,bezel:1.3,logo:{...ra,y:.615},window:{x:0,y:.625,w:59,h:97,r:10,center:!0},islands:[{x:0,y:22.4,w:69.6,h:41,r:12.6,up:3,mat:"body",center:!0,soft:1.9}],lenses:[k1(13.8,13,8,3),k1(13.8,31.6,8,3),k1(31.8,22.3,8,3)],dots:[t0(60,12.4,2.7,"flash",3),t0(60,32.4,2.7,"lidar",3),t0(60,22.4,.7,"mic",3)]},ea={...L5,size:[71.6,147.6,7.8],r:12.6,islands:[{x:13.4,y:22.6,w:18.4,h:37.6,r:9.2,up:1.5,mat:"body",gloss:!0}],lenses:[k1(13.4,13.4,7.4,1.5),k1(13.4,31.8,7.4,1.5)],dots:[t0(28.6,22.6,2.5),t0(13.4,22.6,.5,"mic",1.5)]},aa={...L5,size:[71.6,147.6,7.8],r:12.2,buttons:A9.slice(0,4),islands:[{x:18.8,y:18.8,w:32,h:32,r:9.2,up:1.3,mat:"body",gloss:!0}],lenses:[k1(11.8,11.8,6.7,1.3),k1(25.8,25.8,6.7,1.3)],dots:[t0(25.8,11.8,2.4,"flash",1.3),t0(11.8,25.8,.5,"mic",1.3)]},Rn={hole:{kind:"notch",w:26,h:5.4,y:0},bezel:2.1},x9={...L5,size:[71.5,149.6,8.25],r:13.2,bezel:1.2,...na(1)},Pn={...x9,size:[70.6,146.6,8.25],r:12.6,bezel:1.5,buttons:A9.slice(0,4),...na(.97)},ca={...c2,brand:"OnePlus",size:[76.5,162.9,8.5],r:9.6,logo:{icon:"oneplus",w:8.6,y:.5},buttons:[{side:"right",y:.38,len:11},{side:"right",y:.26,len:20},{side:"left",y:.24,len:7}],islands:[{x:27.4,y:29,w:45,h:45,r:22.5,up:1.6,mat:"frame"},{x:27.4,y:29,w:41.4,h:41.4,r:20.7,up:2,mat:"glass"}],lenses:[k1(18.6,20.4,6.4,2,"black"),k1(36.2,20.4,6.4,2,"black"),k1(18.6,37.8,6.4,2,"black")],dots:[t0(36.2,37.8,2.8,"flash",2)]},sa={...c2,brand:"Xiaomi",size:[71.2,152.3,8.1],r:11.4,logo:{icon:"xiaomi",w:7.6,y:.88,x:.15},finish:"matte",islands:[{x:23.4,y:23.4,w:39.6,h:39.6,r:10.6,up:1.9,mat:"frame"},{x:23.4,y:23.4,w:37.4,h:37.4,r:9.6,up:2.2,mat:"glass"}],lenses:[k1(14.4,14.4,6.2,2.2,"black"),k1(32.4,14.4,6.2,2.2,"black"),k1(14.4,32.4,6.2,2.2,"black")],dots:[t0(32.4,32.4,2.8,"flash",2.2)]},Bn={...c2,brand:"Nothing",size:[77.5,163.5,8.35],r:11.6,finish:"gloss",wireless:!1,layout:"bar",bezel:1.9,logo:{text:"NOTHING",w:12,y:.93,x:.17},glyph:{x:38.75,y:31,r:27},clear:!0,buttons:[{side:"right",y:.31,len:12},{side:"left",y:.27,len:9},{side:"left",y:.345,len:9}],islands:[{x:0,y:31,w:46.5,h:46.5,r:23.2,up:.7,mat:"body",center:!0},{x:0,y:31,w:43,h:15,r:7.5,up:1.7,mat:"glass",center:!0}],lenses:[k1(24.6,31,5.6,1.7,"black"),k1(38.7,31,5.6,1.7,"black"),k1(52.9,31,5.6,1.7,"black")],dots:[t0(51.5,18.5,2.2,"flash",.7)]},ha={...c2,brand:"Fairphone",size:[73.3,156.5,9.6],r:9.6,wireless:!1,bezel:2.6,logo:{icon:"fairphone",w:24,y:.5},screws:!0,lenses:[k1(13.6,14.4,7,0),k1(13.6,33,7,0)],dots:[t0(13.6,46.4,2.8)]},In={...ha,size:[75.8,161.6,9.6],r:10.6,bezel:2.4,islands:[{x:21.6,y:22.6,w:36,h:38,r:11,up:1.4,mat:"body"}],lenses:[k1(13.4,13.6,6,1.4),k1(13.4,31.6,6,1.4),k1(29.6,22.6,6,1.4)],dots:[t0(30,9.8,1.9,"flash",1.4)]},b9=[s1("Cobalt Violet","#6f6c93","#8b88ab"),s1("Sky Blue","#b9cfdf","#c6d7e3"),s1("Black","#25262a","#3a3b40"),s1("White","#eceeed","#d9dbdb")],ia=[s1("Icyblue","#c3d3e2","#c9d6e2"),s1("Navy","#2f3a52","#46516a"),s1("Mint","#cfe3d8","#d3e2d9"),s1("Silver Shadow","#c7c8c9","#cfd0d1")],F0={obsidian:s1("Obsidian","#2b2d30","#3a3c40"),porcelain:s1("Porcelain","#ece9e1","#d6d1c6")},X1=(c,t,e,a)=>({...e,id:c,name:t,...a}),A4=[X1("s26-ultra","Galaxy S26 Ultra",E7,{codes:["SM-S948"],size:[78.1,163.6,7.9],r:10.6,colors:b9,islands:[{x:13.8,y:33,w:20.4,h:57.2,r:10.2,up:1.3,mat:"body"}],lenses:[k1(13.8,14.6,7.3,1.3),k1(13.8,33,7.3,1.3),k1(13.8,51.4,7.3,1.3),k1(31.4,42.4,4.3)],dots:[t0(31.4,17.5,1.7,"sensor"),t0(31.4,27,2.3)]}),X1("s26-plus","Galaxy S26+",$e,{codes:["SM-S947"],size:[75.8,158.4,7.3],r:10.8,colors:b9}),X1("s26","Galaxy S26",$e,{codes:["SM-S942"],colors:b9}),X1("s25-ultra","Galaxy S25 Ultra",E7,{codes:["SM-S938"],colors:[s1("Titanium Silverblue","#a9b6c4","#bcc6d0"),s1("Titanium Black","#2d2e31","#47484b"),s1("Titanium Gray","#a19e99","#b3afa8"),s1("Titanium Whitesilver","#dfe1e2","#d3d5d6")]}),X1("s25-plus","Galaxy S25+",C4,{codes:["SM-S936"],size:[75.8,158.4,7.3],colors:ia}),X1("s25","Galaxy S25",C4,{codes:["SM-S931"],colors:ia}),X1("s24-ultra","Galaxy S24 Ultra",E7,{codes:["SM-S928"],size:[79,162.3,8.6],r:3.6,edge:1.3,colors:[s1("Titanium Gray","#98958f","#aaa59c"),s1("Titanium Black","#36373a","#4c4d50"),s1("Titanium Violet","#5d5870","#7b768b"),s1("Titanium Yellow","#e4d9b4","#d3c7a2")]}),X1("s24-plus","Galaxy S24+",C4,{codes:["SM-S926"],size:[75.9,158.5,7.7],colors:[s1("Cobalt Violet","#57536c","#6f6b83"),s1("Onyx Black","#2c2d30","#43444a"),s1("Marble Gray","#c9cacb","#cfd0d1"),s1("Amber Yellow","#f0dfae","#e3d3a5")]}),X1("s24","Galaxy S24",C4,{codes:["SM-S921"],size:[70.6,147,7.6],colors:[s1("Cobalt Violet","#57536c","#6f6b83"),s1("Onyx Black","#2c2d30","#43444a"),s1("Marble Gray","#c9cacb","#cfd0d1"),s1("Amber Yellow","#f0dfae","#e3d3a5")]}),X1("s23-ultra","Galaxy S23 Ultra",E7,{codes:["SM-S918"],size:[78.1,163.4,8.9],r:3.6,edge:2.4,polish:!0,colors:[s1("Phantom Black","#2a2b2c","#3c3d3e"),s1("Cream","#ece4d8","#d9cdbb"),s1("Green","#4d5a50","#6b776d"),s1("Lavender","#dcd2dc","#d9ced9")]}),X1("s23","Galaxy S23",C4,{codes:["SM-S911"],kin:{"SM-S916":"Galaxy S23+"},size:[70.9,146.3,7.6],edge:1.9,polish:!0,colors:[s1("Phantom Black","#2a2b2c","#3c3d3e"),s1("Cream","#ece4d8","#d9cdbb"),s1("Green","#4d5a50","#6b776d"),s1("Lavender","#dcd2dc","#d9ced9")]}),X1("a56","Galaxy A56",M9,{codes:["SM-A566"],kin:{"SM-A366":"Galaxy A36"},size:[77.5,162.2,7.4],islands:[{x:13.4,y:30,w:17.6,h:50,r:8.8,up:1,mat:"glass"}],lenses:[k1(13.4,14,6,1,"black"),k1(13.4,30,6,1,"black"),k1(13.4,45.4,4.6,1,"black")],dots:[t0(28,21.6,2.3)],colors:[s1("Graphite","#4a4b4e","#6a6b6e"),s1("Lightgray","#d9dadb","#cfd0d1"),s1("Olive","#6d7363","#82887a"),s1("Pink","#ecd0cd","#e2c8c5")]}),X1("a55","Galaxy A55",M9,{codes:["SM-A556"],kin:{"SM-A546":"Galaxy A54"},size:[77.4,161.1,8.2],lenses:[k1(13,14,6.4),k1(13,30.4,6.4),k1(13,46.4,5.4)],dots:[t0(27.4,22,2.3)],colors:[s1("Navy","#2f3547","#4b5163"),s1("Iceblue","#cfe0ec","#c8d8e3"),s1("Lilac","#ddd2ea","#d3c9df"),s1("Lemon","#f1edc0","#dfdbb2")]}),X1("a16","Galaxy A16",M9,{codes:["SM-A165","SM-A166"],kin:{"SM-A155":"Galaxy A15","SM-A156":"Galaxy A15","SM-A256":"Galaxy A25","SM-A266":"Galaxy A26"},size:[77.9,164.4,7.9],bezel:2.9,hole:{kind:"drop",r:2.2,y:3.4},lenses:[k1(13,14,6.2),k1(13,30,6.2),k1(13,45.4,5)],dots:[t0(27,22,2.3)],colors:[s1("Blue Black","#2c313b","#3d434f"),s1("Light Green","#c9dccb","#bdd0c0"),s1("Gray","#b9bcc0","#b4b7bb")]}),X1("pixel-10-pro-xl","Pixel 10 Pro XL",C5,{names:["Pixel 10 Pro XL"],size:[76.6,162.8,8.5],r:12,...A5(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[s1("Moonstone","#7d8793","#9aa3ad"),s1("Jade","#ccd0b4","#d8c8a0"),F0.porcelain,F0.obsidian]}),X1("pixel-10-pro","Pixel 10 Pro",C5,{names:["Pixel 10 Pro"],colors:[s1("Moonstone","#7d8793","#9aa3ad"),s1("Jade","#ccd0b4","#d8c8a0"),F0.porcelain,F0.obsidian]}),X1("pixel-10","Pixel 10",la,{names:["Pixel 10"],colors:[s1("Indigo","#5670b8","#4a63a8"),s1("Frost","#c5cfe6","#b4bfd8"),s1("Lemongrass","#e6eba4","#d3d893"),F0.obsidian]}),X1("pixel-9-pro-xl","Pixel 9 Pro XL",C5,{names:["Pixel 9 Pro XL"],size:[76.6,162.8,8.5],r:12,...A5(67,[[16.4,6.8],[32,6.8],[46.4,5.2]],[[58.6,23,2.2,"flash"],[58.6,31,2,"sensor"]]),colors:[s1("Hazel","#8d938a","#a3a89e"),s1("Rose Quartz","#e6cfcc","#dcc0b8"),F0.porcelain,F0.obsidian]}),X1("pixel-9-pro","Pixel 9 Pro",C5,{names:["Pixel 9 Pro"],size:[72,152.8,8.5],colors:[s1("Hazel","#8d938a","#a3a89e"),s1("Rose Quartz","#e6cfcc","#dcc0b8"),F0.porcelain,F0.obsidian]}),X1("pixel-9","Pixel 9",Zn,{names:["Pixel 9"],colors:[s1("Peony","#f08a9e","#e27d91"),s1("Wintergreen","#cfe0cd","#bcd0bb"),F0.porcelain,F0.obsidian]}),X1("pixel-9a","Pixel 9a",Dn,{names:["Pixel 9a"],kin:{"Pixel 10a":"Pixel 10a"},colors:[s1("Iris","#a9b0ea","#9aa1dc"),s1("Peony","#f3a0ae","#e592a0"),F0.porcelain,F0.obsidian]}),X1("pixel-8-pro","Pixel 8 Pro",Qe,{names:["Pixel 8 Pro"],size:[76.5,162.6,8.8],finish:"matte",polish:!0,islands:[{x:0,y:28,w:76,h:24,r:2.4,up:1.8,mat:"frame",center:!0},{x:32.5,y:28,w:51,h:17.6,r:8.8,up:2.1,mat:"glass"}],lenses:[k1(15.8,28,6.2,2.1,"black"),k1(31.4,28,6.2,2.1,"black"),k1(47.6,28,6.2,2.1,"black")],dots:[t0(65.4,23.6,2.2,"flash",1.8),t0(65.4,32.4,2,"sensor",1.8)],colors:[s1("Bay","#a5cbe8","#a8c6dd"),F0.porcelain,F0.obsidian]}),X1("pixel-8","Pixel 8",Qe,{names:["Pixel 8"],kin:{"Pixel 8a":"Pixel 8a","Pixel 7":"Pixel 7","Pixel 7a":"Pixel 7a"},colors:[s1("Hazel","#8b8f88","#9da197"),s1("Rose","#edccc3","#dfbcae"),F0.obsidian]}),X1("iphone-17-pro-max","iPhone 17 Pro Max",ta,{size:[78,163.4,8.75],r:14,window:{x:0,y:.625,w:64.6,h:109,r:11,center:!0},islands:[{x:0,y:22.8,w:75.6,h:41.6,r:12.9,up:3,mat:"body",center:!0,soft:1.9}],dots:[t0(66,12.6,2.7,"flash",3),t0(66,33,2.7,"lidar",3),t0(66,22.8,.7,"mic",3)],colors:[s1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),s1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),s1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),X1("iphone-17-pro","iPhone 17 Pro",ta,{colors:[s1("Cosmic Orange","#e2793f","#e07a43",{window:"#dd8656"}),s1("Deep Blue","#35425c","#3b4966",{window:"#3e4b66"}),s1("Silver","#dfe0e1","#d9dadb",{window:"#ebecec"})]}),X1("iphone-air","iPhone Air",L5,{size:[74.7,156.2,5.64],r:13.4,edge:1.3,polish:!0,layout:"left",bezel:1.3,islands:[{x:0,y:16,w:69.4,h:24,r:12,up:4,mat:"body",center:!0,soft:2.4,gloss:!0}],lenses:[k1(15.4,16,8.4,4)],dots:[t0(57.6,16,2.7,"flash",4),t0(50,16,.6,"mic",4)],colors:[s1("Sky Blue","#dbe7ef","#c9dae5"),s1("Light Gold","#f1e8d8","#e4d2b2"),s1("Cloud White","#f1f1ef","#dcdcda"),s1("Space Black","#26272a","#34353a")]}),X1("iphone-17","iPhone 17",ea,{size:[71.5,149.6,7.95],r:13.2,bezel:1.3,colors:[s1("Lavender","#ddd3ea","#cdc2dc"),s1("Mist Blue","#a9bdd6","#9db1ca"),s1("Sage","#b4c09b","#a5b18d"),s1("White","#f3f3f1","#dededc"),s1("Black","#2e3033","#3b3d41")]}),X1("iphone-16-pro-max","iPhone 16 Pro Max",x9,{size:[77.6,163,8.25],r:13.8,colors:[s1("Desert Titanium","#c9b29b","#bfa58c"),s1("Natural Titanium","#c2bcb2","#aea79c"),s1("White Titanium","#f0efec","#d6d5d1"),s1("Black Titanium","#3b3b3d","#4a4a4c")]}),X1("iphone-16-pro","iPhone 16 Pro",x9,{colors:[s1("Desert Titanium","#c9b29b","#bfa58c"),s1("Natural Titanium","#c2bcb2","#aea79c"),s1("White Titanium","#f0efec","#d6d5d1"),s1("Black Titanium","#3b3b3d","#4a4a4c")]}),X1("iphone-16","iPhone 16",ea,{colors:[s1("Ultramarine","#97a9f0","#8093e6"),s1("Teal","#a5d0cf","#8bbcbb"),s1("Pink","#f3b1da","#e698c8"),s1("White","#f5f5f3","#dfdfdd"),s1("Black","#3a3d40","#46494d")]}),X1("iphone-15-pro","iPhone 15 Pro",Pn,{colors:[s1("Natural Titanium","#a9a297","#9c958a"),s1("Blue Titanium","#3c4656","#4b5463"),s1("White Titanium","#eceae5","#d3d1cb"),s1("Black Titanium","#343536","#444546")]}),X1("iphone-15","iPhone 15",aa,{colors:[s1("Pink","#f3d9d9","#e8c8c8"),s1("Yellow","#f0ebc9","#e4deb6"),s1("Green","#d6e2d0","#c8d6c2"),s1("Blue","#d3e0e8","#c3d2dc"),s1("Black","#3a3d40","#484b4e")]}),X1("iphone-14","iPhone 14",aa,{size:[71.5,146.7,7.8],edge:.6,finish:"gloss",...Rn,colors:[s1("Blue","#a5bccf","#9ab0c3"),s1("Purple","#e2dbe8","#d5cddc"),s1("Midnight","#26303a","#36404b"),s1("Starlight","#f5f0e7","#e4ddd0"),s1("Red","#c8263a","#b72237")]}),X1("oneplus-13","OnePlus 13",ca,{codes:["CPH2649","CPH2653","CPH2655","PJZ110"],colors:[s1("Midnight Ocean","#27344f","#5d6677"),s1("Black Eclipse","#26262a","#3d3d42"),s1("Arctic Dawn","#e8ecef","#d2d7db")]}),X1("oneplus-12","OnePlus 12",ca,{codes:["CPH2573","CPH2581","CPH2583","PJD110"],size:[75.8,164.3,9.2],edge:2.4,polish:!0,islands:[{x:25.4,y:29,w:49,h:49,r:24.5,up:1.8,mat:"frame"},{x:25.4,y:29,w:44,h:44,r:22,up:2.2,mat:"glass"}],lenses:[k1(16.4,20.2,6.6,2.2,"black"),k1(34.6,20.2,6.6,2.2,"black"),k1(16.4,38,6.6,2.2,"black")],dots:[t0(34.6,38,3,"flash",2.2)],colors:[s1("Flowy Emerald","#3f6a5b","#6b8579"),s1("Silky Black","#2b2b2e","#46464a")]}),X1("xiaomi-15","Xiaomi 15",sa,{codes:["24129PN74"],colors:[s1("Black","#29292b","#414144"),s1("White","#ededeb","#d5d5d3"),s1("Green","#b9c9b5","#aebda9")]}),X1("xiaomi-14","Xiaomi 14",sa,{codes:["23127PN0C"],size:[71.5,152.8,8.2],colors:[s1("Jade Green","#a9bfb0","#a0b3a6"),s1("Black","#29292b","#414144"),s1("White","#ededeb","#d5d5d3")]}),X1("nothing-3a","Nothing Phone (3a)",Bn,{codes:["A059"],colors:[s1("White","#e4e6e7","#cfd1d3"),s1("Black","#2a2b2d","#3b3c3f"),s1("Blue","#8fa6bd","#8399ae")]}),X1("fairphone-6","Fairphone (Gen. 6)",ha,{names:["Fairphone (Gen. 6)","FP6"],colors:[s1("Forest Green","#4d5f50","#5b6c5e"),s1("Cloud White","#e9eae6","#d5d6d2"),s1("Horizon Black","#2c2e31","#3f4246")]}),X1("fairphone-5","Fairphone 5",In,{names:["FP5","Fairphone 5"],colors:[s1("Sky Blue","#a9c9dc","#a5b7c2"),s1("Matte Black","#2b2c2e","#4a4b4d")]}),X1("standaard","Standaardtelefoon",c2,{brand:"Standaard",size:[74,158,8],r:11,finish:"matte",bezel:1.8,islands:[{x:21,y:23,w:34,h:38,r:10,up:1.3,mat:"body",gloss:!0}],lenses:[k1(13,14,6.4,1.3),k1(13,32,6.4,1.3),k1(29.4,23,6.4,1.3)],dots:[t0(30,9.6,2,"flash",1.3)],colors:[s1("Leisteen","#5b6670","#76818b"),s1("Zand","#dfd6c6","#cfc5b3"),s1("Klei","#c9785c","#bd7159"),s1("Inkt","#26292e","#3a3e45")]})],k3="standaard",L9=c=>A4.find(t=>t.id===c)||A4.find(t=>t.id===k3),k7=c=>String(c||"").toLowerCase().replace(/^(samsung|google|apple|xiaomi|oneplus|nothing|fairphone)\s+/,"").replace(/\s+5g$/,"").trim();function oa(c){if(!c)return null;let t=String(c.model||"").trim(),e=t.toUpperCase(),a=A4.filter(i=>i.id!==k3),s=a.find(i=>{var l;return(l=i.codes)==null?void 0:l.some(r=>e.startsWith(r))});if(s)return{phone:s,name:s.name,exact:!0};for(let i of[t,c.marketName,c.deviceName]){let l=k7(i);if(!l)continue;let r=a.find(h=>[h.name,...h.names||[]].some(n=>k7(n)===l));if(r)return{phone:r,name:r.name,exact:!0}}for(let i of a)for(let[l,r]of Object.entries(i.kin||{}))if(e.startsWith("SM-")?e.startsWith(l):k7(t)===k7(l))return{phone:i,name:r,exact:!1};return null}var S9=(c,t)=>{try{return JSON.parse(c)??t}catch{return t}};function ua(c){return{live:!0,device:()=>S9(c.device(),{}),sample:()=>S9(c.sample(),null),history:()=>S9(c.history(),[]),copy:t=>(c.copy(t),Promise.resolve())}}var T7=[{id:"rest",name:"In rust",battery:{temp:28.6,level:78,charging:!1},load:.12,brightness:.35,headroom:.42,thermalStatus:0},{id:"game",name:"Gamen",battery:{temp:39.4,level:54,charging:!1},load:.94,brightness:.9,headroom:.96,thermalStatus:1},{id:"charge",name:"Snelladen",battery:{temp:37.2,level:41,charging:!0,current:5200,volt:4.2},load:.22,brightness:.3,headroom:.66,thermalStatus:0},{id:"sun",name:"In de zon",battery:{temp:45.3,level:66,charging:!1},load:.6,brightness:1,headroom:1.12,thermalStatus:3}];function ma(){let c=T7[0],t=[],e=Date.now()/1e3;for(let a=e-7*86400;a<=e;a+=a>e-3600?60:900){let s=new Date(a*1e3),i=s.getHours()+s.getMinutes()/60,l=s.getDate(),r=(n,o,u)=>u*Math.exp(-((i-n)**2)/o),h=Math.sin(a/1700)*.5+Math.sin(a/610+l)*.35;t.push([Math.round(a),26.4+r(8.3,.7,4.5)+r(13,2.5,3)+r(20.4,2.2,7+l%3*2.4)+r(23.4,.5,5)+h])}return{live:!1,device:()=>({}),set scene(a){c=T7.find(s=>s.id===a)||c},get scene(){return c.id},sample(){let a=Date.now()/1e3;return{...c,battery:{...c.battery,temp:c.battery.temp+Math.sin(a/7)*.15},load:Math.min(1,Math.max(.03,c.load+Math.sin(a/3)*.05))}},history:()=>t,copy:a=>navigator.clipboard.writeText(a)}}var pa=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:1,maximumFractionDigits:1}),F7=c=>new Date(c*1e3).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),ga=c=>new Date(c*1e3).toLocaleDateString("nl-NL",{weekday:"short"});function Nn(c,t,e,a){let s=(e-t)/a,i=[];for(let[l,r]of c){if(l<t||l>e||!Number.isFinite(r))continue;let h=Math.min(a-1,Math.floor((l-t)/s)),n=i[i.length-1];n&&n.i===h?(n.sum+=r,n.n++,n.t+=(l-n.t)/n.n):i.push({i:h,t:l,sum:r,n:1})}return i.map(l=>({t:l.t,v:l.sum/l.n}))}function va(c,t){let e=c.filter(([l,r])=>l>=t&&Number.isFinite(r));if(!e.length)return null;let a=0,s=0;e.forEach(([l,r],h)=>{var o;let n=Math.min(1800,Math.max(1,(((o=e[h+1])==null?void 0:o[0])??l+60)-l));a+=r*n,s+=n});let i=e.map(l=>l[1]);return{min:Math.min(...i),max:Math.max(...i),avg:a/s,count:e.length}}function da(c,t,e,a){let s=Date.now()/1e3,i=s-e*3600,l=Nn(t,i,s,e===1?60:e===24?96:168);if(l.length<2){c.innerHTML='<p class="empty">Nog te weinig metingen voor deze periode. Graadje meet elk kwartier, ook als de app dicht is.</p>';return}let r=c.clientWidth,h=c.clientHeight,n=34,o=8,u=14,p=26,v=Math.floor((Math.min(...l.map(F=>F.v))-1.5)/5)*5,d=Math.ceil((Math.max(...l.map(F=>F.v))+1.5)/5)*5;d-v<10&&(d=v+10);let f=F=>n+(F-i)/(s-i)*(r-n-o),g=F=>u+(1-(F-v)/(d-v))*(h-u-p),m=Math.max(e*3600/24,2700),L="";l.forEach((F,U)=>{L+=`${U&&F.t-l[U-1].t<m?"L":"M"}${f(F.t).toFixed(1)} ${g(F.v).toFixed(1)}`});let M="";for(let F=v;F<=d;F+=d-v>20?10:5)M+=`<line class="grid" x1="${n}" x2="${r-o}" y1="${g(F)}" y2="${g(F)}"/><text x="0" y="${g(F)+4.5}">${F}°</text>`;for(let[F,U]of a)F>v&&F<d&&(M+=`<line class="limit" x1="${n}" x2="${r-o}" y1="${g(F)}" y2="${g(F)}"/><text x="${r-o}" y="${g(F)-5}" text-anchor="end">${U}</text>`);let z=[];if(e===168){let F=new Date(i*1e3);for(F.setHours(12,0,0,0);F/1e3<s;F.setDate(F.getDate()+1))F/1e3>i&&z.push([F/1e3,ga(F/1e3)])}else{let F=e===1?900:21600,U=new Date(i*1e3);U.setMinutes(0,0,0),e===24&&U.setHours(0);for(let X=U/1e3;X<s;X+=F)X>i&&z.push([X,F7(X)])}let _=z.filter(([F])=>f(F)>n+16&&f(F)<r-o-14).map(([F,U])=>`<text x="${f(F)}" y="${h-4}" text-anchor="middle">${U}</text>`).join(""),S=l[l.length-1];c.innerHTML=`<svg role="img" aria-label="Batterijtemperatuur, nu ${pa.format(S.v)} graden">${M}${_}<path class="data" d="${L}"/><circle class="dot" r="5" cx="${f(S.t)}" cy="${g(S.v)}"/><g class="hover" visibility="hidden"><line class="cross" y1="${u}" y2="${h-p}"/><circle class="dot" r="5"/></g></svg><div class="tip" hidden></div>`;let k=c.querySelector(".tip"),Z=c.querySelector(".hover"),[w,C]=Z.children,D=F=>{let U=F.clientX-c.getBoundingClientRect().left,X=l.reduce((a1,J)=>Math.abs(f(J.t)-U)<Math.abs(f(a1.t)-U)?J:a1);w.setAttribute("x1",f(X.t)),w.setAttribute("x2",f(X.t)),C.setAttribute("cx",f(X.t)),C.setAttribute("cy",g(X.v)),Z.setAttribute("visibility","visible"),k.hidden=!1,k.textContent=`${pa.format(X.v)}° om ${e===168?`${ga(X.t)} `:""}${F7(X.t)}`,k.style.transform=`translateX(${Math.min(r-k.offsetWidth,Math.max(0,f(X.t)-k.offsetWidth/2))}px)`};c.onpointermove=c.onpointerdown=D,c.onpointerleave=()=>{Z.setAttribute("visibility","hidden"),k.hidden=!0}}function fa(c,t){let e=Date.now()/1e3,a=t===1?600:t===24?7200:86400,s=new Map;for(let[i,l]of c){if(i<e-t*3600||!Number.isFinite(l))continue;let r=new Date(i*1e3);t===168?r.setHours(0,0,0,0):t===24?r.setHours(r.getHours()-r.getHours()%2,0,0,0):r.setMinutes(r.getMinutes()-r.getMinutes()%10,0,0);let h=r/1e3;s.has(h)||s.set(h,[]),s.get(h).push(l)}return[...s].reverse().map(([i,l])=>[t===168?new Date(i*1e3).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"short"}):`${F7(i)} tot ${F7(i+a)}`,Math.min(...l),l.reduce((r,h)=>r+h)/l.length,Math.max(...l)])}var Y1=c=>document.getElementById(c),I1=(c,t={},...e)=>{let a=Object.assign(document.createElement(c),t);return a.append(...e),a},La=matchMedia("(prefers-reduced-motion: reduce)").matches,za=window.GraadjeNative,P0=za?ua(za):ma(),Sa="graadje",b0={phone:null,color:{},view:"inside",range:24};try{b0={...b0,...JSON.parse(localStorage.getItem(Sa))}}catch{}var _5=()=>{try{localStorage.setItem(Sa,JSON.stringify(b0))}catch{}},T3=P0.device(),g2=oa(T3),V9=()=>{if(g2)return g2.name;if(T3.marketName)return T3.marketName;let c=T3.manufacturer?T3.manufacturer[0].toUpperCase()+T3.manufacturer.slice(1):"",t=T3.model||"";return t.toLowerCase().startsWith(c.toLowerCase())?t:`${c} ${t}`.trim()};function On(){if(b0.phone){let t=L9(b0.phone);return{phone:t,name:t.name,note:""}}if(g2)return{phone:g2.phone,name:g2.name,note:g2.exact?"":`Getoond als ${g2.phone.name}`};let c=L9(k3);return{phone:c,name:V9()||c.name,note:V9()?"Getoond als standaardtelefoon":"Tik om je eigen model te kiezen"}}var e0=null,v2=null,n3=null,E9=Y1("stage");try{e0=new V7(Y1("phone"),{reducedMotion:La,onFrame:D7,onPick:c=>H5(c===n3?null:c)})}catch{Y1("phone").remove(),E9.append(I1("img",{id:"photo",alt:""}))}var Z9={};for(let c of r3){let t=document.createElementNS("http://www.w3.org/2000/svg","g");t.innerHTML='<path/><circle r="5"/>',Y1("lines").append(t);let e=I1("b"),a=I1("button",{onclick:()=>H5(n3===c.id?null:c.id)},e,I1("span",{textContent:c.name}));Y1("labels").append(a),Z9[c.id]={g:t,path:t.firstChild,dot:t.lastChild,b:a,value:e}}var k9=null,T9=!1;function Un(){if(!(e0!=null&&e0.phone))return;let c=e0.phone.anchors,t=s=>s==="display"?-e0.phone.size.H*.04:c[s].y,e=(s,i)=>t(i)-t(s),a=r3.map(s=>s.id).filter(s=>["camera","battery","port"].includes(s)||s!=="display"&&c[s].x<-2);k9={left:a.sort(e),right:r3.map(s=>s.id).filter(s=>!a.includes(s)).sort(e)}}function D7(){if(!T9||!k9||!e0)return;let c=E9.clientWidth,t=E9.clientHeight,e=innerWidth>=900,a=e?110:88,s=Math.max(e?24:10,c/2-300),i=e0.backness>.12,l=e0.backness<-.12,r=b0.view!=="outside";for(let[h,n]of Object.entries(k9)){let o=n.map(d=>({id:d,at:e0.where(d,h==="left"?-1:1)})),u=Math.min(50,(t-40)/n.length),p=o.map(d=>d.at.y);for(let d=1;d<p.length;d++)p[d]=Math.max(p[d],p[d-1]+u);let v=p[p.length-1]-(t-24);if(v>0){p[p.length-1]-=v;for(let d=p.length-2;d>=0;d--)p[d]=Math.min(p[d],p[d+1]-u)}o.forEach(({id:d,at:f},g)=>{let m=Z9[d],L=Math.max(22,p[g]),M=r&&(d==="display"?i||l:i);m.b.classList.toggle("off",!M),m.g.classList.toggle("off",!M),m.b.tabIndex=M?0:-1,m.b.classList.toggle("r",h==="right");let z=h==="left"?s:c-s-a;m.b.style.transform=`translate(${z}px, ${L}px)`;let _=h==="left"?z+Ma(m)+7:z+a-Ma(m)-7,S=h==="left"?Math.min(_+14,f.x):Math.max(_-14,f.x);m.path.setAttribute("d",`M${_} ${L}L${S} ${L}L${f.x} ${f.y}`),m.dot.setAttribute("cx",f.x),m.dot.setAttribute("cy",f.y)})}}var S5={},Ma=c=>{let t=`${c.value.textContent}|${c.b.lastChild.textContent}|${innerWidth>=900}`;return S5[t]??(S5[t]=Math.max(Gn(c.value),c.b.lastChild.getBoundingClientRect().width))};function Gn(c){let t=document.createRange();return t.selectNodeContents(c),t.getBoundingClientRect().width}function R7(){let{phone:c,name:t,note:e}=On();Y1("model-name").textContent=t,Y1("model-note").textContent=[e,P0.live?"":"Voorbeeldwaarden"].filter(Boolean).slice(-1)[0]||"";let a=Math.min(b0.color[c.id]||0,c.colors.length-1);e0?(e0.setPhone(c,c.colors[a]),Un()):Y1("photo").src=`thumbs/${c.id}.webp`,Y1("swatches").replaceChildren(...c.colors.map((s,i)=>{let l=I1("button",{title:s.name,onclick:()=>{b0.color[c.id]=i,_5(),R7()}},I1("i"));return l.setAttribute("role","radio"),l.setAttribute("aria-label",s.name),l.setAttribute("aria-checked",i===a),l.firstChild.style.background=s.back,l}))}function F3(c){for(let t of Y1("views").children)t.setAttribute("aria-checked",t.dataset.view===b0.view);if(Y1("swatches").hidden=b0.view!=="outside"||!e0,e0){let t=b0.view==="outside"?0:innerWidth>=900?120:76;e0.labelRoom!==t&&(e0.labelRoom=t,e0.resize()),e0.setView(b0.view,c)}D9()}var D9=()=>Y1("flip").setAttribute("aria-label",!e0||e0.facingBack()?"Voorkant tonen":"Achterkant tonen"),_a={};for(let c of r3){let t=I1("small"),e=I1("em"),a=I1("i"),s=I1("button",{onclick:()=>{H5(n3===c.id?null:c.id)}},I1("span",{},I1("b",{textContent:c.name}),t),e,I1("span",{className:"track"},a),I1("p",{textContent:`${c.what} Warm vanaf ${c.warm}°, te heet vanaf ${c.hot}°.`}));s.setAttribute("aria-pressed","false"),Y1("parts").append(I1("li",{},s)),_a[c.id]={b:s,how:t,temp:e,bar:a}}var _9=c=>c.measured?`${w4(c.temp)}°`:`±${w4(c.temp,!1)}°`;function P7(){if(!v2){Y1("big-temp").textContent="–",Y1("big-part").textContent="Geen meting",Y1("big-state").textContent="",Y1("big-why").textContent="Deze telefoon geeft op dit moment geen batterijtemperatuur door.";return}let c=Je(v2);document.body.dataset.state=c.state.id;let t=v2.find(a=>a.id===n3)||(c.level>=.6?c:v2[0]);Y1("big-temp").replaceChildren(...t.measured?[]:[I1("i",{textContent:"±"})],`${w4(t.temp,t.measured)}°`),Y1("big-part").textContent=t.name,Y1("big-state").textContent=`${t.state.name}, ${t.measured?"gemeten":"geschat"}`,Y1("big-why").textContent=t.what;for(let a of v2){let s=Z9[a.id],i=_a[a.id];s.value.textContent=_9(a),s.dot.setAttribute("fill",f9(a.level)),s.b.setAttribute("aria-label",`${a.name}, ${_9(a)}, ${a.state.name}`);for(let l of[s.b,s.g])l.classList.toggle("on",a.id===n3);i.how.textContent=a.measured?"gemeten":"geschat",i.temp.replaceChildren(I1("small",{textContent:a.state.name}),_9(a)),i.bar.style.width=`${Math.max(3,a.level*100)}%`,i.bar.style.backgroundColor=f9(a.level),i.b.setAttribute("aria-pressed",a.id===n3)}}function H5(c){n3=c,e0&&(c&&c!=="display"&&!e0.facingBack()&&e0.face("back"),e0.select(c),D9()),P7(),e0&&D7()}var qn=["Geen beperking","Licht afgeremd","Matig afgeremd","Sterk afgeremd","Kritiek","Noodstand","Schakelt uit"];function Wn(c){let t=(c==null?void 0:c.load)??z9(c==null?void 0:c.cores),e=(c==null?void 0:c.battery)||{},a=e.charging&&e.current&&e.volt?Math.abs(e.current/1e3)*e.volt:null,s=[["Batterij",e.level>=0?`${e.level}%${e.charging?", laadt op":""}`:"Onbekend"],["Laadvermogen",e.charging?a?`${Math.round(a)} watt`:"Onbekend":"Niet aan de lader"],["Drukte processor",t==null?"Afgeschermd":`${Math.round(t*100)}%`],["Ingreep door Android",(c==null?void 0:c.thermalStatus)>=0?qn[c.thermalStatus]:"Onbekend"]];Y1("facts").replaceChildren(...s.map(([i,l])=>I1("div",{},I1("dt",{textContent:i}),I1("dd",{textContent:l}))))}function Z7(){let c=P0.history(),t=b0.range;for(let i of Y1("ranges").children)i.setAttribute("aria-checked",+i.dataset.range===t);let e=va(c,Date.now()/1e3-t*3600),a=Xe("battery");Y1("stats").replaceChildren(...[["Laagst",e==null?void 0:e.min],["Gemiddeld",e==null?void 0:e.avg],["Hoogst",e==null?void 0:e.max]].map(([i,l])=>I1("div",{},I1("dt",{textContent:i}),I1("dd",{textContent:l===void 0?"–":`${w4(l)}°`})))),da(Y1("chart"),c,t,[[a.warm,"warm"],[a.hot,"te heet"]]);let s=I1("tr");for(let i of["Periode","Laagst","Gemiddeld","Hoogst"])s.append(I1("th",{textContent:i}));Y1("table").replaceChildren(I1("thead",{},s),I1("tbody",{},...fa(c,t).map(i=>I1("tr",{},...i.map((l,r)=>I1("td",{textContent:r?`${w4(l)}°`:l}))))))}var ba="adb shell pm grant nl.graadje.app android.permission.DUMP",xa="";function jn(c){let t=(v2==null?void 0:v2.filter(s=>s.measured).length)??0,e=`${t}${c==null?void 0:c.precise}`;if(e===xa)return;xa=e;let a=[I1("h2",{textContent:P0.live?`${t} van de ${r3.length} onderdelen gemeten`:"Gemeten of geschat"})];if(a.push(I1("p",{textContent:"Android geeft elke app de echte temperatuur van de batterij. De rest houden de meeste fabrikanten afgeschermd. Die onderdelen schat Graadje uit de batterij, de drukte van de processor, het laden en de helderheid. Een schatting herken je aan ±."})),P0.live&&!(c!=null&&c.precise)){let s=I1("button",{textContent:"Kopieer",onclick:()=>P0.copy(ba).then(()=>{s.textContent="Gekopieerd",setTimeout(()=>{s.textContent="Kopieer"},1800)}).catch(()=>{})});a.push(I1("p",{textContent:"Wil je meer echte metingen? Geef Graadje dan eenmalig toegang vanaf een computer. Zet USB-foutopsporing aan, sluit je telefoon aan en voer dit uit:"}),I1("div",{className:"code"},I1("code",{textContent:ba}),s),I1("p",{textContent:"Open Graadje daarna opnieuw. Welke onderdelen erbij komen, verschilt per fabrikant."}))}P0.live&&(c!=null&&c.precise)&&a.push(I1("p",{textContent:"Uitgebreid meten staat aan. Graadje toont alle sensoren die jouw fabrikant doorgeeft."})),P0.live||a.push(I1("p",{textContent:"Een iPhone geeft geen enkele app temperaturen in graden. Je kunt iPhones hier wel bekijken, maar niet meten."})),a.push(I1("p",{textContent:"De plek van de onderdelen binnenin is bij benadering getekend."})),Y1("how").replaceChildren(...a)}var G2=Y1("picker"),wa=c=>I1("img",{src:`thumbs/${c}.webp`,alt:"",loading:"lazy",width:78,height:120});function H9(c){b0.phone=c,_5(),G2.close(),R7(),F3(!0),P7()}function Ha(){let c=Y1("search").value.trim().toLowerCase(),t=[];if(P0.live&&!c){let a=I1("button",{className:"mine",onclick:()=>H9(null)},wa((g2==null?void 0:g2.phone.id)||k3),I1("span",{},I1("b",{textContent:V9()||"Deze telefoon"}),I1("small",{textContent:g2?"Automatisch herkend":"Staat nog niet in de lijst, dus getoond als standaardtelefoon"})));a.setAttribute("aria-pressed",!b0.phone),t.push(a)}let e=[...new Set(A4.map(a=>a.brand))];for(let a of e){let s=A4.filter(i=>i.brand===a&&`${i.brand} ${i.name}`.toLowerCase().includes(c));s.length&&t.push(I1("h3",{textContent:a==="Standaard"?"Staat je telefoon er niet bij?":a}),I1("div",{className:"grid"},...s.map(i=>{let l=I1("button",{onclick:()=>H9(i.id)},wa(i.id),I1("span",{textContent:i.name}));return l.setAttribute("aria-pressed",b0.phone?b0.phone===i.id:!P0.live&&i.id===k3),l})))}t.length||t.push(I1("p",{className:"none"},"Niets gevonden. ",I1("button",{textContent:"Gebruik de standaardtelefoon",style:"text-decoration:underline;min-height:44px",onclick:()=>H9(k3)}))),Y1("phones").replaceChildren(...t)}Y1("open-picker").onclick=()=>{Y1("search").value="",Ha(),G2.showModal(),G2.scrollTop=0};Y1("close-picker").onclick=()=>G2.close();G2.addEventListener("click",c=>c.target===G2&&G2.close());Y1("search").oninput=Ha;window.graadjeBack=()=>G2.open?(G2.close(),!0):n3?(H5(null),!0):!1;Y1("views").onclick=c=>{var e;let t=(e=c.target.dataset)==null?void 0:e.view;t&&(b0.view=t,_5(),t==="outside"&&H5(null),F3(),P7())};Y1("ranges").onclick=c=>{var e;let t=(e=c.target.dataset)==null?void 0:e.range;t&&(b0.range=+t,_5(),Z7())};Y1("flip").onclick=()=>{e0&&(e0.facingBack()&&b0.view==="inside"&&(b0.view="heat",_5(),F3()),e0.flip(),D9())};for(let c of document.querySelectorAll("[role=radiogroup]"))c.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!e)return;let a=[...c.children],s=a[(a.indexOf(document.activeElement)+e+a.length)%a.length];t.preventDefault(),s.focus(),s.click()});if(!P0.live){Y1("demo").hidden=!1;let c=()=>Y1("scenes").replaceChildren(...T7.map(t=>{let e=I1("button",{textContent:t.name,onclick:()=>{P0.scene=t.id,c(),F9()}});return e.setAttribute("role","radio"),e.setAttribute("aria-checked",t.id===P0.scene),e}));P0.scene="game",c()}var ya=0,Xn=0;function F9(){let c=P0.sample();v2=Ke(c),v2&&e0&&e0.setHeat(v2),P7(),Wn(c),jn(c),e0&&D7()}function Va(){clearInterval(ya),!document.hidden&&(F9(),Z7(),ya=setInterval(()=>{F9(),++Xn%20===0&&Z7()},3e3))}document.addEventListener("visibilitychange",Va);new ResizeObserver(()=>Z7()).observe(Y1("chart"));R7();var Ca=b0.view;if(e0&&!La&&Ca==="inside"){e0.labelRoom=innerWidth>=900?120:76,e0.resize(),e0.setView("outside",!0);for(let c of Y1("views").children)c.setAttribute("aria-checked",c.dataset.view===Ca);setTimeout(()=>{T9=!0,F3()},850)}else T9=!0,F3(!0);Va();var Aa;(Aa=document.fonts)==null||Aa.ready.then(()=>{for(let c in S5)delete S5[c];R7(),F3(),e0&&D7()});addEventListener("resize",()=>{F3()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
