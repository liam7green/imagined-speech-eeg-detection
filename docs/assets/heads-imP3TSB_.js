import{r as Dr}from"./index-B_mZuIrC.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ur="170",Ba=0,es=1,za=2,ta=1,Ha=2,Kt=3,mn=0,vt=1,Zt=2,dn=0,Kn=1,_0=2,ts=3,ns=4,Va=5,An=100,Ga=101,ka=102,Wa=103,Xa=104,qa=200,Ya=201,Ka=202,Za=203,Gi=204,ki=205,$a=206,ja=207,Ja=208,Qa=209,eo=210,to=211,no=212,io=213,ro=214,Wi=0,Xi=1,qi=2,jn=3,Yi=4,Ki=5,Zi=6,$i=7,na=0,so=1,ao=2,pn=0,oo=1,lo=2,co=3,uo=4,ho=5,fo=6,po=7,ia=300,Jn=301,Qn=302,ji=303,Ji=304,ai=306,Qi=1e3,Rn=1001,er=1002,It=1003,mo=1004,b0=1005,zt=1006,fi=1007,wn=1008,en=1009,ra=1010,sa=1011,g0=1012,Ir=1013,Pn=1014,$t=1015,v0=1016,Nr=1017,Fr=1018,e0=1020,aa=35902,oa=1021,la=1022,Ut=1023,ca=1024,ua=1025,Zn=1026,t0=1027,ha=1028,Or=1029,fa=1030,Br=1031,zr=1033,Z0=33776,$0=33777,j0=33778,J0=33779,tr=35840,nr=35841,ir=35842,rr=35843,sr=36196,ar=37492,or=37496,lr=37808,cr=37809,ur=37810,hr=37811,fr=37812,dr=37813,pr=37814,mr=37815,_r=37816,gr=37817,vr=37818,xr=37819,Mr=37820,Sr=37821,Q0=36492,Er=36494,yr=36495,da=36283,Tr=36284,Ar=36285,br=36286,_o=3200,go=3201,vo=0,xo=1,hn="",bt="srgb",i0="srgb-linear",oi="linear",Ke="srgb",Un=7680,is=519,Mo=512,So=513,Eo=514,pa=515,yo=516,To=517,Ao=518,bo=519,rs=35044,Ro=35048,ss="300 es",jt=2e3,ti=2001;class r0{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],di=Math.PI/180,Rr=180/Math.PI;function x0(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ut[i&255]+ut[i>>8&255]+ut[i>>16&255]+ut[i>>24&255]+"-"+ut[e&255]+ut[e>>8&255]+"-"+ut[e>>16&15|64]+ut[e>>24&255]+"-"+ut[t&63|128]+ut[t>>8&255]+"-"+ut[t>>16&255]+ut[t>>24&255]+ut[n&255]+ut[n>>8&255]+ut[n>>16&255]+ut[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function wo(i,e){return(i%e+e)%e}function pi(i,e,t){return(1-t)*i+t*e}function l0(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Le{constructor(e,t,n,r,s,a,o,l,c){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],M=r[0],p=r[3],h=r[6],A=r[1],T=r[4],E=r[7],N=r[2],C=r[5],b=r[8];return s[0]=a*M+o*A+l*N,s[3]=a*p+o*T+l*C,s[6]=a*h+o*E+l*b,s[1]=c*M+u*A+d*N,s[4]=c*p+u*T+d*C,s[7]=c*h+u*E+d*b,s[2]=f*M+m*A+g*N,s[5]=f*p+m*T+g*C,s[8]=f*h+m*E+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,m=c*s-a*l,g=t*d+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(r*c-u*n)*M,e[2]=(o*n-r*a)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=m*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mi.makeScale(e,t)),this}rotate(e){return this.premultiply(mi.makeRotation(-e)),this}translate(e,t){return this.premultiply(mi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mi=new Le;function ma(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ni(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Co(){const i=ni("canvas");return i.style.display="block",i}const as={};function d0(i){i in as||(as[i]=!0,console.warn(i))}function Po(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Lo(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Do(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const He={enabled:!0,workingColorSpace:i0,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ke&&(i.r=Qt(i.r),i.g=Qt(i.g),i.b=Qt(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ke&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hn?oi:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $n(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const os=[.64,.33,.3,.6,.15,.06],ls=[.2126,.7152,.0722],cs=[.3127,.329],us=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hs=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[i0]:{primaries:os,whitePoint:cs,transfer:oi,toXYZ:us,fromXYZ:hs,luminanceCoefficients:ls,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:os,whitePoint:cs,transfer:Ke,toXYZ:us,fromXYZ:hs,luminanceCoefficients:ls,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});let In;class Uo{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{In===void 0&&(In=ni("canvas")),In.width=e.width,In.height=e.height;const n=In.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=In}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ni("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qt(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qt(t[n]/255)*255):t[n]=Qt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Io=0;class _a{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Io++}),this.uuid=x0(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(_i(r[a].image)):s.push(_i(r[a]))}else s=_i(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function _i(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let No=0;class xt extends r0{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,n=Rn,r=Rn,s=zt,a=wn,o=Ut,l=en,c=xt.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:No++}),this.uuid=x0(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ia)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=ia;xt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,r=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],M=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,E=(m+1)/2,N=(h+1)/2,C=(u+f)/4,b=(d+M)/4,w=(g+p)/4;return T>E&&T>N?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=C/n,s=b/n):E>N?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=C/r,s=w/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=b/s,r=w/s),this.set(n,r,s,t),this}let A=Math.sqrt((p-g)*(p-g)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(d-M)/A,this.z=(f-u)/A,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fo extends r0{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new xt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new _a(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ga extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Oo extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class M0{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const f=s[a+0],m=s[a+1],g=s[a+2],M=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=M;return}if(d!==M||l!==f||c!==m||u!==g){let p=1-o;const h=l*f+c*m+u*g+d*M,A=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){const N=Math.sqrt(T),C=Math.atan2(N,h*A);p=Math.sin(p*C)/N,o=Math.sin(o*C)/N}const E=o*A;if(l=l*p+f*E,c=c*p+m*E,u=u*p+g*E,d=d*p+M*E,p===1-o){const N=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=N,c*=N,u*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*m-c*f,e[t+1]=l*g+u*f+c*d-o*m,e[t+2]=c*g+u*m+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),f=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fs.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gi.copy(this).projectOnVector(e),this.sub(gi)}reflect(e){return this.sub(gi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gi=new I,fs=new M0;class S0{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ct.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ct.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ct.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ct):Ct.fromBufferAttribute(s,a),Ct.applyMatrix4(e.matrixWorld),this.expandByPoint(Ct);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),R0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),R0.copy(n.boundingBox)),R0.applyMatrix4(e.matrixWorld),this.union(R0)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ct),Ct.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(c0),w0.subVectors(this.max,c0),Nn.subVectors(e.a,c0),Fn.subVectors(e.b,c0),On.subVectors(e.c,c0),sn.subVectors(Fn,Nn),an.subVectors(On,Fn),gn.subVectors(Nn,On);let t=[0,-sn.z,sn.y,0,-an.z,an.y,0,-gn.z,gn.y,sn.z,0,-sn.x,an.z,0,-an.x,gn.z,0,-gn.x,-sn.y,sn.x,0,-an.y,an.x,0,-gn.y,gn.x,0];return!vi(t,Nn,Fn,On,w0)||(t=[1,0,0,0,1,0,0,0,1],!vi(t,Nn,Fn,On,w0))?!1:(C0.crossVectors(sn,an),t=[C0.x,C0.y,C0.z],vi(t,Nn,Fn,On,w0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ct).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ct).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const kt=[new I,new I,new I,new I,new I,new I,new I,new I],Ct=new I,R0=new S0,Nn=new I,Fn=new I,On=new I,sn=new I,an=new I,gn=new I,c0=new I,w0=new I,C0=new I,vn=new I;function vi(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){vn.fromArray(i,s);const o=r.x*Math.abs(vn.x)+r.y*Math.abs(vn.y)+r.z*Math.abs(vn.z),l=e.dot(vn),c=t.dot(vn),u=n.dot(vn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Bo=new S0,u0=new I,xi=new I;class li{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bo.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;u0.subVectors(e,this.center);const t=u0.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(u0,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(u0.copy(e.center).add(xi)),this.expandByPoint(u0.copy(e.center).sub(xi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wt=new I,Mi=new I,P0=new I,on=new I,Si=new I,L0=new I,Ei=new I;class va{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wt.copy(this.origin).addScaledVector(this.direction,t),Wt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mi.copy(e).add(t).multiplyScalar(.5),P0.copy(t).sub(e).normalize(),on.copy(this.origin).sub(Mi);const s=e.distanceTo(t)*.5,a=-this.direction.dot(P0),o=on.dot(this.direction),l=-on.dot(P0),c=on.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const M=1/u;d*=M,f*=M,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mi).addScaledVector(P0,f),m}intersectSphere(e,t){Wt.subVectors(e.center,this.origin);const n=Wt.dot(this.direction),r=Wt.dot(Wt)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wt)!==null}intersectTriangle(e,t,n,r,s){Si.subVectors(t,e),L0.subVectors(n,e),Ei.crossVectors(Si,L0);let a=this.direction.dot(Ei),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;on.subVectors(this.origin,e);const l=o*this.direction.dot(L0.crossVectors(on,L0));if(l<0)return null;const c=o*this.direction.dot(Si.cross(on));if(c<0||l+c>a)return null;const u=-o*on.dot(Ei);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,r,s,a,o,l,c,u,d,f,m,g,M,p){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,f,m,g,M,p)}set(e,t,n,r,s,a,o,l,c,u,d,f,m,g,M,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=M,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Bn.setFromMatrixColumn(e,0).length(),s=1/Bn.setFromMatrixColumn(e,1).length(),a=1/Bn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,M=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=c*u,M=c*d;t[0]=f+M*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=c*u,M=c*d;t[0]=f-M*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,M=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+M,t[1]=l*d,t[5]=M*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=f-M*d}else if(e.order==="XZY"){const f=a*l,m=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+M,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zo,e,Ho)}lookAt(e,t,n){const r=this.elements;return Et.subVectors(e,t),Et.lengthSq()===0&&(Et.z=1),Et.normalize(),ln.crossVectors(n,Et),ln.lengthSq()===0&&(Math.abs(n.z)===1?Et.x+=1e-4:Et.z+=1e-4,Et.normalize(),ln.crossVectors(n,Et)),ln.normalize(),D0.crossVectors(Et,ln),r[0]=ln.x,r[4]=D0.x,r[8]=Et.x,r[1]=ln.y,r[5]=D0.y,r[9]=Et.y,r[2]=ln.z,r[6]=D0.z,r[10]=Et.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],M=n[6],p=n[10],h=n[14],A=n[3],T=n[7],E=n[11],N=n[15],C=r[0],b=r[4],w=r[8],S=r[12],v=r[1],R=r[5],H=r[9],O=r[13],G=r[2],Z=r[6],W=r[10],J=r[14],V=r[3],re=r[7],se=r[11],me=r[15];return s[0]=a*C+o*v+l*G+c*V,s[4]=a*b+o*R+l*Z+c*re,s[8]=a*w+o*H+l*W+c*se,s[12]=a*S+o*O+l*J+c*me,s[1]=u*C+d*v+f*G+m*V,s[5]=u*b+d*R+f*Z+m*re,s[9]=u*w+d*H+f*W+m*se,s[13]=u*S+d*O+f*J+m*me,s[2]=g*C+M*v+p*G+h*V,s[6]=g*b+M*R+p*Z+h*re,s[10]=g*w+M*H+p*W+h*se,s[14]=g*S+M*O+p*J+h*me,s[3]=A*C+T*v+E*G+N*V,s[7]=A*b+T*R+E*Z+N*re,s[11]=A*w+T*H+E*W+N*se,s[15]=A*S+T*O+E*J+N*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],M=e[7],p=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*o*f+n*c*f+r*o*m-n*l*m)+M*(+t*l*m-t*c*f+s*a*f-r*a*m+r*c*u-s*l*u)+p*(+t*c*d-t*o*m-s*a*d+n*a*m+s*o*u-n*c*u)+h*(-r*o*u-t*l*d+t*o*f+r*a*d-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],M=e[13],p=e[14],h=e[15],A=d*p*c-M*f*c+M*l*m-o*p*m-d*l*h+o*f*h,T=g*f*c-u*p*c-g*l*m+a*p*m+u*l*h-a*f*h,E=u*M*c-g*d*c+g*o*m-a*M*m-u*o*h+a*d*h,N=g*d*l-u*M*l-g*o*f+a*M*f+u*o*p-a*d*p,C=t*A+n*T+r*E+s*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/C;return e[0]=A*b,e[1]=(M*f*s-d*p*s-M*r*m+n*p*m+d*r*h-n*f*h)*b,e[2]=(o*p*s-M*l*s+M*r*c-n*p*c-o*r*h+n*l*h)*b,e[3]=(d*l*s-o*f*s-d*r*c+n*f*c+o*r*m-n*l*m)*b,e[4]=T*b,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*h+t*f*h)*b,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*h-t*l*h)*b,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*m+t*l*m)*b,e[8]=E*b,e[9]=(g*d*s-u*M*s-g*n*m+t*M*m+u*n*h-t*d*h)*b,e[10]=(a*M*s-g*o*s+g*n*c-t*M*c-a*n*h+t*o*h)*b,e[11]=(u*o*s-a*d*s-u*n*c+t*d*c+a*n*m-t*o*m)*b,e[12]=N*b,e[13]=(u*M*r-g*d*r+g*n*f-t*M*f-u*n*p+t*d*p)*b,e[14]=(g*o*r-a*M*r-g*n*l+t*M*l+a*n*p-t*o*p)*b,e[15]=(a*d*r-u*o*r+u*n*l-t*d*l-a*n*f+t*o*f)*b,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,m=s*u,g=s*d,M=a*u,p=a*d,h=o*d,A=l*c,T=l*u,E=l*d,N=n.x,C=n.y,b=n.z;return r[0]=(1-(M+h))*N,r[1]=(m+E)*N,r[2]=(g-T)*N,r[3]=0,r[4]=(m-E)*C,r[5]=(1-(f+h))*C,r[6]=(p+A)*C,r[7]=0,r[8]=(g+T)*b,r[9]=(p-A)*b,r[10]=(1-(f+M))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Bn.set(r[0],r[1],r[2]).length();const a=Bn.set(r[4],r[5],r[6]).length(),o=Bn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pt.copy(this);const c=1/s,u=1/a,d=1/o;return Pt.elements[0]*=c,Pt.elements[1]*=c,Pt.elements[2]*=c,Pt.elements[4]*=u,Pt.elements[5]*=u,Pt.elements[6]*=u,Pt.elements[8]*=d,Pt.elements[9]*=d,Pt.elements[10]*=d,t.setFromRotationMatrix(Pt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=jt){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let m,g;if(o===jt)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ti)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=jt){const l=this.elements,c=1/(t-e),u=1/(n-r),d=1/(a-s),f=(t+e)*c,m=(n+r)*u;let g,M;if(o===jt)g=(a+s)*d,M=-2*d;else if(o===ti)g=s*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bn=new I,Pt=new nt,zo=new I(0,0,0),Ho=new I(1,1,1),ln=new I,D0=new I,Et=new I,ds=new nt,ps=new M0;class tn{constructor(e=0,t=0,n=0,r=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ds.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ds,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ps.setFromEuler(this),this.setFromQuaternion(ps,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class xa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vo=0;const ms=new I,zn=new M0,Xt=new nt,U0=new I,h0=new I,Go=new I,ko=new M0,_s=new I(1,0,0),gs=new I(0,1,0),vs=new I(0,0,1),xs={type:"added"},Wo={type:"removed"},Hn={type:"childadded",child:null},yi={type:"childremoved",child:null};class Mt extends r0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vo++}),this.uuid=x0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new I,t=new tn,n=new M0,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Le}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.multiply(zn),this}rotateOnWorldAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.premultiply(zn),this}rotateX(e){return this.rotateOnAxis(_s,e)}rotateY(e){return this.rotateOnAxis(gs,e)}rotateZ(e){return this.rotateOnAxis(vs,e)}translateOnAxis(e,t){return ms.copy(e).applyQuaternion(this.quaternion),this.position.add(ms.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_s,e)}translateY(e){return this.translateOnAxis(gs,e)}translateZ(e){return this.translateOnAxis(vs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?U0.copy(e):U0.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),h0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(h0,U0,this.up):Xt.lookAt(U0,h0,this.up),this.quaternion.setFromRotationMatrix(Xt),r&&(Xt.extractRotation(r.matrixWorld),zn.setFromRotationMatrix(Xt),this.quaternion.premultiply(zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xs),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wo),yi.child=e,this.dispatchEvent(yi),yi.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xs),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h0,e,Go),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h0,ko,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new I(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Lt=new I,qt=new I,Ti=new I,Yt=new I,Vn=new I,Gn=new I,Ms=new I,Ai=new I,bi=new I,Ri=new I,wi=new it,Ci=new it,Pi=new it;class Dt{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Lt.subVectors(e,t),r.cross(Lt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Lt.subVectors(r,t),qt.subVectors(n,t),Ti.subVectors(e,t);const a=Lt.dot(Lt),o=Lt.dot(qt),l=Lt.dot(Ti),c=qt.dot(qt),u=qt.dot(Ti),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yt)===null?!1:Yt.x>=0&&Yt.y>=0&&Yt.x+Yt.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Yt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yt.x),l.addScaledVector(a,Yt.y),l.addScaledVector(o,Yt.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return wi.setScalar(0),Ci.setScalar(0),Pi.setScalar(0),wi.fromBufferAttribute(e,t),Ci.fromBufferAttribute(e,n),Pi.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,s.x),a.addScaledVector(Ci,s.y),a.addScaledVector(Pi,s.z),a}static isFrontFacing(e,t,n,r){return Lt.subVectors(n,t),qt.subVectors(e,t),Lt.cross(qt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Lt.subVectors(this.c,this.b),qt.subVectors(this.a,this.b),Lt.cross(qt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Dt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Dt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Vn.subVectors(r,n),Gn.subVectors(s,n),Ai.subVectors(e,n);const l=Vn.dot(Ai),c=Gn.dot(Ai);if(l<=0&&c<=0)return t.copy(n);bi.subVectors(e,r);const u=Vn.dot(bi),d=Gn.dot(bi);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Vn,a);Ri.subVectors(e,s);const m=Vn.dot(Ri),g=Gn.dot(Ri);if(g>=0&&m<=g)return t.copy(s);const M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Gn,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return Ms.subVectors(s,r),o=(d-u)/(d-u+(m-g)),t.copy(r).addScaledVector(Ms,o);const h=1/(p+M+f);return a=M*h,o=f*h,t.copy(n).addScaledVector(Vn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ma={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},I0={h:0,s:0,l:0};function Li(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=He.workingColorSpace){if(e=wo(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Li(a,s,e+1/3),this.g=Li(a,s,e),this.b=Li(a,s,e-1/3)}return He.toWorkingColorSpace(this,r),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=Ma[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qt(e.r),this.g=Qt(e.g),this.b=Qt(e.b),this}copyLinearToSRGB(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return He.fromWorkingColorSpace(ht.copy(this),e),Math.round(_t(ht.r*255,0,255))*65536+Math.round(_t(ht.g*255,0,255))*256+Math.round(_t(ht.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(ht.copy(this),t);const n=ht.r,r=ht.g,s=ht.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(ht.copy(this),t),e.r=ht.r,e.g=ht.g,e.b=ht.b,e}getStyle(e=bt){He.fromWorkingColorSpace(ht.copy(this),e);const t=ht.r,n=ht.g,r=ht.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(cn),this.setHSL(cn.h+e,cn.s+t,cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cn),e.getHSL(I0);const n=pi(cn.h,I0.h,t),r=pi(cn.s,I0.s,t),s=pi(cn.l,I0.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ht=new Ge;Ge.NAMES=Ma;let Xo=0;class E0 extends r0{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xo++}),this.uuid=x0(),this.name="",this.blending=Kn,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gi,this.blendDst=ki,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=is,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kn&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gi&&(n.blendSrc=this.blendSrc),this.blendDst!==ki&&(n.blendDst=this.blendDst),this.blendEquation!==An&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==is&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sa extends E0{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rt=new I,N0=new Ze;class st{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rs,this.updateRanges=[],this.gpuType=$t,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)N0.fromBufferAttribute(this,t),N0.applyMatrix3(e),this.setXY(t,N0.x,N0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix3(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix4(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyNormalMatrix(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.transformDirection(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=l0(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=l0(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=l0(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=l0(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=l0(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rs&&(e.usage=this.usage),e}}class Ea extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ya extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Cn extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}let qo=0;const At=new nt,Di=new Mt,kn=new I,yt=new S0,f0=new S0,lt=new I;class Nt extends r0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qo++}),this.uuid=x0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ma(e)?ya:Ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return At.makeRotationFromQuaternion(e),this.applyMatrix4(At),this}rotateX(e){return At.makeRotationX(e),this.applyMatrix4(At),this}rotateY(e){return At.makeRotationY(e),this.applyMatrix4(At),this}rotateZ(e){return At.makeRotationZ(e),this.applyMatrix4(At),this}translate(e,t,n){return At.makeTranslation(e,t,n),this.applyMatrix4(At),this}scale(e,t,n){return At.makeScale(e,t,n),this.applyMatrix4(At),this}lookAt(e){return Di.lookAt(e),Di.updateMatrix(),this.applyMatrix4(Di.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kn).negate(),this.translate(kn.x,kn.y,kn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{for(let n=0,r=t.count;n<r;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new S0);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];yt.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,yt.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,yt.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(yt.min),this.boundingBox.expandByPoint(yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];f0.setFromBufferAttribute(o),this.morphTargetsRelative?(lt.addVectors(yt.min,f0.min),yt.expandByPoint(lt),lt.addVectors(yt.max,f0.max),yt.expandByPoint(lt)):(yt.expandByPoint(f0.min),yt.expandByPoint(f0.max))}yt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(lt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)lt.fromBufferAttribute(o,c),l&&(kn.fromBufferAttribute(e,c),lt.add(kn)),r=Math.max(r,n.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new I,l[w]=new I;const c=new I,u=new I,d=new I,f=new Ze,m=new Ze,g=new Ze,M=new I,p=new I;function h(w,S,v){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,v),u.sub(c),d.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[w].add(M),o[S].add(M),o[v].add(M),l[w].add(p),l[S].add(p),l[v].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let w=0,S=A.length;w<S;++w){const v=A[w],R=v.start,H=v.count;for(let O=R,G=R+H;O<G;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const T=new I,E=new I,N=new I,C=new I;function b(w){N.fromBufferAttribute(r,w),C.copy(N);const S=o[w];T.copy(S),T.sub(N.multiplyScalar(N.dot(S))).normalize(),E.crossVectors(C,S);const R=E.dot(l[w])<0?-1:1;a.setXYZW(w,T.x,T.y,T.z,R)}for(let w=0,S=A.length;w<S;++w){const v=A[w],R=v.start,H=v.count;for(let O=R,G=R+H;O<G;O+=3)b(e.getX(O+0)),b(e.getX(O+1)),b(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lt.fromBufferAttribute(e,t),lt.normalize(),e.setXYZ(t,lt.x,lt.y,lt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new st(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ss=new nt,xn=new va,F0=new li,Es=new I,O0=new I,B0=new I,z0=new I,Ui=new I,H0=new I,ys=new I,V0=new I;class Jt extends Mt{constructor(e=new Nt,t=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){H0.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Ui.fromBufferAttribute(d,e),a?H0.addScaledVector(Ui,u):H0.addScaledVector(Ui.sub(t),u))}t.add(H0)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),F0.copy(n.boundingSphere),F0.applyMatrix4(s),xn.copy(e.ray).recast(e.near),!(F0.containsPoint(xn.origin)===!1&&(xn.intersectSphere(F0,Es)===null||xn.origin.distanceToSquared(Es)>(e.far-e.near)**2))&&(Ss.copy(s).invert(),xn.copy(e.ray).applyMatrix4(Ss),!(n.boundingBox!==null&&xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const p=f[g],h=a[p.materialIndex],A=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=A,N=T;E<N;E+=3){const C=o.getX(E),b=o.getX(E+1),w=o.getX(E+2);r=G0(this,h,e,n,c,u,d,C,b,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=g,h=M;p<h;p+=3){const A=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);r=G0(this,a,e,n,c,u,d,A,T,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const p=f[g],h=a[p.materialIndex],A=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=A,N=T;E<N;E+=3){const C=E,b=E+1,w=E+2;r=G0(this,h,e,n,c,u,d,C,b,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=g,h=M;p<h;p+=3){const A=p,T=p+1,E=p+2;r=G0(this,a,e,n,c,u,d,A,T,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Yo(i,e,t,n,r,s,a,o){let l;if(e.side===vt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===mn,o),l===null)return null;V0.copy(o),V0.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(V0);return c<t.near||c>t.far?null:{distance:c,point:V0.clone(),object:i}}function G0(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,O0),i.getVertexPosition(l,B0),i.getVertexPosition(c,z0);const u=Yo(i,e,t,n,O0,B0,z0,ys);if(u){const d=new I;Dt.getBarycoord(ys,O0,B0,z0,d),r&&(u.uv=Dt.getInterpolatedAttribute(r,o,l,c,d,new Ze)),s&&(u.uv1=Dt.getInterpolatedAttribute(s,o,l,c,d,new Ze)),a&&(u.normal=Dt.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Dt.getNormal(O0,B0,z0,f.normal),u.face=f,u.barycoord=d}return u}class y0 extends Nt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(u,3)),this.setAttribute("uv",new Cn(d,2));function g(M,p,h,A,T,E,N,C,b,w,S){const v=E/b,R=N/w,H=E/2,O=N/2,G=C/2,Z=b+1,W=w+1;let J=0,V=0;const re=new I;for(let se=0;se<W;se++){const me=se*R-O;for(let ye=0;ye<Z;ye++){const De=ye*v-H;re[M]=De*A,re[p]=me*T,re[h]=G,c.push(re.x,re.y,re.z),re[M]=0,re[p]=0,re[h]=C>0?1:-1,u.push(re.x,re.y,re.z),d.push(ye/b),d.push(1-se/w),J+=1}}for(let se=0;se<w;se++)for(let me=0;me<b;me++){const ye=f+me+Z*se,De=f+me+Z*(se+1),X=f+(me+1)+Z*(se+1),j=f+(me+1)+Z*se;l.push(ye,De,j),l.push(De,X,j),V+=6}o.addGroup(m,V,S),m+=V,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new y0(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function n0(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ft(i){const e={};for(let t=0;t<i.length;t++){const n=n0(i[t]);for(const r in n)e[r]=n[r]}return e}function Ko(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ta(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const Zo={clone:n0,merge:ft};var $o=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends E0{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$o,this.fragmentShader=jo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=n0(e.uniforms),this.uniformsGroups=Ko(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Aa extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=jt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const un=new I,Ts=new Ze,As=new Ze;class gt extends Aa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(di*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(di*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(un.x,un.y).multiplyScalar(-e/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(un.x,un.y).multiplyScalar(-e/un.z)}getViewSize(e,t){return this.getViewBounds(e,Ts,As),t.subVectors(As,Ts)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(di*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wn=-90,Xn=1;class Jo extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gt(Wn,Xn,e,t);r.layers=this.layers,this.add(r);const s=new gt(Wn,Xn,e,t);s.layers=this.layers,this.add(s);const a=new gt(Wn,Xn,e,t);a.layers=this.layers,this.add(a);const o=new gt(Wn,Xn,e,t);o.layers=this.layers,this.add(o);const l=new gt(Wn,Xn,e,t);l.layers=this.layers,this.add(l);const c=new gt(Wn,Xn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ti)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ba extends xt{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Jn,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qo extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ba(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new y0(5,5,5),s=new Ft({name:"CubemapFromEquirect",uniforms:n0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vt,blending:dn});s.uniforms.tEquirect.value=t;const a=new Jt(r,s),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=zt),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Ii=new I,el=new I,tl=new Le;class yn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ii.subVectors(n,t).cross(el.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ii),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tl.getNormalMatrix(e),r=this.coplanarPoint(Ii).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mn=new li,k0=new I;class Ra{constructor(e=new yn,t=new yn,n=new yn,r=new yn,s=new yn,a=new yn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],M=r[10],p=r[11],h=r[12],A=r[13],T=r[14],E=r[15];if(n[0].setComponents(l-s,f-c,p-m,E-h).normalize(),n[1].setComponents(l+s,f+c,p+m,E+h).normalize(),n[2].setComponents(l+a,f+u,p+g,E+A).normalize(),n[3].setComponents(l-a,f-u,p-g,E-A).normalize(),n[4].setComponents(l-o,f-d,p-M,E-T).normalize(),t===jt)n[5].setComponents(l+o,f+d,p+M,E+T).normalize();else if(t===ti)n[5].setComponents(o,d,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mn)}intersectsSprite(e){return Mn.center.set(0,0,0),Mn.radius=.7071067811865476,Mn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(k0.x=r.normal.x>0?e.max.x:e.min.x,k0.y=r.normal.y>0?e.max.y:e.min.y,k0.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(k0)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wa(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function nl(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],M=d[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,d[f]=M)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const M=d[m];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class ci extends Nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,m=[],g=[],M=[],p=[];for(let h=0;h<u;h++){const A=h*f-a;for(let T=0;T<c;T++){const E=T*d-s;g.push(E,-A,0),M.push(0,0,1),p.push(T/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let A=0;A<o;A++){const T=A+c*h,E=A+c*(h+1),N=A+1+c*(h+1),C=A+1+c*h;m.push(T,E,C),m.push(E,N,C)}this.setIndex(m),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(M,3)),this.setAttribute("uv",new Cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}var il=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rl=`#ifdef USE_ALPHAHASH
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
#endif`,sl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,al=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ol=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ll=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cl=`#ifdef USE_AOMAP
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
#endif`,ul=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hl=`#ifdef USE_BATCHING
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
#endif`,fl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ml=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_l=`#ifdef USE_IRIDESCENCE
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
#endif`,gl=`#ifdef USE_BUMPMAP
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
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ml=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,El=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Al=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bl=`#define PI 3.141592653589793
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
} // validated`,Rl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wl=`vec3 transformedNormal = objectNormal;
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
#endif`,Cl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ll=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ul="gl_FragColor = linearToOutputTexel( gl_FragColor );",Il=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Fl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ol=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zl=`#ifdef USE_ENVMAP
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
#endif`,Hl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wl=`#ifdef USE_GRADIENTMAP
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
}`,Xl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ql=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kl=`uniform bool receiveShadow;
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
#endif`,Zl=`#ifdef USE_ENVMAP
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
#endif`,$l=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ec=`PhysicalMaterial material;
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
#endif`,tc=`struct PhysicalMaterial {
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
}`,nc=`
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
#endif`,ic=`#if defined( RE_IndirectDiffuse )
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
#endif`,rc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ac=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fc=`#if defined( USE_POINTS_UV )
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
#endif`,dc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_c=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vc=`#ifdef USE_MORPHTARGETS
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
#endif`,xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ac=`#ifdef USE_NORMALMAP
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
#endif`,bc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ic=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vc=`float getShadowMask() {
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
}`,Gc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kc=`#ifdef USE_SKINNING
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
#endif`,Wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xc=`#ifdef USE_SKINNING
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
#endif`,qc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$c=`#ifdef USE_TRANSMISSION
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
#endif`,jc=`#ifdef USE_TRANSMISSION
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
#endif`,Jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iu=`uniform sampler2D t2D;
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
}`,ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,su=`#ifdef ENVMAP_TYPE_CUBE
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
}`,au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ou=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lu=`#include <common>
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
}`,cu=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uu=`#define DISTANCE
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
}`,hu=`#define DISTANCE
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
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,du=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`uniform float scale;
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
}`,mu=`uniform vec3 diffuse;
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
}`,_u=`#include <common>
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
}`,gu=`uniform vec3 diffuse;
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
}`,vu=`#define LAMBERT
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
}`,xu=`#define LAMBERT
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
}`,Mu=`#define MATCAP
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
}`,Su=`#define MATCAP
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
}`,Eu=`#define NORMAL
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
}`,yu=`#define NORMAL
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
}`,Tu=`#define PHONG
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
}`,Au=`#define PHONG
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
}`,bu=`#define STANDARD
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
}`,Ru=`#define STANDARD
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
}`,wu=`#define TOON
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
}`,Cu=`#define TOON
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
}`,Pu=`uniform float size;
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Uu=`uniform vec3 color;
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
}`,Iu=`uniform float rotation;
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:il,alphahash_pars_fragment:rl,alphamap_fragment:sl,alphamap_pars_fragment:al,alphatest_fragment:ol,alphatest_pars_fragment:ll,aomap_fragment:cl,aomap_pars_fragment:ul,batching_pars_vertex:hl,batching_vertex:fl,begin_vertex:dl,beginnormal_vertex:pl,bsdfs:ml,iridescence_fragment:_l,bumpmap_pars_fragment:gl,clipping_planes_fragment:vl,clipping_planes_pars_fragment:xl,clipping_planes_pars_vertex:Ml,clipping_planes_vertex:Sl,color_fragment:El,color_pars_fragment:yl,color_pars_vertex:Tl,color_vertex:Al,common:bl,cube_uv_reflection_fragment:Rl,defaultnormal_vertex:wl,displacementmap_pars_vertex:Cl,displacementmap_vertex:Pl,emissivemap_fragment:Ll,emissivemap_pars_fragment:Dl,colorspace_fragment:Ul,colorspace_pars_fragment:Il,envmap_fragment:Nl,envmap_common_pars_fragment:Fl,envmap_pars_fragment:Ol,envmap_pars_vertex:Bl,envmap_physical_pars_fragment:Zl,envmap_vertex:zl,fog_vertex:Hl,fog_pars_vertex:Vl,fog_fragment:Gl,fog_pars_fragment:kl,gradientmap_pars_fragment:Wl,lightmap_pars_fragment:Xl,lights_lambert_fragment:ql,lights_lambert_pars_fragment:Yl,lights_pars_begin:Kl,lights_toon_fragment:$l,lights_toon_pars_fragment:jl,lights_phong_fragment:Jl,lights_phong_pars_fragment:Ql,lights_physical_fragment:ec,lights_physical_pars_fragment:tc,lights_fragment_begin:nc,lights_fragment_maps:ic,lights_fragment_end:rc,logdepthbuf_fragment:sc,logdepthbuf_pars_fragment:ac,logdepthbuf_pars_vertex:oc,logdepthbuf_vertex:lc,map_fragment:cc,map_pars_fragment:uc,map_particle_fragment:hc,map_particle_pars_fragment:fc,metalnessmap_fragment:dc,metalnessmap_pars_fragment:pc,morphinstance_vertex:mc,morphcolor_vertex:_c,morphnormal_vertex:gc,morphtarget_pars_vertex:vc,morphtarget_vertex:xc,normal_fragment_begin:Mc,normal_fragment_maps:Sc,normal_pars_fragment:Ec,normal_pars_vertex:yc,normal_vertex:Tc,normalmap_pars_fragment:Ac,clearcoat_normal_fragment_begin:bc,clearcoat_normal_fragment_maps:Rc,clearcoat_pars_fragment:wc,iridescence_pars_fragment:Cc,opaque_fragment:Pc,packing:Lc,premultiplied_alpha_fragment:Dc,project_vertex:Uc,dithering_fragment:Ic,dithering_pars_fragment:Nc,roughnessmap_fragment:Fc,roughnessmap_pars_fragment:Oc,shadowmap_pars_fragment:Bc,shadowmap_pars_vertex:zc,shadowmap_vertex:Hc,shadowmask_pars_fragment:Vc,skinbase_vertex:Gc,skinning_pars_vertex:kc,skinning_vertex:Wc,skinnormal_vertex:Xc,specularmap_fragment:qc,specularmap_pars_fragment:Yc,tonemapping_fragment:Kc,tonemapping_pars_fragment:Zc,transmission_fragment:$c,transmission_pars_fragment:jc,uv_pars_fragment:Jc,uv_pars_vertex:Qc,uv_vertex:eu,worldpos_vertex:tu,background_vert:nu,background_frag:iu,backgroundCube_vert:ru,backgroundCube_frag:su,cube_vert:au,cube_frag:ou,depth_vert:lu,depth_frag:cu,distanceRGBA_vert:uu,distanceRGBA_frag:hu,equirect_vert:fu,equirect_frag:du,linedashed_vert:pu,linedashed_frag:mu,meshbasic_vert:_u,meshbasic_frag:gu,meshlambert_vert:vu,meshlambert_frag:xu,meshmatcap_vert:Mu,meshmatcap_frag:Su,meshnormal_vert:Eu,meshnormal_frag:yu,meshphong_vert:Tu,meshphong_frag:Au,meshphysical_vert:bu,meshphysical_frag:Ru,meshtoon_vert:wu,meshtoon_frag:Cu,points_vert:Pu,points_frag:Lu,shadow_vert:Du,shadow_frag:Uu,sprite_vert:Iu,sprite_frag:Nu},ie={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Bt={basic:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:ft([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:ft([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:ft([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:ft([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:ft([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:ft([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:ft([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:ft([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:ft([ie.common,ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:ft([ie.lights,ie.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Bt.physical={uniforms:ft([Bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const W0={r:0,b:0,g:0},Sn=new tn,Fu=new nt;function Ou(i,e,t,n,r,s,a){const o=new Ge(0);let l=s===!0?0:1,c,u,d=null,f=0,m=null;function g(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?t:e).get(T)),T}function M(A){let T=!1;const E=g(A);E===null?h(o,l):E&&E.isColor&&(h(E,1),T=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(A,T){const E=g(T);E&&(E.isCubeTexture||E.mapping===ai)?(u===void 0&&(u=new Jt(new y0(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:n0(Bt.backgroundCube.uniforms),vertexShader:Bt.backgroundCube.vertexShader,fragmentShader:Bt.backgroundCube.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Sn.copy(T.backgroundRotation),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fu.makeRotationFromEuler(Sn)),u.material.toneMapped=He.getTransfer(E.colorSpace)!==Ke,(d!==E||f!==E.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Jt(new ci(2,2),new Ft({name:"BackgroundMaterial",uniforms:n0(Bt.background.uniforms),vertexShader:Bt.background.vertexShader,fragmentShader:Bt.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=He.getTransfer(E.colorSpace)!==Ke,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function h(A,T){A.getRGB(W0,Ta(i)),n.buffers.color.setClear(W0.r,W0.g,W0.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(A,T=1){o.set(A),l=T,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,h(o,l)},render:M,addToRenderList:p}}function Bu(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(v,R,H,O,G){let Z=!1;const W=d(O,H,R);s!==W&&(s=W,c(s.object)),Z=m(v,O,H,G),Z&&g(v,O,H,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(v,R,H,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,R,H){const O=H.wireframe===!0;let G=n[v.id];G===void 0&&(G={},n[v.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let W=Z[O];return W===void 0&&(W=f(l()),Z[O]=W),W}function f(v){const R=[],H=[],O=[];for(let G=0;G<t;G++)R[G]=0,H[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:O,object:v,attributes:{},index:null}}function m(v,R,H,O){const G=s.attributes,Z=R.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){const se=G[V];let me=Z[V];if(me===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),se===void 0||se.attribute!==me||me&&se.data!==me.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(v,R,H,O){const G={},Z=R.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){let se=Z[V];se===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));const me={};me.attribute=se,se&&se.data&&(me.data=se.data),G[V]=me,W++}s.attributes=G,s.attributesNum=W,s.index=O}function M(){const v=s.newAttributes;for(let R=0,H=v.length;R<H;R++)v[R]=0}function p(v){h(v,0)}function h(v,R){const H=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;H[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),G[v]!==R&&(i.vertexAttribDivisor(v,R),G[v]=R)}function A(){const v=s.newAttributes,R=s.enabledAttributes;for(let H=0,O=R.length;H<O;H++)R[H]!==v[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function T(v,R,H,O,G,Z,W){W===!0?i.vertexAttribIPointer(v,R,H,G,Z):i.vertexAttribPointer(v,R,H,O,G,Z)}function E(v,R,H,O){M();const G=O.attributes,Z=H.getAttributes(),W=R.defaultAttributeValues;for(const J in Z){const V=Z[J];if(V.location>=0){let re=G[J];if(re===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){const se=re.normalized,me=re.itemSize,ye=e.get(re);if(ye===void 0)continue;const De=ye.buffer,X=ye.type,j=ye.bytesPerElement,ee=X===i.INT||X===i.UNSIGNED_INT||re.gpuType===Ir;if(re.isInterleavedBufferAttribute){const ne=re.data,Ee=ne.stride,Ae=re.offset;if(ne.isInstancedInterleavedBuffer){for(let be=0;be<V.locationSize;be++)h(V.location+be,ne.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<V.locationSize;be++)p(V.location+be);i.bindBuffer(i.ARRAY_BUFFER,De);for(let be=0;be<V.locationSize;be++)T(V.location+be,me/V.locationSize,X,se,Ee*j,(Ae+me/V.locationSize*be)*j,ee)}else{if(re.isInstancedBufferAttribute){for(let ne=0;ne<V.locationSize;ne++)h(V.location+ne,re.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<V.locationSize;ne++)p(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,De);for(let ne=0;ne<V.locationSize;ne++)T(V.location+ne,me/V.locationSize,X,se,me*j,me/V.locationSize*ne*j,ee)}}else if(W!==void 0){const se=W[J];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}A()}function N(){w();for(const v in n){const R=n[v];for(const H in R){const O=R[H];for(const G in O)u(O[G].object),delete O[G];delete R[H]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const H in R){const O=R[H];for(const G in O)u(O[G].object),delete O[G];delete R[H]}delete n[v.id]}function b(v){for(const R in n){const H=n[R];if(H[v.id]===void 0)continue;const O=H[v.id];for(const G in O)u(O[G].object),delete O[G];delete H[v.id]}}function w(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:p,disableUnusedAttributes:A}}function zu(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let M=0;M<d;M++)g+=u[M]*f[M];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hu(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Ut&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const w=b===v0&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==en&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==$t&&!w)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:N,maxSamples:C}}function Vu(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new yn,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||r;return r=f,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const A=s?0:n,T=A*4;let E=h.clippingState||null;l.value=E,E=u(g,f,T,m);for(let N=0;N!==T;++N)E[N]=t[N];h.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){const M=d!==null?d.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const h=m+M*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(p===null||p.length<h)&&(p=new Float32Array(h));for(let T=0,E=m;T!==M;++T,E+=4)a.copy(d[T]).applyMatrix4(A,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function Gu(i){let e=new WeakMap;function t(a,o){return o===ji?a.mapping=Jn:o===Ji&&(a.mapping=Qn),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ji||o===Ji)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Qo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class ku extends Aa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yn=4,bs=[.125,.215,.35,.446,.526,.582],bn=20,Ni=new ku,Rs=new Ge;let Fi=null,Oi=0,Bi=0,zi=!1;const Tn=(1+Math.sqrt(5))/2,qn=1/Tn,ws=[new I(-Tn,qn,0),new I(Tn,qn,0),new I(-qn,0,Tn),new I(qn,0,Tn),new I(0,Tn,-qn),new I(0,Tn,qn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Cs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Fi=this._renderer.getRenderTarget(),Oi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),zi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ls(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fi,Oi,Bi),this._renderer.xr.enabled=zi,e.scissorTest=!1,X0(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jn||e.mapping===Qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fi=this._renderer.getRenderTarget(),Oi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),zi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:v0,format:Ut,colorSpace:i0,depthBuffer:!1},r=Ps(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ps(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wu(s)),this._blurMaterial=Xu(s,e,t)}return r}_compileMaterial(e){const t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Ni)}_sceneToCubeUV(e,t,n,r){const o=new gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rs),u.toneMapping=pn,u.autoClear=!1;const m=new Sa({name:"PMREM.Background",side:vt,depthWrite:!1,depthTest:!1}),g=new Jt(new y0,m);let M=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,M=!0):(m.color.copy(Rs),M=!0);for(let h=0;h<6;h++){const A=h%3;A===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):A===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const T=this._cubeSize;X0(r,A*T,h>2?T:0,T,T),u.setRenderTarget(r),M&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Jn||e.mapping===Qn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ds()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ls());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;X0(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ni)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ws[(r-s-1)%ws.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Jt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*bn-1),M=s/g,p=isFinite(s)?1+Math.floor(u*M):bn;p>bn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bn}`);const h=[];let A=0;for(let b=0;b<bn;++b){const w=b/M,S=Math.exp(-w*w/2);h.push(S),b===0?A+=S:b<p&&(A+=2*S)}for(let b=0;b<h.length;b++)h[b]=h[b]/A;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;const E=this._sizeLods[r],N=3*E*(r>T-Yn?r-T+Yn:0),C=4*(this._cubeSize-E);X0(t,N,C,3*E,2*E),l.setRenderTarget(t),l.render(d,Ni)}}function Wu(i){const e=[],t=[],n=[];let r=i;const s=i-Yn+1+bs.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Yn?l=bs[a-i+Yn-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,M=3,p=2,h=1,A=new Float32Array(M*g*m),T=new Float32Array(p*g*m),E=new Float32Array(h*g*m);for(let C=0;C<m;C++){const b=C%3*2/3-1,w=C>2?0:-1,S=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];A.set(S,M*g*C),T.set(f,p*g*C);const v=[C,C,C,C,C,C];E.set(v,h*g*C)}const N=new Nt;N.setAttribute("position",new st(A,M)),N.setAttribute("uv",new st(T,p)),N.setAttribute("faceIndex",new st(E,h)),e.push(N),r>Yn&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ps(i,e,t){const n=new Ln(i,e,t);return n.texture.mapping=ai,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function X0(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Xu(i,e,t){const n=new Float32Array(bn),r=new I(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:bn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hr(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Ls(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hr(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Ds(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Hr(){return`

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
	`}function qu(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ji||l===Ji,u=l===Jn||l===Qn;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Cs(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Cs(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Yu(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&d0("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ku(i,e,t,n){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const M=f.morphAttributes[g];for(let p=0,h=M.length;p<h;p++)e.remove(M[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const M=m[g];for(let p=0,h=M.length;p<h;p++)e.update(M[p],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,g=d.attributes.position;let M=0;if(m!==null){const A=m.array;M=m.version;for(let T=0,E=A.length;T<E;T+=3){const N=A[T+0],C=A[T+1],b=A[T+2];f.push(N,C,C,b,b,N)}}else if(g!==void 0){const A=g.array;M=g.version;for(let T=0,E=A.length/3-1;T<E;T+=3){const N=T+0,C=T+1,b=T+2;f.push(N,C,C,b,b,N)}}else return;const p=new(ma(f)?ya:Ea)(f,1);p.version=M;const h=s.get(d);h&&e.remove(h),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Zu(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,s,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function d(f,m,g,M){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],M[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,M,0,g);let h=0;for(let A=0;A<g;A++)h+=m[A]*M[A];t.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function $u(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ju(i,e,t){const n=new WeakMap,r=new it;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let S=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let E=o.attributes.position.count*T,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*N*4*d),b=new ga(C,E,N,d);b.type=$t,b.needsUpdate=!0;const w=T*4;for(let v=0;v<d;v++){const R=p[v],H=h[v],O=A[v],G=E*N*4*v;for(let Z=0;Z<R.count;Z++){const W=Z*w;m===!0&&(r.fromBufferAttribute(R,Z),C[G+W+0]=r.x,C[G+W+1]=r.y,C[G+W+2]=r.z,C[G+W+3]=0),g===!0&&(r.fromBufferAttribute(H,Z),C[G+W+4]=r.x,C[G+W+5]=r.y,C[G+W+6]=r.z,C[G+W+7]=0),M===!0&&(r.fromBufferAttribute(O,Z),C[G+W+8]=r.x,C[G+W+9]=r.y,C[G+W+10]=r.z,C[G+W+11]=O.itemSize===4?r.w:1)}}f={count:d,texture:b,size:new Ze(E,N)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ju(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Ca extends xt{constructor(e,t,n,r,s,a,o,l,c,u=Zn){if(u!==Zn&&u!==t0)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zn&&(n=Pn),n===void 0&&u===t0&&(n=e0),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Pa=new xt,Us=new Ca(1,1),La=new ga,Da=new Oo,Ua=new ba,Is=[],Ns=[],Fs=new Float32Array(16),Os=new Float32Array(9),Bs=new Float32Array(4);function s0(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Is[r];if(s===void 0&&(s=new Float32Array(r),Is[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function at(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ui(i,e){let t=Ns[e];t===void 0&&(t=new Int32Array(e),Ns[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qu(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;i.uniform2fv(this.addr,e),ot(t,e)}}function th(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(at(t,e))return;i.uniform3fv(this.addr,e),ot(t,e)}}function nh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;i.uniform4fv(this.addr,e),ot(t,e)}}function ih(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;Bs.set(n),i.uniformMatrix2fv(this.addr,!1,Bs),ot(t,n)}}function rh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;Os.set(n),i.uniformMatrix3fv(this.addr,!1,Os),ot(t,n)}}function sh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;Fs.set(n),i.uniformMatrix4fv(this.addr,!1,Fs),ot(t,n)}}function ah(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;i.uniform2iv(this.addr,e),ot(t,e)}}function lh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(at(t,e))return;i.uniform3iv(this.addr,e),ot(t,e)}}function ch(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;i.uniform4iv(this.addr,e),ot(t,e)}}function uh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;i.uniform2uiv(this.addr,e),ot(t,e)}}function fh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(at(t,e))return;i.uniform3uiv(this.addr,e),ot(t,e)}}function dh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;i.uniform4uiv(this.addr,e),ot(t,e)}}function ph(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Us.compareFunction=pa,s=Us):s=Pa,t.setTexture2D(e||s,r)}function mh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Da,r)}function _h(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ua,r)}function gh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||La,r)}function vh(i){switch(i){case 5126:return Qu;case 35664:return eh;case 35665:return th;case 35666:return nh;case 35674:return ih;case 35675:return rh;case 35676:return sh;case 5124:case 35670:return ah;case 35667:case 35671:return oh;case 35668:case 35672:return lh;case 35669:case 35673:return ch;case 5125:return uh;case 36294:return hh;case 36295:return fh;case 36296:return dh;case 35678:case 36198:case 36298:case 36306:case 35682:return ph;case 35679:case 36299:case 36307:return mh;case 35680:case 36300:case 36308:case 36293:return _h;case 36289:case 36303:case 36311:case 36292:return gh}}function xh(i,e){i.uniform1fv(this.addr,e)}function Mh(i,e){const t=s0(e,this.size,2);i.uniform2fv(this.addr,t)}function Sh(i,e){const t=s0(e,this.size,3);i.uniform3fv(this.addr,t)}function Eh(i,e){const t=s0(e,this.size,4);i.uniform4fv(this.addr,t)}function yh(i,e){const t=s0(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Th(i,e){const t=s0(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ah(i,e){const t=s0(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bh(i,e){i.uniform1iv(this.addr,e)}function Rh(i,e){i.uniform2iv(this.addr,e)}function wh(i,e){i.uniform3iv(this.addr,e)}function Ch(i,e){i.uniform4iv(this.addr,e)}function Ph(i,e){i.uniform1uiv(this.addr,e)}function Lh(i,e){i.uniform2uiv(this.addr,e)}function Dh(i,e){i.uniform3uiv(this.addr,e)}function Uh(i,e){i.uniform4uiv(this.addr,e)}function Ih(i,e,t){const n=this.cache,r=e.length,s=ui(t,r);at(n,s)||(i.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Pa,s[a])}function Nh(i,e,t){const n=this.cache,r=e.length,s=ui(t,r);at(n,s)||(i.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Da,s[a])}function Fh(i,e,t){const n=this.cache,r=e.length,s=ui(t,r);at(n,s)||(i.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ua,s[a])}function Oh(i,e,t){const n=this.cache,r=e.length,s=ui(t,r);at(n,s)||(i.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||La,s[a])}function Bh(i){switch(i){case 5126:return xh;case 35664:return Mh;case 35665:return Sh;case 35666:return Eh;case 35674:return yh;case 35675:return Th;case 35676:return Ah;case 5124:case 35670:return bh;case 35667:case 35671:return Rh;case 35668:case 35672:return wh;case 35669:case 35673:return Ch;case 5125:return Ph;case 36294:return Lh;case 36295:return Dh;case 36296:return Uh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ih;case 35679:case 36299:case 36307:return Nh;case 35680:case 36300:case 36308:case 36293:return Fh;case 36289:case 36303:case 36311:case 36292:return Oh}}class zh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vh(t.type)}}class Hh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bh(t.type)}}class Vh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Hi=/(\w+)(\])?(\[|\.)?/g;function zs(i,e){i.seq.push(e),i.map[e.id]=e}function Gh(i,e,t){const n=i.name,r=n.length;for(Hi.lastIndex=0;;){const s=Hi.exec(n),a=Hi.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zs(t,c===void 0?new zh(o,i,e):new Hh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Vh(o),zs(t,d)),t=d}}}class ei{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Gh(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Hs(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const kh=37297;let Wh=0;function Xh(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vs=new Le;function qh(i){He._getMatrix(Vs,He.workingColorSpace,i);const e=`mat3( ${Vs.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case oi:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gs(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Xh(i.getShaderSource(e),a)}else return r}function Yh(i,e){const t=qh(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kh(i,e){let t;switch(e){case oo:t="Linear";break;case lo:t="Reinhard";break;case co:t="Cineon";break;case uo:t="ACESFilmic";break;case fo:t="AgX";break;case po:t="Neutral";break;case ho:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const q0=new I;function Zh(){He.getLuminanceCoefficients(q0);const i=q0.x.toFixed(4),e=q0.y.toFixed(4),t=q0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $h(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(p0).join(`
`)}function jh(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jh(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function p0(i){return i!==""}function ks(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ws(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qh=/^[ \t]*#include +<([\w\d./]+)>/gm;function wr(i){return i.replace(Qh,tf)}const ef=new Map;function tf(i,e){let t=Ie[e];if(t===void 0){const n=ef.get(e);if(n!==void 0)t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wr(t)}const nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xs(i){return i.replace(nf,rf)}function rf(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qs(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sf(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ha?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kt&&(e="SHADOWMAP_TYPE_VSM"),e}function af(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jn:case Qn:e="ENVMAP_TYPE_CUBE";break;case ai:e="ENVMAP_TYPE_CUBE_UV";break}return e}function of(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qn:e="ENVMAP_MODE_REFRACTION";break}return e}function lf(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case na:e="ENVMAP_BLENDING_MULTIPLY";break;case so:e="ENVMAP_BLENDING_MIX";break;case ao:e="ENVMAP_BLENDING_ADD";break}return e}function cf(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function uf(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=sf(t),c=af(t),u=of(t),d=lf(t),f=cf(t),m=$h(t),g=jh(s),M=r.createProgram();let p,h,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(p0).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(p0).join(`
`),h.length>0&&(h+=`
`)):(p=[qs(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(p0).join(`
`),h=[qs(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==pn?Kh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Yh("linearToOutputTexel",t.outputColorSpace),Zh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(p0).join(`
`)),a=wr(a),a=ks(a,t),a=Ws(a,t),o=wr(o),o=ks(o,t),o=Ws(o,t),a=Xs(a),o=Xs(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===ss?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ss?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=A+p+a,E=A+h+o,N=Hs(r,r.VERTEX_SHADER,T),C=Hs(r,r.FRAGMENT_SHADER,E);r.attachShader(M,N),r.attachShader(M,C),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function b(R){if(i.debug.checkShaderErrors){const H=r.getProgramInfoLog(M).trim(),O=r.getShaderInfoLog(N).trim(),G=r.getShaderInfoLog(C).trim();let Z=!0,W=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,N,C);else{const J=Gs(r,N,"vertex"),V=Gs(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+J+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:Z,programLog:H,vertexShader:{log:O,prefix:p},fragmentShader:{log:G,prefix:h}})}r.deleteShader(N),r.deleteShader(C),w=new ei(r,M),S=Jh(r,M)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(M,kh)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wh++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=C,this}let hf=0;class ff{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new df(e),t.set(e,n)),n}}class df{constructor(e){this.id=hf++,this.code=e,this.usedTimes=0}}function pf(i,e,t,n,r,s,a){const o=new xa,l=new ff,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,v,R,H,O){const G=H.fog,Z=O.geometry,W=S.isMeshStandardMaterial?H.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),V=J&&J.mapping===ai?J.image.height:null,re=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,me=se!==void 0?se.length:0;let ye=0;Z.morphAttributes.position!==void 0&&(ye=1),Z.morphAttributes.normal!==void 0&&(ye=2),Z.morphAttributes.color!==void 0&&(ye=3);let De,X,j,ee;if(re){const Ye=Bt[re];De=Ye.vertexShader,X=Ye.fragmentShader}else De=S.vertexShader,X=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),ee=l.getFragmentShaderID(S);const ne=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ae=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,ke=!!S.map,Oe=!!S.matcap,et=!!J,L=!!S.aoMap,dt=!!S.lightMap,Fe=!!S.bumpMap,Ne=!!S.normalMap,Se=!!S.displacementMap,We=!!S.emissiveMap,pe=!!S.metalnessMap,y=!!S.roughnessMap,_=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,$=S.iridescence>0,q=S.sheen>0,xe=S.transmission>0,oe=_&&!!S.anisotropyMap,he=F&&!!S.clearcoatMap,ze=F&&!!S.clearcoatNormalMap,Q=F&&!!S.clearcoatRoughnessMap,fe=$&&!!S.iridescenceMap,Te=$&&!!S.iridescenceThicknessMap,Re=q&&!!S.sheenColorMap,de=q&&!!S.sheenRoughnessMap,Be=!!S.specularMap,Ue=!!S.specularColorMap,$e=!!S.specularIntensityMap,P=xe&&!!S.transmissionMap,ae=xe&&!!S.thicknessMap,k=!!S.gradientMap,K=!!S.alphaMap,ue=S.alphaTest>0,le=!!S.alphaHash,Ce=!!S.extensions;let tt=pn;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(tt=i.toneMapping);const ct={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:De,fragmentShader:X,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&O.instanceColor!==null,instancingMorph:Ae&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:i0,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:Oe,envMap:et,envMapMode:et&&J.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:dt,bumpMap:Fe,normalMap:Ne,displacementMap:f&&Se,emissiveMap:We,normalMapObjectSpace:Ne&&S.normalMapType===xo,normalMapTangentSpace:Ne&&S.normalMapType===vo,metalnessMap:pe,roughnessMap:y,anisotropy:_,anisotropyMap:oe,clearcoat:F,clearcoatMap:he,clearcoatNormalMap:ze,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:$,iridescenceMap:fe,iridescenceThicknessMap:Te,sheen:q,sheenColorMap:Re,sheenRoughnessMap:de,specularMap:Be,specularColorMap:Ue,specularIntensityMap:$e,transmission:xe,transmissionMap:P,thicknessMap:ae,gradientMap:k,opaque:S.transparent===!1&&S.blending===Kn&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ue,alphaHash:le,combine:S.combine,mapUv:ke&&M(S.map.channel),aoMapUv:L&&M(S.aoMap.channel),lightMapUv:dt&&M(S.lightMap.channel),bumpMapUv:Fe&&M(S.bumpMap.channel),normalMapUv:Ne&&M(S.normalMap.channel),displacementMapUv:Se&&M(S.displacementMap.channel),emissiveMapUv:We&&M(S.emissiveMap.channel),metalnessMapUv:pe&&M(S.metalnessMap.channel),roughnessMapUv:y&&M(S.roughnessMap.channel),anisotropyMapUv:oe&&M(S.anisotropyMap.channel),clearcoatMapUv:he&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:ze&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&M(S.sheenRoughnessMap.channel),specularMapUv:Be&&M(S.specularMap.channel),specularColorMapUv:Ue&&M(S.specularColorMap.channel),specularIntensityMapUv:$e&&M(S.specularIntensityMap.channel),transmissionMapUv:P&&M(S.transmissionMap.channel),thicknessMapUv:ae&&M(S.thicknessMap.channel),alphaMapUv:K&&M(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ne||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(ke||K),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ee,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===Ke,decodeVideoTextureEmissive:We&&S.emissiveMap.isVideoTexture===!0&&He.getTransfer(S.emissiveMap.colorSpace)===Ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zt,flipSided:S.side===vt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function h(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(A(v,S),T(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function A(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){const v=g[S.type];let R;if(v){const H=Bt[v];R=Zo.clone(H.uniforms)}else R=S.uniforms;return R}function N(S,v){let R;for(let H=0,O=u.length;H<O;H++){const G=u[H];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new uf(i,v,S,s),u.push(R)),R}function C(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:E,acquireProgram:N,releaseProgram:C,releaseShaderCache:b,programs:u,dispose:w}}function mf(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ys(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ks(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,f,m,g,M,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:M,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=M,h.group=p),e++,h}function o(d,f,m,g,M,p){const h=a(d,f,m,g,M,p);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(d,f,m,g,M,p){const h=a(d,f,m,g,M,p);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||_f),n.length>1&&n.sort(f||Ys),r.length>1&&r.sort(f||Ys)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function gf(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Ks,i.set(n,[a])):r>=s.length?(a=new Ks,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function xf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Mf=0;function Sf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ef(i){const e=new vf,t=xf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const r=new I,s=new nt,a=new nt;function o(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,M=0,p=0,h=0,A=0,T=0,E=0,N=0,C=0,b=0;c.sort(Sf);for(let S=0,v=c.length;S<v;S++){const R=c[S],H=R.color,O=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=H.r*O,d+=H.g*O,f+=H.b*O;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],O);b++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,V=t.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=R.shadow.matrix,A++}n.directional[m]=W,m++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(H).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[M]=W;const J=R.shadow;if(R.map&&(n.spotLightMap[N]=R.map,N++,J.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[M]=J.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=Z,E++}M++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(H).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=W,p++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const J=R.shadow,V=t.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[h]=W,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==m||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==p||w.hemiLength!==h||w.numDirectionalShadows!==A||w.numPointShadows!==T||w.numSpotShadows!==E||w.numSpotMaps!==N||w.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=b,w.directionalLength=m,w.pointLength=g,w.spotLength=M,w.rectAreaLength=p,w.hemiLength=h,w.numDirectionalShadows=A,w.numPointShadows=T,w.numSpotShadows=E,w.numSpotMaps=N,w.numLightProbes=b,n.version=Mf++)}function l(c,u){let d=0,f=0,m=0,g=0,M=0;const p=u.matrixWorldInverse;for(let h=0,A=c.length;h<A;h++){const T=c[h];if(T.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(T.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(T.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){const E=n.hemi[M];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function Zs(i){const e=new Ef(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function yf(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Zs(i),e.set(r,[o])):s>=a.length?(o=new Zs(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Tf extends E0{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_o,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Af extends E0{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rf=`uniform sampler2D shadow_pass;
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
}`;function wf(i,e,t){let n=new Ra;const r=new Ze,s=new Ze,a=new it,o=new Tf({depthPacking:go}),l=new Af,c={},u=t.maxTextureSize,d={[mn]:vt,[vt]:mn,[Zt]:Zt},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:bf,fragmentShader:Rf}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let h=this.type;this.render=function(C,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(dn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=h!==Kt&&this.type===Kt,G=h===Kt&&this.type!==Kt;for(let Z=0,W=C.length;Z<W;Z++){const J=C[Z],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const re=V.getFrameExtents();if(r.multiply(re),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,V.mapSize.y=s.y)),V.map===null||O===!0||G===!0){const me=this.type!==Kt?{minFilter:It,magFilter:It}:{};V.map!==null&&V.map.dispose(),V.map=new Ln(r.x,r.y,me),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const se=V.getViewportCount();for(let me=0;me<se;me++){const ye=V.getViewport(me);a.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),H.viewport(a),V.updateMatrices(J,me),n=V.getFrustum(),E(b,w,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Kt&&A(V,w),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,v,R)};function A(C,b){const w=e.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ln(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,M,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(b,null,w,m,M,null)}function T(C,b,w,S){let v=null;const R=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)v=R;else if(v=w.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const H=v.uuid,O=b.uuid;let G=c[H];G===void 0&&(G={},c[H]=G);let Z=G[O];Z===void 0&&(Z=v.clone(),G[O]=Z,b.addEventListener("dispose",N)),v=Z}if(v.visible=b.visible,v.wireframe=b.wireframe,S===Kt?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:d[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=i.properties.get(v);H.light=w}return v}function E(C,b,w,S,v){if(C.visible===!1)return;if(C.layers.test(b.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Kt)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const O=e.update(C),G=C.material;if(Array.isArray(G)){const Z=O.groups;for(let W=0,J=Z.length;W<J;W++){const V=Z[W],re=G[V.materialIndex];if(re&&re.visible){const se=T(C,re,S,v);C.onBeforeShadow(i,C,b,w,O,se,V),i.renderBufferDirect(w,null,O,se,C,V),C.onAfterShadow(i,C,b,w,O,se,V)}}}else if(G.visible){const Z=T(C,G,S,v);C.onBeforeShadow(i,C,b,w,O,Z,null),i.renderBufferDirect(w,null,O,Z,C,null),C.onAfterShadow(i,C,b,w,O,Z,null)}}const H=C.children;for(let O=0,G=H.length;O<G;O++)E(H[O],b,w,S,v)}function N(C){C.target.removeEventListener("dispose",N);for(const w in c){const S=c[w],v=C.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Cf={[Wi]:Xi,[qi]:Zi,[Yi]:$i,[jn]:Ki,[Xi]:Wi,[Zi]:qi,[$i]:Yi,[Ki]:jn};function Pf(i,e){function t(){let P=!1;const ae=new it;let k=null;const K=new it(0,0,0,0);return{setMask:function(ue){k!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),k=ue)},setLocked:function(ue){P=ue},setClear:function(ue,le,Ce,tt,ct){ct===!0&&(ue*=tt,le*=tt,Ce*=tt),ae.set(ue,le,Ce,tt),K.equals(ae)===!1&&(i.clearColor(ue,le,Ce,tt),K.copy(ae))},reset:function(){P=!1,k=null,K.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,k=null,K=null,ue=null;return{setReversed:function(le){if(ae!==le){const Ce=e.get("EXT_clip_control");ae?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);const tt=ue;ue=null,this.setClear(tt)}ae=le},getReversed:function(){return ae},setTest:function(le){le?ne(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(le){k!==le&&!P&&(i.depthMask(le),k=le)},setFunc:function(le){if(ae&&(le=Cf[le]),K!==le){switch(le){case Wi:i.depthFunc(i.NEVER);break;case Xi:i.depthFunc(i.ALWAYS);break;case qi:i.depthFunc(i.LESS);break;case jn:i.depthFunc(i.LEQUAL);break;case Yi:i.depthFunc(i.EQUAL);break;case Ki:i.depthFunc(i.GEQUAL);break;case Zi:i.depthFunc(i.GREATER);break;case $i:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=le}},setLocked:function(le){P=le},setClear:function(le){ue!==le&&(ae&&(le=1-le),i.clearDepth(le),ue=le)},reset:function(){P=!1,k=null,K=null,ue=null,ae=!1}}}function r(){let P=!1,ae=null,k=null,K=null,ue=null,le=null,Ce=null,tt=null,ct=null;return{setTest:function(Ye){P||(Ye?ne(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Ye){ae!==Ye&&!P&&(i.stencilMask(Ye),ae=Ye)},setFunc:function(Ye,Rt,Vt){(k!==Ye||K!==Rt||ue!==Vt)&&(i.stencilFunc(Ye,Rt,Vt),k=Ye,K=Rt,ue=Vt)},setOp:function(Ye,Rt,Vt){(le!==Ye||Ce!==Rt||tt!==Vt)&&(i.stencilOp(Ye,Rt,Vt),le=Ye,Ce=Rt,tt=Vt)},setLocked:function(Ye){P=Ye},setClear:function(Ye){ct!==Ye&&(i.clearStencil(Ye),ct=Ye)},reset:function(){P=!1,ae=null,k=null,K=null,ue=null,le=null,Ce=null,tt=null,ct=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,M=!1,p=null,h=null,A=null,T=null,E=null,N=null,C=null,b=new Ge(0,0,0),w=0,S=!1,v=null,R=null,H=null,O=null,G=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=J>=2);let re=null,se={};const me=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),De=new it().fromArray(me),X=new it().fromArray(ye);function j(P,ae,k,K){const ue=new Uint8Array(4),le=i.createTexture();i.bindTexture(P,le),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<k;Ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ae+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return le}const ee={};ee[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(jn),Fe(!1),Ne(es),ne(i.CULL_FACE),L(dn);function ne(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ee(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ae(P,ae){return d[P]!==ae?(i.bindFramebuffer(P,ae),d[P]=ae,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function be(P,ae){let k=m,K=!1;if(P){k=f.get(ae),k===void 0&&(k=[],f.set(ae,k));const ue=P.textures;if(k.length!==ue.length||k[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ce=ue.length;le<Ce;le++)k[le]=i.COLOR_ATTACHMENT0+le;k.length=ue.length,K=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,K=!0);K&&i.drawBuffers(k)}function ke(P){return g!==P?(i.useProgram(P),g=P,!0):!1}const Oe={[An]:i.FUNC_ADD,[Ga]:i.FUNC_SUBTRACT,[ka]:i.FUNC_REVERSE_SUBTRACT};Oe[Wa]=i.MIN,Oe[Xa]=i.MAX;const et={[qa]:i.ZERO,[Ya]:i.ONE,[Ka]:i.SRC_COLOR,[Gi]:i.SRC_ALPHA,[eo]:i.SRC_ALPHA_SATURATE,[Ja]:i.DST_COLOR,[$a]:i.DST_ALPHA,[Za]:i.ONE_MINUS_SRC_COLOR,[ki]:i.ONE_MINUS_SRC_ALPHA,[Qa]:i.ONE_MINUS_DST_COLOR,[ja]:i.ONE_MINUS_DST_ALPHA,[to]:i.CONSTANT_COLOR,[no]:i.ONE_MINUS_CONSTANT_COLOR,[io]:i.CONSTANT_ALPHA,[ro]:i.ONE_MINUS_CONSTANT_ALPHA};function L(P,ae,k,K,ue,le,Ce,tt,ct,Ye){if(P===dn){M===!0&&(Ee(i.BLEND),M=!1);return}if(M===!1&&(ne(i.BLEND),M=!0),P!==Va){if(P!==p||Ye!==S){if((h!==An||E!==An)&&(i.blendEquation(i.FUNC_ADD),h=An,E=An),Ye)switch(P){case Kn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _0:i.blendFunc(i.ONE,i.ONE);break;case ts:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ns:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Kn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _0:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ts:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ns:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}A=null,T=null,N=null,C=null,b.set(0,0,0),w=0,p=P,S=Ye}return}ue=ue||ae,le=le||k,Ce=Ce||K,(ae!==h||ue!==E)&&(i.blendEquationSeparate(Oe[ae],Oe[ue]),h=ae,E=ue),(k!==A||K!==T||le!==N||Ce!==C)&&(i.blendFuncSeparate(et[k],et[K],et[le],et[Ce]),A=k,T=K,N=le,C=Ce),(tt.equals(b)===!1||ct!==w)&&(i.blendColor(tt.r,tt.g,tt.b,ct),b.copy(tt),w=ct),p=P,S=!1}function dt(P,ae){P.side===Zt?Ee(i.CULL_FACE):ne(i.CULL_FACE);let k=P.side===vt;ae&&(k=!k),Fe(k),P.blending===Kn&&P.transparent===!1?L(dn):L(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const K=P.stencilWrite;o.setTest(K),K&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),We(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function Ne(P){P!==Ba?(ne(i.CULL_FACE),P!==R&&(P===es?i.cullFace(i.BACK):P===za?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),R=P}function Se(P){P!==H&&(W&&i.lineWidth(P),H=P)}function We(P,ae,k){P?(ne(i.POLYGON_OFFSET_FILL),(O!==ae||G!==k)&&(i.polygonOffset(ae,k),O=ae,G=k)):Ee(i.POLYGON_OFFSET_FILL)}function pe(P){P?ne(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function y(P){P===void 0&&(P=i.TEXTURE0+Z-1),re!==P&&(i.activeTexture(P),re=P)}function _(P,ae,k){k===void 0&&(re===null?k=i.TEXTURE0+Z-1:k=re);let K=se[k];K===void 0&&(K={type:void 0,texture:void 0},se[k]=K),(K.type!==P||K.texture!==ae)&&(re!==k&&(i.activeTexture(k),re=k),i.bindTexture(P,ae||ee[P]),K.type=P,K.texture=ae)}function F(){const P=se[re];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ze(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(P){De.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),De.copy(P))}function de(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function Be(P,ae){let k=c.get(ae);k===void 0&&(k=new WeakMap,c.set(ae,k));let K=k.get(P);K===void 0&&(K=i.getUniformBlockIndex(ae,P.name),k.set(P,K))}function Ue(P,ae){const K=c.get(ae).get(P);l.get(ae)!==K&&(i.uniformBlockBinding(ae,K,P.__bindingPointIndex),l.set(ae,K))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},re=null,se={},d={},f=new WeakMap,m=[],g=null,M=!1,p=null,h=null,A=null,T=null,E=null,N=null,C=null,b=new Ge(0,0,0),w=0,S=!1,v=null,R=null,H=null,O=null,G=null,De.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:Ee,bindFramebuffer:Ae,drawBuffers:be,useProgram:ke,setBlending:L,setMaterial:dt,setFlipSided:Fe,setCullFace:Ne,setLineWidth:Se,setPolygonOffset:We,setScissorTest:pe,activeTexture:y,bindTexture:_,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:$,texImage2D:fe,texImage3D:Te,updateUBOMapping:Be,uniformBlockBinding:Ue,texStorage2D:ze,texStorage3D:Q,texSubImage2D:q,texSubImage3D:xe,compressedTexSubImage2D:oe,compressedTexSubImage3D:he,scissor:Re,viewport:de,reset:$e}}function $s(i,e,t,n){const r=Lf(n);switch(t){case oa:return i*e;case ca:return i*e;case ua:return i*e*2;case ha:return i*e/r.components*r.byteLength;case Or:return i*e/r.components*r.byteLength;case fa:return i*e*2/r.components*r.byteLength;case Br:return i*e*2/r.components*r.byteLength;case la:return i*e*3/r.components*r.byteLength;case Ut:return i*e*4/r.components*r.byteLength;case zr:return i*e*4/r.components*r.byteLength;case Z0:case $0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case j0:case J0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nr:case rr:return Math.max(i,16)*Math.max(e,8)/4;case tr:case ir:return Math.max(i,8)*Math.max(e,8)/2;case sr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ur:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _r:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Q0:case Er:case yr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case da:case Tr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ar:case br:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case en:case ra:return{byteLength:1,components:1};case g0:case sa:case v0:return{byteLength:2,components:1};case Nr:case Fr:return{byteLength:2,components:4};case Pn:case Ir:case $t:return{byteLength:4,components:1};case aa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Df(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return m?new OffscreenCanvas(y,_):ni("canvas")}function M(y,_,F){let Y=1;const $=pe(y);if(($.width>F||$.height>F)&&(Y=F/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const q=Math.floor(Y*$.width),xe=Math.floor(Y*$.height);d===void 0&&(d=g(q,xe));const oe=_?g(q,xe):d;return oe.width=q,oe.height=xe,oe.getContext("2d").drawImage(y,0,0,q,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+xe+")."),oe}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function p(y){return y.generateMipmaps}function h(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,_,F,Y,$=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q=_;if(_===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),_===i.RGBA){const xe=$?oi:He.getTransfer(Y);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=xe===Ke?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function E(y,_){let F;return y?_===null||_===Pn||_===e0?F=i.DEPTH24_STENCIL8:_===$t?F=i.DEPTH32F_STENCIL8:_===g0&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Pn||_===e0?F=i.DEPTH_COMPONENT24:_===$t?F=i.DEPTH_COMPONENT32F:_===g0&&(F=i.DEPTH_COMPONENT16),F}function N(y,_){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==It&&y.minFilter!==zt?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function C(y){const _=y.target;_.removeEventListener("dispose",C),w(_),_.isVideoTexture&&u.delete(_)}function b(y){const _=y.target;_.removeEventListener("dispose",b),v(_)}function w(y){const _=n.get(y);if(_.__webglInit===void 0)return;const F=y.source,Y=f.get(F);if(Y){const $=Y[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(y),Object.keys(Y).length===0&&f.delete(F)}n.remove(y)}function S(y){const _=n.get(y);i.deleteTexture(_.__webglTexture);const F=y.source,Y=f.get(F);delete Y[_.__cacheKey],a.memory.textures--}function v(y){const _=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let $=0;$<_.__webglFramebuffer[Y].length;$++)i.deleteFramebuffer(_.__webglFramebuffer[Y][$]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=y.textures;for(let Y=0,$=F.length;Y<$;Y++){const q=n.get(F[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(y)}let R=0;function H(){R=0}function O(){const y=R;return y>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),R+=1,y}function G(y){const _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function Z(y,_){const F=n.get(y);if(y.isVideoTexture&&Se(y),y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){const Y=y.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,y,_);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function W(y,_){const F=n.get(y);if(y.version>0&&F.__version!==y.version){X(F,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function J(y,_){const F=n.get(y);if(y.version>0&&F.__version!==y.version){X(F,y,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function V(y,_){const F=n.get(y);if(y.version>0&&F.__version!==y.version){j(F,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const re={[Qi]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[er]:i.MIRRORED_REPEAT},se={[It]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[b0]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[fi]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},me={[Mo]:i.NEVER,[bo]:i.ALWAYS,[So]:i.LESS,[pa]:i.LEQUAL,[Eo]:i.EQUAL,[Ao]:i.GEQUAL,[yo]:i.GREATER,[To]:i.NOTEQUAL};function ye(y,_){if(_.type===$t&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===zt||_.magFilter===fi||_.magFilter===b0||_.magFilter===wn||_.minFilter===zt||_.minFilter===fi||_.minFilter===b0||_.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,re[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,re[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,re[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,se[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,se[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===It||_.minFilter!==b0&&_.minFilter!==wn||_.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function De(y,_){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",C));const Y=_.source;let $=f.get(Y);$===void 0&&($={},f.set(Y,$));const q=G(_);if(q!==y.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[q].usedTimes++;const xe=$[y.__cacheKey];xe!==void 0&&($[y.__cacheKey].usedTimes--,xe.usedTimes===0&&S(_)),y.__cacheKey=q,y.__webglTexture=$[q].texture}return F}function X(y,_,F){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);const $=De(y,_),q=_.source;t.bindTexture(Y,y.__webglTexture,i.TEXTURE0+F);const xe=n.get(q);if(q.version!==xe.__version||$===!0){t.activeTexture(i.TEXTURE0+F);const oe=He.getPrimaries(He.workingColorSpace),he=_.colorSpace===hn?null:He.getPrimaries(_.colorSpace),ze=_.colorSpace===hn||oe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Q=M(_.image,!1,r.maxTextureSize);Q=We(_,Q);const fe=s.convert(_.format,_.colorSpace),Te=s.convert(_.type);let Re=T(_.internalFormat,fe,Te,_.colorSpace,_.isVideoTexture);ye(Y,_);let de;const Be=_.mipmaps,Ue=_.isVideoTexture!==!0,$e=xe.__version===void 0||$===!0,P=q.dataReady,ae=N(_,Q);if(_.isDepthTexture)Re=E(_.format===t0,_.type),$e&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Re,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Re,Q.width,Q.height,0,fe,Te,null));else if(_.isDataTexture)if(Be.length>0){Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,ae,Re,Be[0].width,Be[0].height);for(let k=0,K=Be.length;k<K;k++)de=Be[k],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,de.width,de.height,fe,Te,de.data):t.texImage2D(i.TEXTURE_2D,k,Re,de.width,de.height,0,fe,Te,de.data);_.generateMipmaps=!1}else Ue?($e&&t.texStorage2D(i.TEXTURE_2D,ae,Re,Q.width,Q.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,fe,Te,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Re,Q.width,Q.height,0,fe,Te,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ue&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,Be[0].width,Be[0].height,Q.depth);for(let k=0,K=Be.length;k<K;k++)if(de=Be[k],_.format!==Ut)if(fe!==null)if(Ue){if(P)if(_.layerUpdates.size>0){const ue=$s(de.width,de.height,_.format,_.type);for(const le of _.layerUpdates){const Ce=de.data.subarray(le*ue/de.data.BYTES_PER_ELEMENT,(le+1)*ue/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,le,de.width,de.height,1,fe,Ce)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,de.width,de.height,Q.depth,fe,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Re,de.width,de.height,Q.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,de.width,de.height,Q.depth,fe,Te,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,k,Re,de.width,de.height,Q.depth,0,fe,Te,de.data)}else{Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,ae,Re,Be[0].width,Be[0].height);for(let k=0,K=Be.length;k<K;k++)de=Be[k],_.format!==Ut?fe!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(i.TEXTURE_2D,k,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?P&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,de.width,de.height,fe,Te,de.data):t.texImage2D(i.TEXTURE_2D,k,Re,de.width,de.height,0,fe,Te,de.data)}else if(_.isDataArrayTexture)if(Ue){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,Q.width,Q.height,Q.depth),P)if(_.layerUpdates.size>0){const k=$s(Q.width,Q.height,_.format,_.type);for(const K of _.layerUpdates){const ue=Q.data.subarray(K*k/Q.data.BYTES_PER_ELEMENT,(K+1)*k/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,fe,Te,ue)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Te,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,Q.width,Q.height,Q.depth,0,fe,Te,Q.data);else if(_.isData3DTexture)Ue?($e&&t.texStorage3D(i.TEXTURE_3D,ae,Re,Q.width,Q.height,Q.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Te,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Re,Q.width,Q.height,Q.depth,0,fe,Te,Q.data);else if(_.isFramebufferTexture){if($e)if(Ue)t.texStorage2D(i.TEXTURE_2D,ae,Re,Q.width,Q.height);else{let k=Q.width,K=Q.height;for(let ue=0;ue<ae;ue++)t.texImage2D(i.TEXTURE_2D,ue,Re,k,K,0,fe,Te,null),k>>=1,K>>=1}}else if(Be.length>0){if(Ue&&$e){const k=pe(Be[0]);t.texStorage2D(i.TEXTURE_2D,ae,Re,k.width,k.height)}for(let k=0,K=Be.length;k<K;k++)de=Be[k],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,fe,Te,de):t.texImage2D(i.TEXTURE_2D,k,Re,fe,Te,de);_.generateMipmaps=!1}else if(Ue){if($e){const k=pe(Q);t.texStorage2D(i.TEXTURE_2D,ae,Re,k.width,k.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Te,Q)}else t.texImage2D(i.TEXTURE_2D,0,Re,fe,Te,Q);p(_)&&h(Y),xe.__version=q.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function j(y,_,F){if(_.image.length!==6)return;const Y=De(y,_),$=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+F);const q=n.get($);if($.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);const xe=He.getPrimaries(He.workingColorSpace),oe=_.colorSpace===hn?null:He.getPrimaries(_.colorSpace),he=_.colorSpace===hn||xe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const ze=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!ze&&!Q?fe[K]=M(_.image[K],!0,r.maxCubemapSize):fe[K]=Q?_.image[K].image:_.image[K],fe[K]=We(_,fe[K]);const Te=fe[0],Re=s.convert(_.format,_.colorSpace),de=s.convert(_.type),Be=T(_.internalFormat,Re,de,_.colorSpace),Ue=_.isVideoTexture!==!0,$e=q.__version===void 0||Y===!0,P=$.dataReady;let ae=N(_,Te);ye(i.TEXTURE_CUBE_MAP,_);let k;if(ze){Ue&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Be,Te.width,Te.height);for(let K=0;K<6;K++){k=fe[K].mipmaps;for(let ue=0;ue<k.length;ue++){const le=k[ue];_.format!==Ut?Re!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,le.width,le.height,Re,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,Be,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,le.width,le.height,Re,de,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,Be,le.width,le.height,0,Re,de,le.data)}}}else{if(k=_.mipmaps,Ue&&$e){k.length>0&&ae++;const K=pe(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Be,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Re,de,fe[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Be,fe[K].width,fe[K].height,0,Re,de,fe[K].data);for(let ue=0;ue<k.length;ue++){const Ce=k[ue].image[K].image;Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Ce.width,Ce.height,Re,de,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,Be,Ce.width,Ce.height,0,Re,de,Ce.data)}}else{Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Re,de,fe[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Be,Re,de,fe[K]);for(let ue=0;ue<k.length;ue++){const le=k[ue];Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Re,de,le.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,Be,Re,de,le.image[K])}}}p(_)&&h(i.TEXTURE_CUBE_MAP),q.__version=$.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ee(y,_,F,Y,$,q){const xe=s.convert(F.format,F.colorSpace),oe=s.convert(F.type),he=T(F.internalFormat,xe,oe,F.colorSpace),ze=n.get(_),Q=n.get(F);if(Q.__renderTarget=_,!ze.__hasExternalTextures){const fe=Math.max(1,_.width>>q),Te=Math.max(1,_.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,q,he,fe,Te,_.depth,0,xe,oe,null):t.texImage2D($,q,he,fe,Te,0,xe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Ne(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,$,Q.__webglTexture,0,Fe(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,$,Q.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(y,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){const Y=_.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,q=E(_.stencilBuffer,$),xe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Fe(_);Ne(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,y)}else{const Y=_.textures;for(let $=0;$<Y.length;$++){const q=Y[$],xe=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),he=T(q.internalFormat,xe,oe,q.colorSpace),ze=Fe(_);F&&Ne(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,he,_.width,_.height):Ne(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);const $=Y.__webglTexture,q=Fe(_);if(_.depthTexture.format===Zn)Ne(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(_.depthTexture.format===t0)Ne(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ae(y){const _=n.get(y),F=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){const Y=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){const $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=Y}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ee(_.__webglFramebuffer,y)}else if(F){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),ne(_.__webglDepthbuffer[Y],y,!1);else{const $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ne(_.__webglDepthbuffer,y,!1);else{const Y=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(y,_,F){const Y=n.get(y);_!==void 0&&ee(Y.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ae(y)}function ke(y){const _=y.texture,F=n.get(y),Y=n.get(_);y.addEventListener("dispose",b);const $=y.textures,q=y.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let he=0;he<_.mipmaps.length;he++)F.__webglFramebuffer[oe][he]=i.createFramebuffer()}else F.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)F.__webglFramebuffer[oe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xe)for(let oe=0,he=$.length;oe<he;oe++){const ze=n.get($[oe]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Ne(y)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){const he=$[oe];F.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);const ze=s.convert(he.format,he.colorSpace),Q=s.convert(he.type),fe=T(he.internalFormat,ze,Q,he.colorSpace,y.isXRRenderTarget===!0),Te=Fe(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(F.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ye(i.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let he=0;he<_.mipmaps.length;he++)ee(F.__webglFramebuffer[oe][he],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else ee(F.__webglFramebuffer[oe],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(_)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let oe=0,he=$.length;oe<he;oe++){const ze=$[oe],Q=n.get(ze);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),ye(i.TEXTURE_2D,ze),ee(F.__webglFramebuffer,y,ze,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),p(ze)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(oe=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),ye(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let he=0;he<_.mipmaps.length;he++)ee(F.__webglFramebuffer[he],y,_,i.COLOR_ATTACHMENT0,oe,he);else ee(F.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,oe,0);p(_)&&h(oe),t.unbindTexture()}y.depthBuffer&&Ae(y)}function Oe(y){const _=y.textures;for(let F=0,Y=_.length;F<Y;F++){const $=_[F];if(p($)){const q=A(y),xe=n.get($).__webglTexture;t.bindTexture(q,xe),h(q),t.unbindTexture()}}}const et=[],L=[];function dt(y){if(y.samples>0){if(Ne(y)===!1){const _=y.textures,F=y.width,Y=y.height;let $=i.COLOR_BUFFER_BIT;const q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(y),oe=_.length>1;if(oe)for(let he=0;he<_.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let he=0;he<_.length;he++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);const ze=n.get(_[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,$,i.NEAREST),l===!0&&(et.length=0,L.length=0,et.push(i.COLOR_ATTACHMENT0+he),y.depthBuffer&&y.resolveDepthBuffer===!1&&(et.push(q),L.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let he=0;he<_.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);const ze=n.get(_[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Fe(y){return Math.min(r.maxSamples,y.samples)}function Ne(y){const _=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(y){const _=a.render.frame;u.get(y)!==_&&(u.set(y,_),y.update())}function We(y,_){const F=y.colorSpace,Y=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==i0&&F!==hn&&(He.getTransfer(F)===Ke?(Y!==Ut||$!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function pe(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=be,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function Uf(i,e){function t(n,r=hn){let s;const a=He.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===aa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ra)return i.BYTE;if(n===sa)return i.SHORT;if(n===g0)return i.UNSIGNED_SHORT;if(n===Ir)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===$t)return i.FLOAT;if(n===v0)return i.HALF_FLOAT;if(n===oa)return i.ALPHA;if(n===la)return i.RGB;if(n===Ut)return i.RGBA;if(n===ca)return i.LUMINANCE;if(n===ua)return i.LUMINANCE_ALPHA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===t0)return i.DEPTH_STENCIL;if(n===ha)return i.RED;if(n===Or)return i.RED_INTEGER;if(n===fa)return i.RG;if(n===Br)return i.RG_INTEGER;if(n===zr)return i.RGBA_INTEGER;if(n===Z0||n===$0||n===j0||n===J0)if(a===Ke)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Z0)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===j0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===J0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Z0)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$0)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===j0)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===J0)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tr||n===nr||n===ir||n===rr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ir)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sr||n===ar||n===or)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sr||n===ar)return a===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===or)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lr||n===cr||n===ur||n===hr||n===fr||n===dr||n===pr||n===mr||n===_r||n===gr||n===vr||n===xr||n===Mr||n===Sr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ur)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_r)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sr)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Q0||n===Er||n===yr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Q0)return a===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Er)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===Tr||n===Ar||n===br)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Q0)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===br)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===e0?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class If extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class m0 extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nf={type:"move"};class Vi{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new m0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new m0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new m0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),h=this._getHandJoint(c,M);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new m0;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ff=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Of=`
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

}`;class Bf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new xt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:Ff,fragmentShader:Of,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zf extends r0{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null;const M=new Bf,p=t.getContextAttributes();let h=null,A=null;const T=[],E=[],N=new Ze;let C=null;const b=new gt;b.viewport=new it;const w=new gt;w.viewport=new it;const S=[b,w],v=new If;let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=T[X];return j===void 0&&(j=new Vi,T[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=T[X];return j===void 0&&(j=new Vi,T[X]=j),j.getGripSpace()},this.getHand=function(X){let j=T[X];return j===void 0&&(j=new Vi,T[X]=j),j.getHandSpace()};function O(X){const j=E.indexOf(X.inputSource);if(j===-1)return;const ee=T[j];ee!==void 0&&(ee.update(X.inputSource,X.frame,c||a),ee.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Z);for(let X=0;X<T.length;X++){const j=E[X];j!==null&&(E[X]=null,T[X].disconnect(j))}R=null,H=null,M.reset(),e.setRenderTarget(h),m=null,f=null,d=null,r=null,A=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Ln(m.framebufferWidth,m.framebufferHeight,{format:Ut,type:en,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,ee=null,ne=null;p.depth&&(ne=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=p.stencil?t0:Zn,ee=p.stencil?e0:Pn);const Ee={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Ln(f.textureWidth,f.textureHeight,{format:Ut,type:en,depthTexture:new Ca(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Z(X){for(let j=0;j<X.removed.length;j++){const ee=X.removed[j],ne=E.indexOf(ee);ne>=0&&(E[ne]=null,T[ne].disconnect(ee))}for(let j=0;j<X.added.length;j++){const ee=X.added[j];let ne=E.indexOf(ee);if(ne===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=E.length){E.push(ee),ne=Ae;break}else if(E[Ae]===null){E[Ae]=ee,ne=Ae;break}if(ne===-1)break}const Ee=T[ne];Ee&&Ee.connect(ee)}}const W=new I,J=new I;function V(X,j,ee){W.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(ee.matrixWorld);const ne=W.distanceTo(J),Ee=j.projectionMatrix.elements,Ae=ee.projectionMatrix.elements,be=Ee[14]/(Ee[10]-1),ke=Ee[14]/(Ee[10]+1),Oe=(Ee[9]+1)/Ee[5],et=(Ee[9]-1)/Ee[5],L=(Ee[8]-1)/Ee[0],dt=(Ae[8]+1)/Ae[0],Fe=be*L,Ne=be*dt,Se=ne/(-L+dt),We=Se*-L;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(We),X.translateZ(Se),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ee[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const pe=be+Se,y=ke+Se,_=Fe-We,F=Ne+(ne-We),Y=Oe*ke/y*pe,$=et*ke/y*pe;X.projectionMatrix.makePerspective(_,F,Y,$,pe,y),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,ee=X.far;M.texture!==null&&(M.depthNear>0&&(j=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),v.near=w.near=b.near=j,v.far=w.far=b.far=ee,(R!==v.near||H!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,H=v.far),b.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,v.layers.mask=b.layers.mask|w.layers.mask;const ne=X.parent,Ee=v.cameras;re(v,ne);for(let Ae=0;Ae<Ee.length;Ae++)re(Ee[Ae],ne);Ee.length===2?V(v,b,w):v.projectionMatrix.copy(b.projectionMatrix),se(X,v,ne)};function se(X,j,ee){ee===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ee.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Rr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(v)};let me=null;function ye(X,j){if(u=j.getViewerPose(c||a),g=j,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let ne=!1;ee.length!==v.cameras.length&&(v.cameras.length=0,ne=!0);for(let Ae=0;Ae<ee.length;Ae++){const be=ee[Ae];let ke=null;if(m!==null)ke=m.getViewport(be);else{const et=d.getViewSubImage(f,be);ke=et.viewport,Ae===0&&(e.setRenderTargetTextures(A,et.colorTexture,f.ignoreDepthValues?void 0:et.depthStencilTexture),e.setRenderTarget(A))}let Oe=S[Ae];Oe===void 0&&(Oe=new gt,Oe.layers.enable(Ae),Oe.viewport=new it,S[Ae]=Oe),Oe.matrix.fromArray(be.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(be.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ke.x,ke.y,ke.width,ke.height),Ae===0&&(v.matrix.copy(Oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ne===!0&&v.cameras.push(Oe)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Ae=d.getDepthInformation(ee[0]);Ae&&Ae.isValid&&Ae.texture&&M.init(e,Ae,r.renderState)}}for(let ee=0;ee<T.length;ee++){const ne=E[ee],Ee=T[ee];ne!==null&&Ee!==void 0&&Ee.update(ne,j,c||a)}me&&me(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const De=new wa;De.setAnimationLoop(ye),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}}const En=new tn,Hf=new nt;function Vf(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Ta(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,A,T,E){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,E)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),M(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,A,T):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===vt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===vt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const A=e.get(h),T=A.envMap,E=A.envMapRotation;T&&(p.envMap.value=T,En.copy(E),En.x*=-1,En.y*=-1,En.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),p.envMapRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(En)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,A,T){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*A,p.scale.value=T*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,A){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function M(p,h){const A=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Gf(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,T){const E=T.program;n.uniformBlockBinding(A,E)}function c(A,T){let E=r[A.id];E===void 0&&(g(A),E=u(A),r[A.id]=E,A.addEventListener("dispose",p));const N=T.program;n.updateUBOMapping(A,N);const C=e.render.frame;s[A.id]!==C&&(f(A),s[A.id]=C)}function u(A){const T=d();A.__bindingPointIndex=T;const E=i.createBuffer(),N=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,N,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const T=r[A.id],E=A.uniforms,N=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,b=E.length;C<b;C++){const w=Array.isArray(E[C])?E[C]:[E[C]];for(let S=0,v=w.length;S<v;S++){const R=w[S];if(m(R,C,S,N)===!0){const H=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let Z=0;Z<O.length;Z++){const W=O[Z],J=M(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,T,E,N){const C=A.value,b=T+"_"+E;if(N[b]===void 0)return typeof C=="number"||typeof C=="boolean"?N[b]=C:N[b]=C.clone(),!0;{const w=N[b];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return N[b]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function g(A){const T=A.uniforms;let E=0;const N=16;for(let b=0,w=T.length;b<w;b++){const S=Array.isArray(T[b])?T[b]:[T[b]];for(let v=0,R=S.length;v<R;v++){const H=S[v],O=Array.isArray(H.value)?H.value:[H.value];for(let G=0,Z=O.length;G<Z;G++){const W=O[G],J=M(W),V=E%N,re=V%J.boundary,se=V+re;E+=re,se!==0&&N-se<J.storage&&(E+=N-se),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=J.storage}}}const C=E%N;return C>0&&(E+=N-C),A.__size=E,A.__cache={},this}function M(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function p(A){const T=A.target;T.removeEventListener("dispose",p);const E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(const A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class kf{constructor(e={}){const{canvas:t=Co(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),M=new Int32Array(4);let p=null,h=null;const A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=pn,this.toneMappingExposure=1;const E=this;let N=!1,C=0,b=0,w=null,S=-1,v=null;const R=new it,H=new it;let O=null;const G=new Ge(0);let Z=0,W=t.width,J=t.height,V=1,re=null,se=null;const me=new it(0,0,W,J),ye=new it(0,0,W,J);let De=!1;const X=new Ra;let j=!1,ee=!1;const ne=new nt,Ee=new nt,Ae=new I,be=new it,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function et(){return w===null?V:1}let L=n;function dt(x,D){return t.getContext(x,D)}try{const x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ur}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",le,!1),L===null){const D="webgl2";if(L=dt(D,x),L===null)throw dt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Fe,Ne,Se,We,pe,y,_,F,Y,$,q,xe,oe,he,ze,Q,fe,Te,Re,de,Be,Ue,$e,P;function ae(){Fe=new Yu(L),Fe.init(),Ue=new Uf(L,Fe),Ne=new Hu(L,Fe,e,Ue),Se=new Pf(L,Fe),Ne.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),We=new $u(L),pe=new mf,y=new Df(L,Fe,Se,pe,Ne,Ue,We),_=new Gu(E),F=new qu(E),Y=new nl(L),$e=new Bu(L,Y),$=new Ku(L,Y,We,$e),q=new Ju(L,$,Y,We),Re=new ju(L,Ne,y),Q=new Vu(pe),xe=new pf(E,_,F,Fe,Ne,$e,Q),oe=new Vf(E,pe),he=new gf,ze=new yf(Fe),Te=new Ou(E,_,F,Se,q,m,l),fe=new wf(E,q,Ne),P=new Gf(L,We,Ne,Se),de=new zu(L,Fe,We),Be=new Zu(L,Fe,We),We.programs=xe.programs,E.capabilities=Ne,E.extensions=Fe,E.properties=pe,E.renderLists=he,E.shadowMap=fe,E.state=Se,E.info=We}ae();const k=new zf(E,L);this.xr=k,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const x=Fe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Fe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(W,J,!1))},this.getSize=function(x){return x.set(W,J)},this.setSize=function(x,D,B=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=x,J=D,t.width=Math.floor(x*V),t.height=Math.floor(D*V),B===!0&&(t.style.width=x+"px",t.style.height=D+"px"),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(W*V,J*V).floor()},this.setDrawingBufferSize=function(x,D,B){W=x,J=D,V=B,t.width=Math.floor(x*B),t.height=Math.floor(D*B),this.setViewport(0,0,x,D)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(me)},this.setViewport=function(x,D,B,z){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,D,B,z),Se.viewport(R.copy(me).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(ye)},this.setScissor=function(x,D,B,z){x.isVector4?ye.set(x.x,x.y,x.z,x.w):ye.set(x,D,B,z),Se.scissor(H.copy(ye).multiplyScalar(V).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(x){Se.setScissorTest(De=x)},this.setOpaqueSort=function(x){re=x},this.setTransparentSort=function(x){se=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(x=!0,D=!0,B=!0){let z=0;if(x){let U=!1;if(w!==null){const te=w.texture.format;U=te===zr||te===Br||te===Or}if(U){const te=w.texture.type,ce=te===en||te===Pn||te===g0||te===e0||te===Nr||te===Fr,_e=Te.getClearColor(),ge=Te.getClearAlpha(),we=_e.r,Pe=_e.g,ve=_e.b;ce?(g[0]=we,g[1]=Pe,g[2]=ve,g[3]=ge,L.clearBufferuiv(L.COLOR,0,g)):(M[0]=we,M[1]=Pe,M[2]=ve,M[3]=ge,L.clearBufferiv(L.COLOR,0,M))}else z|=L.COLOR_BUFFER_BIT}D&&(z|=L.DEPTH_BUFFER_BIT),B&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",le,!1),he.dispose(),ze.dispose(),pe.dispose(),_.dispose(),F.dispose(),q.dispose(),$e.dispose(),P.dispose(),xe.dispose(),k.dispose(),k.removeEventListener("sessionstart",qr),k.removeEventListener("sessionend",Yr),_n.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const x=We.autoReset,D=fe.enabled,B=fe.autoUpdate,z=fe.needsUpdate,U=fe.type;ae(),We.autoReset=x,fe.enabled=D,fe.autoUpdate=B,fe.needsUpdate=z,fe.type=U}function le(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ce(x){const D=x.target;D.removeEventListener("dispose",Ce),tt(D)}function tt(x){ct(x),pe.remove(x)}function ct(x){const D=pe.get(x).programs;D!==void 0&&(D.forEach(function(B){xe.releaseProgram(B)}),x.isShaderMaterial&&xe.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,B,z,U,te){D===null&&(D=ke);const ce=U.isMesh&&U.matrixWorld.determinant()<0,_e=Na(x,D,B,z,U);Se.setMaterial(z,ce);let ge=B.index,we=1;if(z.wireframe===!0){if(ge=$.getWireframeAttribute(B),ge===void 0)return;we=2}const Pe=B.drawRange,ve=B.attributes.position;let Ve=Pe.start*we,je=(Pe.start+Pe.count)*we;te!==null&&(Ve=Math.max(Ve,te.start*we),je=Math.min(je,(te.start+te.count)*we)),ge!==null?(Ve=Math.max(Ve,0),je=Math.min(je,ge.count)):ve!=null&&(Ve=Math.max(Ve,0),je=Math.min(je,ve.count));const Je=je-Ve;if(Je<0||Je===1/0)return;$e.setup(U,z,_e,B,ge);let pt,Xe=de;if(ge!==null&&(pt=Y.get(ge),Xe=Be,Xe.setIndex(pt)),U.isMesh)z.wireframe===!0?(Se.setLineWidth(z.wireframeLinewidth*et()),Xe.setMode(L.LINES)):Xe.setMode(L.TRIANGLES);else if(U.isLine){let Me=z.linewidth;Me===void 0&&(Me=1),Se.setLineWidth(Me*et()),U.isLineSegments?Xe.setMode(L.LINES):U.isLineLoop?Xe.setMode(L.LINE_LOOP):Xe.setMode(L.LINE_STRIP)}else U.isPoints?Xe.setMode(L.POINTS):U.isSprite&&Xe.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Xe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Me=U._multiDrawStarts,Gt=U._multiDrawCounts,qe=U._multiDrawCount,wt=ge?Y.get(ge).bytesPerElement:1,Dn=pe.get(z).currentProgram.getUniforms();for(let St=0;St<qe;St++)Dn.setValue(L,"_gl_DrawID",St),Xe.render(Me[St]/wt,Gt[St])}else if(U.isInstancedMesh)Xe.renderInstances(Ve,Je,U.count);else if(B.isInstancedBufferGeometry){const Me=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Gt=Math.min(B.instanceCount,Me);Xe.renderInstances(Ve,Je,Gt)}else Xe.render(Ve,Je)};function Ye(x,D,B){x.transparent===!0&&x.side===Zt&&x.forceSinglePass===!1?(x.side=vt,x.needsUpdate=!0,A0(x,D,B),x.side=mn,x.needsUpdate=!0,A0(x,D,B),x.side=Zt):A0(x,D,B)}this.compile=function(x,D,B=null){B===null&&(B=x),h=ze.get(B),h.init(D),T.push(h),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),x!==B&&x.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();const z=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){const _e=te[ce];Ye(_e,B,U),z.add(_e)}else Ye(te,B,U),z.add(te)}),T.pop(),h=null,z},this.compileAsync=function(x,D,B=null){const z=this.compile(x,D,B);return new Promise(U=>{function te(){if(z.forEach(function(ce){pe.get(ce).currentProgram.isReady()&&z.delete(ce)}),z.size===0){U(x);return}setTimeout(te,10)}Fe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Rt=null;function Vt(x){Rt&&Rt(x)}function qr(){_n.stop()}function Yr(){_n.start()}const _n=new wa;_n.setAnimationLoop(Vt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(x){Rt=x,k.setAnimationLoop(x),x===null?_n.stop():_n.start()},k.addEventListener("sessionstart",qr),k.addEventListener("sessionend",Yr),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(D),D=k.getCamera()),x.isScene===!0&&x.onBeforeRender(E,x,D,w),h=ze.get(x,T.length),h.init(D),T.push(h),Ee.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(Ee),ee=this.localClippingEnabled,j=Q.init(this.clippingPlanes,ee),p=he.get(x,A.length),p.init(),A.push(p),k.enabled===!0&&k.isPresenting===!0){const te=E.xr.getDepthSensingMesh();te!==null&&hi(te,D,-1/0,E.sortObjects)}hi(x,D,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(re,se),Oe=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Oe&&Te.addToRenderList(p,x),this.info.render.frame++,j===!0&&Q.beginShadows();const B=h.state.shadowsArray;fe.render(B,x,D),j===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,U=p.transmissive;if(h.setupLights(),D.isArrayCamera){const te=D.cameras;if(U.length>0)for(let ce=0,_e=te.length;ce<_e;ce++){const ge=te[ce];Zr(z,U,x,ge)}Oe&&Te.render(x);for(let ce=0,_e=te.length;ce<_e;ce++){const ge=te[ce];Kr(p,x,ge,ge.viewport)}}else U.length>0&&Zr(z,U,x,D),Oe&&Te.render(x),Kr(p,x,D);w!==null&&(y.updateMultisampleRenderTarget(w),y.updateRenderTargetMipmap(w)),x.isScene===!0&&x.onAfterRender(E,x,D),$e.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(h=T[T.length-1],j===!0&&Q.setGlobalState(E.clippingPlanes,h.state.camera)):h=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function hi(x,D,B,z){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||X.intersectsSprite(x)){z&&be.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ee);const ce=q.update(x),_e=x.material;_e.visible&&p.push(x,ce,_e,B,be.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||X.intersectsObject(x))){const ce=q.update(x),_e=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),be.copy(x.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),be.copy(ce.boundingSphere.center)),be.applyMatrix4(x.matrixWorld).applyMatrix4(Ee)),Array.isArray(_e)){const ge=ce.groups;for(let we=0,Pe=ge.length;we<Pe;we++){const ve=ge[we],Ve=_e[ve.materialIndex];Ve&&Ve.visible&&p.push(x,ce,Ve,B,be.z,ve)}}else _e.visible&&p.push(x,ce,_e,B,be.z,null)}}const te=x.children;for(let ce=0,_e=te.length;ce<_e;ce++)hi(te[ce],D,B,z)}function Kr(x,D,B,z){const U=x.opaque,te=x.transmissive,ce=x.transparent;h.setupLightsView(B),j===!0&&Q.setGlobalState(E.clippingPlanes,B),z&&Se.viewport(R.copy(z)),U.length>0&&T0(U,D,B),te.length>0&&T0(te,D,B),ce.length>0&&T0(ce,D,B),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Zr(x,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[z.id]===void 0&&(h.state.transmissionRenderTarget[z.id]=new Ln(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?v0:en,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));const te=h.state.transmissionRenderTarget[z.id],ce=z.viewport||R;te.setSize(ce.z,ce.w);const _e=E.getRenderTarget();E.setRenderTarget(te),E.getClearColor(G),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),Oe&&Te.render(B);const ge=E.toneMapping;E.toneMapping=pn;const we=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),h.setupLightsView(z),j===!0&&Q.setGlobalState(E.clippingPlanes,z),T0(x,B,z),y.updateMultisampleRenderTarget(te),y.updateRenderTargetMipmap(te),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ve=0,Ve=D.length;ve<Ve;ve++){const je=D[ve],Je=je.object,pt=je.geometry,Xe=je.material,Me=je.group;if(Xe.side===Zt&&Je.layers.test(z.layers)){const Gt=Xe.side;Xe.side=vt,Xe.needsUpdate=!0,$r(Je,B,z,pt,Xe,Me),Xe.side=Gt,Xe.needsUpdate=!0,Pe=!0}}Pe===!0&&(y.updateMultisampleRenderTarget(te),y.updateRenderTargetMipmap(te))}E.setRenderTarget(_e),E.setClearColor(G,Z),we!==void 0&&(z.viewport=we),E.toneMapping=ge}function T0(x,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,te=x.length;U<te;U++){const ce=x[U],_e=ce.object,ge=ce.geometry,we=z===null?ce.material:z,Pe=ce.group;_e.layers.test(B.layers)&&$r(_e,D,B,ge,we,Pe)}}function $r(x,D,B,z,U,te){x.onBeforeRender(E,D,B,z,U,te),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(E,D,B,z,x,te),U.transparent===!0&&U.side===Zt&&U.forceSinglePass===!1?(U.side=vt,U.needsUpdate=!0,E.renderBufferDirect(B,D,z,U,x,te),U.side=mn,U.needsUpdate=!0,E.renderBufferDirect(B,D,z,U,x,te),U.side=Zt):E.renderBufferDirect(B,D,z,U,x,te),x.onAfterRender(E,D,B,z,U,te)}function A0(x,D,B){D.isScene!==!0&&(D=ke);const z=pe.get(x),U=h.state.lights,te=h.state.shadowsArray,ce=U.state.version,_e=xe.getParameters(x,U.state,te,D,B),ge=xe.getProgramCacheKey(_e);let we=z.programs;z.environment=x.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(x.isMeshStandardMaterial?F:_).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,we===void 0&&(x.addEventListener("dispose",Ce),we=new Map,z.programs=we);let Pe=we.get(ge);if(Pe!==void 0){if(z.currentProgram===Pe&&z.lightsStateVersion===ce)return Jr(x,_e),Pe}else _e.uniforms=xe.getUniforms(x),x.onBeforeCompile(_e,E),Pe=xe.acquireProgram(_e,ge),we.set(ge,Pe),z.uniforms=_e.uniforms;const ve=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ve.clippingPlanes=Q.uniform),Jr(x,_e),z.needsLights=Oa(x),z.lightsStateVersion=ce,z.needsLights&&(ve.ambientLightColor.value=U.state.ambient,ve.lightProbe.value=U.state.probe,ve.directionalLights.value=U.state.directional,ve.directionalLightShadows.value=U.state.directionalShadow,ve.spotLights.value=U.state.spot,ve.spotLightShadows.value=U.state.spotShadow,ve.rectAreaLights.value=U.state.rectArea,ve.ltc_1.value=U.state.rectAreaLTC1,ve.ltc_2.value=U.state.rectAreaLTC2,ve.pointLights.value=U.state.point,ve.pointLightShadows.value=U.state.pointShadow,ve.hemisphereLights.value=U.state.hemi,ve.directionalShadowMap.value=U.state.directionalShadowMap,ve.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ve.spotShadowMap.value=U.state.spotShadowMap,ve.spotLightMatrix.value=U.state.spotLightMatrix,ve.spotLightMap.value=U.state.spotLightMap,ve.pointShadowMap.value=U.state.pointShadowMap,ve.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Pe,z.uniformsList=null,Pe}function jr(x){if(x.uniformsList===null){const D=x.currentProgram.getUniforms();x.uniformsList=ei.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function Jr(x,D){const B=pe.get(x);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Na(x,D,B,z,U){D.isScene!==!0&&(D=ke),y.resetTextureUnits();const te=D.fog,ce=z.isMeshStandardMaterial?D.environment:null,_e=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:i0,ge=(z.isMeshStandardMaterial?F:_).get(z.envMap||ce),we=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Pe=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ve=!!B.morphAttributes.position,Ve=!!B.morphAttributes.normal,je=!!B.morphAttributes.color;let Je=pn;z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Je=E.toneMapping);const pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Xe=pt!==void 0?pt.length:0,Me=pe.get(z),Gt=h.state.lights;if(j===!0&&(ee===!0||x!==v)){const Tt=x===v&&z.id===S;Q.setState(z,x,Tt)}let qe=!1;z.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Gt.state.version||Me.outputColorSpace!==_e||U.isBatchedMesh&&Me.batching===!1||!U.isBatchedMesh&&Me.batching===!0||U.isBatchedMesh&&Me.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Me.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Me.instancing===!1||!U.isInstancedMesh&&Me.instancing===!0||U.isSkinnedMesh&&Me.skinning===!1||!U.isSkinnedMesh&&Me.skinning===!0||U.isInstancedMesh&&Me.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Me.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Me.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Me.instancingMorph===!1&&U.morphTexture!==null||Me.envMap!==ge||z.fog===!0&&Me.fog!==te||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Q.numPlanes||Me.numIntersection!==Q.numIntersection)||Me.vertexAlphas!==we||Me.vertexTangents!==Pe||Me.morphTargets!==ve||Me.morphNormals!==Ve||Me.morphColors!==je||Me.toneMapping!==Je||Me.morphTargetsCount!==Xe)&&(qe=!0):(qe=!0,Me.__version=z.version);let wt=Me.currentProgram;qe===!0&&(wt=A0(z,D,U));let Dn=!1,St=!1,a0=!1;const Qe=wt.getUniforms(),Ot=Me.uniforms;if(Se.useProgram(wt.program)&&(Dn=!0,St=!0,a0=!0),z.id!==S&&(S=z.id,St=!0),Dn||v!==x){Se.buffers.depth.getReversed()?(ne.copy(x.projectionMatrix),Lo(ne),Do(ne),Qe.setValue(L,"projectionMatrix",ne)):Qe.setValue(L,"projectionMatrix",x.projectionMatrix),Qe.setValue(L,"viewMatrix",x.matrixWorldInverse);const nn=Qe.map.cameraPosition;nn!==void 0&&nn.setValue(L,Ae.setFromMatrixPosition(x.matrixWorld)),Ne.logarithmicDepthBuffer&&Qe.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Qe.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),v!==x&&(v=x,St=!0,a0=!0)}if(U.isSkinnedMesh){Qe.setOptional(L,U,"bindMatrix"),Qe.setOptional(L,U,"bindMatrixInverse");const Tt=U.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Qe.setValue(L,"boneTexture",Tt.boneTexture,y))}U.isBatchedMesh&&(Qe.setOptional(L,U,"batchingTexture"),Qe.setValue(L,"batchingTexture",U._matricesTexture,y),Qe.setOptional(L,U,"batchingIdTexture"),Qe.setValue(L,"batchingIdTexture",U._indirectTexture,y),Qe.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&Qe.setValue(L,"batchingColorTexture",U._colorsTexture,y));const o0=B.morphAttributes;if((o0.position!==void 0||o0.normal!==void 0||o0.color!==void 0)&&Re.update(U,B,wt),(St||Me.receiveShadow!==U.receiveShadow)&&(Me.receiveShadow=U.receiveShadow,Qe.setValue(L,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ot.envMap.value=ge,Ot.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Ot.envMapIntensity.value=D.environmentIntensity),St&&(Qe.setValue(L,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&Fa(Ot,a0),te&&z.fog===!0&&oe.refreshFogUniforms(Ot,te),oe.refreshMaterialUniforms(Ot,z,V,J,h.state.transmissionRenderTarget[x.id]),ei.upload(L,jr(Me),Ot,y)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ei.upload(L,jr(Me),Ot,y),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Qe.setValue(L,"center",U.center),Qe.setValue(L,"modelViewMatrix",U.modelViewMatrix),Qe.setValue(L,"normalMatrix",U.normalMatrix),Qe.setValue(L,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Tt=z.uniformsGroups;for(let nn=0,rn=Tt.length;nn<rn;nn++){const Qr=Tt[nn];P.update(Qr,wt),P.bind(Qr,wt)}}return wt}function Fa(x,D){x.ambientLightColor.needsUpdate=D,x.lightProbe.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function Oa(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(x,D,B){pe.get(x.texture).__webglTexture=D,pe.get(x.depthTexture).__webglTexture=B;const z=pe.get(x);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,D){const B=pe.get(x);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,B=0){w=x,C=D,b=B;let z=!0,U=null,te=!1,ce=!1;if(x){const ge=pe.get(x);if(ge.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(L.FRAMEBUFFER,null),z=!1;else if(ge.__webglFramebuffer===void 0)y.setupRenderTarget(x);else if(ge.__hasExternalTextures)y.rebindTextures(x,pe.get(x.texture).__webglTexture,pe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const ve=x.depthTexture;if(ge.__boundDepthTexture!==ve){if(ve!==null&&pe.has(ve)&&(x.width!==ve.image.width||x.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(x)}}const we=x.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ce=!0);const Pe=pe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Pe[D])?U=Pe[D][B]:U=Pe[D],te=!0):x.samples>0&&y.useMultisampledRTT(x)===!1?U=pe.get(x).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[B]:U=Pe,R.copy(x.viewport),H.copy(x.scissor),O=x.scissorTest}else R.copy(me).multiplyScalar(V).floor(),H.copy(ye).multiplyScalar(V).floor(),O=De;if(Se.bindFramebuffer(L.FRAMEBUFFER,U)&&z&&Se.drawBuffers(x,U),Se.viewport(R),Se.scissor(H),Se.setScissorTest(O),te){const ge=pe.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,ge.__webglTexture,B)}else if(ce){const ge=pe.get(x.texture),we=D||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ge.__webglTexture,B||0,we)}S=-1},this.readRenderTargetPixels=function(x,D,B,z,U,te,ce){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){Se.bindFramebuffer(L.FRAMEBUFFER,_e);try{const ge=x.texture,we=ge.format,Pe=ge.type;if(!Ne.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-z&&B>=0&&B<=x.height-U&&L.readPixels(D,B,z,U,Ue.convert(we),Ue.convert(Pe),te)}finally{const ge=w!==null?pe.get(w).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(x,D,B,z,U,te,ce){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){const ge=x.texture,we=ge.format,Pe=ge.type;if(!Ne.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=x.width-z&&B>=0&&B<=x.height-U){Se.bindFramebuffer(L.FRAMEBUFFER,_e);const ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),L.readPixels(D,B,z,U,Ue.convert(we),Ue.convert(Pe),0);const Ve=w!==null?pe.get(w).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Ve);const je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Po(L,je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(ve),L.deleteSync(je),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,D=null,B=0){x.isTexture!==!0&&(d0("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,x=arguments[1]);const z=Math.pow(2,-B),U=Math.floor(x.image.width*z),te=Math.floor(x.image.height*z),ce=D!==null?D.x:0,_e=D!==null?D.y:0;y.setTexture2D(x,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,ce,_e,U,te),Se.unbindTexture()},this.copyTextureToTexture=function(x,D,B=null,z=null,U=0){x.isTexture!==!0&&(d0("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,x=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let te,ce,_e,ge,we,Pe,ve,Ve,je;const Je=x.isCompressedTexture?x.mipmaps[U]:x.image;B!==null?(te=B.max.x-B.min.x,ce=B.max.y-B.min.y,_e=B.isBox3?B.max.z-B.min.z:1,ge=B.min.x,we=B.min.y,Pe=B.isBox3?B.min.z:0):(te=Je.width,ce=Je.height,_e=Je.depth||1,ge=0,we=0,Pe=0),z!==null?(ve=z.x,Ve=z.y,je=z.z):(ve=0,Ve=0,je=0);const pt=Ue.convert(D.format),Xe=Ue.convert(D.type);let Me;D.isData3DTexture?(y.setTexture3D(D,0),Me=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(y.setTexture2DArray(D,0),Me=L.TEXTURE_2D_ARRAY):(y.setTexture2D(D,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);const Gt=L.getParameter(L.UNPACK_ROW_LENGTH),qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wt=L.getParameter(L.UNPACK_SKIP_PIXELS),Dn=L.getParameter(L.UNPACK_SKIP_ROWS),St=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Je.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,we),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);const a0=x.isDataArrayTexture||x.isData3DTexture,Qe=D.isDataArrayTexture||D.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const Ot=pe.get(x),o0=pe.get(D),Tt=pe.get(Ot.__renderTarget),nn=pe.get(o0.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,Tt.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let rn=0;rn<_e;rn++)a0&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(x).__webglTexture,U,Pe+rn),x.isDepthTexture?(Qe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(D).__webglTexture,U,je+rn),L.blitFramebuffer(ge,we,te,ce,ve,Ve,te,ce,L.DEPTH_BUFFER_BIT,L.NEAREST)):Qe?L.copyTexSubImage3D(Me,U,ve,Ve,je+rn,ge,we,te,ce):L.copyTexSubImage2D(Me,U,ve,Ve,je+rn,ge,we,te,ce);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qe?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(Me,U,ve,Ve,je,te,ce,_e,pt,Xe,Je.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,U,ve,Ve,je,te,ce,_e,pt,Je.data):L.texSubImage3D(Me,U,ve,Ve,je,te,ce,_e,pt,Xe,Je):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,U,ve,Ve,te,ce,pt,Xe,Je.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,U,ve,Ve,Je.width,Je.height,pt,Je.data):L.texSubImage2D(L.TEXTURE_2D,U,ve,Ve,te,ce,pt,Xe,Je);L.pixelStorei(L.UNPACK_ROW_LENGTH,Gt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Dn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,St),U===0&&D.generateMipmaps&&L.generateMipmap(Me),Se.unbindTexture()},this.copyTextureToTexture3D=function(x,D,B=null,z=null,U=0){return x.isTexture!==!0&&(d0("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,x=arguments[2],D=arguments[3],U=arguments[4]||0),d0('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,D,B,z,U)},this.initRenderTarget=function(x){pe.get(x).__webglFramebuffer===void 0&&y.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?y.setTextureCube(x,0):x.isData3DTexture?y.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?y.setTexture2DArray(x,0):y.setTexture2D(x,0),Se.unbindTexture()},this.resetState=function(){C=0,b=0,w=null,Se.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}class Vr extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wf extends E0{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const js=new nt,Cr=new va,Y0=new li,K0=new I;class Pr extends Mt{constructor(e=new Nt,t=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Y0.copy(n.boundingSphere),Y0.applyMatrix4(r),Y0.radius+=s,e.ray.intersectsSphere(Y0)===!1)return;js.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(js);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,M=m;g<M;g++){const p=c.getX(g);K0.fromBufferAttribute(d,p),Js(K0,p,l,r,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,M=m;g<M;g++)K0.fromBufferAttribute(d,g),Js(K0,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Js(i,e,t,n,r,s,a){const o=Cr.distanceSqToPoint(i);if(o<t){const l=new I;Cr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ur}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ur);const Xf=[-.603,-.452,.215,.175,.351,.578,-.604,-.521,-.036,-.056,.892,-.364,-.524,.643,-.381,-.579,.552,-.055,-.152,-.457,.631,.006,.983,-.844,-.132,-.473,.628,.384,-.807,-.177,.69,.087,-.678,.337,.511,.411,-.31,.192,.576,-.717,-.17,-.199,.705,.124,-.419,-.346,.682,-.879,-.251,-.821,-.464,.606,.5,-.604,-.072,-.276,.697,-.685,.009,-.548,.331,.606,.342,-.206,-.16,.677,.257,-.791,-.617,.669,-.298,.265,-.465,.707,-.005,-.313,.712,-.805,.406,.066,.554,.37,-.639,-.864,.251,.649,.355,-.611,-.343,-.642,-.149,-.893,-.18,.001,-.914,-.218,-.537,-.481,-.718,.317,-.811,.093,.586,-.326,-.849,-.38,-.221,.605,-.137,.804,-.582,.204,-.411,.644,-.477,-.52,-.845,.65,.201,-.867,-.512,-.569,-.596,.684,.24,-.531,.185,.699,.338,.703,.162,-.163,.452,-.746,-.293,-.662,.3,-.49,-.623,.419,.052,-.509,.582,.143,.597,.364,.184,-.563,-.018,.434,-.327,-.75,.207,-.028,-.147,.719,.537,.576,-.799,.693,-.257,-.457,.35,.715,.2,.075,-.097,.714,-.665,.339,-.108,.29,.865,-.245,.167,.824,-.718,.312,-.782,.185,.282,.866,-.208,.028,-.921,-.167,.052,.911,-.621,-.186,-.876,-.039,-.696,.186,-.092,.106,-.825,.216,-.196,.771,-.482,.633,-.504,.07,-.147,-.836,.144,-.201,-.808,-.578,-.609,-.372,.304,.657,-.118,-.824,.438,-.705,.18,.674,-.145,-.708,.411,-.714,.199,.512,-.532,-.715,-.385,.785,-.064,-.031,.884,-.401,-.381,-.782,-.07,.116,.556,.492,-.263,-.641,.431,.198,-.781,-.7,.125,.557,.488,-.6,.032,.368,-.105,-.005,.695,-.182,.445,.537,.362,.024,.594,-.607,.466,-.537,-.523,-.557,-.587,.046,.952,-.856,-.141,-.697,.403,-.265,.333,.546,-.477,-.505,-.884,.658,.341,.055,-.382,-.013,.591,-.238,.768,.228,.035,.932,-.636,.659,.219,-.794,-.145,.903,-.278,.224,.785,.203,.585,.518,-.755,.747,-.05,-.058,-.55,.601,-.059,.086,-.801,-.698,.587,-.362,.375,-.651,.377,-.44,.142,-.531,.586,-.508,.585,-.757,.663,.102,-.844,-.703,-.018,.137,-.65,-.404,-.386,-.144,.797,-.483,.549,.627,-.211,.257,.872,-.182,-.148,.784,-.526,-.381,.31,.486,.385,-.777,.086,-.299,.721,-.693,-.226,-.813,-.538,.46,-.058,.545,.008,-.917,-.197,.498,-.282,.518,.04,.884,-.403,-.524,.609,-.446,-.104,-.62,.518,.143,-.738,.355,.699,.132,-.532,-.719,-.139,-.103,-.278,.831,.024,.432,.254,.478,.086,.932,-.709,.284,-.842,.049,.601,.515,-.443,.292,-.376,.624,.109,-.823,-.592,-.278,.824,.068,.283,-.795,.185,.493,.66,-.46,-.689,-.323,-.111,.103,-.871,-.448,.221,.813,.152,-.149,-.405,.65,-.212,-.794,-.631,.367,-.159,.618,-.621,.463,-.308,.565,.515,.1,.596,.531,-.39,.692,.239,-.309,-.561,.239,.345,-.583,-.56,-.026,-.165,-.826,-.53,-.365,-.414,.57,-.184,-.76,-.776,.246,.75,-.626,-.539,-.536,-.584,.002,.504,.541,.388,-.799,-.03,-.7,.172,-.159,.496,-.64,.22,-.113,.388,.579,.098,-.915,-.216,-.541,-.613,-.346,.63,-.434,.232,.605,-.559,.065,.614,.445,-.775,-.478,-.104,.53,-.16,-.656,.461,.38,-.058,.6,.425,-.78,-.209,-.09,.735,.348,.325,.745,.18,-.219,-.432,.625,.261,.873,-.239,.316,-.589,.478,.025,-.889,.044,-.235,-.86,-.249,.659,-.013,.307,-.519,.589,-.546,-.703,.154,-.15,.727,-.003,-.344,-.372,.803,-.159,.165,.689,.359,-.471,-.708,-.228,.593,-.391,-.71,.645,.402,-.701,.019,.912,-.172,.087,.901,-.664,.656,.355,-.709,.636,-.422,.229,-.698,.095,-.287,.287,-.749,.268,-.56,.261,.335,-.55,-.445,-.721,.702,-.123,.201,.047,.561,.502,.062,.274,.632,-.636,-.445,-.37,.579,.573,-.225,-.041,.662,.426,.248,.678,.332,.451,-.711,.139,.085,.908,-.162,-.431,.705,-.449,-.466,-.714,-.064,.735,-.026,-.294,-.716,.04,-.033,.6,.268,.254,-.671,.144,-.609,-.161,.865,-.364,-.276,-.829,.017,-.08,-.043,.707,.677,.304,-.293,-.581,.259,.304,.673,.286,-.678,-.669,.301,-.404,.674,-.024,-.824,-.268,.261,.572,.368,-.768,-.501,-.72,-.078,.006,-.052,-.847,-.523,.22,-.836,-.498,.501,-.572,-.663,-.515,-.613,-.466,-.168,-.828,-.519,.218,-.861,.085,-.689,.042,-.481,-.143,.839,-.784,-.429,-.496,.455,-.42,-.704,-.538,.219,-.549,.547,-.663,-.332,-.419,-.398,-.123,.597,-.313,-.703,-.759,.385,.591,.302,.161,.032,.68,.614,-.525,-.373,-.362,.717,.191,-.281,.844,-.048,-.583,.488,-.724,.394,-.327,.583,-.348,.807,-.05,-.233,-.049,.662,.489,.425,.323,.69,-.099,.255,-.623,.428,.038,-.646,.384,-.509,.012,-.827,-.598,-.098,.9,-.075,.24,.608,.403,.423,-.56,.429,-.639,.429,-.094,.691,-.398,-.086,.706,-.054,.179,-.144,.813,-.86,.144,-.03,.694,.078,.899,-.063,.627,.451,-.691,.609,-.571,-.015,-.57,.509,-.735,.395,-.704,.245,-.344,-.298,.615,-.621,.465,-.286,.432,.676,-.736,-.703,-.244,.008,-.655,-.078,-.677,.687,-.195,-.573,-.202,-.657,.443,.58,-.445,.326,.3,.781,.142,.712,-.161,.123,.053,.882,-.563,-.608,.401,.149,-.641,.024,-.841,.176,.822,-.424,.35,.715,-.715,.229,-.873,-.314,.423,.538,.313,-.312,-.441,.584,-.205,-.862,-.316,-.381,.249,.514,-.241,-.721,-.851,.538,-.55,-.594,-.47,.725,-.286,.41,-.703,.229,-.177,.769,.259,-.251,-.822,.092,.708,.066,-.509,-.024,.168,.667,.112,.845,-.425,-.245,-.809,.141,.305,-.048,.636,.22,-.725,.355,-.659,-.022,-.707,-.652,.305,-.641,-.669,.181,-.633,-.595,.425,-.8,-.237,.744,-.639,-.001,-.146,.718,-.112,.472,.546,-.465,.696,.036,-.671,.291,-.415,.576,-.245,.444,-.102,-.713,.391,.318,.779,.126,.129,.909,-.259,.162,.795,.232,.636,-.37,.28,.692,-.258,.209,-.67,.314,-.036,-.196,-.786,.231,-.674,-.021,-.619,-.204,.877,-.056,.493,.462,.288,.292,.845,-.046,-.627,.457,-.187,.507,-.68,.085,.191,.48,.513,-.329,.782,-.408,.483,-.708,.048,-.68,-.253,-.43,-.494,.619,-.504,-.68,-.36,-.204,-.559,-.612,-.124,.355,-.697,-.733,.177,-.897,-.11,-.678,.184,-.428,-.453,-.645,.241,-.718,-.032,.044,.659,.117,.242,-.661,-.155,-.574,.626,.477,-.243,.344,-.667,-.841,-.331,.067,.601,-.572,.302,.297,-.004,.913,-.174,-.376,-.683,-.676,.594,.545,-.208,.58,-.285,.431,.433,-.759,.031,-.181,.887,-.289,.514,-.497,.386,.72,.084,-.117,-.222,.063,.646,-.604,-.445,-.527,.408,-.699,.242,-.648,-.347,.227,.166,-.811,.236,-.587,.533,-.014,.271,.781,.168,.68,.301,-.196,-.191,-.046,.675,-.142,.801,-.592,.446,-.686,-.582,-.597,.483,-.569,-.286,.787,-.416,-.669,.184,-.643,-.417,-.752,-.22,.67,.182,-.777,.72,-.262,-.033,-.639,.019,.309,-.165,-.762,-.791,.03,.909,-.133,.465,.097,.498,-.554,-.472,-.673,-.015,.899,-.888,-.487,-.506,-.842,-.364,-.467,.537,.487,-.722,-.22,-.193,.574,.453,.18,-.8,-.645,-.382,-.785,-.121,-.651,.184,-.766,.735,-.115,-.255,-.5,-.361,.476,-.568,.58,-.355,-.718,.014,-.098,-.647,-.013,-.825,-.679,.055,-.565,.701,.104,-.563,.041,.983,-.822,.611,.502,-.421,-.684,.03,-.536,-.659,.256,-.679,-.7,.117,.019,.555,.18,.382,-.288,-.742,.266,.475,.674,.053,.24,-.533,.552,.71,-.295,-.241,.58,.299,.268,-.112,-.235,.696,.256,-.877,-.251,-.449,-.697,-.455,-.107,.891,-.832,.235,.753,-.867,-.302,.847,-.278,-.437,-.579,-.822,-.59,.543,-.159,.508,-.7,-.039,.603,.526,-.178,.532,.537,-.865,.349,.037,.6,-.655,.108,-.752,.593,.252,.277,-.044,.974,-.751,-.565,-.524,.195,.404,-.78,-.346,.692,-.131,.25,.28,-.85,-.343,-.426,-.692,-.555,.033,-.759,.341,-.611,-.478,.118,-.522,-.561,.249,-.139,.845,-.747,-.652,.345,-.538,-.689,-.243,.152,.73,-.158,-.02,.357,-.778,-.483,-.125,-.798,-.69,-.456,-.028,.539,-.58,.531,-.425,-.134,.82,-.869,.307,-.84,-.343,.519,-.527,-.706,-.042,-.678,.454,.529,-.622,.183,-.002,-.925,-.106,-.516,.595,-.517,.144,-.891,-.322,-.661,-.19,.282,-.518,.367,.335,-.027,-.536,.594,-.717,-.15,-.167,.099,.911,-.278,.01,.847,.155,-.626,-.195,-.712,-.161,.596,.45,.275,.488,.469,-.323,-.818,-.196,.355,-.596,.441,-.715,-.236,-.211,-.472,.589,-.859,-.36,-.667,-.771,.181,.006,.678,-.039,.553,.508,-.645,-.097,-.71,-.357,.777,.09,-.521,-.647,-.289,.392,-.736,-.575,.323,-.422,.586,.591,.545,-.372,-.705,-.138,.106,.282,.754,.204,.668,.226,-.747,-.572,.452,.161,-.696,-.094,.162,.518,-.66,.108,-.294,.5,.456,-.61,.411,-.758,-.549,.08,.419,-.487,.57,.198,.731,-.014,-.186,.576,-.613,.002,-.265,.798,-.408,-.645,.362,.047,-.532,-.478,.343,-.107,.56,.491,-.352,-.651,-.873,.585,-.428,-.68,-.689,.128,-.355,.646,.019,.314,.41,-.79,-.179,.027,-.907,-.264,.672,.263,-.702,-.394,-.771,-.194,-.629,.328,-.788,.007,.394,.588,.538,.344,.313,.587,.476,.089,-.126,.848,.126,.714,-.283,.012,.7,-.086,-.62,-.281,-.85,-.152,-.585,-.488,-.507,.667,.343,-.168,.694,.168,-.495,-.05,-.44,.65,-.646,.126,-.806,-.197,.607,.429,.656,.4,-.322,-.612,-.193,-.796,-.572,-.559,.059,-.668,.329,-.096,.03,-.824,-.614,.088,.665,.414,.3,-.797,-.523,.177,-.904,-.164,-.635,.008,-.869,.224,.085,.652,-.144,.897,-.316,.123,.683,.386,-.407,.344,.454,.293,.713,.257,.386,-.53,.489,-.574,-.585,-.185,-.374,.724,.17,.161,.373,.574,-.321,.832,-.095,.585,.533,-.69,-.358,.821,-.225,.242,.437,.516,.238,-.883,-.131,.668,-.452,-.031,.652,-.461,.073,.175,.817,-.851,-.718,-.137,-.003,.256,-.484,.581,-.591,-.294,-.766,.275,.743,-.769,-.179,-.522,.589,.673,.194,-.746,-.639,.408,-.507,-.236,-.825,-.468,.452,.623,-.885,-.189,-.685,.407,-.038,-.691,.435,-.249,.835,.072,.588,-.608,-.209,.442,.648,-.847,.242,.77,.213,.483,-.616,-.624,.487,-.487,.424,-.663,.237,-.646,-.5,.425,.323,.69,.074,-.682,-.64,.419,-.355,.666,-.47,-.144,.591,.551,-.293,-.403,.262,.492,-.715,-.001,-.2,.593,.202,.313,-.157,.842,.129,-.696,.192,-.179,.589,.546,-.095,-.584,-.188,.422,-.038,.12,.677,-.42,-.53,.436,.204,-.863,-.401,.439,.749,-.359,.687,.25,-.492,-.178,.782,-.474,-.331,.089,.596,.126,.084,.677,.256,.854,-.005,.657,.287,.11,-.101,.863,-.644,-.326,-.82,-.164,.368,-.177,.617,-.635,-.475,-.246,-.509,-.674,-.141,-.003,-.885,-.395,-.2,-.873,-.252,-.528,.629,-.023,.28,.735,-.621,-.245,-.842,.045,.551,-.415,-.856,-.625,-.468,-.362,-.666,.062,-.677,.326,.671,.275,.665,.355,-.57,.026,.909,-.32,.515,-.593,.269,.064,.199,.655,.026,.868,.102,.723,-.193,0,-.244,-.499,.581,-.135,-.535,.59,.246,-.503,.572,-.649,.397,-.134,.227,.868,-.075,-.676,.134,-.535,-.186,-.55,.565,-.115,-.039,.699,.12,.825,-.563,.119,.549,.495,-.674,.127,.177,-.301,.038,.622,.391,-.804,-.228,.539,-.452,-.807,.711,.062,-.466,-.718,.038,-.062,-.614,-.379,-.585,-.704,.109,-.202,.724,-.255,-.153,-.561,-.185,.449,-.048,-.801,-.718,.596,-.482,.259,-.049,-.808,-.695,-.41,.769,-.106,-.278,.858,-.286,-.632,-.18,-.678,.583,.326,.243,.7,.121,.098,-.614,-.506,-.095,.636,-.424,.223,-.188,-.831,-.489,-.37,-.79,-.215,.658,.102,-.866,-.191,.084,.651,-.192,-.87,-.017,.681,-.236,.269,-.661,-.28,.24,.552,.612,-.402,.577,-.584,-.392,.713,.097,.043,.603,.527,-.299,-.589,.524,-.383,-.081,-.851,-.501,.433,-.65,-.678,-.652,.164,.224,-.163,.697,.37,-.455,-.054,.544,-.254,.74,-.789,-.607,-.177,-.881,-.714,-.101,-.348,.739,-.128,-.163,-.55,.499,.153,-.241,.121,.626,-.072,-.774,-.827,-.281,.105,.616,.606,-.262,-.854,-.473,-.709,-.085,.737,-.136,-.048,-.175,.891,-.126,.711,.043,-.505,-.277,.856,-.132,-.636,-.294,-.595,.53,-.622,-.472,-.522,-.383,.438,.41,.526,.338,.596,-.181,.425,-.288,-.363,.628,.117,-.657,.468,.574,.554,-.562,.569,-.639,-.189,-.036,.296,.619,.148,-.869,-.43,.499,.581,.158,-.544,-.39,-.88,.666,.348,.014,-.398,-.663,.292,.398,.756,-.413,-.645,.341,-.642,-.661,-.394,-.021,-.424,-.659,-.639,-.596,.115,.347,.401,-.736,.159,.131,-.822,-.588,.625,-.213,-.833,.005,-.802,-.719,-.563,-.09,.445,.688,.295,-.449,.708,.141,-.168,.666,.353,-.568,-.622,.472,-.078,-.05,.523,.523,.433,-.068,.568,-.655,.364,-.286,.295,.73,-.58,-.664,-.315,-.442,-.688,-.335,-.224,-.324,.832,-.282,.313,-.658,.397,.356,.69,.224,-.15,.693,.377,.435,-.067,.567,.276,-.802,-.55,.094,-.642,.489,.707,-.317,-.166,.692,-.39,-.045,.208,-.848,-.468,-.022,.403,.584,.658,.301,.09,-.191,.758,-.564,.571,.563,-.018,.283,.568,.411,.328,-.728,.272,.422,-.708,-.585,-.071,-.783,-.786,.624,.328,-.871,-.53,-.648,-.205,-.561,.558,.042,-.282,-.43,.602,-.441,.648,-.582,.702,.127,-.453,.584,.525,-.734,.589,.396,.179,.601,-.485,.239,-.58,.438,-.832,.429,.775,-.229,-.509,-.538,-.697,-.256,-.725,-.793,-.483,-.693,-.054,.208,-.644,.467,.119,-.506,.606,.519,.619,-.655,.078,-.428,.655,.359,-.809,-0,.248,.766,-.504,.411,.731,.08,-.174,-.348,.665,.649,.004,.317,-.051,.879,.073,-.504,.689,-.301,-.147,-.893,-.176,.683,.284,-.133,-.303,.714,-.626,.611,.033,.368,-.697,-.229,.119,-.576,-.295,-.865,-.304,.747,.205,.212,-.866,.053,-.147,-.879,-.315,.49,.658,.039,-.463,-.714,-.243,-.383,-.76,-.409,-.427,.757,-.117,-.613,-.302,-.672,-.111,.875,-.838,.265,.422,.511,.683,.116,-.716,.674,.271,.049,.463,-.487,.449,.488,.636,-.764,-.279,-.647,.409,-.664,.331,-.203,-.701,-.253,-.002,-.647,-.02,.312,-.305,-.104,.645,.358,-.772,-.509,-.671,-.095,.256,.189,.799,-.454,.561,-.466,.337,-.41,-.43,.524,-.621,.469,-.209,.495,-.585,-.651,.516,.682,-.299,-.641,-.078,-.814,-.667,.205,-.609,-.396,.422,.428,.118,-.567,.559,-.546,-.03,.457,.467,.648,-.795,-.375,-.638,-.856,-.706,.009,.114,.672,-.409,.063,.736,-.151,-.101,-.038,-.88,-.416,.314,-.399,.602,.18,-.585,.531,.199,-.669,.435,-.09,-.83,.183,.655,-.294,-.654,.683,-.093,.275,-.113,.905,-.127,.677,.303,-.231,.639,.429,-.674,.678,-.026,-.801,-.201,-.778,.246,-.661,.044,-.705,-.097,.858,-.621,.371,-.172,.616,.207,.138,.646,.664,-.344,-.538,.347,-.813,.012,-.171,-.195,.685,.032,.962,-.688,.678,.303,-.141,.221,-.027,.671,-.28,-.698,-.865,-.63,-.435,.132,-.075,.85,-.481,.64,-.469,.126,.646,.431,-.114,.146,-.896,-.056,.077,-.098,.714,.164,.872,.035,-.096,-.349,.678,.699,-.352,-.204,.433,.715,.072,-.578,-.552,.056,.336,.698,-.881,.71,.048,-.512,.562,-.063,.45,-.35,-.767,-.486,.709,.073,-.45,.57,-.499,-.608,.532,-.369,.451,.131,.863,.079,.314,.184,.58,.681,.333,-.382,-.116,.733,.346,.398,.75,.059,.699,.193,-.049,-.678,.006,-.601,-.386,.053,.572,.155,.847,-.397,.677,-.422,-.154,-.319,.677,.288,-.638,.373,.067,-.493,-.398,.462,.171,-.782,.283,-.662,.35,-.076,.675,.309,-.245,-.631,-.43,.141,-.581,.508,-.591,.067,-.904,-.282,-.462,.542,.278,-.501,.097,.469,.077,-.401,.667,.595,.521,-.64,-.616,.362,.175,-.463,.732,-.278,.689,.255,-.623,.584,-.594,-.314,.043,.87,-.514,-.064,-.703,.413,-.461,-.698,-.407,.048,-.177,.715,-.674,-.342,.079,.741,-.103,-.014,-.647,.389,-.462,-.605,.481,.038,.12,.906,-.162,.663,.381,-.02,.103,.911,-.223,.701,-.356,-.093,-.279,-.805,.105,.73,-.149,-0,-.276,.736,-.524,-.679,.197,-.284,-.312,.653,.319,.665,.36,-.115,.666,.34,-.673,-.498,.61,-.675,-.653,.38,-.196,.277,-.783,.212,.64,-.121,-.876,-.572,-.498,.229,.427,.776,-.226,-.455,.619,-.833,.059,.547,.51,.135,.902,-.149,-.657,-.126,-.622,.674,-.263,-.562,-.559,.507,-.787,-.52,.002,.473,.346,-.649,.383,.488,-.696,.088,.241,.062,.645,-.607,.476,-.452,-.091,.891,.004,.711,-.305,.018,-.318,.844,-.192,.614,-.305,-.765,-.628,.436,.003,.732,-.057,-.379,.582,.518,-.772,-.56,.53,-.715,-.623,.462,-.243,.008,.986,-.727,.322,-.838,-.308,.528,-.609,.212,-.46,.036,.52,-.105,-.88,.051,-.063,.907,-.108,.288,-.86,-.27,-.139,.793,-.504,.452,-.694,.184,-.337,.702,-.812,.158,.793,-.554,-.261,-.399,.626,-.679,.212,.102,-.717,-.171,-.15,.357,-.059,.612,-.695,.09,.108,-.404,-.652,-.703,.676,.149,.185,-.086,-.221,.705,.708,-.317,-.128,.703,-.158,.179,.525,.623,.01,-.63,.028,.322,-.283,.333,.537,-.478,.335,.401,.086,-.84,.182,.7,.194,-.339,-.426,.215,.49,-.688,-.07,-.494,-.473,.325,.409,.611,-.024,.385,-.387,-.734,.159,.14,-.787,-.72,-.701,-.232,.072,.354,-.504,.524,-.635,-.182,-.66,-.543,-.621,-.028,.444,.316,.437,-.412,.727,.1,.256,.857,-.035,-.336,.447,.458,.147,.879,-.823,.172,-.879,.027,.538,.607,-.001,.718,.097,-.154,-.416,-.175,.583,.712,-.147,-.47,.243,.791,.175,-.708,.019,.083,-.418,.136,.525,-.089,.912,-.201,.546,.491,.177,.656,-.401,-.484,.717,-.011,-.499,.418,-.67,.292,-.535,-.561,-.512,.144,.887,-.819,.303,-.721,-.762,-.357,.698,-.786,.653,.404,-.161,-.058,-.888,.049,.658,-.486,-.061,.63,.453,-.564,.677,.276,.025,-.228,.719,.309,.63,.314,-.853,.597,.17,.323,-.586,-.49,.198,-.049,.643,.441,-.668,-.078,-.621,.546,-.65,.012,.677,-.19,.292,.267,.763,-.496,-.099,.256,.627,.698,.192,-.028,-.042,.589,.489,-.079,-.885,.053,.707,-.148,-.505,-.393,.783,-.348,-.625,.399,.077,.663,.354,-.676,.017,-.825,.217,-.083,.89,-.36,.618,-.547,-.259,.624,.359,-.835,-.462,-.677,.112,.601,.225,.282,.682,.09,-.73,.066,-.767,-.863,-.695,.211,-.148,-.619,-.449,-.459,-.568,.561,-.4,-.658,-.225,-.535,.049,.913,-.622,.126,.877,-.857,.338,-.801,-.416,-.64,-.06,-.851,-.501,.359,.363,.483,.237,.437,-.487,.657,.074,-.416,.757,-.374,.458,.643,-.828,-.717,-.05,-.232,-.147,-.778,-.75,.079,-.189,.712,-.603,.339,.218,-.541,.564,-.602,.692,.237,-.288,.121,-.039,.7,.651,.402,-.585,.675,.308,-.559,.154,.794,-.545,.633,-.203,-.813,-.131,-.519,.601,-.328,-.793,.056,.523,-.669,.049,-.253,.045,.64,-.04,.796,.263,-.17,.792,-.661,.7,-.026,.19,.623,-.274,.37,-.392,.682,-.792,-.256,.604,.4,.175,.82,-.742,-.681,.159,.127,-.61,.48,.013,-.399,.03,.569,-.605,-.358,-.645,-.325,-.785,.094,-.107,.174,.654,.115,-.267,.701,.486,-.724,-.045,-.213,.524,.482,.589,-.583,.067,-.705,.067,.044,-.708,.036,-.246,.622,-.375,-.66,-.01,-.042,.713,.508,.548,.187,.683,.168,-.668,.157,-.747,-.887,-.065,.203,.65,-.726,-.069,-.137,.674,-.066,-.805,.447,-.499,.455,-.594,-.445,.249,-.089,-.849,-.505,-.421,.755,-.028,.68,-.158,-.642,-.301,-.723,-.715,-.316,-.706,-.737,-.572,-.499,.226,-.649,.393,-.345,.628,.046,.338,-.55,-.407,-.803,-.681,.113,-.497,.42,-.18,.584,.28,-.677,.388,.553,.589,-.464,.323,-.811,.078,-.31,.736,-.5,-.492,-.567,.302,-.208,-.552,.555,.547,.551,-.812,.507,.675,-.11,.547,.552,.088,-.351,-.516,.506,-.048,.898,-.009,-.448,.685,.106,-.6,.494,-.418,.648,.42,-.038,.69,.223,-.488,-.079,.869,-.601,.175,-.748,-.847,.686,.245,-.505,.4,-.798,-.248,.429,-.463,.499,-.656,.26,-.714,.473,-.169,.543,.317,-.803,.128,-.264,-.599,.484,-.669,-.371,.033,-.227,.805,.171,-.167,.361,.576,.336,.19,.566,.67,-.32,-.549,-.711,-.233,-.292,.177,-.797,-.658,.51,.583,.133,-.687,.107,.131,-.084,.848,-.465,.336,.84,-.268,-.278,.774,-.441,-.681,.251,.019,.526,-.689,-.086,.354,-.566,.477,.01,.957,-.67,-.411,-.511,.459,-.362,-.569,.451,-.509,.266,.399,-.274,.823,-.364,-.724,-.075,-.173,-.065,.878,-.589,.457,.338,.413,.575,.584,-.339,.089,.929,-.855,.496,-.602,.29,.736,-.007,-.015,-.583,-.276,.404,-.143,.817,-.657,-.532,-.45,.371,.321,-.81,-.417,-.717,.057,-.119,.155,-.58,.54,.661,-.303,.28,-.118,.895,-.785,-.565,.577,-.376,.642,-.277,.333,.094,-.601,.53,.153,-.866,.095,-.698,.022,.141,-.223,.004,.658,-.006,.157,.673,-.033,.901,-.032,.667,.357,-.063,-.598,.186,.31,.09,.745,.327,.647,-.504,-.226,-.688,-.231,.178,-.717,-.205,-.196,.533,.574,-.809,.17,-.227,.694,-.295,.556,.416,-.57,-.449,-.652,.071,.946,-.707,-.699,-.042,.163,-.718,-.138,.002,.445,.728,-.019,-.21,.236,.609,.642,.039,.312,-.012,-.914,-.211,-.549,-.624,-.188,-.655,-.41,-.035,.676,.137,-.762,-.054,.164,.664,-.65,.276,.154,-.346,.793,.039,.545,-.596,.196,.697,-.021,.199,-.276,-.211,.654,-.549,.387,.272,.545,-.661,-.214,-.287,.821,.066,-.046,.883,.062,-.341,.71,-.731,.06,.907,-.125,.596,-.509,-.493,-.443,.696,-.444,-.256,-.79,-.582,.359,-.823,-.148,-.306,.72,.248,.406,.747,-.423,.716,.104,-.159,.051,-.861,-.481,-.696,.169,-.211,-.174,-.724,.353,.291,.784,.146,.022,.845,.159,.73,-.225,-.12,.674,-.013,.274,-.33,.822,-.306,.064,.92,-.66,.605,.514,-.077,-.088,.245,.632,.152,.748,.302,-.386,-.664,-.712,.094,.922,-.855,-.188,.882,-.072,-.683,-.346,-.168,-.623,.302,.214,.295,.053,.624,.703,.051,.145,-.694,.184,-.019,.69,-.168,.26,-.725,-.033,-.047,.577,.457,.145,-.442,.217,.475,.305,-.689,-.864,.664,-.195,-.694,-.641,-.405,-.434,-.3,.716,-.565,-.563,-.248,.438,.574,-.577,-.419,-.608,-.365,-.627,-.598,-.531,-.022,-.452,.041,.527,.695,-.184,.234,-.675,.232,-.293,-.056,.819,.218,-.578,.558,-.33,.133,-.898,-.052,-.224,-.692,.379,.573,-.392,-.783,-.718,-.118,-.183,-.383,.416,.441,-.298,-.761,-.622,-.605,-.083,.39,-.614,.414,-.728,-.242,.742,-.648,-.526,.582,-.598,.602,-.043,.405,-.626,.406,-.66,-.643,.346,-.68,-.631,.444,-.232,.144,.798,.234,-.683,-.24,.196,-.291,-.543,.523,-.309,-.737,-.666,.547,.543,.106,-.295,.206,.578,.441,.674,-.572,-.704,-.246,-.012,.701,.03,.173,-.621,.252,-.864,.528,-.553,-.623,-.646,.402,-.204,.318,.081,.607,.541,.368,.29,-.059,.895,.003,-.48,-.542,-.778,.703,-.171,-.503,-.657,-.354,.173,-.36,-.709,.252,.26,.219,.594,-.468,-.526,-.87,.72,-.074,.103,.734,-.195,-.146,-.601,-.512,.062,.551,-.605,.147,-.152,.733,.33,-.08,-.469,.635,-.661,.299,-.496,.419,.502,.35,.325,-.692,-.811,-.394,-.742,.082,-.676,-.064,.246,.402,-.536,.47,.712,-.229,.109,-.55,.624,-.256,.713,-.021,-.544,.099,.223,.642,-.423,.628,.237,.421,-.04,.571,.419,.668,-.84,-.204,.888,-.152,.127,-.692,.422,.154,-.541,.574,.476,-.529,.399,.646,.108,.277,.479,.679,.021,.172,-.508,.593,.316,.756,.169,-.577,.548,-.383,-.667,-.344,.124,-.419,.376,.431,.441,-.565,.404,.724,.063,-.039,.705,.155,-.109,-.514,.355,.349,-.2,.754,-.56,-.314,.73,.222,.495,-.677,.133,-.668,.312,-.421,.127,-.918,-.189,-.079,.872,-.61,.662,.154,.218,.682,.264,-.548,-.638,.346,.119,.446,-.588,-.777,-.605,-.005,.376,.611,.426,.095,.696,-.355,.027,-.187,-.493,.605,-.679,.276,-.105,-.316,-.565,.487,.74,-.138,-.196,-.186,-.829,-.498,.535,-.568,-.57,.559,-.424,-.782,.072,.746,.331,.559,-.444,.359,-.456,.541,.287,-.634,.134,.275,-.622,-.134,-.866,-.671,.225,-.489,-.648,.344,-.598,-.356,-.005,.607,.726,-.186,-.019,.671,.279,-.702,.368,.707,-.751,.624,-.516,-.329,.664,.351,-.651,-.435,-.742,-.075,-.628,-.252,-.652,.701,.114,-.507,-.419,.578,.294,.705,.166,-.271,-.677,.218,-.327,.632,.321,-.837,-.629,-.112,-.855,.494,.381,.351,-.679,-.344,-.046,.681,.242,.043,-.664,.071,-.686,-.519,.67,-.335,-.055,-.74,.358,-.516,.583,-.727,-.657,-.059,-.683,.119,-.397,.664,.405,-.739,.145,-.002,.912,-.166,.119,.885,-.703,-.407,.782,-.261,.662,.384,-.371,.065,-.848,.167,.711,.077,-.419,-.183,.885,-.101,.369,-.304,.603,.542,-.65,-.329,.551,-.399,.404,-.578,-.396,-.688,.281,.828,.066,-.448,-.658,-.583,-.538,.541,-.777,.505,-.335,.5,.405,-.738,.148,.041,.183,.662,-.693,-.32,-.148,-.227,.609,.413,-.476,-.582,-.688,.357,-.513,.518,.163,.88,-.013,-.183,-.613,.503,.27,-.867,-.072,.63,-.082,.372,.53,.656,-.212,-.108,-.822,-.587,-.038,.077,.688,-.349,.795,.014,.096,-.412,.661,-.457,.647,-.713,-.09,.934,-.823,.624,.102,.324,.632,.275,-.886,.495,-.39,.488,.504,-.497,-.843,.606,-.411,-.651,.381,-.8,-.007,-.412,-.674,-.631,-.387,.581,.325,-.663,-.111,-.613,-.699,.155,-.041,.635,-.225,-.782,-.036,.84,.177,.244,-.194,.673,-.686,-.022,.207,.258,-.645,.449,-.652,.267,.152,.521,.577,.117,.004,-.086,.719,-.338,.603,.345,-.656,-.086,-.664,-.47,-.692,-.389,.493,.692,-.094,.231,-.859,-.387,.68,.146,-.73,-.512,-.642,.046,.452,.666,-.635,.377,-.81,-.14,.028,-.774,.318,.696,-.156,-.572,-.578,.383,.225,.631,-.503,-.33,.708,-.332,-.021,.519,-.611,.23,.724,.008,.064,.342,-.71,.296,-.582,.489,-.73,.11,.906,-.162,-.637,-.463,-.296,-.578,-.353,-.735,.47,-.547,-.819,-.687,.156,-.277,-.652,-.424,-.31,-.295,-.709,.312,-.189,.879,-.314,-.717,-.046,-.307,-.26,-.656,.41,.319,.846,-.194,-.585,.503,-.59,-.69,.237,-.126,-.548,.599,-.401,-.519,.653,-.15,.103,.276,.624,-.586,.514,-.444,.157,.802,-.608,.606,-.261,.406,-.668,-.394,-.221,-.229,-.855,-.001,.709,-.302,-.256,-.014,-.921,-.08,-.371,-.577,.435,.102,.849,-.581,-.661,-.248,.264,-.15,.145,.653,-.683,.156,-.443,.356,.809,-.348,-.709,.022,-.274,-.326,.786,.129,-.642,.114,-.838,.643,-.173,-.819,.44,-.624,-.708,.303,-.724,.299,.312,.65,.311,-.642,.379,-.585,-.565,-.307,.419,-.312,-.821,-.235,-.65,.387,-.195,.161,-.828,-.563,-.337,.751,.169,.151,-.686,.426,-.684,.124,-.47,-.477,.594,-.831,-.008,.374,.595,-.477,.14,.474,-.119,.89,-.017,-.06,-.9,-.282,-.516,.615,-.454,-.406,.073,.553,.127,.766,.288,.658,.02,.291,.236,.759,-.672,.714,.112,-.331,.716,-.107,.105,.025,.644,.441,-.009,.942,-.655,.675,-.394,-.389,-.206,-.771,.259,.524,.046,.46,-.493,.696,-.346,-.48,.138,.472,.019,.911,-.161,-.191,.768,-.639,-.633,-.451,.058,.642,.443,-.338,.492,-.726,-.111,.47,-.563,-.762,.235,-.613,.491,.105,-.91,-.242,-.058,-.091,.715,.325,-.823,.011,-.106,.75,.32,.608,.377,.151,-.393,.191,.527,-.075,.85,-.525,.459,.553,.255,.146,.832,-.425,.413,-.432,.529,.394,-.68,-.705,-.076,-.374,.671,-.653,-.068,.304,-.214,.845,.077,.672,.232,-.707,-.647,.402,-.074,.651,.237,-.817,.457,-.495,.449,.707,-.246,.131,-.546,-.537,-.546,-.54,.631,-.354,-.389,-.774,-.19,-.624,-.058,.36,-.459,.606,-.852,-.211,-.864,-.29,.435,.679,-.549,.731,-.215,-.116,-.717,-.057,-.255,.624,-.384,-.641,.633,-.472,.147,.715,.082,.061,.028,-.216,.711,-.443,-.038,.551,-.332,.186,.566,-.419,.686,-.493,-.379,-.682,-.672,-.645,.08,-.81,-.555,-.606,-.277,-.106,.218,.64,-.687,.232,-.034,.531,.595,-.744,.378,-.786,-.397,.429,-.123,.58,.695,-.283,-.412,.208,-.811,-.596,-.148,.796,-.598,-.397,-.319,.579,-.662,-.35,.144,.574,-.388,-.788,.077,.6,.467,.696,.214,-.107,-.68,.261,-.202,.63,.469,-.235,-.332,.711,-.554,-.031,.373,.593,-.062,-.194,.714,.14,.194,.641,-.282,-.438,.598,-.459,-.535,-.885,-.717,-.173,-.099,-.266,.23,.584,.101,-.809,.25,-.671,.284,.013,-.671,-.126,-.559,-.716,-.093,-.332,-.614,.151,.303,-.246,-.658,.417,-.119,.89,-.77,-.152,-.892,-.183,-.673,-.201,.25,.582,-.624,-.139,.734,-.061,.034,-.38,.696,-.714,-.049,.899,-.017,-.408,-.605,-.836,.369,.342,.479,.372,.814,-.301,-.502,-.495,-.807,-.439,-.535,.41,.654,.401,-.006,.182,.813,-.75,-.476,-.085,.531,-.094,.86,.11,.35,.42,.453,.523,-.557,-.632,-.578,.486,.101,-.63,-.361,-.539,.266,-.454,.6,.348,.716,-.743,-.622,-.489,-.099,.034,.903,-.879,.437,.282,.46,.577,.523,-.775,-.071,-.738,.357,-.399,-.758,-.302,.445,-.275,.56,.738,-.065,-.164,-.366,.709,-.51,.58,.153,.356,.466,-.705,.116,.268,.062,.633,.589,.104,.37,-.667,-.001,-.67,.705,-.326,-.175,.051,-.711,.409,-.252,.628,.383,-.437,-.492,.451,-.348,.706,.225,-.699,.034,.126,-.697,.059,-.338,.409,-.7,-.63,-.685,.089,-.479,-.557,-.467,-.667,-.108,.827,-.561,-.633,-.361,-.524,-.673,.21,-.479,.701,-.322,-.32,.678,.342,-.383,.239,.645,.367,.365,-.052,.607,-.546,-.488,-.674,-.68,-.094,-.546,-.012,.751,.333,.451,-.755,-.241,-.19,-.869,-.298,-.642,.31,-.743,-.509,-.674,-.139,.249,-.85,-.402,.683,-.111,-.698,.09,.844,-.535,.707,.061,.12,-.049,-.799,-.727,.135,.808,-.551,.733,-.004,.018,-.194,-.817,-.549,.46,.712,-.019,-.424,-.749,-.068,-.221,-.827,.109,-.351,-.798,-.253,-.346,-.699,-.693,.473,-.13,.542,.704,-.334,-.235,-.712,.01,-.231,.273,-.121,.661,-.362,-.635,.372,.524,.627,-.473,-.147,-.815,.2,-.622,-.157,.369,-.661,-.414,-.218,.7,-.211,.18,.693,.22,-.138,-.435,-.737,-.229,.557,.614,-.325,-.222,-.859,-.011,.316,-.617,.444,.167,-.775,-.744,.299,-.829,-.393,.712,.017,-.535,.346,-.832,-.169,-.223,.763,.246,.214,-.844,.147,.67,-.286,-.586,.248,.659,.348,-.507,-.107,.504,.7,-.361,-.043,.722,-.191,-.373,.004,.666,.423,-.698,.141,-.23,.427,.611,.237,-.723,-.011,-.036,-.074,-.783,.28,.274,.773,.177,.231,-.655,.446,-.693,.052,-.423,-.608,-.391,-.591,-.677,.109,-.541,.578,-.378,.379,.653,.407,-.535,-.608,.444,-.687,-.274,.794,-.41,-.56,.536,-.663,.079,.406,.579,.7,.165,.037,.483,-.581,.339,-.042,.915,-.25,-.249,-.821,-.468,.198,-.844,.158,.29,-.813,-.475,-.54,.617,-.064,-.661,.193,-.718,.471,-.005,.522,-.482,-.543,-.765,.589,.462,.104,.683,-.403,-.256,-.468,-.648,.182,-.391,.776,-.019,-.312,.583,.382,-.649,.197,.208,.073,-.85,-.514,-.482,.678,-.402,.51,.52,.213,-.555,.545,-.664,.657,.339,.061,.247,.754,-.538,.272,.739,-.581,-.648,-.025,-.815,-.216,-.854,.048,.599,-.348,.365,-.424,.654,.197,.369,-.355,.589,.687,-.362,-.361,-.338,-.747,.198,.643,.435,-.483,-.107,.823,.196,-.692,-.155,.194,.112,.934,-.776,.581,.543,-.018,.677,.172,-.734,-.386,.385,.452,.511,.677,-.165,.438,.724,.038,.54,-.256,.482,.283,.069,.625,-.079,-.287,.694,.283,-.866,-.118,-.399,-.708,.192,-.62,-.203,-.739,-.691,.12,.108,-.632,-.451,.07,-.624,-.432,-.467,-.662,-.41,-.248,-.564,-.195,.444,.581,.542,-.659,.048,-.778,-.816,-.667,.244,-.514,-.493,.158,.451,.186,-.213,.691,-.297,-.037,.639,-.712,-.015,-.328,-.241,.742,-.638,-.292,.822,.046,-.351,.333,.496,.689,.282,-.457,.535,-.62,.168,.462,-.615,-.677,.158,-.174,.7,.537,.467,.217,.59,.553,-.352,.151,.822,-.651,-.124,.608,.455,-.386,.789,-.341,.061,.896,-.606,-.463,.436,.36,.516,-.691,-.218,-.322,-.732,-.655,.628,.3,-.883,.19,-.377,.659,-.649,-.419,.05,-.622,-.117,.371,-.653,.363,-.49,-.55,-.108,.464,-.51,.581,-.764,-.596,.45,.098,-.598,.358,.21,.664,.216,-.774,.697,.147,-.512,.276,-.72,-.812,.358,-.228,.62,-.212,.083,.645,.262,-.182,.667,-.386,.159,.543,-.569,-.49,.261,.241,-.518,.563,.673,-.077,-.79,.275,-.834,.104,-.544,.343,.312,-.429,-.594,-.798,.177,.144,.65,-.189,-.804,.199,-.716,-.009,.051,-.559,-.539,.185,.135,-.337,.681,.483,-.735,-.125,.501,.581,.154,-.422,-.753,-.149,-.339,.07,.596,-.146,-.883,-.003,-.446,-.594,-.745,.211,-.805,-.612,-.09,.855,.126,.727,.046,-.257,-.668,.167,.174,-.63,-.343,-.568,-.01,-.823,-.622,-.541,-.548,-.525,.07,.221,.648,.315,-.851,-.251,.289,.736,-.792,-.583,.492,-.703,-.281,-.081,.65,.179,-.509,.59,.396,.7,-.554,.129,.72,.345,-.253,.857,-.038,.628,-.255,-.771,-.69,.224,-.212,.692,-.235,.225,.354,.586,.339,.36,.711,-.745,-.675,-.358,-.024,.276,-.771,-.651,-.116,-.892,-.004,-.174,.836,.134,.678,-.077,-.748,-.672,.273,-.425,.146,-.043,.696,-.393,.772,-.009,.207,.509,.49,.645,-.461,.119,.27,-.74,-.75,-.127,.875,-.793,.315,-.621,.442,-.701,.088,-.262,-.719,-.09,.012,-.347,-.802,-.04,.077,-.778,.308,-.667,-.379,-.006,-.274,-.815,-.443,.348,.631,.299,.396,-.637,-.797,-.219,-.826,.113,-.686,.015,.19,-.068,-.91,-.175,.286,.753,-.503,.672,.127,-.784,.363,-.048,.607,.358,.823,-.301,-.103,-.154,.711,-.298,.786,.156,.649,-.443,-.418,-.233,-.815,-.522,-.416,-.715,.144,.054,-.762,.338,.646,.255,-.832,-.649,.068,-.791,-.62,.488,-.144,-.681,.136,-.491,.699,-.16,.217,-.357,.696,-.603,.599,-.505,.217,.087,.841,.161,-.109,.822,-.526,-.291,.501,.457,-.234,-.87,-.098,.732,-.13,-.369,-.563,-.401,-.731,.193,.425,.541,.67,.332,-.165,.558,-.635,.016,-.697,-.207,-.388,-.645,-.424,-.357,.467,.651,-.766,.486,.637,-.763,.714,-.305,-.042,-.217,.71,.328,.113,-.901,-.29,-.323,.809,.027,-.616,-.33,.326,.332,.211,.56,-.66,.251,-.665,.125,-.838,.185,.554,-.399,-.884,-.714,-.108,.063,-.021,-.295,.699,-.245,-.855,-.05,.503,-.102,.516,.684,-.169,.274,-.174,.192,.635,.502,.617,-.792,-.497,-.271,.506,-.226,-.346,.653,-.341,.832,-.224,-.486,.694,-.129,.642,-.295,.32,.343,.481,.424,.327,.072,.605,.643,-.516,-.184,-.33,-.083,.633,.681,-.058,-.744,-.161,.883,-.02,-.168,.055,.664,.737,-.148,-.124,.286,.832,.05,-.552,.608,-.187,-.009,-.725,.389,-.667,.046,-.673,.405,.756,.018,.3,.73,-.806,.428,-.094,.576,-.529,-.616,-.408,.693,-.231,.224,.29,-.75,.262,-.384,-.118,.607,-.689,.134,-.367,-.651,.218,-.765,.116,.327,.601,.269,-.748,-.73,-.655,.066,.254,-.697,.19,-.135,.711,-.201,-.418,-.152,.271,.616,.431,.675,-.753,.389,.767,-.4,-.182,.885,-.298,-.333,.835,-.259,-.651,.375,-.444,.718,.085,-.314,-.629,-.232,-.652,.592,-.53,.19,-.642,.064,.283,.194,-.036,.681,.119,.347,.594,-.612,-.373,.298,.697,.203,-.437,.678,.346,-.399,-.422,-.718,.092,.047,-.891,.037,-.452,-.607,-.694,.71,.051,-.518,-.677,-.289,.158,-.144,.855,-.389,-.023,-.77,-.868,-.668,.255,-.481,-.499,.005,.493,-.18,-.411,.643,.282,-.272,.654,.002,-.862,-.478,.473,.646,-.764,-.586,.545,-.226,.145,.905,-.188,.356,.821,-.151,-.008,.994,-.799,-.659,-.158,-.582,-.063,.707,.38,.342,-.283,.623,.538,.577,.071,-.408,.619,.262,-.161,-.815,.192,-.592,-.556,-.188,-.356,-.803,-.149,-.566,.21,.348,.544,.636,-.32,.226,-.118,.678,-.661,.327,-.257,.191,.149,.645,-.058,-.916,-.102,-.104,-.835,.169,-.631,.014,-.883,.019,.089,.689,.051,-.86,.139,-.636,.309,-.784,-.601,.522,-.175,.473,.645,-.789,.669,.275,-.714,.371,.693,-.847,-.193,.793,.213,-.46,.661,-.474,-.697,.091,-.298,.545,.623,-.149,.359,.147,.565,-.089,.23,.638,-.685,.241,-.077,.154,.796,-.561,-.717,-.098,-.29,-.564,-.345,-.853,.663,-.028,-.849,.366,-.814,-.084,-.455,-.41,.494,-.172,.385,.567,.276,-.842,.069,.541,.474,.203,-.564,.538,-.522,.273,.602,.39,.12,.374,.584,.362,.61,.307,-.213,.832,-.382,-.393,.791,-.324,-.11,-.547,.585,.548,.622,-.387,-.591,-.525,.087,-.67,.268,-.292,-.266,.233,.583,.729,-.24,-.162,-.346,-.099,.627,.028,-.92,-.093,.233,.86,.001,.446,-.695,-.561,.596,.523,-.446,-.289,-.788,.161,.442,-.586,.382,-.653,.174,-.757,-.391,.344,.466,.691,-.019,.225,-.116,.906,-.143,-.144,-.812,-.614,-.355,.748,.156,.11,.915,-.734,-.601,-.277,-.753,.252,.728,.272,.68,.164,-.696,.593,-.481,-.568,-.112,.817,-.506,-.66,.263,-.59,-.654,.363,-.476,.727,.049,-.029,-.51,.659,-.071,-.243,.868,-.132,-.466,.115,.492,-.587,.535,-.031,-.261,.777,.198,-.528,-.605,.11,-.361,.691,-.816,.141,.841,-.874,-.09,.87,-.634,-.307,-.767,-.575,-.324,.221,.558,-.26,-.811,.118,-.215,.759,-.714,.317,.355,.507,-.297,.127,.605,-.597,-.521,-.343,-.653,-.018,-.779,-.246,.742,-.723,.711,.044,-.517,-.111,.449,.557,-.146,-.625,.502,-.685,.157,-.344,-.681,-.26,.176,-.433,-.571,-.865,-.481,-.574,-.692,-.472,-.685,.034,-.719,-.126,-.155,-.022,-.418,.659,-.405,.677,-.782,.557,-.635,-.304,-.054,.805,.245,.623,-.517,-.337,-.277,-.518,.554,-.662,-.393,-.054,.583,.286,.272,.684,.029,-.743,-.676,-.11,-.555,-.166,-.621,.5,-.688,.182,.065,.395,.778,-.049,.089,.504,.53,-.522,-.431,-.877,-.401,-.468,.5,-.66,.043,-.716,-.183,.292,.599,-.166,.237,.624,.406,-.793,-.212,-.637,-.127,-.714,-.484,-.679,.005,-.021,-.907,-.267,.243,-.808,.194,.341,-.827,-.317,.551,-.609,.136,-.117,.159,.658,.521,.618,-.617,.383,-.796,.008,-.701,-.194,.113,.633,.443,-.65,-.081,-.747,.342,-.228,.752,-.815,.529,.663,-.243,-.202,.646,.397,-.462,-.713,-.044,.729,.026,.008,-.69,-.035,.203,-.594,.475,-.681,-.337,.309,.513,-.606,-.52,-.071,.286,.865,-.253,-.079,-.877,.071,-.073,.944,-.753,-.703,-.134,-.408,-.371,.689,-.809,.401,-.791,-.298,-.275,.815,.105,.272,.844,.033,-.442,-.346,.538,.657,-.419,.137,.413,-.478,.503,-.145,-.824,-.554,.592,-.503,-.524,.717,.103,-.211,.369,-.634,-.885,-.589,-.56,-.189,-.643,-.436,-.052,-.317,-.679,-.848,.157,-.709,.395,-.689,.088,-.442,.101,.9,-.087,.335,-.314,.622,.405,-.793,-.178,-.683,-.326,.015,-.623,.211,.256,.485,.367,.369,.603,.033,.38,.537,-.672,-.197,-.203,.835,.119,.676,.253,.058,.038,.198,.656,-.701,-.277,-.29,-.702,-.151,-.411,.628,.458,-.55,-.27,-.642,.424,-.485,-.63,-.539,-.639,-.437,-.369,.674,.29,-.66,-.719,-.09,-.227,.488,-.5,.411,-.153,-.003,.682,.455,.59,.222,.547,-.181,.481,.639,-.12,.364,-.514,-.446,-.878,.365,-.814,-.074,.7,-.275,-.39,.625,-.281,.363,.412,-.376,.556,.423,-.6,-.823,.079,-.777,-.797,.345,.695,-.877,-.233,.274,.585,.045,.757,.322,.496,-.682,-.425,-.051,-.874,.084,-.692,-.018,.188,-.114,.448,.557,.153,-.799,-.668,.527,.652,-.39,.391,.282,.493,.188,-.681,.423,.364,-.817,-.303,-.42,-.549,.416,-.586,.304,.273,-.111,.845,-.873,-.064,-.656,.48,-.654,.364,-.467,-.067,-.755,.332,-.205,-.135,.677,-.69,-.316,-.101,-.078,.112,.675,-.05,.835,.185,.607,.475,-.765,.689,-.129,.263,.53,-.496,.363,.627,-.549,-.091,-.158,-.804,-.635,-.439,-.565,-.858,.565,-.415,-.772,.503,-.305,.51,.248,.559,.439,-.157,.902,-.268,-.589,-.304,-.759,.676,-.044,.278,.571,.551,-.715,.095,-.844,.171,-.645,-.408,.121,.535,-.347,.459,-.669,-.332,-.378,.341,.718,-.751,.519,-.118,.503,-.487,.708,-.292,-.706,-.23,.034,.633,.464,-.159,.01,.993,-.76,-.409,.516,.357,.552,.061,.428,-.609,.466,-.52,.318,.589,.37,-.457,-.444,.468,.618,.021,.362,-.609,.12,.324,-.02,.896,.01,-.138,.847,-.765,.701,-.344,.015,-.114,-.74,.347,.297,.229,.572,.65,.326,-.757,.607,.401,-.864,.681,-.066,.269,-.103,-.866,-.425,.415,-.785,-.145,-.655,-.024,-.758,-.19,.835,-.39,-.291,-.165,.652,.115,.423,.565,-.639,.422,-.234,-.565,-.504,-.557,.052,.862,-.444,.694,.095,-.632,.653,.404,-.544,.068,-.114,.715,-.344,.702,.237,-.442,.167,.494,.018,-.839,.187,-.645,.305,.148,-.58,-.383,.353,-.599,.362,-.852,-.438,.715,-.421,.728,.038,-.162,-.019,-.726,.386,.248,-.798,-.611,.611,-.248,-.852,-.102,-.784,.275,.01,-.611,.528,-.088,-.804,-.69,.655,.254,.153,-.125,-.805,.232,-.283,.726,-.549,.603,.525,-.163,.167,-.811,-.614,.298,-.55,.519,.571,.562,-.633,.675,.153,-.764,.74,-.123,-.192,-.693,-.148,-.462,.678,.343,-.393,-.387,.689,-.751,.531,.576,-.809,.492,.669,-.44,-.413,-.597,-.854,-.067,-.767,.313,.664,-.464,-.223,-.66,.048,-.72,.401,-.795,-.106,.486,-.603,-.643,.146,.905,-.273,-.559,-.556,-.444,.558,-.598,.142,.698,-.347,.03,-.507,.566,-.815,-.304,-.687,-.849,-.254,-.855,-.069,-.472,.682,.054,-.137,.559,.483,.248,-.711,.36,-.38,-.744,.146,.054,.923,-.653,-.627,-.119,.363,.525,-.524,-.695,.389,-.746,.153,-.64,.073,.284,-.623,.327,.194,-.648,.394,-.218,-.384,-.25,.599,-.05,.957,-.713,.031,-.039,.712,.547,-.434,-.82,.076,.457,.558,-.678,.073,-.556,-.327,-.709,-.705,.482,-.573,.349,-.466,.635,-.612,-.366,-.793,-.191,-.253,-.131,.664,.126,.902,-.146,-.345,-.804,-.048,.44,-.281,.562,-.66,-.261,.261,.6,.477,-.791,.105,.864,-.626,-.679,.287,-.146,-.659,-.418,-.263,.424,-.779,-.137,.036,-.57,.561,.513,-.397,.463,.737,-.039,-.255,.094,.693,.387,-.177,-.834,-.486,.744,-.044,-.087,.577,-.619,-.039,-.186,.549,.474,.688,.255,-.575,.712,-.012,-.557,-.046,-.835,.189,.203,.798,-.448,.491,-.038,.515,-.652,-.429,-.131,-.718,.034,-.052,.188,.711,.325,-.689,-.194,-.446,-.366,.613,.312,.43,.065,.536,-.163,.539,.487,.059,-.903,-.286,-.218,-.415,.633,-.345,-.788,.038,.319,.793,.095,.221,.772,-.704,-.614,-.504,-.306,.144,.906,-.26,.523,.644,-.06,.385,.632,.261,.01,-.422,.659,-.629,.346,.156,.08,.526,.519,-.324,-.76,.186,.708,.141,-.18,.559,.577,-.574,.095,-.813,-.645,.34,-.286,.624,.668,-.419,.067,.277,.739,-.797,-.14,.567,.477,.517,-.52,-.725,-.594,-.389,-.647,-.674,-.185,.253,.452,-.31,.549,-.155,-.74,.336,.553,-.477,-.699,-.679,.277,-.069,-.594,-.113,.408,-.159,-.889,-.189,-.102,.726,.358,.724,-.117,-.422,-.242,.698,.326,-.611,-.494,-.351,.097,.95,-.797,.246,.117,.633,-.597,.524,-.207,-.619,.309,.215,.647,-.418,.19,-.687,-.021,-.543,-.679,.196,-.32,.532,-.602,.216,.396,-.379,.565,-.369,.78,.032,.712,.097,.058,-.201,.737,.301,-.008,.27,.633,.716,.105,-.144,.083,.908,-.164,-.358,.737,-.475,.559,.113,.4,-.205,-.222,.677,-.717,.076,-.099,-.691,.202,-.027,-.571,-.304,-.874,-.332,.824,-.094,.709,-.133,-.51,.026,-.567,.564,-.665,-.245,.257,-.33,-.756,.188,.595,-.598,-.085,.715,-.276,-.215,.105,-.917,-.203,-.215,-.729,.328,-.479,-.505,-.875,.26,-.098,.665,-.647,.383,-.492,.54,.008,.457,-.493,.701,-.25,.391,.686,-.833,-.454,.635,-.791,-.445,.165,.492,-.646,.175,.231,.227,.776,-.491,-.639,.048,-.847,.007,-.653,.486,.544,-.469,-.737,-.656,-.259,-.519,-.253,-.39,.633,.358,.623,.299,-.616,.471,-.353,-.474,-.593,.299,-.596,.532,-.168,.483,-.734,-.113,-.377,.395,.455,.285,.847,-.03,-.366,-.796,-.108,-.403,-.741,-.441,-.144,-.822,.183,.251,-.711,.358,.238,.542,.457,-.523,.614,.051,-.416,.677,-.514,.101,.007,.697,-.462,.712,-.014,-.161,.812,-.432,.08,.847,-.453,.384,.698,-.794,.003,-.596,.542,-.282,.854,-.137,-.476,-.629,-.576,.685,.268,-.621,.474,-.696,-.464,-.327,-.775,-.505,-.115,.908,-.166,-.083,.326,.603,-.709,-.198,.037,.113,-.444,.642,.669,-.331,-.529,.696,.149,-.524,-.723,-.072,-.032,-.661,.146,.21,-.607,.455,-.644,.407,-.629,-.793,.047,-.676,.455,-.315,.835,-.106,.641,.449,-.091,.415,-.787,-.069,-.051,.375,.591,.733,-.08,.041,-.046,-.411,.66,.638,.252,-.881,.718,-.23,-.29,.185,-.723,.371,-.086,-.905,-.203,-.405,.759,.023,-.167,.668,.392,-.542,.14,.407,.614,.076,.35,-.031,.354,.6,.724,.061,-.186,.346,.22,.55,.725,-.108,.061,-.336,-.324,.615,.115,.873,.058,-.302,-.823,-.01,.505,.693,-.225,-.349,-.805,-.077,.133,-.909,-.1,.552,-.654,-.207,-.631,.28,-.817,-.124,-.592,.541,-.231,.652,.375,-.656,.269,-.687,-.07,-.898,.015,.645,-.187,.352,.208,-.693,.402,.407,.199,.516,.486,-.637,.244,.628,-.536,-.231,-.637,.002,.321,-.639,.2,.232,-.306,-.547,.51,-.659,.041,-.727,.443,-.565,-.869,.45,.64,.167,-.108,-.867,-.415,-.354,.809,-.101,.676,.04,-.792,.025,-.678,.457,-.648,.118,-.797,-.601,-.157,.403,-.621,.45,.012,.689,-.036,.235,.069,-.789,.29,.361,.714,-.559,.247,-.567,.523,.55,-.573,-.511,-.614,.228,.262,-.253,-.319,.653,.201,-.886,-.289,-.262,-.855,-.086,-.622,.278,.228,.584,-.093,.433,-.599,.425,.132,-.389,.35,.465,.653,-.416,.167,.221,.773,-.831,.368,.74,-.467,-.339,-.72,-.654,.314,-.687,-.848,-.19,-.813,.177,.637,-.448,-.46,-.347,.704,-.678,-.454,.717,.002,.41,.766,-.385,-.674,-.299,-.407,-.671,-.284,.199,-.607,-.199,.388,.377,-.39,.57,-.673,-.312,-.389,-.54,.62,-.111,.375,-.762,-.51,.25,.5,.477,.733,-.213,-.173,.378,-.698,-.693,-.2,-.76,.285,.272,-.495,.568,.651,.417,-.322,.661,.371,-.282,-.146,-.067,.692,.129,-.541,.579,-.142,-.852,.106,-.48,.099,.485,.642,.415,.028,.601,-.558,-.334,-.594,.49,-.552,-.5,-.585,-.594,-.672,-.161,.265,-.341,.776,.126,.041,.915,-.238,.232,.635,.381,.56,-.56,-.504,-.366,.496,.407,-.213,.876,-.071,.295,.686,.286,-.157,.901,-.155,.022,.781,.293,-.226,.761,-.484,-.471,-.538,-.83,.711,-.301,-.187,-.561,-.457,-.669,.472,.303,.418,.737,-.131,-.056,-.382,.8,-.19,.593,-.375,-.732,-.567,.47,-.827,-.376,-.715,-.599,-.085,.857,-.886,.593,-.253,.424,.471,-.67,.203,.041,-.882,-.411,-.656,.311,.067,-.575,.502,-.72,-.54,-.639,-.183,.685,.269,-.174,.724,.065,0,.66,-.008,-.856,-.605,-.19,-.877,-.678,.289,-.153,.39,-.776,.08,-.223,.01,.656,.58,-.351,-.838,.412,-.661,-.703,-.267,-.855,-.152,.24,-.331,.657,.63,-.34,-.687,.562,-.515,.292,.33,.41,.473,.707,-.009,-.607,.712,-.24,-.362,.672,-.214,-.604,-.708,-.222,-.011,-.508,.388,.334,.436,.672,-.748,.118,-.878,-.398,-.506,.629,-.453,.538,-.67,-.059,.028,-.891,.038,.623,-.515,-.351,-.316,-.621,.419,.173,.828,-.757,-.519,-.385,.441,-.322,-.118,.636,-.466,-.665,.14,.4,-.136,.599,-.636,.251,-.814,.183,-.064,.688,.238,.784,.191,.446,.728,-.399,-.376,.773,.05,-.655,.368,-.399,.19,-.346,.667,-.668,.114,-.636,.632,.446,-.005,-.717,-.202,-.215,-.039,-.523,.605,-.69,-.275,.082,.211,.77,-.648,-.004,-.918,-.067,-.011,-.729,.384,-.697,-.234,.108,.086,.913,-.68,-.723,-.081,-.087,-.545,.554,-.692,.705,-.038,-.607,.493,-.673,.148,.34,-.257,.626,.257,-.084,.665,.695,.216,-.115,-.65,-.402,.096,.18,.859,.065,-.659,-.281,-.496,-.202,-.432,.631,.291,-.69,.364,-.655,-.341,-.45,.237,.76,-.75,.236,-.833,-.487,-.717,-.062,-.29,-.047,-.91,-.219,.519,.306,.363,-.193,-.767,.276,.387,-.799,-.03,-.61,.293,-.871,.567,-.557,.222,.343,-.709,.298,-.494,-.231,.514,.221,-.864,.054,-.715,.068,-.064,-.038,-.88,.072,-.71,-.219,-.052,-.688,.223,-.033,-.126,.476,.541,-.195,-.16,.68,.576,-.459,-.659,-.257,.844,.004,.061,-.698,.423,-.505,-.661,-.324,-.534,-.647,-.127,.655,.328,-.735,-.145,.811,-.86,.671,.13,-.796,.37,-.714,-.663,.427,-.709,.186,-.623,.385,-.733,.705,-.15,.169,-.563,.589,-.161,.114,-.576,.552,.684,-.044,-.738,.094,-.747,.353,.048,.907,-.336,.245,-.554,.534,-.262,-.812,.109,-.704,.006,-.378,.179,-.789,.268,.602,-.581,-.017,.301,-.851,-.283,.7,.18,-.18,-.564,.584,-.13,-.414,-.716,.145,.576,-.613,-.298,-.717,-.153,-.126,-.361,.135,.567,-.691,-.074,-.468,-.429,.666,-.733,.495,.309,.39,-.354,.822,-.182,-.3,.532,.43,.645,.436,-.295,-.106,.801,.242,.112,.886,.017,.445,.001,.542,-.649,-.183,-.595,.2,.892,-.174,-.058,.976,-.81,.535,-.634,.127,.607,-.319,.372,-.625,.455,-.319,.335,-.693,.332,-.677,-.157,.253,.189,.198,.628,.172,-.777,-.735,.726,-.218,-.241,.287,.865,-.249,-.669,.004,-.655,.559,.317,.295,-.077,.913,-.215,.695,-.288,.15,.569,-.441,-.702,.624,.483,-.254,-.488,-.697,-.166,.684,.312,-.486,-.699,-.279,-.072,-.002,-.057,.716,.534,-.576,-.557,.533,.065,.446,.201,.308,.584,-.522,-.592,-.491,.678,-.437,-.109,-.012,-.758,.34,.672,.353,-.359,-.544,-.425,.377,-.031,-.916,-.162,-.624,-.283,-.658,-.558,.094,.402,-.506,.581,-.778,-.074,-.487,.627,.398,-.796,-.288,-.717,-.156,-.056,.224,.773,-.716,.677,-.378,.105,.309,.708,-.886,.17,.845,.114,-.48,-.679,.022,.639,-.474,.117,.496,.691,-.107,-.324,-.546,.499,.417,-.135,.589,-.484,-.232,.524,.384,-.603,.415,-.646,-.06,.322,-.417,-.738,.017,-.487,-.454,.428,-.59,.541,-.112,-.175,-.808,-.605,-.548,.425,.244,.625,-.07,.377,-.48,.701,-.136,.075,-.904,-.031,-.457,.301,.431,.206,.177,.632,-.691,.24,-.141,-.654,.308,-.607,.724,.061,-.038,.377,-.811,-.153,.64,-.168,-.834,.477,-.535,-.837,-.667,.033,-.678,-.258,.599,.403,.06,-.721,.394,-.684,.244,-.207,.002,.38,.593,.677,-.172,-.642,.463,.66,-.65,.727,.041,-.005,.695,.221,-.042,.493,-.71,-.012,.649,.215,.203,.654,.404,-.524,-.06,-.247,.705,-.642,-.452,-.303,.613,.489,-.498,.597,-.527,-.439,.577,.269,.298,.714,.108,-.262,-.107,-.682,.435,-.674,.049,.206,-.67,.196,-.549,.363,.492,.402,-.109,-.656,.47,-.49,.473,.301,-.417,.775,-.325,.693,.166,.081,.383,.692,-.825,-.521,-.62,.084,.231,.864,-.34,.539,-.277,.48,-.38,.065,.574,.703,-.129,-.555,-.55,-.609,-.297,.545,-.639,-.377,.331,-.507,.533,.661,-.274,-.631,.186,-.209,.691,-.383,.689,-.539,.24,.788,-.449,-.326,-.806,.008,.716,.005,-.498,-.406,-.168,.591,-.459,.642,-.627,.066,-.833,-.565,-.321,.817,-.019,-.333,-.7,-.717,-.429,.754,-.088,-.623,.352,-.78,.491,-.649,.214,.109,.577,.479,.444,-.681,-.596,.346,.249,.537,.567,-.449,-.698,-.664,-.27,-.48,.642,-.399,-.546,-.425,-.214,.575,-.186,.872,-.338,.347,.686,.239,.706,-.325,-.198,.619,.497,-.127,.645,.43,-.148,.645,.386,.054,.625,-.254,.376,.496,-.706,-.282,.226,-.373,.65,-.512,-.654,-.311,.47,-.564,.373,-.305,-.663,.376,.499,.669,-.027,.091,.702,.378,-.655,.379,-.108,.223,.558,.455,-.406,.705,.153,-.614,.285,-.865,-.489,.097,.479,.094,-.826,-.584,.584,-.605,-.256,-.305,.737,-.499,.734,-.023,-.216,-.67,.262,-.446,-.326,-.802,-.342,.158,-.794,.267,-.661,.169,-.715,.379,-.812,-.222,-.504,-.594,-.557,.599,-.289,-.85,.715,-.268,.021,-.593,.497,.049,-.679,.1,-.526,-.677,-.012,-.604,-.483,.596,.171,-.634,.298,.197,-.464,.263,.44,.538,.648,-.262,.293,-.723,-.77,-.644,.409,-.183,.52,.606,.066,.25,-.881,-.217,.434,-.716,.159,.477,-.737,-.167,-.668,-.375,.008,-.557,-.455,-.685,.563,.514,-.83,.281,-.845,.042,.172,-.688,.419,.526,.55,.145,.305,.829,.022,-.635,-.312,.299,.047,-.601,.532,-.694,.12,.095,.676,.193,-.709,-.123,.882,-.812,.188,.807,.186,.722,-.167,.03,.537,.146,.415,.636,-.405,-.561,.441,-.627,-.701,-.7,-.057,-.421,.714,.115,-.229,-.367,-.793,-.191,-.608,.497,-.027,-.289,-.843,-.131,.454,-.692,-.545,.681,.071,.216,-.675,.199,.127,-.42,.166,.513,-.517,.665,-.352,.715,-.14,.093,-.628,-.19,-.698,.136,-.818,-.601,.564,-.623,-.337,-.02,-.192,.715,-.404,-.763,-.055,.125,.916,-.81,-.375,.686,-.599,.649,-.338,-.608,-.012,-.889,-.379,.672,.27,.059,.025,-.821,-.634,-.319,-.103,.638,.629,.001,.351,.153,-.473,.621,.053,-.913,-.235,.457,-.757,-.114,.243,.752,-.802,-.673,.231,-.399,-.143,.78,.26,.211,.121,.651,.713,.117,-.352,-.039,-.885,-.395,.248,-.809,-.562,-.381,-.745,.136,-.644,.042,-.827,-.286,.382,.517,-.197,.19,.627,.606,.501,-.034,-.717,.017,-.126,-.348,-.42,.579,-.622,-.14,-.855,.557,-.58,.197,-.711,-.15,.058,-.574,.568,-.224,.491,-.403,.485,.066,.94,-.858,.258,.665,.336,.59,-.304,-.866,.107,-.803,.262,-.25,.843,.023,-.518,.612,.075,.706,.136,-.396,-.353,.693,-.636,-.575,.435,.182,-.428,.211,.49,-.251,.805,.153,.566,-.044,.441,.588,-.613,-.124,.517,.67,-.195,.551,.586,.006,-.691,.116,-.343,-.159,.59,.456,-.195,-.82,-.536,-.643,.01,.303,.731,.029,-.078,.685,.27,-.044,.595,-.552,.132,-.654,.371,-.309,-.21,-.871,-.054,-.7,.169,-.122,.042,.363,.599,-.6,-.226,.393,-.717,-.019,-.283,-.415,.769,-.349,.359,-.825,-.215,.23,-.767,.28,-.601,.506,-.012,.412,-.724,-.563,.729,-.023,-.35,-.235,.766,-.47,-.535,.572,-.653,.514,.623,-.661,.041,.844,.16,-.681,-.045,.237,-.522,.465,.257,.406,-.509,.489,-.518,-.629,.066,.604,.527,-.313,-.243,.019,.649,-.687,-.268,.122,-.043,.865,-.44,-.573,.337,.267,.023,.961,-.677,-.356,.806,-.075,.487,-.545,-.756,.169,.84,-.822,.117,-.261,.701,-.712,-.212,-.298,-.625,.461,-.029,.081,.436,.567,-.562,.598,-.275,.116,-.498,.61,.036,-.801,-.715,.303,-.687,-.881,.449,.752,-.317,.584,-.592,-.318,.355,.713,-.736,.605,.398,-.879,.015,-.605,.532,.492,-.399,.487,-.306,-.761,-.602,-.476,.625,-.597,.622,-.2,.388,.428,-.576,.406,.371,-.813,-.12,.106,-.193,.709,.484,-.719,-.008,-.681,.26,.005,.671,.1,-.798,.571,-.192,.456,.606,-.392,-.675,-.008,-.897,.018,.037,-.878,.083,-.717,-.034,-.219,-.708,.054,.022,.676,.301,-.036,.281,.584,.401,-.634,.223,-.838,-.409,.671,-.625,-.459,.736,-.26,.032,-.905,-.022,-.226,-.819,-.508,-.069,-.883,.058,-.479,.108,.484,-.676,.142,-.538,.466,.713,-.392,-.586,.337,.248,-.264,.52,.459,.341,-.824,-.035,-.433,.714,-.43,.658,.387,-.116,.638,-.229,.354,.511,-.506,.381,.429,.774,-.295,-.672,-.264,.224,-.446,.652,-.751,.707,.141,-.38,-.559,-.611,-.155,.735,-.169,-.228,-.536,-.065,.475,.712,.001,-.548,-.719,-.077,.018,-.643,-.42,.095,-.637,.376,-.64,-.692,.076,-.411,.551,-.025,.453,.618,.11,.328,.27,-.774,-.653,-.078,.944,-.767,.378,.589,.312,-.649,-.424,-.326,-.717,-.009,-.166,-.487,.153,.459,-.412,-.595,-.876,.677,-.357,-.438,.209,.431,.532,.08,.425,.571,.46,.734,-.127,.74,-.067,-.116,.642,.442,-.3,-.408,-.645,.311,.237,.863,-.043,.181,-.863,-.431,.711,.039,.117,.67,.316,-.643,-.068,.21,.647,-.663,.312,-.264,-.194,-.874,-.259,-.256,-.838,-.354,-.213,-.837,-.439,.439,.498,.33,-.078,-.901,-.266,-.094,.758,.311,-.707,.054,.03,.186,.788,-.644,.697,.221,-.337,-.356,.18,.555,-.287,-.779,-.574,-.508,.506,.235,.653,.413,-.455,.691,.165,.109,-.453,.742,-.297,.484,-.452,.455,.351,-.694,-.752,.443,-.722,.121,-.512,.551,.175,-.567,-.343,-.833,-.106,-.847,.141,-.008,.962,-.862,.679,.197,-.678,.474,.601,-.88,.601,.483,-.782,-.708,.092,-.179,.216,.819,.145,-.632,.433,-.419,-.349,-.764,-.497,.666,-.431,.043,.419,-.605,-.822,.608,.506,-.059,.391,.789,-.342,-.577,.533,-.436,-.701,.056,.106,.537,.626,-.421,-0,.873,.091,-.29,-.759,-.645,-.534,.635,-.368,-.717,-.166,-.16,.097,-.768,-.833,.436,.766,-.214,-.302,-.718,-.727,-.636,-.052,-.863,.47,-.672,.202,-.113,.358,.588,.404,.686,-.792,-.209,-.092,.674,.74,-.08,-.208,-.4,-.611,-.857,.49,.651,-.513,.122,.827,-.449,-.464,.35,.406,-.08,.486,.542,.154,.695,.358,.119,.894,-.329,-.703,.056,.081,.676,.152,-.759,.349,-.048,.615,.733,.012,-.066,.211,.784,-.726,-.172,-.874,-.311,.345,.035,.602,-.239,.868,-.097,.523,-.687,-.054,.205,.777,-.663,-.095,-.183,.71,-.454,-.583,-.752,-.044,-.825,-.613,.327,.244,.551,.716,-.283,-.143,-.145,-.707,.388,-.634,.167,.258,.103,-.877,-.415,.182,-.014,.681,-.065,-.893,-.323,.544,.589,-.702,.651,.196,.213,.654,-.213,.334,.625,-.484,-.423,.146,.377,.577,.066,-.775,.315,-.38,.147,.55,-.077,.869,.09,.03,-.806,-.7,.684,-.231,-.54,-.698,-.193,.162,-.17,-.863,-.377,.531,-.214,.495,-.388,.762,-.398,.442,.673,-.711,-.57,.547,.03,-.583,-.566,-.286,-.351,.702,-.678,.483,-.003,.512,-.594,.484,-.631,.486,.387,.357,.281,-.786,-.599,-.679,-.249,-.436,-.367,-.685,-.691,.38,-.777,-.425,-.205,-.867,-.019,.398,-.797,-.099,-.438,-.583,-.807,-.259,.874,-.199,-.644,.274,-.767,.601,-.303,.389,-.55,-.387,-.858,.013,.881,-.432,-.25,-.76,-.694,-.069,-.78,-.798,-.672,-.344,.087,.562,.32,.287,-.086,-.846,-.514,-.184,.772,-.865,.457,.693,.062,.3,-.838,-.364,-.131,.151,.658,.023,.9,-.37,-.68,.196,-.371,.398,.701,-.546,.696,.197,-.175,.702,.186,-.28,.412,-.649,-.73,.691,-.25,-.473,.276,.528,.444,-.206,.764,-.73,.159,-.823,.22,.028,.406,.583,.522,-.696,-.127,.605,-.58,-.059,-.176,-.884,-.066,-.28,-.412,.612,-.354,-.779,-.409,-.683,.165,-.315,-.04,.852,.149,.224,.761,-.557,.617,.367,.141,.326,.758,.158,-.077,-.791,.265,.698,-.37,-.053,-.14,.894,-.324,.38,-.772,.106,.684,-.218,-.559,-.395,-.171,.599,-.358,.698,-.569,-.461,-.638,.241,.322,.18,.577,-.571,-.296,-.887,.207,-.298,.674,-.415,-.604,-.81,.696,.213,-.439,-.045,-.783,-.803,-.723,-.098,-.119,.073,-.308,.695,-.697,.178,-.068,.722,-.213,-.337,-.479,.687,.006,-.708,-.178,-.342,.116,-.817,-.61,.447,-.638,-.669,.74,-.021,-.023,.73,.022,-.16,-.576,-.243,.422,.691,.264,-.369,-.218,.885,-.171,.18,.877,-.028,.566,-.402,-.798,.031,.777,.299,-.417,-.602,.361,-.651,-.395,.105,.156,.244,.619,.123,-.718,.389,-.531,-.287,.468,.684,.181,.13,.314,-.652,.404,.529,.595,-.767,-.348,.697,-.818,-.319,.141,.589,.144,.884,-0,.022,.893,.015,.25,.636,.369,.639,.448,-.064,.687,.303,-.404,-.524,-.18,.488,.297,.131,.603,.617,-.494,.171,.347,.345,.492,-.612,.498,-.097,-.612,.489,-.239,.624,-.23,-.808,-.677,.285,-.1,-.122,-.189,.702,.73,-.157,-.266,.706,-.336,-.092,.023,-.08,.718,.627,-0,.355,-.678,-.002,-.599,.593,.015,.4,.548,.132,.407,-.161,.789,-.618,.681,-.408,-.245,-.433,.687,.131,-.542,-.412,.39,-.67,.232,-.446,-.281,-.759,.236,.738,-.052,-.256,.298,.288,.548,.458,.736,-.118,-.189,.027,.663,-.148,.869,.051,.62,.484,-.058,.363,.793,-.008,-.34,-.767,-.505,-.142,.788,-.512,.705,-.256,.137,.234,.757,-.838,.171,.843,-.804,-.353,.146,.568,.015,.35,.606,-.455,-.012,.536,.359,.71,-.68,-.13,.869,-.811,-.053,.895,-.353,.539,.119,.423,.571,.587,-.208,.189,.901,-.242,.314,.723,-.641,-.56,.51,.117,.563,-.41,.378,-.209,.333,.573,-.059,-.156,.718,.706,-.087,.188,.625,.268,.208,-.204,.146,.633,-.692,.223,-.127,.51,-.673,.093,.638,.426,.015,-.416,.43,.408,.188,.055,.669,-.091,.458,.557,.687,.279,-.342,-.521,-.065,.489,.667,.339,-.653,-.684,.146,-.453,-.652,-.238,.287,.512,.214,.415,.577,.552,-.593,-.123,.813,-.561,-.066,-.876,-.422,-.07,.864,-.566,-.053,-.836,.187,-.405,-.735,.072,-.51,.551,.178,.513,-.7,-.177,-.427,-.65,.274,.388,-.717,.225,.618,-.561,-.057,.422,.707,-.484,.241,.005,.658,.714,.098,-.365,.412,.783,-.318,.412,.429,.402,-.465,-.656,-.546,-.163,.772,-.515,-.02,-.917,-.056,.428,.689,-.529,-.027,-.862,-.479,-.172,.797,-.779,-.659,.084,-.724,.548,-.508,.321,.696,-.141,-.584,-.471,.623,-.773,.656,-.318,-.61,.168,.83,-.847,-.399,-.756,.005,.591,-.582,-.308,-.283,.752,.219,.052,.537,.519,.535,-.014,.467,.608,-.488,-.488,-.184,.898,-.233,-.69,.089,-.43,-.084,.901,-.071,-.234,-.683,.387,-.633,.439,-.259,-.232,.708,.32,.469,-.693,.147,-.394,.335,.468,-.419,-.662,.263,.571,.483,.131,-.704,-.043,.127,.253,.001,.653,.727,-.176,-.305,-.687,-.193,.214,-.592,-.438,-.585,.527,.65,-.393,-.073,.256,.63,-.004,-.181,.716,.671,-.442,-.251,-.054,.577,.494,-.117,.789,.257,-.534,-.475,-.734,.268,-.671,.404,-.211,-.699,.375,-.719,-.019,-.155,-.045,-.826,-.598,-.559,-.597,-.298,-.043,-.602,.542,-.701,.03,-.354,-.157,-.761,-.801,-.406,-.19,.591,-.665,.095,.223,-.57,.529,-.512,-.065,-.91,-.183,.421,.692,-.533,-.664,.157,.193,-.67,-.201,-.514,-.538,.548,.122,.54,-.186,.488,-.517,.565,-.787,-.686,-.085,-.488,.156,-.271,.694,-.563,-.553,.129,-.07,-.781,-.794,-.466,-.654,.17,.225,-.766,.284,-.106,.911,-.818,.72,.07,-.074,.449,-.596,-.744,.662,.185,.195,-.028,-.879,.076,-.636,-.471,-.175,-.657,.097,-.74,.615,.399,-.833,-.134,.905,-.166,-.396,-.713,-.569,-.208,.876,-.302,-.615,-.475,-.431,.257,-.279,.662,.204,-.447,.627,-.659,-.42,-.193,-.682,.258,-.005,-.071,.968,-.798,-.643,-.078,.331,.519,.063,.46,-.067,.806,.24,-.38,-.756,.067,-.717,-.218,-.142,-.141,.906,-.228,.716,-.245,-.284,-.33,-.143,.632,-.185,.601,.438,-.68,.248,.038,-.123,.863,-.391,.156,-.762,-.805,-.313,-.828,-.093,.112,-.893,-.324,-.698,-.199,.153,-.538,-.426,-.824,-.661,-.027,-.694,.652,.397,-.595,.629,.458,-.024,-.463,.623,.171,.094,.85,.133,-.303,.482,.461,-.046,-.89,-.351,.605,-.306,-.793,.671,-.436,-.018,.111,.787,.264,-.687,.231,-.046,.681,-.422,-.12,.058,-.82,.228,.74,-.027,-.118,-.537,.586,-.451,.279,-.129,.659,.15,.903,-.281,-.694,.069,.127,.286,-.855,-.032,.388,.345,.465,.074,.584,.48,-.653,.117,-.762,.6,.513,-.556,-.62,.017,.344,.19,.486,.509,.193,.217,.619,.584,.154,.35,.253,.766,.21,-.572,.53,.044,.322,-.517,.532,.582,.466,.121,.568,-.369,.4,-.721,-.033,.014,.18,.236,.614,-.254,.179,.606,-.687,.081,.149,.696,.22,-.082,-.491,.618,-.671,-.463,-.04,.535,.418,-.693,-.628,-.127,-.902,-.089,.705,-.313,.051,.083,.316,.613,.402,.78,-.097,-.129,-.803,.235,.603,-.532,.146,-.208,.885,-.271,.638,-.336,-.656,.721,-.267,-.159,.528,-.658,.072,-.685,.214,.052,.663,-.095,.315,-.564,.046,.413,-.69,.222,-.214,.367,-.726,.232,.116,.844,-.605,.707,.012,.152,.278,.121,.615,-.157,-.862,.066,.144,-.3,.69,-.005,.423,.578,.679,.247,-.666,.221,-.652,.454,.068,.639,.439,.037,-.576,.555,-.045,-.904,-.003,-.654,-.27,.27,.67,-.18,-.677,-.145,-.878,-.326,-.666,.321,-.029,.058,-.505,.612,-.5,.258,.409,.613,.485,-.577,-.621,-.471,-.399,-.18,.827,.153,-.675,-.191,-.505,-.372,.335,.482,-.393,-.777,-.123,.583,-.36,.382,.032,-.658,.478,.632,-.345,.312,.613,.374,-.877,.384,-.713,.238,-.35,-.804,-.075,.495,-.547,.357,-.497,-.321,.494,.07,-.767,-.861,.658,-.483,-.203,.676,-.157,.295,.356,-.712,.279,-.725,-.062,-.088,.68,-.062,-.748,-.685,-.034,.217,-.345,-.218,.623,.522,.635,-.447,.412,.781,-.175,.354,.742,.15,.652,.122,-.886,-.31,.819,-.354,-.483,.702,-.193,.679,.117,.196,-.588,-.53,.09,-.668,.314,-.188,-.415,-.252,.578,-.485,.625,-.511,-.707,-.276,-.147,-.569,.581,-.302,.09,.852,-.557,.652,.297,.123,.15,-.721,.378,.734,-.192,-.215,-.158,.902,-.174,.251,-.471,.593,.355,.216,.546,.052,-.214,.711,-.481,-.261,.524,.499,.498,.252,.678,.271,.029,.425,-.175,.581,.164,.653,.397,.633,-.506,.066,-.687,-.136,-.49,.063,.541,.514,.452,.01,.533,.53,.593,.063,-.407,-.626,.347,.707,.07,-.507,.346,.699,-.864,-.549,-.611,-.026,-.65,-.025,-.801,-.567,-.464,-.638,-.63,.427,.007,-.353,.814,-.293,-.324,.705,-.626,-.36,-.8,-.141,.626,.46,-.6,.55,-.345,.44,-.361,-.799,-.147,-.686,-.223,.203,.543,-.435,-.838,.704,-.165,-.502,.598,.513,-.513,-.292,-.609,.454,-.082,-.876,-.406,.008,.908,-.112,.577,-.599,-.34,-.676,-.031,.243,-.593,-.23,-.876,.477,-.597,-.677,-.659,-.403,-.076,-.379,.36,.468,.499,.636,.066,-.204,.761,-.85,.412,-.738,-.505,.555,-.583,-.476,.139,.843,-.412,.081,.85,.135,.711,-.291,-.215,-.287,.44,.495,.497,.703,-.214,-.391,.54,.356,-.043,.961,-.714,-.567,-.478,-.61,.248,-.877,-.268,-.714,-.053,-.342,.006,-.919,-.079,-.194,.881,-.074,-.584,-.39,.338,-.473,.625,-.747,-.649,-.412,.076,-.583,.502,-.634,-.574,-.187,.434,-.212,-.522,.576,-.316,-.536,.513,-.494,-.608,-.561,-.679,-.354,-.275,-.422,-.402,.531,-.704,.066,.061,-.28,-.724,.298,-.408,.68,.186,-.474,.657,.1,-.592,.02,.384,.047,.571,.494,-.063,.871,-.412,.619,-.488,-.44,.552,.028,.439,-.637,-.179,-.654,-.24,-.791,-.602,-.514,-.53,-.702,.722,.074,-.246,-.428,.116,.524,.685,.248,.017,-.645,-.238,-.587,.058,.577,.488,-.659,-.42,-.207,-.448,.653,-.697,.546,-.463,-.741,.67,-.417,.061,.083,-.317,.692,.06,-.154,.715,.269,-.716,-.841,.293,.835,.027,.736,-.184,-.171,-.491,.589,.166,-.084,-.794,-.738,-.299,-.382,.618,.598,.141,.337,-.673,.097,-.586,-.352,-.711,.261,.04,.922,-.624,-.646,-.432,-.333,-.062,-.886,.052,.128,.912,-.79,-.701,-.29,-.117,-.665,-.108,-.608,-.693,-.319,-.244,.148,.114,.665,.561,-.602,.12,-.621,-.028,.358,-.081,-.356,.677,.373,.807,-.323,.568,-.635,-.083,.702,.173,-.38,.547,-.655,-.027,-.338,.058,.6,.256,.739,-.859,.687,.217,-.542,.201,-.811,.226,-.284,-.788,-.542,.106,-.757,-.885,.415,.789,-.254,.223,-.737,.331,.171,.092,.667,-.463,.73,-.238,.7,.183,-.42,.63,.368,-.801,.504,.698,-.319,-.36,.075,.585,.304,.447,.474,.141,-.83,.204,-.363,.498,.409,.695,.119,.133,.702,-.339,-.295,.626,-.538,-.01,.297,-.828,-.399,-.273,-.839,-.265,-.125,-.787,.265,.49,.644,-.581,-.683,.175,-.379,-.413,-.661,.273,.369,.689,-.863,.539,.127,.42,.166,-.379,.664,-.078,-.834,-.553,-.526,-.635,-.322,.399,-.688,-.679,.55,-.466,-.725,.051,-.878,.08,.55,.589,-.605,.515,.65,-.034,.724,-.107,-.435,.296,.559,.409,-.51,-.453,.399,-.227,.743,-.871,.36,.71,-.783,-.282,.572,.412,.626,.126,.308,.056,.897,-.022,-.459,-.721,-.148,.683,.281,-.259,-.192,.776,-.713,.712,-.012,-.563,.059,-.552,.575,-.376,-.685,.278,.28,.533,.438,.668,.328,-.265,.26,.805,.138,.688,.257,-.312,-.061,-.352,.68,-.672,-.341,-.343,-.724,-.09,-.141,-.485,-.68,-.361,.354,-.82,-.068,-.718,-.122,.011,-.572,.533,.043,-.028,-.801,.261,-.219,.776,-.456,-.107,-.348,.678,-.525,-.547,-.608,.718,.094,-.128,.667,.355,-.011,.644,.399,-.712,.737,-.166,-.155,.325,.725,-.738,-.611,.143,.312,-.717,-.066,-.291,.666,.349,-.153,.682,-.369,-.389,-.408,-.764,-.093,.379,-.681,-.731,.676,-.384,.099,.688,-.236,-.504,-.711,-.109,.078,-.226,-.856,-.312,-.474,-.576,-.709,.147,-.704,.404,.354,.802,-.02,-.354,.394,.471,-.462,-.447,.46,.491,.458,.294,.348,.693,-.88,-.46,.726,-.363,-.077,-.834,-.554,-.584,.55,-.198,-.218,.746,-.582,-.646,.402,-.36,.475,.691,-.006,-.142,-.798,-.674,.718,.005,.097,-.269,.335,.544,.62,-.44,.252,-.607,-.381,.299,.568,-.286,.447,-.085,-.344,.681,.66,.371,-.263,.652,.349,-.733,-.699,.119,-.247,-.111,.907,-.789,.661,-.405,.147,-.097,-.373,.669,-.625,.471,-.108,.639,.449,-.124,-.394,.65,.247,.191,.873,-.342,.186,.788,-.646,.714,-.243,.052,.207,-.816,-.578,.038,.527,.526,-.671,.264,.065,-.196,.802,-.428,.359,-.302,.61,-.044,.074,.688,-.394,.794,-.302,-.347,.809,-.054,-.645,-.444,-.141,-.652,.13,-.772,.187,.798,-.693,.463,-.751,-.105,.399,-.794,-.05,.019,.543,.516,-.293,-.809,.068,.477,.092,.491,.166,-.664,.45,-.558,.469,.173,.726,.036,-.204,-.717,-.137,-.297,.276,-.753,.269,.073,-.081,.714,.541,-.647,.059,-.702,.1,-.246,.105,.899,-.079,.248,.781,.188,.172,.714,.33,.524,-.68,-.249,.023,.907,-.111,-.156,.782,-.553,-.083,-.212,.707,.267,-.749,.284,-.373,.669,.249,.482,.651,-.551,-.708,-.229,-.007,-.273,-.8,-.524,.063,.909,-.321,.565,.6,-.326,.626,.477,-.193,.393,.711,-.52,.728,.056,-.129,-.64,-.215,-.61,.52,.649,-.417,.432,.49,.345,.109,-.897,-.015,.145,.906,-.261,.695,-.366,-.209,.02,-.873,-.44,-.283,-.807,.088,.13,-.835,.194,.5,.156,.45,.326,.725,-.731,-.716,-.146,-.312,.141,.888,-.804,-.495,.399,.344,.695,.21,-.008,-.309,.588,.379,-.302,-.817,.022,-.056,-.7,.418,.712,-.286,.026,-.246,.265,.582,-.717,-.127,-.296,-.227,-.803,.175,-.094,.765,.298,-.67,.288,-.23,-.049,.914,-.224,.406,-.279,.585,.448,-.221,.562,-.681,-.287,.134,.146,.694,.363,.016,-.887,-.388,-.23,.143,.624,.215,.782,-.743,-.526,-.572,.213,.677,-.442,-.107,.066,-.865,.121,-.625,-.102,-.881,-.644,.363,-.596,-.305,.749,.199,-.417,.436,.404,.183,-.801,-.64,.125,.896,-.321,.47,.735,-.305,-.586,-.561,-.084,.639,.445,-.372,-.109,-.774,-.802,-.666,.32,-.425,-.629,-.13,-.801,.474,-.653,.239,-.307,-.766,-.58,.345,.811,-.032,-.599,.491,-.439,.611,-.528,-.382,.537,-.541,.306,-.221,.886,-.195,.648,-.392,.225,-.662,.32,-.001,-.61,.063,.342,.692,-.345,.075,.518,-.181,.509,.661,.369,-.177,.633,-.083,.367,.694,.075,-.647,-.22,-.82,-.513,.523,.643,-.055,-.268,-.712,.323,-.702,-.19,.118,-.28,-.227,.65,-.235,-.86,-.259,-.549,.612,-.183,-.699,-.298,-.23,-.415,.7,.143,-.699,-.263,-.007,-.479,.546,.241,.11,.351,.594,.252,.78,.186,-.657,.234,-.721,.092,-.539,.583,-.173,.797,-.764,.5,-.69,.069,-.473,.626,-.585,.273,.734,-.84,-.091,-.755,.328,.186,.805,-.857,-.714,.04,-.009,-.684,-.327,-.051,-.463,-.575,-.751,.385,-.624,-.87,-.347,-.769,-.486,-.269,-.834,-.332,-.555,.573,-.432,-.527,.581,-.597,.706,.078,-.55,-.552,.599,-.007,-.344,-.502,.525,-.589,-.367,-.681,-.453,.703,-.415,.455,-.646,-.638,-.71,-.228,-.061,.221,-.755,.304,-.242,-.865,-.14,-.284,-.308,.641,-.205,-.665,.43,-.604,.404,-.793,.658,.38,-.153,.32,-.455,.574,.007,-.918,-.18,.716,.105,-.226,-.008,.911,-.879,-.096,.036,.688,-.074,.935,-.855,-.236,.506,.483,.694,-.223,-.482,.498,-.001,.499,.306,-.336,.63,.351,-.608,.431,-.097,.881,-.86,-.39,-.131,.603,.501,-.167,.521,.171,-.801,-.65,-.164,-.763,-.791,-.513,-.653,-.308,-.704,.111,-.201,-.649,-.424,-.077,.246,.873,-.156,-.212,.752,.271,-.249,-.797,-.567,.328,.712,.226,.167,-.898,-.265,.218,.799,.182,-.013,-.874,.097,-.117,.507,.521,.686,.239,-.638,-.286,.733,-.527,.347,-.656,-.871,-.564,.433,-.888,-.133,.455,.549,.138,-.907,-.238,-.708,-.229,-.035,-.671,.035,-.649,-.647,.333,-.634,-.063,-.891,.04,-.47,.501,.307,.696,.209,-.254,-.467,.36,.398,.517,-.33,.488,-.183,.886,-.291,-.714,-.031,.069,-.07,.892,.01,.302,-.67,.386,.574,-.364,-.854,-.171,.175,.64,-.23,-.771,-.687,-.097,.034,.689,.011,-.884,.06,-.257,-.553,.532,.279,.405,.513,.468,-.687,.171,.065,.842,.162,.533,-.621,-.464,.346,.23,.545,.175,.883,-.327,-.644,-.45,-.302,-.715,-.098,-.338,-.006,-.357,.683,.101,.253,.633,-.638,.422,-.387,-.035,.738,.347,-.291,-.733,-.708,.492,.161,.456,-.696,-.313,-.167,.369,.7,-.821,-.32,.713,-.557,.659,-.488,-.087,-.207,-.276,.673,-.329,-.789,.071,.015,.785,.287,.058,-.296,.699,-.328,-.73,.251,-.054,-.79,-.765,-.617,-.508,-.165,.66,.383,-.092,.243,.376,.545,-.718,-.143,-.067,-.477,-.052,.524,.348,.791,-.389,-.467,-.712,-.21,-.064,-.91,-.173,-.467,-.669,-.476,.158,.774,.264,.134,.862,-.704,.491,-.17,.529,.148,-.911,-.151,.038,.912,-.184,-.239,-.676,.394,-.072,-.898,.013,.683,.236,-.65,-.476,-.68,.042,.183,.8,-.874,.136,.146,.659,-.709,-.17,.06,-.615,-.344,-.628,.25,.795,.161,.222,-.38,.649,.012,.328,.615,.304,-.291,.644,.028,.526,.527,-.548,-.441,-.731,-.656,.238,-.73,.258,.303,.563,.659,.013,.293,.694,.259,-.426,-.266,.816,-.38,-.365,-.797,-.141,-.093,.912,-.74,-.368,.812,-.277,.521,.507,.207,.061,.518,.528,.7,.058,.153,-.267,-.814,-.465,.117,.28,.619,.068,.902,-.876,-.378,-.658,.324,-.669,.298,-0,-.251,-.803,.155,-.466,.449,.348,.702,.157,-.418,-.402,-.409,.543,.642,.31,-.804,.065,.902,-.627,.679,-.218,-.58,.255,-.482,.583,-.668,-.381,-.038,-.649,.287,-.738,-.679,.134,.148,-.233,.635,.387,.693,-.158,-.582,-.621,.481,-.117,.281,.734,-.615,-.638,-.439,-.368,-.634,.284,-.804,-.266,.396,.522,-.473,.693,.016,.529,.633,-.425,.3,-.834,.04,.065,.841,.164,-.115,.887,-.349,-.648,.264,-.757,.713,-.267,-.303,-.685,-.085,.211,-.692,-.231,.151,.173,.831,-.77,.619,.36,.145,.72,-.217,-.293,.293,.737,-.766,-.548,-.421,-.776,.263,-.751,-.729,-.704,.098,.003,.544,-.65,-.303,-.106,.219,.639,-.078,-.772,-.831,-.361,-.753,.153,-.608,-.201,-.818,.388,-.803,-.106,.145,-.81,-.626,.662,-.462,-.016,-.387,.769,.026,.703,.118,-.457,-.055,.861,-.521,.642,-.124,-.862,.655,-.462,-.323,.688,.105,-.68,-.271,-.754,-.684,-.146,.832,-.754,-.708,-.265,-.227,-.65,-.02,-.808,-.018,.909,-.588,.173,.582,.456,.604,.509,-.444,.124,-.067,.704,-.576,.465,-.801,.322,-.84,-.082,-.406,.55,.335,-.587,-.498,.174,-.649,.052,.272,-.575,-.372,-.72,.053,-.913,-.068,.26,-.729,.322,.362,-.646,-.864,-.356,.787,.036,.566,-.308,.438,.188,.636,.402,.688,.256,-.118,-.329,.728,-.507,.682,.017,-.757,.476,-.082,.537,-.68,-.254,-.427,-.137,-.877,-.349,.699,.087,-.599,.708,.096,-.421,.555,.584,-.603,.701,.123,-.472,-.681,.093,-.511,-.07,.777,.286,.203,.791,-.725,.693,.222,-.128,-.4,-.717,.174,.536,.604,-.57,.287,.682,.298,.145,-.695,.415,.566,-.509,-.603,.035,.91,-.151,.464,.596,.2,-.154,.821,-.82,.474,.703,-.046,-.298,-.684,.348,.231,.012,.661,.572,-.521,.267,-.075,.912,-.179,-.659,.278,-.571,.237,.608,.404,-.655,-.042,-.729,.036,.482,.549,.183,.781,-.598,.319,-.426,.587,.085,-.224,.707,-.469,-.557,-.792,-.696,.049,.131,.022,.901,-.369,-.276,.15,.606,-.153,.902,-.168,.348,-.37,.595,-.461,-.633,-.609,.406,-.792,-.075,-.563,-.505,.244,.132,-.92,-.178,.03,-.791,.286,-.448,.649,-.752,-.307,-.815,.017,.47,-.743,-.162,.715,-.114,-.49,.677,-.302,-.524,-.706,.123,-.162,-.101,.581,.479,-.57,-.552,.102,.621,-.509,-.38,-.643,.141,-.829,-.714,.054,-.146,-.283,.839,-.024,.474,-.705,-.417,-.057,-.107,.717,.682,-.221,-.563,-.71,-.149,-.358,.39,.292,.49,.728,-.047,-.431,.457,-.57,.382,-.414,.763,-.058,.533,-.643,.105,-.251,.772,.211,.52,.606,-.76,.7,.119,-.499,.482,-.677,.166,.614,.484,-.521,.558,-.074,.456,.279,-.813,.149,-.266,-.475,.585,-.041,-.914,-.047,-.68,.194,-.278,.708,.148,-.301,.57,-.623,-.275,-.631,.123,.288,-.719,-.106,.011,.657,.364,-.696,-.223,-.762,-.724,-.529,.529,-.829,-.605,.348,-.845,-.22,.58,.438,.652,.399,-.586,.674,.2,-.718,.722,0,-.392,.69,.258,-.065,-.088,.613,.462,.48,-.631,-.605,-.205,-.124,.677,-.01,-.798,-.737,.637,.448,-.397,.359,.43,.443,-.033,.904,-.073,.17,.836,-.83,.708,-.146,-.5,.067,.895,-.019,-.586,-.214,.414,.621,-.221,-.844,.685,-.389,.021,.105,-.284,.698,-.718,.013,-.112,.017,-.921,-.09,.161,-.286,.689,.42,-.581,.41,-.056,-.782,-.798,.393,-.094,.598,-.307,.707,-.852,-.516,-.378,.45,.407,.55,.318,.556,.593,-.437,-.14,.844,-.762,-.676,-.261,-.439,.328,-.773,-.571,-.038,-.881,.07,.623,-.095,.387,.167,.811,-.88,-.701,-.276,-.083,-.662,-.007,-.705,.708,.134,-.142,-.712,.108,-.108,.74,-.116,-.039,-.65,.356,-.544,-.265,.513,.463,-.507,-.471,-.848,.657,.391,-.245,-.639,.1,-.853,-.565,-.397,-.732,-.666,-.335,.151,.689,.257,-.041,.137,.863,-.721,.145,.823,.183,.544,-.637,-.385,.575,-.48,.305,-.622,.425,-.633,.226,-.277,.672,.741,-.043,-.106,.692,-.381,-.112,.52,-.69,-.053,.505,-.693,-.34,.083,.943,-.721,.431,-.621,-.745,-.537,-.634,-.247,-.348,-.627,.391,.457,.668,.117,.37,.633,.276,-.49,-.595,-.61,-.517,.594,-.507,-.479,.716,-.312,.411,-.676,.292,.222,.851,.065,.403,-.702,-.638,.213,.266,.594,.568,.565,-.624,-.381,.772,.037,.661,-.474,-.196,.589,.505,-.781,-.329,-.691,-.762,-.189,.015,.665,.42,.478,.365,-.636,.424,-.417,-.162,-.806,-.624,.467,-.707,.11,.683,-.1,.279,-.275,-.746,.267,.418,-.78,-.028,.555,-.645,-.026,.406,-.61,-.851,.55,-.646,-.287,.701,.037,.168,-.625,.391,-.705,.045,-.811,-.675,.102,.909,-.196,-.71,-.14,.07,-.218,-.321,.662,-.546,-.479,.321,-.706,-.097,.106,-.478,-.617,-.595,-.575,.426,-.867,.514,.485,.241,-.317,-.077,.638,.022,.829,.204,.073,.939,-.856,-.684,-.03,-.571,-.584,.552,-.157,-.651,-.033,-.782,.726,.012,-.333,.467,.269,.44,-.455,.698,.067,.723,-.037,-.462,.642,.441,-.272,-.475,-.641,.185,.131,-.262,.699,-.544,-.502,.299,.247,-.862,-.339,-.443,.752,-.278,-.432,-.456,.481,.708,.083,-.44,-.506,.596,-.726,.333,-.113,.633,-.404,-.114,.591,.715,-.013,.12,-.167,.899,-.256,.656,-.372,-.528,-.41,.377,.438,-.528,-.39,.426,.602,-.323,.376,-.46,-.549,.372,.578,.35,.237,.582,-.527,.232,-.705,.122,-.055,.412,.762,-.042,.453,-.743,-.304,.717,-.174,-.413,.38,.727,.144,.093,.089,.681,-.256,.627,.381,-.701,-.121,.143,-.257,-.854,-.07,.634,.044,.327,.386,.809,-.238,-.213,-.877,-.105,.734,-.027,-.215,-.495,-.651,-.437,-.721,-.105,-.154,.107,.828,-.516,-.385,-.644,-.781,-.02,.463,.561,-.538,-.561,.201,-.544,.532,.129,-.473,-.078,.533,-.642,-.084,.333,.355,.696,-.859,.331,-.499,.538,.399,-.714,-.62,-.125,.907,-.263,.437,.19,.494,-.13,.805,-.553,-.664,.149,-.687,-.48,-.378,.489,-.551,.604,-.13,-.191,.779,-.737,-.384,.28,.497,.704,.151,-.052,.082,-.818,-.623,-.702,.07,-.267,.619,.269,.219,-.47,.634,-.524,-.499,-.226,.51,-.298,.715,-.613,-.71,.027,-.245,.697,-.359,-.213,.297,-.815,.127,-.349,-.8,-.234,-.139,-.896,-.196,-.517,-.526,.313,.717,-.235,-.302,.109,.476,.542,.018,.77,.309,-.671,-.22,-.498,.446,.039,.53,.639,.098,.296,.491,-.139,.527,-.201,-.796,-.634,.416,-.407,.541,.336,.653,.285,.513,-.232,.511,.432,-.703,-.575,-.466,.577,.226,-.267,.806,.14,.39,-.702,.26,-.483,-.533,-.789,.293,.735,-.701,.544,-.661,-.22,.072,.866,.097,-.694,-.241,.117,-.212,.654,.384,-.145,.906,-.214,-.148,-.873,.04,-.11,-.38,.665,.36,.811,-.083,.662,-.429,-.39,.12,.885,-.858,-.643,-.203,-.603,-.685,.2,.08,-.251,-.849,-.288,.602,-.577,.01,.733,-.171,-.239,.423,-.703,.21,.697,-.357,-.266,-.001,.985,-.734,.094,-.882,-.388,-.193,-.834,.119,.172,.043,.675,.627,-.419,.255,.7,.182,-.199,-.28,.723,-.621,-.464,-.668,-.491,.647,-.063,-.876,-.328,-.82,-.149,-.417,-.571,.395,.671,.322,-.231,.426,-.77,-.292,-.014,-.797,-.743,.362,-.644,-.868,-.562,-.258,.436,-.543,-.547,.218,-.002,.845,.162,-.166,-.848,.101,-.649,-.028,.311,-.151,.477,.532,-.364,.529,.386,.539,.033,.45,.324,-.824,.01,.182,-.869,.067,-.494,-.559,-.691,-.558,-.607,-.073,-.567,-.552,.116,.61,.258,.245,-.41,.671,-.596,.351,.156,.568,.727,-.062,-.445,-.384,.362,.464,.728,-.045,-.41,.732,-.18,-.08,.676,-.2,.294,-.694,-.255,-.345,.629,-.515,.065,-.095,-.111,.711,.217,-.772,-.71,-.063,-.026,.706,-.333,-.789,-.427,-.154,.793,-.886,.614,-.477,.214,.734,-.163,-.083,-.33,.202,.562,.072,-.088,.714,.74,-.146,-.211,.707,-.087,.174,.566,.568,-.616,-.689,-.03,-.496,-.58,-.532,-.425,.708,.133,-.097,-.568,.443,-.869,-.093,-.598,.543,.287,.739,-.738,-.038,.757,.324,.489,.219,.437,-.242,.748,-.504,-.263,.729,-.613,-.057,.902,-.064,.472,.726,-.181,.423,-.114,.583,.171,.788,-.592,-.669,.059,-.657,-.431,.482,.362,-.146,.808,-.634,-.456,-.04,.541,.199,.462,.52,.211,-.758,-.759,.701,-.23,-.439,.051,.223,.647,.171,-.906,-.161,.342,-.826,-.06,-.264,-.828,.054,-.115,.883,.026,.657,.264,.132,-.635,-.002,-.868,.658,-.453,.035,.579,-.345,-.858,.033,.719,.371,-.708,.089,-.029,-.656,.041,.258,-.715,-.006,-.194,.37,.729,-.487,.644,-.294,-.688,.366,-.393,.575,-.673,.15,-.559,.699,.173,.006,-.065,-.915,-.097,.723,-.228,-.025,.266,.455,.494,.581,-.425,-.694,-.475,.714,-.209,-.175,.302,.598,-.561,.102,.395,.684,-.403,-.017,.632,.379,-.784,-.617,-.335,.32,-.529,-.475,-.746,-.18,.896,-.254,-.022,.209,.653,-.286,.683,.309,-.441,-.721,-.39,-.707,-.016,.108,.134,-.299,.692,-.426,.056,.542,-.125,-.115,.705,-.554,-.143,.461,-.647,.106,-.803,-.03,-.11,.72,.688,-.103,-.682,.653,.347,.073,-.688,-.129,-.488,.119,.824,-.558,-.275,.499,.467,.619,.427,.075,.608,-.054,.399,-.7,.056,-.3,-.714,-.025,.067,-.628,-.487,-.176,.221,-.737,-.835,-.186,-.658,.451,-.451,.336,.424,.584,.537,-.672,-.699,.124,-.25,.502,.602,.12,.068,.749,.328,-.431,.665,-.686,-.579,.514,-.572,.18,-.84,.175,.698,-.004,-.662,.029,-.915,-.066,-.432,.648,.191,-.6,-.317,-.699,-.485,-.518,-.817,-.442,.66,-.511,-.572,-.468,-.611,.591,.552,-.245,-.478,-.694,-.033,-.648,-.402,-.403,-.688,.119,-.429,-.425,.757,-.095,-.662,.35,-.079,.574,-.344,.405,-.643,-.113,-.698,.291,.731,-.637,.072,.814,.231,-.203,-.323,.665,-.057,.811,.234,-.111,-.188,.705,-.626,-.217,-.683,-.399,.538,.349,.147,.86,-.38,-.01,.417,.579,-.455,.648,.148,.157,.896,-.134,-.149,.834,-.411,.285,.618,.366,.184,-.39,.657,.16,.277,.608,-.691,-.309,-.292,.545,.525,-.856,-.703,.156,-.125,.425,-.72,-.54,.241,-.566,.526,.426,.668,-.822,-.549,-.558,-.473,.092,-.773,-.804,-.113,-.904,-.134,.703,-.067,-.603,-.636,-.314,-.576,-.157,-.758,.307,-.659,.078,-.729,-.073,.394,.584,-.422,.672,-.74,-.602,-.507,-.373,-.016,-.83,-.584,.57,-.635,-.104,-.531,-.639,-.263,-.596,.503,-.412,-.068,-.789,.271,-.061,-.8,.253,-.646,-.114,-.678,-.65,.384,-.234,-.38,-.774,-.293,-.435,-.297,.557,-.206,.765,-.766,.278,.618,.37,.616,.226,.258,-.065,.525,.52,-.593,-.1,.407,.17,-.907,-.169,-.32,.705,-.612,.436,-.736,.09,-.637,-.416,-.438,.328,.328,.513,-.461,.502,.316,-.298,-.822,.004,.546,-.664,-.125,.228,.657,.36,-.678,-.106,.231,.291,.653,.322,.696,.224,-.345,.621,.478,-.432,-.367,.431,.445,.64,.272,.174,.709,-.118,-.522,.149,-.439,.641,-.313,-.735,.256,.267,.39,.526,.711,-.178,-.44,.331,.842,-.244,-.466,-.568,-.766,-.69,-.33,-.195,-.398,-.769,-.179,.635,-.527,-.193,-.202,-.313,.668,-.086,.592,.477,.68,-.025,-.784,.708,.071,-.482,.697,.133,-.573,.738,-.169,-.19,-.135,.902,-.129,.221,-.887,-.133,.043,-.882,-.414,.704,-.088,.205,-.681,.188,-.334,.43,.709,-.465,-.265,-.854,-.105,-.638,-.204,-.623,-.508,.604,.11,.066,-.835,-.558,.601,-.313,-.797,-.272,.839,-.005,-.374,.726,.168,.575,.477,.125,.056,.975,-.741,.402,-.748,.123,-.153,.891,-.057,-.516,.243,.399,.245,-.821,.166,.714,-.214,-.386,-.031,.903,-.067,-.114,-.883,-.351,.017,1,-.783,-.58,.501,-.685,.271,-.081,.657,-.692,-.047,-.463,-.238,-.796,.183,-.366,-.778,-.333,.684,.131,-.695,-.187,-.533,.578,-.026,.98,-.747,-.031,.894,.019,.268,-.848,-.381,.434,.453,.369,-.254,.776,.203,-.262,.406,.521,-.112,.431,.564,-.174,-.08,.685,.102,.781,.277,.67,.336,-.083,-.632,-.117,-.811,-.637,.209,-.831,-.257,-.764,-.674,-.26,.735,-.728,-.457,-.11,.549,-.542,-.47,.336,.686,.259,-.279,.648,-.18,.348,-.452,-.663,-.563,-.234,-.718,-.886,.59,-.321,-.835,-.483,-.571,.313,.557,.599,-.088,.119,-.837,.188,-.249,-.394,.633,-.068,-.855,.142,-.492,.668,.009,-.493,-.656,.068,.097,-.894,-.322,-.71,-.256,-.236,.698,.179,.024,.693,.221,-.136,-.148,-.805,.226,.489,-.715,-.274,-.093,-.907,-.144,-.47,-.655,-.521,-.271,.572,.419,.019,-.92,-.164,-.163,.562,.472,-.143,-.036,.69,-.558,-.607,-.214,-.478,-.685,-.377,.482,-.721,-.009,.575,.491,-.833,.599,-.31,-.812,.664,.376,-.014,.374,-.749,.169,-.579,-.288,.407,-.425,.698,-.469,-.591,.026,.382,.72,.059,.045,-.349,-.623,.395,-.143,.552,.486,-.57,.528,-.56,-.215,-.771,-.702,.645,-.387,.238,.577,-.62,-.056,-.202,-.211,.677,-.591,-.559,-.215,.724,-.256,-.17,-.213,.47,.512,.622,-.228,-.824,.495,.627,-.777,-.656,.355,-.28,.207,-.895,-.216,.306,.387,.502,-.653,-.249,.282,.674,.223,.106,.207,.796,.196,-.39,.216,.52,-.685,-.079,-.527,.665,.387,-.441,.733,-.049,-.349,-.317,-.805,-.362,-.63,.35,.146,-.647,.4,-.179,-.598,.329,-.883,-.544,.079,.425,.615,-.243,-.837,.036,-.864,.129,-.119,-.684,.43,.134,.72,.342,-.692,.202,-.058,-.232,-.791,.196,-.208,.753,.271,-.721,.006,-.042,-.357,-.692,-.694,-.69,-.237,.153,-.525,-.589,.181,-.618,-.35,-.609,.103,.813,.222,.065,-.807,.254,-.604,-.284,-.73,.47,-.725,-.336,-.465,.598,.201,-.046,-.765,-.888,-.561,-.463,.315,.37,.753,.104,.561,-.199,.466,.386,-.787,-.375,.065,-.806,.256,.636,.45,-.398,.711,.118,-.115,.552,-.472,.346,.113,.861,.096,.059,.899,-.351,.735,-.092,.027,-.6,.485,-.491,-.336,-.204,.628,-.224,-.237,.671,.656,-.426,-.431,.536,.421,.256,.555,-.129,.471,.037,.155,.674,.013,.309,.621,.704,-.094,-.576,.105,.567,.488,.407,.52,.346,-.668,.295,-.319,-.365,-.705,-.642,.523,-.591,-.563,-.454,.729,-.368,-.264,.728,-.611,-.404,.672,.207,-.007,.89,.036,-.599,.332,-.877,-.165,-.688,.409,-.229,.872,-.098,-.19,-.727,.342,.274,.815,-.386,.079,.964,-.791,.466,-.737,-.005,-.438,.747,-.085,-.635,-.459,-.329,-.302,.707,-.869,.671,-.445,-.161,.07,.285,.627,-.661,-.341,.167,-.404,.235,.501,.677,.177,-.716,-.179,.791,-.728,.386,.468,.399,.672,-.436,-.242,.541,.644,-.28,.359,.75,.126,-.598,-.548,-.233,-.31,.422,.487,-.233,.853,.01,-.015,-.919,-.148,.446,-.392,.53,-.658,.347,-.46,-.33,-.511,.527,-.657,.335,-.483,.145,-.285,.694,.61,-.575,-.142,.231,.772,-.499,.05,.671,.414,.447,.527,.295,-.56,-.178,.451,-.006,.696,.395,.044,.901,-.355,.041,-.751,.353,-.141,.84,-.818,.584,-.317,-.883,.069,.77,.299,-.34,-.775,.098,-.546,.393,.273,-.014,.507,.537,.109,.912,-.244,-.497,.662,.009,.656,-.163,.335,-.334,-.705,-.701,-.698,-.201,-.389,-.446,-.683,-.512,-.677,.178,-.488,-.108,.854,-.419,-.671,.263,-.266,-.391,.781,-.089,.568,.321,.276,-.431,-.05,.563,-.674,-.149,-.525,-.21,.833,-.382,.61,-.337,-.736,-.391,.206,.524,-.618,-.368,.289,.666,-.457,-.192,.528,.437,.258,.119,.911,-.752,.358,.718,-.54,.135,-.796,-.689,-.199,-.78,.243,-.538,.435,.253,-.514,-.665,-.221,.7,.162,.03,.269,.726,.261,-.562,.361,.27,-.019,.103,.684,.736,-.138,-.075,.182,-.755,-.809,-.628,-.189,-.701,.657,.388,-.175,-.681,-.013,-.585,-.253,.74,-.521,-.079,-.913,-.093,.666,.109,-.826,.459,.629,-.864,.315,.173,.583,.667,-.456,-.213,.545,-.658,-.231,-.646,-.225,.305,.257,-.782,.235,-.655,-.104,-.65,-.411,.087,.545,.582,-.582,-.365,.299,.735,.222,.682,.289,-.109,-.091,-.858,.122,-.228,.705,.326,-.398,-.626,-.798,-.537,.229,.383,.14,.534,.498,-.625,-.48,-.083,-.521,-.662,-.167,.515,-.678,.045,.511,-.655,.151,.019,.808,.251,.7,.181,-.135,.342,.488,.421,-.16,.903,-.202,.683,.265,-.555,.664,-.377,.18,.448,.187,.487,.678,-.015,.262,-.043,.815,.229,.73,.009,-.221,.184,.044,.672,.087,-.593,.537,-.717,-.007,.039,.498,-.709,-.029,.17,.339,.583,.653,.41,-.31,.054,-.771,-.848,.321,.444,.462,-.538,-.359,.432,.407,-.518,.48,.571,.448,.171,-.222,.575,.44,-.621,-.483,-.015,.586,.557,-.175,.587,.168,.338,-.593,-.555,-.251,-.637,.288,-.789,-.628,.029,.324,.676,.307,-.081,-.122,.84,-.655,.124,.906,-.166,.668,.17,.193,-.64,.374,-.607,.162,-.704,.401,.578,.551,-.579,.404,.66,.206,-.436,.757,-.335,.528,.095,.442,-.499,.535,.219,-.608,.504,-.059,.022,-.789,-.764,.703,.166,-.184,-.551,-.394,.392,.582,.566,-.13,-.113,.843,-.874,.446,-.619,-.704,.655,.059,.277,.41,.729,.084,.005,.916,-.233,.091,.912,-.271,-.472,-.705,-.051,-.493,-.515,.365,-.716,-.233,-.213,-.693,-.007,-.469,.01,-.854,-.508,.715,.102,-.117,-.018,-.604,.537,-.482,-.696,-.252,-.483,.655,-.445,.658,.004,.299,-.551,.603,-.38,.532,-.627,.156,-.671,.232,-.445,-.315,.717,-.765,.52,-.645,.149,.708,.075,-.464,.41,-.745,-.48,.138,-.881,-.366,.043,-.624,.512,-.099,-.9,-.244,-.083,-.876,-.405,.333,-.789,.15,-.613,-.236,-.738,.729,-.066,-.435,-.017,.262,.635,-.368,-.791,-.201,-.017,.951,-.675,-.355,-.758,.147,-.133,.65,.414,-.137,.805,.222,-.071,-.806,-.696,.266,-.874,-.164,-.017,.554,.509,.522,-.676,-.298,-.67,.23,-.5,-.086,-.847,.155,-.168,-.886,-.222,.606,-.57,.014,-.568,-.313,-.876,-.403,.742,.087,-.631,-.284,.321,.428,.491,.35,-.564,-.589,-.301,.56,-.392,.396,-.003,-.884,.062,-.342,.7,-.81,-.097,.753,.317,-.449,-.731,-.144,-.2,-.764,.277,-.14,.587,.464,.565,-.348,.417,-.027,-.473,.635,.719,-.133,-.444,-.606,-.205,-.824,-.706,-.044,-.381,-.667,.297,-.243,.234,-.085,.673,-.202,-.877,-.074,-.685,.241,-.021,.223,.391,.547,.622,-.56,-.114,.501,-.355,.497,-.141,.555,.484,-.705,-.243,-.022,.393,-.35,.576,.057,.915,-.869,.377,.286,.501,-.59,-.425,-.612,.731,-.002,-.209,-.693,.197,-.211,.661,.368,-.2,.662,.334,-.698,-.328,.706,-.647,-.168,-.884,-.051,-.698,.142,-.004,.043,-.527,.597,-.363,-.012,.604,.394,.431,.416,.726,.039,-.187,-.609,.512,-.133,-.331,-.723,-.66,-.651,-.405,.08,.666,.182,.188,.709,.13,-.089,-.588,-.176,.418,.666,-.369,-.477,-.147,.554,.483,-.203,.768,-.775,.01,-.23,.71,-.705,.08,-.222,.061,.913,-.29,-.614,.451,-.563,.676,.31,-.221,-.132,-.844,.133,.676,.175,-.734,-.043,.901,-.034,.187,-.744,-.852,-.532,-.613,.057,.486,.707,-.363,.086,.947,-.838,-.648,-.322,.257,-.067,.812,.23,-.693,-.311,-.283,-.187,-.317,.67,.576,-.343,.402,-.307,-.829,-.191,.689,.085,.181,.698,.194,-.234,.437,.218,.486,-.184,-.76,-.778,.159,-.877,-.373,.151,.849,.114,.195,.865,.032,-.146,.687,.383,-.23,-.206,.671,.135,-.914,-.142,.081,-.879,.076,-.71,.011,.078,-.646,.242,.184,.713,-.118,.109,.698,.166,-.451,-.277,.836,-.342,-.131,.82,-.622,-.678,-.086,.233,.028,.875,-.473,-.697,-.245,.085,-.541,-.557,-.505,-.692,-.289,-.312,.681,-.206,-.585,.059,.274,.632,-.441,-.435,.491,-.179,.776,-.628,.465,.463,.325,.125,.782,.267,-.129,-.037,.694,.491,.716,-.292,-.309,.832,-.058,-.172,-.842,-.458,-.46,-.692,.065,.58,-.6,-.32,.656,.035,-.872,.475,-.572,-.724,.127,.84,.153,-.453,.552,.278,.518,-.626,-.505,.559,.474,.169,.285,-.077,.65,.513,.394,.313,.674,-.433,-.235,-.089,.707,.379,.219,.76,-.607,.301,.701,.266,-.494,.078,.481,-.112,.822,-.548,.197,-.871,.044,-.21,.626,.408,.533,.643,-.17,.468,-.209,.546,-.637,.271,.196,.023,.062,.694,-.722,-.001,-.051,-.474,-.697,-.029,.173,-.789,-.69,.423,.771,-.171,.052,.775,.297,-.095,.891,-.699,.319,.558,.394,.541,.631,-.173,-.026,-.577,.561,.67,.329,-.6,-.376,-.713,.218,.089,.945,-.836,.102,-.763,-.853,-.564,.589,-.219,.013,.913,-.18,-.689,.002,-.507,-.652,-.092,.307,-.644,-.127,-.676,-.417,-.728,-.451,-.654,-.112,-.648,.205,-.794,-.647,.571,.558,-.558,.694,.194,-.471,.076,.692,.391,-.237,-.854,-.027,.274,.849,-.009,-.523,.642,-.069,-.261,.224,.588,-.277,.728,-.67,.517,-.613,-.538,-.611,.117,.322,.063,-.872,.1,.299,-.856,-.263,-.676,-.01,.232,-.125,-.413,.652,-.628,.462,-.161,.026,-.723,.391,.638,-.421,-.506,.506,-.298,.509,.14,-.897,-.054,-.607,-.203,-.822,-.271,-.768,.224,.654,.405,-.203,.154,-.823,-.579,-.248,.677,.347,.68,-.289,-.498,.076,-.915,-.087,-.395,.191,.526,-.282,-.802,.111,-.381,-.04,.597,.262,.864,-.125,.673,-.076,-.784,.609,.497,-.494,-.314,-.771,.172,-.702,-.068,-.409,.53,-.505,.355,-.717,-.194,-.177,-.682,.172,-.313,.417,-.665,.306,.237,-.849,.112,-.19,-.334,.665,-.558,-.497,.28,-.591,-.018,.397,-.572,-.484,-.576,-.664,-.406,-.197,.519,-.673,.052,.525,-.104,.497,.12,.817,-.518,-.201,.261,.603,-.541,.618,-.104,-.717,-.167,-.093,.064,-.799,-.713,-.47,.715,-.168,-.638,-.415,.144,.306,.783,-.424,.277,.777,.168,-.405,-.765,-.166,.687,.221,-.538,.112,-.788,-.734,-.625,-.137,-.829,-.666,-.071,.274,-.311,.709,-.618,-.009,.86,.127,-.53,.537,.155,.244,.746,-.88,.119,.198,.645,-.37,.043,.586,-.582,-.325,-.76,.569,.591,-.367,.352,.488,.413,.386,-.74,.173,.046,-.922,-.167,-.556,.212,.364,-.36,-.729,-.596,.086,.839,.168,.639,-.409,-.537,.438,-.762,-.274,.417,.743,.031,.392,.804,-.221,.282,-.819,-.466,.221,.423,.532,.325,.776,.12,.612,-.397,-.655,.708,.136,-.137,-.129,-.75,-.871,.734,-.183,-.225,.005,.709,.381,.74,-.138,-.215,-.61,.493,-.249,.131,-.83,-.564,.427,-.62,-.763,.734,-.185,-.138,.69,-.175,-.581,-.041,-.885,.059,-.353,-.752,.167,.091,.744,.328,-.481,.469,.318,.135,-.346,.679,.54,-.528,-.643,-.462,.733,-.252,-.689,-.33,-.25,-.403,-.373,.559,-.673,.298,-.028,.138,-.701,.408,-.545,.615,-.141,-.123,-.806,-.656,.48,-.714,.032,.542,.484,.192,-.552,.552,-.611,-.116,-.659,.463,.665,-.299,-.602,.686,-.368,.072,.152,.867,-.365,.216,.272,.59,-.199,-.235,.678,-.032,-.489,.626,.615,-.361,-.697,-.031,-.851,.162,-.553,-.404,-.788,.575,.354,.241,-.229,.079,.641,.686,-.391,-.216,.214,.799,-.439,-.455,-.707,-.384,.463,.666,-.526,-.634,.439,-.184,.698,-.344,.038,-.091,-.86,-.466,.157,-.827,.211,.495,-.559,.346,-.438,-.572,-.839,.597,.506,.002,-.373,-.774,-.336,-.145,-.381,.659,-.068,.666,.419,.024,-.458,.642,-.686,-.229,-.429,.713,.072,-.392,.631,.465,-.272,-.518,-.379,.447,-.644,-.202,-.596,-.624,.388,.105,-.339,.779,.124,.333,.624,.321,-.683,.186,.1,.691,-.281,-.443,-.633,.432,-.383,-.199,-.424,.635,-.709,-.237,-.301,.591,-.584,.049,.044,-.579,.552,-.004,-.916,-.189,-.589,.391,.199,-.506,.147,.443,-.648,-.352,-.465,.526,.267,.373,-.516,-.661,-.074,.639,.453,-.091,.221,.86,.02,-.184,-.349,.662,-.399,.762,.028,.114,.278,.621,-.196,-.553,.559,.548,-.13,.478,-.604,-.507,-.349,-.483,.699,-.151,.5,.562,.183,-.255,.752,.241,-.452,-.559,-.836,.376,-.642,-.839,-.109,.84,-.437,-.297,.72,-.652,-.097,.764,.3,.681,-.407,-.291,-.412,-.512,.457,-.69,-.315,-.101,.625,.451,.017,-.681,.103,-.51,.21,-.823,-.548,.025,.615,.463,.721,.006,-.403,-.158,.347,.582,.248,.154,.62,.156,.885,-.051,-.696,-.278,-.311,-.625,-.423,-.474,-.057,-.915,-.119,.673,-.269,.281,-.628,-.254,.334,-.668,-.019,-.658,.473,.72,-.131,.468,.02,.517,.743,-.062,-.019,.684,.259,-.641,.458,.46,.336,-.084,-.83,-.564,.636,-.35,-.643,.155,-.648,.472,-.017,-.862,-.478,.56,.533,.089,.712,-.282,-.245,-.691,.089,-.407,.085,.725,.353,-.278,.005,.639,.442,-.761,-.016,.277,.74,.234,.621,-.283,.369,.067,.97,-.837,-.692,.116,-.385,.594,.507,-.734,.503,-.7,-.011,-.667,.313,-.44,-.192,.032,.662,.438,.753,-.35,-.578,.287,.295,.709,-.212,-.418,-.085,.862,-.418,.16,.899,-.3,-.614,-.442,.192,-.628,.448,-.331,.583,-.609,-.024,-.53,.578,-.636,.347,-.679,.342,.285,.545,.426,.539,.538,.13,.002,.46,.562,-.676,.272,.008,-.661,-.386,.057,-.102,-.674,.447,.259,-.493,.574,.525,-.134,.5,.477,-.739,-.136,.02,-.795,-.744,-.446,.74,-.362,.126,.9,-.75],qf={chisco:[[-.604,-.201,-.968],[-.649,.09,-.916],[-.669,-.056,-.781],[-.66,-.277,-.613],[-.596,-.47,-.619],[-.68,-.363,-.414],[-.74,-.242,-.278],[-.72,-.142,-.462],[-.7,.016,-.608],[-.702,.163,-.493],[-.723,.051,-.324],[-.752,-.072,-.151],[-.692,-.391,-.054],[-.563,-.615,-.398],[-.48,-.669,-.567],[-.43,-.591,-.933],[-.435,-.581,-1.009],[-.3,-.712,-1.107],[-.311,-.718,-.812],[-.412,-.74,-.555],[-.508,-.702,-.292],[-.554,-.665,-.158],[-.604,-.554,.09],[-.712,-.298,.069],[-.725,.124,.027],[-.714,.225,-.231],[-.683,.357,-.383],[-.681,.254,-.595],[-.537,.6,-.567],[-.607,.554,-.306],[-.676,.399,-.123],[-.686,.303,.057],[-.714,-.107,.2],[-.534,-.239,.509],[-.612,-.487,.225],[-.39,-.768,.155],[-.395,-.802,-.055],[-.23,-.891,-.248],[-.249,-.847,-.476],[-.287,-.8,-.602],[-.215,-.814,-.655],[-.172,-.791,-.776],[-.191,-.834,-.591],[-.172,-.9,-.31],[-.134,-.925,-.172],[-.211,-.895,-.041],[-.173,-.798,.287],[-.328,-.687,.376],[-.203,-.623,.526],[-.294,-.017,.666],[-.522,.208,.442],[-.314,.391,.528],[-.512,.561,.224],[-.452,.777,-.265],[-.284,.739,-.59],[.167,.807,-.512],[.071,.933,-.128],[.091,.664,.449],[-.023,.245,.668],[.007,-.009,.735],[.066,-.314,.721],[-.01,-.809,.309],[.029,-.924,.015],[.001,-.951,-.107],[.015,-.94,-.228],[0,-.917,-.37],[.01,-.826,-.723],[.192,-.799,-.731],[.192,-.844,-.583],[.236,-.91,-.269],[.135,-.945,-.184],[.284,-.882,-.002],[.192,-.786,.321],[.452,-.668,.319],[.298,-.54,.562],[.36,-.015,.633],[.597,.126,.392],[.359,.384,.498],[.546,.536,.191],[.518,.722,-.303],[.311,.754,-.547],[.566,.603,-.567],[.636,.516,-.307],[.671,.429,-.149],[.688,.267,.108],[.738,-.049,.156],[.582,-.236,.476],[.65,-.446,.247],[.462,-.729,.163],[.49,-.756,-.054],[.308,-.887,-.239],[.264,-.852,-.483],[.326,-.798,-.587],[.249,-.82,-.627],[.31,-.708,-1.085],[.33,-.722,-.8],[.455,-.724,-.559],[.543,-.691,-.289],[.601,-.646,-.171],[.635,-.556,.083],[.74,-.251,.043],[.747,.09,-.009],[.717,.223,-.162],[.685,.384,-.342],[.692,.324,-.581],[.713,.183,-.507],[.745,.065,-.34],[.766,-.111,-.094],[.708,-.433,-.086],[.595,-.601,-.396],[.527,-.626,-.575],[.491,-.534,-.894],[.455,-.572,-1.089],[.701,-.378,-.421],[.746,-.211,-.285],[.753,-.067,-.432],[.732,.038,-.612],[.643,-.154,-.934],[.652,.033,-.962],[.682,-.123,-.818],[.714,-.202,-.568],[.647,-.431,-.582]],karaone:[[-.284,.739,-.59],[.167,.807,-.512],[.311,.754,-.547],[-.452,.777,-.265],[.518,.722,-.303],[-.681,.254,-.595],[-.683,.357,-.383],[-.676,.399,-.123],[-.512,.561,.224],[.091,.664,.449],[.546,.536,.191],[.671,.429,-.149],[.685,.384,-.342],[.692,.324,-.581],[-.7,.016,-.608],[-.723,.051,-.324],[-.725,.124,.027],[-.522,.208,.442],[-.023,.245,.668],[.597,.126,.392],[.747,.09,-.009],[.745,.065,-.34],[.732,.038,-.612],[-.66,-.277,-.613],[-.74,-.242,-.278],[-.712,-.298,.069],[-.534,-.239,.509],[.066,-.314,.721],[.582,-.236,.476],[.74,-.251,.043],[.746,-.211,-.285],[.714,-.202,-.568],[-.561,-.397,-.89],[-.596,-.47,-.619],[-.637,-.521,-.286],[-.604,-.554,.09],[-.328,-.687,.376],[.004,-.713,.459],[.452,-.668,.319],[.635,-.556,.083],[.687,-.466,-.292],[.647,-.431,-.582],[.568,-.41,-.899],[-.48,-.669,-.567],[-.508,-.702,-.292],[-.395,-.802,-.055],[-.26,-.843,.103],[.015,-.858,.207],[.291,-.857,.103],[.49,-.756,-.054],[.543,-.691,-.289],[.527,-.626,-.575],[-.326,-.813,-.486],[-.317,-.83,-.416],[-.23,-.891,-.248],[.001,-.951,-.107],[.308,-.887,-.239],[.394,-.824,-.342],[.388,-.776,-.543],[-.287,-.8,-.602],[-.134,-.882,-.437],[0,-.917,-.37],[.259,-.873,-.411],[.326,-.798,-.587]],feis:[[-.452,.777,-.265],[-.681,.254,-.595],[-.676,.399,-.123],[-.723,.051,-.324],[-.66,-.277,-.613],[-.48,-.669,-.567],[-.134,-.882,-.437],[.259,-.873,-.411],[.527,-.626,-.575],[.714,-.202,-.568],[.745,.065,-.34],[.671,.429,-.149],[.692,.324,-.581],[.518,.722,-.303]],tol:[[.012,-.191,.741],[-.011,-.573,.596],[.057,-.741,.411],[.015,-.858,.207],[-.26,-.843,.103],[-.531,-.659,.051],[-.533,-.682,-.082],[-.447,-.757,-.28],[-.461,-.731,-.428],[-.412,-.74,-.555],[-.431,-.668,-.688],[-.383,-.648,-.906],[-.191,-.751,-.926],[-.234,-.786,-.719],[-.191,-.834,-.591],[-.192,-.884,-.381],[-.23,-.891,-.248],[-.351,-.838,-.114],[-.009,-.904,.084],[.001,-.951,-.107],[.015,-.94,-.228],[.053,-.905,-.425],[.039,-.857,-.575],[.01,-.826,-.723],[.038,-.792,-.862],[.229,-.742,-.914],[.268,-.789,-.697],[.269,-.831,-.554],[.259,-.873,-.411],[.236,-.91,-.269],[.332,-.863,-.064],[.337,-.839,.046],[.288,-.233,.678],[.462,-.527,.46],[.558,-.674,.034],[.575,-.67,-.103],[.48,-.761,-.258],[.456,-.758,-.404],[.455,-.724,-.559],[.445,-.657,-.709],[.415,-.623,-.876],[.565,-.505,-.704],[.609,-.509,-.559],[.629,-.549,-.379],[.63,-.583,-.21],[.695,-.307,-.573],[.716,-.327,-.376],[.727,-.349,-.215],[.708,-.433,-.086],[.708,-.389,.061],[.626,-.512,.215],[.592,-.081,.459],[.728,-.173,.184],[.738,-.128,.114],[.766,-.111,-.094],[.765,-.161,-.215],[.764,-.091,-.358],[.743,-.07,-.505],[.713,.183,-.507],[.735,.139,-.358],[.746,.087,-.206],[.727,.162,-.021],[.723,.113,.131],[.621,.207,.316],[.22,.021,.693],[.443,.167,.531],[.62,.376,.188],[.647,.481,-.023],[.686,.366,-.186],[.685,.384,-.342],[.683,.394,-.537],[.562,.614,-.486],[.596,.593,-.358],[.587,.607,-.193],[.47,.371,.422],[.439,.579,.301],[.501,.692,.025],[.412,.812,-.162],[.292,.824,-.409],[.311,.754,-.547],[.104,.853,-.54],[.083,.893,-.416],[.071,.933,-.128],[.023,.893,.109],[.023,.8,.312],[.121,.52,.545],[-.062,.303,.641],[-.389,.374,.488],[-.464,.6,.26],[-.477,.73,.008],[-.39,.815,-.126],[-.289,.805,-.437],[-.226,.766,-.533],[-.509,.638,-.504],[-.567,.637,-.354],[-.6,.576,-.153],[-.158,.072,.692],[-.425,.159,.547],[-.614,.366,.232],[-.666,.417,-.02],[-.683,.368,-.203],[-.683,.357,-.383],[-.672,.374,-.495],[-.702,.163,-.493],[-.713,.125,-.342],[-.734,.087,-.189],[-.729,.151,-.086],[-.725,.085,.1],[-.619,.138,.354],[-.578,-.137,.474],[-.302,-.257,.666],[-.348,-.635,.426],[-.612,-.487,.225],[-.685,-.107,.295],[-.733,-.161,.084],[-.742,-.162,-.076],[-.741,-.172,-.233],[-.741,-.083,-.345],[-.7,-.123,-.538],[-.66,-.335,-.558],[-.7,-.322,-.357],[-.711,-.347,-.204],[-.692,-.391,-.054],[-.675,-.424,.046],[-.602,-.588,-.275],[-.595,-.571,-.351],[-.562,-.537,-.608],[-.542,-.524,-.723]],eeg8:[[-.681,.254,-.595],[-.723,.051,-.324],[-.66,-.277,-.613],[-.712,-.298,.069],[-.637,-.521,-.286],[.745,.065,-.34],[.74,-.251,.043],[.066,-.314,.721]]},Yf={scalp:Xf,montages:qf},Gr=Yf,ii=[{key:"chisco",name:"Chisco",color:"#c084fc",channels:"122 EEG channels",detail:"Chinese sentences, read then imagined"},{key:"karaone",name:"KaraOne",color:"#fb7185",channels:"64 EEG channels",detail:"Phonemic prompts and words"},{key:"feis",name:"FEIS",color:"#a3e635",channels:"14 channels, consumer headset",detail:"English phonemes"},{key:"tol",name:"Thinking Out Loud",color:"#67e8f9",channels:"128 EEG channels",detail:"Spanish direction words"}],kr=(i,e,t)=>new I(i,t,e),Ht=(()=>{const i=Gr.scalp,e=i.length/3,t=new Float32Array(e*3);for(let n=0;n<e;n++){const r=kr(i[n*3],i[n*3+1],i[n*3+2]);t[n*3]=r.x,t[n*3+1]=r.y,t[n*3+2]=r.z}return t})(),Kf=`
  attribute float aRand;
  attribute vec3 aStart;
  attribute vec3 aOffset;
  uniform float uSize, uPR, uTime, uAssemble, uDissolve, uRef;
  varying float vAlpha;
  void main() {
    float t = clamp((uAssemble - aRand * 0.55) / 0.45, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 dir = normalize(position + vec3(1e-4));
    vec3 p = mix(aStart, position, t) + aOffset;
    p += dir * 0.006 * sin(uTime * 1.1 + aRand * 60.0);
    float dz = smoothstep(aRand * 0.7, aRand * 0.7 + 0.3, uDissolve);
    p += dir * dz * (0.15 + 0.35 * aRand);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * mix(0.6, 1.35, fract(aRand * 7.31));
    vec3 nv = normalize(normalMatrix * dir);
    float rim = pow(1.0 - abs(nv.z), 1.5) * 0.8;
    vAlpha = (mix(0.28, 0.9, smoothstep(-0.35, 0.65, nv.z)) + rim) * t * (1.0 - dz);
  }`,Zf=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
  }`,$f=`
  attribute float aOrder;
  attribute vec3 aOffset;
  uniform float uSize, uPR, uReveal, uFade, uTime, uRef;
  varying float vAlpha;
  varying float vPop;
  void main() {
    float r = clamp((uReveal - aOrder * 0.65) / 0.35, 0.0, 1.0);
    float pop = r < 1.0 ? r * (1.0 + 0.6 * sin(r * 3.14159)) : 1.0;
    vec4 mv = modelViewMatrix * vec4(position + aOffset, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * pop;
    vec3 nv = normalize(normalMatrix * normalize(position));
    vAlpha = mix(0.12, 1.0, smoothstep(-0.25, 0.5, nv.z)) * step(0.001, r) * (1.0 - uFade);
    vPop = 0.85 + 0.15 * sin(uTime * 2.0 + aOrder * 20.0);
  }`,jf=`
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vPop;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.2, 0.1, d);
    float halo = smoothstep(0.5, 0.18, d) * 0.28 * vPop;
    vec3 c = mix(uColor, vec3(1.0), core * 0.35);
    gl_FragColor = vec4(c, (core + halo) * vAlpha);
  }`,Qs=(i,e)=>{const t=e.length/3,n=new st(new Float32Array(t*3),3).setUsage(Ro);i.setAttribute("aOffset",n);const r=new Float32Array(t);for(let s=0;s<t;s++)r[s]=.55+.9*Math.random();return{rest:e,off:n,vel:new Float32Array(t*3),mass:r}};function ri(i,e,t,n,r){const s=new m0,a=Ht.length/3,o=new Nt;o.setAttribute("position",new st(Ht,3));const l=new Float32Array(a),c=new Float32Array(a*3);for(let m=0;m<a;m++){l[m]=Math.random();const g=Math.random()*Math.PI*2,M=Math.acos(2*Math.random()-1),p=2.2+Math.random()*1.8;c[m*3]=p*Math.sin(M)*Math.cos(g),c[m*3+1]=p*Math.cos(M),c[m*3+2]=p*Math.sin(M)*Math.sin(g)}o.setAttribute("aRand",new st(l,1)),o.setAttribute("aStart",new st(c,3));const u=[Qs(o,Ht)],d=new Ft({vertexShader:Kf,fragmentShader:Zf,transparent:!0,depthWrite:!1,blending:_0,uniforms:{uRef:{value:1},uSize:{value:n},uPR:{value:t},uTime:{value:0},uAssemble:{value:1},uDissolve:{value:0},uColor:{value:new Ge("#c6cbd3")},uOpacity:{value:1}}});s.add(new Pr(o,d));const f={};for(const m of i){const g=Gr.montages[m],M=new Float32Array(g.length*3),p=new Float32Array(g.length);g.forEach((C,b)=>{const w=kr(C[0],C[1],C[2]);M[b*3]=w.x,M[b*3+1]=w.y,M[b*3+2]=w.z});const h=g.map(C=>C[1]),A=Math.min(...h),T=Math.max(...h);g.forEach((C,b)=>{p[b]=1-(C[1]-A)/(T-A+1e-6)});const E=new Nt;E.setAttribute("position",new st(M,3)),E.setAttribute("aOrder",new st(p,1)),u.push(Qs(E,M));const N=new Ft({vertexShader:$f,fragmentShader:jf,transparent:!0,depthWrite:!1,blending:_0,uniforms:{uRef:{value:1},uSize:{value:r},uPR:{value:t},uReveal:{value:0},uFade:{value:0},uTime:{value:0},uColor:{value:new Ge(e[m]||"#ffffff")}}});s.add(new Pr(E,N)),f[m]=N}return{group:s,scalp:d,elec:f,bodies:u}}function si(i,e){i.scalp.uniforms.uRef.value=e;for(const t of Object.values(i.elec))t&&(t.uniforms.uRef.value=e)}function Wr(i){try{const e=new kf({canvas:i,antialias:!1,alpha:!0,powerPreference:"low-power"});return e.setClearColor(0,0),e}catch{return null}}const Ia=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),fn=i=>(i=Ia(i),i*i*(3-2*i));function Lr(i,e,t,n,r=new I(0,.02,0)){const s=e*Math.PI/180,a=t*Math.PI/180;i.position.set(r.x+n*Math.sin(s)*Math.cos(a),r.y+n*Math.sin(a),r.z+n*Math.cos(s)*Math.cos(a)),i.lookAt(r)}function id(){const i=document.getElementById("hero-canvas"),e=document.getElementById("hero-caption");if(!i)return;const t=Wr(i);if(!t){i.closest(".hero")?.classList.add("no-gl");return}const n=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(n);const r=new Vr,s=new gt(28,1,.1,50),a=Object.fromEntries(ii.map(T=>[T.key,T.color])),o=["tol","chisco","karaone","feis"],l=ri(o,a,n,2.8,12.5);si(l,5.4),r.add(l.group);const c=()=>{const T=i.getBoundingClientRect();t.setSize(T.width,T.height,!1),s.aspect=T.width/Math.max(1,T.height),s.updateProjectionMatrix()};c(),new ResizeObserver(c).observe(i);const u=Jf(l,s,i),d=1.4,f=2.4,m=.55,g=.35,M=T=>{const E=ii.find(N=>N.key===T);return`${E.name} · ${E.channels}`};let p=-1;const h=(T,E)=>{e&&(e.classList.add("out"),window.setTimeout(()=>{e.textContent=T,e.style.color=E,e.classList.remove("out")},180))},A=T=>{l.scalp.uniforms.uTime.value=T,l.scalp.uniforms.uAssemble.value=fn(T/d)*1;const E=T-d*.8,N=E<0?-1:Math.floor(E/f),C=E-N*f;if(o.forEach((S,v)=>{const R=l.elec[S];R.uniforms.uTime.value=T;const H=N>=0&&N%o.length===v;R.uniforms.uReveal.value=H?fn(C/m):0,R.uniforms.uFade.value=H?fn((C-(f-g))/g):1}),N!==p&&N>=0){const S=o[N%o.length];h(M(S),a[S]),p=N}const b=-84+14*Math.sin(T*2*Math.PI/8),w=10+5*Math.sin(T*2*Math.PI/11);Lr(s,b,w,5.4),s.updateMatrixWorld(),u.step(T),t.render(r,s)};if(Dr()){l.scalp.uniforms.uAssemble.value=1,l.elec.tol.uniforms.uReveal.value=1,l.elec.tol.uniforms.uFade.value=0,o.slice(1).forEach(T=>l.elec[T].uniforms.uFade.value=1),e&&(e.textContent=M("tol"),e.style.color=a.tol),Lr(s,-84,10,5.4),t.render(r,s),new ResizeObserver(()=>t.render(r,s)).observe(i);return}Xr(i,A)}function rd(){const i=document.getElementById("datasets-merge"),e=document.getElementById("row-canvas"),t=Array.from(document.querySelectorAll("#row-captions .rc")),n=document.getElementById("merge-after");if(!i||!e)return;const r=Wr(e);if(!r)return;const s=Dr();i.classList.remove("no-gl"),i.classList.toggle("static",s);const a=Math.min(window.devicePixelRatio||1,2);r.setPixelRatio(a);const o=new Vr,l=new gt(24,1,.1,80),c=ii.map(b=>{const w=ri([b.key],{[b.key]:b.color},a,1.9,9);return o.add(w.group),w});let u=!1,d=1,f=1,m=10;const g=[],M=()=>{const b=e.getBoundingClientRect();d=b.width,f=b.height,r.setSize(d,f,!1),l.aspect=d/Math.max(1,f),u=d<720,g.length=0,u?[[-1.2,1.95],[1.2,1.95],[-1.2,-.85],[1.2,-.85]].forEach(([O,G])=>g.push(new I(O,G,0))):[-3.9,-1.3,1.3,3.9].forEach(O=>g.push(new I(O,.6,0)));const w=l.fov*Math.PI/180,S=u?5.2:10.6,v=u?7.6:3.4,R=S/2/(Math.tan(w/2)*l.aspect),H=v/2/Math.tan(w/2);m=Math.max(R,H),l.updateProjectionMatrix()};M(),new ResizeObserver(M).observe(e);const p=()=>{const b=i.getBoundingClientRect(),w=b.height-window.innerHeight;return Ia(-b.top/Math.max(1,w))},h=b=>{const w=b.clone().project(l);return{x:(w.x*.5+.5)*d,y:(-w.y*.5+.5)*f}};let A=-1/0,T=1/0;for(let b=1;b<Ht.length;b+=3)A=Math.max(A,Ht[b]),T=Math.min(T,Ht[b]);const E=e.parentElement,N=b=>{if(s)return 1;const w=window.innerHeight,S=parseFloat(getComputedStyle(E).top)||0,v=g[b],R=h(new I(v.x,v.y+A,v.z)).y,H=h(new I(v.x,v.y+(A+T)/2,v.z)).y,O=w-R,G=Math.max(w/2-H,S),Z=e.getBoundingClientRect().top;return fn((O-Z)/Math.max(1,O-G))},C=b=>{const w=s?1:p();s&&(b=0);const S=fn((w-.2)/.35);Lr(l,0,4,m,new I(0,.1,0)),l.updateMatrixWorld();const v=c.map((R,H)=>N(H));if(c.forEach((R,H)=>{const O=g[H],G=new I(0,u?1.1:.6,0);R.group.position.lerpVectors(O,G,S);const Z=1+S*(u?.75:.45);R.group.scale.setScalar(Z),si(R,m*Z),R.group.rotation.y=(-.95+.2*Math.sin(b*.35+H*.8)+w*.5)*(1-S)+S*(-1.1+.25*Math.sin(b*.3)),R.group.rotation.x=.12,R.scalp.uniforms.uTime.value=b,R.scalp.uniforms.uAssemble.value=v[H],R.scalp.uniforms.uOpacity.value=H===3?1:1-S;const W=R.elec[ii[H].key];W.uniforms.uTime.value=b,W.uniforms.uReveal.value=fn((v[H]-.45)/.55),W.uniforms.uFade.value=0}),r.render(o,l),t.forEach((R,H)=>{const O=c[H].group.position.clone().add(new I(0,-1.05*c[H].group.scale.x,0)),G=h(O);s||(R.style.transform=`translate(${G.x}px, ${G.y}px) translate(-50%, 0)`,R.style.opacity=String(v[H]*(1-fn(S*2.2))))}),n&&!s){const R=fn((w-.55)/.15);n.style.opacity=String(R),n.style.transform=`translateY(${(1-R)*16}px)`}};if(s){C(0),new ResizeObserver(()=>C(0)).observe(e);return}Xr(e,C)}function Jf(i,e,t){const u={x:0,y:0,px:0,py:0,vx:0,vy:0,on:!1,burst:!1},d=h=>{const A=t.getBoundingClientRect();return[h.clientX-A.left,h.clientY-A.top]};window.addEventListener("pointermove",h=>{[u.x,u.y]=d(h),u.on||(u.px=u.x,u.py=u.y),u.on=!0}),t.addEventListener("pointerdown",h=>{[u.x,u.y]=d(h),u.burst=!0,u.on=!0});const f=()=>{u.on=!1};document.documentElement.addEventListener("pointerleave",f),window.addEventListener("pointerup",h=>{h.pointerType!=="mouse"&&f()}),window.addEventListener("pointercancel",f),t.style.cursor="crosshair";const m=new nt;let g=0,M=!0;return{step:h=>{const A=g?Math.min(3,Math.max(.25,(h-g)*60)):1;g=h;const T=t.getBoundingClientRect(),E=T.width,N=T.height;u.vx+=((u.x-u.px)/A-u.vx)*.5,u.vy+=((u.y-u.py)/A-u.vy)*.5,u.px=u.x,u.py=u.y;const C=u.on&&u.x>-58&&u.y>-58&&u.x<E+58&&u.y<N+58,b=u.burst;if(u.burst=!1,M&&!C&&!b)return;m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const w=m.elements,S=e.matrixWorld.elements,v=S[0],R=S[1],H=S[2],O=S[4],G=S[5],Z=S[6],W=N/(2*Math.tan(e.fov*Math.PI/360)),J=.012*A,V=Math.pow(.87,A);let re=0;for(const se of i.bodies){const me=se.rest,ye=se.off.array,De=se.vel,X=me.length/3;for(let j=0;j<X;j++){const ee=j*3,ne=me[ee]+ye[ee],Ee=me[ee+1]+ye[ee+1],Ae=me[ee+2]+ye[ee+2];let be=0,ke=0;if(C||b){const Oe=w[0]*ne+w[4]*Ee+w[8]*Ae+w[12],et=w[1]*ne+w[5]*Ee+w[9]*Ae+w[13],L=w[3]*ne+w[7]*Ee+w[11]*Ae+w[15],dt=(Oe/L*.5+.5)*E,Fe=(-et/L*.5+.5)*N,Ne=dt-u.x,Se=Fe-u.y,We=Ne*Ne+Se*Se;if(C&&We<58*58){const pe=Math.sqrt(We)+.001,y=1-pe/58;be+=Ne/pe*y*3*A+u.vx*y*.12,ke+=Se/pe*y*3*A+u.vy*y*.12}if(b&&We<180*180){const pe=Math.sqrt(We)+.001,y=1-pe/180;be+=Ne/pe*y*18,ke+=Se/pe*y*18}if(be||ke){const pe=L/W/se.mass[j];be*=pe,ke*=pe}}De[ee]+=v*be-O*ke-ye[ee]*J,De[ee+1]+=R*be-G*ke-ye[ee+1]*J,De[ee+2]+=H*be-Z*ke-ye[ee+2]*J,De[ee]*=V,De[ee+1]*=V,De[ee+2]*=V,ye[ee]+=De[ee]*A,ye[ee+1]+=De[ee+1]*A,ye[ee+2]+=De[ee+2]*A,re+=Math.abs(ye[ee])+Math.abs(ye[ee+1])+Math.abs(ye[ee+2])+Math.abs(De[ee])+Math.abs(De[ee+1])+Math.abs(De[ee+2])}se.off.needsUpdate=!0}if(M=!C&&re<.001,M)for(const se of i.bodies)se.off.array.fill(0),se.vel.fill(0),se.off.needsUpdate=!0}}}function Xr(i,e){let t=0,n=!1,r=performance.now(),s=0,a=0;const o=d=>{e((d-r-s)/1e3),t=requestAnimationFrame(o)},l=()=>{n||(n=!0,a&&(s+=performance.now()-a),t=requestAnimationFrame(o))},c=()=>{n&&(n=!1,a=performance.now(),cancelAnimationFrame(t))};let u=!1;new IntersectionObserver(d=>{for(const f of d)u=f.isIntersecting,(u&&!document.hidden?l:c)()}).observe(i),document.addEventListener("visibilitychange",()=>document.hidden||!u?c():l()),e(0)}const Qf=`
  attribute vec2 aUV;
  attribute float aPhase;
  uniform float uSize, uPR, uTime, uRef, uMode;
  varying float vI;
  varying float vFace;
  // speech-like bursts: on for ~1 s, off for ~0.6 s
  float burst(float t) { float s = sin(t * 3.9); return smoothstep(0.0, 0.5, s) * smoothstep(0.0, 0.25, sin(t * 1.3 + 0.6) + 0.4); }
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float i;
    if (uMode < 0.5) {
      // implanted grid: strong, local, structured activity that travels across the array
      float w = 0.5 + 0.5 * sin(9.0 * dot(aUV, vec2(0.8, 0.6)) - uTime * 7.0 + aPhase * 0.6);
      float spot = exp(-dot(aUV - vec2(0.15 * sin(uTime * 0.9), 0.15 * cos(uTime * 1.1)), aUV - vec2(0.15 * sin(uTime * 0.9), 0.15 * cos(uTime * 1.1))) * 4.0);
      i = 0.1 + 0.9 * burst(uTime) * w * (0.35 + 0.65 * spot);
    } else {
      // scalp electrodes: weak, noisy, smeared; the same bursts arrive only as a faint wash
      float n = 0.5 + 0.5 * sin(uTime * 11.0 + aPhase * 17.0) * sin(uTime * 7.3 + aPhase * 5.0);
      i = 0.18 + 0.2 * n + 0.16 * burst(uTime - 0.05);
    }
    vI = i;
    vec3 nv = normalize(normalMatrix * normalize(position));
    vFace = mix(0.25, 1.0, smoothstep(-0.3, 0.5, nv.z));
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * (uMode < 0.5 ? 0.55 + 0.75 * i : 1.0);
  }`,ed=`
  uniform vec3 uColor;
  uniform float uMode;
  varying float vI;
  varying float vFace;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    if (uMode < 0.5) {
      float core = smoothstep(0.3, 0.12, d);
      float halo = smoothstep(0.5, 0.2, d) * 0.5 * vI;
      vec3 c = mix(uColor, vec3(1.0), core * vI * 0.55);
      gl_FragColor = vec4(c, (core * (0.55 + 0.45 * vI) + halo) * vFace);
    } else {
      // electrode cup: a ring with a dim fill that flickers
      float ring = smoothstep(0.5, 0.42, d) * smoothstep(0.26, 0.34, d);
      float fill = smoothstep(0.32, 0.2, d) * vI;
      gl_FragColor = vec4(uColor, (ring * 0.75 + fill) * vFace);
    }
  }`;function ea(i,e,t,n,r,s){const a=i.length/3,o=new Nt,l=new Float32Array(a);for(let u=0;u<a;u++)l[u]=Math.random()*6.283;o.setAttribute("position",new st(i,3)),o.setAttribute("aUV",new st(e,2)),o.setAttribute("aPhase",new st(l,1));const c=new Ft({vertexShader:Qf,fragmentShader:ed,transparent:!0,depthWrite:!1,blending:_0,uniforms:{uSize:{value:n},uPR:{value:s},uTime:{value:0},uRef:{value:1},uMode:{value:r},uColor:{value:new Ge(t)}}});return new Pr(o,c)}function td(i){let e=0,t=0;for(let n=0;n<Ht.length;n+=3){const r=new I(Ht[n],Ht[n+1],Ht[n+2]),s=r.length();r.dot(i)/s>.985&&(e+=s,t++)}return t?e/t:.8}function sd(){const i=document.getElementById("bg-canvas");if(!i)return;const e=Wr(i);if(!e)return;i.closest(".sc-viz")?.classList.add("gl");const t=Math.min(window.devicePixelRatio||1,2);e.setPixelRatio(t);const n=new Vr,r=new gt(26,4/3,.1,50),s=new I(-1,.03,.4).normalize(),a=new I().crossVectors(s,new I(0,1,0)).normalize(),o=new I().crossVectors(a,s).normalize(),l=10,c=.072,u=new Float32Array(l*l*3),d=new Float32Array(l*l*2);for(let w=0;w<l;w++)for(let S=0;S<l;S++){const v=w*l+S,R=(w-(l-1)/2)*c,H=(S-(l-1)/2)*c,O=s.clone().addScaledVector(a,R).addScaledVector(o,H).normalize(),G=O.multiplyScalar(td(O)*.97);u.set([G.x,G.y,G.z],v*3),d.set([w/(l-1)*2-1,S/(l-1)*2-1],v*2)}const f=Gr.montages.karaone,m=new Float32Array(f.length*3),g=new Float32Array(f.length*2);f.forEach((w,S)=>{const v=kr(w[0],w[1],w[2]);m.set([v.x,v.y,v.z],S*3)});const M=ri([],{},t,2,0),p=ri([],{},t,2,0),h=ea(u,d,"#2fd1ac",6.5,0,t),A=ea(m,g,"#2fd1ac",9,1,t);M.group.add(h),p.group.add(A);const T=1.32,E=Math.PI/2-.28;M.group.position.set(-T,0,0),p.group.position.set(T,0,0),M.group.rotation.y=E,p.group.rotation.y=E,M.scalp.uniforms.uOpacity.value=.5,p.scalp.uniforms.uOpacity.value=.5,n.add(M.group,p.group);const N=[h.material,A.material],C=()=>{const w=i.getBoundingClientRect();e.setSize(w.width,w.height,!1),r.aspect=w.width/Math.max(1,w.height);const S=r.fov*Math.PI/180,v=Math.max(5/2/(Math.tan(S/2)*r.aspect),3.6/2/Math.tan(S/2));r.position.set(0,-.71,v),r.lookAt(0,-.71,0),r.updateProjectionMatrix(),si(M,v),si(p,v),N.forEach(R=>R.uniforms.uRef.value=v)};C(),new ResizeObserver(C).observe(i);const b=w=>{M.scalp.uniforms.uTime.value=w,p.scalp.uniforms.uTime.value=w,N.forEach(S=>S.uniforms.uTime.value=w),e.render(n,r)};if(Dr()){b(.5),new ResizeObserver(()=>b(.5)).observe(i);return}Xr(i,b)}export{ii as DATASETS,sd as initBackgroundHeads,rd as initDatasetRow,id as initHeroHead};
