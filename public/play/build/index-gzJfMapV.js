(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ka="170",Yu=0,Ic=1,Zu=2,Ah=1,Ch=2,An=3,Ln=0,qe=1,se=2,qn=0,Zi=1,In=2,Dc=3,Uc=4,$u=5,ci=100,ju=101,Ku=102,Ju=103,Qu=104,td=200,ed=201,nd=202,id=203,ta=204,ea=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,hd=212,ud=213,dd=214,na=0,ia=1,sa=2,Ji=3,ra=4,oa=5,aa=6,ca=7,Ja=0,fd=1,pd=2,Yn=0,md=1,gd=2,_d=3,Rh=4,vd=5,xd=6,yd=7,Ph=300,Qi=301,ts=302,la=303,ha=304,Hr=306,$n=1e3,ui=1001,ua=1002,Qe=1003,Md=1004,qs=1005,fn=1006,Jr=1007,Wn=1008,Dn=1009,Lh=1010,Ih=1011,Ds=1012,Qa=1013,fi=1014,vn=1015,Hs=1016,tc=1017,ec=1018,es=1020,Dh=35902,Uh=1021,Nh=1022,rn=1023,Oh=1024,Fh=1025,$i=1026,ns=1027,nc=1028,ic=1029,zh=1030,sc=1031,rc=1033,br=33776,Er=33777,Tr=33778,Ar=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,_a=37492,va=37496,xa=37808,ya=37809,Ma=37810,Sa=37811,wa=37812,ba=37813,Ea=37814,Ta=37815,Aa=37816,Ca=37817,Ra=37818,Pa=37819,La=37820,Ia=37821,Cr=36492,Da=36494,Ua=36495,kh=36283,Na=36284,Oa=36285,Fa=36286,Sd=3200,wd=3201,oc=0,bd=1,Cn="",Ce="srgb",cs="srgb-linear",Wr="linear",fe="srgb",bi=7680,Nc=519,Ed=512,Td=513,Ad=514,Bh=515,Cd=516,Rd=517,Pd=518,Ld=519,Oc=35044,Fc="300 es",Rn=2e3,Ir=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zc=1234567;const Cs=Math.PI/180,Us=180/Math.PI;function xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function ac(i,t){return(i%t+t)%t}function Id(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dd(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function Ud(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function Nd(i,t=1){return t-Math.abs(ac(i,t*2)-t)}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kd(i,t){return i+Math.random()*(t-i)}function Bd(i){return i*(.5-Math.random())}function Gd(i){i!==void 0&&(zc=i);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vd(i){return i*Cs}function Hd(i){return i*Us}function Wd(i){return(i&i-1)===0&&i!==0}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zn={DEG2RAD:Cs,RAD2DEG:Us,generateUUID:xi,clamp:Ue,euclideanModulo:ac,mapLinear:Id,inverseLerp:Dd,lerp:Rs,damp:Ud,pingpong:Nd,smoothstep:Od,smootherstep:Fd,randInt:zd,randFloat:kd,randFloatSpread:Bd,seededRandom:Gd,degToRad:Vd,radToDeg:Hd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:We,denormalize:Wi};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],y=s[7],C=s[2],S=s[5],b=s[8];return r[0]=o*_+a*v+c*C,r[3]=o*p+a*x+c*S,r[6]=o*m+a*y+c*b,r[1]=l*_+h*v+u*C,r[4]=l*p+h*x+u*S,r[7]=l*m+h*y+u*b,r[2]=d*_+f*v+g*C,r[5]=d*p+f*x+g*S,r[8]=d*m+f*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new Zt;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){const i=Ns("canvas");return i.style.display="block",i}const kc={};function bs(i){i in kc||(kc[i]=!0,console.warn(i))}function $d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?Wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Bc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Vc=[.3127,.329],Hc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[cs]:{primaries:Bc,whitePoint:Vc,transfer:Wr,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Bc,whitePoint:Vc,transfer:fe,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let Ei;class Jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=Ns("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qd=0;class Vh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(to(s[o].image)):r.push(to(s[o]))}else r=to(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tf=0;class Fe extends ls{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ui,s=ui,r=fn,o=Wn,a=rn,c=Dn,l=Fe.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=xi(),this.name="",this.source=new Vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ph;Fe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(f+1)/2,C=(m+1)/2,S=(h+d)/4,b=(u+_)/4,T=(g+p)/4;return x>y&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=b/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=b/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ef extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends ef{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ye{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const C=Math.sqrt(x),S=Math.atan2(C,m*v);p=Math.sin(p*S)/C,a=Math.sin(a*S)/C}const y=a*v;if(c=c*p+d*y,l=l*p+f*y,h=h*p+g*y,u=u*p+_*y,p===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new A,Xc=new ye;class yi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),Zs.subVectors(this.max,gs),Ti.subVectors(t.a,gs),Ai.subVectors(t.b,gs),Ci.subVectors(t.c,gs),Fn.subVectors(Ai,Ti),zn.subVectors(Ci,Ai),Qn.subVectors(Ti,Ci);let e=[0,-Fn.z,Fn.y,0,-zn.z,zn.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,zn.z,0,-zn.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-zn.y,zn.x,0,-Qn.y,Qn.x,0];return!no(e,Ti,Ai,Ci,Zs)||(e=[1,0,0,0,1,0,0,0,1],!no(e,Ti,Ai,Ci,Zs))?!1:($s.crossVectors(Fn,zn),e=[$s.x,$s.y,$s.z],no(e,Ti,Ai,Ci,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new A,new A,new A,new A,new A,new A,new A,new A],cn=new A,Ys=new yi,Ti=new A,Ai=new A,Ci=new A,Fn=new A,zn=new A,Qn=new A,gs=new A,Zs=new A,$s=new A,ti=new A;function no(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ti.fromArray(i,r);const a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=t.dot(ti),l=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sf=new yi,_s=new A,io=new A;class hs{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(io)),this.expandByPoint(_s.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new A,so=new A,js=new A,kn=new A,ro=new A,Ks=new A,oo=new A;class cc{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(so);const r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=kn.dot(this.direction),c=-kn.dot(js),l=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(so).addScaledVector(js,d),f}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){ro.subVectors(e,t),Ks.subVectors(n,t),oo.crossVectors(ro,Ks);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const c=a*this.direction.dot(Ks.crossVectors(kn,Ks));if(c<0)return null;const l=a*this.direction.dot(ro.cross(kn));if(l<0||c+l>o)return null;const h=-a*kn.dot(oo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rf,t,of)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Bn.crossVectors(n,je),Bn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Bn.crossVectors(n,je)),Bn.normalize(),Js.crossVectors(je,Bn),s[0]=Bn.x,s[4]=Js.x,s[8]=je.x,s[1]=Bn.y,s[5]=Js.y,s[9]=je.y,s[2]=Bn.z,s[6]=Js.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],y=n[11],C=n[15],S=s[0],b=s[4],T=s[8],w=s[12],M=s[1],L=s[5],N=s[9],O=s[13],D=s[2],k=s[6],F=s[10],H=s[14],U=s[3],W=s[7],tt=s[11],at=s[15];return r[0]=o*S+a*M+c*D+l*U,r[4]=o*b+a*L+c*k+l*W,r[8]=o*T+a*N+c*F+l*tt,r[12]=o*w+a*O+c*H+l*at,r[1]=h*S+u*M+d*D+f*U,r[5]=h*b+u*L+d*k+f*W,r[9]=h*T+u*N+d*F+f*tt,r[13]=h*w+u*O+d*H+f*at,r[2]=g*S+_*M+p*D+m*U,r[6]=g*b+_*L+p*k+m*W,r[10]=g*T+_*N+p*F+m*tt,r[14]=g*w+_*O+p*H+m*at,r[3]=v*S+x*M+y*D+C*U,r[7]=v*b+x*L+y*k+C*W,r[11]=v*T+x*N+y*F+C*tt,r[15]=v*w+x*O+y*H+C*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,x=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,C=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,S=e*v+n*x+s*y+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return t[0]=v*b,t[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*b,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*b,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*b,t[4]=x*b,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*b,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*b,t[8]=y*b,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*m-e*u*m)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=C*b,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*p+e*u*p)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=c*l,x=c*h,y=c*u,C=n.x,S=n.y,b=n.z;return s[0]=(1-(_+m))*C,s[1]=(f+y)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+x)*b,s[9]=(p-v)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const l=1/r,h=1/o,u=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ir)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h;let g,_;if(a===Rn)g=(o+r)*u,_=-2*u;else if(a===Ir)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new A,ln=new Xt,rf=new A(0,0,0),of=new A(1,1,1),Bn=new A,Js=new A,je=new A,qc=new Xt,Yc=new ye;class Pe{constructor(t=0,e=0,n=0,s=Pe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pe.DEFAULT_ORDER="XYZ";class lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let af=0;const Zc=new A,Pi=new ye,bn=new Xt,Qs=new A,vs=new A,cf=new A,lf=new ye,$c=new A(1,0,0),jc=new A(0,1,0),Kc=new A(0,0,1),Jc={type:"added"},hf={type:"removed"},Li={type:"childadded",child:null},ao={type:"childremoved",child:null};class Re extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new A,e=new Pe,n=new ye,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Zt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(vs,Qs,this.up):bn.lookAt(Qs,vs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(bn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hf),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Re.DEFAULT_UP=new A(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new A,En=new A,co=new A,Tn=new A,Ii=new A,Di=new A,Qc=new A,lo=new A,ho=new A,uo=new A,fo=new ue,po=new ue,mo=new ue;class sn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),En.subVectors(n,e),co.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(En),c=hn.dot(co),l=En.dot(En),h=En.dot(co),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),En.subVectors(t,e),hn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),hn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ii.subVectors(s,n),Di.subVectors(r,n),lo.subVectors(t,n);const c=Ii.dot(lo),l=Di.dot(lo);if(c<=0&&l<=0)return e.copy(n);ho.subVectors(t,s);const h=Ii.dot(ho),u=Di.dot(ho);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ii,o);uo.subVectors(t,r);const f=Ii.dot(uo),g=Di.dot(uo);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Di,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Qc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Qc,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Ii,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=ac(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=go(o,r,t+1/3),this.g=go(o,r,t),this.b=go(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ue(Be.r*255,0,255))*65536+Math.round(Ue(Be.g*255,0,255))*256+Math.round(Ue(Be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ce){ee.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(tr);const n=Rs(Gn.h,tr.h,e),s=Rs(Gn.s,tr.s,e),r=Rs(Gn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new gt;gt.NAMES=Wh;let uf=0;class Mi extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=xi(),this.name="",this.blending=Zi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new A,er=new ct;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}}class Xh extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qh extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rt extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let df=0;const nn=new Xt,_o=new Re,Ui=new A,Ke=new yi,xs=new yi,De=new A;class te extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?qh:Xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Ke.min,xs.min),Ke.expandByPoint(De),De.addVectors(Ke.max,xs.max),Ke.expandByPoint(De)):(Ke.expandByPoint(xs.min),Ke.expandByPoint(xs.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(Ui.fromBufferAttribute(t,l),De.add(Ui)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new A,c[T]=new A;const l=new A,h=new A,u=new A,d=new ct,f=new ct,g=new ct,_=new A,p=new A;function m(T,w,M){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[T].add(_),a[w].add(_),a[M].add(_),c[T].add(p),c[w].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,w=v.length;T<w;++T){const M=v[T],L=M.start,N=M.count;for(let O=L,D=L+N;O<D;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new A,y=new A,C=new A,S=new A;function b(T){C.fromBufferAttribute(s,T),S.copy(C);const w=a[T];x.copy(w),x.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(S,w);const L=y.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,L)}for(let T=0,w=v.length;T<w;++T){const M=v[T],L=M.start,N=M.count;for(let O=L,D=L+N;O<D;O+=3)b(t.getX(O+0)),b(t.getX(O+1)),b(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new te,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new Xt,ei=new cc,nr=new hs,el=new A,ir=new A,sr=new A,rr=new A,vo=new A,or=new A,nl=new A,ar=new A;class pt extends Re{constructor(t=new te,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(vo.fromBufferAttribute(u,t),o?or.addScaledVector(vo,h):or.addScaledVector(vo.sub(e),h))}e.add(or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(nr.containsPoint(ei.origin)===!1&&(ei.intersectSphere(nr,el)===null||ei.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(r).invert(),ei.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,C=x;y<C;y+=3){const S=a.getX(y),b=a.getX(y+1),T=a.getX(y+2);s=cr(this,m,t,n,l,h,u,S,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);s=cr(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,C=x;y<C;y+=3){const S=y,b=y+1,T=y+2;s=cr(this,m,t,n,l,h,u,S,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=p,x=p+1,y=p+2;s=cr(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ff(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ln,a),c===null)return null;ar.copy(a),ar.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ar);return l<e.near||l>e.far?null:{distance:l,point:ar.clone(),object:i}}function cr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ir),i.getVertexPosition(c,sr),i.getVertexPosition(l,rr);const h=ff(i,t,e,n,ir,sr,rr,nl);if(h){const u=new A;sn.getBarycoord(nl,ir,sr,rr,u),s&&(h.uv=sn.getInterpolatedAttribute(s,a,c,l,u,new ct)),r&&(h.uv1=sn.getInterpolatedAttribute(r,a,c,l,u,new ct)),o&&(h.normal=sn.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new A,materialIndex:0};sn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class Ee extends te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function g(_,p,m,v,x,y,C,S,b,T,w){const M=y/b,L=C/T,N=y/2,O=C/2,D=S/2,k=b+1,F=T+1;let H=0,U=0;const W=new A;for(let tt=0;tt<F;tt++){const at=tt*L-O;for(let _t=0;_t<k;_t++){const Nt=_t*M-N;W[_]=Nt*v,W[p]=at*x,W[m]=D,l.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/b),u.push(1-tt/T),H+=1}}for(let tt=0;tt<T;tt++)for(let at=0;at<b;at++){const _t=d+at+k*tt,Nt=d+at+k*(tt+1),Y=d+(at+1)+k*(tt+1),Z=d+(at+1)+k*tt;c.push(_t,Nt,Z),c.push(Nt,Y,Z),U+=6}a.addGroup(f,U,w),f+=U,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=is(i[e]);for(const s in n)t[s]=n[s]}return t}function pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const mf={clone:is,merge:Xe};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zh extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new A,il=new ct,sl=new ct;class Je extends Zh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Oi=1;class vf extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Ni,Oi,t,e);s.layers=this.layers,this.add(s);const r=new Je(Ni,Oi,t,e);r.layers=this.layers,this.add(r);const o=new Je(Ni,Oi,t,e);o.layers=this.layers,this.add(o);const a=new Je(Ni,Oi,t,e);a.layers=this.layers,this.add(a);const c=new Je(Ni,Oi,t,e);c.layers=this.layers,this.add(c);const l=new Je(Ni,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $h extends Fe{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xf extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:qn});r.uniforms.tEquirect.value=e;const o=new pt(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=fn),new vf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const xo=new A,yf=new A,Mf=new Zt;class oi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xo.subVectors(n,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new hs,lr=new A;class hc{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,p-f,y-m).normalize(),n[1].setComponents(c+r,d+l,p+f,y+m).normalize(),n[2].setComponents(c+o,d+h,p+g,y+v).normalize(),n[3].setComponents(c-o,d-h,p-g,y-v).normalize(),n[4].setComponents(c-a,d-u,p-_,y-x).normalize(),e===Rn)n[5].setComponents(c+a,d+u,p+_,y+x).normalize();else if(e===Ir)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class pn extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const v=m*d-o;for(let x=0;x<l;x++){const y=x*u-r;g.push(y,-v,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const x=v+l*m,y=v+l*(m+1),C=v+1+l*(m+1),S=v+1+l*m;f.push(x,y,S),f.push(y,C,S)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,Sp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,jm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:wf,alphahash_pars_fragment:bf,alphamap_fragment:Ef,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Cf,aomap_fragment:Rf,aomap_pars_fragment:Pf,batching_pars_vertex:Lf,batching_vertex:If,begin_vertex:Df,beginnormal_vertex:Uf,bsdfs:Nf,iridescence_fragment:Of,bumpmap_pars_fragment:Ff,clipping_planes_fragment:zf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Gf,color_fragment:Vf,color_pars_fragment:Hf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:$f,displacementmap_vertex:jf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:Qf,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:ap,fog_fragment:cp,fog_pars_fragment:lp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:_p,lights_phong_fragment:vp,lights_phong_pars_fragment:xp,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:wp,lights_fragment_end:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Cp,map_fragment:Rp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Up,morphinstance_vertex:Np,morphcolor_vertex:Op,morphnormal_vertex:Fp,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Bp,normal_fragment_maps:Gp,normal_pars_fragment:Vp,normal_pars_vertex:Hp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:$p,opaque_fragment:jp,packing:Kp,premultiplied_alpha_fragment:Jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:cm,skinning_pars_vertex:lm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:vm,uv_pars_vertex:xm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:wm,backgroundCube_vert:bm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:Am,depth_vert:Cm,depth_frag:Rm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Im,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Nm,meshbasic_vert:Om,meshbasic_frag:Fm,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Bm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Hm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:$m,points_vert:jm,points_frag:Km,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},yt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},_n={basic:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Xe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Xe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Xe([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Xe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Xe([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Xe([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Xe([yt.common,yt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Xe([yt.lights,yt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};_n.physical={uniforms:Xe([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const hr={r:0,b:0,g:0},ii=new Pe,n0=new Xt;function i0(i,t,e,n,s,r,o){const a=new gt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const y=g(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===Hr)?(h===void 0&&(h=new pt(new Ee(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:is(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(x.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(ii)),h.material.toneMapped=ee.getTransfer(y.colorSpace)!==fe,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new pn(2,2),new Un({name:"BackgroundMaterial",uniforms:is(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(hr,Yh(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p}}function s0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,L,N,O,D){let k=!1;const F=u(O,N,L);r!==F&&(r=F,l(r.object)),k=f(M,O,N,D),k&&g(M,O,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(M,L,N,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,N){const O=N.wireframe===!0;let D=n[M.id];D===void 0&&(D={},n[M.id]=D);let k=D[L.id];k===void 0&&(k={},D[L.id]=k);let F=k[O];return F===void 0&&(F=d(c()),k[O]=F),F}function d(M){const L=[],N=[],O=[];for(let D=0;D<e;D++)L[D]=0,N[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,L,N,O){const D=r.attributes,k=L.attributes;let F=0;const H=N.getAttributes();for(const U in H)if(H[U].location>=0){const tt=D[U];let at=k[U];if(at===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function g(M,L,N,O){const D={},k=L.attributes;let F=0;const H=N.getAttributes();for(const U in H)if(H[U].location>=0){let tt=k[U];tt===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));const at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),D[U]=at,F++}r.attributes=D,r.attributesNum=F,r.index=O}function _(){const M=r.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){const N=r.newAttributes,O=r.enabledAttributes,D=r.attributeDivisors;N[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),D[M]!==L&&(i.vertexAttribDivisor(M,L),D[M]=L)}function v(){const M=r.newAttributes,L=r.enabledAttributes;for(let N=0,O=L.length;N<O;N++)L[N]!==M[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function x(M,L,N,O,D,k,F){F===!0?i.vertexAttribIPointer(M,L,N,D,k):i.vertexAttribPointer(M,L,N,O,D,k)}function y(M,L,N,O){_();const D=O.attributes,k=N.getAttributes(),F=L.defaultAttributeValues;for(const H in k){const U=k[H];if(U.location>=0){let W=D[H];if(W===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const tt=W.normalized,at=W.itemSize,_t=t.get(W);if(_t===void 0)continue;const Nt=_t.buffer,Y=_t.type,Z=_t.bytesPerElement,ht=Y===i.INT||Y===i.UNSIGNED_INT||W.gpuType===Qa;if(W.isInterleavedBufferAttribute){const ot=W.data,dt=ot.stride,mt=W.offset;if(ot.isInstancedInterleavedBuffer){for(let St=0;St<U.locationSize;St++)m(U.location+St,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let St=0;St<U.locationSize;St++)p(U.location+St);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let St=0;St<U.locationSize;St++)x(U.location+St,at/U.locationSize,Y,tt,dt*Z,(mt+at/U.locationSize*St)*Z,ht)}else{if(W.isInstancedBufferAttribute){for(let ot=0;ot<U.locationSize;ot++)m(U.location+ot,W.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ot=0;ot<U.locationSize;ot++)p(U.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ot=0;ot<U.locationSize;ot++)x(U.location+ot,at/U.locationSize,Y,tt,at*Z,at/U.locationSize*ot*Z,ht)}}else if(F!==void 0){const tt=F[H];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(U.location,tt);break;case 3:i.vertexAttrib3fv(U.location,tt);break;case 4:i.vertexAttrib4fv(U.location,tt);break;default:i.vertexAttrib1fv(U.location,tt)}}}}v()}function C(){T();for(const M in n){const L=n[M];for(const N in L){const O=L[N];for(const D in O)h(O[D].object),delete O[D];delete L[N]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const N in L){const O=L[N];for(const D in O)h(O[D].object),delete O[D];delete L[N]}delete n[M.id]}function b(M){for(const L in n){const N=n[L];if(N[M.id]===void 0)continue;const O=N[M.id];for(const D in O)h(O[D].object),delete O[D];delete N[M.id]}}function T(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function r0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==rn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Dn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vn&&!T)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:S}}function a0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new oi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const v=r?0:n,x=v*4;let y=m.clippingState||null;c.value=y,y=h(g,d,x,f);for(let C=0;C!==x;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function c0(i){let t=new WeakMap;function e(o,a){return a===la?o.mapping=Qi:a===ha&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===la||a===ha)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new xf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Kh extends Zh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xi=4,rl=[.125,.215,.35,.446,.526,.582],li=20,yo=new Kh,ol=new gt;let Mo=null,So=0,wo=0,bo=!1;const ai=(1+Math.sqrt(5))/2,Fi=1/ai,al=[new A(-ai,Fi,0),new A(ai,Fi,0),new A(-Fi,0,ai),new A(Fi,0,ai),new A(0,ai,-Fi),new A(0,ai,Fi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,So,wo),this._renderer.xr.enabled=bo,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Hs,format:rn,colorSpace:cs,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l0(r)),this._blurMaterial=h0(r,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,s){const a=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ol),h.toneMapping=Yn,h.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new pt(new Ee,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(ol),_=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;ur(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ur(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=al[(s-r-1)%al.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):li;p>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${li}`);const m=[];let v=0;for(let b=0;b<li;++b){const T=b/_,w=Math.exp(-T*T/2);m.push(w),b===0?v+=w:b<p&&(v+=2*w)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[s],C=3*y*(s>x-Xi?s-x+Xi:0),S=4*(this._cubeSize-y);ur(e,C,S,3*y,2*y),c.setRenderTarget(e),c.render(u,yo)}}function l0(i){const t=[],e=[],n=[];let s=i;const r=i-Xi+1+rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Xi?c=rl[o-i+Xi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*f),x=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let S=0;S<f;S++){const b=S%3*2/3-1,T=S>2?0:-1,w=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];v.set(w,_*g*S),x.set(d,p*g*S);const M=[S,S,S,S,S,S];y.set(M,m*g*S)}const C=new te;C.setAttribute("position",new Oe(v,_)),C.setAttribute("uv",new Oe(x,p)),C.setAttribute("faceIndex",new Oe(y,m)),t.push(C),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h0(i,t,e){const n=new Float32Array(li),s=new A(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ll(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function hl(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function u0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===la||c===ha,h=c===Qi||c===ts;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new za(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new za(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function d0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){const C=v[x+0],S=v[x+1],b=v[x+2];d.push(C,S,S,b,b,C)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const C=x+0,S=x+1,b=x+2;d.push(C,S,S,b,b,C)}}else return;const p=new(Gh(d)?qh:Xh)(d,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*_[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,t,e){const n=new WeakMap,s=new ue;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),p===!0&&(y=3);let C=a.attributes.position.count*y,S=1;C>t.maxTextureSize&&(S=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const b=new Float32Array(C*S*4*u),T=new Hh(b,C,S,u);T.type=vn,T.needsUpdate=!0;const w=y*4;for(let L=0;L<u;L++){const N=m[L],O=v[L],D=x[L],k=C*S*4*L;for(let F=0;F<N.count;F++){const H=F*w;g===!0&&(s.fromBufferAttribute(N,F),b[k+H+0]=s.x,b[k+H+1]=s.y,b[k+H+2]=s.z,b[k+H+3]=0),_===!0&&(s.fromBufferAttribute(O,F),b[k+H+4]=s.x,b[k+H+5]=s.y,b[k+H+6]=s.z,b[k+H+7]=0),p===!0&&(s.fromBufferAttribute(D,F),b[k+H+8]=s.x,b[k+H+9]=s.y,b[k+H+10]=s.z,b[k+H+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new ct(C,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Jh extends Fe{constructor(t,e,n,s,r,o,a,c,l,h=$i){if(h!==$i&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=fi),n===void 0&&h===ns&&(n=es),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qh=new Fe,ul=new Jh(1,1),tu=new Hh,eu=new nf,nu=new $h,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function S0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ie(e,n)}}function w0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Ie(e,n)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Ie(e,n)}}function E0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function R0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function D0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=Bh,r=ul):r=Qh,e.setTexture2D(t||r,s)}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nu,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function F0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return b0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return P0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}function z0(i,t){i.uniform1fv(this.addr,t)}function k0(i,t){const e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){const e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function G0(i,t){const e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function V0(i,t){const e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H0(i,t){const e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W0(i,t){const e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function Y0(i,t){i.uniform3iv(this.addr,t)}function Z0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function K0(i,t){i.uniform3uiv(this.addr,t)}function J0(i,t){i.uniform4uiv(this.addr,t)}function Q0(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qh,r[o])}function tg(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eu,r[o])}function eg(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nu,r[o])}function ng(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tu,r[o])}function ig(i){switch(i){case 5126:return z0;case 35664:return k0;case 35665:return B0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return j0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function ag(i,t,e){const n=i.name,s=n.length;for(Eo.lastIndex=0;;){const r=Eo.exec(n),o=Eo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_l(e,l===void 0?new sg(a,i,t):new rg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new og(a),_l(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ag(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cg=37297;let lg=0;function hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const xl=new Zt;function ug(i){ee._getMatrix(xl,ee.workingColorSpace,i);const t=`mat3( ${xl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hg(i.getShaderSource(t),o)}else return s}function dg(i,t){const e=ug(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case _d:e="Cineon";break;case Rh:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dr=new A;function pg(){ee.getLuminanceCoefficients(dr);const i=dr.x.toFixed(4),t=dr.y.toFixed(4),e=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function Ml(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(i){return i.replace(vg,yg)}const xg=new Map;function yg(i,t){let e=jt[t];if(e===void 0){const n=xg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(Mg,Sg)}function Sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ja:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=wg(e),l=bg(e),h=Eg(e),u=Tg(e),d=Ag(e),f=mg(e),g=gg(r),_=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(p=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=ka(o),o=Ml(o,e),o=Sl(o,e),a=ka(a),a=Ml(a,e),a=Sl(a,e),o=wl(o),a=wl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+p+o,y=v+m+a,C=vl(s,s.VERTEX_SHADER,x),S=vl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(L){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(C).trim(),D=s.getShaderInfoLog(S).trim();let k=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,S);else{const H=yl(s,C,"vertex"),U=yl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+H+`
`+U)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||D==="")&&(F=!1);F&&(L.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:p},fragmentShader:{log:D,prefix:m}})}s.deleteShader(C),s.deleteShader(S),T=new Rr(s,_),w=_g(s,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,cg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=S,this}let Rg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lg(t),e.set(t,n)),n}}class Lg{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}}function Ig(i,t,e,n,s,r,o){const a=new lc,c=new Pg,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,M,L,N,O){const D=N.fog,k=O.geometry,F=w.isMeshStandardMaterial?N.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),U=H&&H.mapping===Hr?H.image.height:null,W=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,at=tt!==void 0?tt.length:0;let _t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Nt,Y,Z,ht;if(W){const he=_n[W];Nt=he.vertexShader,Y=he.fragmentShader}else Nt=w.vertexShader,Y=w.fragmentShader,c.update(w),Z=c.getVertexShaderID(w),ht=c.getFragmentShaderID(w);const ot=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),mt=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Bt=!!w.map,Q=!!w.matcap,et=!!H,I=!!w.aoMap,xt=!!w.lightMap,nt=!!w.bumpMap,$=!!w.normalMap,it=!!w.displacementMap,Mt=!!w.emissiveMap,ft=!!w.metalnessMap,P=!!w.roughnessMap,E=w.anisotropy>0,V=w.clearcoat>0,j=w.dispersion>0,st=w.iridescence>0,J=w.sheen>0,It=w.transmission>0,vt=E&&!!w.anisotropyMap,At=V&&!!w.clearcoatMap,Kt=V&&!!w.clearcoatNormalMap,lt=V&&!!w.clearcoatRoughnessMap,Dt=st&&!!w.iridescenceMap,Gt=st&&!!w.iridescenceThicknessMap,Vt=J&&!!w.sheenColorMap,Ut=J&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,$t=!!w.specularColorMap,pe=!!w.specularIntensityMap,z=It&&!!w.transmissionMap,wt=It&&!!w.thicknessMap,K=!!w.gradientMap,rt=!!w.alphaMap,Tt=w.alphaTest>0,bt=!!w.alphaHash,qt=!!w.extensions;let we=Yn;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(we=i.toneMapping);const ze={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:Y,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:mt,instancingColor:mt&&O.instanceColor!==null,instancingMorph:mt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:cs,alphaToCoverage:!!w.alphaToCoverage,map:Bt,matcap:Q,envMap:et,envMapMode:et&&H.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:xt,bumpMap:nt,normalMap:$,displacementMap:d&&it,emissiveMap:Mt,normalMapObjectSpace:$&&w.normalMapType===bd,normalMapTangentSpace:$&&w.normalMapType===oc,metalnessMap:ft,roughnessMap:P,anisotropy:E,anisotropyMap:vt,clearcoat:V,clearcoatMap:At,clearcoatNormalMap:Kt,clearcoatRoughnessMap:lt,dispersion:j,iridescence:st,iridescenceMap:Dt,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:Vt,sheenRoughnessMap:Ut,specularMap:Qt,specularColorMap:$t,specularIntensityMap:pe,transmission:It,transmissionMap:z,thicknessMap:wt,gradientMap:K,opaque:w.transparent===!1&&w.blending===Zi&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:Tt,alphaHash:bt,combine:w.combine,mapUv:Bt&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:xt&&_(w.lightMap.channel),bumpMapUv:nt&&_(w.bumpMap.channel),normalMapUv:$&&_(w.normalMap.channel),displacementMapUv:it&&_(w.displacementMap.channel),emissiveMapUv:Mt&&_(w.emissiveMap.channel),metalnessMapUv:ft&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:vt&&_(w.anisotropyMap.channel),clearcoatMapUv:At&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(w.sheenRoughnessMap.channel),specularMapUv:Qt&&_(w.specularMap.channel),specularColorMapUv:$t&&_(w.specularColorMap.channel),specularIntensityMapUv:pe&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:wt&&_(w.thicknessMap.channel),alphaMapUv:rt&&_(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&($||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Bt||rt),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:_t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Bt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===se,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(v(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const M=g[w.type];let L;if(M){const N=_n[M];L=mf.clone(N.uniforms)}else L=w.uniforms;return L}function C(w,M){let L;for(let N=0,O=h.length;N<O;N++){const D=h[N];if(D.cacheKey===M){L=D,++L.usedTimes;break}}return L===void 0&&(L=new Cg(i,M,w,r),h.push(L)),L}function S(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function b(w){c.remove(w)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:T}}function Dg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(d||El),s.length>1&&s.sort(d||El)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ng(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tl,i.set(n,[o])):s>=r.length?(o=new Tl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new gt};break;case"SpotLight":e={position:new A,direction:new A,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zg=0;function kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){const t=new Og,e=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const s=new A,r=new Xt,o=new Xt;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,x=0,y=0,C=0,S=0,b=0;l.sort(kg);for(let w=0,M=l.length;w<M;w++){const L=l[w],N=L.color,O=L.intensity,D=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],O);b++}else if(L.isDirectionalLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,U=e.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=F,f++}else if(L.isSpotLight){const F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(N).multiplyScalar(O),F.distance=D,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[_]=F;const H=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,H.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[_]=H.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=k,y++}_++}else if(L.isRectAreaLight){const F=t.get(L);F.color.copy(N).multiplyScalar(O),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=F,p++}else if(L.isPointLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){const H=L.shadow,U=e.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=F,g++}else if(L.isHemisphereLight){const F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(O),F.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[m]=F,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==y||T.numSpotMaps!==C||T.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=y,T.numSpotMaps=C,T.numLightProbes=b,n.version=zg++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Al(i){const t=new Bg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Al(i),t.set(s,[a])):r>=o.length?(a=new Al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Vg extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hg extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,t,e){let n=new hc;const s=new ct,r=new ct,o=new ue,a=new Vg({depthPacking:wd}),c=new Hg,l={},h=e.maxTextureSize,u={[Ln]:qe,[qe]:Ln,[se]:se},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new te;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let m=this.type;this.render=function(S,b,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=m!==An&&this.type===An,D=m===An&&this.type!==An;for(let k=0,F=S.length;k<F;k++){const H=S[k],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||O===!0||D===!0){const at=this.type!==An?{minFilter:Qe,magFilter:Qe}:{};U.map!==null&&U.map.dispose(),U.map=new pi(s.x,s.y,at),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const tt=U.getViewportCount();for(let at=0;at<tt;at++){const _t=U.getViewport(at);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),N.viewport(o),U.updateMatrices(H,at),n=U.getFrustum(),y(b,T,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===An&&v(U,T),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,M,L)};function v(S,b){const T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,T,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,T,f,_,null)}function x(S,b,T,w){let M=null;const L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)M=L;else if(M=T.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=M.uuid,O=b.uuid;let D=l[N];D===void 0&&(D={},l[N]=D);let k=D[O];k===void 0&&(k=M.clone(),D[O]=k,b.addEventListener("dispose",C)),M=k}if(M.visible=b.visible,M.wireframe=b.wireframe,w===An?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=T}return M}function y(S,b,T,w,M){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===An)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const O=t.update(S),D=S.material;if(Array.isArray(D)){const k=O.groups;for(let F=0,H=k.length;F<H;F++){const U=k[F],W=D[U.materialIndex];if(W&&W.visible){const tt=x(S,W,w,M);S.onBeforeShadow(i,S,b,T,O,tt,U),i.renderBufferDirect(T,null,O,tt,S,U),S.onAfterShadow(i,S,b,T,O,tt,U)}}}else if(D.visible){const k=x(S,D,w,M);S.onBeforeShadow(i,S,b,T,O,k,null),i.renderBufferDirect(T,null,O,k,S,null),S.onAfterShadow(i,S,b,T,O,k,null)}}const N=S.children;for(let O=0,D=N.length;O<D;O++)y(N[O],b,T,w,M)}function C(S){S.target.removeEventListener("dispose",C);for(const T in l){const w=l[T],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Yg={[na]:ia,[sa]:aa,[ra]:ca,[Ji]:oa,[ia]:na,[aa]:sa,[ca]:ra,[oa]:Ji};function Zg(i,t){function e(){let z=!1;const wt=new ue;let K=null;const rt=new ue(0,0,0,0);return{setMask:function(Tt){K!==Tt&&!z&&(i.colorMask(Tt,Tt,Tt,Tt),K=Tt)},setLocked:function(Tt){z=Tt},setClear:function(Tt,bt,qt,we,ze){ze===!0&&(Tt*=we,bt*=we,qt*=we),wt.set(Tt,bt,qt,we),rt.equals(wt)===!1&&(i.clearColor(Tt,bt,qt,we),rt.copy(wt))},reset:function(){z=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,wt=!1,K=null,rt=null,Tt=null;return{setReversed:function(bt){if(wt!==bt){const qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const we=Tt;Tt=null,this.setClear(we)}wt=bt},getReversed:function(){return wt},setTest:function(bt){bt?ot(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(bt){K!==bt&&!z&&(i.depthMask(bt),K=bt)},setFunc:function(bt){if(wt&&(bt=Yg[bt]),rt!==bt){switch(bt){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=bt}},setLocked:function(bt){z=bt},setClear:function(bt){Tt!==bt&&(wt&&(bt=1-bt),i.clearDepth(bt),Tt=bt)},reset:function(){z=!1,K=null,rt=null,Tt=null,wt=!1}}}function s(){let z=!1,wt=null,K=null,rt=null,Tt=null,bt=null,qt=null,we=null,ze=null;return{setTest:function(he){z||(he?ot(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(he){wt!==he&&!z&&(i.stencilMask(he),wt=he)},setFunc:function(he,on,yn){(K!==he||rt!==on||Tt!==yn)&&(i.stencilFunc(he,on,yn),K=he,rt=on,Tt=yn)},setOp:function(he,on,yn){(bt!==he||qt!==on||we!==yn)&&(i.stencilOp(he,on,yn),bt=he,qt=on,we=yn)},setLocked:function(he){z=he},setClear:function(he){ze!==he&&(i.clearStencil(he),ze=he)},reset:function(){z=!1,wt=null,K=null,rt=null,Tt=null,bt=null,qt=null,we=null,ze=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,x=null,y=null,C=null,S=null,b=new gt(0,0,0),T=0,w=!1,M=null,L=null,N=null,O=null,D=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let W=null,tt={};const at=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Nt=new ue().fromArray(at),Y=new ue().fromArray(_t);function Z(z,wt,K,rt){const Tt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(z,bt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<K;qt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(wt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return bt}const ht={};ht[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Ji),nt(!1),$(Ic),ot(i.CULL_FACE),I(qn);function ot(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function dt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function mt(z,wt){return u[z]!==wt?(i.bindFramebuffer(z,wt),u[z]=wt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=wt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function St(z,wt){let K=f,rt=!1;if(z){K=d.get(wt),K===void 0&&(K=[],d.set(wt,K));const Tt=z.textures;if(K.length!==Tt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=Tt.length;bt<qt;bt++)K[bt]=i.COLOR_ATTACHMENT0+bt;K.length=Tt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function Bt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Q={[ci]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};Q[Ju]=i.MIN,Q[Qu]=i.MAX;const et={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,wt,K,rt,Tt,bt,qt,we,ze,he){if(z===qn){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),z!==$u){if(z!==p||he!==w){if((m!==ci||y!==ci)&&(i.blendEquation(i.FUNC_ADD),m=ci,y=ci),he)switch(z){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,x=null,C=null,S=null,b.set(0,0,0),T=0,p=z,w=he}return}Tt=Tt||wt,bt=bt||K,qt=qt||rt,(wt!==m||Tt!==y)&&(i.blendEquationSeparate(Q[wt],Q[Tt]),m=wt,y=Tt),(K!==v||rt!==x||bt!==C||qt!==S)&&(i.blendFuncSeparate(et[K],et[rt],et[bt],et[qt]),v=K,x=rt,C=bt,S=qt),(we.equals(b)===!1||ze!==T)&&(i.blendColor(we.r,we.g,we.b,ze),b.copy(we),T=ze),p=z,w=!1}function xt(z,wt){z.side===se?dt(i.CULL_FACE):ot(i.CULL_FACE);let K=z.side===qe;wt&&(K=!K),nt(K),z.blending===Zi&&z.transparent===!1?I(qn):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const rt=z.stencilWrite;a.setTest(rt),rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function $(z){z!==Yu?(ot(i.CULL_FACE),z!==L&&(z===Ic?i.cullFace(i.BACK):z===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),L=z}function it(z){z!==N&&(F&&i.lineWidth(z),N=z)}function Mt(z,wt,K){z?(ot(i.POLYGON_OFFSET_FILL),(O!==wt||D!==K)&&(i.polygonOffset(wt,K),O=wt,D=K)):dt(i.POLYGON_OFFSET_FILL)}function ft(z){z?ot(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+k-1),W!==z&&(i.activeTexture(z),W=z)}function E(z,wt,K){K===void 0&&(W===null?K=i.TEXTURE0+k-1:K=W);let rt=tt[K];rt===void 0&&(rt={type:void 0,texture:void 0},tt[K]=rt),(rt.type!==z||rt.texture!==wt)&&(W!==K&&(i.activeTexture(K),W=K),i.bindTexture(z,wt||ht[z]),rt.type=z,rt.texture=wt)}function V(){const z=tt[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(z){Nt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Nt.copy(z))}function Ut(z){Y.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function Qt(z,wt){let K=l.get(wt);K===void 0&&(K=new WeakMap,l.set(wt,K));let rt=K.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(wt,z.name),K.set(z,rt))}function $t(z,wt){const rt=l.get(wt).get(z);c.get(wt)!==rt&&(i.uniformBlockBinding(wt,rt,z.__bindingPointIndex),c.set(wt,rt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,tt={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,x=null,y=null,C=null,S=null,b=new gt(0,0,0),T=0,w=!1,M=null,L=null,N=null,O=null,D=null,Nt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:dt,bindFramebuffer:mt,drawBuffers:St,useProgram:Bt,setBlending:I,setMaterial:xt,setFlipSided:nt,setCullFace:$,setLineWidth:it,setPolygonOffset:Mt,setScissorTest:ft,activeTexture:P,bindTexture:E,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:st,texImage2D:Dt,texImage3D:Gt,updateUBOMapping:Qt,uniformBlockBinding:$t,texStorage2D:Kt,texStorage3D:lt,texSubImage2D:J,texSubImage3D:It,compressedTexSubImage2D:vt,compressedTexSubImage3D:At,scissor:Vt,viewport:Ut,reset:pe}}function Cl(i,t,e,n){const s=$g(n);switch(e){case Uh:return i*t;case Oh:return i*t;case Fh:return i*t*2;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case zh:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:case ma:return Math.max(i,16)*Math.max(t,8)/4;case da:case pa:return Math.max(i,8)*Math.max(t,8)/2;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cr:case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(i){switch(i){case Dn:case Lh:return{byteLength:1,components:1};case Ds:case Ih:case Hs:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case fi:case Qa:case vn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):Ns("canvas")}function _(P,E,V){let j=1;const st=ft(P);if((st.width>V||st.height>V)&&(j=V/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(j*st.width),It=Math.floor(j*st.height);u===void 0&&(u=g(J,It));const vt=E?g(J,It):u;return vt.width=J,vt.height=It,vt.getContext("2d").drawImage(P,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+It+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,E,V,j,st=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),E===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),E===i.RGBA){const It=st?Wr:ee.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=It===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(P,E){let V;return P?E===null||E===fi||E===es?V=i.DEPTH24_STENCIL8:E===vn?V=i.DEPTH32F_STENCIL8:E===Ds&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fi||E===es?V=i.DEPTH_COMPONENT24:E===vn?V=i.DEPTH_COMPONENT32F:E===Ds&&(V=i.DEPTH_COMPONENT16),V}function C(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){const E=P.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&h.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),M(E)}function T(P){const E=n.get(P);if(E.__webglInit===void 0)return;const V=P.source,j=d.get(V);if(j){const st=j[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(P),Object.keys(j).length===0&&d.delete(V)}n.remove(P)}function w(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const V=P.source,j=d.get(V);delete j[E.__cacheKey],o.memory.textures--}function M(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let st=0;st<E.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[j][st]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=P.textures;for(let j=0,st=V.length;j<st;j++){const J=n.get(V[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(P)}let L=0;function N(){L=0}function O(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function D(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function k(P,E){const V=n.get(P);if(P.isVideoTexture&&it(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,P,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function F(P,E){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function H(P,E){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function U(P,E){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const W={[$n]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},tt={[Qe]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},at={[Ed]:i.NEVER,[Ld]:i.ALWAYS,[Td]:i.LESS,[Bh]:i.LEQUAL,[Ad]:i.EQUAL,[Pd]:i.GEQUAL,[Cd]:i.GREATER,[Rd]:i.NOTEQUAL};function _t(P,E){if(E.type===vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===Jr||E.magFilter===qs||E.magFilter===Wn||E.minFilter===fn||E.minFilter===Jr||E.minFilter===qs||E.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Qe||E.minFilter!==qs&&E.minFilter!==Wn||E.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Nt(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));const j=E.source;let st=d.get(j);st===void 0&&(st={},d.set(j,st));const J=D(E);if(J!==P.__cacheKey){st[J]===void 0&&(st[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[J].usedTimes++;const It=st[P.__cacheKey];It!==void 0&&(st[P.__cacheKey].usedTimes--,It.usedTimes===0&&w(E)),P.__cacheKey=J,P.__webglTexture=st[J].texture}return V}function Y(P,E,V){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);const st=Nt(P,E),J=E.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+V);const It=n.get(J);if(J.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+V);const vt=ee.getPrimaries(ee.workingColorSpace),At=E.colorSpace===Cn?null:ee.getPrimaries(E.colorSpace),Kt=E.colorSpace===Cn||vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let lt=_(E.image,!1,s.maxTextureSize);lt=Mt(E,lt);const Dt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type);let Vt=x(E.internalFormat,Dt,Gt,E.colorSpace,E.isVideoTexture);_t(j,E);let Ut;const Qt=E.mipmaps,$t=E.isVideoTexture!==!0,pe=It.__version===void 0||st===!0,z=J.dataReady,wt=C(E,lt);if(E.isDepthTexture)Vt=y(E.format===ns,E.type),pe&&($t?e.texStorage2D(i.TEXTURE_2D,1,Vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Dt,Gt,null));else if(E.isDataTexture)if(Qt.length>0){$t&&pe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,Qt[0].width,Qt[0].height);for(let K=0,rt=Qt.length;K<rt;K++)Ut=Qt[K],$t?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Dt,Gt,Ut.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Ut.width,Ut.height,0,Dt,Gt,Ut.data);E.generateMipmaps=!1}else $t?(pe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,lt.width,lt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Dt,Gt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Dt,Gt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Vt,Qt[0].width,Qt[0].height,lt.depth);for(let K=0,rt=Qt.length;K<rt;K++)if(Ut=Qt[K],E.format!==rn)if(Dt!==null)if($t){if(z)if(E.layerUpdates.size>0){const Tt=Cl(Ut.width,Ut.height,E.format,E.type);for(const bt of E.layerUpdates){const qt=Ut.data.subarray(bt*Tt/Ut.data.BYTES_PER_ELEMENT,(bt+1)*Tt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,bt,Ut.width,Ut.height,1,Dt,qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ut.width,Ut.height,lt.depth,Dt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Ut.width,Ut.height,lt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ut.width,Ut.height,lt.depth,Dt,Gt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Ut.width,Ut.height,lt.depth,0,Dt,Gt,Ut.data)}else{$t&&pe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,Qt[0].width,Qt[0].height);for(let K=0,rt=Qt.length;K<rt;K++)Ut=Qt[K],E.format!==rn?Dt!==null?$t?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Dt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Vt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Dt,Gt,Ut.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Ut.width,Ut.height,0,Dt,Gt,Ut.data)}else if(E.isDataArrayTexture)if($t){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Vt,lt.width,lt.height,lt.depth),z)if(E.layerUpdates.size>0){const K=Cl(lt.width,lt.height,E.format,E.type);for(const rt of E.layerUpdates){const Tt=lt.data.subarray(rt*K/lt.data.BYTES_PER_ELEMENT,(rt+1)*K/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Dt,Gt,Tt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Dt,Gt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,lt.width,lt.height,lt.depth,0,Dt,Gt,lt.data);else if(E.isData3DTexture)$t?(pe&&e.texStorage3D(i.TEXTURE_3D,wt,Vt,lt.width,lt.height,lt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Dt,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,lt.width,lt.height,lt.depth,0,Dt,Gt,lt.data);else if(E.isFramebufferTexture){if(pe)if($t)e.texStorage2D(i.TEXTURE_2D,wt,Vt,lt.width,lt.height);else{let K=lt.width,rt=lt.height;for(let Tt=0;Tt<wt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Vt,K,rt,0,Dt,Gt,null),K>>=1,rt>>=1}}else if(Qt.length>0){if($t&&pe){const K=ft(Qt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Vt,K.width,K.height)}for(let K=0,rt=Qt.length;K<rt;K++)Ut=Qt[K],$t?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Dt,Gt,Ut):e.texImage2D(i.TEXTURE_2D,K,Vt,Dt,Gt,Ut);E.generateMipmaps=!1}else if($t){if(pe){const K=ft(lt);e.texStorage2D(i.TEXTURE_2D,wt,Vt,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Gt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Dt,Gt,lt);p(E)&&m(j),It.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Z(P,E,V){if(E.image.length!==6)return;const j=Nt(P,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const J=n.get(st);if(st.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+V);const It=ee.getPrimaries(ee.workingColorSpace),vt=E.colorSpace===Cn?null:ee.getPrimaries(E.colorSpace),At=E.colorSpace===Cn||It===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,Dt=[];for(let rt=0;rt<6;rt++)!Kt&&!lt?Dt[rt]=_(E.image[rt],!0,s.maxCubemapSize):Dt[rt]=lt?E.image[rt].image:E.image[rt],Dt[rt]=Mt(E,Dt[rt]);const Gt=Dt[0],Vt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),Qt=x(E.internalFormat,Vt,Ut,E.colorSpace),$t=E.isVideoTexture!==!0,pe=J.__version===void 0||j===!0,z=st.dataReady;let wt=C(E,Gt);_t(i.TEXTURE_CUBE_MAP,E);let K;if(Kt){$t&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Qt,Gt.width,Gt.height);for(let rt=0;rt<6;rt++){K=Dt[rt].mipmaps;for(let Tt=0;Tt<K.length;Tt++){const bt=K[Tt];E.format!==rn?Vt!==null?$t?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,bt.width,bt.height,Vt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,Qt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,bt.width,bt.height,Vt,Ut,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,Qt,bt.width,bt.height,0,Vt,Ut,bt.data)}}}else{if(K=E.mipmaps,$t&&pe){K.length>0&&wt++;const rt=ft(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){$t?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt[rt].width,Dt[rt].height,Vt,Ut,Dt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,Dt[rt].width,Dt[rt].height,0,Vt,Ut,Dt[rt].data);for(let Tt=0;Tt<K.length;Tt++){const qt=K[Tt].image[rt].image;$t?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,qt.width,qt.height,Vt,Ut,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,Qt,qt.width,qt.height,0,Vt,Ut,qt.data)}}else{$t?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Vt,Ut,Dt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,Vt,Ut,Dt[rt]);for(let Tt=0;Tt<K.length;Tt++){const bt=K[Tt];$t?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,Vt,Ut,bt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,Qt,Vt,Ut,bt.image[rt])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),J.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ht(P,E,V,j,st,J){const It=r.convert(V.format,V.colorSpace),vt=r.convert(V.type),At=x(V.internalFormat,It,vt,V.colorSpace),Kt=n.get(E),lt=n.get(V);if(lt.__renderTarget=E,!Kt.__hasExternalTextures){const Dt=Math.max(1,E.width>>J),Gt=Math.max(1,E.height>>J);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,J,At,Dt,Gt,E.depth,0,It,vt,null):e.texImage2D(st,J,At,Dt,Gt,0,It,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),$(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,st,lt.__webglTexture,0,nt(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,st,lt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const j=E.depthTexture,st=j&&j.isDepthTexture?j.type:null,J=y(E.stencilBuffer,st),It=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=nt(E);$(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,J,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{const j=E.textures;for(let st=0;st<j.length;st++){const J=j[st],It=r.convert(J.format,J.colorSpace),vt=r.convert(J.type),At=x(J.internalFormat,It,vt,J.colorSpace),Kt=nt(E);V&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,At,E.width,E.height):$(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,At,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,At,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);const st=j.__webglTexture,J=nt(E);if(E.depthTexture.format===$i)$(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(E.depthTexture.format===ns)$(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function mt(P){const E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");dt(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),ot(E.__webglDepthbuffer[j],P,!1);else{const st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ot(E.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(P,E,V){const j=n.get(P);E!==void 0&&ht(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&mt(P)}function Bt(P){const E=P.texture,V=n.get(P),j=n.get(E);P.addEventListener("dispose",b);const st=P.textures,J=P.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[vt]=[];for(let At=0;At<E.mipmaps.length;At++)V.__webglFramebuffer[vt][At]=i.createFramebuffer()}else V.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)V.__webglFramebuffer[vt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(It)for(let vt=0,At=st.length;vt<At;vt++){const Kt=n.get(st[vt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&$(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let vt=0;vt<st.length;vt++){const At=st[vt];V.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[vt]);const Kt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),Dt=x(At.internalFormat,Kt,lt,At.colorSpace,P.isXRRenderTarget===!0),Gt=nt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,V.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),_t(i.TEXTURE_CUBE_MAP,E);for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)ht(V.__webglFramebuffer[vt][At],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,At);else ht(V.__webglFramebuffer[vt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let vt=0,At=st.length;vt<At;vt++){const Kt=st[vt],lt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),_t(i.TEXTURE_2D,Kt),ht(V.__webglFramebuffer,P,Kt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),p(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),_t(vt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)ht(V.__webglFramebuffer[At],P,E,i.COLOR_ATTACHMENT0,vt,At);else ht(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,vt,0);p(E)&&m(vt),e.unbindTexture()}P.depthBuffer&&mt(P)}function Q(P){const E=P.textures;for(let V=0,j=E.length;V<j;V++){const st=E[V];if(p(st)){const J=v(P),It=n.get(st).__webglTexture;e.bindTexture(J,It),m(J),e.unbindTexture()}}}const et=[],I=[];function xt(P){if(P.samples>0){if($(P)===!1){const E=P.textures,V=P.width,j=P.height;let st=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),vt=E.length>1;if(vt)for(let At=0;At<E.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<E.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Kt=n.get(E[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,st,i.NEAREST),c===!0&&(et.length=0,I.length=0,et.push(i.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.resolveDepthBuffer===!1&&(et.push(J),I.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let At=0;At<E.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Kt=n.get(E[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function nt(P){return Math.min(s.maxSamples,P.samples)}function $(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function it(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Mt(P,E){const V=P.colorSpace,j=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==cs&&V!==Cn&&(ee.getTransfer(V)===fe?(j!==rn||st!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=St,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=$}function Kg(i,t){function e(n,s=Cn){let r;const o=ee.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.BYTE;if(n===Ih)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===rn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Fh)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===br||n===Er||n===Tr||n===Ar)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===_a)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===Na||n===Oa||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Jg extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qg={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`;class n_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i_ extends ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new n_,p=e.getContextAttributes();let m=null,v=null;const x=[],y=[],C=new ct;let S=null;const b=new Je;b.viewport=new ue;const T=new Je;T.viewport=new ue;const w=[b,T],M=new Jg;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=x[Y];return Z===void 0&&(Z=new To,x[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=x[Y];return Z===void 0&&(Z=new To,x[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=x[Y];return Z===void 0&&(Z=new To,x[Y]=Z),Z.getHandSpace()};function O(Y){const Z=y.indexOf(Y.inputSource);if(Z===-1)return;const ht=x[Z];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,l||o),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<x.length;Y++){const Z=y[Y];Z!==null&&(y[Y]=null,x[Y].disconnect(Z))}L=null,N=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new pi(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Z=null,ht=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=p.stencil?ns:$i,ht=p.stencil?es:fi);const dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new pi(d.textureWidth,d.textureHeight,{format:rn,type:Dn,depthTexture:new Jh(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(Y){for(let Z=0;Z<Y.removed.length;Z++){const ht=Y.removed[Z],ot=y.indexOf(ht);ot>=0&&(y[ot]=null,x[ot].disconnect(ht))}for(let Z=0;Z<Y.added.length;Z++){const ht=Y.added[Z];let ot=y.indexOf(ht);if(ot===-1){for(let mt=0;mt<x.length;mt++)if(mt>=y.length){y.push(ht),ot=mt;break}else if(y[mt]===null){y[mt]=ht,ot=mt;break}if(ot===-1)break}const dt=x[ot];dt&&dt.connect(ht)}}const F=new A,H=new A;function U(Y,Z,ht){F.setFromMatrixPosition(Z.matrixWorld),H.setFromMatrixPosition(ht.matrixWorld);const ot=F.distanceTo(H),dt=Z.projectionMatrix.elements,mt=ht.projectionMatrix.elements,St=dt[14]/(dt[10]-1),Bt=dt[14]/(dt[10]+1),Q=(dt[9]+1)/dt[5],et=(dt[9]-1)/dt[5],I=(dt[8]-1)/dt[0],xt=(mt[8]+1)/mt[0],nt=St*I,$=St*xt,it=ot/(-I+xt),Mt=it*-I;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Mt),Y.translateZ(it),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),dt[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ft=St+it,P=Bt+it,E=nt-Mt,V=$+(ot-Mt),j=Q*Bt/P*ft,st=et*Bt/P*ft;Y.projectionMatrix.makePerspective(E,V,j,st,ft,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function W(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,ht=Y.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),M.near=T.near=b.near=Z,M.far=T.far=b.far=ht,(L!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,N=M.far),b.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,M.layers.mask=b.layers.mask|T.layers.mask;const ot=Y.parent,dt=M.cameras;W(M,ot);for(let mt=0;mt<dt.length;mt++)W(dt[mt],ot);dt.length===2?U(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),tt(Y,M,ot)};function tt(Y,Z,ht){ht===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let at=null;function _t(Y,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ot=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let mt=0;mt<ht.length;mt++){const St=ht[mt];let Bt=null;if(f!==null)Bt=f.getViewport(St);else{const et=u.getViewSubImage(d,St);Bt=et.viewport,mt===0&&(t.setRenderTargetTextures(v,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(v))}let Q=w[mt];Q===void 0&&(Q=new Je,Q.layers.enable(mt),Q.viewport=new ue,w[mt]=Q),Q.matrix.fromArray(St.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(St.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),mt===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(Q)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const mt=u.getDepthInformation(ht[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,s.renderState)}}for(let ht=0;ht<x.length;ht++){const ot=y[ht],dt=x[ht];ot!==null&&dt!==void 0&&dt.update(ot,Z,l||o)}at&&at(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Nt=new jh;Nt.setAnimationLoop(_t),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}}const si=new Pe,s_=new Xt;function r_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,y=v.envMapRotation;x&&(p.envMap.value=x,si.copy(y),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(si)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));const C=x.program;n.updateUBOMapping(v,C);const S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){const x=u();v.__bindingPointIndex=x;const y=i.createBuffer(),C=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=s[v.id],y=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,b=y.length;S<b;S++){const T=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=T.length;w<M;w++){const L=T[w];if(f(L,S,w,C)===!0){const N=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let D=0;for(let k=0;k<O.length;k++){const F=O[k],H=_(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,N+D,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,y,C){const S=v.value,b=x+"_"+y;if(C[b]===void 0)return typeof S=="number"||typeof S=="boolean"?C[b]=S:C[b]=S.clone(),!0;{const T=C[b];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return C[b]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(v){const x=v.uniforms;let y=0;const C=16;for(let b=0,T=x.length;b<T;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,L=w.length;M<L;M++){const N=w[M],O=Array.isArray(N.value)?N.value:[N.value];for(let D=0,k=O.length;D<k;D++){const F=O[D],H=_(F),U=y%C,W=U%H.boundary,tt=U+W;y+=W,tt!==0&&C-tt<H.storage&&(y+=C-tt),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=H.storage}}}const S=y%C;return S>0&&(y+=C-S),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class a_{constructor(t={}){const{canvas:e=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let C=!1,S=0,b=0,T=null,w=-1,M=null;const L=new ue,N=new ue;let O=null;const D=new gt(0);let k=0,F=e.width,H=e.height,U=1,W=null,tt=null;const at=new ue(0,0,F,H),_t=new ue(0,0,F,H);let Nt=!1;const Y=new hc;let Z=!1,ht=!1;const ot=new Xt,dt=new Xt,mt=new A,St=new ue,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function et(){return T===null?U:1}let I=n;function xt(R,B){return e.getContext(R,B)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ka}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),I===null){const B="webgl2";if(I=xt(B,R),I===null)throw xt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let nt,$,it,Mt,ft,P,E,V,j,st,J,It,vt,At,Kt,lt,Dt,Gt,Vt,Ut,Qt,$t,pe,z;function wt(){nt=new d0(I),nt.init(),$t=new Kg(I,nt),$=new o0(I,nt,t,$t),it=new Zg(I,nt),$.reverseDepthBuffer&&d&&it.buffers.depth.setReversed(!0),Mt=new m0(I),ft=new Dg,P=new jg(I,nt,it,ft,$,$t,Mt),E=new c0(y),V=new u0(y),j=new Sf(I),pe=new s0(I,j),st=new f0(I,j,Mt,pe),J=new _0(I,st,j,Mt),Vt=new g0(I,$,P),lt=new a0(ft),It=new Ig(y,E,V,nt,$,pe,lt),vt=new r_(y,ft),At=new Ng,Kt=new Gg(nt),Gt=new i0(y,E,V,it,J,f,c),Dt=new qg(y,J,$),z=new o_(I,Mt,$,it),Ut=new r0(I,nt,Mt),Qt=new p0(I,nt,Mt),Mt.programs=It.programs,y.capabilities=$,y.extensions=nt,y.properties=ft,y.renderLists=At,y.shadowMap=Dt,y.state=it,y.info=Mt}wt();const K=new i_(y,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(F,H,!1))},this.getSize=function(R){return R.set(F,H)},this.setSize=function(R,B,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,H=B,e.width=Math.floor(R*U),e.height=Math.floor(B*U),X===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(F*U,H*U).floor()},this.setDrawingBufferSize=function(R,B,X){F=R,H=B,U=X,e.width=Math.floor(R*X),e.height=Math.floor(B*X),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,B,X,q){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,B,X,q),it.viewport(L.copy(at).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,B,X,q){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,B,X,q),it.scissor(N.copy(_t).multiplyScalar(U).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(R){it.setScissorTest(Nt=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(R=!0,B=!0,X=!0){let q=0;if(R){let G=!1;if(T!==null){const ut=T.texture.format;G=ut===rc||ut===sc||ut===ic}if(G){const ut=T.texture.type,Et=ut===Dn||ut===fi||ut===Ds||ut===es||ut===tc||ut===ec,Ot=Gt.getClearColor(),Ft=Gt.getClearAlpha(),Wt=Ot.r,Yt=Ot.g,zt=Ot.b;Et?(g[0]=Wt,g[1]=Yt,g[2]=zt,g[3]=Ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Wt,_[1]=Yt,_[2]=zt,_[3]=Ft,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}B&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),At.dispose(),Kt.dispose(),ft.dispose(),E.dispose(),V.dispose(),J.dispose(),pe.dispose(),z.dispose(),It.dispose(),K.dispose(),K.removeEventListener("sessionstart",bc),K.removeEventListener("sessionend",Ec),Jn.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const R=Mt.autoReset,B=Dt.enabled,X=Dt.autoUpdate,q=Dt.needsUpdate,G=Dt.type;wt(),Mt.autoReset=R,Dt.enabled=B,Dt.autoUpdate=X,Dt.needsUpdate=q,Dt.type=G}function bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qt(R){const B=R.target;B.removeEventListener("dispose",qt),we(B)}function we(R){ze(R),ft.remove(R)}function ze(R){const B=ft.get(R).programs;B!==void 0&&(B.forEach(function(X){It.releaseProgram(X)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,X,q,G,ut){B===null&&(B=Bt);const Et=G.isMesh&&G.matrixWorld.determinant()<0,Ot=Wu(R,B,X,q,G);it.setMaterial(q,Et);let Ft=X.index,Wt=1;if(q.wireframe===!0){if(Ft=st.getWireframeAttribute(X),Ft===void 0)return;Wt=2}const Yt=X.drawRange,zt=X.attributes.position;let ie=Yt.start*Wt,me=(Yt.start+Yt.count)*Wt;ut!==null&&(ie=Math.max(ie,ut.start*Wt),me=Math.min(me,(ut.start+ut.count)*Wt)),Ft!==null?(ie=Math.max(ie,0),me=Math.min(me,Ft.count)):zt!=null&&(ie=Math.max(ie,0),me=Math.min(me,zt.count));const _e=me-ie;if(_e<0||_e===1/0)return;pe.setup(G,q,Ot,X,Ft);let Ye,ae=Ut;if(Ft!==null&&(Ye=j.get(Ft),ae=Qt,ae.setIndex(Ye)),G.isMesh)q.wireframe===!0?(it.setLineWidth(q.wireframeLinewidth*et()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(G.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),it.setLineWidth(kt*et()),G.isLineSegments?ae.setMode(I.LINES):G.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else G.isPoints?ae.setMode(I.POINTS):G.isSprite&&ae.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const kt=G._multiDrawStarts,Mn=G._multiDrawCounts,ce=G._multiDrawCount,an=Ft?j.get(Ft).bytesPerElement:1,wi=ft.get(q).currentProgram.getUniforms();for(let $e=0;$e<ce;$e++)wi.setValue(I,"_gl_DrawID",$e),ae.render(kt[$e]/an,Mn[$e])}else if(G.isInstancedMesh)ae.renderInstances(ie,_e,G.count);else if(X.isInstancedBufferGeometry){const kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mn=Math.min(X.instanceCount,kt);ae.renderInstances(ie,_e,Mn)}else ae.render(ie,_e)};function he(R,B,X){R.transparent===!0&&R.side===se&&R.forceSinglePass===!1?(R.side=qe,R.needsUpdate=!0,Xs(R,B,X),R.side=Ln,R.needsUpdate=!0,Xs(R,B,X),R.side=se):Xs(R,B,X)}this.compile=function(R,B,X=null){X===null&&(X=R),m=Kt.get(X),m.init(B),x.push(m),X.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==X&&R.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ut=G.material;if(ut)if(Array.isArray(ut))for(let Et=0;Et<ut.length;Et++){const Ot=ut[Et];he(Ot,X,G),q.add(Ot)}else he(ut,X,G),q.add(ut)}),x.pop(),m=null,q},this.compileAsync=function(R,B,X=null){const q=this.compile(R,B,X);return new Promise(G=>{function ut(){if(q.forEach(function(Et){ft.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){G(R);return}setTimeout(ut,10)}nt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let on=null;function yn(R){on&&on(R)}function bc(){Jn.stop()}function Ec(){Jn.start()}const Jn=new jh;Jn.setAnimationLoop(yn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){on=R,K.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},K.addEventListener("sessionstart",bc),K.addEventListener("sessionend",Ec),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,B,T),m=Kt.get(R,x.length),m.init(B),x.push(m),dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(dt),ht=this.localClippingEnabled,Z=lt.init(this.clippingPlanes,ht),p=At.get(R,v.length),p.init(),v.push(p),K.enabled===!0&&K.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&Kr(ut,B,-1/0,y.sortObjects)}Kr(R,B,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(W,tt),Q=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Q&&Gt.addToRenderList(p,R),this.info.render.frame++,Z===!0&&lt.beginShadows();const X=m.state.shadowsArray;Dt.render(X,R,B),Z===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,G=p.transmissive;if(m.setupLights(),B.isArrayCamera){const ut=B.cameras;if(G.length>0)for(let Et=0,Ot=ut.length;Et<Ot;Et++){const Ft=ut[Et];Ac(q,G,R,Ft)}Q&&Gt.render(R);for(let Et=0,Ot=ut.length;Et<Ot;Et++){const Ft=ut[Et];Tc(p,R,Ft,Ft.viewport)}}else G.length>0&&Ac(q,G,R,B),Q&&Gt.render(R),Tc(p,R,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,B),pe.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],Z===!0&&lt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Kr(R,B,X,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){q&&St.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);const Et=J.update(R),Ot=R.material;Ot.visible&&p.push(R,Et,Ot,X,St.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const Et=J.update(R),Ot=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),St.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),St.copy(Et.boundingSphere.center)),St.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Ot)){const Ft=Et.groups;for(let Wt=0,Yt=Ft.length;Wt<Yt;Wt++){const zt=Ft[Wt],ie=Ot[zt.materialIndex];ie&&ie.visible&&p.push(R,Et,ie,X,St.z,zt)}}else Ot.visible&&p.push(R,Et,Ot,X,St.z,null)}}const ut=R.children;for(let Et=0,Ot=ut.length;Et<Ot;Et++)Kr(ut[Et],B,X,q)}function Tc(R,B,X,q){const G=R.opaque,ut=R.transmissive,Et=R.transparent;m.setupLightsView(X),Z===!0&&lt.setGlobalState(y.clippingPlanes,X),q&&it.viewport(L.copy(q)),G.length>0&&Ws(G,B,X),ut.length>0&&Ws(ut,B,X),Et.length>0&&Ws(Et,B,X),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ac(R,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new pi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Hs:Dn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ut=m.state.transmissionRenderTarget[q.id],Et=q.viewport||L;ut.setSize(Et.z,Et.w);const Ot=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(D),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Q&&Gt.render(X);const Ft=y.toneMapping;y.toneMapping=Yn;const Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Z===!0&&lt.setGlobalState(y.clippingPlanes,q),Ws(R,X,q),P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let zt=0,ie=B.length;zt<ie;zt++){const me=B[zt],_e=me.object,Ye=me.geometry,ae=me.material,kt=me.group;if(ae.side===se&&_e.layers.test(q.layers)){const Mn=ae.side;ae.side=qe,ae.needsUpdate=!0,Cc(_e,X,q,Ye,ae,kt),ae.side=Mn,ae.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut))}y.setRenderTarget(Ot),y.setClearColor(D,k),Wt!==void 0&&(q.viewport=Wt),y.toneMapping=Ft}function Ws(R,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ut=R.length;G<ut;G++){const Et=R[G],Ot=Et.object,Ft=Et.geometry,Wt=q===null?Et.material:q,Yt=Et.group;Ot.layers.test(X.layers)&&Cc(Ot,B,X,Ft,Wt,Yt)}}function Cc(R,B,X,q,G,ut){R.onBeforeRender(y,B,X,q,G,ut),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,B,X,q,R,ut),G.transparent===!0&&G.side===se&&G.forceSinglePass===!1?(G.side=qe,G.needsUpdate=!0,y.renderBufferDirect(X,B,q,G,R,ut),G.side=Ln,G.needsUpdate=!0,y.renderBufferDirect(X,B,q,G,R,ut),G.side=se):y.renderBufferDirect(X,B,q,G,R,ut),R.onAfterRender(y,B,X,q,G,ut)}function Xs(R,B,X){B.isScene!==!0&&(B=Bt);const q=ft.get(R),G=m.state.lights,ut=m.state.shadowsArray,Et=G.state.version,Ot=It.getParameters(R,G.state,ut,B,X),Ft=It.getProgramCacheKey(Ot);let Wt=q.programs;q.environment=R.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(R.isMeshStandardMaterial?V:E).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",qt),Wt=new Map,q.programs=Wt);let Yt=Wt.get(Ft);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===Et)return Pc(R,Ot),Yt}else Ot.uniforms=It.getUniforms(R),R.onBeforeCompile(Ot,y),Yt=It.acquireProgram(Ot,Ft),Wt.set(Ft,Yt),q.uniforms=Ot.uniforms;const zt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Pc(R,Ot),q.needsLights=qu(R),q.lightsStateVersion=Et,q.needsLights&&(zt.ambientLightColor.value=G.state.ambient,zt.lightProbe.value=G.state.probe,zt.directionalLights.value=G.state.directional,zt.directionalLightShadows.value=G.state.directionalShadow,zt.spotLights.value=G.state.spot,zt.spotLightShadows.value=G.state.spotShadow,zt.rectAreaLights.value=G.state.rectArea,zt.ltc_1.value=G.state.rectAreaLTC1,zt.ltc_2.value=G.state.rectAreaLTC2,zt.pointLights.value=G.state.point,zt.pointLightShadows.value=G.state.pointShadow,zt.hemisphereLights.value=G.state.hemi,zt.directionalShadowMap.value=G.state.directionalShadowMap,zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,zt.spotShadowMap.value=G.state.spotShadowMap,zt.spotLightMatrix.value=G.state.spotLightMatrix,zt.spotLightMap.value=G.state.spotLightMap,zt.pointShadowMap.value=G.state.pointShadowMap,zt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Rc(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Rr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Pc(R,B){const X=ft.get(R);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Wu(R,B,X,q,G){B.isScene!==!0&&(B=Bt),P.resetTextureUnits();const ut=B.fog,Et=q.isMeshStandardMaterial?B.environment:null,Ot=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:cs,Ft=(q.isMeshStandardMaterial?V:E).get(q.envMap||Et),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,me=!!X.morphAttributes.color;let _e=Yn;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=y.toneMapping);const Ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ae=Ye!==void 0?Ye.length:0,kt=ft.get(q),Mn=m.state.lights;if(Z===!0&&(ht===!0||R!==M)){const en=R===M&&q.id===w;lt.setState(q,R,en)}let ce=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Mn.state.version||kt.outputColorSpace!==Ot||G.isBatchedMesh&&kt.batching===!1||!G.isBatchedMesh&&kt.batching===!0||G.isBatchedMesh&&kt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&kt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&kt.instancing===!1||!G.isInstancedMesh&&kt.instancing===!0||G.isSkinnedMesh&&kt.skinning===!1||!G.isSkinnedMesh&&kt.skinning===!0||G.isInstancedMesh&&kt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&kt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&kt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&kt.instancingMorph===!1&&G.morphTexture!==null||kt.envMap!==Ft||q.fog===!0&&kt.fog!==ut||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==lt.numPlanes||kt.numIntersection!==lt.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Yt||kt.morphTargets!==zt||kt.morphNormals!==ie||kt.morphColors!==me||kt.toneMapping!==_e||kt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,kt.__version=q.version);let an=kt.currentProgram;ce===!0&&(an=Xs(q,B,G));let wi=!1,$e=!1,ps=!1;const ve=an.getUniforms(),mn=kt.uniforms;if(it.useProgram(an.program)&&(wi=!0,$e=!0,ps=!0),q.id!==w&&(w=q.id,$e=!0),wi||M!==R){it.buffers.depth.getReversed()?(ot.copy(R.projectionMatrix),jd(ot),Kd(ot),ve.setValue(I,"projectionMatrix",ot)):ve.setValue(I,"projectionMatrix",R.projectionMatrix),ve.setValue(I,"viewMatrix",R.matrixWorldInverse);const Nn=ve.map.cameraPosition;Nn!==void 0&&Nn.setValue(I,mt.setFromMatrixPosition(R.matrixWorld)),$.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,$e=!0,ps=!0)}if(G.isSkinnedMesh){ve.setOptional(I,G,"bindMatrix"),ve.setOptional(I,G,"bindMatrixInverse");const en=G.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ve.setValue(I,"boneTexture",en.boneTexture,P))}G.isBatchedMesh&&(ve.setOptional(I,G,"batchingTexture"),ve.setValue(I,"batchingTexture",G._matricesTexture,P),ve.setOptional(I,G,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",G._indirectTexture,P),ve.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",G._colorsTexture,P));const ms=X.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Vt.update(G,X,an),($e||kt.receiveShadow!==G.receiveShadow)&&(kt.receiveShadow=G.receiveShadow,ve.setValue(I,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mn.envMap.value=Ft,mn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(mn.envMapIntensity.value=B.environmentIntensity),$e&&(ve.setValue(I,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&Xu(mn,ps),ut&&q.fog===!0&&vt.refreshFogUniforms(mn,ut),vt.refreshMaterialUniforms(mn,q,U,H,m.state.transmissionRenderTarget[R.id]),Rr.upload(I,Rc(kt),mn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Rr.upload(I,Rc(kt),mn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(I,"center",G.center),ve.setValue(I,"modelViewMatrix",G.modelViewMatrix),ve.setValue(I,"normalMatrix",G.normalMatrix),ve.setValue(I,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const en=q.uniformsGroups;for(let Nn=0,On=en.length;Nn<On;Nn++){const Lc=en[Nn];z.update(Lc,an),z.bind(Lc,an)}}return an}function Xu(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function qu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,B,X){ft.get(R.texture).__webglTexture=B,ft.get(R.depthTexture).__webglTexture=X;const q=ft.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){const X=ft.get(R);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,X=0){T=R,S=B,b=X;let q=!0,G=null,ut=!1,Et=!1;if(R){const Ft=ft.get(R);if(Ft.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Ft.__hasExternalTextures)P.rebindTextures(R,ft.get(R.texture).__webglTexture,ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const zt=R.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&ft.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Et=!0);const Yt=ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?G=Yt[B][X]:G=Yt[B],ut=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?G=Yt[X]:G=Yt,L.copy(R.viewport),N.copy(R.scissor),O=R.scissorTest}else L.copy(at).multiplyScalar(U).floor(),N.copy(_t).multiplyScalar(U).floor(),O=Nt;if(it.bindFramebuffer(I.FRAMEBUFFER,G)&&q&&it.drawBuffers(R,G),it.viewport(L),it.scissor(N),it.setScissorTest(O),ut){const Ft=ft.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ft.__webglTexture,X)}else if(Et){const Ft=ft.get(R.texture),Wt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,X||0,Wt)}w=-1},this.readRenderTargetPixels=function(R,B,X,q,G,ut,Et){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){it.bindFramebuffer(I.FRAMEBUFFER,Ot);try{const Ft=R.texture,Wt=Ft.format,Yt=Ft.type;if(!$.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&X>=0&&X<=R.height-G&&I.readPixels(B,X,q,G,$t.convert(Wt),$t.convert(Yt),ut)}finally{const Ft=T!==null?ft.get(T).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,B,X,q,G,ut,Et){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Ot){const Ft=R.texture,Wt=Ft.format,Yt=Ft.type;if(!$.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-q&&X>=0&&X<=R.height-G){it.bindFramebuffer(I.FRAMEBUFFER,Ot);const zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(B,X,q,G,$t.convert(Wt),$t.convert(Yt),0);const ie=T!==null?ft.get(T).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,ie);const me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $d(I,me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(zt),I.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,X=0){R.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-X),G=Math.floor(R.image.width*q),ut=Math.floor(R.image.height*q),Et=B!==null?B.x:0,Ot=B!==null?B.y:0;P.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Et,Ot,G,ut),it.unbindTexture()},this.copyTextureToTexture=function(R,B,X=null,q=null,G=0){R.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],B=arguments[2],G=arguments[3]||0,X=null);let ut,Et,Ot,Ft,Wt,Yt,zt,ie,me;const _e=R.isCompressedTexture?R.mipmaps[G]:R.image;X!==null?(ut=X.max.x-X.min.x,Et=X.max.y-X.min.y,Ot=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Wt=X.min.y,Yt=X.isBox3?X.min.z:0):(ut=_e.width,Et=_e.height,Ot=_e.depth||1,Ft=0,Wt=0,Yt=0),q!==null?(zt=q.x,ie=q.y,me=q.z):(zt=0,ie=0,me=0);const Ye=$t.convert(B.format),ae=$t.convert(B.type);let kt;B.isData3DTexture?(P.setTexture3D(B,0),kt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),kt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const Mn=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),an=I.getParameter(I.UNPACK_SKIP_PIXELS),wi=I.getParameter(I.UNPACK_SKIP_ROWS),$e=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yt);const ps=R.isDataArrayTexture||R.isData3DTexture,ve=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const mn=ft.get(R),ms=ft.get(B),en=ft.get(mn.__renderTarget),Nn=ft.get(ms.__renderTarget);it.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let On=0;On<Ot;On++)ps&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(R).__webglTexture,G,Yt+On),R.isDepthTexture?(ve&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(B).__webglTexture,G,me+On),I.blitFramebuffer(Ft,Wt,ut,Et,zt,ie,ut,Et,I.DEPTH_BUFFER_BIT,I.NEAREST)):ve?I.copyTexSubImage3D(kt,G,zt,ie,me+On,Ft,Wt,ut,Et):I.copyTexSubImage2D(kt,G,zt,ie,me+On,Ft,Wt,ut,Et);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ve?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(kt,G,zt,ie,me,ut,Et,Ot,Ye,ae,_e.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(kt,G,zt,ie,me,ut,Et,Ot,Ye,_e.data):I.texSubImage3D(kt,G,zt,ie,me,ut,Et,Ot,Ye,ae,_e):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,zt,ie,ut,Et,Ye,ae,_e.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,zt,ie,_e.width,_e.height,Ye,_e.data):I.texSubImage2D(I.TEXTURE_2D,G,zt,ie,ut,Et,Ye,ae,_e);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,an),I.pixelStorei(I.UNPACK_SKIP_ROWS,wi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e),G===0&&B.generateMipmaps&&I.generateMipmap(kt),it.unbindTexture()},this.copyTextureToTexture3D=function(R,B,X=null,q=null,G=0){return R.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],B=arguments[3],G=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,X,q,G)},this.initRenderTarget=function(R){ft.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,it.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class dc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class iu extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pe,this.environmentIntensity=1,this.environmentRotation=new Pe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fr=new A,Rl=new A;class su extends Re{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){fr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(fr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){fr.setFromMatrixPosition(t.matrixWorld),Rl.setFromMatrixPosition(this.matrixWorld);const n=fr.distanceTo(Rl)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class ru extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Qe,h=Qe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new Xt,Ll=new Xt,pr=[],Il=new yi,c_=new Xt,ys=new pt,Ms=new hs;class le extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Il.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(Il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Ms.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),Ll.multiplyMatrices(n,zi),ys.matrixWorld=Ll,ys.raycast(t,pr);for(let o=0,a=pr.length;o<a;o++){const c=pr[o];c.instanceId=r,c.object=this,e.push(c)}pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(s*this.count),s,this.count,nc,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Dr extends Mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dl=new Xt,Ba=new cc,mr=new hs,gr=new A;class Ga extends Re{constructor(t=new te,e=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;Dl.copy(s).invert(),Ba.copy(t.ray).applyMatrix4(Dl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=l.getX(g);gr.fromBufferAttribute(u,p),Ul(gr,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)gr.fromBufferAttribute(u,g),Ul(gr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ul(i,t,e,n,s,r,o){const a=Ba.distanceSqToPoint(i);if(a<e){const c=new A;Ba.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class mi extends Fe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],o=[],a=new A,c=new Xt;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fc extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class l_ extends fc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const _r=new A,Ao=new pc,Co=new pc,Ro=new pc;class ss extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_r.subVectors(s[0],s[1]).add(s[0]),l=_r);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ao.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),Co.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Ro.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Co.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ro.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ao.calc(c),Co.calc(c),Ro.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function h_(i,t){const e=1-i;return e*e*t}function u_(i,t){return 2*(1-i)*i*t}function d_(i,t){return i*i*t}function Ps(i,t,e,n){return h_(i,t)+u_(i,e)+d_(i,n)}function f_(i,t){const e=1-i;return e*e*e*t}function p_(i,t){const e=1-i;return 3*e*e*i*t}function m_(i,t){return 3*(1-i)*i*i*t}function g_(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return f_(i,t)+p_(i,e)+m_(i,n)+g_(i,s)}class ou extends xn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class __ extends xn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y),Ls(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class au extends xn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v_ extends xn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cu extends xn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends xn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hu extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nl(a,c.x,l.x,h.x,u.x),Nl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Ur=Object.freeze({__proto__:null,ArcCurve:l_,CatmullRomCurve3:ss,CubicBezierCurve:ou,CubicBezierCurve3:__,EllipseCurve:fc,LineCurve:au,LineCurve3:v_,QuadraticBezierCurve:cu,QuadraticBezierCurve3:lu,SplineCurve:hu});class x_ extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ur[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ur[s.type]().fromJSON(s))}return this}}class Ol extends x_{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new au(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new cu(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ou(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new hu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new fc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ds extends te{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new A,d=new ct,f=new A,g=new A,_=new A;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){const x=n+v*h*s,y=Math.sin(x),C=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*C,o.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);const b=c[3*S+0]*y,T=c[3*S+1],w=c[3*S+0]*C;l.push(b,T,w)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const y=x+v*t.length,C=y,S=y+t.length,b=y+t.length+1,T=y+1;r.push(C,S,T),r.push(b,T,S)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.points,t.segments,t.phiStart,t.phiLength)}}class gi extends te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new A,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){const y=new A,C=new A;let S=0;const b=(e-t)/n;for(let T=0;T<=r;T++){const w=[],M=T/r,L=M*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,D=O*c+a,k=Math.sin(D),F=Math.cos(D);C.x=L*k,C.y=-M*n+p,C.z=L*F,u.push(C.x,C.y,C.z),y.set(k,b,F).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-M),w.push(g++)}_.push(w)}for(let T=0;T<s;T++)for(let w=0;w<r;w++){const M=_[w][T],L=_[w+1][T],N=_[w+1][T+1],O=_[w][T+1];(t>0||w!==0)&&(h.push(M,L,O),S+=3),(e>0||w!==r-1)&&(h.push(L,N,O),S+=3)}l.addGroup(m,S,0),m+=S}function x(y){const C=g,S=new ct,b=new A;let T=0;const w=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let N=0;N<=s;N++){const D=N/s*c+a,k=Math.cos(D),F=Math.sin(D);b.x=w*F,b.y=p*M,b.z=w*k,u.push(b.x,b.y,b.z),d.push(0,M,0),S.x=k*.5+.5,S.y=F*.5*M+.5,f.push(S.x,S.y),g++}for(let N=0;N<s;N++){const O=C+N,D=L+N;y===!0?h.push(D,D+1,O):h.push(D+1,D,O),T+=3}l.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jn extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new jn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mc extends te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new A,y=new A,C=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],y),f(e[S+2],C),c(x,y,C,v)}function c(v,x,y,C){const S=C+1,b=[];for(let T=0;T<=S;T++){b[T]=[];const w=v.clone().lerp(y,T/S),M=x.clone().lerp(y,T/S),L=S-T;for(let N=0;N<=L;N++)N===0&&T===S?b[T][N]=w:b[T][N]=w.clone().lerp(M,N/L)}for(let T=0;T<S;T++)for(let w=0;w<2*(S-T)-1;w++){const M=Math.floor(w/2);w%2===0?(d(b[T][M+1]),d(b[T+1][M]),d(b[T][M])):(d(b[T][M+1]),d(b[T+1][M+1]),d(b[T+1][M]))}}function l(v){const x=new A;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const v=new A;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const y=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(y,1-C)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],y=o[v+2],C=o[v+4],S=Math.max(x,y,C),b=Math.min(x,y,C);S>.9&&b<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){const y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const v=new A,x=new A,y=new A,C=new A,S=new ct,b=new ct,T=new ct;for(let w=0,M=0;w<r.length;w+=9,M+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),C.copy(v).add(x).add(y).divideScalar(3);const L=p(C);_(S,M+0,v,L),_(b,M+2,x,L),_(T,M+4,y,L)}}function _(v,x,y,C){C<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.vertices,t.indices,t.radius,t.details)}}class Si extends Ol{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ol().fromJSON(s))}return this}}const y_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=uu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=E_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Os(r,o,e,a,c,f,0),o}};function uu(i,t,e,n,s){let r,o;if(s===O_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Fl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Fl(r,i[r],i[r+1],o);return o&&qr(o,o.next)&&(zs(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Me(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?S_(i,n,s,r):M_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=w_(_i(i),t,e),Os(i,t,e,n,s,r,2)):o===2&&b_(i,t,e,n,s,r):Os(_i(i),t,e,n,s,r,1);break}}}function M_(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qi(s,a,r,c,o,l,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S_(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=Va(f,g,t,e,n),v=Va(_,p,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&qi(a,h,c,u,l,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&qi(a,h,c,u,l,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&qi(a,h,c,u,l,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&qi(a,h,c,u,l,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function w_(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!qr(s,r)&&du(s,n,n.next,r)&&Fs(s,r)&&Fs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zs(n),zs(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function b_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D_(o,a)){let c=fu(o,a);o=_i(o,o.next),c=_i(c,c.next),Os(o,t,e,n,s,r,0),Os(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E_(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=uu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(I_(l));for(s.sort(T_),r=0;r<s.length;r++)e=A_(s[r],e);return e}function T_(i,t){return i.x-t.x}function A_(i,t){const e=C_(i,t);if(!e)return t;const n=fu(e,i);return _i(n,n.next),_i(e,e.next)}function C_(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&qi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Fs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&R_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function R_(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function P_(i,t,e,n){let s=i;do s.z===0&&(s.z=Va(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L_(s)}function L_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Va(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function I_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function D_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U_(i,t)&&(Fs(i,t)&&Fs(t,i)&&N_(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||qr(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function du(i,t,e,n){const s=xr(Me(i,t,e)),r=xr(Me(i,t,n)),o=xr(Me(e,n,i)),a=xr(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&vr(i,e,t)||r===0&&vr(i,n,t)||o===0&&vr(e,i,n)||a===0&&vr(e,t,n))}function vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function U_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&du(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function N_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fu(i,t){const e=new Ha(i.i,i.x,i.y),n=new Ha(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fl(i,t,e,n){const s=new Ha(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ha(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function O_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Is{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Is.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];zl(t),kl(n,t);let o=t.length;e.forEach(zl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,kl(n,e[c]);const a=y_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function zl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Kn extends te{constructor(t=new Si([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:F_;let x,y=!1,C,S,b,T;m&&(x=m.getSpacedPoints(h),y=!0,d=!1,C=m.computeFrenetFrames(h,!1),S=new A,b=new A,T=new A),d||(p=0,f=0,g=0,_=0);const w=a.extractPoints(l);let M=w.shape;const L=w.holes;if(!Is.isClockWise(M)){M=M.reverse();for(let Q=0,et=L.length;Q<et;Q++){const I=L[Q];Is.isClockWise(I)&&(L[Q]=I.reverse())}}const O=Is.triangulateShape(M,L),D=M;for(let Q=0,et=L.length;Q<et;Q++){const I=L[Q];M=M.concat(I)}function k(Q,et,I){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(et,I)}const F=M.length,H=O.length;function U(Q,et,I){let xt,nt,$;const it=Q.x-et.x,Mt=Q.y-et.y,ft=I.x-Q.x,P=I.y-Q.y,E=it*it+Mt*Mt,V=it*P-Mt*ft;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(E),st=Math.sqrt(ft*ft+P*P),J=et.x-Mt/j,It=et.y+it/j,vt=I.x-P/st,At=I.y+ft/st,Kt=((vt-J)*P-(At-It)*ft)/(it*P-Mt*ft);xt=J+it*Kt-Q.x,nt=It+Mt*Kt-Q.y;const lt=xt*xt+nt*nt;if(lt<=2)return new ct(xt,nt);$=Math.sqrt(lt/2)}else{let j=!1;it>Number.EPSILON?ft>Number.EPSILON&&(j=!0):it<-Number.EPSILON?ft<-Number.EPSILON&&(j=!0):Math.sign(Mt)===Math.sign(P)&&(j=!0),j?(xt=-Mt,nt=it,$=Math.sqrt(E)):(xt=it,nt=Mt,$=Math.sqrt(E/2))}return new ct(xt/$,nt/$)}const W=[];for(let Q=0,et=D.length,I=et-1,xt=Q+1;Q<et;Q++,I++,xt++)I===et&&(I=0),xt===et&&(xt=0),W[Q]=U(D[Q],D[I],D[xt]);const tt=[];let at,_t=W.concat();for(let Q=0,et=L.length;Q<et;Q++){const I=L[Q];at=[];for(let xt=0,nt=I.length,$=nt-1,it=xt+1;xt<nt;xt++,$++,it++)$===nt&&($=0),it===nt&&(it=0),at[xt]=U(I[xt],I[$],I[it]);tt.push(at),_t=_t.concat(at)}for(let Q=0;Q<p;Q++){const et=Q/p,I=f*Math.cos(et*Math.PI/2),xt=g*Math.sin(et*Math.PI/2)+_;for(let nt=0,$=D.length;nt<$;nt++){const it=k(D[nt],W[nt],xt);ot(it.x,it.y,-I)}for(let nt=0,$=L.length;nt<$;nt++){const it=L[nt];at=tt[nt];for(let Mt=0,ft=it.length;Mt<ft;Mt++){const P=k(it[Mt],at[Mt],xt);ot(P.x,P.y,-I)}}}const Nt=g+_;for(let Q=0;Q<F;Q++){const et=d?k(M[Q],_t[Q],Nt):M[Q];y?(b.copy(C.normals[0]).multiplyScalar(et.x),S.copy(C.binormals[0]).multiplyScalar(et.y),T.copy(x[0]).add(b).add(S),ot(T.x,T.y,T.z)):ot(et.x,et.y,0)}for(let Q=1;Q<=h;Q++)for(let et=0;et<F;et++){const I=d?k(M[et],_t[et],Nt):M[et];y?(b.copy(C.normals[Q]).multiplyScalar(I.x),S.copy(C.binormals[Q]).multiplyScalar(I.y),T.copy(x[Q]).add(b).add(S),ot(T.x,T.y,T.z)):ot(I.x,I.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){const et=Q/p,I=f*Math.cos(et*Math.PI/2),xt=g*Math.sin(et*Math.PI/2)+_;for(let nt=0,$=D.length;nt<$;nt++){const it=k(D[nt],W[nt],xt);ot(it.x,it.y,u+I)}for(let nt=0,$=L.length;nt<$;nt++){const it=L[nt];at=tt[nt];for(let Mt=0,ft=it.length;Mt<ft;Mt++){const P=k(it[Mt],at[Mt],xt);y?ot(P.x,P.y+x[h-1].y,x[h-1].x+I):ot(P.x,P.y,u+I)}}}Y(),Z();function Y(){const Q=s.length/3;if(d){let et=0,I=F*et;for(let xt=0;xt<H;xt++){const nt=O[xt];dt(nt[2]+I,nt[1]+I,nt[0]+I)}et=h+p*2,I=F*et;for(let xt=0;xt<H;xt++){const nt=O[xt];dt(nt[0]+I,nt[1]+I,nt[2]+I)}}else{for(let et=0;et<H;et++){const I=O[et];dt(I[2],I[1],I[0])}for(let et=0;et<H;et++){const I=O[et];dt(I[0]+F*h,I[1]+F*h,I[2]+F*h)}}n.addGroup(Q,s.length/3-Q,0)}function Z(){const Q=s.length/3;let et=0;ht(D,et),et+=D.length;for(let I=0,xt=L.length;I<xt;I++){const nt=L[I];ht(nt,et),et+=nt.length}n.addGroup(Q,s.length/3-Q,1)}function ht(Q,et){let I=Q.length;for(;--I>=0;){const xt=I;let nt=I-1;nt<0&&(nt=Q.length-1);for(let $=0,it=h+p*2;$<it;$++){const Mt=F*$,ft=F*($+1),P=et+xt+Mt,E=et+nt+Mt,V=et+nt+ft,j=et+xt+ft;mt(P,E,V,j)}}}function ot(Q,et,I){c.push(Q),c.push(et),c.push(I)}function dt(Q,et,I){St(Q),St(et),St(I);const xt=s.length/3,nt=v.generateTopUV(n,s,xt-3,xt-2,xt-1);Bt(nt[0]),Bt(nt[1]),Bt(nt[2])}function mt(Q,et,I,xt){St(Q),St(et),St(xt),St(et),St(I),St(xt);const nt=s.length/3,$=v.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);Bt($[0]),Bt($[1]),Bt($[3]),Bt($[1]),Bt($[2]),Bt($[3])}function St(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function Bt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ur[s.type]().fromJSON(s)),new Kn(n,t.options)}}const F_={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-u),new ct(d,1-g),new ct(_,1-m)]:[new ct(a,1-c),new ct(h,1-u),new ct(f,1-g),new ct(p,1-m)]}};function z_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fs extends mc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fs(t.radius,t.detail)}}class gc extends te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new A,g=new ct;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const v=m+p,x=v,y=v+n+1,C=v+n+2,S=v+1;a.push(x,y,S),a.push(y,C,S)}}this.setIndex(a),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class be extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new A,d=new A,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const v=[],x=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const S=C/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(S+y,1-x),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const x=h[m][v+1],y=h[m][v],C=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(x,y,S),(m!==n-1||c<Math.PI)&&f.push(y,C,S)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rs extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ks extends te{constructor(t=new lu(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,c=new A,l=new ct;let h=new A;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),v(),m()}function p(x){h=t.getPointAt(x/e,h);const y=o.normals[x],C=o.binormals[x];for(let S=0;S<=s;S++){const b=S/s*Math.PI*2,T=Math.sin(b),w=-Math.cos(b);c.x=w*y.x+T*C.x,c.y=w*y.y+T*C.y,c.z=w*y.z+T*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const C=(s+1)*(x-1)+(y-1),S=(s+1)*x+(y-1),b=(s+1)*x+y,T=(s+1)*(x-1)+y;g.push(C,S,T),g.push(S,b,T)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)l.x=x/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ks(new Ur[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ne extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nr extends Mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Bl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class k_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const B_=new k_;class _c{constructor(t){this.manager=t!==void 0?t:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_c.DEFAULT_MATERIAL_NAME="__DEFAULT";class G_ extends _c{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Bl.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Ns("img");function c(){h(),Bl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class pu extends _c{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,o=new G_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class vc extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class V_ extends vc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Po=new Xt,Gl=new A,Vl=new A;class mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hl=new Xt,Ss=new A,Lo=new A;class H_ extends mu{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ss),Lo.copy(n.position),Lo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lo),n.updateMatrixWorld(),s.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl)}}class Yr extends vc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new H_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class W_ extends mu{constructor(){super(new Kh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class X_ extends vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new W_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class q_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wl(){return performance.now()}const Xl=new Xt;class gu{constructor(t,e,n=0,s=1/0){this.ray=new cc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xl),this}intersectObject(t,e=!0,n=[]){return Wa(t,this,n,e),n.sort(ql),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wa(t[s],this,n,e);return n.sort(ql),n}}function ql(i,t){return i.distance-t.distance}function Wa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Wa(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ka);class Y_{constructor(){this.listeners=new Map}on(t,e){return this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(e),()=>this.off(t,e)}off(t,e){const n=this.listeners.get(t);n&&n.delete(e)}emit(t,e){const n=this.listeners.get(t);if(n)for(const s of[...n])s(e)}}const Yl={REALITY:"reality",DREAM:"dream"},Z_={reality:"유몽매의 현실",dream:"두여낭의 꿈"};class $_{constructor(t){this.bus=t,this.current=Yl.REALITY}get isDream(){return this.current===Yl.DREAM}set(t){if(t===this.current)return;const e=this.current;this.current=t,this.bus.emit("world:changed",{world:t,prev:e})}}const j_="./",vi=i=>`${j_}assets/${i}`,_u={peony:{name:"모란",file:"ui/pattern-lantern-a.png",color:"#f0a0b4"},lotus:{name:"연꽃",file:"ui/pattern-lantern-b.png",color:"#f6b7c8"},petal:{name:"꽃잎",file:"ui/pattern-lantern-c.png",color:"#ffc8d4"}},xc={book:vi("ui/clue-book-page.png"),title:vi("ui/title-bg.png")},vu={유몽매:vi("portraits/portrait-yumongmae.png.png"),두여낭:vi("portraits/portrait-duyeonang.png.png")},K_={유몽매:vi("portraits/portrait-yumongmae-full.png.png"),두여낭:vi("portraits/portrait-duyeonang-full.png.png")};function J_(i,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#3a2328",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.strokeStyle=t,n.lineWidth=6,n.stroke(),n.fillStyle=t,n.font="bold 64px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,128,132);const s=new mi(e);return s.colorSpace=Ce,s}async function Q_(){const i=new pu,t={};return await Promise.all(Object.entries(_u).map(async([e,n])=>{try{const s=await i.loadAsync(vi(n.file));s.colorSpace=Ce,s.anisotropy=4,t[e]=s}catch(s){console.warn(`[에셋] ${n.file} 을(를) 불러오지 못해 대체 그림을 사용합니다.`,s),t[e]=J_(n.name,n.color)}})),{patterns:t}}const tv={stone:{mode:0,scale:.9,albedo:.3,rough:.25,bump:.025,moss:.7},flagstone:{mode:0,scale:1.1,albedo:.38,rough:.22,bump:.03,moss:.6},rock:{mode:0,scale:.75,albedo:.42,rough:.2,bump:.05,moss:1},soil:{mode:4,scale:.4,albedo:.42,rough:.12,bump:.02,moss:.5},plaster:{mode:3,scale:.6,albedo:.22,rough:.12,bump:.008,moss:.55},tiles:{mode:2,scale:3.2,albedo:.3,rough:.18,bump:.05,moss:.65},wood:{mode:1,scale:1.6,albedo:.32,rough:.2,bump:.012,moss:.2},lacquer:{mode:1,scale:1.4,albedo:.16,rough:.12,bump:.005,moss:.15},oldwood:{mode:1,scale:1.8,albedo:.42,rough:.22,bump:.02,moss:.35},bark:{mode:1,scale:3,albedo:.48,rough:.12,bump:.04,moss:.6},water:{mode:5,scale:1,albedo:0,rough:0,bump:.09,moss:0,envBoost:2.4}},Zl={ground:"soil",path:"flagstone",stone:"stone",stoneDark:"stone",rock:"rock",plaster:"plaster",roofTile:"tiles",woodRed:"lacquer",woodDark:"wood",door:"oldwood",bark:"bark",lanternStone:"stone",water:"water"};function ev(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function nv(i,t,e){const n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=i();const s=(o,a)=>n[(a%e+e)%e*t+(o%t+t)%t],r=o=>o*o*(3-2*o);return(o,a)=>{const c=o*t,l=a*e,h=Math.floor(c),u=Math.floor(l),d=r(c-h),f=r(l-u),g=s(h,u)+(s(h+1,u)-s(h,u))*d,_=s(h,u+1)+(s(h+1,u+1)-s(h,u+1))*d;return g+(_-g)*f}}function Io(i,t,e,n=1){const s=[];for(let r=0;r<e;r++){const o=t*2**r;s.push(nv(i,o,Math.max(1,Math.round(o*n))))}return(r,o)=>{let a=0,c=.5,l=0;for(const h of s)a+=h(r,o)*c,l+=c,c*=.5;return a/l}}function iv(i,t){const e=[];for(let n=0;n<t;n++)for(let s=0;s<t;s++)e.push([(s+i())/t,(n+i())/t]);return(n,s)=>{let r=9,o=9;const a=Math.floor(n*t),c=Math.floor(s*t);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){const u=a+h,d=c+l,f=e[(d%t+t)%t*t+(u%t+t)%t],g=f[0]+Math.floor(u/t),_=f[1]+Math.floor(d/t),p=Math.hypot(n-g,s-_);p<r?(o=r,r=p):p<o&&(o=p)}return Math.min(1,(o-r)*t*1.4)}}let Do=null;function sv(){if(Do)return Do;const i=256,t=ev(20261117),e=Io(t,4,4),n=Io(t,16,4),s=iv(t,6),r=Io(t,8,3,.25),o=new Uint8Array(i*i*4);for(let c=0;c<i;c++)for(let l=0;l<i;l++){const h=l/i,u=c/i,d=(c*i+l)*4;o[d]=Math.round(e(h,u)*255),o[d+1]=Math.round(n(h,u)*255),o[d+2]=Math.round(s(h,u)*255),o[d+3]=Math.round(r(h,u)*255)}const a=new ru(o,i,i,rn);return a.wrapS=a.wrapT=$n,a.magFilter=fn,a.minFilter=Wn,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=Cn,a.needsUpdate=!0,Do=a,a}const Ki={uTriNoise:{value:null},uTriBlend:{value:0},uTriTime:{value:0}},rv=`
varying vec3 vTriPos;
varying vec3 vTriNormal;
`,ov=`
{
  vec4 triWp = vec4(transformed, 1.0);
  vec3 triN = objectNormal;
  #ifdef USE_INSTANCING
    triWp = instanceMatrix * triWp;
    triN = mat3(instanceMatrix) * triN;
  #endif
  triWp = modelMatrix * triWp;
  vTriPos = triWp.xyz;
  vTriNormal = normalize(mat3(modelMatrix) * triN);
}
`,av=`
uniform sampler2D uTriNoise;
uniform float uTriBlend;
uniform float uTriTime;
uniform vec4 uTriA; // scale, albedo, rough, bump
uniform float uTriMoss;
varying vec3 vTriPos;
varying vec3 vTriNormal;
float triH = 0.0;
float triRough = 0.0;

vec4 triSample(vec3 p, vec3 w, float s) {
  return texture2D(uTriNoise, p.zy * s) * w.x
       + texture2D(uTriNoise, p.xz * s) * w.y
       + texture2D(uTriNoise, p.xy * s) * w.z;
}

vec3 triPerturb(vec3 surfPos, vec3 surfNorm, vec2 dHdxy, float faceDir) {
  vec3 sx = normalize(dFdx(surfPos));
  vec3 sy = normalize(dFdy(surfPos));
  vec3 r1 = cross(sy, surfNorm);
  vec3 r2 = cross(surfNorm, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`,cv=`
{
  vec3 tn = normalize(vTriNormal);
  vec3 tw = pow(abs(tn), vec3(4.0));
  tw /= (tw.x + tw.y + tw.z);
  vec3 tp = vTriPos;
  float S = uTriA.x;
  float weather = mix(1.0, 0.35, uTriBlend); // 현실일수록 풍화·이끼가 강함
  vec4 m = triSample(tp, tw, S * 0.23);
  vec4 d = triSample(tp, tw, S);
  float v = 0.0;
  float moss = 0.0;

  #if TRI_MODE == 0
    // 돌: 얼룩 + 알갱이 + 갈라진 금
    // 금은 가늘게, 일부 영역에만 (규칙적인 모자이크처럼 보이지 않도록)
    float crack = (1.0 - smoothstep(0.0, 0.06, d.b)) * smoothstep(0.45, 0.7, m.g);
    v = (m.r - 0.5) * 0.9 + (d.g - 0.5) * 0.6 - crack * 0.3;
    triH = d.g * 0.6 + m.r * 0.4 - crack * 0.5;
    moss = smoothstep(0.5, 0.78, m.b * 0.6 + m.a * 0.4 + max(tn.y, 0.0) * 0.25);
  #elif TRI_MODE == 1
    // 나뭇결: 세로로 길게 늘린 노이즈
    float g1 = texture2D(uTriNoise, vec2((tp.x + tp.z) * S * 2.2, tp.y * S * 0.09)).g;
    float g2 = texture2D(uTriNoise, vec2((tp.x - tp.z) * S * 0.9 + 0.37, tp.y * S * 0.05)).r;
    float grain = g1 * 0.65 + g2 * 0.35;
    v = (grain - 0.5) * 1.1 + (m.r - 0.5) * 0.4;
    triH = grain;
    moss = smoothstep(0.62, 0.85, m.b * 0.7 + max(tn.y, 0.0) * 0.3);
  #elif TRI_MODE == 2
    // 기와: 경사 방향으로 이어지는 골 + 가로 줄
    float across = abs(tn.x) > abs(tn.z) ? tp.z : tp.x;
    float ridge = 1.0 - abs(fract(across * S) - 0.5) * 2.0;
    ridge = smoothstep(0.0, 1.0, ridge);
    float course = smoothstep(0.0, 0.18, fract(tp.y * S * 1.6 + d.r * 0.15));
    v = ridge * 0.35 + course * 0.2 - 0.3 + (m.r - 0.5) * 0.5 + (d.g - 0.5) * 0.25;
    triH = ridge * 0.7 + course * 0.3 + d.g * 0.1;
    moss = smoothstep(0.55, 0.8, m.b * 0.6 + (1.0 - ridge) * 0.4);
  #elif TRI_MODE == 3
    // 회벽: 위에서 흘러내린 얼룩 + 아래쪽 흙때
    // 얼룩 줄은 넓고 불규칙하게(큰 얼룩과 곱해 군데군데만), 옅게
    float streak = texture2D(uTriNoise, vec2((tp.x + tp.z) * 0.11, tp.y * 0.03)).a;
    streak = smoothstep(0.55, 0.85, streak) * smoothstep(0.35, 0.65, m.r);
    float dirt = 1.0 - smoothstep(0.2, 1.4, tp.y);
    v = (m.r - 0.5) * 0.5 + (d.g - 0.5) * 0.2 - streak * 0.35 * weather - dirt * 0.5 * weather;
    triH = d.g;
    moss = dirt * smoothstep(0.4, 0.7, m.b);
  #elif TRI_MODE == 4
    // 흙바닥: 큰 얼룩 + 아주 큰 변화 + 잔 알갱이
    float huge = texture2D(uTriNoise, tp.xz * 0.031).r;
    v = (m.r - 0.5) * 0.8 + (huge - 0.5) * 0.9 + (d.g - 0.5) * 0.45;
    triH = d.g * 0.7 + d.b * 0.3;
    moss = smoothstep(0.55, 0.8, m.b * 0.5 + huge * 0.5);
  #elif TRI_MODE == 5
    // 물: 서로 다른 방향으로 천천히 흐르는 두 겹의 잔물결
    float t = uTriTime;
    float w1 = texture2D(uTriNoise, tp.xz * 0.11 + vec2(t * 0.012, t * 0.008)).r;
    float w2 = texture2D(uTriNoise, tp.xz * 0.37 - vec2(t * 0.02, -t * 0.028)).g;
    triH = w1 * 0.8 + w2 * 0.5;
    // 물결 마루는 밝게, 골은 어둡게 (하늘이 고르게 비쳐도 물결이 보이도록)
    diffuseColor.rgb *= mix(0.78, 1.18, smoothstep(0.35, 1.0, triH));
  #endif

  #if TRI_MODE != 5
    diffuseColor.rgb *= clamp(1.0 + v * uTriA.y * 2.0 * mix(1.0, 0.75, uTriBlend), 0.25, 1.6);
    float mossAmt = moss * uTriMoss * weather;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.62, 0.7, 0.58), vec3(0.85, 0.95, 0.75), uTriBlend), mossAmt * 0.7);
    triRough = (d.r - 0.5) * uTriA.z * 2.0 + mossAmt * 0.12;
  #endif
}
`,lv=`
roughnessFactor = clamp(roughnessFactor + triRough, 0.04, 1.0);
`,hv=`
{
  #if TRI_MODE == 5
    float triFade = 1.0 - smoothstep(35.0, 90.0, length(vViewPosition)); // 물결은 멀리까지
  #else
    float triFade = 1.0 - smoothstep(18.0, 45.0, length(vViewPosition)); // 멀리서는 요철을 줄여 반짝임 방지
  #endif
  vec2 triD = vec2(dFdx(triH), dFdy(triH)) * uTriA.w * triFade;
  normal = triPerturb(-vViewPosition, normal, triD, faceDirection);
}
`;function uv(i,t){const e=tv[t];if(!e)return i;Ki.uTriNoise.value||(Ki.uTriNoise.value=sv());const n={uTriA:{value:new ue(e.scale,e.albedo,e.rough,e.bump)},uTriMoss:{value:e.moss}};return i.defines={...i.defines||{},TRI_MODE:e.mode},e.envBoost&&(i.envMapIntensity=e.envBoost),i.userData.surface=t,i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ki,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${rv}`).replace("#include <project_vertex>",`#include <project_vertex>
${ov}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${av}`).replace("#include <map_fragment>",`#include <map_fragment>
${cv}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${lv}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${hv}`)},i.customProgramCacheKey=()=>`surface-${e.mode}`,i.needsUpdate=!0,i}const dv={ground:[{color:"#3a403c"},{color:"#7fa05a"}],path:[{color:"#62676c"},{color:"#d8c8ae"}],stone:[{color:"#7a7f86"},{color:"#e2d4be"}],stoneDark:[{color:"#4f545b"},{color:"#a99b8a"}],rock:[{color:"#5b6067",roughness:.95},{color:"#a6a08a",roughness:.9}],plaster:[{color:"#8f949a"},{color:"#f4e7d9"}],roofTile:[{color:"#2b3036"},{color:"#5b4750"}],woodRed:[{color:"#4e2c2a"},{color:"#b3332b",emissive:"#3a0a06",emissiveIntensity:.3}],woodDark:[{color:"#36302d"},{color:"#6f3a28"}],gold:[{color:"#5f5b52"},{color:"#e3b65c",emissive:"#6a4410",emissiveIntensity:.5}],bark:[{color:"#282728"},{color:"#5a3a2c"}],water:[{color:"#1a232c",roughness:.06,metalness:.4},{color:"#8cc3c6",roughness:.05,metalness:.25}],curtain:[{color:"#b7bdc6",opacity:.25},{color:"#ffd1dc",opacity:.5}],paperLamp:[{color:"#4a4544"},{color:"#e2533f",emissive:"#ff7a3a",emissiveIntensity:1.1}],lanternStone:[{color:"#80858b"},{color:"#e6d9c2"}],outerTrees:[{color:"#343a42"},{color:"#d79aae"}],door:[{color:"#3b2624"},{color:"#9c2a24"}]};class fv{constructor(){this.entries=[],this.cache=new Map,this.blend=0,this.realityOnly=[],this.dreamOnly=[]}named(t,e={}){const n=t+JSON.stringify(e);if(this.cache.has(n))return this.cache.get(n);const[s,r]=dv[t],o=this.material(s,r,e);return Zl[t]&&uv(o,Zl[t]),this.cache.set(n,o),o}material(t,e={},n={}){const s=new ne({roughness:t.roughness??.85,metalness:t.metalness??0,...n}),r={m:s,cR:new gt(t.color),cD:new gt(e.color??t.color),eR:new gt(t.emissive??"#000000"),eD:new gt(e.emissive??t.emissive??"#000000"),eiR:t.emissiveIntensity??1,eiD:e.emissiveIntensity??t.emissiveIntensity??1,oR:t.opacity??1,oD:e.opacity??t.opacity??1,rR:t.roughness??s.roughness,rD:e.roughness??t.roughness??s.roughness,mR:t.metalness??s.metalness,mD:e.metalness??t.metalness??s.metalness};return(r.oR<1||r.oD<1)&&(s.transparent=!0,s.depthWrite=!1),this.entries.push(r),this.applyEntry(r,this.blend),s}reality(t){return this.realityOnly.push(t),t.visible=this.blend<.5,t}dream(t){return this.dreamOnly.push(t),t.visible=this.blend>=.5,t}setBlend(t){this.blend=t;for(const e of this.entries)this.applyEntry(e,t);Ki.uTriBlend.value=t}tick(t){Ki.uTriTime.value+=t}setVisibleWorld(t){const e=t==="dream";for(const n of this.realityOnly)n.visible=!e;for(const n of this.dreamOnly)n.visible=e}applyEntry(t,e){t.m.color.lerpColors(t.cR,t.cD,e),t.m.emissive.lerpColors(t.eR,t.eD,e),t.m.emissiveIntensity=t.eiR+(t.eiD-t.eiR)*e,t.m.opacity=t.oR+(t.oD-t.oR)*e,t.m.roughness=t.rR+(t.rD-t.rR)*e,t.m.metalness=t.mR+(t.mD-t.mR)*e}}const $l={reality:{sky:"#58616e",fog:"#646d79",fogDensity:.03,hemiSky:"#9eabc0",hemiGround:"#20242a",hemiIntensity:.7,sun:"#b4c6e6",sunIntensity:1.25,exposure:.95,skyZenith:"#323a47",skyGround:"#262a31",glow:"#c3d0e6",glowStrength:.45,envIntensity:.55},dream:{sky:"#f0c3c2",fog:"#f2cfc6",fogDensity:.014,hemiSky:"#ffe4cf",hemiGround:"#8a6450",hemiIntensity:.95,sun:"#ffd398",sunIntensity:2.6,exposure:1.05,skyZenith:"#e7a3b5",skyGround:"#c9a08c",glow:"#fff0cf",glowStrength:1,envIntensity:.5}},ki=(i,t,e)=>i+(t-i)*e,pv=`
  varying vec3 vDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vDir = normalize(wp.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,mv=`
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uGlow;
  uniform vec3 uSunDir;
  uniform float uGlowStrength;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, h));
    col = mix(col, uGround, smoothstep(0.0, -0.25, h));
    float s = max(dot(d, uSunDir), 0.0);
    col += uGlow * (pow(s, 48.0) * 0.55 + pow(s, 6.0) * 0.18) * uGlowStrength;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function jl(i){return new Un({uniforms:{uZenith:{value:new gt},uHorizon:{value:new gt},uGround:{value:new gt},uGlow:{value:new gt},uSunDir:{value:i.clone()},uGlowStrength:{value:1}},vertexShader:pv,fragmentShader:mv,side:qe,depthWrite:!1,fog:!1})}class gv{constructor(t,e,n){this.scene=t,this.renderer=e,this.R=this.toColors($l.reality),this.D=this.toColors($l.dream),t.background=new gt,t.fog=new dc(new gt,.03),this.hemi=new V_,t.add(this.hemi),this.sun=new X_,this.sun.position.set(-26,40,20),this.sun.target.position.set(0,0,-4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const s=this.sun.shadow.camera;s.left=-42,s.right=42,s.top=46,s.bottom=-46,s.near=1,s.far=130,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target);const r=this.sun.position.clone().normalize(),o=new pt(new be(5,24,16),new Ne({color:"#dfe6f2",fog:!1}));o.position.copy(r.clone().multiplyScalar(160)),t.add(n.reality(o));const a=new pt(new be(14,24,16),new Ne({color:"#fff0d6",fog:!1,transparent:!0,opacity:.85}));a.position.copy(r.clone().multiplyScalar(170)),t.add(n.dream(a)),this.skyMat=jl(r),this.skyDome=new pt(new be(300,40,20),this.skyMat),this.skyDome.renderOrder=-1,this.skyDome.frustumCulled=!1,this.skyDome.userData.noShadow=!0,t.add(this.skyDome),this.envR=this.bakeEnvironment(this.R,r),this.envD=this.bakeEnvironment(this.D,r),this.setBlend(0)}toColors(t){return{...t,sky:new gt(t.sky),fog:new gt(t.fog),hemiSky:new gt(t.hemiSky),hemiGround:new gt(t.hemiGround),sun:new gt(t.sun),skyZenith:new gt(t.skyZenith),skyGround:new gt(t.skyGround),glow:new gt(t.glow)}}bakeEnvironment(t,e){const n=new iu,s=jl(e);s.uniforms.uZenith.value.copy(t.skyZenith),s.uniforms.uHorizon.value.copy(t.fog),s.uniforms.uGround.value.copy(t.skyGround),s.uniforms.uGlow.value.copy(t.glow),s.uniforms.uGlowStrength.value=t.glowStrength,n.add(new pt(new be(10,32,16),s));const r=new za(this.renderer),o=r.fromScene(n,.02);return r.dispose(),s.dispose(),o.texture}setBlend(t){const{R:e,D:n}=this;this.scene.background.lerpColors(e.sky,n.sky,t),this.scene.fog.color.lerpColors(e.fog,n.fog,t),this.scene.fog.density=ki(e.fogDensity,n.fogDensity,t),this.hemi.color.lerpColors(e.hemiSky,n.hemiSky,t),this.hemi.groundColor.lerpColors(e.hemiGround,n.hemiGround,t),this.hemi.intensity=ki(e.hemiIntensity,n.hemiIntensity,t),this.sun.color.lerpColors(e.sun,n.sun,t),this.sun.intensity=ki(e.sunIntensity,n.sunIntensity,t),this.renderer.toneMappingExposure=ki(e.exposure,n.exposure,t);const s=this.skyMat.uniforms;s.uZenith.value.lerpColors(e.skyZenith,n.skyZenith,t),s.uHorizon.value.copy(this.scene.fog.color),s.uGround.value.lerpColors(e.skyGround,n.skyGround,t),s.uGlow.value.lerpColors(e.glow,n.glow,t),s.uGlowStrength.value=ki(e.glowStrength,n.glowStrength,t),this.scene.environment=t<.5?this.envR:this.envD,this.scene.environmentIntensity=ki(e.envIntensity,n.envIntensity,t)}}const Ct={garden:{minX:-24,maxX:24,minZ:-30,maxZ:30},wall:{height:3.2,thickness:.6},start:{x:0,z:26,yaw:0},gate:{x:0,z:-30,opening:4.4},courtyard:{minX:-6,maxX:6,minZ:-38,maxZ:-30,endTriggerZ:-33.5},stream:{minZ:-3.5,maxZ:3.5},pond:{x:11,z:1,rx:7,rz:6},bridge:{x:0,halfWidth:1.3,walkHalfWidth:1,halfLength:5.2,height:1.3},pavilion:{x:12,z:-11,half:4,height:.8,stairs:{minX:6,maxX:8,minZ:-12.5,maxZ:-9.5}},bookTable:{x:12,z:-11},flowerDevice:{x:-10,z:15},lanterns:[{id:"lanternA",label:"A",pattern:"peony",x:3.5,z:-14.5,startDir:0,correctDir:1,flower:{x:5.4,z:-16.6}},{id:"lanternB",label:"B",pattern:"lotus",x:-3,z:-6.5,startDir:3,correctDir:2,flower:{x:-3.4,z:-2}},{id:"lanternC",label:"C",pattern:"petal",x:-1.8,z:12,startDir:2,correctDir:0,flower:{x:-6.2,z:10.2}}],paths:[{x1:0,z1:29,x2:0,z2:5,w:2.4},{x1:0,z1:-5,x2:0,z2:-29.6,w:2.4},{x1:0,z1:-11,x2:6,z2:-11,w:2},{x1:0,z1:15,x2:-8.6,z2:15,w:1.8},{x1:0,z1:-32,x2:0,z2:-37,w:2.4}],trees:[{x:-4.6,z:21,s:1.25},{x:8.5,z:20,s:1},{x:-15,z:4.5,s:1.1},{x:16,z:13,s:1},{x:-14,z:-14,s:1.15},{x:19.5,z:-22,s:.95},{x:-17,z:-24,s:1.05},{x:7,z:-23,s:.9},{x:-8,z:-19.5,s:1},{x:20.5,z:22,s:.9},{x:-18.5,z:21,s:.95}],rocks:[{x:-12.2,z:17.6,s:1.2},{x:-12.8,z:12.6,s:.9},{x:-7.8,z:17.8,s:.7},{x:-13.6,z:15.2,s:1.4},{x:5.6,z:6.4,s:.8},{x:-6.5,z:4.6,s:.9},{x:18.5,z:-5.5,s:1.1},{x:-20,z:9,s:1.3},{x:14,z:-18.5,s:.9},{x:-3.8,z:-15,s:.8},{x:21,z:6,s:1},{x:-10,z:-6,s:.9}],peonyBushes:[{x:-6,z:22.5},{x:4.5,z:23.5},{x:-5.5,z:-9.5},{x:4.2,z:-8},{x:-12,z:-3.5},{x:15.5,z:-5.8},{x:9,z:14},{x:-17,z:-8},{x:16.5,z:-26.5},{x:-10,z:-26.5},{x:10,z:-27},{x:3.5,z:16.5},{x:-2.6,z:-24},{x:3,z:-26.5},{x:20,z:17},{x:-20.5,z:0}],gallery:{x:-20.6,minZ:-18,maxZ:18,step:3},places:[{id:"bridge",box:{minX:-1.3,maxX:1.3,minZ:-4,maxZ:4}},{id:"pavilion",box:{minX:8.2,maxX:15.8,minZ:-14.8,maxZ:-7.2}},{id:"rockgarden",circle:{x:-9.5,z:15,r:3.6}},{id:"pond",circle:{x:6.2,z:9,r:2.6}},{id:"gate",box:{minX:-3.5,maxX:3.5,minZ:-29.5,maxZ:-25.5}}],glyphFragments:[{id:"glyph1",key:"chrysanthemum",x:-16.5,z:11.5,rot:.4},{id:"glyph2",key:"peony",x:6.4,z:18.6,rot:-.7},{id:"glyph3",key:"lotus",x:3,z:9.2,rot:1.1},{id:"glyph4",key:"orchid",x:18.2,z:-13.2,rot:-.2},{id:"glyph5",key:"petal",x:-7,z:-12.6,rot:2.2}]},un={flowerOrder:["peony","lotus","petal"],lanternOrder:["lanternA","lanternB","lanternC"],steleGlyphs:["peony","lotus","petal"]};function oe(i=1){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function xu(i,t,e=0,n=0,s=0){const r=new pt(i,t);return r.position.set(e,n,s),r}function Jt(i,t,e,n,s=0,r=0,o=0){return xu(new Ee(i,t,e),n,s,r,o)}function di(i,t,e,n,s=0,r=0,o=0,a=12){return xu(new ge(i,t,e,a),n,s,r,o)}function Kl(i,t){const e=i.map(([o,a])=>new ct(o,a)),n=new ds(e,4),s=new pt(n,t);s.rotation.y=Math.PI/4;const r=new Ht;return r.add(s),r}const _v=new A(0,1,0);function vv(i,t,e,n,s=6){const r=new A().subVectors(t,i),o=r.length(),a=new ge(n,e,o,s,1),c=new ye().setFromUnitVectors(_v,r.normalize()),l=new Xt().compose(new A().addVectors(i,t).multiplyScalar(.5),c,new A(1,1,1));return a.applyMatrix4(l),a}function xv(i,t=!0,e=!0){i.traverse(n=>{n.isMesh&&!n.userData.noShadow&&(n.castShadow=t,n.receiveShadow=e)})}function Or(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64);const r=new mi(e);return r.colorSpace=Ce,r}const Fr=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Jl=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);function tn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new te;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Ql(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=Ql(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ql(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Oe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ve=new A(0,1,0),yv=new gt("#66713c"),Xa=2.4,yu=2.8;function Mv(i,t,e,n,s,r){const o=s-e,a=r-n,c=o*o+a*a,l=c>0?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)):0;return Math.hypot(i-(e+o*l),t-(n+a*l))}function Mu(i,t,e,n,s){const r=Ct,o=r.garden;if(t<.2||i<o.minX+1.1||i>o.maxX-1.1||e<o.minZ+1||e>o.maxZ-1||i<r.gallery.x+1.2&&e>r.gallery.minZ-1.5&&e<r.gallery.maxZ+1.5&&t<5.5)return!1;const a=r.pavilion;if(Math.abs(i-a.x)<a.half+2.4&&Math.abs(e-a.z)<a.half+2.4&&t<10||Math.abs(i-r.gate.x)<4.6&&e<r.gate.z+2.6&&t<6.5)return!1;for(const h of r.lanterns)if(Math.hypot(i-h.x,e-h.z)<1.8&&t<4||Math.hypot(i-h.flower.x,e-h.flower.z)<2.8&&t<6.5)return!1;const c=r.flowerDevice;if(Math.hypot(i-c.x,e-c.z)<2.2&&t<4||Math.hypot(i-n,e-s)>1&&t<Xa)return!1;if(t<yu){for(const h of r.paths)if(Mv(i,e,h.x1,h.z1,h.x2,h.z2)<h.w/2+.3)return!1}return!0}function Sv(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function th(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,a=t-s,c=e-r,l=o*o*(3-2*o),h=a*a*(3-2*a),u=c*c*(3-2*c);let d=0;for(let f=0;f<2;f++)for(let g=0;g<2;g++)for(let _=0;_<2;_++)d+=Sv(n+f,s+g,r+_)*(f?l:1-l)*(g?h:1-h)*(_?u:1-u);return d}function Xn(i,t,e,n,s,r){const o=new ss(i,!1,"centripetal"),a=i.length-1,c=k=>{const F=k*a,H=Math.min(a-1,Math.floor(F));return t[H]+(t[H+1]-t[H])*(F-H)},l=[],h=[],u=[],d=[],f=[],g=[],_=new A,p=new A,m=new A,v=new A,x=new A,y=new A,C=new A,S=new ye,b=[.85,.65,.3,0][s],T=[.1,.07,.03,0][s],w=yv,M=t[0],L=Math.max(1,Math.round(Math.PI*2*M/1.1));let N=0;for(let k=0;k<=n;k++){const F=k/n;o.getPoint(F,x),o.getTangent(F,_).normalize(),k===0?(m.set(0,0,1),Math.abs(_.dot(m))>.9&&m.set(1,0,0),m.addScaledVector(_,-m.dot(_)).normalize()):(S.setFromUnitVectors(p,_),m.applyQuaternion(S),N+=x.distanceTo(y)),v.crossVectors(_,m).normalize(),m.crossVectors(v,_).normalize();const H=c(F);g.push({p:x.clone(),r:H});for(let U=0;U<=e;U++){const W=U/e*Math.PI*2;C.copy(m).multiplyScalar(Math.cos(W)).addScaledVector(v,Math.sin(W));const tt=1+T*(th(x.x*3.1+C.x*1.7,x.y*2.3+C.y*1.7,x.z*3.1+C.z*1.7)-.5)*2;l.push(x.x+C.x*H*tt,x.y+C.y*H*tt,x.z+C.z*H*tt),h.push(C.x,C.y,C.z),u.push(U/e*L,N/1.5);const at=Zn.smoothstep(C.y,.2,.85),_t=th(x.x*1.3+7,x.y*1.1,x.z*1.3-3),Nt=s===0?Zn.smoothstep(.9-x.y,0,.6)*.5:0,Y=Math.min(1,(at*Zn.smoothstep(_t,.35,.7)+Nt)*b);d.push(r.r+(w.r-r.r)*Y,r.g+(w.g-r.g)*Y,r.b+(w.b-r.b)*Y)}p.copy(_),y.copy(x)}const O=e+1;for(let k=0;k<n;k++)for(let F=0;F<e;F++){const H=k*O+F,U=H+O;f.push(H,U,H+1,U,U+1,H+1)}const D=new te;return D.setAttribute("position",new Rt(l,3)),D.setAttribute("normal",new Rt(h,3)),D.setAttribute("uv",new Rt(u,2)),D.setAttribute("color",new Rt(d,3)),D.setIndex(f),{geo:D,curve:o,radiusAt:c,samples:g}}function Uo(i,t,e,n){const s=Math.sin(e),r=Math.cos(e);for(let o=.6;o<=n+.01;o+=.2)for(const a of[3.2,4.4])if(!Mu(i+s*o,a,t+r*o,i,t))return o-.2;return n}function eh(i,t,e,n,s=12){for(let r=0;r<s;r++){for(const c of i.slice(1))Math.hypot(c.x-e,c.z-n)>1&&c.y<Xa+.1&&(c.y=Xa+.1);let o=!0;const a=new ss(i,!1,"centripetal");for(let c=2;c<=16;c++){const l=a.getPoint(c/16);if(!Mu(l.x,l.y,l.z,e,n)){if(Math.hypot(l.x-e,l.z-n)>1&&l.y<yu+.3)for(const u of i.slice(1))u.y+=.25;else for(const u of i.slice(1))u.lerp(t,.15);o=!1;break}}if(o)return!0}return!1}const No=(i,t)=>t.set(i()-.5,i()-.5,i()-.5);function nh(i,t){const e=oe(7100+t*31),n=i.x,s=i.z,r=i.s,o=Zn.clamp(5.6+(r-.9)/.35*1.2+e()*.6,r<.9?4.3:5.5,7.5),a=(5.8+e()*2)/2*Math.min(1,.46+.6*r),c=new A(n,0,s),l=e(),h=new gt("#6a4c45").lerp(new gt("#5d4a44"),l),u=new gt("#4a2c2c"),d=[],f=[],g=[],_=[],p=[],m=[],v=new A,x=new A,y=[];for(let Z=0;Z<16;Z++){const ht=Z/16*Math.PI*2;y.push({a:ht,d:Uo(n,s,ht,a)})}let C=y[0];for(const Z of y)(Z.d>C.d+1e-6||Math.abs(Z.d-C.d)<1e-6&&e()<.3)&&(C=Z);const S=C.a+(e()-.5)*.8,b=new A(Math.sin(S),0,Math.cos(S));x.set(b.z,0,-b.x);const T=.3*r,w=1.7+e()*.6,M=(e()-.5)*.08,L=[c.clone().add(new A(0,-.35,0)),c.clone().add(new A(0,.3,0)),c.clone().addScaledVector(b,.14*r).addScaledVector(x,.07+M).setY(.95),c.clone().addScaledVector(b,.3*r).addScaledVector(x,-.04+M).setY(1.45),c.clone().addScaledVector(b,.42*r).addScaledVector(x,.04).setY(w)],N=[T*1.38,T*1.12,T*.98,T*.9,T*.78],O=Xn(L,N,10,12,0,h);d.push(O.geo),p.push([L,N,10,12,0,h]);const D=3+(e()<.55?1:0),k=S+(e()-.5)*.6,F=[];for(let Z=0;Z<D;Z++){const ht=Z===0;let ot=k+Z/D*Math.PI*2+(e()-.5)*.7,dt=ht?a*(.3+e()*.15):a*(1+e()*.2),mt=Uo(n,s,ot,a);if(!ht&&mt<1.6){let E=ot,V=mt;for(let j=-4;j<=4;j++){const st=ot+j*.3,J=Uo(n,s,st,a);J>V&&(V=J,E=st)}ot=E,mt=V}dt=Math.max(.8,Math.min(dt,mt-.25));const St=new A(Math.sin(ot),0,Math.cos(ot)),Bt=new A(St.z,0,-St.x),Q=.78+e()*.2,et=O.curve.getPoint(Q),I=O.radiusAt(Q)*(ht?.82:.66+e()*.1),xt=ht?o-.7-e()*.3:o*(.48+e()*.16),nt=ht?[.3,.65,.9]:[.45,.82,.97],$=()=>(e()-.5)*.5,Mt=[et.clone().addScaledVector(St,-I*.5).add(new A(0,-I*.6,0)),et.clone().addScaledVector(St,dt*.14).addScaledVector(Bt,$()*.3).setY(et.y+(xt-et.y)*nt[0]),et.clone().addScaledVector(St,dt*.45).addScaledVector(Bt,$()).setY(et.y+(xt-et.y)*nt[1]),et.clone().addScaledVector(St,dt*.76).addScaledVector(Bt,$()).setY(et.y+(xt-et.y)*nt[2]),et.clone().addScaledVector(St,dt).addScaledVector(Bt,$()).setY(xt+(e()-.6)*.4)];if(!eh(Mt,et,n,s))continue;const ft=[I*.95,I*.85,I*.62,I*.38,Math.max(.02,I*.14)],P=Xn(Mt,ft,8,12,1,h);d.push(P.geo),p.push([Mt,ft,8,12,1,h]),m.push({s:P.samples,level:1}),F.push({...P,dir:St,leader:ht})}const H=(Z,ht,ot,dt,mt,St,Bt,Q,et,I)=>{const xt=Z.curve.getPoint(ht),nt=Z.radiusAt(ht),$=ot.clone().normalize(),Mt=[xt.clone().addScaledVector($,-nt*.5)],ft=xt.clone();for(let V=1;V<et;V++){const j=dt/(et-1);$.addScaledVector(No(e,v),St>=3?.25:.55).addScaledVector(Ve,I).normalize(),ft.addScaledVector($,j),Mt.push(ft.clone())}if(!eh(Mt,xt,n,s,8))return null;const P=[];for(let V=0;V<et;V++)P.push(Zn.lerp(Math.min(mt,nt*.85),St>=3?.006:.012,V/(et-1)));const E=St>=3?u:h;return{...Xn(Mt,P,Bt,Q,St,E),def:[Mt,P,Bt,Q,St,E]}},U=(Z,ht,ot,dt)=>{const mt=H(Z,ht,ot,dt,.024,3,3,2,3,.35);if(!mt)return;f.push(mt.geo),_.push(mt.samples),m.push({s:mt.samples,level:3});const St=mt.samples[mt.samples.length-1].p;g.push(St.clone(),mt.curve.getPoint(.55))},W=[];for(const Z of F){const ht=3+Math.floor(e()*3);for(let dt=0;dt<ht;dt++){const mt=.3+dt/ht*.6+e()*.05,St=Z.curve.getTangent(mt),Bt=new A().crossVectors(St,Ve).normalize().multiplyScalar(dt%2?1:-1),Q=St.clone().multiplyScalar(.6).addScaledVector(Bt,.8+e()*.5).addScaledVector(Ve,.35+e()*.4),et=(1.8-mt*.9)*(.8+e()*.4),I=H(Z,mt,Q,et,Z.radiusAt(mt)*.6,2,5,6,4,.12);I&&(d.push(I.geo),p.push(I.def),_.push(I.samples),m.push({s:I.samples,level:2}),W.push(I))}for(let dt=0;dt<2;dt++)U(Z,.97,Z.curve.getTangent(.97).add(No(e,v).multiplyScalar(.8)),.5+e()*.4);const ot=2+(e()<.5?1:0);for(let dt=0;dt<ot;dt++)U(Z,.45+e()*.45,new A((e()-.5)*.3,1,(e()-.5)*.3),.8+e()*.6)}for(const Z of W){const ht=3+(e()<.5?1:0);for(let ot=0;ot<ht;ot++){const dt=.35+ot/ht*.6+e()*.05,mt=Z.curve.getTangent(dt).multiplyScalar(.5).addScaledVector(Ve,.6+e()*.5).add(No(e,v).multiplyScalar(.5));U(Z,dt,mt,.3+e()*.45)}}const tt=tn(d),at=f.length?tn(f):null;tt.computeBoundingBox();const _t=tt.boundingBox.clone();at&&(at.computeBoundingBox(),_t.union(at.boundingBox));const Nt=Z=>Z?Z.index.count/3:0,Y=tn(p.map(Z=>Xn(Z[0],Z[1],Math.max(4,Math.round(Z[2]*.6)),Math.max(3,Math.ceil(Z[3]*.5)),Z[4],Z[5]).geo));return{wood:tt,twigs:at,woodLow:Y,anchors:g,thin:_,branches:m,center:new A(n,3.2,s),stats:{height:+_t.max.y.toFixed(2),width:+Math.max(_t.max.x-_t.min.x,_t.max.z-_t.min.z).toFixed(2),limbs:F.length,smalls:W.length,twigs:f.length,tris:Nt(tt)+Nt(at)}}}const wv=6,bv=14,Oo=1.45,Fo=1.1,Su={pink:{name:"연분홍",density:3.2,colors:["#f9b8c8","#f7a8bd","#fbc9d5","#f29ab2","#ffd9e2"]},red:{name:"홍매",density:3,colors:["#e2577d","#d9466f","#ea6f90","#c73c63","#f08aa5"]},white:{name:"백매",density:3.4,colors:["#fffafa","#fff1f3","#fbe6ea","#ffffff","#f9dde3"]},mix:{name:"분홍·흰 섞임",density:3.3,colors:["#fffafa","#fff1f3","#ffffff","#f9b8c8","#f7a8bd","#f29ab2"]}},ih=["pink","red","white","mix","red","pink","pink","white","mix","red","pink"],qa=()=>{},Ev=new gt("#4a2c2c"),wu=new A(1,0,0);function Pr(i){const t=[],e=[],n=[],s=[],r=(c,l,h)=>(t.push(c[0],c[1],c[2]),e.push(l[0],l[1],l[2]),n.push(h),t.length/3-1),o=(c,l,h,u,d,f)=>{const g=c*Math.cos(u)-l*Math.sin(u)+d,_=c*Math.sin(u)+l*Math.cos(u);return[g*Math.cos(f)+h*Math.sin(f),_,-g*Math.sin(f)+h*Math.cos(f)]};if(i===2){const c=r([0,.02,0],[.96,.86,.5],1),l=[];for(let h=0;h<5;h++){const u=h/5*Math.PI*2;l.push(r([Math.cos(u)*.85,.15,Math.sin(u)*.85],[1,1,1],0))}for(let h=0;h<5;h++)s.push(c,l[(h+1)%5],l[h])}else{for(let c=0;c<5;c++){const l=Math.sin(c*12.9898+4.1),h=c/5*Math.PI*2+.07*l,u=.9*(1+.06*l),d=u*.5,f=.16,g=.06,_=.3+.05*l;if(i===0){const p=r(o(0,0,0,_,.05,h),[.72,.72,.72],0),m=r(o(u*.5,f*.5,-d*.99,_,.05,h),[.88,.88,.88],0),v=r(o(u*.5,f*.5,d*.99,_,.05,h),[.88,.88,.88],0),x=r(o(u*.88,f*1.5-g*.5,-d*.75,_,.05,h),[1,1,1],0),y=r(o(u,f-g,0,_,.05,h),[1,1,1],0),C=r(o(u*.88,f*1.5-g*.5,d*.75,_,.05,h),[1,1,1],0);s.push(p,m,v,m,x,y,m,y,v,v,y,C)}else{const p=r(o(0,0,0,_,.03,h),[.96,.86,.5],1),m=r(o(u*.5,f*.5,-d,_,.03,h),[.95,.95,.95],0),v=r(o(u*.5,f*.5,d,_,.03,h),[.95,.95,.95],0),x=r(o(u,f-g*.5,0,_,.03,h),[1,1,1],0);s.push(p,m,x,p,x,v)}}if(i===0){const c=r([0,.03,0],[.85,.82,.42],1),l=[];for(let h=0;h<5;h++){const u=h/5*Math.PI*2+.3;l.push(r([Math.cos(u)*.16,.03,Math.sin(u)*.16],[.95,.9,.55],1))}for(let h=0;h<5;h++)s.push(c,l[(h+1)%5],l[h]);for(let h=0;h<7;h++){const u=h/7*Math.PI*2+.3,d=Math.cos(u),f=Math.sin(u),g=.016,_=.34+.06*Math.sin(h*2.3),p=r([d*.05-f*g,.03,f*.05+d*g],[1,.97,.88],1),m=r([d*.05+f*g,.03,f*.05-d*g],[1,.97,.88],1),v=r([d*.3,_,f*.3],[1,.76,.18],1);s.push(p,m,v)}for(let h=0;h<5;h++){const u=h/5*Math.PI*2+Math.PI/5,d=r([Math.cos(u-.45)*.07,-.04,Math.sin(u-.45)*.07],[.42,.14,.16],1),f=r([Math.cos(u+.45)*.07,-.04,Math.sin(u+.45)*.07],[.42,.14,.16],1),g=r([Math.cos(u)*.3,-.02,Math.sin(u)*.3],[.55,.2,.2],1);s.push(d,g,f)}}}const a=new te;return a.setAttribute("position",new Rt(t,3)),a.setAttribute("color",new Rt(e,3)),a.setAttribute("aKeep",new Rt(n,1)),a.setIndex(s),a.computeVertexNormals(),a}function Tv(){const i=[[0,0],[.5,.15],[.9,.55],[.65,1.05],[0,1.35]],t=new ds(i.map(([r,o])=>new ct(r,o)),5);t.deleteAttribute("uv");const e=t.attributes.position,n=[],s=[];for(let r=0;r<e.count;r++){const o=e.getY(r)/1.35,a=o<.3?[.42,.15,.15]:o<.7?[.82,.32,.43]:[.97,.6,.7];n.push(...a),s.push(1)}return t.setAttribute("color",new Rt(n,3)),t.setAttribute("aKeep",new Rt(s,1)),t}const hi={uSunDir:{value:new A(0,1,0)},uSunCol:{value:new gt(0,0,0)},uHemiDir:{value:new A(0,1,0)},uSky:{value:new gt(0,0,0)},uGround:{value:new gt(0,0,0)},uEmis:{value:.2}};let ri=null,sh=-1;const yr=new A,rh=new A;function Bs(i,t){const e=i.info.render.frame;if(e===sh)return;sh=e,ri||(ri={hemi:null,sun:null},t.traverse(r=>{r.isHemisphereLight&&!ri.hemi&&(ri.hemi=r),r.isDirectionalLight&&!ri.sun&&(ri.sun=r)}));const{hemi:n,sun:s}=ri;if(s&&(hi.uSunCol.value.copy(s.color).multiplyScalar(s.visible?s.intensity/Math.PI:0),s.getWorldPosition(yr),s.target.getWorldPosition(rh),hi.uSunDir.value.subVectors(yr,rh).normalize()),n){const r=n.visible?n.intensity/Math.PI:0;hi.uSky.value.copy(n.color).multiplyScalar(r),hi.uGround.value.copy(n.groundColor).multiplyScalar(r),n.getWorldPosition(yr),hi.uHemiDir.value.copy(yr).normalize()}for(const r of Eu)r.mat.color.lerpColors(Tu,Au,r.V.blend)}let zo=null;function yc(){if(zo)return zo;const i=new Ne({color:"#ffffff",vertexColors:!0,side:se});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,hi),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aKeep;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uHemiDir;
uniform vec3 uSky;
uniform vec3 uGround;
uniform float uEmis;`).replace("#include <color_vertex>",`vColor = vec3(1.0);
        #ifdef USE_COLOR
          vColor *= color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(instanceColor.xyz, vec3(1.0), aKeep);
        #endif`).replace("#include <fog_vertex>",`{
          #ifdef USE_INSTANCING
            mat4 pm = modelMatrix * instanceMatrix;
          #else
            mat4 pm = modelMatrix;
          #endif
          vec3 pW = (pm * vec4(position, 1.0)).xyz;
          vec3 nW = normalize(mat3(pm) * normal);
          if (dot(nW, cameraPosition - pW) < 0.0) nW = -nW; // 보는 쪽 면
          float dl = max(dot(nW, uSunDir), 0.0);
          vec3 hemiC = mix(uGround, uSky, 0.5 * dot(nW, uHemiDir) + 0.5);
          vColor = vColor * (dl * uSunCol + hemiC) + vColor * uEmis;
        }
        #include <fog_vertex>`)},i.customProgramCacheKey=()=>"garden-plum-vertexlit",zo=i,i}function Mr(i,t,e){const n=[];let s=0;for(const o of i){const a=o.s,c=a.length,l=o.level===3?.08:o.level===2?.3:.6,h=o.level===3?1:o.level===2?.75:.25;for(let u=0;u<c-1;u++){if((u+1)/(c-1)<l)continue;const d=a[u].p.distanceTo(a[u+1].p)*h;d<=0||(s+=d,n.push({a:a[u],b:a[u+1],cum:s}))}}const r=[];for(let o=0;o<t;o++){const a=(o+e())/t*s;let c=0,l=n.length-1;for(;c<l;){const y=c+l>>1;n[y].cum<a?c=y+1:l=y}const h=n[c],u=c?n[c-1].cum:0,d=(a-u)/(h.cum-u),f=h.a.p.clone().lerp(h.b.p,d),g=h.a.r+(h.b.r-h.a.r)*d,_=h.b.p.clone().sub(h.a.p).normalize(),p=new A().crossVectors(_,Ve);p.lengthSq()<1e-4&&p.set(1,0,0),p.normalize();const m=new A().crossVectors(p,_).normalize(),v=(e()-.5)*2.8,x=m.multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v)).normalize();r.push({c:f,r:g,n:x,axis:_})}return r}function bu(i){const t=[],e=[],n=[],s=[],r=(g,_,p)=>(t.push(g[0],g[1],g[2]),e.push(_[0],_[1],_[2]),n.push(p),t.length/3-1),a=new fs(.5,0).attributes.position,c=new A;for(let g=0;g<a.count;g++){c.set(a.getX(g),a.getY(g),a.getZ(g));const _=Math.sin(Math.round(c.x*100)*12.9898+Math.round(c.y*100)*78.233+Math.round(c.z*100)*37.719)*43758.5453,p=1+.22*(_-Math.floor(_)-.5)*2;s.push(r([c.x*p,c.y*p*.85,c.z*p],[.74,.74,.74],0))}const l=i?11:8,h=new A,u=new A,d=new A;for(let g=0;g<l;g++){const _=1-(g+.5)/l*1.5,p=Math.sqrt(Math.max(0,1-_*_)),m=g*2.399963;c.set(Math.cos(m)*p,_,Math.sin(m)*p).normalize(),h.crossVectors(c,Math.abs(c.y)<.9?Ve:wu).normalize(),u.crossVectors(c,h).normalize(),d.copy(c).multiplyScalar(.6);const v=.34+.06*Math.sin(g*3.1),x=r([d.x+c.x*.03,d.y+c.y*.03,d.z+c.z*.03],[.96,.86,.5],1),y=[];for(let C=0;C<5;C++){const S=C/5*Math.PI*2+g,b=d.x+(h.x*Math.cos(S)+u.x*Math.sin(S))*v+c.x*.08,T=d.y+(h.y*Math.cos(S)+u.y*Math.sin(S))*v+c.y*.08,w=d.z+(h.z*Math.cos(S)+u.z*Math.sin(S))*v+c.z*.08;y.push(r([b,T,w],[1,1,1],0))}for(let C=0;C<5;C++)s.push(x,y[(C+1)%5],y[C])}const f=new te;return f.setAttribute("position",new Rt(t,3)),f.setAttribute("color",new Rt(e,3)),f.setAttribute("aKeep",new Rt(n,1)),f.setIndex(s),f.computeVertexNormals(),f}function Av(i,t,e,n){const s=Cu(n),r=yc(),o=bu(1),a=[Pr(0),Pr(1).scale(Fo,Fo,Fo),Pr(2).scale(Oo,Oo,Oo)],c=Tv(),l=new Ht,h=[],u=new Xt,d=new ye,f=new ye,g=new A,_=new A,p=new A,m=new A,v=new gt,x=new Pe,y=(S,b=!0)=>{const T=new pt(S,s);return T.raycast=qa,T.onBeforeRender=Bs,b||(T.userData.noShadow=!0),T},C=S=>(S.raycast=qa,S.userData.noShadow=!0,S.onBeforeRender=Bs,S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),n.dream(S));for(const S of i){const b=S.tree;if(!b)continue;const T=oe(8300+S.idx*19),w=Su[S.type||ih[S.idx%ih.length]],M=S.count*e,L=.9+T()*.25,N=S.total?Math.round(S.total*L):Math.max(M,Math.round(M*w.density*L)),O=Mr(b.branches,Math.ceil(N/2.3),T),D=[],k=[],F=new A,H=new A,U=new A;for(const $ of O){if(D.length>=N)break;if(T()<.45){const P=$.n.clone().multiplyScalar(.8).addScaledVector(Ve,.35).addScaledVector($.axis,(T()-.3)*.6).normalize(),E=.06+T()*.14,V=$.c.clone().addScaledVector($.n,$.r*.4),j=$.c.clone().addScaledVector($.n,$.r).addScaledVector(P,E);k.push(Xn([V,j],[Math.min(.014,Math.max(.008,$.r*.9)),.005],3,1,3,Ev).geo),H.crossVectors(P,Math.abs(P.y)<.9?Ve:wu).normalize(),U.crossVectors(P,H).normalize();const st=2+Math.floor(T()*3),J=T()*Math.PI*2;for(let It=0;It<st&&D.length<N;It++){const vt=J+It/st*Math.PI*2+T()*.4,At=P.clone().multiplyScalar(.55).addScaledVector(H,Math.cos(vt)*.85).addScaledVector(U,Math.sin(vt)*.85).normalize();D.push({c:j.clone(),r:.005,n:At,axis:P})}continue}const it=T(),Mt=it<.2?1:it<.8?2:3,ft=1.1+T()*.6;for(let P=0;P<Mt&&D.length<N;P++){const E=(P-(Mt-1)/2)*ft;F.crossVectors($.axis,$.n);const V=$.n.clone().multiplyScalar(Math.cos(E)).addScaledVector(F,Math.sin(E)).normalize(),j=$.c.clone().addScaledVector($.axis,(T()-.5)*.05);D.push({c:j,r:$.r,n:V,axis:$.axis})}}for(;D.length<N;)D.push(...Mr(b.branches,N-D.length,T));for(let $=D.length-1;$>0;$--){const it=Math.floor(T()*($+1));[D[$],D[it]]=[D[it],D[$]]}const W=new le(a[0],r,N);let tt=0;for(let $=0;$<N;$++){const it=D[$];let Mt;if($<M){const E=S.start*e+$;t.getMatrixAt(E,u),u.decompose(g,d,_),Mt=_.x,t.getColorAt(E,v)}else Mt=.7+T()*.9,v.set(w.colors[Math.floor(T()*w.colors.length)]);const ft=.09+(Mt-.7)/.9*.06;p.copy(it.n).addScaledVector(Ve,.3).add(m.set(T()-.5,T()-.5,T()-.5).multiplyScalar(.35)).normalize(),d.setFromUnitVectors(Ve,p).multiply(f.setFromAxisAngle(Ve,T()*Math.PI*2));const P=ft*.12;g.copy(it.c).addScaledVector(it.n,it.r+P),tt=Math.max(tt,P),u.compose(g,d,_.set(ft,ft,ft)),W.setMatrixAt($,u),W.setColorAt($,v)}const at=new le(a[1],r,N);at.instanceMatrix=W.instanceMatrix,at.instanceColor=W.instanceColor;const _t=[];for(let $=0;$<N;$++)$%5===0&&_t.push($);const Nt=new le(a[2],r,_t.length);_t.forEach(($,it)=>{W.getMatrixAt($,u),Nt.setMatrixAt(it,u),W.getColorAt($,v),Nt.setColorAt(it,v)});const Y=b.branches.filter($=>$.level===3),Z=Math.round(N*.12),ht=Mr(b.branches,Math.max(0,Z-Y.length),T),ot=new le(c,r,Y.length+ht.length);let dt=0;for(const $ of Y){const it=$.s,Mt=it[it.length-2].p,ft=it[it.length-1].p;p.subVectors(ft,Mt).normalize(),d.setFromUnitVectors(Ve,p);const P=.026+T()*.01;u.compose(g.copy(ft).addScaledVector(p,-.004),d,_.set(P,P,P)),ot.setMatrixAt(dt++,u)}for(const $ of ht){p.copy($.n).multiplyScalar(.7).addScaledVector($.axis,.6).normalize(),d.setFromUnitVectors(Ve,p);const it=.024+T()*.01;u.compose(g.copy($.c).addScaledVector($.n,$.r*.8),d,_.set(it,it,it)),ot.setMatrixAt(dt++,u)}const mt=oe(9100+S.idx*23),St=Zn.clamp(Math.round(N/38),14,42),Bt=Mr(b.branches,St,mt),Q=new le(o,r,Bt.length);Bt.forEach(($,it)=>{const Mt=.26+mt()*.2;d.setFromEuler(x.set(mt()*6.28,mt()*6.28,mt()*6.28)),g.copy($.c).addScaledVector($.n,$.r+Mt*.45),u.compose(g,d,_.set(Mt*(.85+mt()*.3),Mt*(.75+mt()*.3),Mt*(.85+mt()*.3))),Q.setMatrixAt(it,u),Q.setColorAt(it,v.set(w.colors[Math.floor(mt()*w.colors.length)]))});const et=new su;et.position.copy(b.center);const I=(...$)=>{const it=new Ht;it.position.copy(b.center).negate();for(const Mt of $)Mt&&it.add(Mt);return it},xt=k.length?tn(k):null;et.addLevel(I(y(b.wood),b.twigs&&y(b.twigs,!1),xt&&y(xt,!1),C(W),C(ot)),0),et.addLevel(I(y(b.woodLow),b.twigs&&y(b.twigs,!1),xt&&y(xt,!1),C(at)),wv,.08),et.addLevel(I(y(b.woodLow),C(Nt),C(Q)),bv,.08),l.add(et);const nt=$=>$.index.count/3;h.push({idx:S.idx,type:w.name,flowers:N,old:M,added:N-M,buds:Y.length+ht.length,far:_t.length,clumps:Bt.length,maxGap:+tt.toFixed(4),spurs:k.length,trisNear:nt(b.wood)+(b.twigs?nt(b.twigs):0)+(xt?nt(xt):0)+N*nt(a[0])+(Y.length+ht.length)*nt(c),trisMid:nt(b.wood)+(b.twigs?nt(b.twigs):0)+(xt?nt(xt):0)+N*nt(a[1]),trisFar:nt(b.woodLow)+_t.length*nt(a[2])+Bt.length*nt(o)})}return{group:l,stats:h}}function Cv(i,t){const e=oe(6100+i*7),n=new gt("#6a4c45").lerp(new gt("#5d4a44"),e()),s=[],r=[],o=new A((e()-.5)*.12,0,(e()-.5)*.12),a=new A(o.x,.36,o.z);s.push(Xn([new A(0,-.05,0),new A(o.x*.3,.14,o.z*.3),new A(o.x*.7+.015,.26,o.z*.7),a],[.065,.052,.046,.04],5,4,1,n).geo);const c=3+(e()<.5?1:0),l=e()*Math.PI*2,h=new Xt,u=new ye,d=new Pe,f=new A,g=(_,p)=>{const m=t.clone();u.setFromEuler(d.set(e()*6.28,e()*6.28,e()*6.28)),m.applyMatrix4(h.compose(_,u,f.set(p,p*.85,p))),r.push(m)};for(let _=0;_<c;_++){const p=_===0,m=l+_/c*Math.PI*2+(e()-.5)*.6,v=new A(Math.sin(m),0,Math.cos(m)),x=p?.12:.34+e()*.12,y=p?.95+e()*.05:.7+e()*.14,C=[a.clone().add(new A(0,-.03,0)),a.clone().addScaledVector(v,x*.35).setY(.36+(y-.36)*.5),a.clone().addScaledVector(v,x*.75).setY(.36+(y-.36)*.88),a.clone().addScaledVector(v,x).setY(y)],S=Xn(C,[.034,.024,.014,.005],4,3,1,n);s.push(S.geo),g(C[3],.1+e()*.035),g(C[2].clone().add(new A(0,.03,0)),.085+e()*.03);for(const b of[.55,.82]){const T=S.curve.getPoint(b),w=new A().crossVectors(v,Ve).multiplyScalar(b<.7?1:-1).addScaledVector(Ve,.6).addScaledVector(v,.4).normalize(),M=T.clone().addScaledVector(w,.12+e()*.06);s.push(Xn([T,M],[.011,.003],3,1,1,n).geo),g(M,.075+e()*.03)}}return{wood:tn(s),clumps:tn(r)}}function Rv(i,t){const e=Cu(i),n=yc(),s=bu(0),r=8,o=[];for(let p=0;p<r;p++)o.push(Cv(p,s));const a=oe(7777),c=o.map(()=>[]);t.forEach(p=>c[Math.floor(a()*r)].push({...p,rot:a()*Math.PI*2}));const l=new Ht,h=new Xt,u=new ye,d=new A,f=new A,g=new gt;let _=0;return c.forEach((p,m)=>{if(!p.length)return;const v=new le(o[m].wood,e,p.length),x=new le(o[m].clumps,n,p.length),y=oe(7900+m);p.forEach((C,S)=>{const b=Zn.clamp(C.r/(.42*C.h),.85,1.3);u.setFromAxisAngle(Ve,C.rot),h.compose(d.set(C.x,0,C.z),u,f.set(C.h*b,C.h,C.h*b)),v.setMatrixAt(S,h),x.setMatrixAt(S,h);const T=Su[C.type||"pink"].colors;x.setColorAt(S,g.set(T[Math.floor(y()*T.length)]))});for(const C of[v,x])C.raycast=qa,C.userData.noShadow=!0,C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere();x.onBeforeRender=Bs,v.onBeforeRender=Bs,l.add(v,i.dream(x)),_+=p.length*(o[m].wood.index.count+o[m].clumps.index.count)/3}),l.userData.outerPlum={trees:t.length,templates:r,tris:_},l}let ko=null;function Pv(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.fillStyle="rgb(170,170,170)",n.fillRect(0,0,256,512);const s=oe(4242);for(let a=0;a<70;a++){const c=s()*256,l=s()*512,h=18+s()*40,u=50+s()*140,d=160+s()*80;n.fillStyle=`rgb(${d},${d},${d})`;for(const f of[-256,0,256])for(const g of[-512,0,512])n.fillRect(c+f,l+g,h,u)}for(let a=0;a<60;a++){const c=s()*256,l=s()*512,h=8+s()*26,u=90+s()*40;n.fillStyle=`rgb(${u},${u},${u})`;for(const d of[-256,0,256])for(const f of[-512,0,512])n.fillRect(c+d,l+f,h,2)}n.lineCap="round";for(let a=0;a<34;a++){const c=s()*256,l=s()*512,h=120+s()*320,u=3+s()*6,d=30+s()*35,f=[[c,l]];let g=c;for(let _=l;_<l+h;_+=12)g+=(s()-.5)*9,f.push([g,_+12]);n.strokeStyle=`rgb(${d},${d},${d})`,n.lineWidth=u;for(const _ of[-256,0,256])for(const p of[-512,0,512])n.beginPath(),f.forEach(([m,v],x)=>x?n.lineTo(m+_,v+p):n.moveTo(m+_,v+p)),n.stroke()}const r=new mi(e);r.wrapS=r.wrapT=$n,r.colorSpace=Ce,r.anisotropy=4;const o=new mi(e);return o.wrapS=o.wrapT=$n,{map:r,bump:o}}const Bo=new WeakMap,Eu=[],Tu=new gt("#4f4d53"),Au=new gt("#ffffff");function Cu(i){if(Bo.has(i))return Bo.get(i);ko||(ko=Pv());const t=new Ne({color:"#ffffff",vertexColors:!0,map:ko.map});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,hi),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uHemiDir;
uniform vec3 uSky;
uniform vec3 uGround;`).replace("#include <fog_vertex>",`{
          #ifdef USE_INSTANCING
            mat4 pm = modelMatrix * instanceMatrix;
          #else
            mat4 pm = modelMatrix;
          #endif
          vec3 nW = normalize(mat3(pm) * normal);
          float dl = max(dot(nW, uSunDir), 0.0);
          vec3 hemiC = mix(uGround, uSky, 0.5 * dot(nW, uHemiDir) + 0.5);
          vColor = vColor * (dl * uSunCol + hemiC * BARK_AMBIENT);
        }
        #include <fog_vertex>`),e.vertexShader=`#define BARK_AMBIENT 1.3
`+e.vertexShader},t.customProgramCacheKey=()=>"plum-bark-vertexlit",t.color.lerpColors(Tu,Au,i.blend),Bo.set(i,t),Eu.push({mat:t,V:i}),t}const oh=[{id:"N01",x:20.42,z:1.58,s:.94,type:"pink",zone:"연못가"},{id:"N02",x:18.08,z:6.2,s:1.05,type:"red",zone:"연못가"},{id:"N03",x:13.99,z:8.27,s:.9,type:"pink",zone:"연못가"},{id:"N04",x:9.34,z:8.73,s:.91,type:"white",zone:"연못가"},{id:"N05",x:3.28,z:5.82,s:1.04,type:"white",zone:"연못가"},{id:"N06",x:5.3,z:-5.34,s:.97,type:"red",zone:"연못가"},{id:"N07",x:19.03,z:-2.55,s:.87,type:"mix",zone:"연못가"},{id:"N08",x:-15.53,z:-5.19,s:.8,type:"pink",zone:"물길 둑"},{id:"N09",x:-10.86,z:5.84,s:.94,type:"red",zone:"물길 둑"},{id:"N10",x:21.17,z:-11,s:.82,type:"white",zone:"정자 둘레"},{id:"N11",x:12,z:-20.47,s:1,type:"red",zone:"정자 둘레"},{id:"N12",x:16.97,z:-17.85,s:.89,type:"red",zone:"정자 둘레"},{id:"N13",x:-4.31,z:27.5,s:1,type:"pink",zone:"산책길 옆"},{id:"N14",x:3.7,z:27.5,s:.74,type:"pink",zone:"산책길 옆"},{id:"N15",x:2.88,z:21.5,s:.99,type:"red",zone:"산책길 옆"},{id:"N16",x:2.88,z:14.5,s:.74,type:"red",zone:"산책길 옆"},{id:"N17",x:-3.66,z:-11.5,s:.7,type:"pink",zone:"산책길 옆"},{id:"N18",x:-3.54,z:-17.5,s:.94,type:"pink",zone:"산책길 옆"},{id:"N19",x:13.61,z:-26.11,s:.81,type:"red",zone:"빈 곳"},{id:"N20",x:-21.68,z:-21.73,s:.95,type:"red",zone:"빈 곳"},{id:"N21",x:20.78,z:-27.17,s:.96,type:"red",zone:"빈 곳"},{id:"N22",x:-8.14,z:-26.82,s:1.11,type:"white",zone:"빈 곳"},{id:"N23",x:-10.26,z:-9.36,s:.82,type:"white",zone:"빈 곳"},{id:"N24",x:-17.63,z:13.76,s:1.09,type:"white",zone:"빈 곳"},{id:"N25",x:21.12,z:10.88,s:1.1,type:"red",zone:"빈 곳"},{id:"N26",x:11.31,z:27.49,s:1.13,type:"red",zone:"빈 곳"},{id:"N27",x:-11.7,z:21.34,s:.99,type:"pink",zone:"빈 곳"},{id:"N28",x:-14.61,z:27.51,s:1.14,type:"red",zone:"빈 곳"},{id:"N29",x:18.16,z:27.39,s:.9,type:"red",zone:"빈 곳"},{id:"N30",x:-4.77,z:5.82,s:1.05,type:"pink",zone:"빈 곳"},{id:"N31",x:15.72,z:18.52,s:.91,type:"pink",zone:"빈 곳"},{id:"N32",x:-20.83,z:26.22,s:.91,type:"pink",zone:"빈 곳"},{id:"N33",x:-9.47,z:26.29,s:.85,type:"pink",zone:"빈 곳"},{id:"N34",x:-17.78,z:-18.09,s:.8,type:"red",zone:"빈 곳"},{id:"N35",x:22,z:-16.32,s:.81,type:"white",zone:"빈 곳"},{id:"N36",x:-10.85,z:11.49,s:1.06,type:"pink",zone:"빈 곳"},{id:"N37",x:-20.36,z:-27.99,s:.91,type:"red",zone:"빈 곳"},{id:"N38",x:10.86,z:15.14,s:1.07,type:"red",zone:"빈 곳"},{id:"N39",x:-6.48,z:-4.95,s:1.09,type:"pink",zone:"빈 곳"}],Lv=["pink","pink","pink","pink","pink","red","pink","white","pink","pink","red","pink","red","pink","pink","red","pink","pink","pink","pink","pink","pink","red","pink","white","red","pink","pink","pink","white","pink","red","pink","pink","pink","pink","pink","red","pink","red","pink","pink","red","pink","pink","red","red","pink","pink","pink","pink","white","red","pink","white","pink","pink","pink","pink","red","red","pink","white","pink","pink","red","pink","red","red","pink"],ah="textures/pbr",Iv={wood_old_planks:{size:2048,tileM:1.2,use:"정원의 문 문짝·띠장"},wood_painted_chipped:{size:1024,tileM:1,use:"문기둥·상인방, 정자·회랑 기둥과 들보"},plaster_aged:{size:1024,tileM:2,use:"담장 회벽, 정자 2층 벽"},stone_blocks_mossy:{size:1024,tileM:1,use:"담장 돌 기초, 정자 기단, 문 받침돌"},roof_tile_clay:{size:1024,tileM:1,use:"기와 줄·막새·용마루 (모양은 3D 메시, 이미지는 표면만)"},bronze_patina:{size:512,tileM:.4,use:"경첩·징·문고리"},stone_slab_worn:{size:1024,tileM:1.2,use:"정자 계단·주춧돌 (선택)"}},Dv={wood_old_planks:[{color:"#6b5c55",roughness:.9},{color:"#b25a45",roughness:.82}],wood_painted_chipped:[{color:"#5c3b37",roughness:.85},{color:"#c4392d",roughness:.7,emissive:"#3a0a06",emissiveIntensity:.3}],plaster_aged:[{color:"#9da1a6",roughness:.95},{color:"#f7ecdf",roughness:.92}],stone_blocks_mossy:[{color:"#646a70",roughness:.95},{color:"#d1c3ac",roughness:.9}],roof_tile_clay:[{color:"#3d434a",roughness:.8},{color:"#6e5762",roughness:.72}],bronze_patina:[{color:"#55665a",roughness:.62,metalness:.35},{color:"#d2a24e",roughness:.38,metalness:.75,emissive:"#4a3008",emissiveIntensity:.35}],stone_slab_worn:[{color:"#6e7379",roughness:.95},{color:"#dccfba",roughness:.9}]};function re(i,t,e=t){const n=new Float32Array(t*e);for(let s=0;s<n.length;s++)n[s]=i();return(s,r)=>{const o=s*t,a=r*e,c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,d=h*h*(3-2*h),f=u*u*(3-2*u),g=(_,p)=>n[(p%e+e)%e*t+(_%t+t)%t];return g(c,l)*(1-d)*(1-f)+g(c+1,l)*d*(1-f)+g(c,l+1)*(1-d)*f+g(c+1,l+1)*d*f}}function gn(i,t,e){let n=0,s=1,r=0;for(const o of i)n+=o(t,e)*s,r+=s,s*=.5;return n/r}function Bi(i,t){const e=document.createElement("canvas"),n=document.createElement("canvas"),s=document.createElement("canvas");for(const h of[e,n,s])h.width=h.height=i;const r=new Float32Array(i*i),o=e.getContext("2d").createImageData(i,i),a=s.getContext("2d").createImageData(i,i),c=n.getContext("2d").createImageData(i,i);for(let h=0;h<i;h++)for(let u=0;u<i;u++){const d=t(u/i,h/i),f=h*i+u;r[f]=d.h;const g=Array.isArray(d.c)?d.c:[d.c,d.c,d.c];o.data[f*4]=g[0]*255,o.data[f*4+1]=g[1]*255,o.data[f*4+2]=g[2]*255,o.data[f*4+3]=255,a.data[f*4]=255,a.data[f*4+1]=d.r*255,a.data[f*4+2]=(d.m||0)*255,a.data[f*4+3]=255}for(let h=0;h<i;h++)for(let u=0;u<i;u++){const d=(m,v)=>r[(v+i)%i*i+(m+i)%i],f=(d(u+1,h)-d(u-1,h))*4,g=(d(u,h+1)-d(u,h-1))*4,_=Math.hypot(f,g,1),p=(h*i+u)*4;c.data[p]=(-f/_*.5+.5)*255,c.data[p+1]=(g/_*.5+.5)*255,c.data[p+2]=(1/_*.5+.5)*255,c.data[p+3]=255}e.getContext("2d").putImageData(o,0,0),n.getContext("2d").putImageData(c,0,0),s.getContext("2d").putImageData(a,0,0);const l=(h,u)=>{const d=new mi(h);return d.wrapS=d.wrapT=$n,u&&(d.colorSpace=Ce),d.anisotropy=4,d};return{map:l(e,!0),normalMap:l(n,!1),roughnessMap:l(s,!1)}}const Ru={wood_old_planks(){const i=oe(31),t=[re(i,6,2),re(i,12,4)],e=[re(i,64,8),re(i,128,16)],n=re(i,40,3);return Bi(512,(s,r)=>{const o=gn(t,s,r),c=.5+.5*Math.sin((s*38+o*5)*Math.PI*2),l=gn(e,s,r),h=n(s,r)>.8?(n(s,r)-.8)*5:0,u=.55+c*.18+(l-.5)*.25-h*.45,d=.6+c*.14+(o-.5)*.3+(l-.5)*.12-h*.3;return{h:u,c:[d*1.04,d*.97,d*.9],r:.8+h*.15-c*.06}})},wood_painted_chipped(){const i=oe(47),t=[re(i,8),re(i,16),re(i,32)],e=re(i,8,2),n=[re(i,4),re(i,8)];return Bi(512,(s,r)=>{const o=gn(t,s,r)>.64,a=.5+.5*Math.sin((s*24+e(s,r)*4)*Math.PI*2),c=gn(n,s,r);return o?{h:.35+a*.1,c:[.55+a*.1,.42+a*.08,.3],r:.92}:{h:.6+(c-.5)*.08,c:.92-c*.18,r:.62+c*.2}})},plaster_aged(){const i=oe(59),t=[re(i,3),re(i,6),re(i,12)],e=[re(i,96),re(i,192)],n=re(i,24,2);return Bi(512,(s,r)=>{const o=gn(t,s,r),a=gn(e,s,r),c=Math.max(0,o-.56)*1.4,l=Math.max(0,n(s,r)-.62)*1.2;return{h:.5+(a-.5)*.35,c:.95-c*.3-l*.25+(a-.5)*.06,r:.88+(a-.5)*.12}})},stone_blocks_mossy(){const i=oe(71),t=[re(i,4),re(i,8),re(i,16),re(i,32)],e=[re(i,3),re(i,6)],n=re(i,48);return Bi(512,(s,r)=>{const o=gn(t,s,r),a=Math.min(1,Math.max(0,gn(e,s,r)-.56)*3.5),c=n(s,r)<.25?1:0,l=.72+(o-.5)*.35-c*.15;return{h:.5+(o-.5)*.6-c*.3+a*.1,c:[l*(1-a*.45)+.36*a,l*(1-a*.3)+.42*a,l*(1-a*.55)+.2*a],r:.9+a*.08}})},roof_tile_clay(){const i=oe(83),t=[re(i,8),re(i,32),re(i,64)],e=re(i,16,2);return Bi(256,(n,s)=>{const r=gn(t,n,s),o=e(n,s);return{h:.5+(r-.5)*.4,c:.82+(r-.5)*.25-Math.max(0,o-.6)*.4,r:.72+(r-.5)*.2}})},bronze_patina(){const i=oe(97),t=[re(i,4),re(i,8),re(i,16)];return Bi(256,(e,n)=>{const s=gn(t,e,n),r=Math.max(0,s-.52)*2.5;return{h:.5+(s-.5)*.5,c:.85-r*.25,r:.45+r*.4,m:1-r*.6}})},stone_slab_worn(){return Ru.stone_blocks_mossy()}},Go=new WeakMap,Vo={};let Ho=null;function de(i,t,e={}){Go.has(i)||Go.set(i,{});const n=Go.get(i),s=t+JSON.stringify(e);if(n[s])return n[s];Vo[t]||(Vo[t]=Ru[t]());const r=Vo[t],[o,a]=Dv[t],c=i.material(o,a,{map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,metalnessMap:t==="bronze_patina"?r.roughnessMap:null,normalScale:new ct(e.normal??.8,e.normal??.8),vertexColors:!!e.vertexColors,side:e.side??Ln});return c.userData.pbrSet=t,n[s]=c,Uv(t,c),c}async function Uv(i,t){try{Ho||(Ho=fetch(`./assets/${ah}/manifest.json`).then(h=>h.ok?h.json():{enabled:[]}).catch(()=>({enabled:[]})));const e=await Ho;if(!Array.isArray(e.enabled)||!e.enabled.includes(i))return;const n=`./assets/${ah}/${i}/`,s=new pu,[r,o,a]=await Promise.all(["albedo.jpg","normal.png","orm.jpg"].map(l=>s.loadAsync(n+l)));for(const l of[r,o,a])l.wrapS=l.wrapT=$n,l.anisotropy=8;r.colorSpace=Ce;const c=1/Iv[i].tileM;for(const l of[r,o,a])l.repeat.set(c,c);t.map=r,t.normalMap=o,t.roughnessMap=a,t.aoMap=a,t.metalnessMap=i==="bronze_patina"?a:null,t.needsUpdate=!0}catch{}}let Wo=null;function Pu(){return Wo||(Wo=new Ne({colorWrite:!1,depthWrite:!1})),Wo}function Nv(i){const t=new pt(i,Pu());return t.userData.noShadow=!0,t.userData.beamProxy=!0,t.renderOrder=-1,t}const He=()=>{},Lu=new A(0,1,0);function Te(i,t=1){const e=i.attributes.position,n=i.attributes.normal,s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r));let l,h;o>=a&&o>=c?(l=e.getZ(r),h=e.getY(r)):a>=c?(l=e.getX(r),h=e.getZ(r)):(l=e.getX(r),h=e.getY(r)),s[r*2]=l*t,s[r*2+1]=h*t}return i.setAttribute("uv",new Oe(s,2)),i}function os(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new Oe(n,3)),i}function Ov(i,t){let e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||Te(e);for(const n of Object.keys(e.attributes))["position","normal","uv","color"].includes(n)||e.deleteAttribute(n);return t&&!e.attributes.color&&os(e,[1,1,1]),!t&&e.attributes.color&&e.deleteAttribute("color"),e}function Se(i,t=!1){return tn(i.map(e=>Ov(e,t)))}function xe(i,t,e,n=.025){const s=new Si,r=i/2-n,o=t/2-n;s.moveTo(-r,-o),s.lineTo(r,-o),s.lineTo(r,o),s.lineTo(-r,o),s.lineTo(-r,-o);const a=new Kn(s,{depth:Math.max(.001,e-2*n),bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:1,curveSegments:1});return a.translate(0,0,-(e-2*n)/2),a.computeVertexNormals(),Te(a)}function Iu(i,t,e=3,n=!1){const s=Math.max(1,Math.round(i*e)),r=i/s,o=Math.min(.065,r*.21),a=[],c=[],l=(M,L)=>{a.push(M),c.push(L)};l(-i/2,-.014);const h=n?[-1,0,1]:[-1,-.7,0,.7,1];for(let M=0;M<s;M++){const L=-i/2+(M+.5)*r;for(const N of h)l(L+N*o,Math.sqrt(Math.max(0,1-N*N))*o*.95+.004);l(L+r/2,-.014)}const u=t.length,d=a.length,f=[],g=[],_=[];let p=0;for(let M=0;M<u;M++){const L=t[Math.max(0,M-1)],N=t[Math.min(u-1,M+1)],O=N[0]-L[0],D=N[1]-L[1],k=Math.hypot(O,D),F=-D/k,H=O/k;M&&(p+=Math.hypot(t[M][0]-t[M-1][0],t[M][1]-t[M-1][1]));for(let U=0;U<d;U++)f.push(a[U],t[M][1]+c[U]*H,t[M][0]+c[U]*F),g.push(a[U],p)}for(let M=0;M<u-1;M++)for(let L=0;L<d-1;L++){const N=M*d+L,O=N+1,D=N+d,k=D+1;_.push(N,D,O,O,D,k)}const m=new te;m.setAttribute("position",new Rt(f,3)),m.setAttribute("uv",new Rt(g,2)),m.setIndex(_),m.computeVertexNormals(),Zr(m,!0);const v=[m],x=t[u-1],y=t[u-2],C=x[0]-y[0],S=x[1]-y[1],b=Math.hypot(C,S),T=new A(0,S/b,C/b),w=new Ee(i,.055,.03);if(w.translate(0,x[1]-.03,x[0]+.005),v.push(Te(w)),!n)for(let M=0;M<s;M++){const L=-i/2+(M+.5)*r,N=Du(o*1.12);N.lookAt(T),N.translate(L,x[1]+o*.45,x[0]+.014),v.push(N)}return Se(v)}function Du(i){const t=[0,0,i*.35];for(let s=0;s<6;s++){const r=s/6*Math.PI*2;t.push(Math.cos(r)*i,Math.sin(r)*i,0)}const e=[];for(let s=0;s<6;s++)e.push(0,1+s,1+(s+1)%6);const n=new te;return n.setAttribute("position",new Rt(t,3)),n.setIndex(e),n.computeVertexNormals(),Te(n,3)}function Zr(i,t){const e=i.attributes.normal;let n=0;for(let s=0;s<e.count;s++)n+=e.getY(s);if(n>0!==t){const s=i.index.array;for(let r=0;r<s.length;r+=3){const o=s[r+1];s[r+1]=s[r+2],s[r+2]=o}i.computeVertexNormals()}}function Uu(i,t,e=.07){const n=[],s=[];for(const[c,l]of t)n.push(-i/2,l-e,c,i/2,l-e,c);for(let c=0;c<t.length-1;c++){const l=c*2;s.push(l,l+1,l+2,l+1,l+3,l+2)}const r=t[t.length-1],o=n.length/3;n.push(-i/2,r[1]-e,r[0],i/2,r[1]-e,r[0],-i/2,r[1],r[0],i/2,r[1],r[0]),s.push(o,o+2,o+1,o+1,o+2,o+3);const a=new te;return a.setAttribute("position",new Rt(n,3)),a.setIndex(s),a.computeVertexNormals(),Zr(a,!1),Te(a)}const ch=i=>{const t=i.clone();if(t.scale(1,1,-1),t.index){const e=t.index.array;for(let n=0;n<e.length;n+=3){const s=e[n+1];e[n+1]=e[n+2],e[n+2]=s}return t}for(const e of Object.keys(t.attributes)){const n=t.attributes[e],s=n.itemSize,r=n.array;for(let o=0;o<n.count/3;o++)for(let a=0;a<s;a++){const c=(o*3+1)*s+a,l=(o*3+2)*s+a,h=r[c];r[c]=r[l],r[l]=h}}return t};function zr(i,t=.07){const e=new Si,n=i.length;e.moveTo(-i[n-1][0],i[n-1][1]-t);for(let r=n-1;r>=0;r--)e.lineTo(-i[r][0],i[r][1]+.02);for(let r=1;r<n;r++)e.lineTo(i[r][0],i[r][1]+.02);for(let r=n-1;r>=0;r--)e.lineTo(i[r][0],i[r][1]-t);for(let r=1;r<n;r++)e.lineTo(-i[r][0],i[r][1]-t);const s=new Kn(e,{depth:.05,bevelEnabled:!1,curveSegments:1});return s.rotateY(Math.PI/2),s.translate(-.025,0,0),s.computeVertexNormals(),Te(s)}function $r(i,t,e=.05,n=5){const s=[];for(let r=0;r<n;r++){const o=r/(n-1);s.push([o*i,t*Math.pow(1-o,1.35)+e*o**3])}return s}function kr(i,t,e=3,n=!0,s=!1){const r=Iu(i,t,e,s),o=Uu(i,t),a=[r,ch(r),o,ch(o)];if(n){const c=t[0][1],l=new Ee(i,.13,.2);l.translate(0,c+.04,0);const h=new Ee(i+.04,.07,.13);h.translate(0,c+.14,0),a.push(Te(l),Te(h))}return Se(a)}function Fv(i,t,{cx:e,cz:n,w:s,d:r,H:o,horizontal:a,len:c}){const l=new Ht,h=new Ee(s,o,r,1,5,1),u=h.attributes.position,d=[];for(let S=0;S<u.count;S++){const b=u.getY(S)+o/2,T=b<.6?.66:b<1.25?.82:b<2?.93:1;d.push(T,T,T*.98)}h.setAttribute("color",new Rt(d,3)),h.translate(e,o/2,n),Te(h,.5);const f=new pt(h,de(i,"plaster_aged",{vertexColors:!0,normal:.6}));l.add(f);const g=new Ee(s+.01,.5,r+.01);os(g,[.42,.42,.42]),g.translate(e,.25,n),Te(g);const _=new pt(g,de(i,"stone_blocks_mossy",{vertexColors:!0}));_.raycast=He,l.add(_);const p=oe(Math.round(e*31+n*17+c*7)>>>0),m=new Xt,v=new ye,x=new A,y=new A;a||v.setFromAxisAngle(Lu,Math.PI/2);for(const[S,b,T]of[[.015,.235,0],[.262,.23,.35]]){let w=-c/2-T*p();for(;w<c/2;){const M=.45+p()*.5,L=Math.max(w,-c/2),N=Math.min(w+M,c/2);if(N-L>.12){const O=(L+N)/2,D=N-L-.018;y.set(a?e+O:e,S+b/2,a?n:n+O),x.set(D,b-.012-p()*.01,(a?r:s)+.04-p()*.012),t.blocks.push(m.compose(y,v,x).clone());const k=S<.1?p()<.55:p()<.22,F=.86+p()*.2;t.blockCols.push(k?[F*.82,F*.95,F*.72]:[F,F,F*.97])}w+=M}}const C=Math.max(1,Math.round(c));for(let S=0;S<C;S++){const b=-c/2+(S+.5)*(c/C);y.set(a?e+b:e,o-.02,a?n:n+b),t.caps.push(m.compose(y,v,x.set(c/C,1,1)).clone())}for(const S of[-1,1])y.set(a?e+S*c/2:e,o-.02,a?n:n+S*c/2),t.gables.push(m.compose(y,v,x.set(1,1,1)).clone());return l}function zv(){return{caps:[],gables:[],blocks:[],blockCols:[]}}const lh=$r(.72,.42,.04,5),kv=22;function Bv(i,t,e){const n=de(i,"roof_tile_clay"),s=de(i,"stone_blocks_mossy",{vertexColors:!0}),r=kr(1,lh,3),o=kr(1,$r(.72,.42,.04,3),3,!0,!0),a=os(xe(1,1,1,.04),[1,1,1]);Te(a,.9);const c=os(new Ee(1,1,1),[1,1,1]);Te(c,.9);const l=new le(zr(lh),n,t.gables.length);t.gables.forEach((p,m)=>l.setMatrixAt(m,p));const h=new A,u=new Map,d=p=>{h.setFromMatrixPosition(p);const m=Math.floor(h.x/10)+","+Math.floor(h.z/10);u.has(m)||u.set(m,{caps:[],blocks:[],cols:[],c:new A,n:0});const v=u.get(m);return v.c.add(h),v.n++,v};t.caps.forEach(p=>d(p).caps.push(p)),t.blocks.forEach((p,m)=>{const v=d(p);v.blocks.push(p),v.cols.push(t.blockCols[m])});const f=new gt,g=(p,m,v,x,y)=>{if(!v.length)return null;const C=new le(p,m,v.length);return v.forEach((S,b)=>{C.setMatrixAt(b,S),x&&C.setColorAt(b,f.setRGB(...x[b]))}),C.raycast=He,C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere(),y||(C.userData.noShadow=!0),C};let _=0;for(const p of u.values()){p.c.divideScalar(p.n);const m=new su;m.position.copy(p.c);const v=(...x)=>{const y=new Ht;y.position.copy(p.c).negate();for(const C of x)C&&y.add(C);return y};m.addLevel(v(g(r,n,p.caps,null,!0),g(a,s,p.blocks,p.cols,!1)),0),m.addLevel(v(g(o,n,p.caps,null,!0),g(c,s,p.blocks,p.cols,!1)),kv,.1),e.add(m),_+=p.caps.length*(r.attributes.position.count/3)}return l.raycast=He,l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),l.userData.noShadow=!0,e.add(l),{caps:t.caps.length,blocks:t.blocks.length,cells:u.size,trisNear:_,triCapNear:r.attributes.position.count/3,triCapFar:o.attributes.position.count/3}}function Gv(i,{innerX:t,wallX:e,minZ:n,maxZ:s,step:r}){const o=new Ht,a=de(i,"roof_tile_clay"),c=de(i,"wood_painted_chipped"),l=s-n+1,h=e-.4,u=t+.8-h,d=3.72,f=3,g=w=>d+(f-d)*w+.06*w**3,_=[];for(let w=0;w<5;w++){const M=w/4;_.push([M*u,g(M)])}const p=.1,m=new pt(Se([Iu(l,_,3),Uu(l,_,p)]),a);m.rotation.y=Math.PI/2,m.position.set(h,0,(n+s)/2),o.add(m);const v=[];for(const w of[-1,1]){const M=new Si;M.moveTo(_[0][0],_[0][1]+.03);for(const[N,O]of _)M.lineTo(N,O+.03);for(let N=_.length-1;N>=0;N--)M.lineTo(_[N][0],_[N][1]-p);const L=new Kn(M,{depth:.05,bevelEnabled:!1,curveSegments:1});L.translate(0,0,-.025),L.translate(0,0,w*(l/2)),L.computeVertexNormals(),v.push(Te(L))}const x=new pt(Se(v),a);x.position.set(h,0,(n+s)/2),o.add(x);const y=[],C=Math.atan2(d-f,u),S=t+.22,b=(S-h)/u;for(let w=n-.35;w<=s+.36;w+=.42){const M=new ge(.045,.045,1.25,6);M.rotateZ(-Math.PI/2-C),M.translate(S,g(b)-p-.05,w),y.push(M)}for(let w=n;w<=s+.01;w+=r){const M=xe(.78,.1,.16,.02);M.translate(t+.05,3.03,w),y.push(M);const L=xe(.3,.12,.3,.02);L.translate(t,2.66,w),y.push(L)}const T=new pt(Se(y),c);return T.raycast=He,o.add(T),o}const dn=Math.SQRT2;function Ts(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){const[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(o-s)*(t-n)/(r-n)}return i[i.length-1][1]}function Vv(i,{spacing:t=.34,rT:e=.06}={}){const n=i[0][0]/dn,s=i[i.length-1][0]/dn,r=[],o=[],a=[],c=[[1,0],[-1,0],[0,1],[0,-1]],l=[];for(const[d]of i)l.push(d/dn);for(const[d,f]of c){const g=(_,p,m)=>d?[d*_,p,m]:[m,p,f*_];for(let _=-s+t/2;_<s;_+=t){const p=Math.max(n,Math.abs(_)+.06);if(p>=s-.1)continue;const m=[p,...l.filter(w=>w>p+.02)],v=r.length/3,x=5;for(const w of m){const M=Ts(i,w*dn),L=.05,N=Ts(i,Math.min(s,w+L)*dn),O=Ts(i,Math.max(n,w-L)*dn),D=2*L,k=N-O,F=Math.hypot(D,k),H=-k/F,U=D/F;for(let W=0;W<x;W++){const tt=Math.PI*(W/(x-1)),at=Math.cos(tt)*e,_t=Math.sin(tt)*e*.95+.01;r.push(...g(w+H*_t,M+U*_t,_+at))}}for(let w=0;w<m.length-1;w++)for(let M=0;M<x-1;M++){const L=v+w*x+M,N=L+1,O=L+x,D=O+1;o.push(L,O,N,N,O,D)}const y=m[m.length-1],C=Ts(i,y*dn),S=Du(e*1.15),b=d?new A(d,-.25,0):new A(0,-.25,f);S.lookAt(b);const T=g(y+.015,C+e*.5,_);S.translate(T[0],T[1],T[2]),a.push(S)}}const h=new te;h.setAttribute("position",new Rt(r,3)),h.setIndex(o),h.computeVertexNormals(),Zr(h,!0),Te(h);const u=[];for(const[d,f]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const g=i.map(([_,p])=>new A(d*_/dn,p+.06,f*_/dn));u.push(new ks(new ss(g),Math.max(4,i.length*2),.085,6,!1))}return Se([h,...a,...u])}function Hv(i,t,{spacing:e=.45,r:n=.05,drop:s=.14}={}){const r=i[i.length-1][0]/dn,o=[];for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])for(let l=-r+e/2;l<r;l+=e){const h=Math.max(t,Math.abs(l)+.12),u=r+.04;if(h>=u-.3)continue;const d=p=>{const m=Ts(i,Math.min(p,r)*dn)-s;return a?new A(a*p,m,l):new A(l,m,c*p)},f=d(h),g=d(u),_=new ge(n,n,f.distanceTo(g),6);_.translate(0,f.distanceTo(g)/2,0),_.applyQuaternion(new ye().setFromUnitVectors(Lu,g.clone().sub(f).normalize())),_.translate(f.x,f.y,f.z),o.push(_)}return Se(o)}function Wv(i,{lowerProf:t,upperProf:e,lowerY:n,upperY:s,topY:r,colOffset:o,colPos:a}){const c=new Ht,l=de(i,"roof_tile_clay"),h=de(i,"wood_painted_chipped");for(const[_,p,m]of[[t,n,o],[e,s,2.2]]){const v=new pt(Vv(_),l);v.position.y=p,v.raycast=He,c.add(v);const x=new pt(Hv(_,m),h);x.position.y=p,x.raycast=He,c.add(x)}const u=[],d=o*2+.3,f=xe(d,.05,d,.01);f.translate(0,r+.13,0),u.push(f);for(let _=-4;_<=4;_++){const p=_/4*(d/2-.05),m=xe(d,.07,.07,.01);m.translate(0,r+.08,p),u.push(m);const v=xe(.07,.07,d,.01);v.translate(p,r+.08,0),u.push(v)}for(const[_,p]of a){const m=xe(.44,.14,.44,.03);m.translate(_,r-.27,p),u.push(m);const v=xe(.95,.12,.2,.025);v.translate(_,r-.27,p),u.push(v);const x=xe(.2,.12,.95,.025);x.translate(_,r-.27,p),u.push(x)}const g=new pt(Se(u),h);return g.raycast=He,c.add(g),c}const Hn=(i,t,e,n)=>{const s=new ge(i,t,e,6);return s.rotateY(Math.PI/6),s.translate(0,n,0),s};function Ya(i,t,e,n,s){const r=[];for(let o=0;o<i;o++){const a=o/i*Math.PI*2,c=new be(1,6,4);c.scale(n*.42,n*.16,n*.5),c.translate(0,0,n*.42),c.rotateX(s),c.rotateY(a),c.translate(0,e,0),c.translate(Math.sin(a)*t,0,Math.cos(a)*t),r.push(c)}return r}function Xv(i){const t=[Hn(.6,.64,.18,.09),Hn(.48,.52,.14,.25),...Ya(12,.22,.36,.2,.55),Hn(.15,.17,.95,.85),Hn(.2,.2,.05,.4),Hn(.19,.19,.05,1.3),Hn(.46,.34,.14,1.44),...Ya(12,.26,1.34,.22,-.75)];return new pt(Se(t),de(i,"stone_slab_worn"))}function qv(i){const t=new Ht,e=[Hn(.38,.38,.09,.045),Hn(.39,.37,.09,.56)],n=.37;for(let u=0;u<6;u++){const d=u/6*Math.PI*2+Math.PI/6,f=new Ee(.07,.43,.07);f.rotateY(d),f.translate(Math.sin(d)*n,.3,Math.cos(d)*n),e.push(f)}for(let u=0;u<6;u++){const d=u/6*Math.PI*2;if(Math.abs(Math.cos(d)+1)<.001)continue;const f=n*Math.cos(Math.PI/6)+.005,g=n*.92;for(const _ of[-1/3,1/3]){const p=new Ee(.018,.42,.018);p.translate(_*g,.3,f),p.rotateY(d),e.push(p)}for(const _ of[.2,.4]){const p=new Ee(g,.018,.018);p.translate(0,_,f),p.rotateY(d),e.push(p)}}t.add(new pt(Se(e),de(i,"stone_slab_worn")));const s=[[0,.45],[.2,.38],[.45,.2],[.62,.05],[.7,.13]],r=new ds(s.map(([u,d])=>new ct(u,d)),6);r.rotateY(Math.PI/6),r.translate(0,.6,0);const o=new ge(.7,.62,.05,6);o.rotateY(Math.PI/6),o.translate(0,.62,0);const a=[Te(r),o];for(let u=0;u<6;u++){const d=u/6*Math.PI*2+Math.PI/6,f=new jn(.045,.22,5);f.rotateX(-1.05),f.rotateY(d),f.translate(Math.sin(d)*.69,.78,Math.cos(d)*.69),a.push(f)}const c=new ge(.07,.09,.06,8);c.translate(0,1.07,0),a.push(c);const l=new be(.08,10,8);l.translate(0,1.15,0),a.push(l);const h=new jn(.04,.09,8);return h.translate(0,1.26,0),a.push(h),t.add(new pt(Se(a),de(i,"stone_blocks_mossy",{side:se}))),t}function Yv(i){const t=new Ht,e=-.56,n=[],s=xe(1.36,1.85,.2,.03);s.translate(0,1.2,e),n.push(s);const r=xe(1.6,.28,.42,.04);r.translate(0,.14,e),n.push(r),n.push(...Ya(10,0,.3,.26,.6).map(_=>(_.scale(2.6,1,.6),_.translate(0,0,e),_)));for(const _ of[-1,1]){const p=xe(.16,1.95,.28,.02);p.translate(_*.72,1.24,e),n.push(p)}for(const[_,p]of[[-.42,1.95],[0,2.02],[.42,1.95]]){const m=new rs(.15,.025,6,20);m.translate(_,p,e+.11),n.push(m);const v=new ge(.12,.12,.02,16);v.rotateX(Math.PI/2),v.translate(_,p,e+.105),n.push(v)}const o=new pt(Se(n),de(i,"stone_slab_worn"));o.raycast=He,t.add(o);const a=$r(.42,.3,.06,5),c=new pt(Se([kr(1.9,a,3),zr(a).translate(-.95,0,0),zr(a).translate(.95,0,0)]),de(i,"roof_tile_clay"));c.position.set(0,2.16,e),c.raycast=He,t.add(c);const l=i.material({color:"#55665c",roughness:.4},{color:"#6fbf96",roughness:.25,emissive:"#1d5a3c",emissiveIntensity:.45}),h=i.material({color:"#4a3434",roughness:.9},{color:"#c4303a",roughness:.8,emissive:"#3a0508",emissiveIntensity:.3}),u=[],d=[];for(const _ of[-1,1]){const p=_*.9,m=e+.36,v=new ge(.008,.008,.3,4);v.translate(p,2.05,m),d.push(v);const x=new rs(.035,.012,4,10);x.translate(p,1.9,m),d.push(x);const y=new be(.055,10,8);y.translate(p,1.82,m),u.push(y);const C=new jn(.045,.24,8,1,!0);C.translate(p,1.64,m),d.push(C)}const f=new pt(Se(u),l);f.raycast=He,f.userData.noShadow=!0;const g=new pt(Se(d),h);return g.raycast=He,g.userData.noShadow=!0,t.add(f,g),t}function Nu(i,t,e=3){const n=new fs(i,e),s=n.attributes.position,r=oe(t),o=[r()*6,r()*6,r()*6,1.6+r()*1.2],a=new A;for(let h=0;h<s.count;h++){a.fromBufferAttribute(s,h).normalize();const u=Math.sin(a.x*2.3+o[0])*Math.sin(a.y*2.1+o[1])*Math.sin(a.z*2.7+o[2])*.16+Math.sin(a.x*5.3+a.z*4.1+o[3])*.05,d=i*(1+u);let f=a.y*d*1.05;f<-i*.35&&(f=-i*.35+(f+i*.35)*.2),s.setXYZ(h,a.x*d,f,a.z*d)}n.computeVertexNormals();const c=n.attributes.normal,l=[];for(let h=0;h<s.count;h++){const u=Zn.smoothstep(c.getY(h),.35,.9)*.6;l.push(1-u*.35,1-u*.12,1-u*.5)}return n.setAttribute("color",new Rt(l,3)),Te(n,.8)}function Zv(i=5){const t=oe(i),e=[],n=new be(.62,8,6);n.scale(1,.5,1),n.translate(0,-.02,0),e.push(os(n,[.45,.55,.4]));const s=()=>{const r=[],o=[],a=(l,h,u)=>{const d=r.length/3,f=Math.cos(l),g=Math.sin(l),_=(p,m,v)=>r.push(f*p-g*m,v,g*p+f*m);_(0,0,0),_(h*.45,-u,h*.06),_(h*.45,u,h*.06),_(h,0,-h*.05),o.push(d,d+1,d+2,d+1,d+3,d+2)};a(0,.3,.07),a(.55,.24,.06),a(-.55,.24,.06);const c=new te;return c.setAttribute("position",new Rt(r,3)),c.setIndex(o),c.computeVertexNormals(),c};for(let r=0;r<46;r++){const o=t()*Math.PI*2,a=.15+t()*1.1,c=s();c.rotateZ(.25+t()*.4),c.rotateY(-o);const l=.5+t()*.18;c.translate(Math.cos(o)*l*Math.cos(a*.6),.08+Math.sin(a)*.36,Math.sin(o)*l*Math.cos(a*.6));const h=.75+t()*.35;e.push(os(c,[h*.9,h,h*.85]))}return Se(e,!0)}function $v(){const e=[0,0,0],n=[];for(const[o,a]of[[.25,.006],[.45,.03]])for(let c=0;c<=16;c++){const l=.3+c/16*(Math.PI*2-.3);e.push(Math.cos(l)*o,a+(o>.3?Math.sin(l*5)*.006:0),-Math.sin(l)*o)}const s=o=>1+o*17;for(let o=0;o<16;o++){n.push(0,s(0)+o+1,s(0)+o);const a=s(0)+o,c=s(1)+o;n.push(a,c+1,c,a,a+1,c+1)}const r=new te;return r.setAttribute("position",new Rt(e,3)),r.setIndex(n),r.computeVertexNormals(),Zr(r,!0),r}function Ou(i,t,e){const n=i.geometry.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}function jv(i,t){const e=[];for(const[o,a,c,l]of[[i,.05,0,t/2],[i,.05,0,-t/2],[.05,t,-i/2,0],[.05,t,i/2,0]]){const h=xe(o,a,.035,.01);h.translate(c,l,.0175),e.push(h)}const n=[new A(-i*.42,-t*.38,.012),new A(-i*.1,-t*.05,.016),new A(i*.15,t*.12,.016),new A(i*.4,t*.36,.012)];e.push(new ks(new ss(n),10,.018,5,!1));const s=new ks(new ss([n[1],new A(-i*.02,t*.3,.014),new A(-i*.18,t*.4,.01)]),6,.012,4,!1);e.push(s);const r=[[-i*.24,-t*.17,1],[i*.08,t*.05,1.15],[i*.33,t*.3,.9],[-i*.15,t*.38,.8]];for(const[o,a,c]of r){for(let h=0;h<5;h++){const u=h/5*Math.PI*2+.3,d=new be(1,6,4);d.scale(.045*c,.038*c,.016),d.translate(.04*c,0,0),d.rotateZ(u),d.translate(o,a,.022),e.push(d)}const l=new be(.02*c,6,4);l.scale(1,1,.8),l.translate(o,a,.03),e.push(l)}return Se(e)}function hh(i,t){const e=new Si;for(let s=0;s<=30;s++){const r=s/30*Math.PI*2,o=i*(.72+.28*Math.abs(Math.cos(2.5*r)));s?e.lineTo(Math.cos(r)*o,Math.sin(r)*o):e.moveTo(Math.cos(r)*o,Math.sin(r)*o)}const n=new Kn(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.4,bevelSize:t*.4,bevelSegments:1,curveSegments:1});return n.computeVertexNormals(),Te(n,3)}const uh=i=>{const t=new be(i,6,3,0,Math.PI*2,0,Math.PI/2);return t.rotateX(Math.PI/2),t};function Kv(i,t,e,n){const s=new Ht,r=-t*e/2,o=n/2+.1,a=Nv(new Ee(e,n,.14));a.position.set(r,o,0),s.add(a);const c=oe(t>0?511:733),l=Array.from({length:6},()=>.8+c()*.4),h=l.reduce((y,C)=>y+C,0),u=[];let d=r-e/2;for(const y of l){const C=y/h*e,S=c()*.006,b=c()*.012,T=xe(C-.004,n-b,.14-S,.008);T.translate(d+C/2,o-b/2,-S/2),u.push(T),d+=C}for(const y of[.45,1.6,2.75]){const C=xe(e-.12,.16,.05,.012);C.translate(r,y,-.095),u.push(C)}const f=jv(.95,.72);f.translate(r-t*.02,2.42,.07),u.push(f);for(const[y,C,S,b]of[[.95,.04,0,.36],[.95,.04,0,-.36],[.04,.72,-.455,0],[.04,.72,.455,0]]){const T=xe(y,C,.025,.008);T.translate(r-t*.02+S,.82+b,.08),u.push(T)}const g=new pt(Se(u),de(i,"wood_old_planks",{normal:.9}));g.raycast=He,s.add(g);const _=[];for(const y of[.42,1.42,2.95]){const S=xe(.82,.085,.014,.004);S.translate(-t*(.82/2+.02),y,.077),_.push(S);const b=hh(.07,.01);b.translate(-t*(.82+.04),y,.072),_.push(b);for(let w=0;w<4;w++){const M=uh(.016);M.translate(-t*(.12+w*.2),y,.084),_.push(M)}const T=new ge(.03,.03,.16,8);T.translate(-t*.015,y,.07),_.push(T)}for(let y=0;y<7;y++){const C=uh(.013);C.translate(-t*(e-.07),.35+y*.42,.074),_.push(C)}const p=hh(.13,.014);p.translate(-t*(e-.3),1.62,.074),_.push(p);const m=new pt(Se(_),de(i,"bronze_patina",{normal:.5}));m.raycast=He,s.add(m);const v=new pt(new rs(.12,.022,8,18),de(i,"bronze_patina",{normal:.5}));v.position.set(-t*(e-.3),1.5,.11),v.raycast=He,s.add(v);const x=new pt(new ge(.025,.025,.05,8),v.material);return x.rotation.x=Math.PI/2,x.position.set(-t*(e-.3),1.62,.1),x.raycast=He,s.add(x),s}function Jv(i,t,e){const n=new Ht,s=de(i,"wood_painted_chipped"),r=de(i,"stone_blocks_mossy"),o=[],a=[];for(const d of[-1,1]){const f=xe(.5,3.9,.9,.05);f.translate(d*(t+.25),1.95,0),o.push(f);const g=xe(.8,.4,1.1,.05);g.translate(d*(t+.25),.2,0),a.push(g);const _=xe(.62,.12,1,.03);_.translate(d*(t+.25),.43,0),a.push(_);for(const p of[-1,1]){const m=xe(.16,.34,.12,.02);m.translate(d*(t-.05),3.45,p*.38),o.push(m)}}const c=xe(e+1.4,.45,1,.05);c.translate(0,3.8,0),o.push(c);for(const d of[-1,1]){const f=xe(.22,.3,1.06,.03);f.translate(d*(e/2+.75),3.8,0),o.push(f)}const l=xe(e,.12,.5,.02);l.translate(0,.06,0),a.push(l);const h=new pt(Se(o),s),u=new pt(Se(a),r);return n.add(h,u),n}function Qv(i,t,e,n){const s=new Ht,r=de(i,"roof_tile_clay"),o=$r(e,n,.1,6),a=new pt(kr(t,o,3),r);s.add(a);const c=[];for(const h of[-1,1]){const u=zr(o,.09);u.translate(h*t/2,0,0),c.push(u);const d=new ge(.03,.11,.42,6);d.rotateZ(h*-.5),d.translate(h*(t/2-.05),o[0][1]+.32,0),c.push(d)}const l=new pt(Se(c),r);return s.add(l),s}function tx(i){const{V:t,collision:e}=i,n=new Ht,s=Ct.wall.height,r=Ct.wall.thickness;t.named("plaster");const o=t.named("stoneDark");t.named("roofTile",{flatShading:!0});const a=zv();function c(p,m,v,x){const y=Math.abs(m-x)<.01,C=Math.abs(y?v-p:x-m),S=(p+v)/2,b=(m+x)/2,T=y?C:r,w=y?r:C;{n.add(Fv(t,a,{cx:S,cz:b,w:T,d:w,H:s,horizontal:y,len:C})),e.addBox(S-T/2,S+T/2,b-w/2,b+w/2,"wall");return}}const{minX:l,maxX:h,minZ:u,maxZ:d}=Ct.garden,f=Ct.gate.opening/2;c(l,d,h,d),c(l,u,l,d),c(h,u,h,d),c(l,u,-f-.3,u),c(f+.3,u,h,u);const g=Ct.courtyard;c(g.minX,g.minZ,g.minX,g.maxZ),c(g.maxX,g.minZ,g.maxX,g.maxZ),c(g.minX,g.minZ,g.maxX,g.minZ);const _=t.named("woodDark");for(const p of[-14,-7,7,14]){const m=new pt(new rs(.7,.09,8,24),o);m.position.set(p,1.8,d-r/2-.02),n.add(m);const v=Jt(1,.06,.05,_,p,1.8,d-r/2-.02),x=v.clone();x.rotation.z=Math.PI/2,n.add(v,x)}return a.caps.length&&(n.userData.archWalls=Bv(t,a,n)),ex(i,n),nx(i,n),n}function ex(i,t){const{V:e,collision:n}=i,s=Ct.gallery;e.named("woodRed"),e.named("roofTile",{flatShading:!0}),e.named("stone");const r=s.x,o=Ct.garden.minX+Ct.wall.thickness/2,a=r-o,c=s.maxZ-s.minZ;{const l=de(e,"wood_painted_chipped"),h=Jt(a+.4,.15,c+.4,de(e,"stone_slab_worn"),(r+o)/2,.075,(s.minZ+s.maxZ)/2);Te(h.geometry),t.add(h);const u=[];for(let g=s.minZ;g<=s.maxZ+.01;g+=s.step){t.add(Ou(di(.13,.15,2.9,l,r,1.45,g,10),.9,2.9)),n.addCircle(r,g,.18,"gallery-column");const _=new ge(.21,.25,.12,8);_.translate(r,.21,g),u.push(_)}const d=new pt(Se(u),de(e,"stone_blocks_mossy"));d.raycast=He,t.add(d);const f=Jt(.2,.25,c,l,r,2.85,(s.minZ+s.maxZ)/2);Te(f.geometry),t.add(f),t.add(Gv(e,{innerX:r,wallX:o,minZ:s.minZ,maxZ:s.maxZ,step:s.step}));return}}function nx(i,t){const{V:e}=i,n=oe(77),s=70,r=[];for(;r.length<s;){const o=(n()*2-1)*48,a=(n()*2-1)*54;if(Math.abs(o)<27&&a>-40&&a<33)continue;const l=5+n()*6,h=2.2+n()*2.5;r.push({x:o,z:a,h:l,r:h,type:Lv[r.length]})}t.add(Rv(e,r))}function ix(i){const{V:t,collision:e}=i,n=Ct.pavilion,s=new Ht;s.position.set(n.x,0,n.z);const r=de(t,"stone_blocks_mossy"),o=de(t,"stone_slab_worn"),a=de(t,"wood_painted_chipped"),c=t.named("woodDark"),l=t.named("gold"),h=de(t,"roof_tile_clay",{side:se}),u=t.named("curtain",{side:se}),d=t.named("paperLamp"),f=n.half*2,g=n.height;s.add(Jt(f,g,f,r,0,g/2,0)),s.add(Jt(f+.3,.18,f+.3,o,0,.09,0)),s.add(Jt(f+.1,.08,f+.1,o,0,g-.04,0));const _=n.stairs,p=4,m=(_.maxX-_.minX)/p,v=_.maxZ-_.minZ;for(let U=0;U<p;U++){const W=(U+1)*g/p,tt=_.minX-n.x+(U+.5)*m;s.add(Jt(m+.02,W,v,r,tt,W/2,(_.minZ+_.maxZ)/2-n.z))}for(const U of[-1,1]){const W=(_.minZ+_.maxZ)/2-n.z+U*(v/2+.12),tt=Jt(2.2,.25,.22,o,_.minX-n.x+1,g*.55,W);tt.rotation.z=Math.atan2(g,2),s.add(tt)}const x=n.half-.5,y=3,C=[[-x,-x],[x,-x],[x,x],[-x,x],[x,0],[0,-x],[0,x]];for(const[U,W]of C)s.add(di(.3,.32,.18,o,U,g+.09,W,8)),s.add(di(.17,.19,y,a,U,g+y/2,W,12)),e.addCircle(n.x+U,n.z+W,.25,"pavilion-column");const S=g+y,b=x*2;for(const[U,W,tt]of[[0,-x,0],[0,x,0],[-x,0,1],[x,0,1]]){const at=Jt(b+.4,.3,.26,a,U,S-.05,W);tt&&(at.rotation.y=Math.PI/2),s.add(at);const _t=Jt(b-.4,.06,.06,l,U,S-.45,W);tt&&(_t.rotation.y=Math.PI/2),s.add(_t);for(let Nt=-3;Nt<=3;Nt++){const Y=Jt(.05,.4,.05,c,tt?U:U+Nt*.45,S-.3,tt?W+Nt*.45:W);s.add(Y)}}const T=n.half-.15,w=.6;function M(U,W,tt,at){const _t=Math.abs(W-at)<.01,Nt=Math.abs(_t?tt-U:at-W),Y=(U+tt)/2,Z=(W+at)/2,ht=Jt(_t?Nt:.1,.08,_t?.1:Nt,a,Y,g+w,Z),ot=Jt(_t?Nt:.08,.06,_t?.08:Nt,a,Y,g+.12,Z);s.add(ht,ot);const dt=Math.max(2,Math.round(Nt/.5));for(let St=0;St<=dt;St++){const Bt=St/dt,Q=_t?U+(tt-U)*Bt:Y,et=_t?Z:W+(at-W)*Bt;s.add(Jt(.05,w,.05,c,Q,g+w/2,et))}const mt=.2;e.addBox(n.x+Y-(_t?Nt/2:mt/2),n.x+Y+(_t?Nt/2:mt/2),n.z+Z-(_t?mt/2:Nt/2),n.z+Z+(_t?mt/2:Nt/2),"pavilion-rail")}const L=_.minZ-n.z,N=_.maxZ-n.z;M(-T,-T,T,-T),M(-T,T,T,T),M(T,-T,T,T),M(-T,-T,-T,L),M(-T,N,-T,T);for(const[U,W,tt]of[[x/2,-x,0],[-x/2,x,0],[x,x/2,1],[x,-x/2,1]]){const at=new pt(new pn(1.6,2.2,1,6),u);at.position.set(U+(tt?.2:0),S-1.4,W+(tt?0:W>0?.2:-.2)),tt&&(at.rotation.y=Math.PI/2),at.userData.noShadow=!0,s.add(at)}const O=[[4,1],[5.3,.55],[6.4,.2],[7.1,.05],[7.6,.24]],D=[[0,2.5],[.6,2.1],[2,1.25],[3.6,.45],[4.8,.08],[5.4,.28]],k=Kl(O,h);k.position.y=S+.15,s.add(k),s.add(Jt(4.4,.9,4.4,a,0,S+1.35,0)),s.add(Jt(4.6,.12,4.6,l,0,S+.92,0));const F=Kl(D,h);F.position.y=S+1.7,s.add(F);{for(const U of[k,F]){const W=U.children[0];Te(W.geometry);const tt=new pt(W.geometry.clone(),de(t,"wood_painted_chipped",{side:se}));tt.rotation.copy(W.rotation),tt.position.y=-.08,U.add(tt)}s.add(Wv(t,{lowerProf:O,upperProf:D,lowerY:S+.15,upperY:S+1.7,topY:S,colOffset:x,colPos:C}))}s.add(di(.05,.2,.5,l,0,S+1.7+2.65,0,8));const H=new pt(new be(.2,12,8),l);H.position.set(0,S+1.7+3,0),s.add(H);for(const[U,W]of[[1,1],[1,-1],[-1,1],[-1,-1]]){for(const[at,_t]of[[7.6*.7071,S+.15+.24],[5.4*.7071,S+1.7+.28]]){const Nt=new pt(new jn(.1,.9,6),h);Nt.position.set(U*at,_t+.2,W*at),Nt.rotation.z=-U*.9,Nt.rotation.x=W*.9,s.add(Nt)}const tt=di(.16,.16,.35,d,U*x,S-.55,W*x,10);s.add(tt)}return s.traverse(U=>{if(!(!U.isMesh||!U.material||!U.material.userData||!U.material.userData.pbrSet)){if(U.geometry.type==="BoxGeometry")Te(U.geometry);else if(U.geometry.type==="CylinderGeometry"){const W=U.geometry.parameters;Ou(U,2*Math.PI*W.radiusBottom,W.height)}}}),e.addGround((U,W)=>Math.abs(U-n.x)<=n.half&&Math.abs(W-n.z)<=n.half?g:U>=_.minX&&U<=_.maxX&&W>=_.minZ&&W<=_.maxZ?g*(U-_.minX)/(_.maxX-_.minX):null),s}function ws(i){const t=Ct.bridge;return Math.abs(i)>t.halfLength?0:t.height*Math.cos(Math.PI*i/(2*t.halfLength))}function sx(i){const{V:t,collision:e}=i,n=Ct.bridge,s=new Ht;s.position.x=n.x;const r=t.named("stone"),o=t.named("stoneDark"),a=n.halfLength,c=n.halfWidth,l=16;for(let _=0;_<l;_++){const p=-a+2*a*_/l,m=-a+2*a*(_+1)/l,v=ws(p),x=ws(m),y=Math.hypot(m-p,x-v),C=Jt(c*2,.18,y+.04,r,0,(v+x)/2-.09,(p+m)/2);C.rotation.x=-Math.atan2(x-v,m-p),s.add(C)}const h=1.6,u=-.6,d=new Si;d.moveTo(-a,u),d.lineTo(-h,u),d.absarc(0,u,h,Math.PI,0,!0),d.lineTo(a,u);for(let _=l;_>=0;_--){const p=-a+2*a*_/l;d.lineTo(p,ws(p)-.02)}d.closePath();const f=new Kn(d,{depth:.3,bevelEnabled:!1,curveSegments:16});for(const _ of[-c,c-.3]){const p=new pt(f,o);p.rotation.y=Math.PI/2,p.position.x=_,s.add(p)}const g=9;for(const _ of[-1,1]){let p=null;for(let m=0;m<g;m++){const v=-a+.3+(2*a-.6)*m/(g-1),x=ws(v),y=_*(c-.12);s.add(di(.07,.08,.75,r,y,x+.37,v,8));const C=new pt(new be(.11,10,8),r);if(C.position.set(y,x+.82,v),s.add(C),p){const S=Math.hypot(v-p.z,x-p.h);for(const b of[.62,.25]){const T=Jt(.07,.07,S,r,y,(x+p.h)/2+b,(v+p.z)/2);T.rotation.x=-Math.atan2(x-p.h,v-p.z),s.add(T)}}p={z:v,h:x}}}return e.addWalkway((_,p)=>Math.abs(_-n.x)<=n.walkHalfWidth&&Math.abs(p)<=a+.2),e.addGround((_,p)=>Math.abs(_-n.x)<=c&&Math.abs(p)<=a?ws(p):null),e.addBox(n.x-c-.1,n.x-n.walkHalfWidth-.05,-a,a,"bridge-rail"),e.addBox(n.x+n.walkHalfWidth+.05,n.x+c+.1,-a,a,"bridge-rail"),s}function dh(i,t,e=0){const n=Ct.stream;return t>n.minZ-e*.6&&t<n.maxZ+e*.6}function fh(i,t,e=0){const n=Ct.pond,s=(i-n.x)/(n.rx+e*.6),r=(t-n.z)/(n.rz+e*.6);return s*s+r*r<1}function rx(i){const{V:t,collision:e}=i,n=new Ht,s=t.named("water");t.named("rock",{flatShading:!0});const r=Ct.garden,o=Ct.stream,a=Ct.pond,c=r.maxX-r.minX,l=new pt(new pn(c,o.maxZ-o.minZ),s);l.rotation.x=-Math.PI/2,l.position.set(0,.04,(o.minZ+o.maxZ)/2),l.receiveShadow=!0,l.userData.noShadow=!0,n.add(l);const h=new pt(new gi(1,48),s);h.rotation.x=-Math.PI/2,h.scale.set(a.rx,a.rz,1),h.position.set(a.x,.045,a.z),h.userData.noShadow=!0,n.add(h);const u=oe(11),d=Nu(.4,1101,1),f=[];for(let v=r.minX+.8;v<r.maxX-.5;v+=1.1)for(const x of[o.minZ-.1,o.maxZ+.1])Math.abs(v-Ct.bridge.x)<1.8||fh(v,x,0)||f.push([v+(u()-.5)*.4,x+(u()-.5)*.3,.6+u()*.6]);for(let v=0;v<Math.PI*2;v+=.14){const x=a.x+Math.cos(v)*(a.rx+.15),y=a.z+Math.sin(v)*(a.rz+.15);dh(x,y,0)||f.push([x,y,.6+u()*.7])}const g=new le(d,de(t,"stone_blocks_mossy",{vertexColors:!0}),f.length),_=new Xt,p=new ye,m=new Pe;return f.forEach(([v,x,y],C)=>{m.set(u()*3,u()*3,u()*3),p.setFromEuler(m),_.compose(new A(v,.08,x),p,new A(y,y*.55,y)),g.setMatrixAt(C,_)}),g.receiveShadow=!0,n.add(g),e.addWater((v,x,y)=>dh(v,x,y)||fh(v,x,y)),ox(i,n,u),n}function ox(i,t,e){const{V:n}=i,s=Ct.pond,r=Ct.stream,o=[];let a=0;for(;o.length<34&&a++<500;){let C,S;if(e()<.6){const b=e()*Math.PI*2,T=Math.sqrt(e())*.85;C=s.x+Math.cos(b)*s.rx*T,S=s.z+Math.sin(b)*s.rz*T}else C=(e()*2-1)*22,S=r.minZ+.6+e()*(r.maxZ-r.minZ-1.2);Math.abs(C-Ct.bridge.x)<2.2||o.push([C,S,.5+e()*.5])}let c;c=$v();const l=new le(c,new ne({color:"#6f9a4a",roughness:.7,side:se}),o.length),h=new le(c,new ne({color:"#4a4740",roughness:.95,side:se}),o.length),u=new Xt,d=new ye;o.forEach(([C,S,b],T)=>{d.setFromAxisAngle(new A(0,1,0),e()*Math.PI*2),u.compose(new A(C,.07,S),d,new A(b*1.2,1,b*1.2)),l.setMatrixAt(T,u),u.compose(new A(C,.065,S),d,new A(b*.8,1,b*.7)),h.setMatrixAt(T,u)}),l.userData.noShadow=!0,h.userData.noShadow=!0,t.add(n.dream(l),n.reality(h));const f=new be(.1,8,6);f.scale(.6,1.6,.3),f.translate(0,.14,0);const g=new ne({color:"#f7b6c8",emissive:"#7a2a40",emissiveIntensity:.25,roughness:.6}),_=o.filter((C,S)=>S%2===0),p=new le(f,g,_.length*8);let m=0;const v=new Pe;for(const[C,S,b]of _)for(let T=0;T<8;T++){const w=T/8*Math.PI*2;v.set(.55,w,0,"YXZ"),d.setFromEuler(v),u.compose(new A(C,.1,S),d,new A(b*1.4,b*1.4,b*1.4)),p.setMatrixAt(m++,u)}p.userData.noShadow=!0,t.add(n.dream(p));const x=new ge(.008,.015,1,4);x.translate(0,.5,0);const y=new le(x,new ne({color:"#4b4840",roughness:1}),160);for(let C=0;C<160;C++){const S=(e()*2-1)*23,b=e()<.5?r.minZ-.2:r.maxZ+.2;if(Math.abs(S)<2){u.makeScale(0,0,0),y.setMatrixAt(C,u);continue}v.set((e()-.5)*.5,0,(e()-.5)*.5),d.setFromEuler(v),u.compose(new A(S,0,b+(e()-.5)*.6),d,new A(1,.6+e()*.9,1)),y.setMatrixAt(C,u)}y.userData.noShadow=!0,t.add(n.reality(y))}const Gs=()=>{};function ax(i,t,e,n){const s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=t,r[o*3+1]=e,r[o*3+2]=n;return i.setAttribute("color",new Oe(r,3)),i}function Fu(i,t,e,n=3,s=[.8,.8,.8]){const r=[0,0,0],o=[...s];for(let l=0;l<=n;l++){const h=-Math.PI/2+Math.PI*l/n,u=i*(.55+.45*Math.cos(h)),d=t*Math.sin(h);r.push(u,e*(u/i)**2,d),o.push(1,1,1)}const a=[];for(let l=1;l<=n;l++)a.push(0,l,l+1);const c=new te;return c.setAttribute("position",new Rt(r,3)),c.setAttribute("color",new Rt(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function zu(i){const t=[];for(let n=0;n<5;n++){const s=Fu(i,i*.55,i*.35,3,[1,.86,.5]);s.rotateY(n/5*Math.PI*2),s.deleteAttribute("normal"),t.push(s)}const e=tn(t);return e.computeVertexNormals(),e}function cx(i){const t=[];[{n:7,len:1,cup:.55,lift:0,shade:.75},{n:6,len:.72,cup:.85,lift:.18,shade:.85},{n:5,len:.45,cup:1.1,lift:.34,shade:.95}].forEach((r,o)=>{for(let a=0;a<r.n;a++){const c=Fu(i*r.len,i*r.len*.62,i*r.cup,3,[r.shade,r.shade,r.shade]);c.rotateY(a/r.n*Math.PI*2+o*.45),c.translate(0,i*r.lift,0),t.push(c)}});const n=ax(new jn(i*.16,i*.22,5,1,!0),1,.82,.4);n.translate(0,i*.45,0),n.deleteAttribute("uv");for(const r of[...t,n])r.deleteAttribute("normal");const s=tn([...t,n]);return s.computeVertexNormals(),s}function lx(i=.38,t=.045){const e=[];for(let r=0;r<3;r++){const o=[],a=[],c=.08+r*.05;for(let u=0;u<=2;u++){const d=u/2,f=t*(1-d*.85),g=i*d*(1-r*.12),_=c*d*d;o.push(-f/2,g,_,f/2,g,_);const p=.75+.5*d;a.push(p,p,p,p,p,p)}const l=[];for(let u=0;u<2;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new te;h.setAttribute("position",new Rt(o,3)),h.setAttribute("color",new Rt(a,3)),h.setIndex(l),h.rotateY(r/3*Math.PI*2+.3),e.push(h)}const s=tn(e);return s.computeVertexNormals(),s}function hx(i=.3,t=.032){const e=[];for(let r=0;r<3;r++){const o=[],a=[],c=.16+r*.07;for(let u=0;u<=2;u++){const d=u/2,f=t*(1-d*.8),g=i*(d-c*d*d*.9)*(1-r*.1),_=c*d*d*1.4;o.push(-f/2,g,_,f/2,g,_);const p=.8+.3*d;a.push(p,p,p,p,p,p)}const l=[];for(let u=0;u<2;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new te;h.setAttribute("position",new Rt(o,3)),h.setAttribute("color",new Rt(a,3)),h.setIndex(l),h.rotateY(r/3*Math.PI*2+.9),e.push(h)}const s=tn(e);return s.computeVertexNormals(),s}function ph(i=.008){const t=new ge(i*.7,i,1,4,1,!0);return t.translate(0,.5,0),t}function ux(i=.022){const t=new jn(i,i*2.2,5,1,!0);return t.rotateX(Math.PI),t}function ku(i,{strength:t=1,speed:e=1}={}){const n=new Nr({vertexColors:!0,side:se,...i}),s={uSway:{value:new ct(t,e)}};return n.onBeforeCompile=r=>{r.uniforms.uTriTime=Ki.uTriTime,r.uniforms.uSway=s.uSway,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTriTime;
uniform vec2 uSway;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          float hh = max(position.y, 0.0) / 0.38;
          vec2 root = vec2(0.0);
          #ifdef USE_INSTANCING
            root = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
          #endif
          float ph = root.x * 0.35 + root.y * 0.27;
          float t = uTriTime * uSway.y;
          float sway = sin(t * 1.6 + ph) * 0.6 + sin(t * 2.7 + ph * 1.7) * 0.25;
          transformed.x += sway * 0.05 * hh * hh * uSway.x;
          transformed.z += sway * 0.025 * hh * hh * uSway.x;
        }`)},n.customProgramCacheKey=()=>"sway-plant",n}const Za=.088,dx=.4;function Lr(i,t,e,n){const s=new te;return s.setAttribute("position",new Rt(i,3)),s.setAttribute("color",new Rt(t,3)),s.setAttribute("aKeep",new Rt(e,1)),s.setIndex(n),s}function fx(i,t,e,n,s,r){const o=[0,.4,.75,1],a=[-1,0,1],c=a.length,l=[],h=[],u=[];for(const f of o)for(const g of a){const _=t*Math.sqrt(Math.max(0,1-((f-.6)/.6)**2)),p=i*(f-.12*g*g*f**3),m=e*f*f+.5*e*g*g*f-n*Math.max(0,f-.75)/.25+s*g*f;l.push(p,m,_*g);const v=.78+.2*f+(Math.abs(g)>.5?.02:0);h.push(v,v,v),u.push(0)}const d=[];for(let f=0;f<o.length-1;f++)for(let g=0;g<c-1;g++){const _=f*c+g,p=_+1,m=_+c,v=m+1;f>0&&d.push(_,p,m),d.push(p,v,m)}if(r){const f=i*.05,g=(o.length-1)*c,_=l.length/3;for(let p=0;p<c;p++){const m=(g+p)*3;l.push(l[m],l[m+1]-f,l[m+2]),h.push(.8,.8,.8),u.push(0)}for(let p=0;p<c-1;p++)d.push(g+p,_+p,g+p+1,g+p+1,_+p,_+p+1)}return Lr(l,h,u,d)}function px(i=Za,t="single"){const e=[],n=t==="half",s=t==="double"?[{sc:1,rot:0,tilt:.22,rim:!0,lift:0},{sc:.68,rot:Math.PI/5,tilt:.6,rim:!1,lift:.05}]:[{sc:n?.85:1,rot:0,tilt:n?1:.25,rim:!0,lift:0}];for(const o of s)for(let a=0;a<5;a++){const c=Math.sin(a*12.9898+o.sc*78.233),l=i*.86*o.sc*(1+.08*c),h=fx(l,l*.5,i*(n?.18:.12),i*(n?.02:.06),i*.03*c,o.rim);h.rotateZ(o.tilt+.06*c),h.translate(i*.06,i*o.lift,0),h.rotateY(a/5*Math.PI*2+o.rot+.08*c),e.push(h)}if(!n){const o=[0,i*.03,0],a=[.85,.8,.45],c=[];for(let d=0;d<5;d++){const f=d/5*Math.PI*2;o.push(Math.cos(f)*i*.16,i*.03,Math.sin(f)*i*.16),a.push(.95,.88,.55),c.push(0,1+(d+1)%5,1+d)}e.push(Lr(o,a,new Array(6).fill(1),c));const l=[],h=[],u=[];for(let d=0;d<8;d++){const f=d/8*Math.PI*2+.2,g=i*(.36+.1*Math.sin(d*2.3)),_=Math.cos(f),p=Math.sin(f),m=l.length/3,v=i*.014,x=_*i*.3,y=p*i*.3;l.push(_*i*.05-p*v,i*.03,p*i*.05+_*v),l.push(_*i*.05+p*v,i*.03,p*i*.05-_*v),l.push(x,g,y),h.push(1,.97,.88,1,.97,.88,1,.85,.35),u.push(m,m+1,m+2);const C=i*.035;l.push(x-p*C,g,y+_*C,x+p*C,g,y-_*C,x+_*C,g+C,y+p*C),h.push(1,.78,.18,1,.78,.18,1,.72,.12),u.push(m+3,m+4,m+5)}e.push(Lr(l,h,new Array(l.length/3).fill(1),u))}{const o=[],a=[],c=[];for(let l=0;l<5;l++){const h=l/5*Math.PI*2+Math.PI/5,u=o.length/3;o.push(Math.cos(h-.45)*i*.07,-i*.04,Math.sin(h-.45)*i*.07),o.push(Math.cos(h+.45)*i*.07,-i*.04,Math.sin(h+.45)*i*.07),o.push(Math.cos(h)*i*.3,-i*.02,Math.sin(h)*i*.3),a.push(.42,.14,.16,.42,.14,.16,.55,.2,.2),c.push(u,u+2,u+1)}e.push(Lr(o,a,new Array(15).fill(1),c))}{const o=new ge(i*.035,i*.045,i*.36,3,1,!0);o.translate(0,-i*.22,0),o.deleteAttribute("normal"),o.deleteAttribute("uv");const a=o.attributes.position.count;o.setAttribute("color",new Rt(new Array(a).fill(0).flatMap(()=>[.36,.2,.14]),3)),o.setAttribute("aKeep",new Rt(new Array(a).fill(1),1)),e.push(o)}const r=tn(e);return r.computeVertexNormals(),r}function mx(i=.045){const t=[[0,0],[.45,.1],[.9,.4],[.95,.75],[.6,1.05],[0,1.25]],e=new ds(t.map(([r,o])=>new ct(r*i,o*i*1.4)),7);e.deleteAttribute("uv");const n=e.attributes.position,s=[];for(let r=0;r<n.count;r++){const o=n.getY(r)/(i*1.75),a=o<.35?[.4,.15,.15]:o<.7?[.78,.3,.4]:[.95,.55,.65];s.push(...a)}return e.setAttribute("color",new Rt(s,3)),e}function gx(){const i=new ne({color:"#ffffff",vertexColors:!0,emissive:"#ff6a8a",emissiveIntensity:.2,roughness:.6,side:se});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aKeep;`).replace("#include <color_vertex>",`vColor = vec3(1.0);
        #ifdef USE_COLOR
          vColor *= color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(instanceColor.xyz, vec3(1.0), aKeep);
        #endif`)},i.customProgramCacheKey=()=>"puzzle-plum",i}const _x=!0,Xo=new Set([0,1,2,3,4,5,6,7,8,9,10]);function Bu(i,t=1,e=4){const n=[],s=[],r=new A(0,1,0);function o(c,l,h,u,d){const f=c.clone().addScaledVector(l,h);if(n.push(vv(c,f,u,u*.68,d>2?7:5)),d===0){s.push(f);return}const g=d>=3?2:2+(i()<.5?1:0);for(let _=0;_<g;_++){const p=l.clone().add(new A((i()-.5)*1.5,(i()-.2)*.8,(i()-.5)*1.5));p.add(r.clone().multiplyScalar(.25)).normalize(),o(f,p,h*(.62+i()*.18),u*.62,d-1),d<=2&&s.push(f.clone().lerp(c,.3))}}const a=new A((i()-.5)*.35,1,(i()-.5)*.35).normalize();return o(new A(0,0,0),a,2.6*t,.32*t,e),{geometry:tn(n),tips:s}}function qo(i,t,{perPoint:e=7,spread:n=.55,size:s=.13,colors:r,shape:o="ico"}){const a=i.length*e,c=o==="plum"||o==="peony",l=o==="plum"?zu(s*1.15):o==="peony"?cx(s*1.1):new fs(s,0),h=c?new Nr({color:"#ffffff",emissive:"#b36a7a",emissiveIntensity:.38,vertexColors:!0,side:se}):new ne({color:"#ffffff",emissive:"#5a1a2a",emissiveIntensity:.22,roughness:.7}),u=new le(l,h,a),d=new Xt,f=new ye,g=new Pe,_=oe(i.length*131+e*17+(o==="plum"?1:2)),p=new gt;let m=0;for(const v of i)for(let x=0;x<e;x++){o==="plum"?(g.set(_()*Math.PI*2,_()*Math.PI*2,_()*Math.PI*2),f.setFromEuler(g)):o==="peony"&&(g.set((_()-.5)*.6,_()*Math.PI*2,(_()-.5)*.6),f.setFromEuler(g));const y=.7+t()*.9;d.compose(new A(v.x+(t()-.5)*n*2,v.y+(t()-.5)*n*1.4,v.z+(t()-.5)*n*2),f,new A(y,y,y)),u.setMatrixAt(m,d),p.set(r[Math.floor(t()*r.length)]),u.setColorAt(m,p),m++}return u.userData.noShadow=!0,c&&(u.raycast=Gs),u}const $a=["#f7a8bd","#f28aa6","#ffd6df","#fff3f5","#e9799a"],vx=["#f59ab0","#ef7f9c","#fbc4d1","#fff0f2","#e86a8c"];function xx(i){const{V:t,collision:e}=i,n=new Ht,s=oe(2024),r=t.named("bark"),o=[],a=[];Ct.trees.forEach((D,k)=>{const F=oe(100+k*13),{geometry:H,tips:U}=Bu(F,D.s),W=new pt(H,r);W.position.set(D.x,0,D.z),W.rotation.y=F()*Math.PI*2,Xo.has(k)&&(W.visible=!1),n.add(W),W.updateMatrixWorld(!0);const tt=o.length;for(const _t of U)o.push(_t.clone().applyMatrix4(W.matrixWorld));e.addCircle(D.x,D.z,.42*D.s,"tree");const at=Xo.has(k)?nh(D,k):null;a.push({start:tt,count:U.length,tree:at,idx:k,stats:at&&at.stats})});const c=qo(o,s,{perPoint:7,spread:.6,size:.14,colors:$a,shape:"plum"});oh.forEach((D,k)=>{const F=Ct.trees.length+k,H=nh(D,F),U={pink:3.2,red:3,white:3.4,mix:3.3}[D.type]/3.2,W=Math.round((520+600*(D.s-.65)/.55)*U);a.push({start:0,count:0,tree:H,idx:F,type:D.type,total:W,id:D.id,stats:H.stats})});const l=Av(a,c,7,t),h=l.group;h.userData.plumTrees={trees:a.filter(D=>D.tree).map(D=>({...D.stats,...l.stats.find(k=>k.idx===D.idx)}))},Xo.size===Ct.trees.length&&(c.count=0),n.add(t.dream(c));const u=de(t,"stone_blocks_mossy",{vertexColors:!0});for(const D of Ct.rocks){const k=oe(Math.floor((D.x+50)*100+D.z*7));let F;F=Nu(.78,Math.floor((D.x+50)*100+D.z*7)+3);const H=new pt(F,u);H.position.set(D.x,.45*D.s,D.z),H.scale.setScalar(D.s),H.rotation.set(k()*.4,k()*6,k()*.4),n.add(H),e.addCircle(D.x,D.z,.75*D.s,"rock")}let d;d=Zv(5);const f=new ne({color:"#4f7a3a",roughness:.85,vertexColors:_x,side:se}),g=new le(d,f,Ct.peonyBushes.length),_=new Xt,p=new ye,m=[];Ct.peonyBushes.forEach((D,k)=>{_.compose(new A(D.x,.3,D.z),p,new A(1,1,1)),g.setMatrixAt(k,_);for(let F=0;F<6;F++){const H=s()*Math.PI*2,U=s()*.55;m.push(new A(D.x+Math.cos(H)*U,.62+s()*.15,D.z+Math.sin(H)*U))}}),n.add(t.dream(g)),n.add(t.dream(qo(m,s,{perPoint:3,spread:.1,size:.13,colors:vx,shape:"peony"})));const v=new ge(.012,.02,.9,4);v.translate(0,.45,0);const x=Ct.peonyBushes.length*9,y=new le(v,new ne({color:"#3d3833",roughness:1}),x),C=new Pe;let S=0;for(const D of Ct.peonyBushes)for(let k=0;k<9;k++)C.set((s()-.5)*1.1,s()*6,(s()-.5)*1.1),p.setFromEuler(C),_.compose(new A(D.x+(s()-.5)*.8,0,D.z+(s()-.5)*.8),p,new A(1,.5+s()*.7,1)),y.setMatrixAt(S++,_);y.userData.noShadow=!0,n.add(t.reality(y));const b=qo(Ct.peonyBushes.map(D=>new A(D.x,.45,D.z)),s,{perPoint:4,spread:.4,size:.07,colors:["#4a4440","#5a524c","#3f3a37"]});b.material.emissiveIntensity=0,n.add(t.reality(b));const T=(D,k=!0)=>{const F=[];let H=0;for(;F.length<D&&H++<D*10;){const U=(s()*2-1)*23,W=(s()*2-1)*29;if(Math.abs(W)<4&&!(U>-1.5&&U<1.5))continue;const tt=Ct.pond;((U-tt.x)/tt.rx)**2+((W-tt.z)/tt.rz)**2<1.05||k&&Math.abs(U)<1.3||F.push([U,W])}return F},w=new pn(.12,.08);w.rotateX(-Math.PI/2);const M=new le(w,new ne({color:"#5e5148",roughness:1,side:se}),900);T(900,!1).forEach(([D,k],F)=>{p.setFromAxisAngle(new A(0,1,0),s()*6),_.compose(new A(D,.012+s()*.01,k),p,new A(1,1,1)),M.setMatrixAt(F,_)}),M.userData.noShadow=!0,n.add(t.reality(M));const L=lx(.38,.038),N=new le(L,ku({color:"#86b05a",emissive:"#4a6e2c",emissiveIntensity:.45}),1600);N.raycast=Gs,T(1600).forEach(([D,k],F)=>{C.set((s()-.5)*.4,s()*6,(s()-.5)*.4),p.setFromEuler(C);const H=.6+s()*.8;_.compose(new A(D,0,k),p,new A(H,H,H)),N.setMatrixAt(F,_)}),bx(N),N.userData.noShadow=!0,n.add(t.dream(N));const O=new le(w,new ne({color:"#f6b3c4",roughness:.8,side:se}),700);T(700,!1).forEach(([D,k],F)=>{p.setFromAxisAngle(new A(0,1,0),s()*6),_.compose(new A(D,.014,k),p,new A(.8,1,.8)),O.setMatrixAt(F,_)}),O.userData.noShadow=!0,n.add(t.dream(O)),Tx(n,t,N),h.children.length&&n.add(h);for(const D of oh)e.addCircle(D.x,D.z,.42*D.s,"tree");return n}const As=1.5,Gu=.9;function mh(i,t){const e=Ct,n=e.garden;if(i<n.minX+1||i>n.maxX-1||t<n.minZ+1||t>n.maxZ-1||i<e.gallery.x+.5)return!1;const s=[...e.lanterns.map(c=>[c.x,c.z]),...e.lanterns.map(c=>[c.flower.x,c.flower.z]),[e.flowerDevice.x,e.flowerDevice.z],[e.bookTable.x,e.bookTable.z]];for(const[c,l]of s)if(Math.hypot(i-c,t-l)<As)return!1;for(const c of e.glyphFragments)if(Math.hypot(i-c.x,t-c.z)<Gu)return!1;if(t<e.gate.z+4&&Math.abs(i-e.gate.x)<4)return!1;const r=e.pavilion;if(Math.abs(i-r.x)<r.half+1&&Math.abs(t-r.z)<r.half+1)return!1;const o=r.stairs;if(i>o.minX-1&&i<o.maxX+1&&t>o.minZ-1&&t<o.maxZ+1||t>e.stream.minZ-.6&&t<e.stream.maxZ+.6)return!1;const a=e.pond;if(((i-a.x)/(a.rx+.6))**2+((t-a.z)/(a.rz+.6))**2<1)return!1;for(const c of e.paths){const l=c.x2-c.x1,h=c.z2-c.z1,u=l*l+h*h,d=Math.max(0,Math.min(1,((i-c.x1)*l+(t-c.z1)*h)/u));if(Math.hypot(i-(c.x1+l*d),t-(c.z1+h*d))<c.w/2+.4)return!1}for(const c of e.trees)if(Math.hypot(i-c.x,t-c.z)<.42*c.s+.5)return!1;for(const c of e.rocks)if(Math.hypot(i-c.x,t-c.z)<.75*c.s+.5)return!1;for(const c of e.peonyBushes)if(Math.hypot(i-c.x,t-c.z)<1)return!1;return!0}const yx=.42,Mx=.25,Sx=3,wx=5;function gh(i,t,e){const n=Ct,s=n.garden,r=n.wall.thickness/2+.02;if(i<s.minX+r+e||i>s.maxX-r-e||t<s.minZ+r+e||t>s.maxZ-r-e||i<n.gallery.x+.2+e&&Math.abs(t-(n.gallery.minZ+n.gallery.maxZ)/2)<(n.gallery.maxZ-n.gallery.minZ)/2+.2+e||t>n.stream.minZ-.15-e&&t<n.stream.maxZ+.15+e)return!1;const o=n.pond;if(((i-o.x)/(o.rx+.35+e))**2+((t-o.z)/(o.rz+.35+e))**2<1)return!1;const a=n.bridge;if(Math.abs(i-a.x)<a.halfWidth+.1+e&&Math.abs(t)<a.halfLength+.1+e)return!1;for(const h of n.paths){const u=h.x2-h.x1,d=h.z2-h.z1,f=Math.hypot(u,d),g=u/f,_=d/f,p=(i-h.x1)*g+(t-h.z1)*_,m=.5+e;if(p>-m&&p<f+m&&Math.abs((i-h.x1)*_-(t-h.z1)*g)<h.w/2+.05+e)return!1}const c=n.pavilion;if(Math.abs(i-c.x)<c.half+.15+e&&Math.abs(t-c.z)<c.half+.15+e)return!1;const l=c.stairs;if(i>l.minX-.05-e&&i<l.maxX+.05+e&&t>l.minZ-.05-e&&t<l.maxZ+.05+e)return!1;for(const h of n.rocks)if(Math.hypot(i-h.x,t-h.z)<.95*h.s+e)return!1;for(const h of n.trees)if(Math.hypot(i-h.x,t-h.z)<.42*h.s)return!1;for(const h of n.lanterns)if(Math.hypot(i-h.x,t-h.z)<As||Math.hypot(i-h.flower.x,t-h.flower.z)<As)return!1;if(Math.hypot(i-n.flowerDevice.x,t-n.flowerDevice.z)<As||Math.hypot(i-n.bookTable.x,t-n.bookTable.z)<As)return!1;for(const h of n.glyphFragments)if(Math.hypot(i-h.x,t-h.z)<Gu+e)return!1;return!(t<n.gate.z+4&&Math.abs(i-n.gate.x)<4)}function bx(i){const t=i.instanceMatrix.array,e=i.count,n=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),o=new Uint8Array(e);for(let v=0;v<e;v++){n[v]=t[v*16+12],s[v]=t[v*16+14];const x=Math.hypot(t[v*16],t[v*16+1],t[v*16+2]);r[v]=yx*x+.03,o[v]=gh(n[v],s[v],r[v])?1:0}const a=new Map,c=(v,x)=>Math.floor(v)*1e3+Math.floor(x),l=v=>{const x=c(n[v],s[v]);a.has(x)||a.set(x,[]),a.get(x).push(v)};for(let v=0;v<e;v++)o[v]&&l(v);const h=(v,x,y)=>{let C=0,S=1/0;for(let b=Math.floor(v-y);b<=Math.floor(v+y);b++)for(let T=Math.floor(x-y);T<=Math.floor(x+y);T++){const w=a.get(b*1e3+T);if(w)for(const M of w){const L=Math.hypot(n[M]-v,s[M]-x);L<S&&(S=L),L<y&&C++}}return{cnt:C,minD:S}},u=(v,x,y)=>{const C=n[v],S=s[v];let b=null;for(let T=.3;T<x&&!b;T+=.3){let w=1/0;for(let M=0;M<14;M++){const L=y()*Math.PI*2,N=Math.min(x,T+y()*.6),O=C+Math.cos(L)*N,D=S+Math.sin(L)*N;if(!gh(O,D,r[v]))continue;const k=h(O,D,1);if(k.minD<Mx)continue;const F=k.cnt+y()*1.5;F<w&&(w=F,b=[O,D,N])}}return b},d=(v,x)=>{n[v]=x[0],s[v]=x[1],t[v*16+12]=x[0],t[v*16+14]=x[1],o[v]=1,l(v)},f=oe(190319),g={checked:e,moved:0,maxMove:0,exceptions:[],moved2:0,maxMove2:0,kept:[]},_=[];for(let v=0;v<e;v++){if(o[v])continue;const x=u(v,Sx,f);if(!x){g.exceptions.push([+n[v].toFixed(2),+s[v].toFixed(2)]),_.push(v);continue}d(v,x),g.moved++,g.maxMove=Math.max(g.maxMove,x[2])}const p=Ct.pavilion,m=oe(190320);for(const v of _){if(Math.abs(n[v]-p.x)<p.half+.15&&Math.abs(s[v]-p.z)<p.half+.15){g.kept.push([+n[v].toFixed(2),+s[v].toFixed(2),"pavilion"]);continue}const x=u(v,wx,m);if(!x){g.kept.push([+n[v].toFixed(2),+s[v].toFixed(2),"no-spot"]);continue}d(v,x),g.moved2++,g.maxMove2=Math.max(g.maxMove2,x[2])}i.instanceMatrix.needsUpdate=!0,i.userData.relocation=g}function Ex(){const i=oe(330201),t=[];let e=0;for(let n=0;n<600&&e<40;n++){const s=(i()*2-1)*22,r=(i()*2-1)*28;if(!mh(s,r))continue;e++;const o=8+Math.floor(i()*3);for(let a=0;a<o;a++){const c=i()*Math.PI*2,l=Math.sqrt(i())*.55,h=s+Math.cos(c)*l,u=r+Math.sin(c)*l,d=.2+i()*.2,f=i(),g=[(i()-.5)*.25,i()*Math.PI*2,(i()-.5)*.25],_=.5+i()*.6;mh(h,u)&&t.push({x:h,z:u,h:d,color:f,lean:g,droop:_})}}return t}const _h=["#ffffff","#fff1a8","#ffc2d4","#dccbff","#ffd8a8"];function Tx(i,t,e){const n=new Xt,s=new ye,r=new Pe,o=new A,a=new A,c=x=>(x.raycast=Gs,x.userData.noShadow=!0,x.userData.stage="3-3-2",x),l=new le(hx(.3,.032),ku({color:"#7d755f",emissive:"#1d2026",emissiveIntensity:.35},{strength:.55,speed:.6}),e.count);l.instanceMatrix.array.set(e.instanceMatrix.array),l.instanceMatrix.needsUpdate=!0,i.add(t.reality(c(l)));const h=Ex(),u=h.length,d=(x,y,C)=>new Nr({color:x,emissive:y,emissiveIntensity:C}),f=new le(ph(.008),d("#5f8f45","#2e4a22",.4),u),g=new le(zu(.055),new Nr({color:"#ffffff",emissive:"#b88a8f",emissiveIntensity:.35,vertexColors:!0,side:se}),u),_=new le(ph(.007),d("#5a5146","#141518",.3),u),p=new le(ux(.022),d("#3e3832","#101114",.3),u),m=new gt,v=new A;h.forEach((x,y)=>{r.set(x.lean[0],x.lean[1],x.lean[2]),s.setFromEuler(r),n.compose(o.set(x.x,0,x.z),s,a.set(1,x.h,1)),f.setMatrixAt(y,n),v.set(0,x.h,0).applyQuaternion(s).add(o),r.set(x.lean[0]*2,x.lean[1],x.lean[2]*2),s.setFromEuler(r),n.compose(v,s,a.set(1,1,1)),g.setMatrixAt(y,n),m.set(_h[Math.floor(x.color*_h.length)]),g.setColorAt(y,m),r.set(x.lean[0]+x.droop*Math.sign(x.lean[0]||1),x.lean[1],x.lean[2]),s.setFromEuler(r),n.compose(o.set(x.x,0,x.z),s,a.set(1,x.h*.95,1)),_.setMatrixAt(y,n),v.set(0,x.h*.95,0).applyQuaternion(s).add(o),n.compose(v,s,a.set(1,1,1)),p.setMatrixAt(y,n)}),i.add(t.dream(c(f)),t.dream(c(g)),t.reality(c(_)),t.reality(c(p)))}const Yo=50,Gi=new A(0,.3,-.38),vh=new gt("#aebcd0"),Ax=new gt("#ffd29a"),Cx=new gt("#ffffff"),Vi=40;function xh(i,t){const e=new ge(t,i,1,14,1,!0);return e.translate(0,.5,0),e.rotateX(-Math.PI/2),e}let Sr=null;function Rx(){if(Sr)return Sr;const i=document.createElement("canvas");i.width=4,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"rgb(0,0,0)"),e.addColorStop(.35,"rgb(140,140,140)"),e.addColorStop(.9,"rgb(255,255,255)"),e.addColorStop(1,"rgb(120,120,120)"),t.fillStyle=e,t.fillRect(0,0,4,256),Sr=new mi(i),Sr}let Zo=null;const yh=()=>{};class Px{constructor(t,e,n){const{V:s,collision:r}=t;this.def=e,this.group=new Ht,this.group.position.set(e.x,0,e.z),s.named("lanternStone");const o=s.named("stoneDark");s.named("roofTile",{flatShading:!0,side:se}),this.group.add(Xv(s)),this.head=new Ht,this.head.position.y=1.51,this.group.add(this.head),this.glowMat=new ne({color:"#2a2220",emissive:new gt("#ffae55"),emissiveIntensity:0,roughness:.6}),this.head.add(qv(s)),this.head.add(Jt(.46,.44,.46,this.glowMat,0,.3,0)),this.head.add(Jt(.58,.58,.04,o,0,.3,-.33)),this.patternMat=new Ne({map:n,transparent:!0,opacity:0,depthWrite:!1,color:"#ffffff"});const a=new pt(new pn(.62,.62),this.patternMat);a.position.set(0,.3,-.36),a.rotation.y=Math.PI,a.userData.noShadow=!0,this.head.add(a);const c=()=>new Ne({color:vh.clone(),alphaMap:Rx(),transparent:!0,opacity:0,depthWrite:!1,blending:In,side:se});this.beamCoreMat=c(),this.beamGlowMat=c(),this.beam=new Ht,this.beam.position.copy(Gi);const l=new pt(xh(.06,.12),this.beamCoreMat),h=new pt(xh(.12,.35),this.beamGlowMat);for(const d of[l,h])d.userData.noShadow=!0,d.userData.beamFx=!0,d.raycast=yh,d.frustumCulled=!1,this.beam.add(d);this.head.add(this.beam),this.beamLength=1,this.beamTarget=1,this.beam.scale.z=this.beamLength,this.blockers=null,this.beamCheckTimer=0,this.raycaster=new gu,this._origin=new A,this._dir=new A,Zo||(Zo=Or("rgba(255,245,225,1)","rgba(255,200,160,0)")),this.sparkU=new Float32Array(Vi),this.sparkOff=new Float32Array(Vi*2),this.sparkSpeed=new Float32Array(Vi);for(let d=0;d<Vi;d++){this.sparkU[d]=Math.random();const f=Math.random()*Math.PI*2,g=Math.sqrt(Math.random());this.sparkOff[d*2]=Math.cos(f)*g,this.sparkOff[d*2+1]=Math.sin(f)*g,this.sparkSpeed[d]=.8+Math.random()*1.2}this.sparkPos=new Float32Array(Vi*3);const u=new te;u.setAttribute("position",new Oe(this.sparkPos,3)),this.sparkMat=new Dr({color:"#ffe6bc",size:.09,map:Zo,transparent:!0,opacity:0,depthWrite:!1,blending:In,sizeAttenuation:!0}),this.sparks=new Ga(u,this.sparkMat),this.sparks.position.copy(Gi),this.sparks.frustumCulled=!1,this.sparks.visible=!1,this.sparks.userData.beamFx=!0,this.sparks.raycast=yh,this.head.add(this.sparks),this.light=new Yr("#ffb45c",0,8,1.6),this.light.position.y=1.8,this.group.add(this.light),this.angle=-e.startDir*(Math.PI/2),this.targetAngle=this.angle,this.head.rotation.y=this.angle,this.patternLevel=0,this.patternTarget=0,this.litLevel=0,this.litTarget=0,this.flicker=0,this.surge=0,this.time=Math.random()*10,r.addCircle(e.x,e.z,.6,e.id),this.hitbox=new pt(new Ee(1.2,2.4,1.2),new Ne({visible:!1})),this.hitbox.position.set(e.x,1.2,e.z)}get focusPoint(){return new A(this.def.x,1.8,this.def.z)}rotateClockwise(){this.targetAngle-=Math.PI/2}rotateCounterClockwise(){this.targetAngle+=Math.PI/2}setDirInstant(t){this.angle=this.targetAngle=-t*(Math.PI/2),this.head.rotation.y=this.angle}showPattern(){this.patternTarget=1}setClueVisible(t){this.clueVisible=t}setLit(t){this.litTarget=t?1:0}doFlicker(){this.flicker=1}doSurge(){this.surge=1.6}update(t,e){this.time+=t;const n=1-Math.exp(-t*7);this.angle+=(this.targetAngle-this.angle)*n,this.head.rotation.y=this.angle,this.patternLevel+=(this.patternTarget-this.patternLevel)*(1-Math.exp(-t*1.5)),this.litLevel+=(this.litTarget-this.litLevel)*(1-Math.exp(-t*3)),this.flicker=Math.max(0,this.flicker-t),this.surge=Math.max(0,this.surge-t*.6);let s=0;this.flicker>0&&(s=(Math.sin(this.time*60)>0?1:0)*this.flicker);const r=.85+Math.sin(this.time*2.2)*.15,o=e*.9+this.patternLevel*.35*r+this.litLevel*2.4*r+s*2+this.surge*2.5;this.glowMat.emissiveIntensity=o,this.patternMat.opacity=this.clueVisible===!1?0:Math.min(1,this.patternLevel*1.1);const a=.55+this.litLevel*.45+e*.3;this.patternMat.color.setScalar(Math.min(1,a)),this.updateBeam(t,e,s),this.light.intensity=this.litLevel*9*r+e*2.5+s*6+this.surge*12}setBeamBlockers(t){this.blockers=t,this.beamCheckTimer=0}isBeamBlocker(t){if(t.userData.beamFx||(Array.isArray(t.material)?t.material:[t.material]).every(n=>!n||n.visible===!1||n.transparent&&n.opacity<.6))return!1;for(let n=t;n;n=n.parent)if(n===this.group||!n.visible)return!1;return!0}measureBeam(){if(!this.blockers)return Yo;this.head.updateWorldMatrix(!0,!1);const t=this.head.localToWorld(this._origin.copy(Gi)),e=this._dir.set(-Math.sin(this.angle),0,-Math.cos(this.angle));this.raycaster.set(t,e),this.raycaster.far=Yo;const n=this.raycaster.intersectObjects(this.blockers,!0);for(const s of n)if(this.isBeamBlocker(s.object))return Math.max(.3,s.distance-.15);return Yo}updateBeam(t,e,n){if(this.patternTarget>0&&(this.beamCheckTimer-=t,this.beamCheckTimer<=0)){const c=Math.abs(this.targetAngle-this.angle)>.02;this.beamTarget=this.measureBeam(),this.beamCheckTimer=c?.25:.5}const s=this.beamTarget>this.beamLength?1.5:10;this.beamLength+=(this.beamTarget-this.beamLength)*(1-Math.exp(-t*s)),this.beam.scale.z=Math.max(.01,this.beamLength);const r=this.patternLevel*(.05+this.litLevel*.13+n*.15+this.surge*.12),o=.35+.65*e;this.beamGlowMat.color.lerpColors(vh,Ax,e),this.beamCoreMat.color.copy(this.beamGlowMat.color).lerp(Cx,.3),this.beamGlowMat.opacity=r*o,this.beamCoreMat.opacity=Math.min(1,r*1.6*o);const a=e*this.patternLevel*(.5+.5*this.litLevel);if(this.sparkMat.opacity=a*.9,this.sparks.visible=a>.01,this.sparks.visible){const c=Math.max(1,this.beamLength);for(let l=0;l<Vi;l++){let h=this.sparkU[l]+this.sparkSpeed[l]*t/c;h>1&&(h-=1),this.sparkU[l]=h;const u=.08+h*.22,d=Math.sin(this.time*2+l)*.03;this.sparkPos[l*3]=this.sparkOff[l*2]*u+d,this.sparkPos[l*3+1]=this.sparkOff[l*2+1]*u,this.sparkPos[l*3+2]=-h*this.beamLength}this.sparks.geometry.attributes.position.needsUpdate=!0}}beamInfo(){const t=this.head.localToWorld(new A(Gi.x,Gi.y,Gi.z-this.beamLength));return{length:+this.beamLength.toFixed(2),target:+this.beamTarget.toFixed(2),end:[+t.x.toFixed(2),+t.z.toFixed(2)],glowOpacity:+this.beamGlowMat.opacity.toFixed(3),sparksVisible:this.sparks.visible}}}let Mh=null;const Lx=()=>Mh||(Mh=Pr(0));class Ix{constructor(t){const{V:e,collision:n}=t,s=Ct.gate;this.group=new Ht,this.group.position.set(s.x,0,s.z),e.named("woodRed"),e.named("door");const r=e.named("gold");e.named("roofTile",{flatShading:!0,side:se});const o=e.named("stoneDark"),a=s.opening/2,c=3;this.group.add(Jv(e,a,s.opening)),this.group.add(Jt(s.opening+1.2,.08,1.02,r,0,3.55,0));{const _=Qv(e,s.opening+2.4,1.3,.95);_.position.y=4.03,this.group.add(_)}this.leaves=[],new be(.045,6,4);for(const _ of[-1,1]){const p=new Ht;p.position.set(_*a,0,0);const m=a;p.add(Kv(e,_,m,c)),this.group.add(p),this.leaves.push({pivot:p,sx:_})}this.lock=new Ht,this.lock.add(Jt(1.4,.14,.12,o,0,1.55,.16)),this.lock.add(Jt(.28,.32,.16,r,0,1.45,.24)),this.group.add(this.lock),this.innerLight=new Yr("#ffe2b0",0,14,1.2),this.innerLight.position.set(0,2.5,-4),this.group.add(this.innerLight);const l=Ct.courtyard,h=new pt(new ge(1.2,1.6,9,20,1,!0),new Ne({color:"#ffe6c4",transparent:!0,opacity:0,depthWrite:!1,blending:In,side:se}));h.position.set(0,4.5,(l.minZ+l.maxZ)/2-s.z-1),h.userData.noShadow=!0,this.glowColumn=h,this.group.add(h),this.vines=[];const u=oe(303),d=new fs(.13,0),f=new ne({color:"#ffffff",emissive:"#6a2034",emissiveIntensity:.25,roughness:.7}),g=new ne({color:"#5a3a2c",roughness:.9});for(const _ of[-1,1]){const p=new Ht,m=260,v=new le(d,f,m),x=new Xt,y=new ye,C=new gt;for(let S=0;S<m;S++){const b=_*u()*(a+.3),T=.2+u()*3.3,w=.25+u()*.35,M=.7+u()*.9;x.compose(new A(b,T,w),y,new A(M,M,M)),v.setMatrixAt(S,x),C.set(u()<.25?"#fff4f6":u()<.5?"#f7a8bd":"#f28aa6"),v.setColorAt(S,C)}v.userData.noShadow=!0,p.add(v);{v.material=Pu();const S=new le(Lx(),yc(),m),b=new Xt,T=new A,w=new A,M=new ye,L=new Pe,N=oe(404+(_>0?1:0));for(let O=0;O<m;O++){v.getMatrixAt(O,b),b.decompose(T,M,w),L.set(Math.PI/2-.25+(N()-.5)*.9,(N()-.5)*.9,N()*Math.PI*2),M.setFromEuler(L);const D=.1*w.x+.02;b.compose(T,M,w.set(D,D,D)),S.setMatrixAt(O,b),v.getColorAt(O,C),S.setColorAt(O,C)}S.raycast=()=>{},S.userData.noShadow=!0,S.onBeforeRender=Bs,S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),p.add(S)}for(let S=0;S<7;S++){const b=.3+S*.5,T=di(.03,.05,a+.4,g,_*(a/2),b,.3,5);T.rotation.z=Math.PI/2+(u()-.5)*.5,p.add(T)}e.dream(p),this.group.add(p),this.vines.push({group:p,sx:_})}this.collider=n.addBox(s.x-a,s.x+a,s.z-.35,s.z+.35,"gate"),this.hitbox=new pt(new Ee(s.opening+.6,3.4,1.4),new Ne({visible:!1})),this.hitbox.position.set(s.x,1.7,s.z+.3),this.opened=!1,this.openProgress=0}get focusPoint(){return new A(Ct.gate.x,1.8,Ct.gate.z)}retractVines(t,e=2.6){return t.tween(e,n=>{const s=Fr(n);for(const{group:r,sx:o}of this.vines){r.position.x=o*s*2.6;const a=1-s*.55;r.scale.set(a,1-s*.2,a)}})}open(t,e=2.4){return this.collider.enabled=!1,this.opened=!0,t.tween(e,n=>{const s=Fr(n);for(const{pivot:r,sx:o}of this.leaves)r.rotation.y=-o*s*1.75;this.lock.position.y=-s*2,this.lock.visible=n<.6,this.innerLight.intensity=s*30,this.glowColumn.material.opacity=s*.22,this.openProgress=s})}setOpenInstant(){this.collider.enabled=!1,this.opened=!0;for(const{pivot:t,sx:e}of this.leaves)t.rotation.y=-e*1.75;for(const{group:t,sx:e}of this.vines)t.position.x=e*2.6,t.scale.set(.45,.8,.45);this.lock.visible=!1,this.innerLight.intensity=30,this.glowColumn.material.opacity=.22}}class Dx{constructor(t){const{V:e,collision:n}=t,s=Ct.bookTable,r=Ct.pavilion.height;this.group=new Ht,this.group.position.set(s.x,r,s.z);const o=e.named("woodDark"),a=e.named("woodRed");this.group.add(Jt(1.5,.08,.9,a,0,.78,0)),this.group.add(Jt(1.4,.1,.8,o,0,.7,0));for(const[u,d]of[[.62,.34],[.62,-.34],[-.62,.34],[-.62,-.34]])this.group.add(Jt(.08,.7,.08,o,u,.35,d));this.pageMat=new ne({color:"#d9c7a4",emissive:new gt("#ffcf8a"),emissiveIntensity:.3,roughness:.9});const c=new ne({color:"#6a2a2e",roughness:.8}),l=new Ht;l.position.set(0,.83,0),l.rotation.y=.15;for(const u of[-1,1]){const d=Jt(.3,.02,.4,c,u*.155,0,0);d.rotation.z=u*-.08;const f=Jt(.28,.03,.37,this.pageMat,u*.15,.022,0);f.rotation.z=u*-.08,l.add(d,f)}const h=Jt(.02,.18,.02,new ne({color:"#c0566a"}),-.3,-.06,.12);l.add(h),this.group.add(l),this.intactBook=l,this.tornBook=this.buildTornBook(),this.tornBook.visible=!1,this.group.add(this.tornBook),n.addBoxCentered(s.x,s.z,1.6,1,"book-table"),this.hitbox=new pt(new Ee(1.8,1.6,1.4),new Ne({visible:!1})),this.hitbox.position.set(s.x,r+.9,s.z),this.highlight=1,this.time=0,this.homeView=!0}buildTornBook(){const t=new Ht,e=new ne({color:"#3b2224",roughness:.95}),n=new ne({color:"#8f8270",roughness:1}),s=new ne({color:"#a2947e",roughness:1,side:se}),r=new ne({color:"#2a2220",roughness:1}),o=new Ht;o.position.set(0,.83,0),o.rotation.y=.15;for(const d of[-1,1]){const f=Jt(.3,.02,.4,e,d*.155,0,0);f.rotation.z=d*-.08,o.add(f)}const a=Jt(.27,.025,.2,n,-.15,.02,.08);a.rotation.z=.08,o.add(a);const c=new Si;c.moveTo(0,-.185),c.lineTo(.27,-.185),c.lineTo(.27,.05),c.lineTo(.14,-.02),c.lineTo(.06,.12),c.lineTo(0,.04),c.closePath();const l=new pt(new Kn(c,{depth:.022,bevelEnabled:!1}),n);l.rotation.x=-Math.PI/2,l.position.set(.015,.012,0),l.rotation.z=0,o.add(l);const h=Jt(.08,.004,.06,r,.2,.036,-.1);o.add(h),o.add(Jt(.02,.12,.02,new ne({color:"#6e4a50"}),-.3,-.04,.12)),t.add(o);const u=[[.45,.835,-.2,.08,.06,.5],[.55,.835,.22,.06,.05,-.9],[-.48,.835,.25,.07,.05,1.4],[.9,.01,.45,.09,.06,.3],[-.85,.01,-.5,.07,.07,-.4],[.2,.01,.75,.1,.06,2.1]];for(const[d,f,g,_,p,m]of u){const v=new pt(new pn(_,p),s);v.rotation.x=-Math.PI/2,v.rotation.z=m,v.position.set(d,f,g),v.userData.noShadow=!0,t.add(v)}return t}setHomeView(t){this.homeView=t,this.intactBook.visible=t,this.tornBook.visible=!t}get focusPoint(){return new A(Ct.bookTable.x,Ct.pavilion.height+.9,Ct.bookTable.z)}update(t){this.time+=t,this.pageMat.emissiveIntensity=.08+this.highlight*(.35+Math.sin(this.time*2.5)*.2)}}const Vs={peony:{name:"모란"},lotus:{name:"연꽃"},petal:{name:"꽃잎"},chrysanthemum:{name:"국화"},orchid:{name:"난초"}},Ux="#3c2730",Nx="#1f141a",Ox="#ffd9a0",Fx="rgba(255, 190, 120, 0.9)",zx="#2a1a20";function Hi(i,t,e,n,s,r,o){i.beginPath(),i.ellipse(t+Math.cos(o)*n,e+Math.sin(o)*n,s,r,o,0,Math.PI*2),i.fill(),i.stroke()}function $o(i,t,e,n,s,r){const o=t+Math.sin(r)*n,a=e-Math.cos(r)*n,c=(t+o)/2,l=(e+a)/2,h=Math.cos(r)*s,u=Math.sin(r)*s;i.beginPath(),i.moveTo(t,e),i.quadraticCurveTo(c+h,l+u,o,a),i.quadraticCurveTo(c-h,l-u,t,e),i.closePath(),i.fill(),i.stroke()}const kx={peony(i,t){for(let e=0;e<9;e++)Hi(i,0,0,t*.55,t*.34,t*.26,e/9*Math.PI*2-Math.PI/2);for(let e=0;e<7;e++)Hi(i,0,0,t*.32,t*.24,t*.18,e/7*Math.PI*2+.3);i.beginPath(),i.arc(0,0,t*.17,0,Math.PI*2),i.fill(),i.stroke();for(let e=0;e<8;e++){const n=e/8*Math.PI*2;i.beginPath(),i.arc(Math.cos(n)*t*.09,Math.sin(n)*t*.09,t*.025,0,Math.PI*2),i.stroke()}},lotus(i,t){const e=t*.32;for(const n of[-1.15,1.15])$o(i,0,e,t*.62,t*.2,n);for(const n of[-.6,.6])$o(i,0,e,t*.78,t*.22,n);$o(i,0,e,t*.86,t*.22,0);for(let n=0;n<3;n++){const s=e+t*(.16+n*.14),r=t*(.78-n*.18);i.beginPath();for(let o=0;o<=24;o++){const a=-r+2*r*o/24,c=s+Math.sin(o*.9+n)*t*.025;o===0?i.moveTo(a,c):i.lineTo(a,c)}i.stroke()}},petal(i,t){for(let e=0;e<5;e++){const n=e/5*Math.PI*2-Math.PI/2;Hi(i,0,0,t*.45,t*.36,t*.3,n);const s=Math.cos(n)*t*.8,r=Math.sin(n)*t*.8;i.beginPath(),i.moveTo(s,r),i.lineTo(Math.cos(n)*t*.68,Math.sin(n)*t*.68),i.stroke()}i.beginPath(),i.arc(0,0,t*.12,0,Math.PI*2),i.fill(),i.stroke();for(let e=0;e<10;e++){const n=e/10*Math.PI*2,s=Math.cos(n)*t*.32,r=Math.sin(n)*t*.32;i.beginPath(),i.moveTo(Math.cos(n)*t*.12,Math.sin(n)*t*.12),i.lineTo(s,r),i.stroke(),i.beginPath(),i.arc(s,r,t*.03,0,Math.PI*2),i.stroke()}},chrysanthemum(i,t){for(let e=0;e<18;e++)Hi(i,0,0,t*.52,t*.3,t*.06,e/18*Math.PI*2);for(let e=0;e<14;e++)Hi(i,0,0,t*.3,t*.2,t*.05,e/14*Math.PI*2+.2);i.beginPath(),i.arc(0,0,t*.13,0,Math.PI*2),i.fill(),i.stroke()},orchid(i,t){const e=[[-.1,.75,-.95,-.2,-.75,-.65],[0,.75,.15,-.3,.55,-.8],[.1,.75,.9,.2,.85,-.25]];for(const[r,o,a,c,l,h]of e)i.beginPath(),i.moveTo(r*t,o*t),i.quadraticCurveTo(a*t,c*t,l*t,h*t),i.stroke(),i.beginPath(),i.moveTo(r*t+t*.05,o*t),i.quadraticCurveTo(a*t+t*.07,c*t+t*.05,l*t,h*t),i.stroke();const n=-t*.22,s=-t*.2;for(let r=0;r<3;r++)Hi(i,n,s,t*.13,t*.13,t*.07,r/3*Math.PI*2-Math.PI/2);i.beginPath(),i.arc(n,s,t*.045,0,Math.PI*2),i.fill(),i.stroke()}};function Vu(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/2;n.translate(s,s);const r=n.createRadialGradient(0,-s*.2,s*.1,0,0,s);r.addColorStop(0,Ux),r.addColorStop(1,Nx),n.fillStyle=r,n.beginPath(),n.arc(0,0,s*.98,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(217, 178, 106, 0.85)",n.lineWidth=s*.035,n.beginPath(),n.arc(0,0,s*.9,0,Math.PI*2),n.stroke(),n.lineWidth=s*.015,n.beginPath(),n.arc(0,0,s*.8,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255, 217, 160, 0.9)";for(let o=0;o<4;o++){const a=o/4*Math.PI*2;n.save(),n.translate(Math.cos(a)*s*.8,Math.sin(a)*s*.8),n.rotate(a),n.beginPath(),n.moveTo(-s*.05,0),n.lineTo(0,-s*.035),n.lineTo(s*.05,0),n.lineTo(0,s*.035),n.closePath(),n.fill(),n.restore()}return n.save(),n.strokeStyle=Ox,n.fillStyle=zx,n.lineWidth=Math.max(1.5,s*.022),n.lineJoin="round",n.lineCap="round",n.shadowColor=Fx,n.shadowBlur=s*.08,kx[i](n,s*.62),n.restore(),e}const jo=new Map,Ko=new Map;function Br(i){return jo.has(i)||jo.set(i,Vu(i,256).toDataURL("image/png")),jo.get(i)}function Gr(i){if(!Ko.has(i)){const t=new mi(Vu(i,256));t.colorSpace=Ce,t.anisotropy=4,Ko.set(i,t)}return Ko.get(i)}const Bx=.56,Gx=[{x:-.42,y:1.95},{x:0,y:2.02},{x:.42,y:1.95}],Sh=.118;class Vx{constructor(t){const{V:e,collision:n}=t,s=Ct.flowerDevice;this.group=new Ht,this.group.position.set(s.x,0,s.z),this.group.rotation.y=Math.PI/2;const r=Yv(e);r.position.z=Bx,this.group.add(r),this.homeGroup=new Ht,this.group.add(this.homeGroup),this.slotRingMats=[],this.slotGlyphMats=[],this.slotGlyphs=[],this.slotFlash=[0,0,0];for(const o of Gx){const a=new Ne({color:"#ffcf8a",transparent:!0,opacity:0,depthWrite:!1,blending:In}),c=new pt(new gc(.118,.17,40),a);c.position.set(o.x,o.y,Sh+.03),c.userData.noShadow=!0,c.raycast=()=>{},this.homeGroup.add(c),this.slotRingMats.push(a);const l=new ne({color:"#ffffff",emissive:new gt("#ffc890"),emissiveIntensity:.6,roughness:.6,transparent:!0,opacity:0}),h=new pt(new gi(.12,36),l);h.position.set(o.x,o.y,Sh),h.visible=!1,h.userData.noShadow=!0,h.raycast=()=>{},this.homeGroup.add(h),this.slotGlyphMats.push(l),this.slotGlyphs.push(h)}n.addBoxCentered(s.x,s.z,.6,1.7,"flower-device"),this.hitbox=new pt(new Ee(1,2.5,1.9),new Ne({visible:!1})),this.hitbox.position.set(s.x,1.25,s.z),this.light=new Yr("#ffb878",0,6,1.5),this.light.position.set(s.x+.9,2,s.z),this.state="idle",this.placed=[null,null,null],this.placeLevel=0,this.wrongFlash=0,this.time=0,this.homeView=!0}get focusPoint(){return new A(Ct.flowerDevice.x,1.9,Ct.flowerDevice.z)}setState(t){this.state=t}flashWrong(){this.wrongFlash=1}flashSlot(t){t>=0&&t<3&&(this.slotFlash[t]=1)}flashPattern(t){const e=this.placed.indexOf(t);e>=0&&this.flashSlot(e)}setPlaced(t){this.placed=[...t],t.forEach((e,n)=>{const s=this.slotGlyphs[n],r=this.slotGlyphMats[n];e?(r.map=Gr(e),r.emissiveMap=Gr(e),r.needsUpdate=!0,s.visible=!0):s.visible=!1}),this.placeLevel=0}setHomeView(t){this.homeView=t,this.homeGroup.visible=t}update(t){this.time+=t,this.wrongFlash=Math.max(0,this.wrongFlash-t*1.5),this.placeLevel=Math.min(1,this.placeLevel+t*.8);const e=.5+Math.sin(this.time*2)*.5;let n=0,s=0;this.state==="ready"?(n=.25+e*.35,s=.3+e*.3):this.state==="sent"&&(n=.8+e*.2,s=1.6+e*.4);for(let r=0;r<3;r++){this.slotFlash[r]=Math.max(0,this.slotFlash[r]-t*1.2);const o=this.wrongFlash*(Math.sin(this.time*30)>0?1:.4);this.slotRingMats[r].opacity=Math.min(1,n+this.slotFlash[r]*.8+o*.5),this.slotRingMats[r].color.set(this.wrongFlash>.05?"#ff8a7a":"#ffcf8a");const a=this.slotGlyphMats[r];a.opacity=this.placeLevel,a.emissiveIntensity=(this.state==="sent"?1.4+e*.6:.6)+this.slotFlash[r]*1.5}this.light.intensity=this.homeView?s*3+this.wrongFlash*2:0}}class Hx{constructor(t,e,n){this.key=e,this.ctx=t,this.position=new A(n.x,0,n.z),this.group=new Ht,this.group.position.copy(this.position),this.dreamGroup=t.V.dream(new Ht),this.realityGroup=t.V.reality(new Ht),this.group.add(this.dreamGroup,this.realityGroup),this.bloomProgress=0,this.bloomed=!1,this.glow=0,this.time=Math.random()*5,this.petalMat=new ne({color:e==="lotus"?"#f8b4c6":"#f48aa6",emissive:new gt("#ff7a9a"),emissiveIntensity:.15,roughness:.6,side:se}),e==="peony"?this.buildPeony():e==="lotus"?this.buildLotus():this.buildPlum(),this.columnMat=new Ne({color:"#ffe0b8",transparent:!0,opacity:0,depthWrite:!1,blending:In,side:se});const s=new pt(new ge(.6,1.1,14,20,1,!0),this.columnMat);s.position.y=7,s.userData.noShadow=!0,this.dreamGroup.add(s),this.columnLevel=0,this.light=new Yr("#ffc6d2",0,7,1.4),this.light.position.y=1.4,this.dreamGroup.add(this.light),this.apply(0)}get focusPoint(){return new A(this.position.x,this.key==="lotus"?.5:1.2,this.position.z)}buildPeony(){const t=new ne({color:"#4d7a38",roughness:.85}),e=new pt(new be(.9,12,10),t);e.scale.set(1,.65,1),e.position.y=.4,this.dreamGroup.add(e),this.bud=new pt(new be(.16,12,10),new ne({color:"#7d8a4a",emissive:"#40121c",emissiveIntensity:.2})),this.bud.scale.set(1,1.3,1),this.bud.position.y=1.05,this.dreamGroup.add(this.bud),this.bloom=new Ht,this.bloom.position.y=1;const n=new be(.18,10,8);n.scale(1,.35,.7),n.translate(.18,0,0),[[10,.95,.15],[8,.75,.45],[6,.5,.8],[5,.3,1.1]].forEach(([o,a,c],l)=>{for(let h=0;h<o;h++){const u=new pt(n,this.petalMat);u.rotation.set(0,h/o*Math.PI*2+l*.3,c),u.scale.setScalar(a*2.2),u.position.y=l*.06,this.bloom.add(u)}});const r=new pt(new be(.08,10,8),new ne({color:"#ffd36a",emissive:"#ffb030",emissiveIntensity:.6}));r.position.y=.2,this.bloom.add(r),this.dreamGroup.add(this.bloom),this.addWithered(.9)}buildLotus(){const t=new pt(new gi(.85,20,.25,Math.PI*2-.25),new ne({color:"#5f9446",side:se,roughness:.7}));t.rotation.x=-Math.PI/2,t.position.y=.08,this.dreamGroup.add(t),this.bloom=new Ht,this.bloom.position.y=.12,this.petalPivots=[];const e=new be(.16,10,8);e.scale(.55,1.7,.25),e.translate(0,.26,0);for(const[r,o,a]of[[10,1.25,0],[8,1,.35]])for(let c=0;c<r;c++){const l=new Ht;l.rotation.y=c/r*Math.PI*2+a;const h=new pt(e,this.petalMat);h.scale.setScalar(o),l.add(h),this.bloom.add(l),this.petalPivots.push({pivot:h,open:o>1.1?1.15:.7})}const n=new pt(new ge(.12,.09,.08,14),new ne({color:"#f2d36a",emissive:"#ffb030",emissiveIntensity:.5}));n.position.y=.1,this.bloom.add(n),this.dreamGroup.add(this.bloom);const s=new pt(new gi(.6,14,.4,Math.PI*2-.4),new ne({color:"#4a463e",side:se,roughness:1}));s.rotation.x=-Math.PI/2,s.position.y=.07,this.realityGroup.add(s),this.addWithered(.6)}buildPlum(){const t=oe(909),{geometry:e,tips:n}=Bu(t,.75,3),s=new pt(e,this.ctx.V.named("bark"));this.group.add(s),this.ctx.collision.addCircle(this.position.x,this.position.z,.32,"plum-tree");const r=9,o=[];for(const S of n)for(let b=0;b<r;b++){const T=new A(S.x+(t()-.5)*.9,S.y+(t()-.5)*.6,S.z+(t()-.5)*.9),w=.7+t()*.9;o.push({p:T,s:w,color:$a[Math.floor(t()*$a.length)]})}const a=oe(919),c=e.attributes.position,l=new A,h=new A,u=[],d=e.index,f=(d?d.count:c.count)/3;for(let S=0;S<f;S++){const[b,T,w]=[0,1,2].map(M=>d?d.getX(S*3+M):S*3+M);u.push(new sn(new A().fromBufferAttribute(c,b),new A().fromBufferAttribute(c,T),new A().fromBufferAttribute(c,w)))}const g=new A,_=new A(0,1,0),p={moved:0,maxMove:0,clamped:0},m=["single","double","half"],v=[0,0,0],x=o.map(S=>{const b=[];for(let U=0;U<u.length;U++){u[U].closestPointToPoint(S.p,g);const W=g.distanceToSquared(S.p);(b.length<6||W<b[b.length-1][0])&&(b.push([W,U,g.clone()]),b.sort((tt,at)=>tt[0]-at[0]),b.length>6&&b.pop())}const T=(Math.sqrt(b[0][0])+.1)**2,w=b.filter(U=>U[0]<=T),M=w[Math.floor(a()*w.length)];l.copy(M[2]),u[M[1]].getNormal(h);const L=l.clone().addScaledVector(h,dx*Za*S.s);let N=L.distanceTo(S.p);N>.5&&(L.copy(S.p).lerp(L,.5/N),N=.5,p.clamped++),p.moved++,p.maxMove=Math.max(p.maxMove,+N.toFixed(3));const O=h.clone().addScaledVector(_,.35).normalize(),D=new A(a()-.5,a()-.5,a()-.5).cross(O).normalize();O.applyAxisAngle(D,(a()-.5)*1.2).normalize();const k=new ye().setFromUnitVectors(_,O).multiply(new ye().setFromAxisAngle(_,a()*Math.PI*2)),F=a(),H=F<.6?0:F<.85?1:2;return{r:S,pos:L,q:k,vi:H,slot:v[H]++}}),y=gx();this.plumMeshes=m.map((S,b)=>{const T=new le(px(Za,S),y,Math.max(1,v[b]));return T.count=v[b],T.userData.noShadow=!0,T.raycast=Gs,T}),this.plumMeshes[0].userData.attach=p,this.plumMatrix=new Xt,this.plumQuat=new ye,this.plumScale=new A,this.plumBase=[];const C=new gt;for(const{r:S,pos:b,q:T,vi:w,slot:M}of x){const L=this.plumMeshes[w];this.plumBase.push({p:b,s:S.s,q:T,mesh:L,slot:M,origin:S.p}),C.set(S.color),L.setColorAt(M,C),this.plumScale.setScalar(S.s),L.setMatrixAt(M,this.plumMatrix.compose(b,T,this.plumScale))}for(const S of this.plumMeshes)S.computeBoundingSphere(),this.dreamGroup.add(S);this.bud=new le(mx(.045),new ne({color:"#ffffff",vertexColors:!0,emissive:"#40121c",emissiveIntensity:.2,roughness:.7}),n.length),n.forEach((S,b)=>{const T=new A;let w=0;for(let L=0;L<c.count;L++)l.fromBufferAttribute(c,L),l.distanceToSquared(S)<.15*.15&&l.distanceToSquared(S)>1e-6&&(T.add(l),w++);const M=w?S.clone().sub(T.divideScalar(w)).normalize():_.clone();M.lengthSq()<.5&&M.copy(_),M.lerp(_,.3).normalize(),this.plumQuat.setFromUnitVectors(_,M),this.plumScale.setScalar(1),this.bud.setMatrixAt(b,this.plumMatrix.compose(S,this.plumQuat,this.plumScale))}),this.bud.userData.noShadow=!0,this.bud.raycast=Gs,this.dreamGroup.add(this.bud)}addWithered(t){const e=new ne({color:"#3a3532",roughness:1});for(let n=0;n<7;n++){const s=new pt(new ge(.012,.022,t,4),e);s.position.set((Math.random()-.5)*.5,t/2,(Math.random()-.5)*.5),s.rotation.set((Math.random()-.5)*.9,0,(Math.random()-.5)*.9),this.realityGroup.add(s)}}apply(t){const e=t<=0?0:t>=1?1:Jl(t);if(this.key==="peony")this.bloom.scale.setScalar(Math.max(.001,e)),this.bloom.visible=t>0,this.bud.scale.set(1-t,(1-t)*1.3,1-t),this.bud.visible=t<1;else if(this.key==="lotus"){for(const{pivot:n,open:s}of this.petalPivots)n.rotation.x=.06+s*e;this.bloom.scale.setScalar(.75+.25*Math.min(1,e))}else{for(let n=0;n<this.plumBase.length;n++){const{p:s,s:r,q:o,mesh:a,slot:c}=this.plumBase[n],l=Math.min(1,Math.max(0,t*1.6-n%9*.07)),h=r*(l<=0?1e-4:Jl(l));this.plumScale.set(h,h,h),this.plumMatrix.compose(s,o,this.plumScale),a.setMatrixAt(c,this.plumMatrix)}for(const n of this.plumMeshes)n.instanceMatrix.needsUpdate=!0;this.bud.visible=t<.5}}bloomNow(t,e=1.6){return this.bloomed=!0,this.columnLevel=1,t.tween(e,n=>{this.bloomProgress=n,this.apply(n)})}setBloomedInstant(){this.bloomed=!0,this.bloomProgress=1,this.apply(1)}surge(){this.glow=1.5}update(t){this.time+=t,this.columnLevel=Math.max(0,this.columnLevel-t*.4),this.glow=Math.max(0,this.glow-t*.5),this.columnMat.opacity=this.columnLevel*.35+this.glow*.12;const e=this.bloomed?.35+Math.sin(this.time*1.8)*.12:0;this.petalMat.emissiveIntensity=.12+e+this.glow*.8,this.light.intensity=(this.bloomed?3:0)+this.columnLevel*10+this.glow*10}}const Jo=()=>{};class Wx{constructor(t){const{V:e}=t;this.group=new Ht,this.items=new Map,this.homeView=!0,this.time=0;const n=e.named("stoneDark"),s=Or("rgba(255,225,170,1)","rgba(255,190,120,0)"),r=new ge(.25,.27,.05,11),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getZ(a);if(Math.hypot(c,l)<.01)continue;const u=Math.atan2(l,c),d=1+Math.sin(u*3)*.05+Math.sin(u*7+1.3)*.04;o.setX(a,c*d),o.setZ(a,l*d)}r.computeVertexNormals();for(const a of Ct.glyphFragments){const c=new Ht;c.position.set(a.x,0,a.z),c.rotation.y=a.rot||0;const l=new pt(r,n);l.position.y=.025,l.rotation.z=.04,c.add(l);const h=new ne({map:Gr(a.key),emissive:new gt("#ffc890"),emissiveMap:Gr(a.key),emissiveIntensity:.25,roughness:.75,transparent:!0}),u=new pt(new gi(.23,36),h);u.rotation.x=-Math.PI/2,u.position.y=.053,u.userData.noShadow=!0,c.add(u);const d=new Ne({map:s,transparent:!0,opacity:.35,depthWrite:!1,blending:In}),f=new pt(new pn(1.1,1.1),d);f.rotation.x=-Math.PI/2,f.position.y=.02,f.userData.noShadow=!0,f.raycast=Jo,c.add(f),l.raycast=Jo,u.raycast=Jo;const g=new pt(new Ee(.9,.7,.9),new Ne({visible:!1}));g.position.set(a.x,.35,a.z),this.group.add(c),this.items.set(a.id,{id:a.id,key:a.key,correct:un.steleGlyphs.includes(a.key),group:c,mat:h,glintMat:d,hitbox:g,collected:!1,checked:!1,anim:0,phase:Math.random()*Math.PI*2})}}get(t){return this.items.get(t)}get hitboxes(){return[...this.items.values()].map(t=>[t.id,t.hitbox])}focusPoint(t){const e=this.items.get(t);return new A(e.group.position.x,.1,e.group.position.z)}setHomeView(t){this.homeView=t;for(const e of this.items.values())this.refresh(e)}refresh(t){const e=this.homeView&&!t.collected;t.group.visible=this.homeView&&(!t.collected||t.anim<1),t.hitbox.userData.interactEnabled=e}collect(t){const e=this.items.get(t);!e||e.collected||(e.collected=!0,e.anim=1e-4,this.refresh(e))}collectInstant(t){const e=this.items.get(t);e&&(e.collected=!0,e.anim=1,this.refresh(e))}update(t){this.time+=t;for(const e of this.items.values()){if(!e.collected){const n=.5+.5*Math.sin(this.time*2.2+e.phase);e.mat.emissiveIntensity=e.checked?.12:.22+n*.25,e.glintMat.opacity=e.checked?.08:.18+n*.25;continue}if(e.anim>0&&e.anim<1){e.anim=Math.min(1,e.anim+t/1.1);const n=e.anim;e.group.position.y=Math.sin(n*Math.PI*.5)*.9,e.group.rotation.y+=t*5,e.mat.emissiveIntensity=.5+n*2.5;const s=Math.max(0,(n-.6)/.4);e.mat.opacity=1-s,e.group.scale.setScalar(1-s*.9),e.glintMat.opacity=.6*(1-n),e.anim>=1&&this.refresh(e)}}}}class Xx{constructor(t){this.ctx=t;const{scene:e,V:n,interaction:s,textures:r}=t;this.root=new Ht,e.add(this.root),this.buildGround(),this.root.add(tx(t)),this.root.add(ix(t)),this.root.add(sx(t)),this.root.add(rx(t)),this.root.add(xx(t)),this.buildCourtyard(),this.book=new Dx(t),this.root.add(this.book.group),this.device=new Vx(t),this.root.add(this.device.group),e.add(this.device.light),this.glyphs=new Wx(t),this.root.add(this.glyphs.group),this.gate=new Ix(t),this.root.add(this.gate.group),this.lanterns={};for(const a of Ct.lanterns){const c=new Px(t,a,r.patterns[a.pattern]);this.lanterns[a.id]=c,this.root.add(c.group)}this.flowers={};for(const a of Ct.lanterns){const c=new Hx(t,a.pattern,a.flower);this.flowers[a.pattern]=c,this.root.add(c.group)}xv(this.root),this.ground.castShadow=!1;const o=[["book",this.book.hitbox],["device",this.device.hitbox],["gate",this.gate.hitbox],...Object.entries(this.lanterns).map(([a,c])=>[a,c.hitbox]),...this.glyphs.hitboxes];for(const[a,c]of o)c.userData.interactId=a,c.castShadow=!1,c.receiveShadow=!1,e.add(c),s.register(c);for(const a of Object.values(this.lanterns))a.setBeamBlockers([this.root])}buildGround(){const{V:t}=this.ctx;this.ground=new pt(new pn(140,140),t.named("ground")),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,this.root.add(this.ground);const e=t.named("path"),n=oe(5),s=[];for(const l of Ct.paths){const h=Math.hypot(l.x2-l.x1,l.z2-l.z1),u=Math.floor(h/.9),d=Math.atan2(l.x2-l.x1,l.z2-l.z1);for(let f=0;f<=u;f++){const g=f/Math.max(1,u);s.push({x:l.x1+(l.x2-l.x1)*g+(n()-.5)*.08,z:l.z1+(l.z2-l.z1)*g+(n()-.5)*.08,w:l.w*(.92+n()*.08),d:.78+n()*.08,a:d+(n()-.5)*.05})}}const r=new Ee(1,.06,1),o=new le(r,e,s.length),a=new Xt,c=new ye;s.forEach((l,h)=>{c.setFromAxisAngle(new A(0,1,0),l.a),a.compose(new A(l.x,.03,l.z),c,new A(l.w,1,l.d)),o.setMatrixAt(h,a)}),o.receiveShadow=!0,o.userData.noShadow=!0,this.root.add(o)}buildCourtyard(){const{V:t}=this.ctx,e=Ct.courtyard,n=t.named("stone"),s=new Ht;s.add(Jt(1.2,2,.35,n,0,1,e.minZ+1.2)),s.add(Jt(1.5,.3,.6,t.named("stoneDark"),0,.15,e.minZ+1.2)),this.root.add(s)}get interactables(){return{book:this.book,device:this.device,gate:this.gate,...this.lanterns}}setHomeView(t){this.book.setHomeView(t),this.device.setHomeView(t),this.glyphs.setHomeView(t);for(const e of Object.values(this.lanterns))e.setClueVisible(t)}update(t,e){this.book.update(t),this.device.update(t),this.glyphs.update(t);for(const n of Object.values(this.lanterns))n.update(t,e);for(const n of Object.values(this.flowers))n.update(t);this.ctx.V.tick(t)}}const wh=(i,t,e)=>i<t?t:i>e?e:i;class qx{constructor(t){this.bounds=t,this.colliders=[],this.waterFns=[],this.walkwayFns=[],this.groundFns=[]}addBox(t,e,n,s,r=""){const o={type:"box",minX:t,maxX:e,minZ:n,maxZ:s,id:r,enabled:!0};return this.colliders.push(o),o}addBoxCentered(t,e,n,s,r=""){return this.addBox(t-n/2,t+n/2,e-s/2,e+s/2,r)}addCircle(t,e,n,s=""){const r={type:"circle",x:t,z:e,r:n,id:s,enabled:!0};return this.colliders.push(r),r}addWater(t){this.waterFns.push(t)}addWalkway(t){this.walkwayFns.push(t)}addGround(t){this.groundFns.push(t)}blocked(t,e,n){const s=this.bounds;if(t<s.minX+n||t>s.maxX-n||e<s.minZ+n||e>s.maxZ-n)return!0;for(const r of this.colliders)if(r.enabled)if(r.type==="box"){const o=t-wh(t,r.minX,r.maxX),a=e-wh(e,r.minZ,r.maxZ);if(o*o+a*a<n*n)return!0}else{const o=t-r.x,a=e-r.z,c=n+r.r;if(o*o+a*a<c*c)return!0}return!!(this.waterFns.some(r=>r(t,e,n))&&!this.walkwayFns.some(r=>r(t,e)))}move(t,e,n,s){const r=t.x+e,o=t.z+n;if(!this.blocked(r,o,s)){t.x=r,t.z=o;return}if(!this.blocked(r,t.z,s)){t.x=r;return}this.blocked(t.x,o,s)||(t.z=o)}groundHeight(t,e){let n=0;for(const s of this.groundFns){const r=s(t,e);r!=null&&r>n&&(n=r)}return n}}class Yx{constructor(t,e){this.camera=t,this.collision=e,this.camera.rotation.order="YXZ",this.pos=new A,this.yaw=0,this.pitch=0,this.eyeHeight=1.65,this.radius=.35,this.walkSpeed=3.2,this.runSpeed=5.4,this.sensitivity=.0022,this.keys=new Set,this.velocity=new ct,this.footY=0,this.bobTime=0,this.lookTween=null}setPosition(t,e,n=0){this.pos.set(t,0,e),this.yaw=n,this.pitch=0,this.footY=this.collision.groundHeight(t,e),this.velocity.set(0,0),this.applyCamera()}keyDown(t){this.keys.add(t)}keyUp(t){this.keys.delete(t)}clearKeys(){this.keys.clear()}look(t,e){this.yaw-=t*this.sensitivity,this.pitch-=e*this.sensitivity,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch))}lookAt(t,e=1){const n=t.x-this.pos.x,s=t.z-this.pos.z,r=(t.y??1.5)-(this.footY+this.eyeHeight);let o=Math.atan2(-n,-s);const a=Math.atan2(r,Math.hypot(n,s));for(;o-this.yaw>Math.PI;)o-=Math.PI*2;for(;o-this.yaw<-Math.PI;)o+=Math.PI*2;return new Promise(c=>{this.lookTween={t:0,duration:e,fromYaw:this.yaw,toYaw:o,fromPitch:this.pitch,toPitch:Math.max(-1.2,Math.min(1.2,a)),resolve:c}})}faceInstant(t){const e=t.x-this.pos.x,n=t.z-this.pos.z,s=(t.y??1.5)-(this.footY+this.eyeHeight);this.lookTween=null,this.yaw=Math.atan2(-e,-n),this.pitch=Math.max(-1.2,Math.min(1.2,Math.atan2(s,Math.hypot(e,n)))),this.applyCamera()}update(t,e){if(this.lookTween){const v=this.lookTween;v.t=Math.min(1,v.t+t/v.duration);const x=Fr(v.t);this.yaw=v.fromYaw+(v.toYaw-v.fromYaw)*x,this.pitch=v.fromPitch+(v.toPitch-v.fromPitch)*x,v.t>=1&&(this.lookTween=null,v.resolve())}let n=0,s=0;e&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1));const r=Math.hypot(n,s)||1,a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?this.runSpeed:this.walkSpeed,c=-Math.sin(this.yaw),l=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=(c*s+h*n)/r*a,f=(l*s+u*n)/r*a,g=1-Math.exp(-t*12);this.velocity.x+=(d-this.velocity.x)*g,this.velocity.y+=(f-this.velocity.y)*g;const _=2;for(let v=0;v<_;v++)this.collision.move(this.pos,this.velocity.x*t/_,this.velocity.y*t/_,this.radius);const p=Math.max(0,this.collision.groundHeight(this.pos.x,this.pos.z));this.footY+=(p-this.footY)*(1-Math.exp(-t*14)),this.footY<0&&(this.footY=0);const m=Math.hypot(this.velocity.x,this.velocity.y);m>.3&&(this.bobTime+=t*m*2.2),this.applyCamera(m)}applyCamera(t=0){const e=t>.3?Math.sin(this.bobTime)*.035:0;this.camera.position.set(this.pos.x,this.footY+this.eyeHeight+e,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0)}}class Zx{constructor(t){this.camera=t,this.raycaster=new gu,this.raycaster.far=3.2,this.center=new ct(0,0),this.targets=[],this.current=null}register(t){this.targets.push(t)}update(t){if(!t)return this.current=null,null;this.raycaster.setFromCamera(this.center,this.camera);const n=this.raycaster.intersectObjects(this.targets,!1).find(s=>s.object.userData.interactEnabled!==!1);return this.current=n?n.object.userData.interactId:null,this.current}}class $x{constructor(){this.root=document.getElementById("hud"),this.objective=document.getElementById("objective-text"),this.objectiveBox=document.getElementById("objective"),this.worldBox=document.getElementById("world-indicator"),this.worldName=document.getElementById("world-name"),this.worldRole=document.getElementById("world-role"),this.prompt=document.getElementById("interact-prompt"),this.promptText=document.getElementById("interact-text"),this.toastEl=document.getElementById("toast"),this.card=document.getElementById("chapter-card"),this.toastTimer=null,this.lastPrompt=null}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}setObjective(t){this.objective.textContent=t,this.objectiveBox.classList.toggle("hidden",!t)}setWorld(t,e=null){this.worldName.textContent=Z_[t],this.worldBox.classList.toggle("dream",t==="dream"),this.worldBox.classList.toggle("other",e===!1),this.worldRole&&(this.worldRole.textContent=e===null?"":e?"이야기의 세계":"둘러보기",this.worldRole.classList.toggle("hidden",e===null))}setPrompt(t){if(t!==this.lastPrompt){if(this.lastPrompt=t,!t){this.prompt.classList.add("hidden");return}this.promptText.textContent=t,this.prompt.classList.remove("hidden")}}toast(t,e=2800){this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),e)}showChapterCard(){this.card.classList.add("show"),setTimeout(()=>this.card.classList.remove("show"),3800)}}class jx{constructor(){this.root=document.getElementById("dialogue"),this.nameEl=document.getElementById("dialogue-name"),this.textEl=document.getElementById("dialogue-text"),this.portraitEl=document.getElementById("dialogue-portrait"),this.isOpen=!1,this.lines=[],this.index=0,this.shown=0,this.full="",this.resolve=null,this.speed=38}show(t){return!t||t.length===0?Promise.resolve():this.isOpen?(this.lines.push(...t),new Promise(e=>{const n=this.resolve;this.resolve=()=>{n&&n(),e()}})):(this.lines=[...t],this.index=0,this.isOpen=!0,this.root.classList.remove("hidden"),this.showLine(),new Promise(e=>{this.resolve=e}))}showLine(){const t=this.lines[this.index],e=t.speaker??null;this.nameEl.textContent=e||"",this.textEl.classList.toggle("narration",!e),this.full=t.text,this.shown=0,this.textEl.textContent="";const n=e?vu[e]:null;this.portraitEl.classList.toggle("empty",!e),this.portraitEl.classList.toggle("has-image",!!n),this.portraitEl.style.backgroundImage=n?`url("${n}")`:""}advance(){if(this.isOpen){if(this.shown<this.full.length){this.shown=this.full.length,this.textEl.textContent=this.full;return}if(this.index++,this.index>=this.lines.length){this.close();return}this.showLine()}}close(){this.isOpen=!1,this.root.classList.add("hidden");const t=this.resolve;this.resolve=null,t&&t()}update(t){if(!this.isOpen||this.shown>=this.full.length)return;const e=Math.floor(this.shown);this.shown=Math.min(this.full.length,this.shown+t*this.speed),Math.floor(this.shown)!==e&&(this.textEl.textContent=this.full.slice(0,Math.floor(this.shown)))}}class Kx{constructor(){this.root=document.getElementById("book"),this.page1=document.getElementById("book-page-1"),this.page2=document.getElementById("book-page-2"),this.prevBtn=document.getElementById("book-prev"),this.nextBtn=document.getElementById("book-next"),this.closeBtn=document.getElementById("book-close"),this.pageNum=document.getElementById("book-pagenum"),document.getElementById("book-image").src=xc.book,this.isOpen=!1,this.page=1,this.resolve=null,this.prevBtn.addEventListener("click",()=>this.setPage(1)),this.nextBtn.addEventListener("click",()=>this.setPage(2)),this.closeBtn.addEventListener("click",()=>this.close())}open(){return this.isOpen=!0,this.setPage(1),this.root.classList.remove("hidden"),new Promise(t=>{this.resolve=t})}setPage(t){this.page=t,this.page1.classList.toggle("hidden",t!==1),this.page2.classList.toggle("hidden",t!==2),this.prevBtn.disabled=t===1,this.nextBtn.disabled=t===2,this.pageNum.textContent=`${t} / 2`}handleKey(t){t==="ArrowRight"||t==="KeyD"?this.setPage(2):t==="ArrowLeft"||t==="KeyA"?this.setPage(1):(t==="Escape"||t==="KeyE")&&this.close()}close(){if(!this.isOpen)return;this.isOpen=!1,this.root.classList.add("hidden");const t=this.resolve;this.resolve=null,t&&t()}}const Jx=["일","이","삼"];class Qx{constructor(){this.root=document.getElementById("device"),this.panel=this.root.querySelector(".device-panel"),this.slots=[...this.root.querySelectorAll(".device-slot")],this.buttonsBox=document.getElementById("device-buttons"),this.desc=document.getElementById("device-desc"),this.note=document.getElementById("device-note"),this.resetBtn=document.getElementById("device-reset"),this.isOpen=!1,this.seq=[],this.resolve=null,this.locked=!1,this.canPlace=!1,this.buttons={},this.resetBtn.addEventListener("click",()=>this.reset()),document.getElementById("device-close").addEventListener("click",()=>this.finish(null)),this.onPress=null}open({collected:t=[],canPlace:e=!1,validate:n=null}={}){return this.validate=n,this.canPlace=e,this.isOpen=!0,this.locked=!1,this.buildButtons(t),this.panel.classList.remove("wrong","right"),this.desc.textContent=e?"책에 적힌 꽃이 피어나는 순서를 떠올리며, 일·이·삼 액자에 문양을 차례로 끼우십시오.":"석비 앞면에 둥근 액자 세 개가 비어 있다. 무언가를 끼워 두던 자리 같다.",this.note.textContent=e?"":`문양 조각이 모두 모이면 액자에 끼울 수 있습니다. (${t.length} / 3)`,this.note.classList.toggle("hidden",e),this.resetBtn.classList.toggle("hidden",!e),this.reset(),this.root.classList.remove("hidden"),new Promise(s=>{this.resolve=s})}buildButtons(t){this.buttonsBox.innerHTML="",this.buttons={};for(let e=0;e<3;e++){const n=t[e],s=document.createElement("button");s.className="device-btn",n?(s.innerHTML=`<img src="${Br(n)}" alt="${Vs[n].name} 문양" /><span>${Vs[n].name}</span>`,s.addEventListener("click",()=>this.press(n)),this.buttons[n]=s):(s.classList.add("empty"),s.disabled=!0,s.innerHTML='<div class="device-btn-empty">?</div><span>아직 찾지 못함</span>'),this.buttonsBox.appendChild(s)}}reset(){if(!this.locked){this.seq=[],this.slots.forEach((t,e)=>{t.classList.remove("filled"),t.style.backgroundImage="",t.querySelector("span").textContent=Jx[e]});for(const t of Object.values(this.buttons))t.disabled=!this.canPlace}}press(t){if(!this.canPlace||this.locked||this.seq.includes(t)||this.seq.length>=3)return;const e=this.seq.length,n=this.slots[e];if(n.classList.add("filled"),n.style.backgroundImage=`url("${Br(t)}")`,this.buttons[t].disabled=!0,this.seq.push(t),this.onPress&&this.onPress(e,t),this.seq.length===3){this.locked=!0;const s=[...this.seq],r=this.validate?this.validate(s):!1;setTimeout(()=>this.panel.classList.add(r?"right":"wrong"),250),setTimeout(()=>this.finish({seq:s,correct:r}),r?1600:1e3)}}handleKey(t){t==="Escape"&&this.finish(null)}finish(t){if(!this.isOpen||t===null&&this.locked)return;this.isOpen=!1,this.locked=!1,this.root.classList.add("hidden");const e=this.resolve;this.resolve=null,e&&e(t)}}const as={duyeonang:{id:"duyeonang",name:"두여낭",hanja:"杜麗娘",josaRo:"으로",world:"dream",worldTitle:"꽃이 만개한 꿈의 세계",blurb:"꿈속 정원에서 눈을 뜬 규수. 꽃과 계절, 인연의 기척을 따라 걷는다."},yumongmae:{id:"yumongmae",name:"유몽매",hanja:"柳夢梅",josaRo:"로",world:"reality",worldTitle:"색을 잃은 현실의 세계",blurb:"잿빛 정원에서 깨어난 서생. 기록과 흔적을 살펴 길을 찾는다."}},Mc="moranjeong.ch1.protagonist";function ty(){try{const i=window.localStorage.getItem(Mc);return as[i]?i:null}catch{return null}}function ey(i){try{window.localStorage.setItem(Mc,i)}catch{}}function ja(){try{window.localStorage.removeItem(Mc)}catch{}}class ny{constructor({onBegin:t,onContinue:e,onNewGame:n}){this.root=document.getElementById("start-screen"),this.button=document.getElementById("start-button"),this.newButton=document.getElementById("start-new"),this.heroNote=document.getElementById("start-hero"),this.root.style.backgroundImage=`url("${xc.title}")`,this.savedHero=null,this.button.addEventListener("click",()=>{this.button.disabled||(this.savedHero?e(this.savedHero):t())}),this.newButton.addEventListener("click",()=>n())}setReady(t=null){this.savedHero=t,this.button.disabled=!1;const e=t?as[t]:null;e?(this.button.textContent=`이어서 시작 · ${e.name}`,this.heroNote.innerHTML=`이번 플레이의 인연: <b>${e.name}</b> <span class="muted">(${e.worldTitle})</span>`):this.button.textContent="시작하기",this.heroNote.classList.toggle("hidden",!e),this.newButton.classList.toggle("hidden",!e)}setError(t){this.button.disabled=!0,this.button.textContent=t}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}class iy{constructor(t,e=null){this.root=document.getElementById("pause-screen"),this.root.addEventListener("click",t);const n=document.getElementById("pause-newgame");n&&e&&n.addEventListener("click",s=>{s.stopPropagation(),e()}),this.visible=!1}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}}class sy{constructor(){this.root=document.getElementById("ending-screen"),this.fade=document.getElementById("fade"),document.getElementById("ending-restart").addEventListener("click",()=>{ja(),window.location.reload()})}fadeToWhite(){return this.fade.classList.add("show"),new Promise(t=>setTimeout(t,1700))}show(){this.root.classList.remove("hidden")}}const Pt=i=>({speaker:"유몽매",text:i}),Ze=i=>({speaker:null,text:i}),ry={intro:[Pt("분명 잠들었던 것 같은데…"),Pt("눈을 떠 보니 온 세상의 빛과 색이 사라진 정원에 와 있군."),Ze("달빛이 차갑게 내려앉은 정원. 나무도, 돌도, 물빛도 모두 잿빛이다."),Pt("꽃잎이 모두 사라졌군. 이 정원에서 무슨 일이 있었던 것인지 살펴봐야겠어."),Pt("북쪽 끝에 닫힌 문이 보인다. 우선 정원을 한 바퀴 돌며 단서를 찾아보자.")],world_first_other:[Ze("잿빛 정원 위로 분홍빛이 번지더니, 꽃이 만개한 정원이 겹쳐 떠오른다."),Pt("…같은 정원이다. 담장의 위치도, 다리의 모양도 그대로인데 색만 전혀 다르군."),Pt("누군가의 꿈일까. 둘러볼 수는 있어도 이쪽의 물건은 내 손에 반응하지 않을 것 같다. 단서는 현실 쪽에서 찾아야겠어.")],world_first_home:[Pt("다시 잿빛 정원이군. 두 세계의 구조가 같다는 건 확인했다. 이쪽에서 할 일을 마저 하자.")],place_bridge:{reality:[Pt("물길을 건너는 다리는 이것 하나뿐인가. 정원은 이 물길을 경계로 남북으로 나뉘어 있군.")],dream:[Pt("꿈 쪽 다리 아래로는 물이 맑게 흐르는군. 현실의 탁한 물과는 대조적이야.")]},place_pavilion:{reality:[Pt("연못가의 정자다. 탁자 위에 무언가 놓여 있군. 살펴볼 가치가 있겠어.")],dream:[Pt("꿈 속의 정자는 붉은 칠이 선명하군. 구조는 현실의 정자와 완전히 같다.")]},place_rockgarden:{reality:[Pt("바위를 둘러 세운 정원… 가운데의 석비만 유독 공들여 만들어졌군.")],dream:[Pt("바위 정원이다. 이쪽에서도 석비는 같은 자리에 서 있군.")]},place_pond:{reality:[Pt("연못의 물이 검게 가라앉아 있다. 연잎 하나 떠 있지 않군.")],dream:[Pt("꿈 쪽 연못에는 연잎이 떠 있군. 현실에서는 흔적도 없었는데.")]},place_gate:{reality:[Pt("정원 북쪽의 문이다. 빗장도 자물쇠도 보이지 않는데 꿈쩍하지 않는군. 다른 장치와 연결된 걸까.")],dream:[Pt("꿈 쪽의 문은 매화 덩굴에 덮여 있군. 어느 쪽이든 그냥 지나갈 수는 없겠어.")]},book_first:[Pt("오래된 책이군. 표지가 닳은 걸 보니 누군가 여러 번 펼쳐 본 모양이다. 정원의 석등에 관한 기록인가.")],book_after_first:[Pt("정리해 보자. 꽃이 피어나는 순서는 일이 모란, 이가 연꽃, 삼이 꽃잎."),Pt("뒷장의 글귀는 꽃마다 바라봐야 할 곳이 정해져 있다는 뜻이겠지. 기억해 두자."),Pt("그리고 서쪽 바위 정원의 석비. 빈 액자가 세 개였지. 이 세 문양과 관련이 있을 가능성이 높아.")],book_torn:[Ze("같은 탁자 위에 같은 책이 놓여 있다. 하지만 책장은 찢기고 그을려 있다."),Pt("책장이 심하게 찢겨 있군. 내용을 알아보기는 어려울 것 같아."),Pt("찢긴 자국이 오래되었다. 온전한 기록은 현실 쪽 책에 남아 있겠지.")],book_torn_again:[Pt("역시 판독할 수 없군. 현실 쪽 책을 보는 편이 확실하다.")],device_no_clue:[Ze("기와지붕을 얹은 낡은 석비. 앞면의 둥근 액자 세 개가 비어 있다."),Pt("액자 안쪽에 무언가 끼워져 있던 홈이 있군. 떨어져 나간 건가."),Pt("무엇을 끼워야 하는지 알 수 없다. 먼저 정원에서 기록을 찾아봐야겠어.")],device_first:[Ze("석비 앞면의 둥근 액자 세 개가 텅 비어 있다."),Pt("빈자리가 셋. 책에 그려진 문양도 셋이었지. 모란, 연꽃, 꽃잎… 수가 맞는군.")],device_search:[Pt("문양을 새긴 조각이 정원 어딘가에 흩어져 있을지도 모르겠군. 주변을 살펴보자.")],device_need_more:[Pt("아직 조각이 부족하군. ({found}/3) 정원 바닥을 더 꼼꼼히 살펴봐야겠어.")],device_ready:[Pt("필요한 문양 조각은 모두 모았군. 이제 석비에 순서대로 끼워 보자.")],device_wrong:[Ze("액자에 스며들던 빛이 끊기듯 꺼진다."),Pt("반응이 끊겼다. 순서가 틀렸군. 책에 적힌 순서를 다시 확인하자.")],device_done:[Pt("석비에 빛이 남아 있다. 장치는 이미 작동했어. 이제 다음 단서를 찾을 차례다.")],device_other:[Ze("이쪽에도 같은 석비가 서 있다. 하지만 액자는 차갑게 비어 있다."),Pt("이쪽 석비는 손을 대도 아무 반응이 없군. 지금은 현실 쪽 석비를 살펴봐야겠어.")],glyph_no_clue:[Pt("바닥에 문양이 새겨진 돌 조각이 떨어져 있군. 일부러 둔 것처럼 보인다."),Pt("하지만 무엇을 뜻하는지 판단할 근거가 없다. 먼저 기록을 찾아보자.")],glyph_found:[Ze("{name} 문양이 새겨진 돌 조각을 주웠다."),Pt("{name} 문양. 책에 그려진 것과 선의 모양이 일치한다. 석비의 액자에 맞을 거야.")],glyph_all_found:[Pt("책에 그려진 세 문양을 모두 찾았다. 서쪽 바위 정원의 석비로 가 보자.")],glyph_wrong:[Pt("{name} 문양인가. 책의 세 문양 중 어디에도 해당하지 않는군. 이건 아니야.")],glyph_wrong_again:[Pt("{name} 문양 조각. 이미 확인했다. 책의 기록과는 맞지 않아.")],signal_sent:[Ze("세 문양이 액자에 맞물리자, 빛이 석비의 홈을 따라 땅속으로 흘러든다."),Pt("…장치가 작동했다. 빛이 어딘가로 전해지고 있어. 공기의 흐름이 바뀌었군.")],bloom_complete:[Pt("방금 본 건… 꿈 쪽 정원이었다. 누군가 내 신호에 답해 꽃을 피운 것 같군."),Pt("석등에 문양이 나타났다. 모란, 연꽃, 꽃잎. 꽃이 피어난 순서와 같다."),Pt('책에는 "꽃이 피어나는 순서대로 빛을 밝혀야 한다"고 했다. 그리고 꽃마다 바라봐야 할 곳이 있었지.')],lantern_empty:[Pt("석등의 화창에 문양을 띄우는 틀이 있군."),Pt("하지만 아직 비어 있다. 지금 돌려 봐야 의미가 없겠어.")],lantern_other:[Ze("이쪽의 석등은 금빛으로 따뜻하게 빛난다."),Pt("그런데 머리를 돌리려 해도 꿈쩍하지 않는군. 조작은 현실 쪽 석등에서 해야 할 것 같다.")],lantern_fixed:[Pt("빛이 고정됐다. 더 돌릴 필요는 없어.")],lantern_out_of_order:[Ze("빛이 잠깐 깜빡이다 꺼지고, 석등 머리가 제자리로 돌아간다."),Pt("방향은 맞았는데 꺼졌다… 순서 문제군. 꽃이 피어난 순서대로 밝혀야 해.")],lantern_hint_peony:[Pt("모란 문양의 빛이 엉뚱한 곳을 비추고 있다."),Pt('"모란은 제 이름의 정자를 그리워하고…" 모란이 바라봐야 할 곳은 정자 쪽이겠지.')],lantern_hint_lotus:[Pt("연꽃 문양의 빛이 엉뚱한 곳을 비추고 있다."),Pt('"연꽃은 제가 태어난 물을 내려다보며…" 연꽃이 태어난 물이라면, 가까운 물길인가.')],lantern_hint_petal:[Pt("꽃잎 문양의 빛이 엉뚱한 곳을 비추고 있다."),Pt('"꽃잎은 바람을 따라 닫힌 문으로 날아간다." 닫힌 문… 북쪽의 그 문이겠군.')],lantern_lit_peony:[Pt("모란 석등에 불이 들어왔다. 첫 번째는 맞았군.")],lantern_lit_lotus:[Pt("연꽃 석등도 점등됐다. 남은 건 하나.")],lantern_lit_petal:[Pt("꽃잎 석등까지 켜졌다. 세 석등이 모두 빛나는군.")],lantern_after:[Pt("석등이 꿈의 빛을 받아 타오르고 있다. 이 빛이 향하는 곳을 지켜보자.")],gate_locked:[Pt("문이 열리지 않는군. 다른 곳에 단서가 남아 있을지도 모르겠어.")],gate_scent:[Pt("여전히 잠겨 있다. 그런데 문틈으로 꽃향기가 새어 나오는군. 석등과 관계가 있는 건가.")],gate_other:[Ze("꿈 속의 문은 만개한 매화 덩굴에 뒤덮여 있다."),Pt("이쪽 세계에서도 문은 여전히 닫혀 있군…"),Pt("덩굴을 억지로 걷어 낼 수도 없다. 지금은 현실 쪽에서 실마리를 찾자.")],all_lit:[Ze("세 석등의 빛이 하나로 이어지며 정원 안쪽을 비춘다."),Pt("빛이 문 쪽으로 모인다… 무언가 움직이고 있어!")],gate_vines:[Ze("문을 뒤덮고 있던 매화 덩굴이, 누군가의 손길에 이끌리듯 부드럽게 물러난다.")],gate_opened:[Pt("문이… 열렸다."),Pt("혼자서 연 문이 아니다. 저편에서 누군가 같은 일을 하고 있었던 거야. 안으로 들어가 보자.")]},oy={INTRO:"정원을 둘러보고, 동쪽 정자 안의 오래된 책을 찾아보자.",BOOK_READ:"서쪽 바위 정원의 문양 석비를 조사하자.",GLYPH_SEARCH:"정원 바닥에 흩어진 문양 조각 중, 책에 그려진 세 문양을 찾자. ({found}/3)",GLYPH_PLACE:"문양 석비로 돌아가, 책의 순서대로 문양을 끼우자.",SIGNAL_SENT:"꿈의 세계에서 무언가가 일어나고 있다…",BLOOMING:"꿈의 세계에서 꽃이 피어나고 있다…",LANTERN_ALIGN:"석등의 문양이 바라볼 곳을 찾아, 꽃이 피어난 순서대로 빛을 밝히자. ({lit}/3)",GATE_FLOWERS_MOVE:"정원 안쪽의 문이 반응하고 있다…",GATE_OPEN:"열린 문 안쪽으로 들어가자.",DEMO_END:""},ay={qHint:"Q 키를 누르면 두여낭이 보는 꿈의 정원을 엿볼 수 있다.",otherWorld:"꿈의 세계 — 둘러보기만 할 수 있다. (퍼즐은 현실 세계에서)",lanternRotated:"석등 머리를 돌렸다. 문양이 비추는 방향이 바뀌었다.",lanternBusy:"석등이 아직 돌아가는 중이다.",glyphGained:"{name} 문양 조각을 얻었다."},cy=Object.freeze(Object.defineProperty({__proto__:null,LINES:ry,OBJECTIVES:oy,TOASTS:ay},Symbol.toStringTag,{value:"Module"})),Lt=i=>({speaker:"두여낭",text:i}),Ge=i=>({speaker:null,text:i}),ly={intro:[Lt("…저는 얼마나 오래 꿈을 꾸고 있었던 걸까요?"),Lt("여기가 꿈인지, 현실인지조차 모르겠네요."),Ge("꽃잎이 바람에 실려 흩날린다. 매화와 모란이 한꺼번에 만개한, 계절을 잊은 정원."),Lt("봄꽃과 여름꽃이 한자리에 피어 있다니… 아름답지만, 어딘가 쓸쓸한 기운이 느껴져요."),Lt("저 안쪽의 문은 꽃덩굴에 감겨 잠들어 있네요. 천천히 정원을 거닐어 보아요.")],world_first_other:[Ge("꽃빛이 바래며, 정원 위로 잿빛 세상이 겹쳐진다."),Lt("어머… 꽃이 모두 지고 빛마저 사라졌어요. 같은 정원인데, 이렇게 쓸쓸할 수가 있을까요."),Lt("누군가 이 차가운 정원에 홀로 머물고 있는 걸까요? 이곳의 것들은 제 손길에 대답하지 않을 것 같아요. 실마리는 꽃의 세계에 있겠지요.")],world_first_home:[Lt("다시 꽃향기가 돌아왔어요. 꿈이라 해도 좋아요. 이곳에서 해야 할 일을 마저 해요.")],place_bridge:{dream:[Lt("다리 아래로 꽃잎이 흘러가요. 어디로 가는 걸까요… 저도 저 물결처럼 떠밀려 온 걸까요.")],reality:[Lt("잿빛 물 위에는 꽃잎 하나 흐르지 않네요. 같은 다리인데 이렇게 다를 수가.")]},place_pavilion:{dream:[Lt("연못가의 정자… 이런 곳에서 봄날 오후를 보낸 적이 있는 것 같아요. 꿈속의 기억일까요?")],reality:[Lt("색이 바랜 정자예요. 누군가 이곳에 앉아 긴 밤을 지새운 것만 같아요.")]},place_rockgarden:{dream:[Lt("바위 사이에 석비가 서 있네요. 꽃들 사이에서 혼자만 무언가를 기다리는 것처럼 보여요.")],reality:[Lt("잿빛 바위 정원… 석비도 차갑게 식어 있어요.")]},place_pond:{dream:[Lt("연잎 위에 이슬이 맺혀 있어요. 물속에 비친 하늘이 꿈보다 더 꿈 같네요.")],reality:[Lt("연못이 깊은 잠에 빠진 것처럼 고요해요. 연잎 하나 보이지 않네요.")]},place_gate:{dream:[Lt("꽃덩굴이 문을 꼭 끌어안고 있어요. 마치 누군가를 들여보내지 않으려는 것처럼…")],reality:[Lt("이쪽 문은 차갑게 닫혀 있네요. 문 너머에 누가 있는지 궁금해요.")]},book_first:[Lt("어머, 펼쳐진 채로 놓인 책이네요. 누군가 읽다 말고 꿈에서 깨어난 걸까요?")],book_after_first:[Lt("꽃이 피어나는 차례… 첫째는 모란, 둘째는 연꽃, 셋째는 꽃잎이래요."),Lt("뒷장의 글귀는 노래 같아요. 꽃들도 저마다 그리워하며 바라보는 곳이 있나 봐요. 잊지 않도록 마음에 담아 두어요."),Lt("서쪽 바위 정원에 빈 액자 세 개를 품은 석비가 있었지요. 어쩌면 이 꽃들과 인연이 닿아 있을지도 몰라요.")],book_torn:[Ge("같은 탁자 위에 같은 책이 놓여 있다. 하지만 책장은 찢기고 바래어 있다."),Lt("어머… 책장이 이렇게 찢어져 있다니. 무엇을 알려 주려는 책이었을까요?"),Lt("글자가 모두 흐려져 읽을 수가 없어요. 온전한 이야기는 꽃의 세계에 남아 있겠지요.")],book_torn_again:[Lt("몇 번을 들여다보아도 글자가 꽃잎처럼 흩어져 있어요… 꽃의 정원에 있는 책을 펼쳐 보아요.")],device_no_clue:[Ge("기와지붕을 얹은 낡은 석비. 앞면의 둥근 액자 세 개가 비어 있다."),Lt("이 둥근 자리들, 어디선가 본 듯한 느낌이 들어요. 무언가를 품고 있었던 것 같은데…"),Lt("무엇이 있어야 하는지 아직 모르겠어요. 정원 어딘가에 실마리가 있겠지요.")],device_first:[Ge("석비 앞면의 둥근 액자 세 개가 텅 비어 있다."),Lt("빈자리가 셋이네요. 책 속에서 피어 있던 꽃도 셋이었지요. 모란, 연꽃, 그리고 꽃잎.")],device_search:[Lt("석비에 있어야 할 문양들이 사라졌네요. 정원 어딘가에 떨어져 있을지도 모르겠어요.")],device_need_more:[Lt("아직 빈자리가 남아 있어요. ({found}/3) 조금 더 정원을 거닐며 찾아보아요.")],device_ready:[Lt("이제 세 조각을 모두 모았네요. 석비에 올바른 순서로 돌려놓으면 될 것 같아요.")],device_wrong:[Ge("액자에 번지던 빛이 시든 꽃잎처럼 힘없이 사그라든다."),Lt("빛이 시들어 버렸어요… 꽃이 피어나는 차례가 어긋났나 봐요. 책을 다시 펼쳐 보아요.")],device_done:[Lt("석비에 남은 빛이 꽃향기처럼 은은해요. 제 마음은 이미 저편에 닿았을 거예요.")],device_other:[Ge("이쪽에도 같은 석비가 서 있다. 하지만 액자는 차갑게 비어 있다."),Lt("이곳의 석비는 깊이 잠들어 있네요… 제가 깨울 수 있는 건 꽃의 세계에 있는 석비뿐인가 봐요.")],glyph_no_clue:[Lt("이 꽃잎은 어쩐지 낯설지가 않네요. 마치 오래전부터 저를 기다리고 있었던 것처럼…"),Ge("꽃잎처럼 보였던 것은 문양이 새겨진 작은 돌 조각이다."),Lt("하지만 무슨 뜻인지는 아직 모르겠어요. 먼저 이 정원의 이야기를 알아보아요.")],glyph_found:[Ge("{name} 문양이 새겨진 돌 조각을 주웠다."),Lt("책 속에 피어 있던 {name}… 꼭 닮았어요. 석비의 빈자리가 이 조각을 기다리고 있었을 거예요.")],glyph_all_found:[Lt("세 송이 꽃의 문양이 모두 제 손에 모였어요. 서쪽 바위 정원의 석비로 가 보아요.")],glyph_wrong:[Lt("{name} 문양이네요… 곱긴 하지만, 책 속의 꽃들과는 다른 것 같아요. 제자리에 두어요.")],glyph_wrong_again:[Lt("{name} 문양 조각이에요. 이 꽃은 이번 이야기와는 인연이 아닌가 봐요.")],signal_sent:[Ge("세 문양이 액자에 맞물리자, 빛이 꽃물처럼 석비 깊은 곳으로 번져 간다."),Lt("…제 마음이 어딘가로 건너간 것 같아요. 바람결이 달라졌어요.")],bloom_complete:[Lt("꽃들이 차례로 피어났어요… 마치 누군가 저편에서 제 부름에 답해 준 것처럼."),Lt("석등에 꽃의 문양이 떠올랐어요. 모란, 연꽃, 꽃잎…"),Lt('책에서 "꽃이 피어나는 순서대로 빛을 밝혀야 한다"고 했지요. 그리고 꽃마다 그리워하며 바라보는 곳이 있었어요.')],lantern_empty:[Lt("석등의 창에 무언가를 담을 자리가 있어요."),Lt("하지만 아직 비어 있네요. 지금은 돌려 보아도 아무것도 비추지 못할 것 같아요.")],lantern_other:[Ge("잿빛 정원의 석등은 차갑게 식어 있다."),Lt("이 석등은 제 손길에도 꿈쩍하지 않네요… 꽃의 정원에 있는 석등을 찾아가 보아요.")],lantern_fixed:[Lt("빛이 제자리를 찾았어요. 이대로 두어요.")],lantern_out_of_order:[Ge("빛이 잠깐 깜빡이다 꺼지고, 석등 머리가 제자리로 돌아간다."),Lt("어머, 빛이 꺼져 버렸어요… 아직 이 꽃이 피어날 차례가 아닌가 봐요. 꽃이 피어난 순서대로 밝혀야 하지요.")],lantern_hint_peony:[Lt("모란의 빛이 길을 잃고 헤매고 있어요."),Lt('"모란은 제 이름의 정자를 그리워하고……" 모란이 그리워하는 곳을 바라보게 해 주어야겠어요.')],lantern_hint_lotus:[Lt("연꽃의 빛이 엉뚱한 곳을 바라보고 있어요."),Lt('"연꽃은 제가 태어난 물을 내려다보며……" 연꽃의 고향인 물가를 비추어 주어야겠어요.')],lantern_hint_petal:[Lt("꽃잎의 빛이 바람을 잃은 것 같아요."),Lt('"꽃잎은 바람을 따라 닫힌 문으로 날아간다." 꽃잎이 날아가고 싶은 그 문을 향하게 해 주어요.')],lantern_lit_peony:[Lt("모란 석등에 불이 밝혀졌어요! 첫 번째 꽃이 그리던 곳을 찾았네요.")],lantern_lit_lotus:[Lt("연꽃 석등도 피어나듯 빛나요. 이제 한 송이만 남았어요.")],lantern_lit_petal:[Lt("꽃잎 석등까지… 세 송이의 빛이 모두 피어났어요!")],lantern_after:[Lt("석등이 꽃빛을 머금고 환하게 타오르고 있어요. 꿈이라면, 깨고 싶지 않을 만큼.")],gate_locked:[Ge("문은 만개한 매화 덩굴에 뒤덮여 있다."),Lt("이 문은 아직 열리지 않는군요. 어쩌면 조금 더 기다려야 하는 걸까요?")],gate_scent:[Lt("덩굴은 아직 그대로지만… 문 너머에서 누군가의 기척이 느껴져요. 저를 기다리는 걸까요?")],gate_other:[Ge("잿빛 정원의 문은 차갑게 닫혀 있다."),Lt("이쪽 세계에서도 문은 닫혀 있네요… 이 문을 여는 실마리는 꽃의 세계에 있을 거예요.")],all_lit:[Ge("세 석등의 빛이 하나로 이어지며 정원 안쪽을 비춘다."),Lt("빛이 문으로 흘러가요… 꽃덩굴이 몸을 뒤척이고 있어요!")],gate_vines:[Ge("문을 뒤덮고 있던 매화 덩굴이, 석등의 빛을 따라 꽃잎을 흩뿌리며 부드럽게 물러난다.")],gate_opened:[Lt("문이… 열렸어요."),Lt("보이지 않는 누군가가 저편에서 함께 길을 열어 준 것만 같아요. 이것도 꿈이라면… 조금만 더 이어지기를. 안으로 들어가 보아요.")]},hy={INTRO:"꽃의 정원을 거닐며, 동쪽 정자 안의 오래된 책을 찾아보아요.",BOOK_READ:"서쪽 바위 정원의 문양 석비를 살펴보아요.",GLYPH_SEARCH:"정원에 흩어진 문양 조각 중, 책에 피어 있던 세 문양을 찾아요. ({found}/3)",GLYPH_PLACE:"문양 석비로 돌아가, 꽃이 피어나는 차례대로 문양을 품게 해요.",SIGNAL_SENT:"정원에 무언가가 일어나고 있어요…",BLOOMING:"꽃이 피어나고 있어요…",LANTERN_ALIGN:"석등의 문양이 그리워하는 곳을 찾아, 꽃이 피어난 순서대로 빛을 밝혀요. ({lit}/3)",GATE_FLOWERS_MOVE:"정원 안쪽의 문이 반응하고 있어요…",GATE_OPEN:"열린 문 안쪽으로 들어가 보아요.",DEMO_END:""},uy={qHint:"Q 키를 누르면 유몽매가 머무는 색 잃은 현실의 정원을 엿볼 수 있어요.",otherWorld:"현실의 세계 — 둘러보기만 할 수 있어요. (퍼즐은 꿈의 세계에서)",lanternRotated:"석등 머리를 돌렸어요. 문양이 비추는 방향이 바뀌었어요.",lanternBusy:"석등이 아직 돌아가는 중이에요.",glyphGained:"{name} 문양 조각을 얻었어요."},dy=Object.freeze(Object.defineProperty({__proto__:null,LINES:ly,OBJECTIVES:hy,TOASTS:uy},Symbol.toStringTag,{value:"Module"})),bh={yumongmae:cy,duyeonang:dy},jr="yumongmae",Sc=i=>bh[i]||bh[jr];function wc(i,t={}){return String(i).replace(/\{(\w+)\}/g,(e,n)=>t[n]!==void 0?String(t[n]):e)}function Yi(i,t=jr,e="reality",n=null){const s=Sc(t).LINES[i];if(!s)return[];const r=Array.isArray(s)?s:s[e]??s.reality??[];return n?r.map(o=>({...o,text:wc(o.text,n)})):r}function fy(i,t=jr,e={}){return wc(Sc(t).OBJECTIVES[i]||"",e)}function Vr(i,t=jr,e={}){return wc(Sc(t).TOASTS[i]||"",e)}class py{constructor(t){this.answer=t,this.attempts=0}check(t){return this.attempts++,t.length===this.answer.length&&t.every((e,n)=>e===this.answer[n])}}class my{constructor(t,e){this.order=e,this.items=new Map(t.map(n=>[n.id,{id:n.id,pattern:n.pattern,dir:n.startDir,prevDir:n.startDir,correctDir:n.correctDir,patternShown:!1,lit:!1,spins:0}]))}get(t){return this.items.get(t)}showPattern(t){this.get(t).patternShown=!0}prerequisitesLit(t){const e=this.order.indexOf(t);return this.order.slice(0,e).every(n=>this.get(n).lit)}rotate(t){const e=this.get(t);return e.patternShown?e.lit?"fixed":(e.prevDir=e.dir,e.dir=(e.dir+1)%4,e.dir===e.correctDir?this.prerequisitesLit(t)?(e.lit=!0,e.spins=0,"lit"):"outOfOrder":(e.spins++,"rotated")):"noPattern"}revert(t){const e=this.get(t);e.dir=e.prevDir}consumeHint(t){const e=this.get(t);return e.spins>=4?(e.spins=0,!0):!1}get litCount(){let t=0;for(const e of this.items.values())e.lit&&t++;return t}get allLit(){return this.litCount===this.items.size}nextUnlit(){return this.order.find(t=>!this.get(t).lit)??null}forceLight(t){const e=this.get(t);e.patternShown=!0,e.dir=e.correctDir,e.lit=!0}}const Eh=["INTRO","BOOK_READ","GLYPH_SEARCH","GLYPH_PLACE","SIGNAL_SENT","BLOOMING","LANTERN_ALIGN","GATE_FLOWERS_MOVE","GATE_OPEN","DEMO_END"];class gy{constructor(t){this.game=t,this.stage="INTRO",this.flowerSeq=new py(un.flowerOrder),this.lanterns=new my(Ct.lanterns,un.lanternOrder),this.busy=!1,this.collected=[],this.steleSeen=!1,this.placeIntroShown=!1,this.tornBookSeen=!1,this.skipping=!1;const e=t.bus;e.on("dream:bloomStart",()=>this.setStage("BLOOMING")),e.on("flower:bloomed",({pattern:n})=>this.onFlowerBloomed(n)),e.on("dream:bloomComplete",()=>this.onBloomComplete()),e.on("dream:gateCleared",()=>this.onGateCleared())}is(t){return this.stage===t}atLeast(t){return Eh.indexOf(this.stage)>=Eh.indexOf(t)}get hero(){return this.game.heroId}get home(){return this.game.isHomeWorld()}get found(){return this.collected.length}setStage(t){this.stage=t,this.updateObjective(),this.game.bus.emit("stage:changed",{stage:t})}updateObjective(){const t=fy(this.stage,this.hero,{lit:this.lanterns.litCount,found:this.found});this.game.hud.setObjective(t)}say(t,e=null){return this.game.dialogue.show(Yi(t,this.hero,this.game.world.current,e))}lanternDef(t){return Ct.lanterns.find(e=>e.id===t)}getPrompt(t){const e=this.home;if(t==="book")return e?"조사하기 · 오래된 책":"조사하기 · 훼손된 책";if(t==="device")return"조사하기 · 문양 석비";if(t==="gate")return this.atLeast("GATE_OPEN")?null:"조사하기 · 잠긴 문";const n=this.game.map.glyphs.get(t);if(n)return!e||n.collected?null:n.checked?"조사하기 · 살펴본 문양 조각":"조사하기 · 바닥의 문양 조각";const s=this.lanterns.get(t);return s?e?this.is("LANTERN_ALIGN")&&s.patternShown&&!s.lit?`석등 돌리기 · ${_u[s.pattern].name} 문양`:s.lit?"조사하기 · 빛나는 석등":"조사하기 · 석등":"조사하기 · 석등":null}async interact(t){if(!this.busy){this.busy=!0;try{t==="book"?await this.interactBook():t==="device"?await this.interactDevice():t==="gate"?await this.interactGate():this.game.map.glyphs.get(t)?await this.interactGlyph(t):this.lanterns.get(t)&&await this.interactLantern(t)}finally{this.busy=!1}}}async interactBook(){const t=this.game;if(!this.home)return this.tornBookSeen?this.say("book_torn_again"):(this.tornBookSeen=!0,this.say("book_torn"));this.atLeast("BOOK_READ")?await t.openModal(()=>t.bookUI.open()):(await this.say("book_first"),await t.openModal(()=>t.bookUI.open()),this.setStage("BOOK_READ"),t.map.book.highlight=0,t.map.device.setState("ready"),t.inventory.show(),t.bus.emit("book:read"),await this.say("book_after_first"))}async interactDevice(){const t=this.game;if(!this.home)return this.say("device_other");if(!this.atLeast("BOOK_READ"))return this.say("device_no_clue");if(this.atLeast("SIGNAL_SENT"))return this.say("device_done");const e=this.found>=3;this.steleSeen||(this.steleSeen=!0,await this.say("device_first"),this.is("BOOK_READ")&&this.setStage(e?"GLYPH_PLACE":"GLYPH_SEARCH"),e||await this.say("device_search")),e&&!this.placeIntroShown&&(this.placeIntroShown=!0,await this.say("device_ready"));const n=await t.openModal(()=>t.deviceUI.open({collected:this.collected,canPlace:e,validate:s=>this.flowerSeq.check(s)}));if(!n){e||await this.say("device_need_more",{found:this.found});return}if(!n.correct){t.map.device.flashWrong(),await this.say("device_wrong");return}t.map.device.setPlaced(n.seq),this.sendSignal()}async interactGlyph(t){const e=this.game,n=e.map.glyphs.get(t);if(!n||n.collected||!this.home)return;const s=Vs[n.key].name;if(!this.atLeast("BOOK_READ"))return this.say("glyph_no_clue");if(!n.correct)return n.checked?this.say("glyph_wrong_again",{name:s}):(n.checked=!0,this.say("glyph_wrong",{name:s}));e.map.glyphs.collect(t),this.collected.push(n.key);const r=e.map.glyphs.focusPoint(t);r.y=.4,e.particles.burst(r,70),e.inventory.add(n.key,!0),e.hud.toast(Vr("glyphGained",this.hero,{name:s}),2400),this.updateObjective(),await this.say("glyph_found",{name:s}),this.found>=3&&(this.atLeast("GLYPH_SEARCH")&&!this.atLeast("GLYPH_PLACE")&&this.setStage("GLYPH_PLACE"),await this.say("glyph_all_found"))}sendSignal(){const t=this.game;this.setStage("SIGNAL_SENT"),t.map.device.setState("sent");const e=t.map.device.focusPoint.clone();e.x+=.4,t.particles.burst(e,120),t.inventory.markPlaced(),t.bus.emit("signal:sent",{order:un.flowerOrder})}onFlowerBloomed(t){const e=Ct.lanterns.find(n=>n.pattern===t);e&&(this.lanterns.showPattern(e.id),this.game.map.lanterns[e.id].showPattern())}async onBloomComplete(){this.setStage("LANTERN_ALIGN"),await this.say("bloom_complete")}async interactLantern(t){const e=this.game;if(!this.home)return this.say("lantern_other");const n=this.lanterns.get(t),s=e.map.lanterns[t];if(!this.atLeast("LANTERN_ALIGN")||!n.patternShown)return this.say("lantern_empty");if(this.atLeast("GATE_FLOWERS_MOVE"))return this.say("lantern_after");if(n.lit)return this.say("lantern_fixed");const r=this.lanterns.rotate(t);s.rotateClockwise(),e.seq.begin(),await e.seq.wait(.45),e.seq.end(),r==="lit"?(s.setLit(!0),e.bus.emit("lantern:lit",{id:t,pattern:n.pattern}),this.updateObjective(),await this.say(`lantern_lit_${n.pattern}`),this.lanterns.allLit&&await this.beginGateSequence()):r==="outOfOrder"?(e.seq.begin(),s.doFlicker(),await e.seq.wait(.8),this.lanterns.revert(t),s.rotateCounterClockwise(),await e.seq.wait(.45),e.seq.end(),await this.say("lantern_out_of_order")):r==="rotated"&&(this.lanterns.consumeHint(t)?await this.say(`lantern_hint_${n.pattern}`):e.hud.toast(Vr("lanternRotated",this.hero),1600))}async beginGateSequence(){const t=this.game;this.setStage("GATE_FLOWERS_MOVE"),t.seq.begin(),await this.say("all_lit");for(const e of Object.values(t.map.lanterns))e.doSurge();for(const e of Object.values(t.map.flowers))e.surge();await t.seq.wait(1.2),t.seq.end(),t.bus.emit("lanterns:allLit")}async onGateCleared(){const t=this.game;t.seq.begin(),await t.player.lookAt(t.map.gate.focusPoint,.8),await t.map.gate.open(t.seq),this.setStage("GATE_OPEN"),t.seq.end(),t.bus.emit("gate:opened"),await this.say("gate_opened")}async interactGate(){if(!this.atLeast("GATE_OPEN"))return this.home?this.lanterns.litCount>0?this.say("gate_scent"):this.say("gate_locked"):this.say("gate_other")}async finish(){const t=this.game;this.atLeast("DEMO_END")||(this.setStage("DEMO_END"),t.ended=!0,t.seq.begin(),t.bus.emit("demo:end"),document.pointerLockElement&&document.exitPointerLock(),await t.ending.fadeToWhite(),t.hud.hide(),t.ending.show())}getSkipScenes(){const t=[{id:"book",label:"책의 단서 확인",done:this.atLeast("BOOK_READ")},{id:"glyphs",label:"문양 조각 3개 수집 완료",done:this.found>=3||this.atLeast("SIGNAL_SENT")},{id:"stele",label:"석비 퍼즐 해결",done:this.atLeast("SIGNAL_SENT")},{id:"lanterns",label:"석등 퍼즐 해결",done:this.atLeast("GATE_FLOWERS_MOVE")},{id:"gate",label:"정원의 문 개방",done:this.atLeast("GATE_OPEN")},{id:"end",label:"제1장 마무리",done:this.atLeast("DEMO_END")}],e=t.findIndex(n=>!n.done);return t.forEach((n,s)=>{n.current=s===e,n.ahead=e>=0&&s>e}),t}getProgressLabel(){switch(this.stage){case"INTRO":return"정원 탐색 — 오래된 책을 찾는 중";case"BOOK_READ":case"GLYPH_SEARCH":return this.found>=3?"문양 조각 3개 수집 완료":`책의 단서 확인 — 문양 조각 수집 중 (${this.found}/3)`;case"GLYPH_PLACE":return"문양 조각 3개 수집 완료 — 석비에 끼우는 중";case"SIGNAL_SENT":case"BLOOMING":return"석비 퍼즐 해결 — 꽃이 피어나는 중";case"LANTERN_ALIGN":return`석비 퍼즐 해결 — 석등 퍼즐 진행 중 (${this.lanterns.litCount}/3)`;case"GATE_FLOWERS_MOVE":return"석등 퍼즐 해결 — 문이 반응하는 중";case"GATE_OPEN":return"정원의 문 개방";default:return"제1장 마무리"}}get skipBlocked(){return this.busy||this.skipping||["SIGNAL_SENT","BLOOMING","GATE_FLOWERS_MOVE","DEMO_END"].includes(this.stage)}waitUntil(t){return new Promise(e=>{const n=()=>t()?e():setTimeout(n,100);n()})}waitIdle(t){const e=this.game;return this.waitUntil(()=>this.atLeast(t)&&!e.dialogue.isOpen&&!e.seq.active&&!e.switcher.transitioning)}glyphTarget(){const t=this.game.map.glyphs,{x:e,z:n}=this.game.player.pos;let s=null,r=1/0;for(const a of t.items.values()){if(!a.correct||a.collected)continue;const c=t.focusPoint(a.id),l=Math.hypot(c.x-e,c.z-n);l<r&&(r=l,s=a)}return s?s.id:Ct.glyphFragments.find(a=>a.key===un.steleGlyphs[0]).id}sceneSpot(t){const e=this.game.map,n=(s,r,o)=>({x:s+(s>=0?-o:o),z:r});switch(t){case"book":{const s=Ct.bookTable;return{x:s.x-1.6,z:s.z,focus:e.book.focusPoint}}case"glyphs":{const s=e.glyphs.focusPoint(this.glyphTarget());return{...n(s.x,s.z,1.4),focus:s}}case"stele":{const s=Ct.flowerDevice;return{x:s.x+2.2,z:s.z,focus:e.device.focusPoint}}case"lanterns":{const s=this.lanterns.nextUnlit()||un.lanternOrder[0],r=this.lanternDef(s);return{...n(r.x,r.z,1.7),focus:e.lanterns[s].focusPoint}}case"gate":{const s=Ct.gate;return{x:s.x,z:s.z+3.5,focus:e.gate.focusPoint}}case"courtyard":default:{const s=Ct.courtyard;return{x:Ct.gate.x,z:s.endTriggerZ+1,focus:{x:Ct.gate.x,y:1.6,z:s.minZ}}}}}safeSpot(t){const e=this.game.collision,n=this.game.player.radius+.1,s=2.8;if(!e.blocked(t.x,t.z,n))return{x:t.x,z:t.z};let r=null;for(let o=.25;o<=3;o+=.25)for(let a=0;a<16;a++){const c=a/16*Math.PI*2,l=t.x+Math.cos(c)*o,h=t.z+Math.sin(c)*o;if(!e.blocked(l,h,n)){if(Math.hypot(l-t.focus.x,h-t.focus.z)<=s)return{x:l,z:h};r||(r={x:l,z:h})}}return r||{x:t.x,z:t.z}}placeAt(t){const e=this.game,n=this.sceneSpot(t),s=this.safeSpot(n);e.player.clearKeys(),e.player.setPosition(s.x,s.z,0),e.player.faceInstant(n.focus)}completeBefore(t){t>0&&!this.atLeast("BOOK_READ")&&this.quietBook(),t>1&&this.found<3&&!this.atLeast("SIGNAL_SENT")&&this.quietGlyphs(),t>2&&!this.atLeast("SIGNAL_SENT")&&this.quietStele(),t>3&&!this.lanterns.allLit&&this.quietLanterns()}quietBook(){const t=this.game;this.setStage("BOOK_READ"),t.map.book.highlight=0,t.map.device.setState("ready"),t.inventory.show(),t.bus.emit("book:read")}quietGlyphs(){const t=this.game;for(const e of t.map.glyphs.items.values())!e.correct||e.collected||(t.map.glyphs.collectInstant(e.id),this.collected.push(e.key),t.inventory.add(e.key,!1));this.steleSeen=!0,this.atLeast("GLYPH_PLACE")||this.setStage("GLYPH_PLACE"),this.updateObjective()}quietStele(){const t=this.game;this.placeIntroShown=!0,t.map.device.setPlaced(un.flowerOrder),this.setStage("SIGNAL_SENT"),t.map.device.setState("sent"),t.inventory.markPlaced();for(const e of un.flowerOrder)t.map.flowers[e].setBloomedInstant(),this.onFlowerBloomed(e);this.setStage("LANTERN_ALIGN")}quietLanterns(){const t=this.game;for(const e of un.lanternOrder){const n=this.lanterns.get(e);if(n.lit)continue;this.lanterns.forceLight(e);const s=t.map.lanterns[e];s.setDirInstant(n.correctDir),s.showPattern(),s.setLit(!0),t.bus.emit("lantern:lit",{id:e,pattern:n.pattern})}this.updateObjective()}async jumpTo(t){const n=["book","glyphs","stele","lanterns","gate","end"].indexOf(t);if(n<0||this.skipping||this.atLeast("DEMO_END"))return;const s=this.game,r=this.getSkipScenes()[n],o=!r.done;this.skipping=!0,this.busy=!0;try{await s.blackout(!0),o&&!s.isHomeWorld()&&(s.switcher.setInstant(s.hero.world),s.applyWorldView()),r.ahead&&this.completeBefore(n);const a=o&&(t==="gate"||t==="end")&&!this.atLeast("GATE_FLOWERS_MOVE");t==="end"&&!a?this.placeAt("courtyard"):this.placeAt(t==="end"?"gate":t),await s.seq.wait(.2),await s.blackout(!1),a&&(await this.beginGateSequence(),await this.waitIdle("GATE_OPEN")),t==="end"&&(a&&(await s.seq.wait(.6),await s.blackout(!0),this.placeAt("courtyard"),await s.seq.wait(.2),await s.blackout(!1)),await s.seq.wait(.8),this.busy=!1,this.skipping=!1,await this.finish())}finally{s.blackout(!1),this.busy=!1,this.skipping=!1}}async devSkip(){const t=this.game;if(!(t.seq.active||this.busy||t.dialogue.isOpen))switch(this.stage){case"INTRO":this.setStage("BOOK_READ"),t.map.book.highlight=0,t.map.device.setState("ready"),t.inventory.show();break;case"BOOK_READ":case"GLYPH_SEARCH":for(const e of t.map.glyphs.items.values())!e.correct||e.collected||(t.map.glyphs.collectInstant(e.id),this.collected.push(e.key),t.inventory.add(e.key,!1));this.steleSeen=!0,this.setStage("GLYPH_PLACE");break;case"GLYPH_PLACE":t.map.device.setPlaced(un.flowerOrder),this.sendSignal();break;case"LANTERN_ALIGN":{const e=this.lanterns.nextUnlit();if(!e)break;this.lanterns.forceLight(e);const n=t.map.lanterns[e];n.setDirInstant(this.lanterns.get(e).correctDir),n.showPattern(),n.setLit(!0),this.updateObjective(),this.lanterns.allLit&&await this.beginGateSequence();break}case"GATE_OPEN":t.player.setPosition(0,-31.5,0);break}}}class _y{constructor(t){this.game=t,t.bus.on("signal:sent",()=>this.bloomSequence()),t.bus.on("lanterns:allLit",()=>this.clearGate())}get homeWorld(){return this.game.hero?this.game.hero.world:"reality"}lines(t){return Yi(t,this.game.heroId,this.game.world.current)}async bloomSequence(){const t=this.game,e=t.seq;e.begin(),await t.dialogue.show(this.lines("signal_sent")),t.bus.emit("dream:bloomStart"),await t.switcher.switchTo("dream"),await e.wait(.5);for(const n of un.flowerOrder){const s=t.map.flowers[n];await t.player.lookAt(s.focusPoint,1.1);const r=s.focusPoint.clone();r.y+=.3,t.particles.burst(r),await s.bloomNow(e,1.6),t.bus.emit("flower:bloomed",{pattern:n}),await e.wait(.7)}await e.wait(.5),await t.switcher.switchTo(this.homeWorld),e.end(),t.bus.emit("dream:bloomComplete")}async clearGate(){const t=this.game,e=t.seq;e.begin(),await t.switcher.switchTo("dream"),await t.player.lookAt(t.map.gate.focusPoint,1.2);const n=t.map.gate.retractVines(e,2.8),s=t.map.gate.focusPoint.clone();s.z+=.6,t.particles.burst(s,200),await t.dialogue.show(this.lines("gate_vines")),await n,await e.wait(.5),await t.switcher.switchTo(this.homeWorld),e.end(),t.bus.emit("dream:gateCleared")}}class vy{constructor(t){this.game=t,this.blend=0,this.transition=null,this.duration=1.1,this.flash=document.getElementById("flash")}get transitioning(){return!!this.transition}toggle(){if(!this.game.canPlayerAct())return;const t=this.game.world.isDream?"reality":"dream";this.switchTo(t).then(()=>{this.game.onPlayerSwitched&&this.game.onPlayerSwitched(t)})}setInstant(t){this.transition&&this.finishNow(),this.apply(t==="dream"?1:0),this.swap(t),this.flash.style.opacity="0"}switchTo(t){this.transition&&this.finishNow();const e=t==="dream"?1:0;return this.game.world.current===t&&this.blend===e?Promise.resolve():(this.flash.classList.toggle("to-reality",t==="reality"),new Promise(n=>{this.transition={from:this.blend,to:e,world:t,p:0,swapped:!1,resolve:n}}))}apply(t){this.blend=t,this.game.variants.setBlend(t),this.game.lighting.setBlend(t)}swap(t){this.game.world.set(t),this.game.variants.setVisibleWorld(t)}finishNow(){const t=this.transition;t&&(this.apply(t.to),this.swap(t.world),this.flash.style.opacity="0",this.transition=null,t.resolve())}update(t){const e=this.transition;e&&(e.p=Math.min(1,e.p+t/this.duration),this.apply(e.from+(e.to-e.from)*Fr(e.p)),this.flash.style.opacity=String(Math.sin(Math.PI*e.p)*.85),!e.swapped&&e.p>=.5&&(e.swapped=!0,this.swap(e.world)),e.p>=1&&(this.flash.style.opacity="0",this.transition=null,e.resolve()))}}class xy{constructor(t,e){this.scene=t,this.area={x:26,z:34,h:9},this.petals=this.makeField(1100,"#ffc4d2",.16,.9),this.dust=this.makeField(500,"#c7ced8",.07,.5),t.add(e.dream(this.petals.points),e.reality(this.dust.points)),this.bursts=[],this.burstTex=Or("rgba(255,235,240,1)","rgba(255,170,190,0)")}makeField(t,e,n,s){const r=new Float32Array(t*3),o=new Float32Array(t);for(let h=0;h<t;h++)r[h*3]=(Math.random()*2-1)*this.area.x,r[h*3+1]=Math.random()*this.area.h,r[h*3+2]=(Math.random()*2-1)*this.area.z-3,o[h]=Math.random()*100;const a=new te;a.setAttribute("position",new Oe(r,3));const c=new Dr({color:e,size:n,map:Or(),transparent:!0,opacity:s,depthWrite:!1,sizeAttenuation:!0}),l=new Ga(a,c);return l.frustumCulled=!1,{points:l,pos:r,seed:o,count:t}}burst(t,e=140){const n=new Float32Array(e*3),s=new Float32Array(e*3);for(let c=0;c<e;c++){n[c*3]=t.x,n[c*3+1]=t.y,n[c*3+2]=t.z;const l=Math.random()*Math.PI*2,h=1+Math.random()*3;s[c*3]=Math.cos(l)*h,s[c*3+1]=1.5+Math.random()*3.5,s[c*3+2]=Math.sin(l)*h}const r=new te;r.setAttribute("position",new Oe(n,3));const o=new Dr({color:"#ffd0dc",size:.22,map:this.burstTex,transparent:!0,opacity:1,depthWrite:!1,blending:In}),a=new Ga(r,o);a.frustumCulled=!1,this.scene.add(a),this.bursts.push({points:a,pos:n,vel:s,life:2.4,max:2.4})}updateField(t,e,n,s,r){const{pos:o,seed:a,count:c}=t;for(let l=0;l<c;l++){const h=a[l];o[l*3]+=Math.sin(n*.7+h)*r*e+.25*r*e,o[l*3+1]-=s*(.6+h%1*.8)*e,o[l*3+2]+=Math.cos(n*.5+h*1.3)*r*e,o[l*3+1]<0&&(o[l*3+1]=this.area.h,o[l*3]=(Math.random()*2-1)*this.area.x,o[l*3+2]=(Math.random()*2-1)*this.area.z-3)}t.points.geometry.attributes.position.needsUpdate=!0}update(t,e){this.petals.points.visible&&this.updateField(this.petals,t,e,.55,.9),this.dust.points.visible&&this.updateField(this.dust,t,e,.12,.25);for(let n=this.bursts.length-1;n>=0;n--){const s=this.bursts[n];s.life-=t;const r=s.pos.length/3;for(let o=0;o<r;o++)s.vel[o*3+1]-=2.2*t,s.vel[o*3]*=.985,s.vel[o*3+2]*=.985,s.pos[o*3]+=s.vel[o*3]*t,s.pos[o*3+1]=Math.max(.05,s.pos[o*3+1]+s.vel[o*3+1]*t),s.pos[o*3+2]+=s.vel[o*3+2]*t;s.points.geometry.attributes.position.needsUpdate=!0,s.points.material.opacity=Math.max(0,s.life/s.max),s.life<=0&&(this.scene.remove(s.points),s.points.geometry.dispose(),s.points.material.dispose(),this.bursts.splice(n,1))}}}class yy{constructor(){this.locks=0,this.tweens=[],this.timers=[]}begin(){this.locks++}end(){this.locks=Math.max(0,this.locks-1)}get active(){return this.locks>0}wait(t){return new Promise(e=>this.timers.push({t,resolve:e}))}tween(t,e){return new Promise(n=>{e(0),this.tweens.push({t:0,duration:t,fn:e,resolve:n})})}update(t){for(let e=this.tweens.length-1;e>=0;e--){const n=this.tweens[e];n.t=Math.min(1,n.t+t/n.duration),n.fn(n.t),n.t>=1&&(this.tweens.splice(e,1),n.resolve())}for(let e=this.timers.length-1;e>=0;e--){const n=this.timers[e];n.t-=t,n.t<=0&&(this.timers.splice(e,1),n.resolve())}}}class My{constructor(){this.root=document.getElementById("confirm-modal"),this.panel=this.root.querySelector(".confirm-panel"),this.portrait=document.getElementById("confirm-portrait"),this.who=document.getElementById("confirm-who"),this.title=document.getElementById("confirm-title"),this.text=document.getElementById("confirm-text"),this.note=document.getElementById("confirm-note"),this.okBtn=document.getElementById("confirm-ok"),this.cancelBtn=document.getElementById("confirm-cancel"),this.resolve=null,this.okBtn.addEventListener("click",()=>this.finish(!0)),this.cancelBtn.addEventListener("click",()=>this.finish(!1)),window.addEventListener("keydown",t=>{this.isOpen&&t.code==="Escape"&&this.finish(!1)})}get isOpen(){return!this.root.classList.contains("hidden")}ask({title:t,text:e,note:n="",ok:s="확인",cancel:r="취소",portrait:o=null,who:a="",theme:c=""}){return this.title.textContent=t,this.text.textContent=e,this.note.textContent=n,this.note.classList.toggle("hidden",!n),this.okBtn.textContent=s,this.cancelBtn.textContent=r,this.who.innerHTML=a,this.who.classList.toggle("hidden",!a),this.portrait.classList.toggle("hidden",!o),this.portrait.style.backgroundImage=o?`url("${o}")`:"",this.panel.dataset.theme=c,this.root.classList.remove("hidden"),this.okBtn.focus({preventScroll:!0}),new Promise(l=>{this.resolve=l})}finish(t){if(!this.isOpen)return;this.root.classList.add("hidden");const e=this.resolve;this.resolve=null,e&&e(t)}}class Sy{constructor(t,e){this.confirm=t,this.onConfirm=e,this.root=document.getElementById("select-screen"),this.root.style.backgroundImage=`url("${xc.title}")`,this.busy=!1;for(const n of this.root.querySelectorAll(".hero-card")){const s=as[n.dataset.hero];if(!s)continue;const r=n.querySelector(".hero-img");r.src=K_[s.name],r.alt=`${s.name} (${s.hanja})`,n.querySelector(".hero-name").innerHTML=`${s.name} <span class="hero-hanja">${s.hanja}</span>`,n.querySelector(".hero-world").textContent=s.worldTitle,n.querySelector(".hero-blurb").textContent=s.blurb;const o=n.querySelector(".hero-start");o&&(o.textContent=`${s.name}${s.josaRo} 시작`),n.addEventListener("click",()=>this.choose(s.id)),n.addEventListener("keydown",a=>{(a.code==="Enter"||a.code==="Space")&&(a.preventDefault(),this.choose(s.id))})}}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}async choose(t){if(this.busy)return;this.busy=!0;const e=as[t];for(const s of this.root.querySelectorAll(".hero-card"))s.classList.toggle("chosen",s.dataset.hero===t);const n=await this.confirm.ask({title:`${e.name}${e.josaRo} 시작하시겠습니까?`,text:"선택한 주인공은 이번 플레이가 끝날 때까지 변경할 수 없습니다.",note:"Q 키로 꿈의 세계와 현실 세계를 오갈 수 있지만, 세계를 바꿔도 주인공은 바뀌지 않습니다. 퍼즐은 선택한 인물의 세계에서만 진행할 수 있습니다.",ok:"시작",cancel:"다시 고르기",portrait:vu[e.name],who:`${e.name} <span class="hero-hanja">${e.hanja}</span> · ${e.worldTitle}`,theme:t});this.busy=!1;for(const s of this.root.querySelectorAll(".hero-card"))s.classList.remove("chosen");n&&this.onConfirm(t)}}const wy=600,by=2200;class Ey{constructor(){this.root=document.getElementById("eyelids")}closeNow(){this.root.classList.remove("opening"),this.root.classList.remove("hidden")}open(){return new Promise(t=>{setTimeout(()=>{this.root.offsetWidth,this.root.classList.add("opening"),setTimeout(()=>{this.root.classList.add("hidden"),this.root.classList.remove("opening"),t()},by+80)},wy)})}}class Ty{constructor(){this.root=document.getElementById("glyph-inventory"),this.slots=[...this.root.querySelectorAll(".inv-slot")],this.label=this.root.querySelector(".inv-count"),this.keys=[],this.updateCount()}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}updateCount(){this.label&&(this.label.textContent=`${this.keys.length} / 3`)}add(t,e=!0){if(this.keys.length>=this.slots.length)return;const n=this.slots[this.keys.length];this.keys.push(t),this.show();const s=()=>{n.innerHTML=`<img src="${Br(t)}" alt="${Vs[t].name} 문양" /><span>${Vs[t].name}</span>`,n.classList.add("filled"),n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop"),this.updateCount()};if(!e||typeof document.body.animate!="function"){s();return}const r=document.createElement("img");r.className="glyph-fly",r.src=Br(t),document.getElementById("app").appendChild(r);const o=n.getBoundingClientRect(),a=120,c=window.innerWidth/2-a/2,l=window.innerHeight/2-a/2,h=o.left+o.width/2-a/2,u=o.top+o.height/2-a/2,d=Math.max(.2,o.width/a),f=r.animate([{transform:`translate(${c}px, ${l+40}px) scale(0.3)`,opacity:0},{transform:`translate(${c}px, ${l}px) scale(1.1)`,opacity:1,offset:.3},{transform:`translate(${c}px, ${l}px) scale(1)`,opacity:1,offset:.55},{transform:`translate(${h}px, ${u}px) scale(${d})`,opacity:.9}],{duration:1300,easing:"cubic-bezier(.45,0,.25,1)",fill:"forwards"});f.onfinish=()=>{r.remove(),s()}}markPlaced(){this.root.classList.add("placed"),setTimeout(()=>this.hide(),2600)}}class Ay{constructor(t){this.confirm=t,this.root=document.getElementById("skip-menu"),this.list=document.getElementById("skip-list"),this.current=document.getElementById("skip-current"),this.resolve=null,this.confirming=!1,document.getElementById("skip-close").addEventListener("click",()=>this.close())}get isOpen(){return!this.root.classList.contains("hidden")}open(t){return this.current.textContent=t.getProgressLabel(),this.list.innerHTML="",t.getSkipScenes().forEach((e,n)=>{const s=document.createElement("li"),r=document.createElement("button");r.type="button",r.className="skip-item";const o=e.done?"완료 · 장소로 이동":e.current?"진행 중 · 장소로 이동":"건너뛰기";r.innerHTML=`<span class="skip-num">${n+1}</span><span class="skip-label">${e.label}</span><span class="skip-tag">${o}</span>`,e.done&&r.classList.add("done"),e.current&&r.classList.add("current"),r.addEventListener("click",()=>this.choose(e)),s.appendChild(r),this.list.appendChild(s)}),this.root.classList.remove("hidden"),new Promise(e=>{this.resolve=e})}async choose(t){if(this.confirming)return;if(!t.ahead&&t.id!=="end"){this.finish(t.id);return}this.confirming=!0;const e=await this.confirm.ask({title:`「${t.label}」 장면으로 건너뛸까요?`,text:t.ahead?"선택한 장면까지의 퍼즐 진행이 완료됩니다. 계속하시겠습니까?":"정원의 문 안쪽으로 이동해 제1장의 엔딩을 감상합니다. 계속하시겠습니까?",ok:"건너뛰기",cancel:"취소"});this.confirming=!1,e&&this.finish(t.id)}close(){this.confirming||this.finish(null)}finish(t){if(!this.isOpen)return;this.root.classList.add("hidden");const e=this.resolve;this.resolve=null,e&&e(t)}}const Qo="./",wr={dream:[`${Qo}audio/duyeorang-dream.mp3`,`${Qo}audio/duyeonang-dream.mp3`],reality:[`${Qo}audio/yumongmae-reality.mp3`]},Cy=2.5,Ry=1.2,Py=2.5,Hu="moranjeong.settings.audio";function Ly(){const i={musicOn:!0,musicVolume:70};try{const t=JSON.parse(window.localStorage.getItem(Hu)||"null");if(!t)return i;const e=Number(t.musicVolume);return{musicOn:t.musicOn!==!1,musicVolume:Number.isFinite(e)?Math.max(0,Math.min(100,Math.round(e))):i.musicVolume}}catch{return i}}function Th(i){try{window.localStorage.setItem(Hu,JSON.stringify(i))}catch{}}const Iy=i=>(i/100)**2;class Dy{constructor(){this.settings=Ly(),this.ctx=null,this.master=null,this.tracks={},this.world=null,this.started=!1,this.raw={},this.prefetch=Promise.all(Object.keys(wr).map(t=>this.fetchTrack(t)))}get musicOn(){return this.settings.musicOn}get volume(){return this.settings.musicVolume}async fetchTrack(t){for(const e of wr[t])try{const n=await fetch(e);if(!n.ok)continue;this.raw[t]=await n.arrayBuffer();return}catch{}console.warn(`[배경음악] ${t} 음악 파일을 찾지 못했습니다.`,wr[t])}start(t){if(this.world=t,this.started)return;this.started=!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination);const n=()=>{this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})};n(),window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),this.load()}async load(){await this.prefetch;const t=this.ctx;await Promise.all(Object.keys(wr).map(async n=>{if(this.raw[n])try{const s=await t.decodeAudioData(this.raw[n]);this.raw[n]=null,this.makeTrack(n,s)}catch(s){console.warn(`[배경음악] ${n} 음악을 해석하지 못했습니다.`,s)}}));const e=t.currentTime;for(const[n,s]of Object.entries(this.tracks))s.gain.gain.setValueAtTime(n===this.world?1:0,e);this.applyMaster(Py)}makeTrack(t,e){const n=this.ctx,s=n.createGain();s.gain.value=0,s.connect(this.master);const r=n.createBufferSource();r.buffer=e,r.loop=!0;const{start:o,end:a}=Uy(e);r.loopStart=o,r.loopEnd=a,r.connect(s),r.start(0,o),this.tracks[t]={gain:s,source:r}}setWorld(t){if(!this.started||t===this.world||(this.world=t,!this.ctx))return;const e=this.ctx.currentTime;for(const[n,s]of Object.entries(this.tracks)){const r=s.gain.gain,o=r.value;r.cancelScheduledValues(e),r.setValueAtTime(o,e),r.linearRampToValueAtTime(n===t?1:0,e+Cy*Math.max(.35,n===t?1-o:o))}}setMusicOn(t){this.settings.musicOn=!!t,Th(this.settings),this.applyMaster(Ry)}setVolume(t){this.settings.musicVolume=Math.max(0,Math.min(100,Math.round(t))),Th(this.settings),this.applyMaster(.08)}applyMaster(t){if(!this.master)return;const e=this.master.gain,n=this.ctx.currentTime,s=this.settings.musicOn?Iy(this.settings.musicVolume):0;e.cancelScheduledValues(n),e.setValueAtTime(e.value,n),e.linearRampToValueAtTime(s,n+t)}}function Uy(i){const t=i.getChannelData(0),e=8e-4,n=Math.floor(i.sampleRate*.5);let s=0;for(;s<n&&Math.abs(t[s])<e;)s++;let r=t.length-1;for(;t.length-1-r<n&&r>s&&Math.abs(t[r])<e;)r--;return{start:s/i.sampleRate,end:(r+1)/i.sampleRate}}class Ny{constructor(t){this.bgm=t,this.root=document.getElementById("music-settings"),this.toggle=document.getElementById("music-toggle"),this.slider=document.getElementById("music-volume"),this.value=document.getElementById("music-volume-value");for(const e of["click","pointerdown","mousedown"])this.root.addEventListener(e,n=>n.stopPropagation());this.toggle.addEventListener("click",()=>{this.bgm.setMusicOn(!this.bgm.musicOn),this.toggle.blur(),this.render()}),this.slider.addEventListener("input",()=>{this.bgm.setVolume(Number(this.slider.value)),this.render()}),this.slider.addEventListener("change",()=>this.slider.blur()),this.render()}render(){const t=this.bgm.musicOn;this.toggle.textContent=t?"켜짐":"꺼짐",this.toggle.setAttribute("aria-pressed",String(t)),this.toggle.classList.toggle("off",!t),this.slider.value=String(this.bgm.volume),this.slider.style.setProperty("--fill",`${this.bgm.volume}%`),this.value.textContent=`${this.bgm.volume}%`,this.root.classList.toggle("muted-state",!t)}}class Oy{constructor(t){this.canvas=t,this.bus=new Y_,this.world=new $_(this.bus),this.seq=new yy,this.started=!1,this.ended=!1,this.modalOpen=!1,this.pointerLocked=!1,this.time=0,this.devPanel=null,this.heroId=null,this.seenOtherWorld=!1,this.seenHomeReturn=!1,this.placesSeen=new Set,this.placeTimer=0}get hero(){return this.heroId?as[this.heroId]:null}isHomeWorld(){const t=this.hero;return!t||this.world.current===t.world}async init(){this.bgm=new Dy,this.musicSettings=new Ny(this.bgm),this.confirm=new My,this.charSelect=new Sy(this.confirm,t=>{ey(t),this.start(t)}),this.eyes=new Ey,this.startScreen=new ny({onBegin:()=>this.openCharacterSelect(),onContinue:t=>this.start(t),onNewGame:()=>{ja(),this.openCharacterSelect()}});try{await this.setup(),this.startScreen.setReady(ty())}catch(t){console.error("[게임 초기화 오류]",t),this.startScreen.setError("오류가 발생했습니다. F12 → Console 탭을 확인해 주세요.")}}async setup(){this.renderer=new a_({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ch,this.renderer.toneMapping=Rh,this.scene=new iu,this.camera=new Je(70,window.innerWidth/window.innerHeight,.05,400),this.scene.add(this.camera),this.variants=new fv,this.lighting=new gv(this.scene,this.renderer,this.variants);const t=Ct.garden;this.collision=new qx({minX:t.minX,maxX:t.maxX,minZ:Ct.courtyard.minZ,maxZ:t.maxZ}),this.interaction=new Zx(this.camera);const e=await Q_();this.map=new Xx({scene:this.scene,V:this.variants,collision:this.collision,interaction:this.interaction,textures:e}),this.particles=new xy(this.scene,this.variants),this.variants.setBlend(0),this.variants.setVisibleWorld("reality"),this.player=new Yx(this.camera,this.collision);const n=Ct.start;this.player.setPosition(n.x,n.z,n.yaw),this.hud=new $x,this.dialogue=new jx,this.bookUI=new Kx,this.deviceUI=new Qx,this.deviceUI.onPress=s=>this.map.device.flashSlot(s),this.inventory=new Ty,this.skipMenu=new Ay(this.confirm),this.pause=new iy(()=>this.requestLock(),()=>this.askNewGame()),this.ending=new sy,this.switcher=new vy(this),this.puzzle=new gy(this),this.duliniang=new _y(this),this.bus.on("world:changed",()=>this.applyWorldView()),this.applyWorldView(),this.puzzle.updateObjective(),this.bindInput(),this.clock=new q_,this.renderer.setAnimationLoop(()=>this.loop())}canLook(){return this.started&&!this.ended&&!this.dialogue.isOpen&&!this.modalOpen&&!this.seq.active&&!this.puzzle.skipping}canMove(){return this.canLook()&&this.pointerLocked}canPlayerAct(){return this.canMove()&&!this.switcher.transitioning&&!this.puzzle.skipping}applyWorldView(){const t=this.isHomeWorld();this.hud.setWorld(this.world.current,this.hero?t:null),this.map.setHomeView(t)}async onPlayerSwitched(t){if(!this.hero||this.ended)return;const e=t===this.hero.world;e||this.hud.toast(Vr("otherWorld",this.heroId),3200),!(this.dialogue.isOpen||this.seq.active||this.modalOpen)&&(!e&&!this.seenOtherWorld?(this.seenOtherWorld=!0,await this.dialogue.show(Yi("world_first_other",this.heroId,t))):e&&this.seenOtherWorld&&!this.seenHomeReturn&&(this.seenHomeReturn=!0,await this.dialogue.show(Yi("world_first_home",this.heroId,t))))}checkPlaces(t){if(this.placeTimer-=t,this.placeTimer>0||!this.hero||!this.canPlayerAct()||this.puzzle.busy)return;this.placeTimer=.3;const{x:e,z:n}=this.player.pos;for(const s of Ct.places){if(this.placesSeen.has(s.id)||!(s.circle?Math.hypot(e-s.circle.x,n-s.circle.z)<s.circle.r:e>s.box.minX&&e<s.box.maxX&&n>s.box.minZ&&n<s.box.maxZ))continue;this.placesSeen.add(s.id);const o=Yi(`place_${s.id}`,this.heroId,this.world.current);o.length&&this.dialogue.show(o);return}}openCharacterSelect(){this.startScreen.hide(),this.charSelect.show()}async askNewGame(){await this.confirm.ask({title:"처음부터 다시 시작하시겠습니까?",text:"지금까지의 진행과 선택한 인연이 모두 사라지고, 인연 선택 화면으로 돌아갑니다.",ok:"처음부터 다시",cancel:"계속 탐험하기"})&&(ja(),window.location.reload())}start(t){this.started||!as[t]||(this.started=!0,this.heroId=t,document.body.dataset.hero=t,this.eyes.closeNow(),this.startScreen.hide(),this.charSelect.hide(),this.switcher.setInstant(this.hero.world),this.applyWorldView(),this.puzzle.updateObjective(),this.bgm.start(this.hero.world),this.hud.show(),this.requestLock(),this.seq.begin(),(async()=>(await this.eyes.open(),this.hud.showChapterCard(),await this.dialogue.show(Yi("intro",t,this.world.current)),this.seq.end(),this.hud.toast(Vr("qHint",t),5e3)))())}requestLock(){if(!(!this.started||this.ended||this.modalOpen)&&document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}async openModal(t){this.modalOpen=!0,this.player.clearKeys(),document.pointerLockElement&&document.exitPointerLock();try{return await t()}finally{this.modalOpen=!1,this.requestLock()}}async toggleSkipMenu(){if(this.confirm.isOpen)return;if(this.skipMenu.isOpen){this.skipMenu.close();return}if(!this.started||this.ended)return;if(this.modalOpen||this.dialogue.isOpen||this.seq.active||this.switcher.transitioning||this.puzzle.skipBlocked){this.hud.toast("지금은 장면 건너뛰기를 열 수 없습니다. 잠시 후 다시 시도해 주세요.",2600);return}const e=await this.openModal(()=>this.skipMenu.open(this.puzzle));e&&!this.ended&&await this.puzzle.jumpTo(e)}blackout(t){const e=document.getElementById("scene-fade"),n=t?"1":"0";return e.style.opacity===n||!t&&!e.style.opacity?Promise.resolve():(e.style.opacity=n,new Promise(s=>setTimeout(s,380)))}tryInteract(){if(!this.canPlayerAct())return;const t=this.interaction.current;t&&this.puzzle.interact(t)}bindInput(){document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.pointerLocked||this.player.clearKeys()}),document.addEventListener("mousemove",t=>{this.pointerLocked&&this.canLook()&&this.player.look(t.movementX,t.movementY)}),document.addEventListener("mousedown",t=>{if(!this.started||this.ended)return;const e=t.target===this.canvas,n=this.dialogue.root.contains(t.target);!e&&!n||(this.dialogue.isOpen&&this.dialogue.advance(),!this.pointerLocked&&!this.modalOpen&&this.requestLock())}),window.addEventListener("keydown",t=>{if(t.code==="F10"){this.devPanel&&(t.preventDefault(),this.devPanel.toggle());return}if(t.code==="F9"){t.preventDefault(),t.repeat||this.toggleSkipMenu();return}if(this.skipMenu.isOpen){t.code==="Escape"&&!this.confirm.isOpen&&this.skipMenu.close();return}if(!(t.target&&t.target.id==="music-volume")&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),!(!this.started||this.ended))){if(this.bookUI.isOpen){t.repeat||this.bookUI.handleKey(t.code);return}if(this.deviceUI.isOpen){t.repeat||this.deviceUI.handleKey(t.code);return}if(this.dialogue.isOpen){!t.repeat&&(t.code==="KeyE"||t.code==="Space"||t.code==="Enter")&&this.dialogue.advance();return}this.player.keyDown(t.code),!t.repeat&&(t.code==="KeyE"?this.tryInteract():t.code==="KeyQ"&&this.switcher.toggle())}}),window.addEventListener("keyup",t=>this.player.keyUp(t.code)),window.addEventListener("blur",()=>this.player.clearKeys()),window.addEventListener("resize",()=>this.onResize())}onResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}loop(){const t=Math.min(this.clock.getDelta(),.05);this.time+=t,this.seq.update(t),this.switcher.update(t),this.bgm.setWorld(this.switcher.transition?this.switcher.transition.world:this.world.current),this.player.update(t,this.canMove()),this.checkPlaces(t);const e=this.interaction.update(this.canPlayerAct());this.hud.setPrompt(e?this.puzzle.getPrompt(e):null),this.dialogue.update(t),this.map.update(t,this.switcher.blend),this.particles.update(t,this.time),this.puzzle.is("GATE_OPEN")&&this.player.pos.z<Ct.courtyard.endTriggerZ&&this.puzzle.finish(),this.pause.setVisible(this.started&&!this.ended&&!this.pointerLocked&&!this.modalOpen&&!this.dialogue.isOpen&&!this.seq.active),this.devPanel&&this.devPanel.update(),this.renderer.render(this.scene,this.camera)}}const Fy=new Oy(document.getElementById("game-canvas"));Fy.init();
