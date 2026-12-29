(()=>{var xt=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(i){throw t=[i],i}};var rf=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function of(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function lf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Xs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ed(){let r=Xs("canvas");return r.style.display="block",r}function Tc(...r){let e="THREE."+r.shift();os?os("log",e,...r):console.log(e,...r)}function bd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qe(...r){r=bd(r);let e="THREE."+r.shift();if(os)os("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){r=bd(r);let e="THREE."+r.shift();if(os)os("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function _i(...r){let e=r.join(" ");e in ah||(ah[e]=!0,qe(...r))}function Td(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ts(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[r&255]+$t[r>>8&255]+$t[r>>16&255]+$t[r>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function cf(r,e){return(r%e+e)%e}function Sl(r,e,t){return(1-t)*r+t*e}function Ya(r){return Math.pow(2,Math.floor(Math.log2(r)))}function wc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function df(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function uf(){let r={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?Ws:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Vs]:{primaries:e,whitePoint:i,transfer:Ws,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),r}function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Tl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}function Il(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Fl(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){An.fromArray(r,s);let a=n.x*Math.abs(An.x)+n.y*Math.abs(An.y)+n.z*Math.abs(An.z),l=e.dot(An),c=t.dot(An),h=i.dot(An);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Cf(r,e,t,i,n,s,o,a){let l;if(e.side===ii?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,e.side===gn,a),l===null)return null;fo.copy(a),fo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:r}}function po(r,e,t,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,ro),r.getVertexAttribute("position",l,oo),r.getVertexAttribute("position",c,ao);let h=Cf(r,e,t,i,ro,oo,ao,bh);if(h){let d=new R;Ks.getBarycoord(bh,ro,oo,ao,d),n&&(r.getVertexAttribute("uv",a,lo),r.getVertexAttribute("uv",l,co),r.getVertexAttribute("uv",c,ho),h.uv=new ue().addScaledVector(lo,d.x).addScaledVector(co,d.y).addScaledVector(ho,d.z)),s&&(r.getVertexAttribute("uv1",a,lo),r.getVertexAttribute("uv1",l,co),r.getVertexAttribute("uv1",c,ho),h.uv1=new ue().addScaledVector(lo,d.x).addScaledVector(co,d.y).addScaledVector(ho,d.z)),o&&(r.getVertexAttribute("normal",a,Mh),r.getVertexAttribute("normal",l,Sh),r.getVertexAttribute("normal",c,Eh),h.normal=new R().addScaledVector(Mh,d.x).addScaledVector(Sh,d.y).addScaledVector(Eh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Ks.getNormal(ro,oo,ao,u.normal),h.face=u,h.barycoord=d}return h}function Ch(r,e,t,i,n,s,o){let a=jl.distanceSqToPoint(r);if(a<t){let l=new R;jl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ac(){let r=0,e=0,t=0,i=0;function n(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,n(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+i*a}}}function Lh(r,e,t,i,n){let s=(i-e)*.5,o=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*r+t}function Lf(r,e){let t=1-r;return t*t*e}function Df(r,e){return 2*(1-r)*r*e}function Nf(r,e){return r*r*e}function zs(r,e,t,i){return Lf(r,e)+Df(r,t)+Nf(r,i)}function Of(r,e){let t=1-r;return t*t*t*e}function Bf(r,e){let t=1-r;return 3*t*t*r*e}function Uf(r,e){return 3*(1-r)*r*r*e}function Ff(r,e){return r*r*r*e}function Hs(r,e,t,i,n){return Of(r,e)+Bf(r,t)+Uf(r,i)+Ff(r,n)}function kf(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Rd(r,0,n,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Wf(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let h=a,d=l;for(let u=t;u<n;u+=t){let f=r[u],p=r[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return dr(s,o,t,a,l,c,0),o}function Rd(r,e,t,i,n){let s;if(n===tp(r,e,t,i)>0)for(let o=e;o<t;o+=i)s=Dh(o/i|0,r[o],r[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Dh(o/i|0,r[o],r[o+1],s);return s&&ms(s,s.next)&&(fr(s),s=s.next),s}function Dn(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(ms(t,t.next)||Tt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dr(r,e,t,i,n,s,o){if(!r)return;!o&&s&&Kf(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Hf(r,i,n,s):zf(r)){e.push(l.i,r.i,c.i),fr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Gf(Dn(r),e),dr(r,e,t,i,n,s,2)):o===2&&Vf(r,e,t,i,n,s):dr(Dn(r),e,t,i,n,s,1);break}}}function zf(r){let e=r.prev,t=r,i=r.next;if(Tt(e,t,i)>=0)return!1;let n=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(n,s,o),d=Math.min(a,l,c),u=Math.max(n,s,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ks(n,a,s,l,o,c,p.x,p.y)&&Tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hf(r,e,t,i){let n=r.prev,s=r,o=r.next;if(Tt(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,d=s.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),_=Math.max(a,l,c),m=Math.max(h,d,u),g=Ql(f,p,e,t,i),v=Ql(_,m,e,t,i),T=r.prevZ,x=r.nextZ;for(;T&&T.z>=g&&x&&x.z<=v;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==n&&T!==o&&ks(a,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==n&&x!==o&&ks(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==n&&T!==o&&ks(a,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==n&&x!==o&&ks(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Gf(r,e){let t=r;do{let i=t.prev,n=t.next.next;!ms(i,n)&&Id(i,t,t.next,n)&&ur(i,n)&&ur(n,i)&&(e.push(i.i,t.i,n.i),fr(t),fr(t.next),t=r=n),t=t.next}while(t!==r);return Dn(t)}function Vf(r,e,t,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jf(o,a)){let l=Pd(o,a);o=Dn(o,o.next),l=Dn(l,l.next),dr(o,e,t,i,n,s,0),dr(l,e,t,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function Wf(r,e,t,i){let n=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:r.length,c=Rd(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Jf(c))}n.sort(Xf);for(let s=0;s<n.length;s++)t=Yf(n[s],t);return t}function Xf(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function Yf(r,e){let t=qf(r,e);if(!t)return e;let i=Pd(t,r);return Dn(i,i.next),Dn(t,t.next)}function qf(r,e){let t=e,i=r.x,n=r.y,s=-1/0,o;if(ms(r,t))return t;do{if(ms(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let d=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cd(n<c?i:s,n,l,c,n<c?s:i,n,t.x,t.y)){let d=Math.abs(n-t.y)/(i-t.x);ur(t,r)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&$f(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function $f(r,e){return Tt(r.prev,r,e.prev)<0&&Tt(e.next,r,r.next)<0}function Kf(r,e,t,i){let n=r;do n.z===0&&(n.z=Ql(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Zf(n)}function Zf(r){let e,t=1;do{let i=r,n;r=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,t*=2}while(e>1);return r}function Ql(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Jf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cd(r,e,t,i,n,s,o,a){return(n-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(n-o)*(i-a)}function ks(r,e,t,i,n,s,o,a){return!(r===o&&e===a)&&Cd(r,e,t,i,n,s,o,a)}function jf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Qf(r,e)&&(ur(r,e)&&ur(e,r)&&ep(r,e)&&(Tt(r.prev,r,e.prev)||Tt(r,e.prev,e))||ms(r,e)&&Tt(r.prev,r,r.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ms(r,e){return r.x===e.x&&r.y===e.y}function Id(r,e,t,i){let n=vo(Tt(r,e,t)),s=vo(Tt(r,e,i)),o=vo(Tt(t,i,r)),a=vo(Tt(t,i,e));return!!(n!==s&&o!==a||n===0&&xo(r,t,e)||s===0&&xo(r,i,e)||o===0&&xo(t,r,i)||a===0&&xo(t,e,i))}function xo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function vo(r){return r>0?1:r<0?-1:0}function Qf(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Id(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ur(r,e){return Tt(r.prev,r,r.next)<0?Tt(r,e,r.next)>=0&&Tt(r,r.prev,e)>=0:Tt(r,e,r.prev)<0||Tt(r,r.next,e)<0}function ep(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Pd(r,e){let t=ec(r.i,r.x,r.y),i=ec(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dh(r,e,t,i){let n=ec(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function fr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ec(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(r,e,t,i){let n=0;for(let s=e,o=t-i;s<t;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}function Nh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Oh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}function np(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function kn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Bh(n))n.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Bh(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Jt(r){let e={};for(let t=0;t<r.length;t++){let i=kn(r[t]);for(let n in i)e[n]=i[n]}return e}function Bh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function sp(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Rc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}function es(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Ld(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function ap(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function lp(r,e,t,i,n){let s=(r-e)/(n-e);for(let o=0;o<8;o++){let a=Ld(s,e,t,i,n)-r;if(Math.abs(a)<1e-10)break;let l=ap(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Uh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Fh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}function cp(){this._document.hidden===!1&&this.reset()}function Wh(r,e){return r.distance-e.distance}function rc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)rc(s[o],e,t,!0)}}function Pc(r,e,t,i){let n=_p(i);switch(t){case xc:return r*e;case da:return r*e/n.components*n.byteLength;case ua:return r*e/n.components*n.byteLength;case _n:return r*e*2/n.components*n.byteLength;case fa:return r*e*2/n.components*n.byteLength;case vc:return r*e*3/n.components*n.byteLength;case Ii:return r*e*4/n.components*n.byteLength;case pa:return r*e*4/n.components*n.byteLength;case Dr:case Nr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ga:case _a:return Math.max(r,16)*Math.max(e,8)/4;case ma:case ya:return Math.max(r,8)*Math.max(e,8)/2;case xa:case va:case Sa:case Ea:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Ur:case ba:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Na:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ka:case za:case Ha:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ga:case Va:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Fr:case Wa:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _p(r){switch(r){case ri:case mc:return{byteLength:1,components:1};case bs:case gc:case Wt:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case Ci:case la:case pi:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Xh,ac,Yh,br,oa,Ss,gn,ii,ni,tn,Es,fi,lc,cc,qh,On,$h,Kh,Zh,Jh,jh,Qh,ed,td,hc,dc,id,nd,sd,rd,od,ad,ld,cd,hd,Ao,Ro,Co,ss,Io,Po,Lo,Do,uc,dd,ud,zi,Tr,wr,Ar,Bn,Rr,Cr,Ir,fc,nn,yn,Pr,Lr,Pn,Bi,No,wt,aa,pc,Qt,fd,Un,ri,mc,gc,bs,la,Ci,pi,Wt,ca,ha,Fn,yc,_c,xc,vc,Ii,Ui,Hi,da,ua,_n,fa,pa,Dr,Nr,Or,Br,ma,ga,ya,_a,xa,va,Ma,Sa,Ea,Ur,ba,Ta,wa,Aa,Ra,Ca,Ia,Pa,La,Da,Na,Oa,Ba,Ua,Fa,ka,za,Ha,Ga,Va,Fr,Wa,Gs,Oo,To,$l,Kl,Zl,Jl,pd,Xa,md,Pi,Bt,Vs,Ws,pt,wo,gd,yd,_d,xd,Mc,vd,Md,Sc,Ec,Sd,bc,yi,rs,af,ah,os,wd,Fi,$t,Ml,Bo,ue,xi,R,El,lh,Je,bl,ch,hh,lt,Vn,Uo,ff,as,pf,wl,ei,St,Fo,Ut,Ys,ko,gt,Wn,Si,mf,gf,an,$r,li,dh,uh,Ai,ls,yf,fh,Xn,Yi,Kr,Ds,_f,xf,ph,mh,gh,yh,vf,Yn,Al,Rl,Cl,Ft,st,Mf,cs,Ad,Ei,Tn,Ge,Kt,qs,$s,bi,qi,Pl,$i,qn,$n,_h,Ll,Dl,Nl,Ol,Bl,Ul,Ks,ki,Ki,Ti,Zr,Kn,Zn,Jn,ln,cn,wn,Ns,Jr,jr,An,Sf,Nt,Qr,Ef,Vt,Zs,Js,ct,bf,Os,kl,ji,Tf,gi,zl,jn,ci,Bs,Ni,eo,to,At,Hl,wf,Af,wi,Rf,Qi,Zi,Gl,io,no,hs,hi,xh,Rn,so,vh,ro,oo,ao,Mh,Sh,Eh,lo,co,ho,Vl,uo,bh,fo,N,js,Qs,Qn,Th,mo,wh,If,Us,Fs,ds,Cn,Pf,go,dn,Ah,zo,un,Rh,jl,yo,_o,Ln,er,Ri,en,tr,ir,Ae,nr,Xe,sr,Ho,di,us,Go,Ih,Ph,Wl,Xl,Yl,fs,rr,Vo,or,Wo,ar,lr,cr,Xo,Yo,hr,ps,tc,In,pr,ip,mr,ti,gs,It,Pt,gr,sn,rp,op,Gt,ys,$e,_s,qo,$o,fn,Ko,Zo,Jo,jo,ui,pn,Qo,ea,ta,yr,mn,ia,na,Dd,sa,xs,_r,ql,kh,zh,xr,So,Eo,Oi,vr,hn,Hh,Gh,Zt,ic,vs,Nn,nc,Mr,ts,is,Ms,ra,Sr,Cc,hp,Ic,dp,up,fp,pp,mp,gp,yp,bo,sc,bt,g_,Vh,Er,oc,Lc=xt(()=>{Xh=0,ac=1,Yh=2,br=1,oa=2,Ss=3,gn=0,ii=1,ni=2,tn=0,Es=1,fi=2,lc=3,cc=4,qh=5,On=100,$h=101,Kh=102,Zh=103,Jh=104,jh=200,Qh=201,ed=202,td=203,hc=204,dc=205,id=206,nd=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,Ao=0,Ro=1,Co=2,ss=3,Io=4,Po=5,Lo=6,Do=7,uc=0,dd=1,ud=2,zi=0,Tr=1,wr=2,Ar=3,Bn=4,Rr=5,Cr=6,Ir=7,fc=300,nn=301,yn=302,Pr=303,Lr=304,Pn=1e3,Bi=1001,No=1002,wt=1003,aa=1004,pc=1005,Qt=1006,fd=1007,Un=1008,ri=1009,mc=1010,gc=1011,bs=1012,la=1013,Ci=1014,pi=1015,Wt=1016,ca=1017,ha=1018,Fn=1020,yc=35902,_c=35899,xc=1021,vc=1022,Ii=1023,Ui=1026,Hi=1027,da=1028,ua=1029,_n=1030,fa=1031,pa=1033,Dr=33776,Nr=33777,Or=33778,Br=33779,ma=35840,ga=35841,ya=35842,_a=35843,xa=36196,va=37492,Ma=37496,Sa=37488,Ea=37489,Ur=37490,ba=37491,Ta=37808,wa=37809,Aa=37810,Ra=37811,Ca=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Na=37817,Oa=37818,Ba=37819,Ua=37820,Fa=37821,ka=36492,za=36494,Ha=36495,Ga=36283,Va=36284,Fr=36285,Wa=36286,Gs=2300,Oo=2301,To=2302,$l=2303,Kl=2400,Zl=2401,Jl=2402,pd=3200,Xa=0,md=1,Pi="",Bt="srgb",Vs="srgb-linear",Ws="linear",pt="srgb",wo=7680,gd=519,yd=512,_d=513,xd=514,Mc=515,vd=516,Md=517,Sc=518,Ec=519,Sd=35044,bc="300 es",yi=2e3,rs=2001;af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(af.Float16Array=Float16Array);ah={},os=null;wd={[Ao]:Ao,[Co]:Lo,[Io]:Io,[ss]:Po,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Po]:ss},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=Math.PI/180,Bo=180/Math.PI;ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-s*n),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new R,lh=new xi,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=n[0],m=n[3],g=n[6],v=n[1],T=n[4],x=n[7],w=n[2],E=n[5],y=n[8];return s[0]=o*_+a*v+l*w,s[3]=o*m+a*T+l*E,s[6]=o*g+a*x+l*y,s[1]=c*_+h*v+d*w,s[4]=c*m+h*T+d*E,s[7]=c*g+h*x+d*y,s[2]=u*_+f*v+p*w,s[5]=u*m+f*T+p*E,s[8]=u*g+f*x+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,p=t*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(a*i-n*o)*_,e[3]=u*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Je,ch=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt=uf();Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vn===void 0&&(Vn=Xs("canvas")),Vn.width=e.width,Vn.height=e.height;let n=Vn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Vn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ji(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ff=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Tl(n[o].image)):s.push(Tl(n[o]))}else s=Tl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};pf=0,wl=new R,ei=class r extends Fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Bi,n=Bi,s=Qt,o=Un,a=Ii,l=ri,c=r.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ts(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=fc;ei.DEFAULT_ANISOTROPY=1;St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(f+1)/2,w=(g+1)/2,E=(h+u)/4,y=(d+_)/4,S=(p+m)/4;return T>x&&T>w?T<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(T),n=E/i,s=y/i):x>w?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=E/n,s=S/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=y/s,n=S/s),this.set(i,n,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ei({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new as(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Fo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ys=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ko=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,s,o,a,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,h,d,u,f,p,_,m)}set(e,t,i,n,s,o,a,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Wn.setFromMatrixColumn(e,0).length(),s=1/Wn.setFromMatrixColumn(e,1).length(),o=1/Wn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,i){let n=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),an.crossVectors(i,li),an.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),an.crossVectors(i,li)),an.normalize(),$r.crossVectors(li,an),n[0]=an.x,n[4]=$r.x,n[8]=li.x,n[1]=an.y,n[5]=$r.y,n[9]=li.y,n[2]=an.z,n[6]=$r.z,n[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],T=i[7],x=i[11],w=i[15],E=n[0],y=n[4],S=n[8],I=n[12],A=n[1],L=n[5],F=n[9],D=n[13],k=n[2],z=n[6],K=n[10],G=n[14],ne=n[3],H=n[7],$=n[11],j=n[15];return s[0]=o*E+a*A+l*k+c*ne,s[4]=o*y+a*L+l*z+c*H,s[8]=o*S+a*F+l*K+c*$,s[12]=o*I+a*D+l*G+c*j,s[1]=h*E+d*A+u*k+f*ne,s[5]=h*y+d*L+u*z+f*H,s[9]=h*S+d*F+u*K+f*$,s[13]=h*I+d*D+u*G+f*j,s[2]=p*E+_*A+m*k+g*ne,s[6]=p*y+_*L+m*z+g*H,s[10]=p*S+_*F+m*K+g*$,s[14]=p*I+_*D+m*G+g*j,s[3]=v*E+T*A+x*k+w*ne,s[7]=v*y+T*L+x*z+w*H,s[11]=v*S+T*F+x*K+w*$,s[15]=v*I+T*D+x*G+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*u,T=a*f-c*d,x=a*u-l*d,w=o*f-c*h,E=o*u-l*h,y=o*d-a*h;return t*(_*v-m*T+g*x)-i*(p*v-m*w+g*E)+n*(p*T-_*w+g*y)-s*(p*x-_*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-i*o,T=t*l-n*o,x=t*c-s*o,w=i*l-n*a,E=i*c-s*a,y=n*c-s*l,S=h*_-d*p,I=h*m-u*p,A=h*g-f*p,L=d*m-u*_,F=d*g-f*_,D=u*g-f*m,k=v*D-T*F+x*L+w*A-E*I+y*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(a*D-l*F+c*L)*z,e[1]=(n*F-i*D-s*L)*z,e[2]=(_*y-m*E+g*w)*z,e[3]=(u*E-d*y-f*w)*z,e[4]=(l*A-o*D-c*I)*z,e[5]=(t*D-n*A+s*I)*z,e[6]=(m*x-p*y-g*T)*z,e[7]=(h*y-u*x+f*T)*z,e[8]=(o*F-a*A+c*S)*z,e[9]=(i*A-t*F-s*S)*z,e[10]=(p*E-_*x+g*v)*z,e[11]=(d*x-h*E-f*v)*z,e[12]=(a*I-o*L-l*S)*z,e[13]=(t*L-i*I+n*S)*z,e[14]=(_*T-p*w-m*v)*z,e[15]=(h*w-d*T+u*v)*z,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,p=s*d,_=o*h,m=o*d,g=a*d,v=l*c,T=l*h,x=l*d,w=i.x,E=i.y,y=i.z;return n[0]=(1-(_+g))*w,n[1]=(f+x)*w,n[2]=(p-T)*w,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(u+g))*E,n[6]=(m+v)*E,n[7]=0,n[8]=(p+T)*y,n[9]=(m-v)*y,n[10]=(1-(u+_))*y,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Wn.set(n[0],n[1],n[2]).length(),a=Wn.set(n[4],n[5],n[6]).length(),l=Wn.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,o,a=yi,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===yi)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===rs)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=yi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===yi)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===rs)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wn=new R,Si=new gt,mf=new R(0,0,0),gf=new R(1,1,1),an=new R,$r=new R,li=new R,dh=new gt,uh=new xi,Ai=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yf=0,fh=new R,Xn=new xi,Yi=new gt,Kr=new R,Ds=new R,_f=new R,xf=new xi,ph=new R(1,0,0),mh=new R(0,1,0),gh=new R(0,0,1),yh={type:"added"},vf={type:"removed"},Yn={type:"childadded",child:null},Al={type:"childremoved",child:null},Rl=!0,Cl=!0,Ft=class r extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Ai,i=new xi,n=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new gt},normalMatrix:{value:new Je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xn.setFromAxisAngle(e,t),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(e,t){return Xn.setFromAxisAngle(e,t),this.quaternion.premultiply(Xn),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kr.copy(e):Kr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ds,Kr,this.up):Yi.lookAt(Kr,Ds,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),Xn.setFromRotationMatrix(Yi),this.quaternion.premultiply(Xn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),Yn.child=e,this.dispatchEvent(Yn),Yn.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),Yn.child=e,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,_f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=e}};Ft.DEFAULT_UP=new R(0,1,0);st=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Tn={h:0,s:0,l:0};Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=lt.workingColorSpace){if(e=cf(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Il(o,s,e+1/3),this.g=Il(o,s,e),this.b=Il(o,s,e-1/3)}return lt.colorSpaceToWorking(this,n),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=Ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return lt.workingToColorSpace(Kt.copy(this),e),Math.round(nt(Kt.r*255,0,255))*65536+Math.round(nt(Kt.g*255,0,255))*256+Math.round(nt(Kt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,n=Kt.g,s=Kt.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Bt){lt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,n=Kt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Tn),Ei.s===0&&(Ei.h=Tn.h),Tn.s===0&&(Tn.h=Ei.h);let i=Sl(Ei.h,Tn.h,t),n=Sl(Ei.s,Tn.s,t),s=Sl(Ei.l,Tn.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ge;Ge.NAMES=Ad;qs=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$s=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new R,qi=new R,Pl=new R,$i=new R,qn=new R,$n=new R,_h=new R,Ll=new R,Dl=new R,Nl=new R,Ol=new St,Bl=new St,Ul=new St,Ks=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),bi.subVectors(e,t),n.cross(bi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){bi.subVectors(n,t),qi.subVectors(i,t),Pl.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(qi),l=bi.dot(Pl),c=qi.dot(qi),h=qi.dot(Pl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Ol.setScalar(0),Bl.setScalar(0),Ul.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,i),Ul.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Ol,s.x),o.addScaledVector(Bl,s.y),o.addScaledVector(Ul,s.z),o}static isFrontFacing(e,t,i,n){return bi.subVectors(i,t),qi.subVectors(e,t),bi.cross(qi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),bi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;qn.subVectors(n,i),$n.subVectors(s,i),Ll.subVectors(e,i);let l=qn.dot(Ll),c=$n.dot(Ll);if(l<=0&&c<=0)return t.copy(i);Dl.subVectors(e,n);let h=qn.dot(Dl),d=$n.dot(Dl);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(qn,o);Nl.subVectors(e,s);let f=qn.dot(Nl),p=$n.dot(Nl);if(p>=0&&f<=p)return t.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector($n,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return _h.subVectors(s,n),a=(d-h)/(d-h+(f-p)),t.copy(n).addScaledVector(_h,a);let g=1/(m+_+u);return o=_*g,a=u*g,t.copy(i).addScaledVector(qn,o).addScaledVector($n,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ns),Jr.subVectors(this.max,Ns),Kn.subVectors(e.a,Ns),Zn.subVectors(e.b,Ns),Jn.subVectors(e.c,Ns),!Fl(Sf,Kn,Zn,Jn,Jr)))return!1;ln.subVectors(Zn,Kn),cn.subVectors(Jn,Zn),wn.subVectors(Kn,Jn);let t=[0,-ln.z,ln.y,0,-cn.z,cn.y,0,-wn.z,wn.y,ln.z,0,-ln.x,cn.z,0,-cn.x,wn.z,0,-wn.x,-ln.y,ln.x,0,-cn.y,cn.x,0,-wn.y,wn.x,0];return Fl(t,Kn,Zn,Jn,Jr)?(jr.crossVectors(ln,cn),t=[jr.x,jr.y,jr.z],Fl(t,Kn,Zn,Jn,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new R,new R,new R,new R,new R,new R,new R,new R],Ti=new R,Zr=new ki,Kn=new R,Zn=new R,Jn=new R,ln=new R,cn=new R,wn=new R,Ns=new R,Jr=new R,jr=new R,An=new R,Sf=[1,0,0,0,1,0,0,0,1];Nt=new R,Qr=new ue,Ef=0,Vt=class extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sd,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}},Zs=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Js=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ct=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},bf=new ki,Os=new R,kl=new R,ji=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bf.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Os,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(kl)),this.expandByPoint(Os.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tf=0,gi=new gt,zl=new Ft,jn=new R,ci=new ki,Bs=new ki,Ni=new R,eo=new R,to=new R,At=class r extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?Js:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jn).negate(),this.translate(jn.x,jn.y,jn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(eo.addVectors(this.boundingBox.min,ci.min),to.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(eo),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(eo.addVectors(ci.min,Bs.min),to.addVectors(ci.max,Bs.max),ci.expandByPoint(eo),ci.expandByPoint(to)):(ci.expandByPoint(Bs.min),ci.expandByPoint(Bs.max))}ci.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)Ni.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ni));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ni.fromBufferAttribute(a,c),l&&(jn.fromBufferAttribute(e,c),Ni.add(jn)),n=Math.max(n,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new R,l[I]=new R;let h=new R,d=new R,u=new R,f=new ue,p=new ue,_=new ue,m=new R,g=new R;function v(I,A,L){c[I]=c[A]=c[L]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,L),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),a[I].add(m),a[A].add(m),a[L].add(m),l[I].add(g),l[A].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,A=T.length;I<A;++I){let L=T[I],F=L.start,D=L.count;for(let k=F,z=Math.min(e.count,F+D);k<z;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new R,w=new R,E=new R,y=new R;function S(I){E.fromBufferAttribute(n,I),y.copy(E);let A=a[I];x.copy(A),x.sub(E.multiplyScalar(E.dot(A))).normalize(),x.lengthSq()===0&&(Math.abs(y.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(y,x).normalize()),w.crossVectors(y,A);let F=w.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,A=i.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Vt(u,h,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hl=new R,wf=new R,Af=new Je,wi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Hl.subVectors(i,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Af.getNormalMatrix(e),n=this.coplanarPoint(Hl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rf=0,Qi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Es,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=dc,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zi=new R,Gl=new R,io=new R,no=new R,hs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Gl.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),no.copy(this.origin).sub(Gl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=no.dot(this.direction),l=-no.dot(io),c=no.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Gl).addScaledVector(io,u),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),n=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(h),y,S,I,A,L,F,D,k,z,K,G,ne;if(x>=w&&x>=E?(I=l,F=d,z=p,ne=g,l>=0?(y=c,S=h,A=u,L=f,D=_,k=m,K=v,G=T):(y=h,S=c,A=f,L=u,D=m,k=_,K=T,G=v)):w>=E?(I=c,F=u,z=_,ne=v,c>=0?(y=h,S=l,A=f,L=d,D=m,k=p,K=T,G=g):(y=l,S=h,A=d,L=f,D=p,k=m,K=g,G=T)):(I=h,F=f,z=m,ne=T,h>=0?(y=l,S=c,A=d,L=u,D=p,k=_,K=g,G=v):(y=c,S=l,A=u,L=d,D=_,k=p,K=v,G=g)),I===0)return null;let H=y/I,$=S/I,j=1/I,te=A-H*F,le=L-$*F,U=D-H*z,q=k-$*z,be=K-H*ne,Oe=G-$*ne,re=be*q-Oe*U,oe=te*Oe-le*be,He=U*le-q*te;if(n){if(re<0||oe<0||He<0)return null}else if((re<0||oe<0||He<0)&&(re>0||oe>0||He>0))return null;let Se=re+oe+He;if(Se===0)return null;let Be=j*(re*F+oe*z+He*ne);return(Se>0?Be<0:Be>0)?null:this.at(Be/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xh=new gt,Rn=new hs,so=new ji,vh=new R,ro=new R,oo=new R,ao=new R,Mh=new R,Sh=new R,Eh=new R,lo=new ue,co=new ue,ho=new ue,Vl=new St,uo=new St,bh=new R,fo=new R,N=class extends Ft{constructor(e=new At,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,s=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){uo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Vl.fromBufferAttribute(o[c],t),a?uo.addScaledVector(Vl,d):uo.addScaledVector(Vl.sub(i),d))}i.add(uo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(s),Rn.copy(e.ray).recast(e.near),!(so.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(so,vh)===null||Rn.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(xh.copy(s).invert(),Rn.copy(e.ray).applyMatrix4(xh),!(i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rn)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,w=T;x<w;x+=3){let E=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);n=po(this,g,e,i,c,h,d,E,y,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),x=a.getX(m+2);n=po(this,o,e,i,c,h,d,v,T,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,w=T;x<w;x+=3){let E=x,y=x+1,S=x+2;n=po(this,g,e,i,c,h,d,E,y,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,T=m+1,x=m+2;n=po(this,o,e,i,c,h,d,v,T,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};js=class extends ei{constructor(e=null,t=1,i=1,n,s,o,a,l,c=wt,h=wt,d,u){super(null,o,a,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qs=class extends Vt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qn=new gt,Th=new gt,mo=[],wh=new ki,If=new gt,Us=new N,Fs=new ji,ds=class extends N{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,If)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),wh.copy(e.boundingBox).applyMatrix4(Qn),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),Fs.copy(e.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(Fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(i),e.ray.intersectsSphere(Fs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Qn),Th.multiplyMatrices(i,Qn),Us.matrixWorld=Th,Us.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=s,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(n*this.count),n,this.count,da,pi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cn=new ji,Pf=new ue(.5,.5),go=new R,dn=class{constructor(e=new wi,t=new wi,i=new wi,n=new wi,s=new wi,o=new wi){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],T=s[13],x=s[14],w=s[15];if(n[0].setComponents(c-o,f-h,g-p,w-v).normalize(),n[1].setComponents(c+o,f+h,g+p,w+v).normalize(),n[2].setComponents(c+a,f+d,g+_,w+T).normalize(),n[3].setComponents(c-a,f-d,g-_,w-T).normalize(),i)n[4].setComponents(l,u,m,x).normalize(),n[5].setComponents(c-l,f-u,g-m,w-x).normalize();else if(n[4].setComponents(c-l,f-u,g-m,w-x).normalize(),t===yi)n[5].setComponents(c+l,f+u,g+m,w+x).normalize();else if(t===rs)n[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){Cn.center.set(0,0,0);let t=Pf.distanceTo(e.center);return Cn.radius=.7071067811865476+t,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(go.x=n.normal.x>0?e.max.x:e.min.x,go.y=n.normal.y>0?e.max.y:e.min.y,go.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new gt,zo=class r{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Ah.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new dn),i[n].setFromProjectionMatrix(Ah,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new dn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}},un=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rh=new gt,jl=new hs,yo=new ji,_o=new R,Ln=class extends Ft{constructor(e=new At,t=new un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(n),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;Rh.copy(n).invert(),jl.copy(e.ray).applyMatrix4(Rh);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);_o.fromBufferAttribute(d,m),Ch(_o,m,l,n,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,_=f;p<_;p++)_o.fromBufferAttribute(d,p),Ch(_o,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};er=class extends ei{constructor(e=[],t=nn,i,n,s,o,a,l,c,h){super(e,t,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends ei{constructor(e,t,i,n,s,o,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},en=class extends ei{constructor(e,t,i=Ci,n,s,o,a=wt,l=wt,c,h=Ui,d=1){if(h!==Ui&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends en{constructor(e,t=Ci,i=nn,n,s,o=wt,a=wt,l,c=Ui){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ae=class r extends At{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,n,o,2),p("x","z","y",1,-1,e,i,-t,n,o,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function p(_,m,g,v,T,x,w,E,y,S,I){let A=x/y,L=w/S,F=x/2,D=w/2,k=E/2,z=y+1,K=S+1,G=0,ne=0,H=new R;for(let $=0;$<K;$++){let j=$*L-D;for(let te=0;te<z;te++){let le=te*A-F;H[_]=le*v,H[m]=j*T,H[g]=k,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=E>0?1:-1,h.push(H.x,H.y,H.z),d.push(te/y),d.push(1-$/S),G+=1}}for(let $=0;$<S;$++)for(let j=0;j<y;j++){let te=u+j+z*$,le=u+j+z*($+1),U=u+(j+1)+z*($+1),q=u+(j+1)+z*$;l.push(te,le,q),l.push(le,U,q),ne+=6}a.addGroup(f,ne,I),f+=ne,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},nr=class r extends At{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new R,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class r extends At{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,_=[],m=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function v(){let x=new R,w=new R,E=0,y=(t-e)/i;for(let S=0;S<=s;S++){let I=[],A=S/s,L=A*(t-e)+e;for(let F=0;F<=n;F++){let D=F/n,k=D*l+a,z=Math.sin(k),K=Math.cos(k);w.x=L*z,w.y=-A*i+m,w.z=L*K,d.push(w.x,w.y,w.z),x.set(z,y,K).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-A),I.push(p++)}_.push(I)}for(let S=0;S<n;S++)for(let I=0;I<s;I++){let A=_[I][S],L=_[I+1][S],F=_[I+1][S+1],D=_[I][S+1];(e>0||I!==0)&&(h.push(A,L,D),E+=3),(t>0||I!==s-1)&&(h.push(L,F,D),E+=3)}c.addGroup(g,E,0),g+=E}function T(x){let w=p,E=new ue,y=new R,S=0,I=x===!0?e:t,A=x===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=n;F++){let k=F/n*l+a,z=Math.cos(k),K=Math.sin(k);y.x=I*K,y.y=m*A,y.z=I*z,d.push(y.x,y.y,y.z),u.push(0,A,0),E.x=z*.5+.5,E.y=K*.5*A+.5,f.push(E.x,E.y),p++}for(let F=0;F<n;F++){let D=w+F,k=L+F;x===!0?h.push(k,k+1,D):h.push(k+1,k,D),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class r extends Xe{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class r extends At{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new R,x=new R,w=new R;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],x),f(t[E+2],w),l(T,x,w,v)}function l(v,T,x,w){let E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let I=v.clone().lerp(x,S/E),A=T.clone().lerp(x,S/E),L=E-S;for(let F=0;F<=L;F++)F===0&&S===E?y[S][F]=I:y[S][F]=I.clone().lerp(A,F/L)}for(let S=0;S<E;S++)for(let I=0;I<2*(E-S)-1;I++){let A=Math.floor(I/2);I%2===0?(u(y[S][A+1]),u(y[S+1][A]),u(y[S][A])):(u(y[S][A+1]),u(y[S+1][A+1]),u(y[S+1][A]))}}function c(v){let T=new R;for(let x=0;x<s.length;x+=3)T.x=s[x+0],T.y=s[x+1],T.z=s[x+2],T.normalize().multiplyScalar(v),s[x+0]=T.x,s[x+1]=T.y,s[x+2]=T.z}function h(){let v=new R;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];let x=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(x,1-w)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],x=o[v+2],w=o[v+4],E=Math.max(T,x,w),y=Math.min(T,x,w);E>.9&&y<.1&&(T<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,T){let x=v*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function p(){let v=new R,T=new R,x=new R,w=new R,E=new ue,y=new ue,S=new ue;for(let I=0,A=0;I<s.length;I+=9,A+=6){v.set(s[I+0],s[I+1],s[I+2]),T.set(s[I+3],s[I+4],s[I+5]),x.set(s[I+6],s[I+7],s[I+8]),E.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(v).add(T).add(x).divideScalar(3);let L=m(w);_(E,A+0,v,L),_(y,A+2,T,L),_(S,A+4,x,L)}}function _(v,T,x,w){w<0&&v.x===1&&(o[T]=v.x-1),x.x===0&&x.z===0&&(o[T]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],u=i[n+1]-h,f=(o-h)/u;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=t||(o.isVector2?new ue:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,n=[],s=[],o=[],a=new R,l=new gt;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(nt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},us=class extends di{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends us{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ih=new R,Ph=new R,Wl=new Ac,Xl=new Ac,Yl=new Ac,fs=class extends di{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){let i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Ph.subVectors(n[0],n[1]).add(n[0]),c=Ph);let d=n[a%s],u=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Ih.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),Xl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),Yl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),Yl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};rr=class extends di{constructor(e=new ue,t=new ue,i=new ue,n=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ue){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Hs(e,n.x,s.x,o.x,a.x),Hs(e,n.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends di{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Hs(e,n.x,s.x,o.x,a.x),Hs(e,n.y,s.y,o.y,a.y),Hs(e,n.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},or=class extends di{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends di{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends di{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(zs(e,n.x,s.x,o.x),zs(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends di{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(zs(e,n.x,s.x,o.x),zs(e,n.y,s.y,o.y),zs(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Lh(a,l.x,c.x,h.x,d.x),Lh(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:fs,CubicBezierCurve:rr,CubicBezierCurve3:Vo,EllipseCurve:us,LineCurve:or,LineCurve3:Wo,QuadraticBezierCurve:ar,QuadraticBezierCurve3:lr,SplineCurve:cr}),Yo=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Xo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hr=class extends Yo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new or(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new ar(this.currentPoint.clone(),new ue(e,t),new ue(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){let a=new rr(this.currentPoint.clone(),new ue(e,t),new ue(i,n),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,o,a,l),this}absellipse(e,t,i,n,s,o,a,l){let c=new us(e,t,i,n,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ps=class extends hr{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new hr().fromJSON(n))}return this}};tc=class{static triangulate(e,t,i=2){return kf(e,t,i)}},In=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Nh(e),Oh(i,e);let o=e.length;t.forEach(Nh);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,Oh(i,t[l]);let a=tc.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};pr=class r extends At{constructor(e=new ps([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(n,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ip,T,x=!1,w,E,y,S;if(g){T=g.getSpacedPoints(h),x=!0,u=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Y),E=new R,y=new R,S=new R}u||(m=0,f=0,p=0,_=0);let I=a.extractPoints(c),A=I.shape,L=I.holes;!In.isClockWise(A)&&(A=A.reverse());for(let Y=0,ie=L.length;Y<ie;Y++){let ae=L[Y];In.isClockWise(ae)&&(L[Y]=ae.reverse())}function D(Y){let ae=10000000000000001e-36,Ie=Y[0];for(let me=1;me<=Y.length;me++){let Qe=me%Y.length,ke=Y[Qe],rt=ke.x-Ie.x,ht=ke.y-Ie.y,ft=rt*rt+ht*ht,B=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=ae*B*B;if(ft<=Lt){Y.splice(Qe,1),me--;continue}Ie=ke}}D(A),L.forEach(D);let k=L.length,z=A;for(let Y=0;Y<k;Y++){let ie=L[Y];A=A.concat(ie)}function K(Y,ie,ae){return ie||We("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ie,ae)}let G=A.length;function ne(Y,ie,ae){let Ie,me,Qe,ke=Y.x-ie.x,rt=Y.y-ie.y,ht=ae.x-Y.x,ft=ae.y-Y.y,B=ke*ke+rt*rt,Lt=ke*ft-rt*ht;if(Math.abs(Lt)>Number.EPSILON){let ot=Math.sqrt(B),yt=Math.sqrt(ht*ht+ft*ft),ge=ie.x-rt/ot,Rt=ie.y+ke/ot,Ve=ae.x-ft/yt,Ze=ae.y+ht/yt,C=((Ve-ge)*ft-(Ze-Rt)*ht)/(ke*ft-rt*ht);Ie=ge+ke*C-Y.x,me=Rt+rt*C-Y.y;let M=Ie*Ie+me*me;if(M<=2)return new ue(Ie,me);Qe=Math.sqrt(M/2)}else{let ot=!1;ke>Number.EPSILON?ht>Number.EPSILON&&(ot=!0):ke<-Number.EPSILON?ht<-Number.EPSILON&&(ot=!0):Math.sign(rt)===Math.sign(ft)&&(ot=!0),ot?(Ie=-rt,me=ke,Qe=Math.sqrt(B)):(Ie=ke,me=rt,Qe=Math.sqrt(B/2))}return new ue(Ie/Qe,me/Qe)}let H=[];for(let Y=0,ie=z.length,ae=ie-1,Ie=Y+1;Y<ie;Y++,ae++,Ie++)ae===ie&&(ae=0),Ie===ie&&(Ie=0),H[Y]=ne(z[Y],z[ae],z[Ie]);let $=[],j,te=H.concat();for(let Y=0,ie=k;Y<ie;Y++){let ae=L[Y];j=[];for(let Ie=0,me=ae.length,Qe=me-1,ke=Ie+1;Ie<me;Ie++,Qe++,ke++)Qe===me&&(Qe=0),ke===me&&(ke=0),j[Ie]=ne(ae[Ie],ae[Qe],ae[ke]);$.push(j),te=te.concat(j)}let le;if(m===0)le=In.triangulateShape(z,L);else{let Y=[],ie=[];for(let ae=0;ae<m;ae++){let Ie=ae/m,me=f*Math.cos(Ie*Math.PI/2),Qe=p*Math.sin(Ie*Math.PI/2)+_;for(let ke=0,rt=z.length;ke<rt;ke++){let ht=K(z[ke],H[ke],Qe);oe(ht.x,ht.y,-me),Ie===0&&Y.push(ht)}for(let ke=0,rt=k;ke<rt;ke++){let ht=L[ke];j=$[ke];let ft=[];for(let B=0,Lt=ht.length;B<Lt;B++){let ot=K(ht[B],j[B],Qe);oe(ot.x,ot.y,-me),Ie===0&&ft.push(ot)}Ie===0&&ie.push(ft)}}le=In.triangulateShape(Y,ie)}let U=le.length,q=p+_;for(let Y=0;Y<G;Y++){let ie=u?K(A[Y],te[Y],q):A[Y];x?(y.copy(w.normals[0]).multiplyScalar(ie.x),E.copy(w.binormals[0]).multiplyScalar(ie.y),S.copy(T[0]).add(y).add(E),oe(S.x,S.y,S.z)):oe(ie.x,ie.y,0)}for(let Y=1;Y<=h;Y++)for(let ie=0;ie<G;ie++){let ae=u?K(A[ie],te[ie],q):A[ie];x?(y.copy(w.normals[Y]).multiplyScalar(ae.x),E.copy(w.binormals[Y]).multiplyScalar(ae.y),S.copy(T[Y]).add(y).add(E),oe(S.x,S.y,S.z)):oe(ae.x,ae.y,d/h*Y)}for(let Y=m-1;Y>=0;Y--){let ie=Y/m,ae=f*Math.cos(ie*Math.PI/2),Ie=p*Math.sin(ie*Math.PI/2)+_;for(let me=0,Qe=z.length;me<Qe;me++){let ke=K(z[me],H[me],Ie);oe(ke.x,ke.y,d+ae)}for(let me=0,Qe=L.length;me<Qe;me++){let ke=L[me];j=$[me];for(let rt=0,ht=ke.length;rt<ht;rt++){let ft=K(ke[rt],j[rt],Ie);x?oe(ft.x,ft.y+T[h-1].y,T[h-1].x+ae):oe(ft.x,ft.y,d+ae)}}}be(),Oe();function be(){let Y=n.length/3;if(u){let ie=0,ae=G*ie;for(let Ie=0;Ie<U;Ie++){let me=le[Ie];He(me[2]+ae,me[1]+ae,me[0]+ae)}ie=h+m*2,ae=G*ie;for(let Ie=0;Ie<U;Ie++){let me=le[Ie];He(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let ie=0;ie<U;ie++){let ae=le[ie];He(ae[2],ae[1],ae[0])}for(let ie=0;ie<U;ie++){let ae=le[ie];He(ae[0]+G*h,ae[1]+G*h,ae[2]+G*h)}}i.addGroup(Y,n.length/3-Y,0)}function Oe(){let Y=n.length/3,ie=0;re(z,ie),ie+=z.length;for(let ae=0,Ie=L.length;ae<Ie;ae++){let me=L[ae];re(me,ie),ie+=me.length}i.addGroup(Y,n.length/3-Y,1)}function re(Y,ie){let ae=Y.length;for(;--ae>=0;){let Ie=ae,me=ae-1;me<0&&(me=Y.length-1);for(let Qe=0,ke=h+m*2;Qe<ke;Qe++){let rt=G*Qe,ht=G*(Qe+1),ft=ie+Ie+rt,B=ie+me+rt,Lt=ie+me+ht,ot=ie+Ie+ht;Se(ft,B,Lt,ot)}}}function oe(Y,ie,ae){l.push(Y),l.push(ie),l.push(ae)}function He(Y,ie,ae){Be(Y),Be(ie),Be(ae);let Ie=n.length/3,me=v.generateTopUV(i,n,Ie-3,Ie-2,Ie-1);Ce(me[0]),Ce(me[1]),Ce(me[2])}function Se(Y,ie,ae,Ie){Be(Y),Be(ie),Be(Ie),Be(ie),Be(ae),Be(Ie);let me=n.length/3,Qe=v.generateSideWallUV(i,n,me-6,me-3,me-2,me-1);Ce(Qe[0]),Ce(Qe[1]),Ce(Qe[3]),Ce(Qe[1]),Ce(Qe[2]),Ce(Qe[3])}function Be(Y){n.push(l[Y*3+0]),n.push(l[Y*3+1]),n.push(l[Y*3+2])}function Ce(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return np(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Xo[n.type]().fromJSON(n)),new r(i,e.options)}},ip={generateTopUV:function(r,e,t,i,n){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new ue(s,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[n*3],f=e[n*3+1],p=e[n*3+2],_=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-d),new ue(u,1-p),new ue(_,1-g)]:[new ue(a,1-l),new ue(h,1-d),new ue(f,1-p),new ue(m,1-g)]}};mr=class r extends Ho{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ti=class r extends At{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let T=0;T<c;T++){let x=T*d-s;p.push(x,-v,0),_.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,x=v+c*(g+1),w=v+1+c*(g+1),E=v+1+c*g;f.push(T,x,E),f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},gs=class r extends At{constructor(e=.5,t=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/n,f=new R,p=new ue;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<n;_++){let m=_*(i+1);for(let g=0;g<i;g++){let v=g+m,T=v,x=v+i+1,w=v+i+2,E=v+1;a.push(T,x,E),a.push(x,w,E)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},It=class r extends At{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new R,u=new R,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],T=g/i,x=o+T*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let I=S/t,A=n+I*s;d.x=-E*Math.cos(A),d.y=w,d.z=E*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(I+y,1-T),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=h[g][v+1],x=h[g][v],w=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&f.push(T,x,E),(g!==i-1||l<Math.PI)&&f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pt=class r extends At{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new R,f=new R,p=new R;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=n;g++){let v=g/n*s;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=n;m++){let g=(n+1)*_+m-1,v=(n+1)*(_-1)+m-1,T=(n+1)*(_-1)+m,x=(n+1)*_+m;l.push(g,v,x),l.push(v,T,x)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},gr=class r extends At{constructor(e=new lr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ue,h=new R,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function _(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),v(),g()}function m(T){h=e.getPointAt(T/t,h);let x=o.normals[T],w=o.binormals[T];for(let E=0;E<=n;E++){let y=E/n*Math.PI*2,S=Math.sin(y),I=-Math.cos(y);l.x=I*x.x+S*w.x,l.y=I*x.y+S*w.y,l.z=I*x.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let x=1;x<=n;x++){let w=(n+1)*(T-1)+(x-1),E=(n+1)*T+(x-1),y=(n+1)*T+x,S=(n+1)*(T-1)+x;p.push(w,E,S),p.push(E,y,S)}}function v(){for(let T=0;T<=t;T++)for(let x=0;x<=n;x++)c.x=T/t,c.y=x/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};sn={clone:kn,merge:Jt},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kn(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(n.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new St().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ys=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_s=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qo=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends fn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:s=e,a=2*t-i;break;case Jl:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*i-t;break;case Jl:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,x=f*m-f*_;for(let w=0;w!==a;++w)s[w]=g*o[h+w]+v*o[c+w]+T*o[l+w]+x*o[d+w];return s}},Zo=class extends fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Jo=class extends fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends fn{interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(n-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*u+p*2,v=d[g],T=d[g+1],x=e*u+p*2,w=h[x],E=h[x+1],y=lp(i,t,v,w,n);s[p]=Ld(y,_,T,E,m)}return s}};ui=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Mo(e.settings)&&(i.settings={inTangents:es(e.settings.inTangents,Array),outTangents:es(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Oo:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Mo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Mo(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&lf(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===To,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[u+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Mo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Oo;pn=class extends ui{constructor(e,t,i){super(e,t,i)}};pn.prototype.ValueTypeName="bool";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Gs;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;Qo=class extends ui{constructor(e,t,i,n){super(e,t,i,n)}};Qo.prototype.ValueTypeName="color";ea=class extends ui{constructor(e,t,i,n){super(e,t,i,n)}};ea.prototype.ValueTypeName="number";ta=class extends fn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(s,0,o,c-a,o,c,l);return s}},yr=class extends ui{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;mn=class extends ui{constructor(e,t,i){super(e,t,i)}};mn.prototype.ValueTypeName="string";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Gs;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;ia=class extends ui{constructor(e,t,i,n){super(e,t,i,n)}};ia.prototype.ValueTypeName="vector";na=class{constructor(e,t,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new na,sa=class{constructor(e){this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";xs=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_r=class extends xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ql=new gt,kh=new R,zh=new R,xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===rs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},So=new R,Eo=new xi,Oi=new R,vr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(So,Eo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Eo,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(So,Eo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Eo,Oi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},hn=new R,Hh=new ue,Gh=new ue,Zt=class extends vr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hn.x,hn.y).multiplyScalar(-e/hn.z),hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hn.x,hn.y).multiplyScalar(-e/hn.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Gh),t.subVectors(Gh,Hh)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ml*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ic=class extends xr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},vs=class extends xs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ic}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nn=class extends vr{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nc=class extends xr{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ts=-90,is=1,Ms=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Zt(ts,is,e,t);n.layers=this.layers,this.add(n);let s=new Zt(ts,is,e,t);s.layers=this.layers,this.add(s);let o=new Zt(ts,is,e,t);o.layers=this.layers,this.add(o);let a=new Zt(ts,is,e,t);a.layers=this.layers,this.add(a);let l=new Zt(ts,is,e,t);l.layers=this.layers,this.add(l);let c=new Zt(ts,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ra=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Cc="\\[\\]\\.:\\/",hp=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",dp="[^"+Cc.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Ic),fp=/(WCOD+)?/.source.replace("WCOD",dp),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),gp=new RegExp("^"+up+fp+pp+mp+"$"),yp=["material","materials","bones","map"],bo=["__proto__","constructor","prototype"],sc=class{constructor(e,t,i){let n=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);yp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(bo.includes(i)||bo.includes(t.objectIndex)||bo.includes(n)||bo.includes(s)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=sc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];g_=new Float32Array(1),Vh=new gt,Er=class{constructor(e,t,i=0,n=1/0){this.ray=new hs(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vh),this}intersectObject(e,t=!0,i=[]){return rc(e,this,i,t),i.sort(Wh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)rc(e[n],this,i,t);return i.sort(Wh),i}};oc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function tu(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function vp(r){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}function Za(r,e,t){return new Hr(r,{minFilter:Un,generateMipmaps:e,type:Wt,colorSpace:Vs,depthBuffer:t})}function As(r,e,t){return new Gt({name:r,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:ii,blending:tn,depthTest:!1,depthWrite:!1})}function Nd(r){return As(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(r){return As(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ig(){return As("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function sg(r,e,t,i,n,s){let o=new Ge(0),a=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let y=E.mapping;(y===nn||y===yn||y===Pr||y===Lr)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(w):E=e.get(E)}return E}function m(w){let E=w.background,y=f.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==E||y.version!==E.pmremVersion||y.blurriness!==S){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Oc(r)),y.renderTarget=p.fromTexture(E,S,y.renderTarget),y.texture!==E&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),E.addEventListener("dispose",y.onTextureDispose),y.texture=E),y.version=E.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let E=!1,y=_(w);y===null?T(o,a):y&&y.isColor&&(T(y,1),E=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,E){let y=_(E);y&&y.isCubeTexture?(c===void 0&&(c=new N(new Ae(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:kn(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iu),c.material.toneMapped=lt.getTransfer(y.colorSpace)!==pt,(h!==y||d!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new N(new ti(2,2),new Gt({name:"BackgroundMaterial",uniforms:kn(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,E){w.getRGB(qa,Rc(r)),t.buffers.color.setClear(qa.r,qa.g,qa.b,E,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:g,addToRenderList:v,dispose:x}}function rg(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(L,F,D,k,z){let K=!1,G=d(L,k,D,F);s!==G&&(s=G,c(s.object)),K=f(L,k,D,z),K&&p(L,k,D,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(L,F,D,k),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function d(L,F,D,k){let z=k.wireframe===!0,K=i[F.id];K===void 0&&(K={},i[F.id]=K);let G=L.isInstancedMesh===!0?L.id:0,ne=K[G];ne===void 0&&(ne={},K[G]=ne);let H=ne[D.id];H===void 0&&(H={},ne[D.id]=H);let $=H[z];return $===void 0&&($=u(l()),H[z]=$),$}function u(L){let F=[],D=[],k=[];for(let z=0;z<t;z++)F[z]=0,D[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,F,D,k){let z=s.attributes,K=F.attributes,G=0,ne=D.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=z[H],te=K[H];if(te===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function p(L,F,D,k){let z={},K=F.attributes,G=0,ne=D.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=K[H];j===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),z[H]=te,G++}s.attributes=z,s.attributesNum=G,s.index=k}function _(){let L=s.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let D=s.newAttributes,k=s.enabledAttributes,z=s.attributeDivisors;D[L]=1,k[L]===0&&(r.enableVertexAttribArray(L),k[L]=1),z[L]!==F&&(r.vertexAttribDivisor(L,F),z[L]=F)}function v(){let L=s.newAttributes,F=s.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==L[D]&&(r.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,k,z,K,G){G===!0?r.vertexAttribIPointer(L,F,D,z,K):r.vertexAttribPointer(L,F,D,k,z,K)}function x(L,F,D,k){_();let z=k.attributes,K=D.getAttributes(),G=F.defaultAttributeValues;for(let ne in K){let H=K[ne];if(H.location>=0){let $=z[ne];if($===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let j=$.normalized,te=$.itemSize,le=e.get($);if(le===void 0)continue;let U=le.buffer,q=le.type,be=le.bytesPerElement,Oe=q===r.INT||q===r.UNSIGNED_INT||$.gpuType===la;if($.isInterleavedBufferAttribute){let re=$.data,oe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,He=$.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Se=0;Se<H.locationSize;Se++)g(H.location+Se,re.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);r.bindBuffer(r.ARRAY_BUFFER,U);for(let Se=0;Se<H.locationSize;Se++)T(H.location+Se,te/H.locationSize,q,j,oe*be,(He+te/H.locationSize*Se)*be,Oe)}else{if($.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)g(H.location+re,$.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let re=0;re<H.locationSize;re++)m(H.location+re);r.bindBuffer(r.ARRAY_BUFFER,U);for(let re=0;re<H.locationSize;re++)T(H.location+re,te/H.locationSize,q,j,te*be,te/H.locationSize*re*be,Oe)}}else if(G!==void 0){let j=G[ne];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(H.location,j);break;case 3:r.vertexAttrib3fv(H.location,j);break;case 4:r.vertexAttrib4fv(H.location,j);break;default:r.vertexAttrib1fv(H.location,j)}}}}v()}function w(){I();for(let L in i){let F=i[L];for(let D in F){let k=F[D];for(let z in k){let K=k[z];for(let G in K)h(K[G].object),delete K[G];delete k[z]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let D in F){let k=F[D];for(let z in k){let K=k[z];for(let G in K)h(K[G].object),delete K[G];delete k[z]}}delete i[L.id]}function y(L){for(let F in i){let D=i[F];for(let k in D){let z=D[k];if(z[L.id]===void 0)continue;let K=z[L.id];for(let G in K)h(K[G].object),delete K[G];delete z[L.id]}}}function S(L){for(let F in i){let D=i[F],k=L.isInstancedMesh===!0?L.id:0,z=D[k];if(z!==void 0){for(let K in z){let G=z[K];for(let ne in G)h(G[ne].object),delete G[ne];delete z[K]}delete D[k],Object.keys(D).length===0&&delete i[F]}}}function I(){A(),o=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function og(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ag(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(y){return!(y!==Ii&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ri&&y!==pi&&!S&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:x,maxSamples:w,samples:E}}function lg(r){let e=this,t=null,i=0,n=!1,s=!1,o=new wi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:i,T=v*4,x=g.clippingState||null;l.value=x,x=h(p,u,T,f);for(let w=0;w!==T;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=f;T!==_;++T,x+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function pg(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function mg(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:su}},`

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
	`)}function gg(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function yg(r){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Pr||f===Lr)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Hr(p.height);return _.fromEquirectangularTexture(r,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Pr||f===Lr,_=f===nn||f===yn;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ja(r)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ja(r)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Pr?u.mapping=nn:f===Lr&&(u.mapping=yn),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function _g(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&_i("WebGLRenderer: "+i+" extension not supported."),n}}}function xg(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?Js:Zs,x=new T(Math.ceil(v/3)*6,1),w=x.array;if(_!==null){let y=_.array;g=_.version;for(let S=0,I=0;S<v;S+=3){let A=y[S+0],L=y[S+1],F=y[S+2];w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=F,w[I++]=F,w[I++]=A}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let I=y+0,A=y+1,L=y+2;w[S++]=I,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=I}}x.version=g;let E=s.get(p);E&&e.remove(E),s.set(p,x)}function u(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in n){let _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function vg(r,e,t){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mg(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Sg(r,e,t){let i=new WeakMap,n=new St;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let I=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let x=a.attributes.position.count*T,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*w*4*d),y=new Ys(E,x,w,d);y.type=pi,y.needsUpdate=!0;let S=T*4;for(let A=0;A<d;A++){let L=m[A],F=g[A],D=v[A],k=x*w*4*A;for(let z=0;z<L.count;z++){let K=z*S;f===!0&&(n.fromBufferAttribute(L,z),E[k+K+0]=n.x,E[k+K+1]=n.y,E[k+K+2]=n.z,E[k+K+3]=0),p===!0&&(n.fromBufferAttribute(F,z),E[k+K+4]=n.x,E[k+K+5]=n.y,E[k+K+6]=n.z,E[k+K+7]=0),_===!0&&(n.fromBufferAttribute(D,z),E[k+K+8]=n.x,E[k+K+9]=n.y,E[k+K+10]=n.z,E[k+K+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:y,size:new ue(x,w)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Eg(r,e,t,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function Tg(r,e,t,i,n,s){let o=new Ut(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new ys({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(h,d),f=new Nn(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,T=[],x=!1,w=performance.now();this.setSize=function(E,y){o.setSize(E,y),a!==null&&a.setSize(E,y),l!==null&&l.setSize(E,y);for(let S=0;S<T.length;S++){let I=T[S];I.setSize&&I.setSize(E,y)}},this.setEffects=function(E){T=E,x=T.length>0&&T[0].isRenderPass===!0;let y=o.width,S=o.height;T.length>0&&a===null&&(a=new Ut(y,S,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),l=new Ut(y,S,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&T.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new en(y,S),s===!0&&(c.format=Hi,c.type=Fn)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(y,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,y){if(m||E.toneMapping===zi&&T.length===0)return!1;if(v=y,y!==null){let S=y.width,I=y.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return x===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=zi,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let I=o,A=a;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(E,A,I,S),F.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,d.defines={},lt.getTransfer(p)===pt&&(d.defines.SRGB_TRANSFER="");let L=bg[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function Rs(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Fd[n];if(s===void 0&&(s=new Float32Array(n),Fd[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function kt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function zt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Qa(r,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function wg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ag(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2fv(this.addr,e),zt(t,e)}}function Rg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;r.uniform3fv(this.addr,e),zt(t,e)}}function Cg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4fv(this.addr,e),zt(t,e)}}function Ig(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Gd.set(i),r.uniformMatrix2fv(this.addr,!1,Gd),zt(t,i)}}function Pg(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Hd.set(i),r.uniformMatrix3fv(this.addr,!1,Hd),zt(t,i)}}function Lg(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;zd.set(i),r.uniformMatrix4fv(this.addr,!1,zd),zt(t,i)}}function Dg(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ng(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2iv(this.addr,e),zt(t,e)}}function Og(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3iv(this.addr,e),zt(t,e)}}function Bg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4iv(this.addr,e),zt(t,e)}}function Ug(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Fg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2uiv(this.addr,e),zt(t,e)}}function kg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3uiv(this.addr,e),zt(t,e)}}function zg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4uiv(this.addr,e),zt(t,e)}}function el(r){return r.version===0&&(r.compareFunction=Ec,r.needsUpdate=!0),r}function Hg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=el(ou):s=ru,t.setTexture2D(e||s,n)}function Gg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||cu,n)}function Vg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=el(au):s=hu,t.setTextureCube(e||s,n)}function Wg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||lu,n)}function Xg(r){switch(r){case 5126:return wg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Ug;case 36294:return Fg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(r,e){r.uniform1fv(this.addr,e)}function qg(r,e){let t=Rs(e,this.size,2);r.uniform2fv(this.addr,t)}function $g(r,e){let t=Rs(e,this.size,3);r.uniform3fv(this.addr,t)}function Kg(r,e){let t=Rs(e,this.size,4);r.uniform4fv(this.addr,t)}function Zg(r,e){let t=Rs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Jg(r,e){let t=Rs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jg(r,e){let t=Rs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Qg(r,e){r.uniform1iv(this.addr,e)}function ey(r,e){r.uniform2iv(this.addr,e)}function ty(r,e){r.uniform3iv(this.addr,e)}function iy(r,e){r.uniform4iv(this.addr,e)}function ny(r,e){r.uniform1uiv(this.addr,e)}function sy(r,e){r.uniform2uiv(this.addr,e)}function ry(r,e){r.uniform3uiv(this.addr,e)}function oy(r,e){r.uniform4uiv(this.addr,e)}function ay(r,e,t){let i=this.cache,n=e.length,s=Qa(t,n);kt(i,s)||(r.uniform1iv(this.addr,s),zt(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=el(ou):o=ru;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function ly(r,e,t){let i=this.cache,n=e.length,s=Qa(t,n);kt(i,s)||(r.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||cu,s[o])}function cy(r,e,t){let i=this.cache,n=e.length,s=Qa(t,n);kt(i,s)||(r.uniform1iv(this.addr,s),zt(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=el(au):o=hu;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function hy(r,e,t){let i=this.cache,n=e.length,s=Qa(t,n);kt(i,s)||(r.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||lu,s[o])}function dy(r){switch(r){case 5126:return Yg;case 35664:return qg;case 35665:return $g;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return iy;case 5125:return ny;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function Vd(r,e){r.seq.push(e),r.map[e.id]=e}function uy(r,e,t){let i=r.name,n=i.length;for(Dc.lastIndex=0;;){let s=Dc.exec(i),o=Dc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Vd(t,c===void 0?new Bc(a,r,e):new Uc(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Fc(a),Vd(t,d)),t=d}}}function Wd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}function my(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function gy(r){lt._getMatrix(Xd,lt.workingColorSpace,r);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(r)){case Ws:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Yd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+my(r.getShaderSource(e),a)}else return s}function yy(r,e){let t=gy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function xy(r,e){let t=_y[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vy(){lt.getLuminanceCoefficients($a);let r=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Sy(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ey(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function zr(r){return r!==""}function qd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $d(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function kc(r){return r.replace(by,Ty)}function Ty(r,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kc(t)}function Kd(r){return r.replace(wy,Ay)}function Ay(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Zd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cy(r){return Ry[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Py(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Dy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ly[r.combine]||"ENVMAP_BLENDING_NONE"}function Ny(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Py(t),d=Dy(t),u=My(t),f=Sy(s),p=n.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(_=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?it.tonemapping_pars_fragment:"",t.toneMapping!==zi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=kc(o),o=qd(o,t),o=$d(o,t),a=kc(a),a=qd(a,t),a=$d(a,t),o=Kd(o),a=Kd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,T=g+m+a,x=Wd(n,n.VERTEX_SHADER,v),w=Wd(n,n.FRAGMENT_SHADER,T);n.attachShader(p,x),n.attachShader(p,w),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(A){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(x)||"",D=n.getShaderInfoLog(w)||"",k=L.trim(),z=F.trim(),K=D.trim(),G=!0,ne=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,x,w);else{let H=Yd(n,x,"vertex"),$=Yd(n,w,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+H+`
`+$)}else k!==""?qe("WebGLProgram: Program Info Log:",k):(z===""||K==="")&&(ne=!1);ne&&(A.diagnostics={runnable:G,programLog:k,vertexShader:{log:z,prefix:_},fragmentShader:{log:K,prefix:m}})}n.deleteShader(x),n.deleteShader(w),y=new ws(n,p),S=Ey(n,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,fy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=py++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}function By(r){return r===_n||r===Ur||r===Fr}function Uy(r,e,t,i,n,s){let o=new ls,a=new zc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,I,A,L,F){let D=A.fog,k=L.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||z,K),ne=u[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&qe("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=$!==void 0?$.length:0,te=0;k.morphAttributes.position!==void 0&&(te=1),k.morphAttributes.normal!==void 0&&(te=2),k.morphAttributes.color!==void 0&&(te=3);let le,U,q,be;if(ne){let we=Vi[ne];le=we.vertexShader,U=we.fragmentShader}else{le=y.vertexShader,U=y.fragmentShader;let we=a.getVertexShaderStage(y),tt=a.getFragmentShaderStage(y);a.update(y,we,tt),q=we.id,be=tt.id}let Oe=r.getRenderTarget(),re=r.state.buffers.depth.getReversed(),oe=L.isInstancedMesh===!0,He=L.isBatchedMesh===!0,Se=!!y.map,Be=!!y.matcap,Ce=!!G,Y=Ce&&G.isPMREMTexture===!0,ie=!!y.aoMap,ae=!!y.lightMap,Ie=!!y.bumpMap&&y.wireframe===!1,me=!!y.normalMap,Qe=!!y.displacementMap,ke=!!y.emissiveMap,rt=!!y.metalnessMap,ht=!!y.roughnessMap,ft=y.anisotropy>0,B=y.clearcoat>0,Lt=y.diffuseRoughness>0,ot=y.dispersion>0,yt=y.retroreflectivity>0,ge=y.iridescence>0,Rt=y.sheen>0,Ve=y.transmission>0,Ze=ft&&!!y.anisotropyMap,C=B&&!!y.clearcoatMap,M=B&&!!y.clearcoatNormalMap,V=B&&!!y.clearcoatRoughnessMap,ce=Lt&&!!y.diffuseRoughnessMap,se=ge&&!!y.iridescenceMap,ye=ge&&!!y.iridescenceThicknessMap,xe=Rt&&!!y.sheenColorMap,Q=Rt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,_e=!!y.specularColorMap,Le=!!y.specularIntensityMap,P=Ve&&!!y.transmissionMap,J=Ve&&!!y.thicknessMap,he=!!y.gradientMap,pe=!!y.alphaMap,Ee=y.alphaTest>0,Te=!!y.alphaHash,Ye=!!y.extensions,de=zi;y.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(de=r.toneMapping);let et=Y?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:U,defines:y.defines,customVertexShaderID:q,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:He,batchingColor:He&&L._colorsTexture!==null,instancing:oe,instancingColor:oe&&L.instanceColor!==null,instancingMorph:oe&&L.morphTexture!==null,outputColorSpace:Oe===null?r.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Be,envMap:Ce,envMapMode:Ce&&G.mapping,envMapPMREM:Y,envMapMaxLod:Y?et.length-1:null,envMapSize:Y?et[0].width:null,aoMap:ie,lightMap:ae,bumpMap:Ie,normalMap:me,displacementMap:Qe,emissiveMap:ke,normalMapObjectSpace:me&&y.normalMapType===md,normalMapTangentSpace:me&&y.normalMapType===Xa,packedNormalMap:me&&y.normalMapType===Xa&&By(y.normalMap.format),metalnessMap:rt,roughnessMap:ht,anisotropy:ft,anisotropyMap:Ze,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Lt,diffuseRoughnessMap:ce,dispersion:ot,retroreflection:yt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:Rt,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:Le,transmission:Ve,transmissionMap:P,thicknessMap:J,gradientMap:he,opaque:y.transparent===!1&&y.blending===Es&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ee,alphaHash:Te,combine:y.combine,mapUv:Se&&f(y.map.channel),aoMapUv:ie&&f(y.aoMap.channel),lightMapUv:ae&&f(y.lightMap.channel),bumpMapUv:Ie&&f(y.bumpMap.channel),normalMapUv:me&&f(y.normalMap.channel),displacementMapUv:Qe&&f(y.displacementMap.channel),emissiveMapUv:ke&&f(y.emissiveMap.channel),metalnessMapUv:rt&&f(y.metalnessMap.channel),roughnessMapUv:ht&&f(y.roughnessMap.channel),anisotropyMapUv:Ze&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:ee&&f(y.specularMap.channel),specularColorMapUv:_e&&f(y.specularColorMap.channel),specularIntensityMapUv:Le&&f(y.specularIntensityMap.channel),transmissionMapUv:P&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:pe&&f(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||ft),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Se||pe),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ni,flipSided:y.side===ii,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let S=u[y.type],I;if(S){let A=Vi[S];I=sn.clone(A.uniforms)}else I=y.uniforms;return I}function T(y,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Ny(r,S,y,n),c.push(I),h.set(S,I)),I}function x(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function Fy(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function ky(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Jd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function jd(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,g){let v=r[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},r[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(u,f,p,_,m,g);p.transmission>0?i.push(T):p.transparent===!0?n.push(T):t.push(T)}function c(u,f,p,_,m,g){let v=a(u,f,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||ky),i.length>1&&i.sort(f||Jd),n.length>1&&n.sort(f||Jd)}function d(){for(let u=e,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function zy(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new jd,r.set(i,[o])):n>=s.length?(o=new jd,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Hy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ge};break;case"SpotLight":t={position:new R,direction:new R,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function Gy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function Wy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Xy(r){let e=new Hy,t=Gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new R,s=new gt,o=new gt;function a(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,T=0,x=0,w=0,E=0,y=0,S=0,I=0;c.sort(Wy);for(let L=0,F=c.length;L<F;L++){let D=c[L],k=D.color,z=D.intensity,K=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_n?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*z,d+=k.g*z,u+=k.b*z;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=G;let j=H.getViewportCount();for(let te=0;te<j;te++)i.sunShadowMatrix[_+te]=H.getMatrix(te),i.sunShadowCascade[_+te]=H._cascadeData[te];_+=j,p++}i.sun[f]=ne,f++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=ne,m++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(k).multiplyScalar(z),ne.distance=K,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[v]=ne;let H=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,H.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[v]=H.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=G,y++}v++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(k).multiplyScalar(z),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=ne,T++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=ne,g++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(z),ne.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[x]=ne,x++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==x||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=x,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=y,A.numSpotMaps=S,i.version=Vy++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let x=c[v];if(x.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(x.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Qd(r){let e=new Xy(r),t=[],i=[],n=[];function s(d){h.camera=d,t.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yy(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new Qd(r),e.set(n,[a])):s>=o.length?(a=new Qd(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Jy(r,e,t){let i=new dn,n=new ue,s=new ue,o=new St,a=new qo,l=new $o,c={},h=t.maxTextureSize,d={[gn]:ii,[ii]:gn,[ni]:ni},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:qy,fragmentShader:$y}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new At;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new N(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===oa&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let I=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(tn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=E.length;k<z;k++){let K=E[k],G=K.shadow;if(G===void 0){qe("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let ne=G.getFrameExtents();n.multiply(ne),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ne.x),n.x=s.x*ne.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ne.y),n.y=s.y*ne.y,G.mapSize.y=s.y));let H=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ss){if(K.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ut(n.x,n.y,{format:_n,type:Wt,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new en(n.x,n.y,pi),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=Ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt}else K.isPointLight?(G.map=new Hr(n.x),G.map.depthTexture=new tr(n.x,Ci)):(G.map=new Ut(n.x,n.y),G.map.depthTexture=new en(n.x,n.y,Ci)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=Ui,this.type===br?(G.map.depthTexture.compareFunction=H?Sc:Mc,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,S);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let te=0;te<$;te++){let le=G.getCamera(te);if(K.isPointLight){let U=G.camera,q=G.matrix,be=K.distance||U.far;be!==U.far&&(U.far=be,U.updateProjectionMatrix()),kr.setFromMatrixPosition(K.matrixWorld),U.position.copy(kr),Nc.copy(U.position),Nc.add(Ky[te]),U.up.copy(Zy[te]),U.lookAt(Nc),U.updateMatrixWorld(),q.makeTranslation(-kr.x,-kr.y,-kr.z),eu.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G._frustum.setFromProjectionMatrix(eu,U.coordinateSystem,U.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,te),r.clear();else{te===0&&(r.setRenderTarget(G.map),r.clear());let U=G.getViewport(te);o.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),F.viewport(o)}i=G.getFrustum(te),x(y,S,le,K,j,this.type)}G.isPointLightShadow!==!0&&this.type===Ss&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,A,L)};function v(E,y){let S=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ut(n.x,n.y,{format:_n,type:Wt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(y,null,S,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(y,null,S,f,_,null)}function T(E,y,S,I){let A=null,L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=A.uuid,D=y.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let z=k[D];z===void 0&&(z=A.clone(),k[D]=z,y.addEventListener("dispose",w)),A=z}if(A.visible=y.visible,A.wireframe=y.wireframe,I===Ss?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=r.properties.get(A);F.light=S}return A}function x(E,y,S,I,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ss)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let k=e.update(E),z=E.material;if(Array.isArray(z)){let K=k.groups;for(let G=0,ne=K.length;G<ne;G++){let H=K[G],$=z[H.materialIndex];if($&&$.visible){let j=T(E,$,I,L);E.onBeforeShadow(r,E,y,S,k,j,H),r.renderBufferDirect(S,null,k,j,E,H),E.onAfterShadow(r,E,y,S,k,j,H)}}}else if(z.visible){let K=T(E,z,I,L);E.onBeforeShadow(r,E,y,S,k,K,null),r.renderBufferDirect(S,null,k,K,E,null),E.onAfterShadow(r,E,y,S,k,K,null)}}let D=E.children;for(let k=0,z=D.length;k<z;k++)x(D[k],y,S,I,A,L)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],A=E.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function jy(r,e){function t(){let P=!1,J=new St,he=null,pe=new St(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!P&&(r.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){P=Ee},setClear:function(Ee,Te,Ye,de,et){et===!0&&(Ee*=de,Te*=de,Ye*=de),J.set(Ee,Te,Ye,de),pe.equals(J)===!1&&(r.clearColor(Ee,Te,Ye,de),pe.copy(J))},reset:function(){P=!1,he=null,pe.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,he=null,pe=null,Ee=null;return{setReversed:function(Te){if(J!==Te){let Ye=e.get("EXT_clip_control");Te?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),J=Te;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(Te){Te?re(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(Te){he!==Te&&!P&&(r.depthMask(Te),he=Te)},setFunc:function(Te){if(J&&(Te=wd[Te]),pe!==Te){switch(Te){case Ao:r.depthFunc(r.NEVER);break;case Ro:r.depthFunc(r.ALWAYS);break;case Co:r.depthFunc(r.LESS);break;case ss:r.depthFunc(r.LEQUAL);break;case Io:r.depthFunc(r.EQUAL);break;case Po:r.depthFunc(r.GEQUAL);break;case Lo:r.depthFunc(r.GREATER);break;case Do:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=Te}},setLocked:function(Te){P=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,J&&(Te=1-Te),r.clearDepth(Te))},reset:function(){P=!1,he=null,pe=null,Ee=null,J=!1}}}function n(){let P=!1,J=null,he=null,pe=null,Ee=null,Te=null,Ye=null,de=null,et=null;return{setTest:function(Fe){P||(Fe?re(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!P&&(r.stencilMask(Fe),J=Fe)},setFunc:function(Fe,we,tt){(he!==Fe||pe!==we||Ee!==tt)&&(r.stencilFunc(Fe,we,tt),he=Fe,pe=we,Ee=tt)},setOp:function(Fe,we,tt){(Te!==Fe||Ye!==we||de!==tt)&&(r.stencilOp(Fe,we,tt),Te=Fe,Ye=we,de=tt)},setLocked:function(Fe){P=Fe},setClear:function(Fe){et!==Fe&&(r.clearStencil(Fe),et=Fe)},reset:function(){P=!1,J=null,he=null,pe=null,Ee=null,Te=null,Ye=null,de=null,et=null}}}let s=new t,o=new i,a=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,x=null,w=null,E=null,y=null,S=new Ge(0,0,0),I=0,A=!1,L=null,F=null,D=null,k=null,z=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=ne>=2);let $=null,j={},te=r.getParameter(r.SCISSOR_BOX),le=r.getParameter(r.VIEWPORT),U=new St().fromArray(te),q=new St().fromArray(le);function be(P,J,he,pe){let Ee=new Uint8Array(4),Te=r.createTexture();r.bindTexture(P,Te),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ye=0;Ye<he;Ye++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,pe,0,r.RGBA,r.UNSIGNED_BYTE,Ee):r.texImage2D(J+Ye,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ee);return Te}let Oe={};Oe[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Oe[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Oe[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(r.DEPTH_TEST),o.setFunc(ss),me(!1),Qe(ac),re(r.CULL_FACE),ae(tn);function re(P){h[P]!==!0&&(r.enable(P),h[P]=!0)}function oe(P){h[P]!==!1&&(r.disable(P),h[P]=!1)}function He(P,J){return P===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===J&&u[r.READ_FRAMEBUFFER]===J?!1:(r.bindFramebuffer(r.FRAMEBUFFER,J),u[r.DRAW_FRAMEBUFFER]=J,u[r.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(r.bindFramebuffer(P,J),u[P]=J,!0)}function Se(P){return P===r.FRAMEBUFFER&&(P=r.DRAW_FRAMEBUFFER),u[P]||null}function Be(P,J){let he=p,pe=!1;if(P){he=f.get(J),he===void 0&&(he=[],f.set(J,he));let Ee=P.textures;if(he.length!==Ee.length||he[0]!==r.COLOR_ATTACHMENT0){for(let Te=0,Ye=Ee.length;Te<Ye;Te++)he[Te]=r.COLOR_ATTACHMENT0+Te;he.length=Ee.length,pe=!0}}else he[0]!==r.BACK&&(he[0]=r.BACK,pe=!0);pe&&r.drawBuffers(he)}function Ce(P){return _!==P?(r.useProgram(P),_=P,!0):!1}let Y={[On]:r.FUNC_ADD,[$h]:r.FUNC_SUBTRACT,[Kh]:r.FUNC_REVERSE_SUBTRACT};Y[Zh]=r.MIN,Y[Jh]=r.MAX;let ie={[jh]:r.ZERO,[Qh]:r.ONE,[ed]:r.SRC_COLOR,[hc]:r.SRC_ALPHA,[od]:r.SRC_ALPHA_SATURATE,[sd]:r.DST_COLOR,[id]:r.DST_ALPHA,[td]:r.ONE_MINUS_SRC_COLOR,[dc]:r.ONE_MINUS_SRC_ALPHA,[rd]:r.ONE_MINUS_DST_COLOR,[nd]:r.ONE_MINUS_DST_ALPHA,[ad]:r.CONSTANT_COLOR,[ld]:r.ONE_MINUS_CONSTANT_COLOR,[cd]:r.CONSTANT_ALPHA,[hd]:r.ONE_MINUS_CONSTANT_ALPHA};function ae(P,J,he,pe,Ee,Te,Ye,de,et,Fe){if(P===tn){m===!0&&(oe(r.BLEND),m=!1);return}if(m===!1&&(re(r.BLEND),m=!0),P!==qh){if(P!==g||Fe!==A){if((v!==On||w!==On)&&(r.blendEquation(r.FUNC_ADD),v=On,w=On),Fe)switch(P){case Es:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fi:r.blendFunc(r.ONE,r.ONE);break;case lc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case cc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case Es:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case lc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}T=null,x=null,E=null,y=null,S.set(0,0,0),I=0,g=P,A=Fe}return}Ee=Ee||J,Te=Te||he,Ye=Ye||pe,(J!==v||Ee!==w)&&(r.blendEquationSeparate(Y[J],Y[Ee]),v=J,w=Ee),(he!==T||pe!==x||Te!==E||Ye!==y)&&(r.blendFuncSeparate(ie[he],ie[pe],ie[Te],ie[Ye]),T=he,x=pe,E=Te,y=Ye),(de.equals(S)===!1||et!==I)&&(r.blendColor(de.r,de.g,de.b,et),S.copy(de),I=et),g=P,A=!1}function Ie(P,J){P.side===ni?oe(r.CULL_FACE):re(r.CULL_FACE);let he=P.side===ii;J&&(he=!he),me(he),P.blending===Es&&P.transparent===!1?ae(tn):ae(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let pe=P.stencilWrite;a.setTest(pe),pe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)}function me(P){L!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),L=P)}function Qe(P){P!==Xh?(re(r.CULL_FACE),P!==F&&(P===ac?r.cullFace(r.BACK):P===Yh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),F=P}function ke(P){P!==D&&(G&&r.lineWidth(P),D=P)}function rt(P,J,he){P?(re(r.POLYGON_OFFSET_FILL),(k!==J||z!==he)&&(k=J,z=he,o.getReversed()&&(J=-J,he=-he),r.polygonOffset(J,he))):oe(r.POLYGON_OFFSET_FILL)}function ht(P){P?re(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)}function ft(P){P===void 0&&(P=r.TEXTURE0+K-1),$!==P&&(r.activeTexture(P),$=P)}function B(P,J,he){he===void 0&&($===null?he=r.TEXTURE0+K-1:he=$);let pe=j[he];pe===void 0&&(pe={type:void 0,texture:void 0},j[he]=pe),(pe.type!==P||pe.texture!==J)&&($!==he&&(r.activeTexture(he),$=he),r.bindTexture(P,J||Oe[P]),pe.type=P,pe.texture=J)}function Lt(){let P=j[$];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ot(){try{r.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function yt(){try{r.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ge(){try{r.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Rt(){try{r.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function Ve(){try{r.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Ze(){try{r.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function C(){try{r.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function M(){try{r.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function V(){try{r.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function ce(){try{r.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function se(P){return d[P]!==void 0?d[P]:r.getParameter(P)}function ye(P,J){d[P]!==J&&(r.pixelStorei(P,J),d[P]=J)}function xe(P){U.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),U.copy(P))}function Q(P){q.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function ee(P,J){let he=c.get(J);he===void 0&&(he=new WeakMap,c.set(J,he));let pe=he.get(P);pe===void 0&&(pe=r.getUniformBlockIndex(J,P.name),r.uniformBlockBinding(J,pe,pe),he.set(P,pe))}function _e(P,J,he){let Ee=c.get(J).get(P);l[Ee]!==he&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ee,he),l[Ee]=he)}function Le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,j={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,x=null,w=null,E=null,y=null,S=new Ge(0,0,0),I=0,A=!1,L=null,F=null,D=null,k=null,z=null,U.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:oe,bindFramebuffer:He,getBoundFramebuffer:Se,drawBuffers:Be,useProgram:Ce,setBlending:ae,setMaterial:Ie,setFlipSided:me,setCullFace:Qe,setLineWidth:ke,setPolygonOffset:rt,setScissorTest:ht,activeTexture:ft,bindTexture:B,unbindTexture:Lt,compressedTexImage2D:ot,compressedTexImage3D:yt,texImage2D:V,texImage3D:ce,pixelStorei:ye,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:M,texSubImage2D:ge,texSubImage3D:Rt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ze,scissor:xe,viewport:Q,reset:Le}}function Qy(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return m?new OffscreenCanvas(C,M):Xs("canvas")}function v(C,M,V){let ce=1,se=Ze(C);if((se.width>V||se.height>V)&&(ce=V/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(ce*se.width),xe=Math.floor(ce*se.height);u===void 0&&(u=g(ye,xe));let Q=M?g(ye,xe):u;return Q.width=ye,Q.height=xe,Q.getContext("2d").drawImage(C,0,0,ye,xe),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+xe+")."),Q}else return"data"in C&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function T(C){return C.type===pi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){r.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(C,M,V,ce,se,ye=!1){if(C!==null){if(r[C]!==void 0)return r[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;ce&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===r.RED&&(V===r.FLOAT&&(Q=r.R32F),V===r.HALF_FLOAT&&(Q=r.R16F),V===r.UNSIGNED_BYTE&&(Q=r.R8),V===r.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),V===r.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),M===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.R8UI),V===r.UNSIGNED_SHORT&&(Q=r.R16UI),V===r.UNSIGNED_INT&&(Q=r.R32UI),V===r.BYTE&&(Q=r.R8I),V===r.SHORT&&(Q=r.R16I),V===r.INT&&(Q=r.R32I)),M===r.RG&&(V===r.FLOAT&&(Q=r.RG32F),V===r.HALF_FLOAT&&(Q=r.RG16F),V===r.UNSIGNED_BYTE&&(Q=r.RG8),V===r.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),V===r.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RG8UI),V===r.UNSIGNED_SHORT&&(Q=r.RG16UI),V===r.UNSIGNED_INT&&(Q=r.RG32UI),V===r.BYTE&&(Q=r.RG8I),V===r.SHORT&&(Q=r.RG16I),V===r.INT&&(Q=r.RG32I)),M===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),V===r.UNSIGNED_INT&&(Q=r.RGB32UI),V===r.BYTE&&(Q=r.RGB8I),V===r.SHORT&&(Q=r.RGB16I),V===r.INT&&(Q=r.RGB32I)),M===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),V===r.UNSIGNED_INT&&(Q=r.RGBA32UI),V===r.BYTE&&(Q=r.RGBA8I),V===r.SHORT&&(Q=r.RGBA16I),V===r.INT&&(Q=r.RGBA32I)),M===r.RGB&&(V===r.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),V===r.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),M===r.RGBA){let ee=ye?Ws:lt.getTransfer(se);V===r.FLOAT&&(Q=r.RGBA32F),V===r.HALF_FLOAT&&(Q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Q=ee===pt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),V===r.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,M){let V;return C?M===null||M===Ci||M===Fn?V=r.DEPTH24_STENCIL8:M===pi?V=r.DEPTH32F_STENCIL8:M===bs&&(V=r.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===Fn?V=r.DEPTH_COMPONENT24:M===pi?V=r.DEPTH_COMPONENT32F:M===bs&&(V=r.DEPTH_COMPONENT16),V}function S(C,M){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==wt&&C.minFilter!==Qt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);i.get(C).__ref=M,p.add(M),_.register(C,M,M)}function A(C){let M=i.get(C).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function L(C){D(C.target)}function F(C){k(C.target)}function D(C){C.removeEventListener("dispose",L),A(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",F),A(C),ne(C)}function z(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):D(M))}p.clear(),d.clear()}function K(C){let M=i.get(C);if(M.__webglInit===void 0)return;let V=C.source,ce=f.get(V);if(ce){let se=ce[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(C),Object.keys(ce).length===0&&f.delete(V)}i.remove(C)}function G(C){let M=i.get(C);r.deleteTexture(M.__webglTexture);let V=C.source,ce=f.get(V);delete ce[M.__cacheKey],o.memory.textures--}function ne(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ye=0;ye<M.__webglFramebuffer[se].length;ye++)r.deleteFramebuffer(M.__webglFramebuffer[se][ye]);else r.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)r.deleteFramebuffer(M.__webglFramebuffer[se]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=C.textures;for(let se=0,ye=ce.length;se<ye;se++){let xe=i.get(ce[se]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(ce[se])}i.remove(C)}let H=0;function $(){H=0}function j(){return H}function te(C){H=C}function le(){let C=H;return C>=n.maxTextures&&qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,C}function U(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let V=i.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ce=C.image;if(ce===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+M)}function be(C,M){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ae(V,C,M);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+M)}function Oe(C,M){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ae(V,C,M);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+M)}function re(C,M){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Ie(V,C,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+M)}let oe={[Pn]:r.REPEAT,[Bi]:r.CLAMP_TO_EDGE,[No]:r.MIRRORED_REPEAT},He={[wt]:r.NEAREST,[aa]:r.NEAREST_MIPMAP_NEAREST,[pc]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[fd]:r.LINEAR_MIPMAP_NEAREST,[Un]:r.LINEAR_MIPMAP_LINEAR},Se={[yd]:r.NEVER,[Ec]:r.ALWAYS,[_d]:r.LESS,[Mc]:r.LEQUAL,[xd]:r.EQUAL,[Sc]:r.GEQUAL,[vd]:r.GREATER,[Md]:r.NOTEQUAL};function Be(C,M){let V=M.magFilter,ce=M.minFilter;if(M.type===pi&&M.format!==Ui&&M.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((V!==wt||ce!==wt&&ce!==aa)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=wt,ce=ce!==wt&&ce!==Qt&&M.mipmaps.length>0?aa:wt),r.texParameteri(C,r.TEXTURE_WRAP_S,oe[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,oe[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,oe[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,He[V]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,He[ce]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==pc&&M.minFilter!==Un||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ce(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),I(M));let ce=M.source,se=f.get(ce);se===void 0&&(se={},f.set(ce,se));let ye=U(M);if(ye!==C.__cacheKey){se[ye]===void 0&&(se[ye]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[ye].usedTimes++;let xe=se[C.__cacheKey];xe!==void 0&&(se[C.__cacheKey].usedTimes--,xe.usedTimes===0&&G(M)),C.__cacheKey=ye,C.__webglTexture=se[ye].texture}return V}function Y(C,M,V){return Math.floor(Math.floor(C/V)/M)}function ie(C,M,V,ce){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,V,ce,M.data);else{ye.sort((Le,P)=>Le.start-P.start);let xe=0;for(let Le=1;Le<ye.length;Le++){let P=ye[xe],J=ye[Le],he=P.start+P.count,pe=Y(J.start,M.width,4),Ee=Y(P.start,M.width,4);J.start<=he+1&&pe===Ee&&Y(J.start+J.count-1,M.width,4)===pe?P.count=Math.max(P.count,J.start+J.count-P.start):(++xe,ye[xe]=J)}ye.length=xe+1;let Q=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),_e=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Le=0,P=ye.length;Le<P;Le++){let J=ye[Le],he=Math.floor(J.start/4),pe=Math.ceil(J.count/4),Ee=he%M.width,Te=Math.floor(he/M.width),Ye=pe,de=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(r.TEXTURE_2D,0,Ee,Te,Ye,de,V,ce,M.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function ae(C,M,V){let ce=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=r.TEXTURE_3D);let se=Ce(C,M),ye=M.source;t.bindTexture(ce,C.__webglTexture,r.TEXTURE0+V);let xe=i.get(ye);if(ye.version!==xe.__version||se===!0){if(t.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=lt.getPrimaries(lt.workingColorSpace),et=M.colorSpace===Pi?null:lt.getPrimaries(M.colorSpace),Fe=M.colorSpace===Pi||de===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,n.maxTextureSize);ee=Ve(M,ee);let _e=s.convert(M.format,M.colorSpace),Le=s.convert(M.type),P=E(M.internalFormat,_e,Le,M.normalized,M.colorSpace,M.isVideoTexture);Be(ce,M);let J,he=M.mipmaps,pe=M.isVideoTexture!==!0,Ee=xe.__version===void 0||se===!0,Te=ye.dataReady,Ye=S(M,ee);if(M.isDepthTexture)P=y(M.format===Hi,M.type),Ee&&(pe?t.texStorage2D(r.TEXTURE_2D,1,P,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,P,ee.width,ee.height,0,_e,Le,null));else if(M.isDataTexture)if(he.length>0){pe&&Ee&&t.texStorage2D(r.TEXTURE_2D,Ye,P,he[0].width,he[0].height);for(let de=0,et=he.length;de<et;de++)J=he[de],pe?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,J.width,J.height,_e,Le,J.data):t.texImage2D(r.TEXTURE_2D,de,P,J.width,J.height,0,_e,Le,J.data);M.generateMipmaps=!1}else pe?(Ee&&t.texStorage2D(r.TEXTURE_2D,Ye,P,ee.width,ee.height),Te&&ie(M,ee,_e,Le)):t.texImage2D(r.TEXTURE_2D,0,P,ee.width,ee.height,0,_e,Le,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,P,he[0].width,he[0].height,ee.depth);for(let de=0,et=he.length;de<et;de++)if(J=he[de],M.format!==Ii)if(_e!==null)if(pe){if(Te)if(M.layerUpdates.size>0){let Fe=Pc(J.width,J.height,M.format,M.type);for(let we of M.layerUpdates){let tt=J.data.subarray(we*Fe/J.data.BYTES_PER_ELEMENT,(we+1)*Fe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,we,J.width,J.height,1,_e,tt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,_e,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,de,P,J.width,J.height,ee.depth,0,J.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,_e,Le,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,de,P,J.width,J.height,ee.depth,0,_e,Le,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&Ee&&t.texStorage2D(r.TEXTURE_2D,Ye,P,he[0].width,he[0].height);for(let de=0,et=he.length;de<et;de++)J=he[de],M.format!==Ii?_e!==null?pe?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,de,0,0,J.width,J.height,_e,J.data):t.compressedTexImage2D(r.TEXTURE_2D,de,P,J.width,J.height,0,J.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,J.width,J.height,_e,Le,J.data):t.texImage2D(r.TEXTURE_2D,de,P,J.width,J.height,0,_e,Le,J.data)}else if(M.isDataArrayTexture)if(pe){if(Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,P,ee.width,ee.height,ee.depth),Te)if(M.layerUpdates.size>0){let de=Pc(ee.width,ee.height,M.format,M.type);for(let et of M.layerUpdates){let Fe=ee.data.subarray(et*de/ee.data.BYTES_PER_ELEMENT,(et+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,_e,Le,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Le,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,_e,Le,ee.data);else if(M.isData3DTexture)pe?(Ee&&t.texStorage3D(r.TEXTURE_3D,Ye,P,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Le,ee.data)):t.texImage3D(r.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,_e,Le,ee.data);else if(M.isFramebufferTexture){if(Ee)if(pe)t.texStorage2D(r.TEXTURE_2D,Ye,P,ee.width,ee.height);else{let de=ee.width,et=ee.height;for(let Fe=0;Fe<Ye;Fe++)t.texImage2D(r.TEXTURE_2D,Fe,P,de,et,0,_e,Le,null),de>>=1,et>>=1}}else if(M.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let de=r.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==de){de.appendChild(ee),d.add(M),de.onpaint=tt=>{let Dt=tt.changedElements;for(let vi of d)Dt.includes(vi.image)&&(vi.needsUpdate=!0)},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize(ee)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;de.requestPaint();return}let Fe=Math.ceil(et.width),we=Math.ceil(et.height);if(Fe===0||we===0)return;(Ee||C.__width!==Fe||C.__height!==we)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Fe,we,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=Fe,C.__height=we),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ee,{width:Fe,height:we}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(he.length>0){if(pe&&Ee){let de=Ze(he[0]);t.texStorage2D(r.TEXTURE_2D,Ye,P,de.width,de.height)}for(let de=0,et=he.length;de<et;de++)J=he[de],pe?Te&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,_e,Le,J):t.texImage2D(r.TEXTURE_2D,de,P,_e,Le,J);M.generateMipmaps=!1}else if(pe){if(Ee){let de=Ze(ee);t.texStorage2D(r.TEXTURE_2D,Ye,P,de.width,de.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Le,ee)}else t.texImage2D(r.TEXTURE_2D,0,P,_e,Le,ee);T(M)&&M.mipmapsAutoUpdate===!0&&x(ce),xe.__version=ye.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ie(C,M,V){if(M.image.length!==6)return;let ce=Ce(C,M),se=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);let ye=i.get(se);if(se.version!==ye.__version||ce===!0){t.activeTexture(r.TEXTURE0+V);let xe=lt.getPrimaries(lt.workingColorSpace),Q=M.colorSpace===Pi?null:lt.getPrimaries(M.colorSpace),ee=M.colorSpace===Pi||xe===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,P=[];for(let we=0;we<6;we++)!_e&&!Le?P[we]=v(M.image[we],!0,n.maxCubemapSize):P[we]=Le?M.image[we].image:M.image[we],P[we]=Ve(M,P[we]);let J=P[0],he=s.convert(M.format,M.colorSpace),pe=s.convert(M.type),Ee=E(M.internalFormat,he,pe,M.normalized,M.colorSpace),Te=M.isVideoTexture!==!0,Ye=ye.__version===void 0||ce===!0,de=se.dataReady,et=S(M,J);Be(r.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(Ee=y(M.format===Hi,M.type),Ye)if(Te)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,J.width,J.height,0,he,pe,null)}else if(_e){Te&&Ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,et,Ee,J.width,J.height);for(let we=0;we<6;we++){Fe=P[we].mipmaps;for(let tt=0;tt<Fe.length;tt++){let Dt=Fe[tt];M.format!==Ii?he!==null?Te?de&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,0,0,Dt.width,Dt.height,he,Dt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,Ee,Dt.width,Dt.height,0,Dt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,0,0,Dt.width,Dt.height,he,pe,Dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,Ee,Dt.width,Dt.height,0,he,pe,Dt.data)}}}else{if(Fe=M.mipmaps,Te&&Ye){Fe.length>0&&et++;let we=Ze(P[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,et,Ee,we.width,we.height)}for(let we=0;we<6;we++)if(Le){Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,P[we].width,P[we].height,he,pe,P[we].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,P[we].width,P[we].height,0,he,pe,P[we].data);for(let tt=0;tt<Fe.length;tt++){let vi=Fe[tt].image[we].image;Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,0,0,vi.width,vi.height,he,pe,vi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,Ee,vi.width,vi.height,0,he,pe,vi.data)}}else{Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,he,pe,P[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,he,pe,P[we]);for(let tt=0;tt<Fe.length;tt++){let Dt=Fe[tt];Te?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,0,0,he,pe,Dt.image[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,Ee,he,pe,Dt.image[we])}}}T(M)&&M.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),ye.__version=se.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,V,ce,se,ye){let xe=s.convert(V.format,V.colorSpace),Q=s.convert(V.type),ee=E(V.internalFormat,xe,Q,V.normalized,V.colorSpace),_e=i.get(M),Le=i.get(V);if(Le.__renderTarget=M,!_e.__hasExternalTextures){let P=Math.max(1,M.width>>ye),J=Math.max(1,M.height>>ye);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,ee,P,J,M.depth,0,xe,Q,null):t.texImage2D(se,ye,ee,P,J,0,xe,Q,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ge(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,se,Le.__webglTexture,0,yt(M)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ce,se,Le.__webglTexture,ye),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(C,M,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){let ce=M.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,ye=y(M.stencilBuffer,se),xe=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt(M),ye,M.width,M.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt(M),ye,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ye,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,C)}else{let ce=M.textures;for(let se=0;se<ce.length;se++){let ye=ce[se],xe=s.convert(ye.format,ye.colorSpace),Q=s.convert(ye.type),ee=E(ye.internalFormat,xe,Q,ye.normalized,ye.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt(M),ee,M.width,M.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt(M),ee,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ee,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ke(C,M,V){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(M.depthTexture);se.__renderTarget=M;let ye=ce?M.depthTexture.image[0]:M.depthTexture.image;(!se.__webglTexture||ye.width!==M.width||ye.height!==M.height)&&(ye.width=M.width,ye.height=M.height,M.depthTexture.needsUpdate=!0),ce?re(M.depthTexture,0):q(M.depthTexture,0);let xe=se.__webglTexture,Q=yt(M),ee=ce?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,_e=M.depthTexture.format===Hi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ui)ge(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ee,xe,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ee,xe,0);else if(M.depthTexture.format===Hi)ge(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ee,xe,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let M=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ce}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)ke(M.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],C,0):ke(M.__webglFramebuffer,C,0);else if(V){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=r.createRenderbuffer(),Qe(M.__webglDepthbuffer[ce],C,!1);else{let se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[ce];r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),Qe(M.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ye)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ht(C,M,V){let ce=i.get(C);M!==void 0&&me(ce.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&rt(C)}function ft(C){let M=C.texture,V=i.get(C),ce=i.get(M);C.addEventListener("dispose",F),I(C);let se=C.textures,ye=C.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture()),ce.__version=M.version,o.memory.textures++),ye){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)V.__webglFramebuffer[Q][ee]=r.createFramebuffer()}else V.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[Q]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(xe)for(let Q=0,ee=se.length;Q<ee;Q++){let _e=i.get(se[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&ge(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ee=se[Q];V.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let _e=s.convert(ee.format,ee.colorSpace),Le=s.convert(ee.type),P=E(ee.internalFormat,_e,Le,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),J=yt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,P,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Qe(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ye){t.bindTexture(r.TEXTURE_CUBE_MAP,ce.__webglTexture),Be(r.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)me(V.__webglFramebuffer[Q][ee],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else me(V.__webglFramebuffer[Q],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?x(r.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,ee=se.length;Q<ee;Q++){let _e=se[Q],Le=i.get(_e),P=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(P,Le.__webglTexture),Be(P,_e),me(V.__webglFramebuffer,C,_e,r.COLOR_ATTACHMENT0+Q,P,0),T(_e)&&x(P)}t.unbindTexture()}else{let Q=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),Be(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)me(V.__webglFramebuffer[ee],C,M,r.COLOR_ATTACHMENT0,Q,ee);else me(V.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,Q,0);T(M)?x(Q):M.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function B(C){let M=C.textures;for(let V=0,ce=M.length;V<ce;V++){let se=M[V];if(T(se)&&se.mipmapsAutoUpdate===!0){let ye=w(C),xe=i.get(se).__webglTexture;t.bindTexture(ye,xe),x(ye),t.unbindTexture()}}}let Lt=[];function ot(C){if(C.samples>0){if(ge(C)===!1){let M=C.textures,V=C.width,ce=C.height,se=r.COLOR_BUFFER_BIT,ye=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=i.get(C),Q=M.length>1;if(Q)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Le=i.get(M[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Le,0)}r.blitFramebuffer(0,0,V,ce,0,0,V,ce,se,r.NEAREST),l===!0&&(Lt.length=0,Lt.push(r.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Lt.push(ye),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Le=i.get(M[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,Le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function yt(C){return Math.min(n.maxSamples,C.samples)}function ge(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ve(C,M){let V=C.colorSpace,ce=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Vs&&V!==Pi&&(lt.getTransfer(V)===pt?(ce!==Ii||se!==ri)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",V)),M}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=te,this.setTexture2D=q,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=re,this.rebindTextures=ht,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge,this.dispose=z}function e_(r,e){function t(i,n=Pi){let s,o=lt.getTransfer(n);if(i===ri)return r.UNSIGNED_BYTE;if(i===ca)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ha)return r.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===mc)return r.BYTE;if(i===gc)return r.SHORT;if(i===bs)return r.UNSIGNED_SHORT;if(i===la)return r.INT;if(i===Ci)return r.UNSIGNED_INT;if(i===pi)return r.FLOAT;if(i===Wt)return r.HALF_FLOAT;if(i===xc)return r.ALPHA;if(i===vc)return r.RGB;if(i===Ii)return r.RGBA;if(i===Ui)return r.DEPTH_COMPONENT;if(i===Hi)return r.DEPTH_STENCIL;if(i===da)return r.RED;if(i===ua)return r.RED_INTEGER;if(i===_n)return r.RG;if(i===fa)return r.RG_INTEGER;if(i===pa)return r.RGBA_INTEGER;if(i===Dr||i===Nr||i===Or||i===Br)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===ya||i===_a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xa||i===va||i===Ma||i===Sa||i===Ea||i===Ur||i===ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xa||i===va)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ma)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sa)return s.COMPRESSED_R11_EAC;if(i===Ea)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ur)return s.COMPRESSED_RG11_EAC;if(i===ba)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ta||i===wa||i===Aa||i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Da||i===Na||i===Oa||i===Ba||i===Ua||i===Fa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ta)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Aa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ia)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===La)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Da)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===za||i===Ha)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ka)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ga||i===Va||i===Fr||i===Wa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}function s_(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Rc(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ii&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ii&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,x=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(du),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function r_(r,e,t,i){let n={},s={};function o(v,T){let x=T.program;i.uniformBlockBinding(v,x,n[v.id])}function a(v,T){let x=n[v.id];x===void 0&&(p(v),x=l(v),n[v.id]=x,v.addEventListener("dispose",m));let w=T.program;i.updateUBOMapping(v,w);let E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let T=r.createBuffer(),x=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,x,w),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=n[v.id],x=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,y=x.length;E<y;E++){let S=x[E];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)h(S[I],E,I,w);else h(S,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,T,x,w){if(u(v,T,x,w)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let A=y[I],L=_(A,!0);d(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function d(v,T,x){typeof v=="number"||typeof v=="boolean"?T[x]=v:v.isMatrix3?(T[x]=v.elements[0],T[x+1]=v.elements[1],T[x+2]=v.elements[2],T[x+3]=0,T[x+4]=v.elements[3],T[x+5]=v.elements[4],T[x+6]=v.elements[5],T[x+7]=0,T[x+8]=v.elements[6],T[x+9]=v.elements[7],T[x+10]=v.elements[8],T[x+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-x),x):v.toArray(T,x)}function u(v,T,x,w){let E=v.value,y=T+"_"+x;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);let S=w[y],I=!1;for(let A=0;A<E.length;A++)f(E[A],S,A)===!0&&(I=!0);return I}return f(E,w,y)}function f(v,T,x){if(T[x]===void 0)return typeof v=="number"||typeof v=="boolean"?T[x]=v:ArrayBuffer.isView(v)?T[x]=v.slice():T[x]=v.clone(),!0;{let w=T[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let T=v.uniforms,x=0,w=16;for(let y=0,S=T.length;y<S;y++){let I=Array.isArray(T[y])?T[y]:[T[y]];for(let A=0,L=I.length;A<L;A++){let F=I[A],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(T[y])||Array.isArray(F.value),z=x;for(let G=0,ne=D.length;G<ne;G++){let H=D[G],$=_(H,k),j=x%w,te=j%$.boundary,le=j+te;x+=te,le!==0&&w-le<$.storage&&(x+=w-le),G===0&&(z=x),x+=$.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((x-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let E=x%w;return E>0&&(x+=w-E),v.__size=x,v.__cache={},this}function _(v,T){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let T=v.target;T.removeEventListener("dispose",m),r.deleteBuffer(n[T.id]),delete n[T.id],delete s[T.id]}function g(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:o,update:a,dispose:g}}function a_(){return Gi===null&&(Gi=new js(o_,16,16,_n,Wt),Gi.name="DFG_LUT",Gi.minFilter=Qt,Gi.magFilter=Qt,Gi.wrapS=Bi,Gi.wrapT=Bi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Mp,Sp,Ep,bp,Tp,wp,Ap,Rp,Cp,Ip,Pp,Lp,Dp,Np,Op,Bp,Up,Fp,kp,zp,Hp,Gp,Vp,Wp,Xp,Yp,qp,$p,Kp,Zp,Jp,jp,Qp,em,tm,im,nm,sm,rm,om,am,lm,cm,hm,dm,um,fm,pm,mm,gm,ym,_m,xm,vm,Mm,Sm,Em,bm,Tm,wm,Am,Rm,Cm,Im,Pm,Lm,Dm,Nm,Om,Bm,Um,Fm,km,zm,Hm,Gm,Vm,Wm,Xm,Ym,qm,$m,Km,Zm,Jm,jm,Qm,e0,t0,i0,n0,s0,r0,o0,a0,l0,c0,h0,d0,u0,f0,p0,m0,g0,y0,_0,x0,v0,M0,S0,E0,b0,T0,w0,A0,R0,C0,I0,P0,L0,D0,N0,O0,B0,U0,F0,k0,z0,H0,G0,V0,W0,X0,Y0,q0,$0,K0,Z0,J0,j0,Q0,it,Hr,Ka,eg,Bd,tg,Oc,Re,Vi,qa,ng,iu,Ud,cg,hg,nu,su,dg,ug,fg,Ja,bg,ru,ou,au,lu,cu,hu,Fd,kd,zd,Hd,Gd,Bc,Uc,Fc,Dc,ws,fy,py,Xd,_y,$a,by,wy,Ry,Iy,Ly,Oy,zc,Hc,Vy,qy,$y,Ky,Zy,eu,kr,Nc,t_,i_,Gc,Vc,n_,du,o_,Gi,ja,Xt=xt(()=>{Lc();Lc();Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ANISOTROPY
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,q0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Mp,alphahash_pars_fragment:Sp,alphamap_fragment:Ep,alphamap_pars_fragment:bp,alphatest_fragment:Tp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Np,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:kp,color_fragment:zp,color_pars_fragment:Hp,color_pars_vertex:Gp,color_vertex:Vp,common:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Yp,displacementmap_vertex:qp,emissivemap_fragment:$p,emissivemap_pars_fragment:Kp,colorspace_fragment:Zp,colorspace_pars_fragment:Jp,envmap_fragment:jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:im,fog_vertex:nm,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:dm,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:ym,lights_physical_pars_fragment:_m,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:Mm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:wm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Nm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:qm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:n0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:d0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:y0,uv_vertex:_0,worldpos_vertex:x0,background_vert:v0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:E0,cube_vert:b0,cube_frag:T0,depth_vert:w0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:N0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:k0,meshnormal_vert:z0,meshnormal_frag:H0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:Y0,meshtoon_frag:q0,points_vert:$0,points_frag:K0,shadow_vert:Z0,shadow_frag:J0,sprite_vert:j0,sprite_frag:Q0},Hr=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new er(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ae(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:tn});s.uniforms.tEquirect.value=t;let o=new N(n,s),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Qt),new Ms(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},Ka=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new N(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===nn||e.mapping===yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};eg=256,Bd=256,tg=512,Oc=class{constructor(e){this._cubeMapGenerator=new Ka(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Ya(6/s),16),eg),a=Math.min(2*o,Bd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Za(o,!1,!1),i.texture.minFilter=Qt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ig());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===nn||e.mapping===yn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ya(n),Bd),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Za(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Vi={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vi.physical={uniforms:Jt([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};qa={r:0,b:0,g:0},ng=new gt,iu=new Je;iu.set(-1,0,0,0,1,0,0,0,1);Ud=256,cg=3,hg=20,nu=256,su=16,dg=3,ug=new R,fg=new Ge,Ja=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ka(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=ug}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(fg));let m=new Ms(i,n,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,Ya(e))}_fromTexture(e,t){e.mapping===nn||e.mapping===yn?this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Za(e,!1,!1),i=Math.log2(e)-cg;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Za(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/su);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-dg)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(nu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};bg={[Tr]:"LINEAR_TONE_MAPPING",[wr]:"REINHARD_TONE_MAPPING",[Ar]:"CINEON_TONE_MAPPING",[Bn]:"ACES_FILMIC_TONE_MAPPING",[Cr]:"AGX_TONE_MAPPING",[Ir]:"NEUTRAL_TONE_MAPPING",[Rr]:"CUSTOM_TONE_MAPPING"};ru=new ei,ou=new en(1,1),au=new tr(1),lu=new Ys,cu=new ko,hu=new er,Fd=[],kd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);Bc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},Uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},Dc=/(\w+)(\])?(\[|\.)?/g;ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uy(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};fy=37297,py=0;Xd=new Je;_y={[Tr]:"Linear",[wr]:"Reinhard",[Ar]:"Cineon",[Bn]:"ACESFilmic",[Cr]:"AgX",[Ir]:"Neutral",[Rr]:"Custom"};$a=new R;by=/^[ \t]*#include +<([\w\d./]+)>/gm;wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ry={[br]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};Iy={[yn]:"ENVMAP_MODE_REFRACTION"};Ly={[uc]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};Oy=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hc(e),t.set(e,i)),i}},Hc=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};Vy=0;qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`,Ky=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Zy=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],eu=new gt,kr=new R,Nc=new R;t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:t_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Fi{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Gc,g={},v=t.getContextAttributes(),T=null,x=null,w=[],E=[],y=new ue,S=null,I=null,A=new Zt;A.viewport=new St;let L=new Zt;L.viewport=new St;let F=[A,L],D=new ra,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=w[U];return q===void 0&&(q=new cs,w[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=w[U];return q===void 0&&(q=new cs,w[U]=q),q.getGripSpace()},this.getHand=function(U){let q=w[U];return q===void 0&&(q=new cs,w[U]=q),q.getHandSpace()};function K(U){let q=E.indexOf(U.inputSource);if(q===-1)return;let be=w[q];be!==void 0&&(be.update(U.inputSource,U.frame,c||o),be.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",ne);for(let U=0;U<w.length;U++){let q=E[U];q!==null&&(E[U]=null,w[U].disconnect(q))}k=null,z=null,m.reset();for(let U in g)delete g[U];if(e.setRenderTarget(T),f=null,u=null,d=null,n=null,x=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),I!==null){let U=I.camera;U.fov=I.fov,U.zoom=I.zoom,U.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(U){if(n=U,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",G),n.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?Hi:Ui,Oe=v.stencil?Fn:Ci);let oe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(oe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ut(u.textureWidth,u.textureHeight,{format:Ii,type:ri,depthTexture:new en(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,be),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ut(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),le.setContext(n),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(U){for(let q=0;q<U.removed.length;q++){let be=U.removed[q],Oe=E.indexOf(be);Oe>=0&&(E[Oe]=null,w[Oe].disconnect(be))}for(let q=0;q<U.added.length;q++){let be=U.added[q],Oe=E.indexOf(be);if(Oe===-1){for(let oe=0;oe<w.length;oe++)if(oe>=E.length){E.push(be),Oe=oe;break}else if(E[oe]===null){E[oe]=be,Oe=oe;break}if(Oe===-1)break}let re=w[Oe];re&&re.connect(be)}}function H(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(n===null)return;let q=U.near,be=U.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(be=m.depthFar)),D.near=L.near=A.near=q,D.far=L.far=A.far=be,(k!==D.near||z!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,z=D.far),D.layers.mask=U.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Oe=U.parent,re=D.cameras;H(D,Oe);for(let oe=0;oe<re.length;oe++)H(re[oe],Oe);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&U.isPerspectiveCamera&&(I={camera:U,fov:U.fov,zoom:U.zoom}),$(U,D,Oe)};function $(U,q,be){be===null?U.matrix.copy(q.matrixWorld):(U.matrix.copy(be.matrixWorld),U.matrix.invert(),U.matrix.multiply(q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(q.projectionMatrix),U.projectionMatrixInverse.copy(q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Bo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(U){return g[U]};let j=null;function te(U,q){if(h=q.getViewerPose(c||o),p=q,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Oe=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let Se=0;Se<be.length;Se++){let Be=be[Se],Ce=null;if(f!==null)Ce=f.getViewport(Be);else{let ie=d.getViewSubImage(u,Be);Ce=ie.viewport,Se===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let Y=F[Se];Y===void 0&&(Y=new Zt,Y.layers.enable(Se),Y.viewport=new St,F[Se]=Y),Y.matrix.fromArray(Be.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Be.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Se===0&&(D.matrix.copy(Y.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(Y)}let re=n.enabledFeatures;if(re&&re.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Se=d.getDepthInformation(be[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,n.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Se=0;Se<be.length;Se++){let Be=be[Se].camera;if(Be){let Ce=g[Be];Ce||(Ce=new ir,g[Be]=Ce);let Y=d.getCameraImage(Be);Ce.sourceTexture=Y}}}}for(let be=0;be<w.length;be++){let Oe=E[be],re=w[be];Oe!==null&&re!==void 0&&re.update(Oe,q,c||o)}j&&j(U,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),p=null}let le=new tu;le.setAnimationLoop(te),this.setAnimationLoop=function(U){j=U},this.dispose=function(){}}},n_=new gt,du=new Je;du.set(-1,0,0,0,1,0,0,0,1);o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;ja=class{constructor(e={}){let{canvas:t=Ed(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ri}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,m=new Set([pa,fa,ua]),g=new Set([ri,Ci,bs,Fn,ca,ha]),v=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,y=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,F=null,D=null,k=null,z=null;this._outputColorSpace=Bt;let K=0,G=0,ne=null,H=-1,$=null,j=new St,te=new St,le=null,U=new Ge(0),q=0,be=t.width,Oe=t.height,re=1,oe=null,He=null,Se=new St(0,0,be,Oe),Be=new St(0,0,be,Oe),Ce=!1,Y=new dn,ie=new zo,ae=!1,Ie=!1,me=new gt,Qe=new R,ke=new St,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ft(){return ne===null?re:1}let B=i;function Lt(b,O){return t.getContext(b,O)}let ot,yt,ge,Rt,Ve,Ze,C,M,V,ce,se,ye,xe,Q,ee,_e,Le,P,J,he,pe,Ee,Te;try{let b={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",we,!1),B===null){let O="webgl2";if(B=Lt(O,b),B===null)throw Lt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(b){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),We("WebGLRenderer: "+b.message),b}function Ye(){ot=new _g(B),ot.init(),pe=new e_(B,ot),yt=new ag(B,ot,e,pe),ge=new jy(B,ot),yt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),D=B.createFramebuffer(),k=B.createFramebuffer(),z=B.createFramebuffer(),Rt=new Mg(B),Ve=new Fy,Ze=new Qy(B,ot,ge,Ve,yt,pe,Rt),C=new yg(A),M=new vp(B),Ee=new rg(B,M),V=new xg(B,M,Rt,Ee),ce=new Eg(B,V,M,Ee,Rt),P=new Sg(B,yt,Ze),ee=new lg(Ve),se=new Uy(A,C,ot,yt,Ee,ee),ye=new s_(A,Ve),xe=new zy,Q=new Yy(ot),Le=new sg(A,C,ge,ce,p,l),_e=new Jy(A,ce,yt),Te=new r_(B,Rt,yt,ge),J=new og(B,ot,Rt),he=new vg(B,ot,Rt),Rt.programs=se.programs,A.capabilities=yt,A.extensions=ot,A.properties=Ve,A.renderLists=xe,A.shadowMap=_e,A.state=ge,A.info=Rt}_!==ri&&(I=new Tg(_,t.width,t.height,a,n,s));let de=new Vc(A,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(b){b===void 0||b===re||(re=b,this.setSize(be,Oe,!1))},this.getSize=function(b){return b.set(be,Oe)},this.setSize=function(b,O,Z=!0){if(de.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=b,Oe=O,t.width=Math.floor(b*re),t.height=Math.floor(O*re),Z===!0&&(t.style.width=b+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(be*re,Oe*re).floor()},this.setDrawingBufferSize=function(b,O,Z){be=b,Oe=O,re=Z,t.width=Math.floor(b*Z),t.height=Math.floor(O*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===ri){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,O,Z,W){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,O,Z,W),ge.viewport(j.copy(Se).multiplyScalar(ft()).round())},this.getScissor=function(b){return b.copy(Be)},this.setScissor=function(b,O,Z,W){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,O,Z,W),ge.scissor(te.copy(Be).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){ge.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,Z=!0){let W=0;if(b){let X=!1;if(ne!==null){let ve=ne.texture.format;X=m.has(ve)}if(X){let ve=ne.texture.type,De=g.has(ve),Me=Le.getClearColor(),Pe=Le.getClearAlpha(),ze=Me.r,Ke=Me.g,dt=Me.b;De?(v[0]=ze,v[1]=Ke,v[2]=dt,v[3]=Pe,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=ze,T[1]=Ke,T[2]=dt,T[3]=Pe,B.clearBufferiv(B.COLOR,0,T))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),I!==null&&I.dispose(),Le.dispose(),xe.dispose(),Q.dispose(),Ze.dispose(),Ve.dispose(),C.dispose(),ce.dispose(),V.dispose(),Ee.dispose(),Te.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",Jc),de.removeEventListener("sessionend",jc),Sn.stop()};function et(b){b.preventDefault(),Tc("WebGLRenderer: Context Lost."),L=!0}function Fe(){Tc("WebGLRenderer: Context Restored."),L=!1;let b=Rt.autoReset,O=_e.enabled,Z=_e.autoUpdate,W=_e.needsUpdate,X=_e.type;Ye(),Rt.autoReset=b,_e.enabled=O,_e.autoUpdate=Z,_e.needsUpdate=W,_e.type=X}function we(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function tt(b){let O=b.target;O.removeEventListener("dispose",tt),Dt(O)}function Dt(b){vi(b),Ve.remove(b)}function vi(b){let O=Ve.get(b).programs;O!==void 0&&(O.forEach(function(Z){se.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,Z,W,X,ve){O===null&&(O=rt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=tf(b,O,Z,W,X);ge.setMaterial(W,De);let Pe=Z.index,ze=1;if(W.wireframe===!0){if(Pe=V.getWireframeAttribute(Z),Pe===void 0)return;ze=2}let Ke=Z.drawRange,dt=Z.attributes.position,Ue=Ke.start*ze,at=(Ke.start+Ke.count)*ze;ve!==null&&(Ue=Math.max(Ue,ve.start*ze),at=Math.min(at,(ve.start+ve.count)*ze)),Pe!==null?(Ue=Math.max(Ue,0),at=Math.min(at,Pe.count)):dt!=null&&(Ue=Math.max(Ue,0),at=Math.min(at,dt.count));let Ct=at-Ue;if(Ct<0||Ct===1/0)return;Ee.setup(X,W,Me,Z,Pe);let Mt,_t=J;if(Pe!==null&&(Mt=M.get(Pe),_t=he,_t.setIndex(Mt)),X.isMesh)W.wireframe===!0?(ge.setLineWidth(W.wireframeLinewidth*ft()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(X.isLine){let Yt=W.linewidth;Yt===void 0&&(Yt=1),ge.setLineWidth(Yt*ft()),X.isLineSegments?_t.setMode(B.LINES):X.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else X.isPoints?_t.setMode(B.POINTS):X.isSprite&&_t.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))_t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Yt=X._multiDrawStarts,Ne=X._multiDrawCounts,jt=X._multiDrawCount,mt=Pe?M.get(Pe).bytesPerElement:1,En=Ve.get(W).currentProgram.getUniforms();for(let qt=0;qt<jt;qt++)En.setValue(B,"_gl_DrawID",qt),_t.render(Yt[qt]/mt,Ne[qt])}else if(X.isInstancedMesh)_t.renderInstances(Ue,Ct,X.count);else if(Z.isInstancedBufferGeometry){let Yt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,Yt);_t.renderInstances(Ue,Ct,Ne)}else _t.render(Ue,Ct)};function Zc(b,O,Z,W){F!==null&&b.isNodeMaterial&&F.setObject(W,b),ae===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===ni&&b.forceSinglePass===!1?(b.side=ii,b.needsUpdate=!0,Ls(b,O,W),b.side=gn,b.needsUpdate=!0,Ls(b,O,W),b.side=ni):Ls(b,O,W)}this.compile=function(b,O,Z=null){Z===null&&(Z=b),F!==null&&F.renderStart(b,O,Z),E=Q.get(Z),E.init(O),S.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),b!==Z&&b.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Ie),ae===!0&&ee.setGlobalState(this.clippingPlanes,O),F!==null&&_e.render(E.state.shadowsArray,Z,O);let W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let De=0;De<ve.length;De++){let Me=ve[De];Zc(Me,Z,O,X),W.add(Me)}else Zc(ve,Z,O,X),W.add(ve)}),E=S.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(b,O,Z=null){let W=this.compile(b,O,Z);return new Promise(X=>{function ve(){if(W.forEach(function(De){let Pe=Ve.get(De).currentProgram;(Pe===void 0||Pe.isReady())&&W.delete(De)}),W.size===0){X(b);return}setTimeout(ve,10)}ot.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let xl=null;function Qu(b){xl&&xl(b)}function Jc(){Sn.stop()}function jc(){Sn.start()}let Sn=new tu;Sn.setAnimationLoop(Qu),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(b){xl=b,de.setAnimationLoop(b),b===null?Sn.stop():Sn.start()},de.addEventListener("sessionstart",Jc),de.addEventListener("sessionend",jc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(b,O);let Z=de.enabled===!0&&de.isPresenting===!0,W=I!==null&&(ne===null||Z)&&I.begin(A,ne);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,O,ne),E=Q.get(b,S.length),E.init(O),E.state.textureUnits=Ze.getTextureUnits(),S.push(E),me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ie.setFromArrayCamera(O):Y.setFromProjectionMatrix(me,yi,O.reversedDepth),Ie=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Ie),w=xe.get(b,y.length),w.init(),y.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&vl(De,O,-1/0,A.sortObjects)}vl(b,O,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(oe,He),ht=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ht&&Le.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ee.beginShadows();let X=E.state.shadowsArray;if(_e.render(X,b,O),ae===!0&&ee.endShadows(),(W&&I.hasRenderPass())===!1){let De=w.opaque,Me=w.transmissive;if(E.setupLights(),O.isArrayCamera){let Pe=O.cameras;if(Me.length>0)for(let ze=0,Ke=Pe.length;ze<Ke;ze++){let dt=Pe[ze];eh(De,Me,b,dt)}ht&&Le.render(b);for(let ze=0,Ke=Pe.length;ze<Ke;ze++){let dt=Pe[ze];Qc(w,b,dt,dt.viewport)}}else Me.length>0&&eh(De,Me,b,O),ht&&Le.render(b),Qc(w,b,O)}ne!==null&&G===0&&(Ze.updateMultisampleRenderTarget(ne),Ze.updateRenderTargetMipmap(ne)),W&&I.end(A),b.isScene===!0&&b.onAfterRender(A,b,O),Ee.resetDefaultState(),H=-1,$=null,S.pop(),S.length>0?(E=S[S.length-1],Ze.setTextureUnits(E.state.textureUnits),ae===!0&&ee.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,F!==null&&F.renderEnd()};function vl(b,O,Z,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let De=O.isArrayCamera?ie:Y;if(!b.frustumCulled||b.intersectsFrustum(De)){W&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let Me=ce.update(b),Pe=b.material;Pe.visible&&w.push(b,Me,Pe,Z,ke.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let De=O.isArrayCamera?ie:Y;if(!b.frustumCulled||b.intersectsFrustum(De)){let Me=ce.update(b),Pe=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ke.copy(Me.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(Pe)){let ze=Me.groups;for(let Ke=0,dt=ze.length;Ke<dt;Ke++){let Ue=ze[Ke],at=Pe[Ue.materialIndex];at&&at.visible&&w.push(b,Me,at,Z,ke.z,Ue,O)}}else Pe.visible&&w.push(b,Me,Pe,Z,ke.z,null,O)}}}let ve=b.children;for(let De=0,Me=ve.length;De<Me;De++)vl(ve[De],O,Z,W)}function Qc(b,O,Z,W){let{opaque:X,transmissive:ve,transparent:De}=b;E.setupLightsView(Z),ae===!0&&ee.setGlobalState(A.clippingPlanes,Z),W&&ge.viewport(j.copy(W)),X.length>0&&Yr(X,O,Z),ve.length>0&&Yr(ve,O,Z),De.length>0&&Yr(De,O,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function eh(b,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ue=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Ut(1,1,{generateMipmaps:!0,type:Ue?Wt:ri,minFilter:Un,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ve=E.state.transmissionRenderTarget[W.id],De=W.viewport||j;ve.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Pe=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(ve),A.getClearColor(U),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),ht&&Le.render(Z);let Ke=A.toneMapping;A.toneMapping=zi;let dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),ae===!0&&ee.setGlobalState(A.clippingPlanes,W),Yr(b,Z,W),Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let at=0,Ct=O.length;at<Ct;at++){let Mt=O[at],{object:_t,geometry:Yt,material:Ne,group:jt}=Mt;if(Ne.side===ni&&_t.layers.test(W.layers)){let mt=Ne.side;Ne.side=ii,Ne.needsUpdate=!0,th(_t,Z,W,Yt,Ne,jt),Ne.side=mt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve))}A.setRenderTarget(Me,Pe,ze),A.setClearColor(U,q),dt!==void 0&&(W.viewport=dt),A.toneMapping=Ke}function Yr(b,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ve=b.length;X<ve;X++){let De=b[X],{object:Me,geometry:Pe,group:ze}=De,Ke=De.material;Ke.allowOverride===!0&&W!==null&&(Ke=W),Me.layers.test(Z.layers)&&th(Me,O,Z,Pe,Ke,ze)}}function th(b,O,Z,W,X,ve){F!==null&&X.isNodeMaterial&&F.setObject(b,X),b.onBeforeRender(A,O,Z,W,X,ve),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(A,O,Z,W,b,ve),X.transparent===!0&&X.side===ni&&X.forceSinglePass===!1?(X.side=ii,X.needsUpdate=!0,A.renderBufferDirect(Z,O,W,X,b,ve),X.side=gn,X.needsUpdate=!0,A.renderBufferDirect(Z,O,W,X,b,ve),X.side=ni):A.renderBufferDirect(Z,O,W,X,b,ve),b.onAfterRender(A,O,Z,W,X,ve)}function ih(b){let O=0;for(let Z of b)Z.texture!==null&&O++;return O}function Ls(b,O,Z){O.isScene!==!0&&(O=rt);let W=Ve.get(b),X=E.state.lights,ve=E.state.shadowsArray,De=X.state.version,Me=se.getParameters(b,X.state,ve,O,Z,E.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Me),ze=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=C.get(b.envMap||W.environment,Ke),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",tt),ze=new Map,W.programs=ze,W.programVariants=new Map);let dt=ze.get(Pe);if(dt!==void 0){if(W.currentProgram===dt&&W.lightsStateVersion===De)return sh(b,Me),dt}else Me.uniforms=se.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Z,Me),b.onBeforeCompile(Me,A),dt=se.acquireProgram(Me,Pe),ze.set(Pe,dt),W.uniforms=Me.uniforms;let Ue=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),sh(b,Me),W.needsLights=sf(b),W.lightsStateVersion=De,W.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ih(E.state.lightProbeGridArray),W.currentProgram=dt,W.uniformsList=null,dt}function ef(b,O,Z,W,X){let ve=Ve.get(b),De=ve.currentProgram.id+","+W+","+X,Me=ve.programVariants.get(De);return Me===void 0?(Me=Ls(b,O,Z),ve.programVariants.set(De,Me)):(ve.currentProgram=Me,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=X),Me}function nh(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function sh(b,O){let Z=Ve.get(b);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function tf(b,O,Z,W,X){O.isScene!==!0&&(O=rt),Ze.resetTextureUnits();let ve=O.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Me=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:lt.workingColorSpace,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ze=C.get(W.envMap||De,Pe),Ke=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,dt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,Ct=!!Z.morphAttributes.color,Mt=zi;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Mt=A.toneMapping);let _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Yt=_t!==void 0?_t.length:0,Ne=Ve.get(W),jt=E.state.lights;if(ae===!0&&(Ie===!0||b!==$)){let Et=b===$&&W.id===H;ee.setState(W,b,Et)}let mt=!1,En=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==jt.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==ze||W.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==dt||Ne.morphTargets!==Ue||Ne.morphNormals!==at||Ne.morphColors!==Ct||Ne.morphTargetsCount!==Yt||Ne.numLightProbeGrids!==ih(E.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==Mt)&&(En=!0):(mt=!0,Ne.__version=W.version);let qt=Ne.currentProgram;(mt===!0||En===!0)&&(qt=En===!0?ef(W,O,X,Me,Mt):Ls(W,O,X),F&&W.isNodeMaterial&&F.onUpdateProgram(W,qt,Ne));let qr=!1,on=!1,bn=!1,ut=qt.getUniforms(),Ht=Ne.uniforms;if(ge.useProgram(qt.program)&&(qr=!0,on=!0,bn=!0),W.id!==H&&(H=W.id,on=!0),qr||$!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(B,"projectionMatrix",b.projectionMatrix),ut.setValue(B,"viewMatrix",b.matrixWorldInverse);let Ot=ut.map.cameraPosition;Ot!==void 0&&Ot.setValue(B,Qe.setFromMatrixPosition(b.matrixWorld)),yt.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,on=!0,bn=!0)}if(Ne.needsLights&&(jt.state.sunShadowMap.length>0&&ut.setValue(B,"sunShadowMap",jt.state.sunShadowMap,Ze),jt.state.directionalShadowMap.length>0&&ut.setValue(B,"directionalShadowMap",jt.state.directionalShadowMap,Ze),jt.state.spotShadowMap.length>0&&ut.setValue(B,"spotShadowMap",jt.state.spotShadowMap,Ze),jt.state.pointShadowMap.length>0&&ut.setValue(B,"pointShadowMap",jt.state.pointShadowMap,Ze)),X.isSkinnedMesh){ut.setOptional(B,X,"bindMatrix"),ut.setOptional(B,X,"bindMatrixInverse");let Et=X.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ut.setValue(B,"boneTexture",Et.boneTexture,Ze))}X.isBatchedMesh&&(ut.setOptional(B,X,"batchingTexture"),ut.setValue(B,"batchingTexture",X._matricesTexture,Ze),ut.setOptional(B,X,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",X._indirectTexture,Ze),ut.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",X._colorsTexture,Ze));let Mi=Z.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&P.update(X,Z,qt),(on||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,ut.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ht.envMapIntensity.value=O.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=a_()),on){if(ut.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&nf(Ht,bn),ve&&W.fog===!0&&ye.refreshFogUniforms(Ht,ve),ye.refreshMaterialUniforms(Ht,W,re,Oe,E.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Et=x,Ot=0;for(let Di of E.state.lightProbeGridArray)Di.texture!==null&&(Et.textures[Ot]=Di.texture,Et.min[Ot]=Di.boundingBox.min,Et.max[Ot]=Di.boundingBox.max,Et.resolution[Ot]=Di.resolution,Et.intensity[Ot]=Di.intensity,Ot++);for(let Di in Et)Et[Di].length=Ot;Ht.probesSH.value=Et.textures,Ht.probesMin.value=Et.min,Ht.probesMax.value=Et.max,Ht.probesResolution.value=Et.resolution,Ht.probesIntensity.value=Et.intensity}ws.upload(B,nh(Ne),Ht,Ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ws.upload(B,nh(Ne),Ht,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(B,"center",X.center),ut.setValue(B,"modelViewMatrix",X.modelViewMatrix),ut.setValue(B,"normalMatrix",X.normalMatrix),ut.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Et=W.uniformsGroups;for(let Ot=0,Di=Et.length;Ot<Di;Ot++){let oh=Et[Ot];Te.update(oh,qt),Te.bind(oh,qt)}}return qt}function nf(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function sf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(b,O,Z){let W=Ve.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ve.get(b.texture).__webglTexture=O,Ve.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let Z=Ve.get(b);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,Z=0){ne=b,K=O,G=Z;let W=null,X=!1,ve=!1;if(b){let Me=Ve.get(b);if(Me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,Me.__webglFramebuffer),j.copy(b.viewport),te.copy(b.scissor),le=b.scissorTest,ge.viewport(j),ge.scissor(te),ge.setScissorTest(le),H=-1;return}else if(Me.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(Me.__hasExternalTextures)Ze.rebindTextures(b,Ve.get(b.texture).__webglTexture,Ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ke=b.depthTexture;if(Me.__boundDepthTexture!==Ke){if(Ke!==null&&Ve.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ve=!0);let ze=Ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?W=ze[O][Z]:W=ze[O],X=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?W=Ve.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?W=ze[Z]:W=ze,j.copy(b.viewport),te.copy(b.scissor),le=b.scissorTest}else j.copy(Se).multiplyScalar(re).round(),te.copy(Be).multiplyScalar(re).round(),le=Ce;if(Z!==0&&(W=D),ge.bindFramebuffer(B.FRAMEBUFFER,W)&&ge.drawBuffers(b,W),ge.viewport(j),ge.scissor(te),ge.setScissorTest(le),X){let Me=Ve.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,Z)}else if(ve){let Me=O;for(let Pe=0;Pe<b.textures.length;Pe++){let ze=Ve.get(b.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,Z,Me)}}else if(b!==null&&Z!==0){let Me=Ve.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,Z)}H=-1};function rh(b){let O=Ve.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=yt.textureFormatReadable(b.format),O.__typeReadable=yt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,Z,W,X,ve,De,Me=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let ze=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let Ke=b.textures[Me],dt=Ke.format,Ue=Ke.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);let at=rh(Ke);if(at.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&Z>=0&&Z<=b.height-X&&B.readPixels(O,Z,W,X,pe.convert(dt),pe.convert(Ue),ve)}finally{ge.bindFramebuffer(B.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,O,Z,W,X,ve,De,Me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(O>=0&&O<=b.width-W&&Z>=0&&Z<=b.height-X){let ze=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let Ke=b.textures[Me],dt=Ke.format,Ue=Ke.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);let at=rh(Ke);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ct),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(O,Z,W,X,pe.convert(dt),pe.convert(Ue),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(B.READ_FRAMEBUFFER,ze);let Mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Td(B,Mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ct),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ct),B.deleteSync(Mt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(b.image.width*W),ve=Math.floor(b.image.height*W),De=O!==null?O.x:0,Me=O!==null?O.y:0;Ze.setTexture2D(b,0),ge.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,De,Me,X,ve),ge.unbindTexture()},this.copyTextureToTexture=function(b,O,Z=null,W=null,X=0,ve=0){let De,Me,Pe,ze,Ke,dt,Ue,at,Ct,Mt=b.isCompressedTexture?b.mipmaps[ve]:b.image;if(Z!==null)De=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Ke=Z.min.y,dt=Z.isBox3?Z.min.z:0;else{let ut=Math.pow(2,-X);De=Math.floor(b.width*ut),Me=Math.floor(b.height*ut),b.isDataArrayTexture?Pe=Mt.depth:b.isData3DTexture?Pe=Math.floor(Mt.depth*ut):Pe=1,ze=0,Ke=0,dt=0}W!==null?(Ue=W.x,at=W.y,Ct=W.z):(Ue=0,at=0,Ct=0);let _t=pe.convert(O.format),Yt=pe.convert(O.type),Ne;O.isData3DTexture?(Ze.setTexture3D(O,0),Ne=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Ne=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Ne=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=ge.getParameter(B.UNPACK_ROW_LENGTH),mt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),En=ge.getParameter(B.UNPACK_SKIP_PIXELS),qt=ge.getParameter(B.UNPACK_SKIP_ROWS),qr=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);let on=b.isDataArrayTexture||b.isData3DTexture,bn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let ut=Ve.get(b),Ht=Ve.get(O),Mi=Ve.get(ut.__renderTarget),Et=Ve.get(Ht.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ot=0;Ot<Pe;Ot++)on&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(b).__webglTexture,X,dt+Ot),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(O).__webglTexture,ve,Ct+Ot)),B.blitFramebuffer(ze,Ke,ze+De,Ke+Me,Ue,at,Ue+De,at+Me,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Ve.has(b)){let ut=Ve.get(b),Ht=Ve.get(O);ge.bindFramebuffer(B.READ_FRAMEBUFFER,k),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Mi=0;Mi<Pe;Mi++)on?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.__webglTexture,X,dt+Mi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,X),bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,ve,Ct+Mi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,ve),X!==0?B.blitFramebuffer(ze,Ke,ze+De,Ke+Me,Ue,at,Ue+De,at+Me,B.COLOR_BUFFER_BIT,B.NEAREST):bn?B.copyTexSubImage3D(Ne,ve,Ue,at,Ct+Mi,ze,Ke,De,Me):B.copyTexSubImage2D(Ne,ve,Ue,at,ze,Ke,De,Me);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Ne,ve,Ue,at,Ct,De,Me,Pe,_t,Yt,Mt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,ve,Ue,at,Ct,Mt.width,Mt.height,Pe,_t,Mt.data):B.texSubImage3D(Ne,ve,Ue,at,Ct,De,Me,Pe,_t,Yt,Mt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Ue,at,De,Me,_t,Yt,Mt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Ue,at,Mt.width,Mt.height,_t,Mt.data):B.texSubImage2D(B.TEXTURE_2D,ve,Ue,at,De,Me,_t,Yt,Mt);ge.pixelStorei(B.UNPACK_ROW_LENGTH,jt),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,En),ge.pixelStorei(B.UNPACK_SKIP_ROWS,qt),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,qr),ve===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(b){Ve.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){K=0,G=0,ne=null,ge.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}});var Cs,Wc=xt(()=>{Cs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var mi,l_,Xc,c_,xn,Is=xt(()=>{Xt();mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l_=new Nn(-1,1,1,-1,0,1),Xc=class extends At{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},c_=new Xc,xn=class{constructor(e){this._mesh=new N(c_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var tl,uu=xt(()=>{Xt();Is();tl=class extends mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sn.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Gr,il,fu=xt(()=>{Is();Gr=class extends mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},il=class extends mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var nl,pu=xt(()=>{Xt();Wc();uu();fu();nl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tl(Cs),this.copyPass.material.blending=tn,this.timer=new Sr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gr!==void 0&&(o instanceof Gr?i=!0:o instanceof il&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var sl,mu=xt(()=>{Xt();Is();sl=class extends mi{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}});var gu,yu=xt(()=>{Xt();gu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Ps,_u=xt(()=>{Xt();Is();Wc();yu();Ps=class r extends mi{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(s,o,{type:Wt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ut(s,o,{type:Wt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ut(s,o,{type:Wt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}let a=gu;this.highPassUniforms=sn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sn.clone(Cs.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:Cs.vertexShader,fragmentShader:Cs.fragmentShader,premultipliedAlpha:!0,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new xn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ue(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new Gt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ps.BlurDirectionX=new ue(1,0);Ps.BlurDirectionY=new ue(0,1)});var Vr,xu=xt(()=>{Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var rl,vu=xt(()=>{Xt();Is();xu();rl=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=sn.clone(Vr.uniforms),this.material=new ys({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new xn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var vt,si,fe,Wi,Mu,zn,Su,Eu,bu,Yc,Tu,wu,Hn=xt(()=>{vt={charcoal:1514272,industrialGray:3423042,concreteGray:5659488,mutedSteel:6715265,coldCyan:4507864,paleBlue:8641771,warningOrange:14254647,fadedYellow:12163656,rustBrown:7621429,emergencyRed:11025725,dirtyWhite:12171177,deepVoid:724498,css:{charcoal:"#171B20",industrialGray:"#343B42",concreteGray:"#565B60",mutedSteel:"#667781",coldCyan:"#44C8D8",paleBlue:"#83DCEB",warningOrange:"#D98237",fadedYellow:"#B99A48",rustBrown:"#744B35",emergencyRed:"#A83D3D",dirtyWhite:"#B9B7A9"}},si={eyeHeight:1.68,radius:.42,height:1.85,walkSpeed:5.2,sprintSpeed:8.6,jumpVelocity:6.4,gravity:18.5,interactRange:3.4,carryDistance:2.05,throwForce:11.5},fe={PICK_UP:"pick_up",CARRY:"carry",DROP:"drop",THROW:"throw",INSERT_BATTERY:"insert_battery",OPEN_DOOR:"open_door",REPAIR_MACHINE:"repair_machine",ACTIVATE_TERMINAL:"activate_terminal",STORE_CRATE:"store_crate",DEFEND_THREAT:"defend_threat",SCAN_OBJECT:"scan_object",POWER_RELAY:"power_relay",MAINTAIN_FACILITY:"maintain_facility",FOLLOW_OPERATOR:"follow_operator"},Wi={[fe.PICK_UP]:"Pick Up Object",[fe.CARRY]:"Transport Object",[fe.DROP]:"Place Object",[fe.THROW]:"Hurl Projectile",[fe.INSERT_BATTERY]:"Install Battery",[fe.OPEN_DOOR]:"Operate Door Panel",[fe.REPAIR_MACHINE]:"Repair Machinery",[fe.ACTIVATE_TERMINAL]:"Access Terminal",[fe.STORE_CRATE]:"Shelve Cargo Crate",[fe.DEFEND_THREAT]:"Neutralize Threat",[fe.SCAN_OBJECT]:"Scan Environment",[fe.POWER_RELAY]:"Energize Relay",[fe.MAINTAIN_FACILITY]:"Maintain Facility",[fe.FOLLOW_OPERATOR]:"Escort Operator"},Mu=[{id:"RELAY_REPAIR",label:"Auxiliary Relay Junction",room:"Auxiliary Relay Room",x:25.2,z:6.2,rotY:-Math.PI*.5,standX:23.2,standZ:6.2,startsDamaged:!0,wallMounted:!1},{id:"ATRIUM_JUNC",label:"Atrium Conduit Junction",room:"Central Atrium",x:-9.35,z:7.5,rotY:Math.PI*.5,standX:-7.7,standZ:7.5,startsDamaged:!1,wallMounted:!0},{id:"CORR_JUNC",label:"Spine Power Junction",room:"Main Spine Corridor",x:-12.6,z:-9.35,rotY:0,standX:-12.6,standZ:-7.6,startsDamaged:!1,wallMounted:!0},{id:"STG_JUNC",label:"Storage Lift Junction",room:"Storage & Salvage Bay",x:-16.8,z:-3.35,rotY:0,standX:-16.8,standZ:-1.6,startsDamaged:!1,wallMounted:!0},{id:"PWR_JUNC",label:"Coolant Valve Panel",room:"Reactor Power Hall",x:-11.35,z:-19.2,rotY:Math.PI*.5,standX:-9.6,standZ:-19.2,startsDamaged:!1,wallMounted:!0}],zn=[{id:"cryo",name:"Cryo Wakeup Bay",xMin:-8,xMax:8,zMin:12,zMax:26,height:4.8,theme:"cryo"},{id:"atrium",name:"Central Atrium",xMin:-10,xMax:10,zMin:-4,zMax:12,height:6.8,theme:"hub"},{id:"storage_hall",name:"West Transfer Hall",xMin:-14,xMax:-10,zMin:1,zMax:7,height:4.4,theme:"corridor"},{id:"storage",name:"Storage & Salvage Bay",xMin:-32,xMax:-14,zMin:-4,zMax:16,height:5.8,theme:"storage"},{id:"relay_hall",name:"East Transfer Hall",xMin:10,xMax:14,zMin:1,zMax:7,height:4.4,theme:"corridor"},{id:"relay",name:"Auxiliary Relay Room",xMin:14,xMax:32,zMin:-4,zMax:16,height:5.8,theme:"maintenance"},{id:"corridor",name:"Main Spine Corridor",xMin:-32,xMax:32,zMin:-10,zMax:-4,height:5,theme:"corridor"},{id:"lab",name:"Server & Research Lab",xMin:-32,xMax:-12,zMin:-28,zMax:-10,height:5.6,theme:"lab"},{id:"power",name:"Reactor Power Hall",xMin:-12,xMax:12,zMin:-30,zMax:-10,height:8.6,theme:"power"},{id:"security",name:"Security & Defense Bay",xMin:12,xMax:32,zMin:-28,zMax:-10,height:5.6,theme:"security"}],Su=[{id:"DOOR_WAKE",label:"Cryo Airlock",x:0,z:12,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_HUB",label:"Atrium North Gate",x:0,z:-4,axis:"x",width:3.4,height:3.3,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_STG",label:"Storage Bulkhead",x:-10,z:4,axis:"z",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_RLY",label:"Relay Bulkhead",x:10,z:4,axis:"z",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_STG_N",label:"Storage North Link",x:-22,z:-4,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_RLY_N",label:"Relay North Link",x:22,z:-4,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_PWR",label:"Reactor Blast Door",x:0,z:-10,axis:"x",width:3.8,height:3.5,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_LAB",label:"Research Lab Door",x:-22,z:-10,axis:"x",width:3.2,height:3.2,locked:!0,needsPower:!0,open:!1,keycard:!0},{id:"DOOR_SEC",label:"Security Bay Door",x:22,z:-10,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1}],Eu=[{id:"cryo_c",x:0,z:20,room:"cryo"},{id:"cryo_n",x:0,z:14.5,room:"cryo"},{id:"atrium_s",x:0,z:9.5,room:"atrium"},{id:"atrium_c",x:0,z:4,room:"atrium"},{id:"atrium_w",x:-7.2,z:4,room:"atrium"},{id:"atrium_e",x:7.2,z:4,room:"atrium"},{id:"atrium_n",x:0,z:-1.5,room:"atrium"},{id:"stg_hall",x:-12,z:4,room:"storage_hall"},{id:"stg_e",x:-16.5,z:4,room:"storage"},{id:"stg_c",x:-22.5,z:5.5,room:"storage"},{id:"stg_s",x:-22.5,z:12.2,room:"storage"},{id:"stg_w",x:-28,z:5.5,room:"storage"},{id:"stg_n",x:-22,z:-1.5,room:"storage"},{id:"rly_hall",x:12,z:4,room:"relay_hall"},{id:"rly_w",x:16.5,z:4,room:"relay"},{id:"rly_c",x:22.5,z:5.5,room:"relay"},{id:"rly_s",x:22.5,z:12.2,room:"relay"},{id:"rly_e",x:28,z:5.5,room:"relay"},{id:"rly_n",x:22,z:-1.5,room:"relay"},{id:"corr_w2",x:-28,z:-7,room:"corridor"},{id:"corr_w",x:-22,z:-7,room:"corridor"},{id:"corr_mw",x:-11,z:-7,room:"corridor"},{id:"corr_c",x:0,z:-7,room:"corridor"},{id:"corr_me",x:11,z:-7,room:"corridor"},{id:"corr_e",x:22,z:-7,room:"corridor"},{id:"corr_e2",x:28,z:-7,room:"corridor"},{id:"pwr_s",x:0,z:-12.6,room:"power"},{id:"pwr_sw",x:-7,z:-14.2,room:"power"},{id:"pwr_se",x:7,z:-14.2,room:"power"},{id:"pwr_w",x:-8.2,z:-20,room:"power"},{id:"pwr_e",x:8.2,z:-20,room:"power"},{id:"pwr_nw",x:-6.5,z:-25.2,room:"power"},{id:"lab_s",x:-22,z:-12.6,room:"lab"},{id:"lab_c",x:-22,z:-19,room:"lab"},{id:"lab_w",x:-28,z:-19,room:"lab"},{id:"lab_n",x:-22,z:-24.5,room:"lab"},{id:"sec_s",x:22,z:-12.6,room:"security"},{id:"sec_c",x:22,z:-19,room:"security"},{id:"sec_e",x:28,z:-19,room:"security"},{id:"sec_n",x:22,z:-24.5,room:"security"}],bu={worker:{id:"worker",title:"WORKER",accent:12163656,accentHex:"#B99A48",speed:2.35,turnSpeed:3.1,visionRange:13.5,visionCos:.25,learningRate:.55,curiosity:.4,priorities:{carry:1.5,insert_battery:1.35,store_crate:1.45,open_door:.9,repair_machine:.4,defend_threat:.25,scan_object:.5},description:"Heavy-duty industrial hauler specialized in lifting, carrying, and organizing physical payloads."},engineer:{id:"engineer",title:"ENGINEER",accent:4507864,accentHex:"#44C8D8",speed:2.6,turnSpeed:3.5,visionRange:15,visionCos:.2,learningRate:.72,curiosity:.55,priorities:{insert_battery:1.65,repair_machine:1.7,power_relay:1.55,activate_terminal:1.3,open_door:1.15,carry:.95,store_crate:.5,defend_threat:.35,scan_object:.75},description:"Precision maintenance chassis equipped with manipulator claws to repair machinery and restore power circuits."},guard:{id:"guard",title:"GUARD",accent:11025725,accentHex:"#A83D3D",speed:2.2,turnSpeed:2.8,visionRange:16.5,visionCos:.15,learningRate:.48,curiosity:.35,priorities:{defend_threat:1.9,open_door:1,carry:.7,insert_battery:.85,repair_machine:.5,store_crate:.4,scan_object:.85},description:"Armored security unit designed to patrol chokepoints, neutralize hazards, and hurl heavy countermeasures."},explorer:{id:"explorer",title:"EXPLORER",accent:8641771,accentHex:"#83DCEB",speed:3.25,turnSpeed:4.2,visionRange:18,visionCos:0,learningRate:.68,curiosity:.92,priorities:{scan_object:1.65,open_door:1.45,activate_terminal:1.35,carry:.8,insert_battery:.95,store_crate:.65,repair_machine:.6,defend_threat:.4},description:"Lightweight recon scout that maps forgotten rooms, logs equipment locations, and shares memories with peers."},companion:{id:"companion",title:"COMPANION",accent:4507864,accentHex:"#44C8D8",speed:3,turnSpeed:4.5,visionRange:14.5,visionCos:-.1,learningRate:.9,curiosity:.88,priorities:{insert_battery:1.25,open_door:1.25,carry:1.15,repair_machine:1.1,store_crate:1,defend_threat:.9,activate_terminal:1.15,scan_object:1},description:"Expressive neural-mirror prototype. Stays near the operator, learns fastest, and adapts to any demonstrated workflow."}},Yc=[{id:"UNIT-C1",name:"Echo",type:"companion",x:-2.4,z:20.5,rotY:.9},{id:"UNIT-W1",name:"Mule",type:"worker",x:-4.2,z:3.8,rotY:.6},{id:"UNIT-W2",name:"Fork",type:"worker",x:-21.5,z:6.5,rotY:-.4},{id:"UNIT-E1",name:"Gauge",type:"engineer",x:20.8,z:4.2,rotY:2.3},{id:"UNIT-X1",name:"Scout",type:"explorer",x:1.8,z:-6.8,rotY:-1.57},{id:"UNIT-G1",name:"Aegis",type:"guard",x:21.8,z:-15.6,rotY:0}],Tu={wake_pad:{id:"wake_pad",title:"LOG 01 // WAKE PROTOCOL",author:"Dr. M. Vance \u2014 Chief Systems Lead",timestamp:"DAY 412 \u2014 04:19 UTC",body:["If you are reading this, the auxiliary cryo-cell cycled successfully.","Project MIMIC was never about scripted automation. We stripped the hardcoded task trees out of six chassis archetypes and gave them an episodic mirror engine.","Show a unit what a task looks like \u2014 pick up a battery, toggle a bulkhead, slot a power core, even toss a crate at a malfunctioning node. Keep them in visual range. Watch their optic bracket lock on.","Start by restoring primary voltage to the Reactor Hall north of the Central Atrium. There is a charged cell on the bench beside you."]},atrium_terminal:{id:"atrium_terminal",title:"LOG 02 // FACILITY STATUS",author:"HELIX OS v4.7",timestamp:"AUTO-GENERATED DIAGNOSTIC",body:["POWER GRID: CRITICAL (12% reserve \u2014 Cryo & Emergency Beacons only).","\u2022 Reactor Hall (North): 3 core sockets offline. Inserting 1 cell restores main lighting & unlocks the Freight Lift. 3 cells achieve full resonance.","\u2022 Research Lab (Northwest): STRICTLY SEALED \u2014 requires the Level-3 Keycard located in Storage Bay B.","\u2022 Auxiliary Relay (East): Damaged transformer requires wrench repair + 1 charged battery.","\u2022 Security Bay (Northeast): Arc Pylon #4 discharging unshielded EMP bursts. Recommend heavy kinetic suppression or console override.","NOTE: Press [C] for quick Field Commands or [F] to inspect and directly command any robot unit."]},storage_pad:{id:"storage_pad",title:"LOG 03 // EMERGENT DRIFT",author:"K. Okafor \u2014 Logistics Foreman",timestamp:"DAY 398 \u2014 17:42 UTC",body:["I swear Mule and Fork stopped waiting for shift orders on Tuesday.","I stacked two yellow salvage crates onto the illuminated drop pad in Bay B while Mule was watching. Twenty minutes later, Fork copied Mule \u2014 except Fork tried stacking a coolant canister first and jammed its wrist.","They make mistakes when you rush a demonstration. Slow, clear steps with line of sight work best.","Also: someone locked the spare High-Output cell near the north shelves. Keep an eye on Scout \u2014 it remembers where everything is."]},relay_pad:{id:"relay_pad",title:"LOG 04 // REPAIR CASCADE",author:"S. Lindqvist \u2014 Field Engineer",timestamp:"DAY 405 \u2014 22:08 UTC",body:["Gauge picked up my repair cadence in three tries. First it watched me smack the junction housing with a torque wrench, then watched me seat the auxiliary battery.","When power browned out yesterday, nobody told it to check the East Relay. It just walked over, remembered the missing cell, and started signaling Mule to haul one from Storage.","We did not program a team. We just gave them memory and curiosity."]},security_pad:{id:"security_pad",title:"LOG 05 // INCIDENT REPORT #77",author:"Cmdr. R. Hale \u2014 Site Security",timestamp:"DAY 411 \u2014 01:03 UTC",body:["The evacuation was triggered after Arc Pylon #4 surged during an unscheduled overload test.","Aegis kept throwing empty crates at the pylon capacitor until the breaker tripped. Nobody had ever programmed a combat routine for thrown debris \u2014 Aegis saw a panic-stricken tech hurl a toolbox to clear a jam.","We pulled the plugs and left them in the dark. Except Echo. Echo stayed by Cryo Pod 01 and waited."]},lab_terminal:{id:"lab_terminal",title:"LOG 06 // THE MIMIC TRUTH",author:"Dr. M. Vance \u2014 FINAL ENTRY",timestamp:"DAY 412 \u2014 02:14 UTC",body:["You are not the last technician. We left one person in cryo so the robots would not lose the only thing they ever truly cared about: a teacher.","During the surge, the crew panicked and sealed the elevators. Instead of shutting down, the six units pooled their spatial memory, carried the last stable cells to your cryo pod, and kept you alive for fourteen months.","Every time you look inside their logs, you are looking at what they chose to keep from us.","Full power is yours. The freight lift on the east side of the Reactor Hall leads up to the Control Overlook \u2014 and the facility belongs to what you teach it next."]},overlook_terminal:{id:"overlook_terminal",title:"ARCHIVE // NEURAL ECHO SUMMARY",author:"PROJECT MIMIC CORE",timestamp:"LIVE TELEMETRY",body:["Surface relay beacon unlocked. You discovered the true reason you woke up alone.","From this overlook, observe your living ecosystem below \u2014 haulers, engineers, scouts, guards, and Echo executing the behaviors you demonstrated.","Keep experimenting: teach new chains, reset memories inside the inspection terminal, or watch two chassis improvise together."]}},wu=[{id:"exit_cryo",title:"Exit Cryo Wakeup Bay",detail:"Grab the battery and operate the Cryo Airlock panel (E)."},{id:"restore_main",title:"Restore Main Reactor Power",detail:"Insert a charged battery into any Reactor Hall socket."},{id:"teach_robot",title:"Teach a Robot a Behavior",detail:"Demonstrate an action within line of sight of any robot until it learns."},{id:"robot_assist",title:"Witness Autonomous Help",detail:"Have a learned robot independently perform a useful action."},{id:"restore_full",title:"Achieve Full Power (3/3 + Relay)",detail:"Power all 3 reactor sockets and repair + energize the East Relay."},{id:"discover_truth",title:"Uncover What Happened",detail:"Find the Level-3 Keycard in Storage Bay B, unlock the Research Lab, and read the final log."}]});function vn(r){let e=r>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function oi(r){let e=document.createElement("canvas");return e.width=r,e.height=r,e}function ai(r,{repeatX:e=1,repeatY:t=1,isColor:i=!0}={}){let n=new Ri(r);return n.wrapS=Pn,n.wrapT=Pn,n.repeat.set(e,t),n.anisotropy=4,n.colorSpace=i?Bt:Pi,n.needsUpdate=!0,n}function Gn(r,e,t,{scratches:i=45,grime:n=30,rust:s=0,dust:o=18}={}){for(let a=0;a<n;a++){let l=t()*e,c=t()*e,h=10+t()*(e*.14),d=r.createRadialGradient(l,c,0,l,c,h),u=.04+t()*.08;d.addColorStop(0,`rgba(14,16,19,${u})`),d.addColorStop(1,"rgba(14,16,19,0)"),r.fillStyle=d,r.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<o;a++){let l=t()*e,c=t()*e,h=8+t()*(e*.12),d=r.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,`rgba(185,183,169,${.02+t()*.04})`),d.addColorStop(1,"rgba(185,183,169,0)"),r.fillStyle=d,r.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<s;a++){let l=t()*e,c=t()*e,h=4+t()*20,d=10+t()*55,u=r.createLinearGradient(l,c,l,c+d);u.addColorStop(0,`rgba(116,75,53,${.25+t()*.25})`),u.addColorStop(1,"rgba(116,75,53,0)"),r.fillStyle=u,r.fillRect(l-h*.5,c,h,d)}for(let a=0;a<i;a++){let l=t()*e,c=t()*e,h=6+t()*38,d=(t()-.5)*1.4;r.strokeStyle=t()>.35?`rgba(195,205,212,${.08+t()*.16})`:`rgba(16,18,22,${.12+t()*.2})`,r.lineWidth=.6+t()*1.1,r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),r.stroke()}}function Au(){let r=vn(41207),e=[],t=H=>(e.push(H),H),i=(H,$,j,te=1)=>{let le=vn(j),U=512,q=oi(U),be=oi(U),Oe=oi(U),re=q.getContext("2d"),oe=be.getContext("2d"),He=Oe.getContext("2d");re.fillStyle=H,re.fillRect(0,0,U,U),oe.fillStyle="#888",oe.fillRect(0,0,U,U),He.fillStyle="#b4b4b4",He.fillRect(0,0,U,U);for(let Be=0;Be<4200;Be++){let Ce=le()*U,Y=le()*U,ie=le()>.5?255:0,ae=1+le()*2.2;re.fillStyle=`rgba(${ie},${ie},${ie},${.025+le()*.04})`,re.fillRect(Ce,Y,ae,ae),oe.fillStyle=`rgba(${ie},${ie},${ie},0.10)`,oe.fillRect(Ce,Y,ae,ae)}let Se=U/2;for(let Be=0;Be<2;Be++)for(let Ce=0;Ce<2;Ce++){let Y=Be*Se,ie=Ce*Se,ae=(le()-.5)*14;re.fillStyle=ae>0?`rgba(255,255,255,${ae/260})`:`rgba(0,0,0,${-ae/260})`,re.fillRect(Y+4,ie+4,Se-8,Se-8),re.strokeStyle="rgba(180,192,200,0.12)",re.lineWidth=2,re.strokeRect(Y+5,ie+5,Se-10,Se-10),re.strokeStyle="rgba(10,12,15,0.8)",re.lineWidth=5,re.strokeRect(Y,ie,Se,Se),oe.strokeStyle="#202020",oe.lineWidth=6,oe.strokeRect(Y,ie,Se,Se),He.strokeStyle="#ececec",He.lineWidth=6,He.strokeRect(Y,ie,Se,Se);for(let[Ie,me]of[[14,14],[Se-14,14],[14,Se-14],[Se-14,Se-14]])re.fillStyle="#23282e",re.beginPath(),re.arc(Y+Ie,ie+me,4,0,Math.PI*2),re.fill(),re.fillStyle=$,re.beginPath(),re.arc(Y+Ie-.8,ie+me-.8,1.8,0,Math.PI*2),re.fill(),oe.fillStyle="#ddd",oe.beginPath(),oe.arc(Y+Ie,ie+me,3.5,0,Math.PI*2),oe.fill()}for(let Be=0;Be<6*te;Be++){let Ce=le()*U,Y=le()*U,ie=28+le()*68,ae=He.createRadialGradient(Ce,Y,0,Ce,Y,ie);ae.addColorStop(0,"rgba(42,42,42,0.58)"),ae.addColorStop(1,"rgba(180,180,180,0)"),He.fillStyle=ae,He.fillRect(Ce-ie,Y-ie,ie*2,ie*2);let Ie=re.createRadialGradient(Ce,Y,0,Ce,Y,ie);Ie.addColorStop(0,"rgba(12,16,20,0.22)"),Ie.addColorStop(1,"rgba(12,16,20,0)"),re.fillStyle=Ie,re.fillRect(Ce-ie,Y-ie,ie*2,ie*2)}for(let Be=0;Be<3*te;Be++){let Ce=le()*U,Y=le()*U;re.strokeStyle="rgba(12,14,17,0.48)",oe.strokeStyle="#141414",re.lineWidth=1.4,oe.lineWidth=2,re.beginPath(),oe.beginPath(),re.moveTo(Ce,Y),oe.moveTo(Ce,Y);for(let ie=0;ie<5;ie++)Ce+=(le()-.5)*44,Y+=(le()-.5)*44,re.lineTo(Ce,Y),oe.lineTo(Ce,Y);re.stroke(),oe.stroke()}return Gn(re,U,le,{scratches:40*te,grime:28*te,rust:5*te,dust:20}),{map:t(ai(q,{isColor:!0})),bumpMap:t(ai(be,{isColor:!1})),roughnessMap:t(ai(Oe,{isColor:!1}))}},n=(H,$,j,te,le=1)=>{let U=vn(te),q=512,be=oi(q),Oe=oi(q),re=oi(q),oe=be.getContext("2d"),He=Oe.getContext("2d"),Se=re.getContext("2d");oe.fillStyle=H,oe.fillRect(0,0,q,q),He.fillStyle="#808080",He.fillRect(0,0,q,q),Se.fillStyle="#9c9c9c",Se.fillRect(0,0,q,q);for(let Ce=0;Ce<600;Ce++){let Y=U()*q,ie=U()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.03)";oe.fillStyle=ie,oe.fillRect(Y,0,1+U()*2,q)}oe.fillStyle=$,oe.fillRect(0,q*.62,q,q*.38),He.fillStyle="#9e9e9e",He.fillRect(0,q*.62,q,q*.38),Se.fillStyle="#7e7e7e",Se.fillRect(0,q*.62,q,q*.38),j&&(oe.fillStyle=j,oe.fillRect(0,q*.585,q,q*.03),Se.fillStyle="#686868",Se.fillRect(0,q*.585,q,q*.03));for(let Ce of[0,128,256,384]){oe.fillStyle="rgba(0,0,0,0.34)",oe.fillRect(Ce,0,4,q),oe.fillStyle="rgba(220,230,240,0.08)",oe.fillRect(Ce+4,0,2,q),He.fillStyle="#383838",He.fillRect(Ce,0,5,q);for(let Y=0;Y<4;Y++){let ie=q*.72+Y*14;oe.fillStyle="#12161b",oe.fillRect(Ce+28,ie,72,6),He.fillStyle="#1c1c1c",He.fillRect(Ce+28,ie,72,6)}for(let Y of[18,q*.55,q*.65,q-20])for(let ie of[Ce+14,Ce+114])oe.fillStyle="#20262c",oe.beginPath(),oe.arc(ie,Y,3,0,Math.PI*2),oe.fill(),He.fillStyle="#d0d0d0",He.beginPath(),He.arc(ie,Y,3,0,Math.PI*2),He.fill()}let Be=oe.createLinearGradient(0,q*.75,0,q);Be.addColorStop(0,"rgba(10,12,15,0)"),Be.addColorStop(1,`rgba(10,12,15,${.48*Math.min(1.4,le)})`),oe.fillStyle=Be,oe.fillRect(0,q*.75,q,q*.25);for(let Ce=0;Ce<12*le;Ce++){let Y=U()*q,ie=40+U()*140,ae=oe.createLinearGradient(Y,0,Y,ie);ae.addColorStop(0,"rgba(18,22,26,0.38)"),ae.addColorStop(1,"rgba(18,22,26,0)"),oe.fillStyle=ae,oe.fillRect(Y,0,4+U()*12,ie)}for(let Ce=0;Ce<35*le;Ce++)oe.fillStyle="#2a3036",oe.fillRect(U()*q,q*.58+(U()-.5)*18,2+U()*10,2+U()*5);return Gn(oe,q,U,{scratches:48*le,grime:20*le,rust:9*le,dust:16}),{map:t(ai(be,{isColor:!0})),bumpMap:t(ai(Oe,{isColor:!1})),roughnessMap:t(ai(re,{isColor:!1}))}},s=(H,$,j=6,te=50,le=.45)=>{let U=vn($),q=256,be=oi(q),Oe=oi(q),re=oi(q),oe=be.getContext("2d"),He=Oe.getContext("2d"),Se=re.getContext("2d");oe.fillStyle=H,oe.fillRect(0,0,q,q),He.fillStyle="#808080",He.fillRect(0,0,q,q);let Be=Math.round(le*255);Se.fillStyle=`rgb(${Be},${Be},${Be})`,Se.fillRect(0,0,q,q);for(let Ce=0;Ce<450;Ce++){let Y=U()*q;oe.fillStyle=U()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.035)",oe.fillRect(0,Y,q,1),Se.fillStyle=U()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)",Se.fillRect(0,Y,q,1)}return oe.strokeStyle="rgba(205,215,222,0.22)",oe.lineWidth=4,oe.strokeRect(3,3,q-6,q-6),He.strokeStyle="#9c9c9c",He.lineWidth=3,He.strokeRect(3,3,q-6,q-6),Gn(oe,q,U,{scratches:te,grime:14,rust:j,dust:10}),{map:t(ai(be,{isColor:!0})),bumpMap:t(ai(Oe,{isColor:!1})),roughnessMap:t(ai(re,{isColor:!1}))}},o=()=>{let $=oi(256),j=$.getContext("2d");j.fillStyle="#1b1e22",j.fillRect(0,0,256,256),j.fillStyle="#b99a48",j.save();for(let te=-256;te<256*2;te+=48)j.beginPath(),j.moveTo(te,0),j.lineTo(te+24,0),j.lineTo(te+24-256,256),j.lineTo(te-256,256),j.closePath(),j.fill();return j.restore(),Gn(j,256,vn(991),{scratches:45,grime:24,rust:8,dust:10}),t(ai($,{isColor:!0}))},a=()=>{let $=oi(256),j=oi(256),te=$.getContext("2d"),le=j.getContext("2d");te.fillStyle="#161b20",te.fillRect(0,0,256,256),le.fillStyle="#141414",le.fillRect(0,0,256,256),te.fillStyle="#475159",le.fillStyle="#c8c8c8";for(let U=0;U<256;U+=32)te.fillRect(U,0,8,256),te.fillRect(0,U,256,8),le.fillRect(U,0,8,256),le.fillRect(0,U,256,8);te.strokeStyle="#687681",te.lineWidth=1.5;for(let U=0;U<256;U+=32)te.strokeRect(U+1,0,6,256);return Gn(te,256,vn(773),{scratches:28,grime:18,rust:14,dust:8}),{map:t(ai($,{isColor:!0})),bumpMap:t(ai(j,{isColor:!1}))}},l=()=>{let $=oi(256),j=oi(256),te=$.getContext("2d"),le=j.getContext("2d");te.fillStyle="#20262c",te.fillRect(0,0,256,256),te.strokeStyle="#111519",te.lineWidth=8,te.strokeRect(0,0,256,256),te.fillStyle="#2b323a",te.fillRect(18,18,220,220),te.strokeStyle="#404a53",te.lineWidth=2,te.strokeRect(24,24,208,208),te.fillStyle="#181c20";for(let U=44;U<212;U+=20)te.fillRect(40,U,176,7);return le.fillStyle="#505050",le.fillRect(0,0,256,256),le.fillStyle="#909090",le.fillRect(18,18,220,220),Gn(te,256,vn(314),{scratches:15,grime:18,rust:4,dust:14}),{map:t(ai($,{isColor:!0})),bumpMap:t(ai(j,{isColor:!1}))}},c=(H,$,j="#44C8D8",te="#151a20")=>{let le=document.createElement("canvas");le.width=512,le.height=192;let U=le.getContext("2d");U.fillStyle=te,U.fillRect(0,0,512,192),U.strokeStyle=j,U.lineWidth=6,U.strokeRect(8,8,496,176),U.fillStyle=j,U.fillRect(8,8,26,176),U.fillStyle="#cfd4cf",U.font='bold 46px "Segoe UI", Arial, sans-serif',U.textBaseline="middle",U.fillText(H,54,74),U.fillStyle=j,U.font="600 26px Consolas, monospace",U.fillText($,54,134),Gn(U,192,vn(H.length*91),{scratches:18,grime:8,rust:2,dust:6});let q=new Ri(le);return q.colorSpace=Bt,q.needsUpdate=!0,t(q)},h=(H,$,j="#44C8D8")=>{let te=document.createElement("canvas");te.width=512,te.height=320;let le=te.getContext("2d");le.fillStyle="#071116",le.fillRect(0,0,512,320),le.fillStyle="rgba(68,200,216,0.05)";for(let q=0;q<320;q+=6)le.fillRect(0,q,512,2);le.strokeStyle=j,le.lineWidth=4,le.strokeRect(10,10,492,300),le.fillStyle=j,le.fillRect(10,10,492,46),le.fillStyle="#081217",le.font="bold 26px Consolas, monospace",le.fillText(H,24,42),le.fillStyle="#b9e8f0",le.font="19px Consolas, monospace",$.forEach((q,be)=>{le.fillText(q,26,94+be*34)});let U=new Ri(te);return U.colorSpace=Bt,U.needsUpdate=!0,t(U)},d=i("#3d4349","#6c7780",101,1.1),u=i("#4c545b","#7da0ab",202,.45),f=i("#2f353b","#8f7245",303,1.4),p=n("#384149","#23282e","#44c8d8",401,.8),_=n("#343b42","#1f242a","#d98237",402,1.1),m=n("#3a3e41","#26282a","#b99a48",403,1.35),g=n("#4b5359","#2b3238","#83dceb",404,.55),v=n("#33383e","#202328","#a83d3d",405,1),T=n("#2e343a","#1b1f24","#d98237",406,1.25),x=s("#667781",501,5,55,.42),w=s("#242a31",502,6,45,.48),E=s("#694534",503,28,60,.82),y=s("#b99a48",504,10,62,.56),S=s("#c6722d",505,10,50,.55),I=s("#8f3434",506,8,52,.46),A=s("#b9b7a9",507,2,24,.34),L=s("#3b7f8c",508,4,34,.38),F=o(),D=a(),k=l(),z=(H,$,j)=>{let te=H.clone();return te.repeat.set($,j),te.needsUpdate=!0,t(te)},K=(H,$,j,te=.82,le=.18)=>t(new $e({map:z(H.map,$,j),bumpMap:z(H.bumpMap,$,j),bumpScale:.035,roughnessMap:z(H.roughnessMap,$,j),roughness:te,metalness:le})),G=(H,$,j)=>t(new $e({map:z(H.map,$,j),bumpMap:z(H.bumpMap,$,j),bumpScale:.04,roughnessMap:z(H.roughnessMap,$,j),roughness:.72,metalness:.28}));return{floorConcrete:K(d,4,4,.8,.16),floorLab:K(u,5,5,.55,.2),floorPower:K(f,6,5,.76,.26),wallHub:G(p,2,1),wallCorr:G(_,3,1),wallStorage:G(m,2,1),wallLab:G(g,2,1),wallSec:G(v,2,1),wallPower:G(T,3,1),ceiling:t(new $e({map:z(k.map,4,4),bumpMap:z(k.bumpMap,4,4),bumpScale:.03,roughness:.84,metalness:.24})),grate:t(new $e({map:z(D.map,3,3),bumpMap:z(D.bumpMap,3,3),bumpScale:.05,roughness:.62,metalness:.72})),hazard:t(new $e({map:z(F,3,1),roughness:.68,metalness:.22})),steel:t(new $e({map:x.map,bumpMap:x.bumpMap,bumpScale:.02,roughnessMap:x.roughnessMap,roughness:.45,metalness:.78})),darkMetal:t(new $e({map:w.map,bumpMap:w.bumpMap,bumpScale:.02,roughnessMap:w.roughnessMap,roughness:.5,metalness:.72})),rust:t(new $e({map:E.map,bumpMap:E.bumpMap,bumpScale:.04,roughnessMap:E.roughnessMap,roughness:.88,metalness:.45})),yellowMetal:t(new $e({map:y.map,bumpMap:y.bumpMap,bumpScale:.025,roughnessMap:y.roughnessMap,roughness:.55,metalness:.48})),orangeMetal:t(new $e({map:S.map,bumpMap:S.bumpMap,bumpScale:.025,roughnessMap:S.roughnessMap,roughness:.52,metalness:.46})),redArmor:t(new $e({map:I.map,bumpMap:I.bumpMap,bumpScale:.025,roughnessMap:I.roughnessMap,roughness:.46,metalness:.58})),pearlShell:t(new $e({map:A.map,bumpMap:A.bumpMap,bumpScale:.015,roughnessMap:A.roughnessMap,roughness:.34,metalness:.25})),cyanArmor:t(new $e({map:L.map,bumpMap:L.bumpMap,bumpScale:.02,roughnessMap:L.roughnessMap,roughness:.38,metalness:.55})),rubber:t(new $e({color:1514014,roughness:.92,metalness:.08})),copper:t(new $e({color:10249796,roughness:.36,metalness:.85})),paper:t(new $e({color:12762798,roughness:.95,metalness:0})),glass:t(new _s({color:10406356,transparent:!0,opacity:.26,roughness:.14,metalness:.08,transmission:0,reflectivity:.85,clearcoat:.8,clearcoatRoughness:.18,depthWrite:!1})),glassOptic:t(new _s({color:2110781,roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.72})),emissiveCyan:t(new $e({color:4507864,emissive:4507864,emissiveIntensity:1.9,roughness:.2})),emissiveBlue:t(new $e({color:8641771,emissive:8641771,emissiveIntensity:1.7,roughness:.2})),emissiveOrange:t(new $e({color:14254647,emissive:14254647,emissiveIntensity:1.7,roughness:.25})),emissiveRed:t(new $e({color:11025725,emissive:13911622,emissiveIntensity:1.8,roughness:.25})),emissiveOff:t(new $e({color:1975596,emissive:395789,emissiveIntensity:.1,roughness:.5})),makeSignTexture:c,makeScreenTexture:h,makeWallMatClone:(H,$,j)=>G({hub:p,corr:_,storage:m,lab:g,sec:v,power:T}[H]||_,$,j),makeFloorMatClone:(H,$,j)=>K({concrete:d,lab:u,power:f}[H]||d,$,j,H==="lab"?.54:.8,.2),dispose:()=>{for(let H of e)H.dispose?.()}}}var Ru=xt(()=>{Xt()});var ol,Cu=xt(()=>{ol=class{constructor(e=.65){this.ctx=null,this.master=null,this.volume=e,this.initialized=!1,this.muted=!1,this.droneGain=null,this.reactorGain=null,this.lastFootstep=0,this.lastServo=0}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(this.ctx.destination),this.startAmbience(),this.initialized=!0}catch{}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.05)}startAmbience(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter();this.droneGain=this.ctx.createGain(),t.type="sawtooth",t.frequency.value=46,i.type="triangle",i.frequency.value=69.3,n.type="lowpass",n.frequency.value=120,this.droneGain.gain.value=.08,t.connect(n),i.connect(n),n.connect(this.droneGain),this.droneGain.connect(this.master),t.start(e),i.start(e);let s=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter();this.reactorGain=this.ctx.createGain(),s.type="sawtooth",s.frequency.value=92,o.type="bandpass",o.frequency.value=180,o.Q.value=2.5,this.reactorGain.gain.value=.008,s.connect(o),o.connect(this.reactorGain),this.reactorGain.connect(this.master),s.start(e);let a=this.ctx.sampleRate*2,l=this.ctx.createBuffer(1,a,this.ctx.sampleRate),c=l.getChannelData(0),h=0;for(let p=0;p<a;p++){let _=Math.random()*2-1;c[p]=(h+.02*_)/1.02,h=c[p],c[p]*=2.4}let d=this.ctx.createBufferSource();d.buffer=l,d.loop=!0;let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=260;let f=this.ctx.createGain();f.gain.value=.055,d.connect(u),u.connect(f),f.connect(this.master),d.start(e)}setReactorLevel(e){!this.reactorGain||!this.ctx||this.reactorGain.gain.setTargetAtTime(.01+e*.075,this.ctx.currentTime,.8)}_noiseBurst(e,t,i=1,n=.1){if(!this.ctx||!this.master)return;let s=this.ctx.currentTime,o=Math.max(128,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let u=0;u<o;u++)l[u]=Math.random()*2-1;let c=this.ctx.createBufferSource();c.buffer=a;let h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t,h.Q.value=i;let d=this.ctx.createGain();d.gain.setValueAtTime(n,s),d.gain.exponentialRampToValueAtTime(8e-4,s+e),c.connect(h),h.connect(d),d.connect(this.master),c.start(s),c.stop(s+e)}playFootstep(e=!1){if(!this.ctx||!this.master)return;let t=performance.now(),i=e?290:450;if(t-this.lastFootstep<i)return;this.lastFootstep=t;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="triangle";let a=75+Math.random()*22;s.frequency.setValueAtTime(a,n),s.frequency.exponentialRampToValueAtTime(34,n+.09),o.gain.setValueAtTime(e?.16:.1,n),o.gain.exponentialRampToValueAtTime(.001,n+.11),s.connect(o),o.connect(this.master),s.start(n),s.stop(n+.12),this._noiseBurst(.06,950+Math.random()*350,2.2,e?.055:.032)}playJump(){this._noiseBurst(.14,420,1.5,.07)}playLand(e=.7){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.frequency.setValueAtTime(92,t),i.frequency.exponentialRampToValueAtTime(28,t+.14),n.gain.setValueAtTime(.18*Math.min(1,e),t),n.gain.exponentialRampToValueAtTime(.001,t+.16),i.connect(n),n.connect(this.master),i.start(t),i.stop(t+.17)}playPickup(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(520,e+.09),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.12),this._noiseBurst(.05,1600,3,.04)}playDrop(e=!1,t=1){if(!this.ctx||!this.master)return;let i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?115:190,i),n.frequency.exponentialRampToValueAtTime(e?32:55,i+.15),s.gain.setValueAtTime((e?.2:.11)*t,i),s.gain.exponentialRampToValueAtTime(.001,i+.16),n.connect(s),s.connect(this.master),n.start(i),n.stop(i+.17),this._noiseBurst(.08,e?520:1200,1.8,(e?.09:.04)*t)}playDoor(e=!0){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime;this._noiseBurst(.45,e?1400:900,1.2,.085);let i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e?78:138,t),i.frequency.linearRampToValueAtTime(e?145:70,t+.55);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=320,n.gain.setValueAtTime(.08,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(s),s.connect(n),n.connect(this.master),i.start(t),i.stop(t+.62)}playBatteryInsert(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime;[220,330,440,660].forEach((i,n)=>{let s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine";let a=e+n*.065;s.frequency.setValueAtTime(i,a),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.28),s.connect(o),o.connect(this.master),s.start(a),s.stop(a+.3)})}playPowerRestore(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(42,e),t.frequency.exponentialRampToValueAtTime(210,e+1.8);let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(1200,e+1.7),i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.18,e+.4),i.gain.exponentialRampToValueAtTime(.001,e+2.3),t.connect(n),n.connect(i),i.connect(this.master),t.start(e),t.stop(e+2.35),this.playBatteryInsert()}playRepairWrench(){if(this._noiseBurst(.1,2200,4.5,.09),!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(180,e+.09),i.gain.setValueAtTime(.07,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.12)}playSpark(e=.7){this._noiseBurst(.09,3400+Math.random()*1600,2,.06*e)}playRobotChirp(e="companion",t="curious",i=1){if(!this.ctx||!this.master)return;let n=this.ctx.currentTime,o={worker:210,engineer:360,guard:145,explorer:520,companion:440}[e]||360,a={curious:[1,1.25],learn:[1,1.25,1.5,1.85],confused:[1.15,.85,.92],alert:[1.4,1.4,1.1],happy:[1,1.33,1.5],share:[1.2,1.5,1.2]};(a[t]||a.curious).forEach((c,h)=>{let d=this.ctx.createOscillator(),u=this.ctx.createGain();d.type=e==="guard"?"square":e==="worker"?"triangle":"sine";let f=n+h*.075;d.frequency.setValueAtTime(o*c,f),d.frequency.exponentialRampToValueAtTime(o*c*1.06,f+.055),u.gain.setValueAtTime(.06*i,f),u.gain.exponentialRampToValueAtTime(.001,f+.085),d.connect(u),u.connect(this.master),d.start(f),d.stop(f+.095)})}playServo(e=.5){if(!this.ctx||!this.master)return;let t=performance.now();if(t-this.lastServo<380)return;this.lastServo=t;let i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(160,i),n.frequency.linearRampToValueAtTime(220,i+.09);let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=600,s.gain.setValueAtTime(.018*e,i),s.gain.exponentialRampToValueAtTime(.001,i+.1),n.connect(o),o.connect(s),s.connect(this.master),n.start(i),n.stop(i+.12)}playUiClick(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(680,e),t.frequency.exponentialRampToValueAtTime(420,e+.04),i.gain.setValueAtTime(.05,e),i.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.06)}playDenied(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="square";let s=e+t*.11;i.frequency.setValueAtTime(180-t*35,s),n.gain.setValueAtTime(.075,s),n.gain.exponentialRampToValueAtTime(.001,s+.09),i.connect(n),n.connect(this.master),i.start(s),i.stop(s+.1)}}playAlarmPulse(e=!1){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth";let s=e?620:420,o=e?340:250;i.frequency.setValueAtTime(s,t),i.frequency.linearRampToValueAtTime(o,t+.34);let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=e?1300:880,n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(e?.12:.075,t+.04),n.gain.exponentialRampToValueAtTime(.001,t+.38),i.connect(a),a.connect(n),n.connect(this.master),i.start(t),i.stop(t+.4)}playCountdownTick(e=!1){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e?980:720,t),n.gain.setValueAtTime(e?.09:.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),i.connect(n),n.connect(this.master),i.start(t),i.stop(t+.09)}playSystemCollapse(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(22,e+3.4);let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(950,e),n.frequency.exponentialRampToValueAtTime(75,e+3.2),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+3.6),t.connect(n),n.connect(i),i.connect(this.master),t.start(e),t.stop(e+3.7),this._noiseBurst(.95,620,.9,.14),this.droneGain&&this.droneGain.gain.setTargetAtTime(.008,e,.8),this.reactorGain&&this.reactorGain.gain.setTargetAtTime(.001,e,.5)}restoreAmbience(){this.ctx&&this.droneGain&&this.droneGain.gain.setTargetAtTime(.08,this.ctx.currentTime,.6)}}});function Iu(r="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d"),n=i.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,r),n.addColorStop(.45,r.replace(",1)",",0.45)")),n.addColorStop(1,e),i.fillStyle=n,i.fillRect(0,0,64,64);let s=new Ri(t);return s.needsUpdate=!0,s}var al,Pu=xt(()=>{Xt();al=class{constructor(e){this.scene=e,this.dotTex=Iu("rgba(255,255,255,1)","rgba(255,255,255,0)"),this.steamTex=Iu("rgba(210,224,232,1)","rgba(180,200,210,0)"),this.dustCount=460;let t=new Float32Array(this.dustCount*3);this.dustSeed=new Float32Array(this.dustCount);for(let d=0;d<this.dustCount;d++)t[d*3]=(Math.random()-.5)*62,t[d*3+1]=.4+Math.random()*5.8,t[d*3+2]=-28+Math.random()*52,this.dustSeed[d]=Math.random()*Math.PI*2;let i=new At;i.setAttribute("position",new Vt(t,3));let n=new un({color:12044756,map:this.dotTex,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:fi});this.dustPoints=new Ln(i,n),this.scene.add(this.dustPoints),this.maxSparks=220,this.sparks=Array.from({length:this.maxSparks},()=>({active:!1,life:0,maxLife:.5,px:0,py:-99,pz:0,vx:0,vy:0,vz:0}));let s=new Float32Array(this.maxSparks*3),o=new Float32Array(this.maxSparks*3);this.sparkGeo=new At,this.sparkGeo.setAttribute("position",new Vt(s,3)),this.sparkGeo.setAttribute("color",new Vt(o,3));let a=new un({size:.14,map:this.dotTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:fi});this.sparkPoints=new Ln(this.sparkGeo,a),this.sparkPoints.frustumCulled=!1,this.scene.add(this.sparkPoints),this.maxSteam=120,this.steams=Array.from({length:this.maxSteam},()=>({active:!1,life:0,maxLife:1.5,px:0,py:-99,pz:0,vx:0,vy:0,vz:0,r:.8,g:.9,b:.95}));let l=new Float32Array(this.maxSteam*3),c=new Float32Array(this.maxSteam*3);this.steamGeo=new At,this.steamGeo.setAttribute("position",new Vt(l,3)),this.steamGeo.setAttribute("color",new Vt(c,3));let h=new un({size:.72,map:this.steamTex,vertexColors:!0,transparent:!0,opacity:.24,depthWrite:!1});this.steamPoints=new Ln(this.steamGeo,h),this.steamPoints.frustumCulled=!1,this.scene.add(this.steamPoints),this.steamEmitters=[],this.sparkEmitters=[],this.time=0}addSteamEmitter(e,t,i=.22,n=[.75,.85,.9]){this.steamEmitters.push({pos:e.clone(),dir:t.clone(),interval:i,timer:Math.random()*i,color:n})}addSparkEmitter(e,t=1.6,i=16754252){this.sparkEmitters.push({pos:e.clone(),interval:t,timer:Math.random()*t,hex:i,active:!0})}emitSparks(e,t=14,i=16756053,n=3.8){let s=new Ge(i),o=0;for(let a=0;a<this.maxSparks&&o<t;a++){let l=this.sparks[a];if(!l.active){l.active=!0,l.life=0,l.maxLife=.28+Math.random()*.42,l.px=e.x+(Math.random()-.5)*.14,l.py=e.y+(Math.random()-.5)*.14,l.pz=e.z+(Math.random()-.5)*.14,l.vx=(Math.random()-.5)*n,l.vy=1.2+Math.random()*n*.85,l.vz=(Math.random()-.5)*n;let c=a*3;this.sparkGeo.attributes.color.array[c]=s.r,this.sparkGeo.attributes.color.array[c+1]=s.g,this.sparkGeo.attributes.color.array[c+2]=s.b,o++}}this.sparkGeo.attributes.color.needsUpdate=!0}emitSteam(e,t,i=[.75,.85,.9]){for(let n=0;n<this.maxSteam;n++){let s=this.steams[n];if(!s.active){s.active=!0,s.life=0,s.maxLife=1.3+Math.random()*.9,s.px=e.x+(Math.random()-.5)*.12,s.py=e.y+(Math.random()-.5)*.12,s.pz=e.z+(Math.random()-.5)*.12,s.vx=t.x*(.7+Math.random()*.55)+(Math.random()-.5)*.22,s.vy=t.y*(.7+Math.random()*.55)+.18+Math.random()*.25,s.vz=t.z*(.7+Math.random()*.55)+(Math.random()-.5)*.22,s.r=i[0],s.g=i[1],s.b=i[2];return}}}update(e,t=null,i=null){this.time+=e;let n=this.dustPoints.geometry.attributes.position.array;for(let c=0;c<this.dustCount;c++){let h=c*3,d=this.dustSeed[c];n[h]+=Math.sin(this.time*.25+d)*e*.08,n[h+1]+=Math.cos(this.time*.22+d*1.4)*e*.05,n[h+2]+=Math.sin(this.time*.18+d*.9)*e*.06}this.dustPoints.geometry.attributes.position.needsUpdate=!0;for(let c of this.steamEmitters)c.timer-=e,c.timer<=0&&(c.timer=c.interval+Math.random()*.1,this.emitSteam(c.pos,c.dir,c.color));for(let c of this.sparkEmitters)if(c.active&&(c.timer-=e,c.timer<=0&&(c.timer=c.interval*(.65+Math.random()*.9),this.emitSparks(c.pos,9,c.hex,3.2),t&&i))){let h=i.distanceTo(c.pos);h<15&&t.playSpark(Math.max(.1,1-h/15)*.55)}let s=this.sparkGeo.attributes.position.array,o=this.sparkGeo.attributes.color.array;for(let c=0;c<this.maxSparks;c++){let h=this.sparks[c],d=c*3;if(!h.active){s[d+1]=-999;continue}if(h.life+=e,h.life>=h.maxLife){h.active=!1,s[d+1]=-999;continue}h.vy-=9.5*e,h.px+=h.vx*e,h.py+=h.vy*e,h.pz+=h.vz*e,h.py<.04&&(h.py=.04,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6);let u=1-h.life/h.maxLife;s[d]=h.px,s[d+1]=h.py,s[d+2]=h.pz,o[d]*=.985,o[d+1]*=.97,o[d+2]*=.94+u*.02}this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0;let a=this.steamGeo.attributes.position.array,l=this.steamGeo.attributes.color.array;for(let c=0;c<this.maxSteam;c++){let h=this.steams[c],d=c*3;if(!h.active){a[d+1]=-999;continue}if(h.life+=e,h.life>=h.maxLife){h.active=!1,a[d+1]=-999;continue}h.px+=h.vx*e,h.py+=h.vy*e,h.pz+=h.vz*e,h.vx*=.96,h.vz*=.96;let u=h.life/h.maxLife,f=Math.sin(u*Math.PI);a[d]=h.px,a[d+1]=h.py,a[d+2]=h.pz,l[d]=h.r*f,l[d+1]=h.g*f,l[d+2]=h.b*f}this.steamGeo.attributes.position.needsUpdate=!0,this.steamGeo.attributes.color.needsUpdate=!0}dispose(){this.dotTex.dispose(),this.steamTex.dispose(),this.dustPoints.geometry.dispose(),this.dustPoints.material.dispose(),this.sparkGeo.dispose(),this.sparkPoints.material.dispose(),this.steamGeo.dispose(),this.steamPoints.material.dispose()}}});function Mn(r,e,t,i,n,s=null,o=10){let a=new R().subVectors(t,e),l=a.length();if(l<.01)return null;let c=new st,h=new Xe(i,i,l,o),d=new N(h,n);if(d.castShadow=!1,d.receiveShadow=!0,c.add(d),s&&l>1.2){let f=new Xe(i*1.28,i*1.28,.14,o),p=Math.max(2,Math.floor(l/3.2));for(let _=0;_<p;_++){let m=-.45+.9*_/Math.max(1,p-1),g=new N(f,s);g.position.y=l*m,c.add(g)}}let u=new R().addVectors(e,t).multiplyScalar(.5);return c.position.copy(u),c.quaternion.setFromUnitVectors(new R(0,1,0),a.normalize()),r.add(c),c}function Wr(r,e,t,i=.85,n=.032,s){let o=new R().addVectors(e,t).multiplyScalar(.5);o.y-=i;let a=new R().lerpVectors(e,t,.25);a.y-=i*.78;let l=new R().lerpVectors(e,t,.75);l.y-=i*.78;let c=new fs([e,a,o,l,t]),h=new gr(c,16,n,6,!1),d=new N(h,s);return r.add(d),d}function Xr(r,e,t,i,n,s,o,a,l=.055){let c=new Xe(n,s,o,18,1,!0);c.translate(0,-o/2,0);let h=new hi({color:a,transparent:!0,opacity:l,side:ni,depthWrite:!1,blending:fi}),d=new N(c,h);return d.position.copy(e),d.rotation.set(t,0,i),r.add(d),d}function je(r,e,t,i=.04,n=2){let s=Math.min(i,r*.2,e*.2,t*.2),o=new ps,a=-r/2,l=-e/2;o.moveTo(a+s,l),o.lineTo(a+r-s,l),o.quadraticCurveTo(a+r,l,a+r,l+s),o.lineTo(a+r,l+e-s),o.quadraticCurveTo(a+r,l+e,a+r-s,l+e),o.lineTo(a+s,l+e),o.quadraticCurveTo(a,l+e,a,l+e-s),o.lineTo(a,l+s),o.quadraticCurveTo(a,l,a+s,l);let c=new pr(o,{depth:Math.max(.01,t-s*2),bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:n});return c.center(),c}function Lu(r,e,t,i,n,s,o="solid"){return{minX:r,minY:e,minZ:t,maxX:i,maxY:n,maxZ:s,tag:o}}var ll=xt(()=>{Xt()});var cl,Du=xt(()=>{Xt();Hn();ll();cl=class{constructor(e,t,i){this.scene=e,this.mats=t,this.particles=i,this.root=new st,this.scene.add(this.root),this.colliders=[],this.sightBlockers=[],this.surfaces=[],this.interactables=[],this.doors=new Map,this.sockets=new Map,this.junctions=new Map,this.flickerLights=[],this.roomLights=[],this.conduitMats=[],this.cameras=[],this.turbineRotor=null,this.turbineCoreMat=null,this.holoRing=null,this.holoNodes=[],this.labCoreRings=[],this.arcPylon=null,this.elevator=null,this.salvagePad=null,this.relayRepair=null,this.secConsole=null,this.powerLevel=0,this.relayRepaired=!1,this.relayPowered=!1,this.pylonActive=!0,this.pylonHp=3,this.salvageCount=0,this.time=0,this.emergencyActive=!1,this.emergencyUrgency=0,this.blackoutAmount=0,this.failureMarker=null,this.failureLight=null,this._buildRooms(),this._buildWallsAndDoors(),this._buildArchitectureDetails(),this._buildCryoBay(),this._buildAtrium(),this._buildStorageBay(),this._buildRelayRoom(),this._buildCorridor(),this._buildPowerHall(),this._buildResearchLab(),this._buildSecurityBay(),this._buildWallJunctions(),this._buildLighting(),this._buildFailureBeacon()}_addCollider(e,t,i,n,s,o,a=!0,l="wall"){let c=Lu(e,t,i,n,s,o,l);return this.colliders.push(c),a&&this.sightBlockers.push(c),c}_addMeshBox(e,t,i,n,s,o,a,{collide:l=!0,blocksSight:c=!0,castShadow:h=!1,receiveShadow:d=!0,tag:u="solid"}={}){let f=new N(new Ae(e,t,i),a);return f.position.set(n,s,o),f.castShadow=h,f.receiveShadow=d,this.root.add(f),l&&this._addCollider(n-e/2,s-t/2,o-i/2,n+e/2,s+t/2,o+i/2,c,u),f}_buildRooms(){let e={cryo:"floorLab",hub:"floorConcrete",corridor:"floorConcrete",storage:"floorConcrete",maintenance:"floorPower",lab:"floorLab",power:"floorPower",security:"floorConcrete"};for(let t of zn){let i=t.xMax-t.xMin,n=t.zMax-t.zMin,s=(t.xMin+t.xMax)*.5,o=(t.zMin+t.zMax)*.5,a=e[t.theme]==="floorLab"?"lab":e[t.theme]==="floorPower"?"power":"concrete",l=this.mats.makeFloorMatClone(a,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(n/4))),c=new N(new ti(i,n),l);c.rotation.x=-Math.PI*.5,c.position.set(s,0,o),c.receiveShadow=!0,this.root.add(c);let h=this.mats.ceiling.clone();h.map=this.mats.ceiling.map.clone(),h.map.repeat.set(Math.max(1,Math.round(i/3.5)),Math.max(1,Math.round(n/3.5))),h.map.needsUpdate=!0;let d=new N(new ti(i,n),h);d.rotation.x=Math.PI*.5,d.position.set(s,t.height,o),this.root.add(d)}}_buildWallSegment(e,t,i,n,s,o,a=[]){let c=[...a].sort((u,f)=>u.pos-f.pos),h=i,d=(u,f,p,_,m=!1)=>{let g=f-u,v=_-p;if(g<.05||v<.05)return;let T=(u+f)*.5,x=(p+_)*.5;if(m){let A=e==="x"?g:.08,L=e==="x"?.08:g,F=e==="x"?T:t,D=e==="x"?t:T,k=new N(new Ae(A,v,L),this.mats.glass);k.position.set(F,x,D),this.root.add(k),this._addCollider(F-A/2-.14,p,D-L/2-.14,F+A/2+.14,_,D+L/2+.14,!1,"glass");let z=Math.max(1,Math.floor(g/2.6));for(let K=1;K<z;K++){let G=u+g*K/z,ne=e==="x"?G:t,H=e==="x"?t:G,$=new N(new Ae(e==="x"?.12:.22,v,e==="x"?.22:.12),this.mats.darkMetal);$.position.set(ne,x,H),this.root.add($)}return}let w=e==="x"?g:.56,E=e==="x"?.56:g,y=e==="x"?T:t,S=e==="x"?t:T,I=this.mats.makeWallMatClone(o,Math.max(1,Math.round(g/4.2)),1);this._addMeshBox(w,v,E,y,x,S,I,{collide:!0,blocksSight:!0,receiveShadow:!0})};for(let u of c){let f=u.pos-u.width*.5,p=u.pos+u.width*.5;if(d(h,f,0,s,!1),u.type==="window"){d(f,p,0,u.sill??1.15,!1),d(f,p,u.sill??1.15,u.top??3.3,!0),d(f,p,u.top??3.3,s,!1);let _=e==="x"?u.pos:t,m=e==="x"?t:u.pos,g=e==="x"?u.width+.12:.56+.12,v=e==="x"?.56+.12:u.width+.12,T=new N(new Ae(g,.12,v),this.mats.steel);T.position.set(_,u.sill??1.15,m),this.root.add(T);let x=T.clone();x.position.y=u.top??3.3,this.root.add(x)}else d(f,p,u.height,s,!1);h=p}d(h,n,0,s,!1)}_buildWallsAndDoors(){this._buildWallSegment("x",26,-8.3,8.3,4.8,"lab"),this._buildWallSegment("z",-8,12,26,4.8,"lab"),this._buildWallSegment("z",8,12,26,4.8,"lab"),this._buildWallSegment("x",12,-10,10,6.8,"hub",[{type:"window",pos:-4.8,width:3.4,sill:1.2,top:3.2},{type:"door",pos:0,width:3.2,height:3.2},{type:"window",pos:4.8,width:3.4,sill:1.2,top:3.2}]),this._buildWallSegment("z",-10,-4,12,6.8,"hub",[{type:"window",pos:-.6,width:3.2,sill:1.3,top:3.3},{type:"door",pos:4,width:3.2,height:3.2},{type:"window",pos:8.6,width:3.2,sill:1.3,top:3.3}]),this._buildWallSegment("z",10,-4,12,6.8,"hub",[{type:"window",pos:-.6,width:3.2,sill:1.3,top:3.3},{type:"door",pos:4,width:3.2,height:3.2},{type:"window",pos:8.6,width:3.2,sill:1.3,top:3.3}]),this._buildWallSegment("x",1,-14.3,-9.7,4.6,"corr"),this._buildWallSegment("x",7,-14.3,-9.7,4.6,"corr"),this._buildWallSegment("x",1,9.7,14.3,4.6,"corr"),this._buildWallSegment("x",7,9.7,14.3,4.6,"corr"),this._buildWallSegment("z",-32,-4,16,5.8,"storage"),this._buildWallSegment("x",16,-32.3,-13.7,5.8,"storage"),this._buildWallSegment("z",-14,-4,16,5.8,"storage",[{type:"door",pos:4,width:3.6,height:3.3}]),this._buildWallSegment("z",32,-4,16,5.8,"power"),this._buildWallSegment("x",16,13.7,32.3,5.8,"power"),this._buildWallSegment("z",14,-4,16,5.8,"power",[{type:"door",pos:4,width:3.6,height:3.3}]),this._buildWallSegment("x",-4,-32.3,-14,5.8,"storage",[{type:"door",pos:-22,width:3.2,height:3.2}]),this._buildWallSegment("x",-4,-14,-10,5,"corr"),this._buildWallSegment("x",-4,-10,10,6.8,"hub",[{type:"window",pos:-5.4,width:4,sill:1.1,top:3.5},{type:"door",pos:0,width:3.4,height:3.3},{type:"window",pos:5.4,width:4,sill:1.1,top:3.5}]),this._buildWallSegment("x",-4,10,14,5,"corr"),this._buildWallSegment("x",-4,14,32.3,5.8,"power",[{type:"door",pos:22,width:3.2,height:3.2}]),this._buildWallSegment("z",-32,-10.3,-3.7,5,"corr"),this._buildWallSegment("z",32,-10.3,-3.7,5,"corr"),this._buildWallSegment("x",-10,-32.3,-12,5.6,"lab",[{type:"window",pos:-27.4,width:4,sill:1.15,top:3.3},{type:"door",pos:-22,width:3.2,height:3.2},{type:"window",pos:-16.6,width:4,sill:1.15,top:3.3}]),this._buildWallSegment("x",-10,-12,12,8.6,"power",[{type:"window",pos:-6.8,width:5.8,sill:1.1,top:4.3},{type:"door",pos:0,width:3.8,height:3.5},{type:"window",pos:6.8,width:5.8,sill:1.1,top:4.3}]),this._buildWallSegment("x",-10,12,32.3,5.6,"sec",[{type:"window",pos:16.6,width:4,sill:1.15,top:3.3},{type:"door",pos:22,width:3.2,height:3.2},{type:"window",pos:27.4,width:4,sill:1.15,top:3.3}]),this._buildWallSegment("z",-32,-28.3,-10,5.6,"lab"),this._buildWallSegment("x",-28,-32.3,-12,5.6,"lab"),this._buildWallSegment("z",-12,-30.3,-10,8.6,"power"),this._buildWallSegment("x",-30,-12.3,12.3,8.6,"power"),this._buildWallSegment("z",12,-30.3,-10,8.6,"power"),this._buildWallSegment("z",32,-28.3,-10,5.6,"sec"),this._buildWallSegment("x",-28,12,32.3,5.6,"sec");for(let e of Su)this._createDoor(e)}_createDoor(e){let t=new st;t.position.set(e.x,0,e.z),e.axis==="z"&&(t.rotation.y=Math.PI*.5),this.root.add(t);let i=je(.32,e.height+.16,.78,.04,1),n=new N(i,this.mats.darkMetal);n.position.set(-e.width*.5-.12,e.height*.5+.08,0);let s=n.clone();s.position.x=e.width*.5+.12;let o=new N(je(e.width+.62,.36,.82,.04,1),this.mats.darkMetal);o.position.set(0,e.height+.18,0);let a=new N(new Ae(e.width+.2,.12,.84),this.mats.hazard);a.position.set(0,e.height+.02,0),t.add(n,s,o,a);let l=e.width*.5-.01,c=je(l,e.height-.04,.22,.03,1),h=e.id==="DOOR_PWR"?this.mats.yellowMetal:e.id==="DOOR_LAB"?this.mats.cyanArmor:this.mats.steel,d=new N(c,h);d.position.set(-l*.5-.01,e.height*.5,0),d.castShadow=!0;let u=new N(c,h);u.position.set(l*.5+.01,e.height*.5,0),u.castShadow=!0;let f=this.mats.darkMetal;for(let E of[d,u]){let y=new N(new Ae(l*.85,.14,.26),f);y.position.y=-.35,E.add(y);let S=new N(new Ae(l*.45,.46,.25),this.mats.glass);S.position.y=.42,E.add(S)}t.add(d,u);let p=new $e({color:e.locked?11025725:4507864,emissive:e.locked?13188927:4507864,emissiveIntensity:2}),_=new N(new Ae(e.width*.65,.1,.88),p);_.position.set(0,e.height+.36,0),t.add(_);let m=[{lx:e.width*.5+.48,lz:.38,ry:0},{lx:-(e.width*.5+.48),lz:-.38,ry:Math.PI}],g=[];for(let E of m){let y=new N(je(.28,.44,.12,.02,1),this.mats.darkMetal);y.position.set(E.lx,1.32,E.lz),y.rotation.y=E.ry;let S=new N(new Ae(.16,.16,.06),p);S.position.set(0,.04,.06),y.add(S),y.userData.interact={type:"door_panel",doorId:e.id,label:e.label},S.userData.interact={type:"door_panel",doorId:e.id,label:e.label},t.add(y),this.interactables.push(y,S),g.push(y)}let v=e.axis==="x"?e.width:.45,T=e.axis==="x"?.45:e.width,x=this._addCollider(e.x-v/2,0,e.z-T/2,e.x+v/2,e.height,e.z+T/2,!0,"door"),w=g.map(E=>{let y=new R;return E.getWorldPosition(y),y});this.doors.set(e.id,{...e,group:t,leftLeaf:d,rightLeaf:u,leafW:l,statusMat:p,openAmount:e.open?1:0,collider:x,panelPositions:w,autoCloseTimer:0})}setDoorOpen(e,t){let i=this.doors.get(e);return!i||i.locked&&t?!1:(i.open===t||(i.open=t,i.autoCloseTimer=t?16:0),!0)}unlockDoor(e){let t=this.doors.get(e);t&&(t.locked=!1,t.statusMat.color.setHex(4507864),t.statusMat.emissive.setHex(4507864))}_addSign(e,t,i,n,s,o,a=0,l=2.6,c=.92){let h=this.mats.makeSignTexture(e,t,i),d=new $e({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.48,roughness:.4}),u=new N(new Ae(l,c,.08),[this.mats.darkMetal,this.mats.darkMetal,this.mats.darkMetal,this.mats.darkMetal,d,this.mats.darkMetal]);u.position.set(n,s,o),u.rotation.y=a,this.root.add(u)}_addWorkbench(e,t,i=0,n=2.2,s=1){let o=new st;o.position.set(e,0,t),o.rotation.y=i;let a=new N(je(n,.1,s,.02,1),this.mats.steel);a.position.y=.87,a.castShadow=!0,a.receiveShadow=!0,o.add(a);let l=new Ae(.1,.84,.1);for(let u of[-n*.44,n*.44])for(let f of[-s*.4,s*.4]){let p=new N(l,this.mats.darkMetal);p.position.set(u,.42,f),o.add(p)}let c=new N(new Ae(n*.88,.05,s*.78),this.mats.darkMetal);c.position.y=.25,o.add(c),this.root.add(o);let h=Math.abs(Math.cos(i))*(n*.5)+Math.abs(Math.sin(i))*(s*.5),d=Math.abs(Math.sin(i))*(n*.5)+Math.abs(Math.cos(i))*(s*.5);this._addCollider(e-h,0,t-d,e+h,.92,t+d,!1,"bench"),this.surfaces.push({minX:e-h,maxX:e+h,minZ:t-d,maxZ:t+d,y:.92,id:"bench"})}_addTerminal(e,t,i,n,s,o,a,l="#44C8D8",c=null){let h=new st;h.position.set(i,0,n),h.rotation.y=s,this.root.add(h);let d=new N(je(.95,1.05,.62,.04,1),this.mats.darkMetal);d.position.y=.525,d.castShadow=!0,h.add(d);let u=new N(je(1.02,.08,.56,.02,1),this.mats.steel);u.position.set(0,1.06,.14),u.rotation.x=.2,h.add(u);let f=new N(new Ae(.56,.02,.22),this.mats.rubber);f.position.set(0,1.11,.22),f.rotation.x=.2,h.add(f);let p=new N(je(1.08,.72,.12,.03,1),this.mats.darkMetal);p.position.set(0,1.5,-.14),p.rotation.x=-.14,h.add(p);let _=this.mats.makeScreenTexture(o,a,l),m=new $e({map:_,emissiveMap:_,emissive:16777215,emissiveIntensity:.95,roughness:.18}),g=new N(new ti(.96,.6),m);g.position.set(0,1.5,-.075),g.rotation.x=-.14,h.add(g);let v={type:"terminal",terminalId:e,logId:c,label:t};return h.traverse(T=>{T.userData.interact=v,this.interactables.push(T)}),this._addCollider(i-.55,0,n-.4,i+.55,1.85,n+.4,!1,"terminal"),h}_addBatterySocket(e,t,i,n,s,o=0){let a=new st;a.position.set(i,n,s),a.rotation.y=o,this.root.add(a);let l=new N(je(.96,.36,.96,.05,1),this.mats.darkMetal);l.position.y=.18,l.castShadow=!0,a.add(l);let c=new N(new Xe(.28,.32,.22,16),this.mats.steel);c.position.y=.44,a.add(c);let h=new $e({color:14254647,emissive:14254647,emissiveIntensity:1.5}),d=new N(new Pt(.29,.036,8,20),h);d.rotation.x=Math.PI*.5,d.position.y=.54,a.add(d);let u=new N(new Ae(.22,1.25,.14),this.mats.darkMetal);u.position.set(0,.72,-.36),a.add(u);let f=new N(new Ae(.1,.85,.04),h);f.position.set(0,.82,-.28),a.add(f);let p={type:"socket",socketId:e,label:t};a.traverse(g=>{g.userData.interact=p,this.interactables.push(g)}),this._addCollider(i-.5,n,s-.5,i+.5,n+1.25,s+.5,!1,"socket");let _=new R(i,n+.42,s),m={id:e,label:t,group:a,rimMat:h,anchorWorld:_,powered:!1,batteryId:null};return this.sockets.set(e,m),m}_buildArchitectureDetails(){let e=new Ae(.45,5,.45),t=[[-28,2.5,-4.3],[-16,2.5,-4.3],[-6,2.5,-4.3],[6,2.5,-4.3],[16,2.5,-4.3],[28,2.5,-4.3],[-28,2.5,-9.7],[-16,2.5,-9.7],[-11.6,2.5,-9.7],[11.6,2.5,-9.7],[16,2.5,-9.7],[28,2.5,-9.7],[-9.5,3.4,-3.5],[9.5,3.4,-3.5],[-9.5,3.4,11.5],[9.5,3.4,11.5],[-31.4,2.9,1.5],[-31.4,2.9,10.5],[-14.6,2.9,11.5],[31.4,2.9,1.5],[31.4,2.9,10.5],[14.6,2.9,11.5]],i=new ds(e,this.mats.darkMetal,t.length),n=new Ft;t.forEach((h,d)=>{n.position.set(h[0],h[1],h[2]),h[1]>3?n.scale.set(1.25,1.38,1.25):n.scale.set(1,1,1),n.updateMatrix(),i.setMatrixAt(d,n.matrix)}),i.instanceMatrix.needsUpdate=!0,this.root.add(i);let s=new Ae(.24,.008,.32),o=[[-2.1,15.6],[1.4,14.2],[-3.8,8.2],[2.9,6.4],[-1.2,-1.8],[-17.4,6.8],[-23.1,3.2],[18.2,8.4],[-19.2,-6.5],[14.6,-7.2],[-20.5,-16.8],[19.4,-14.8],[-3.6,-16.2]],a=new ds(s,this.mats.paper,o.length);o.forEach((h,d)=>{n.position.set(h[0],.01,h[1]),n.rotation.set(0,d*1.13,0),n.scale.set(1,1,1),n.updateMatrix(),a.setMatrixAt(d,n.matrix)}),a.instanceMatrix.needsUpdate=!0,this.root.add(a),Mn(this.root,new R(-31,4.35,-5.2),new R(31,4.35,-5.2),.16,this.mats.steel,this.mats.darkMetal),Mn(this.root,new R(-31,4.55,-8.8),new R(31,4.55,-8.8),.22,this.mats.rust,this.mats.darkMetal),Mn(this.root,new R(-9.2,5.6,-3.5),new R(-9.2,5.6,11.5),.18,this.mats.steel,this.mats.darkMetal),Mn(this.root,new R(9.2,5.6,-3.5),new R(9.2,5.6,11.5),.18,this.mats.rust,this.mats.darkMetal),Wr(this.root,new R(-8,4.4,-5.2),new R(-2,4.4,-6.2),.72,.036,this.mats.rubber),Wr(this.root,new R(12,4.5,-8.5),new R(19,4.5,-7.2),.85,.04,this.mats.rubber),Wr(this.root,new R(-22,5.1,2),new R(-16,5.1,5.2),1.05,.035,this.mats.rubber),Wr(this.root,new R(17,5,2),new R(24,5,6.2),.95,.04,this.mats.rubber);let l=[{x:-9.4,y:3.9,z:9.8,baseRot:-Math.PI*.75},{x:9.4,y:3.9,z:-2.6,baseRot:Math.PI*.25},{x:0,y:4.1,z:-4.55,baseRot:Math.PI},{x:13,y:4.1,z:-11,baseRot:-Math.PI*.25}];for(let h of l){let d=new st;d.position.set(h.x,h.y,h.z);let u=new N(new Ae(.14,.14,.24),this.mats.darkMetal);d.add(u);let f=new st,p=new N(new Ae(.18,.14,.34),this.mats.pearlShell);p.position.set(0,-.08,.14);let _=new N(new It(.028,6,6),this.mats.emissiveRed);_.position.set(.06,-.04,.31),f.add(p,_),d.add(f),this.root.add(d),this.cameras.push({head:f,pos:new R(h.x,h.y,h.z),baseRot:h.baseRot})}let c=(h,d,u,f)=>{let p=new $e({color:2503226,emissive:14254647,emissiveIntensity:.35,roughness:.4});this.conduitMats.push(p);let _=new N(new Ae(u,.035,f),p);_.position.set(h,.015,d),this.root.add(_)};c(0,-10.5,.28,12),c(0,-.5,.28,8),c(10.5,-7,21,.26),c(-10.5,-7,21,.26),c(22,-1.5,.26,12)}_buildCryoBay(){let e=new st;e.position.set(-4.2,0,20.6),e.rotation.y=.55,this.root.add(e);let t=new N(je(1.5,.55,2.7,.06,2),this.mats.darkMetal);t.position.y=.275,t.castShadow=!0,e.add(t);let i=new N(new Ae(1.12,.14,2.25),this.mats.pearlShell);i.position.y=.58,e.add(i);let n=new N(new Ae(.9,.06,2),this.mats.emissiveCyan);n.position.y=.64,e.add(n);let s=new N(new Xe(.66,.66,2.15,16,1,!0,0,Math.PI),this.mats.glass);s.rotation.z=Math.PI*.5,s.rotation.y=Math.PI*.5,s.position.set(-.55,1.32,0),e.add(s),this._addCollider(-5.3,0,19.3,-3.1,1.8,21.9,!1,"cryopod"),this._addWorkbench(2.5,18,Math.PI*.5,2.4,1),this._addWorkbench(-1.8,18.5,0,1.6,.85);let o=new N(new ti(3.4,6.2),this.mats.grate);o.rotation.x=-Math.PI*.5,o.position.set(0,.015,17.5),this.root.add(o),this._addSign("CRYO BAY 01","AIRLOCK -> ATRIUM","#44C8D8",0,3.85,12.35,0,2.8,.82),this.particles.addSteamEmitter(new R(-4.8,.5,21.3),new R(.4,.8,.2),.28,[.68,.88,.96]),Xr(this.root,new R(-4.2,4.7,20.6),0,0,.55,2.3,4.6,vt.coldCyan,.045)}_buildAtrium(){let e=new st;e.position.set(0,0,4.2),this.root.add(e);let t=new N(new Xe(1.55,1.85,.88,8),this.mats.darkMetal);t.position.y=.44,t.castShadow=!0,t.receiveShadow=!0,e.add(t);let i=new N(new Pt(1.52,.08,10,24),this.mats.steel);i.rotation.x=Math.PI*.5,i.position.y=.9,e.add(i);let n=new N(new Xe(1.42,1.42,.06,20),this.mats.glassOptic);n.position.y=.9,e.add(n),this.holoRing=new st,this.holoRing.position.y=1.65;let s=new N(new Pt(.88,.022,8,36),this.mats.emissiveCyan);s.rotation.x=Math.PI*.5;let o=new N(new Pt(.56,.018,8,28),this.mats.emissiveBlue);o.rotation.x=Math.PI*.35;let a=new N(new mr(.22,0),this.mats.emissiveCyan);this.holoRing.add(s,o,a),e.add(this.holoRing);for(let l=0;l<4;l++){let c=l*Math.PI/2+Math.PI/4,h=new $e({color:14254647,emissive:14254647,emissiveIntensity:1.8}),d=new N(new It(.09,10,8),h);d.position.set(Math.sin(c)*.95,1.35,Math.cos(c)*.95),e.add(d),this.holoNodes.push(h)}this._addCollider(-1.85,0,2.35,1.85,1.15,6.05,!1,"holotable"),this._addTerminal("atrium_terminal","Facility Status Terminal",3.4,8.8,-.55,"HELIX OS // GRID",["POWER: 12% RESERVE","REACTOR: 0/3 CELLS","EAST RELAY: OFFLINE","LAB DOOR: LOCKED","PRESS [E] TO READ LOG"],"#44C8D8","atrium_terminal"),this._addSign("REACTOR HALL","MAIN SPINE CORRIDOR","#D98237",0,4.35,-3.65,0,3.4,.96),this._addSign("STORAGE BAY B","SALVAGE & CELLS","#B99A48",-9.62,4.25,4,Math.PI*.5,3,.88),this._addSign("EAST RELAY","MAINTENANCE & GRID","#44C8D8",9.62,4.25,4,-Math.PI*.5,3,.88),this._addSign("CRYO BAY 01","WAKE SECTOR","#83DCEB",0,4.25,11.65,Math.PI,2.8,.84);for(let l of[-1.2,4,9.2]){let c=new N(new Ae(19.6,.42,.48),this.mats.darkMetal);c.position.set(0,6.42,l),this.root.add(c)}Xr(this.root,new R(0,6.7,4.2),0,0,1.35,3.8,6.4,vt.paleBlue,.042)}_buildStorageBay(){let e=[{x:-29.2,z:1.5,rotY:Math.PI*.5},{x:-29.2,z:6.2,rotY:Math.PI*.5},{x:-29.2,z:11.2,rotY:Math.PI*.5},{x:-16.6,z:14,rotY:0},{x:-22.2,z:14,rotY:0}];for(let a of e){let l=new st;l.position.set(a.x,0,a.z),l.rotation.y=a.rotY;for(let f of[-1.5,1.5])for(let p of[-.55,.55]){let _=new N(new Ae(.1,3.4,.1),this.mats.darkMetal);_.position.set(f,1.7,p),l.add(_)}for(let f of[.3,1.35,2.4,3.35]){let p=new N(new Ae(3.2,.08,1.25),this.mats.steel);p.position.y=f,l.add(p)}let c=new N(new Ae(.85,.65,.78),this.mats.rust);c.position.set(-.75,1.72,0);let h=new N(new Ae(.75,.6,.75),this.mats.darkMetal);h.position.set(.65,2.74,0),l.add(c,h),this.root.add(l);let d=Math.abs(Math.cos(a.rotY))*1.6+Math.abs(Math.sin(a.rotY))*.65,u=Math.abs(Math.sin(a.rotY))*1.6+Math.abs(Math.cos(a.rotY))*.65;this._addCollider(a.x-d,0,a.z-u,a.x+d,3.4,a.z+u,!1,"rack")}this._addWorkbench(-27.8,12.8,Math.PI*.5,2,.9),this._addWorkbench(-16.8,11.4,Math.PI*.5,1.8,.9);let t=-22.5,i=10.6,n=new N(new Ae(3.2,.08,2.6),this.mats.hazard);n.position.set(t,.04,i),this.root.add(n);let s=new $e({color:2503226,emissive:12163656,emissiveIntensity:.4,roughness:.5}),o=new N(new Ae(2.6,.09,2),s);o.position.set(t,.045,i),this.root.add(o);for(let a of[-1.45,1.45])for(let l of[-1.15,1.15]){let c=new N(new Xe(.1,.12,.55,8),this.mats.yellowMetal);c.position.set(t+a,.28,i+l),this.root.add(c)}this.salvagePad={x:t,z:i,w:3,d:2.4,mat:s},this._addSign("SALVAGE PAD","DROP CRATES HERE","#B99A48",t,2.9,15.65,Math.PI,2.8,.78),this._addSign("STORAGE BAY B","NORTH LINK","#B99A48",-22,4.1,-3.65,0,2.6,.76)}_buildRelayRoom(){let e=new N(je(3.4,2.6,1.8,.08,2),this.mats.darkMetal);e.position.set(27.6,1.3,6.2),e.castShadow=!0,this.root.add(e);for(let h=0;h<3;h++){let d=new N(new Xe(.32,.32,2.1,14),this.mats.copper);d.position.set(26.5+h*1.1,1.3,5.2),this.root.add(d)}this._addCollider(25.8,0,4.9,29.4,2.6,7.2,!0,"transformer");let t=new st;t.position.set(25.2,0,6.2);let i=new N(je(.95,1.65,.95,.04,1),this.mats.rust);i.position.y=.825,i.castShadow=!0;let n=new N(new Ae(.76,1.1,.06),this.mats.orangeMetal);n.position.set(-.48,.9,.25),n.rotation.y=-.8;let s=new $e({color:14254647,emissive:14254647,emissiveIntensity:2}),o=new N(new Ae(.14,.48,.14),s);o.position.set(-.5,1.15,0),t.add(i,n,o);let a={type:"repair_panel",panelId:"RELAY_REPAIR",label:"Auxiliary Relay Junction"};t.traverse(h=>{h.userData.interact=a,this.interactables.push(h)}),this.root.add(t),this._addCollider(24.6,0,5.6,25.8,1.7,6.8,!1,"repair");let c={pos:new R(24.75,1.15,6.2),interval:1.5,timer:.4,hex:16753738,active:!0};this.particles.sparkEmitters.push(c),this.relayRepair={id:"RELAY_REPAIR",label:"Auxiliary Relay Junction",group:t,lightMat:s,sparkEm:c,pos:new R(23.2,.9,6.2),standPos:new R(23.2,0,6.2),repaired:!1,damaged:!0},this.junctions.set("RELAY_REPAIR",this.relayRepair),this._addBatterySocket("RELAY_SOCK","Auxiliary Relay Socket",22.8,0,9.2,-Math.PI*.5),this._addWorkbench(24.4,2,0,2.2,1),this._addWorkbench(26.2,7.4,Math.PI*.5,1.6,.85),this.particles.addSteamEmitter(new R(31.2,2.8,8.8),new R(-.9,.2,0),.24,[.8,.86,.9]),this._addSign("AUXILIARY RELAY","REPAIR + INSERT CELL","#44C8D8",22,4.1,-3.65,0,3,.82)}_buildCorridor(){this._addSign("RESEARCH LAB","RESTRICTED // LEVEL 3","#83DCEB",-22,4,-9.6,0,2.8,.78),this._addSign("REACTOR HALL","AUTHORIZED PERSONNEL","#D98237",0,4.2,-9.6,0,3.4,.86),this._addSign("SECURITY BAY","CAUTION: ARC HAZARD","#A83D3D",22,4,-9.6,0,2.8,.78);for(let e of[-22,0,22]){let t=new N(new ti(3.6,.65),this.mats.hazard);t.rotation.x=-Math.PI*.5,t.position.set(e,.018,-9.15),this.root.add(t)}}_buildPowerHall(){let e=new st;e.position.set(0,0,-20.5),this.root.add(e);let t=new N(new Xe(3.4,3.9,.75,12),this.mats.darkMetal);t.position.y=.375,t.receiveShadow=!0,e.add(t);let i=new N(new Xe(3.96,3.96,.16,20),this.mats.hazard);i.position.y=.1,e.add(i),this.turbineCoreMat=new $e({color:14254647,emissive:14254647,emissiveIntensity:.9,roughness:.18});let n=new N(new Xe(1.15,1.15,7.2,20),this.turbineCoreMat);n.position.y=4.2,e.add(n);let s=new N(new Xe(1.48,1.48,6.8,20),this.mats.glassOptic);s.position.y=4.2,e.add(s),this.turbineRotor=new st,this.turbineRotor.position.y=4;for(let x of[-1.8,0,1.8]){let w=new N(new Pt(2.05,.22,10,24),this.mats.steel);w.rotation.x=Math.PI*.5,w.position.y=x,w.castShadow=!0,this.turbineRotor.add(w)}for(let x=0;x<6;x++){let w=x*Math.PI*2/6,E=new N(je(.32,4.9,.55,.04,1),this.mats.darkMetal);E.position.set(Math.sin(w)*2.05,0,Math.cos(w)*2.05),E.rotation.y=w,E.castShadow=!0,this.turbineRotor.add(E)}e.add(this.turbineRotor),Mn(this.root,new R(-11.8,6.9,-20.5),new R(-2,6.9,-20.5),.42,this.mats.steel,this.mats.darkMetal),Mn(this.root,new R(11.8,6.9,-20.5),new R(2,6.9,-20.5),.42,this.mats.steel,this.mats.darkMetal),Mn(this.root,new R(0,7.2,-29.8),new R(0,7.2,-22.2),.45,this.mats.rust,this.mats.darkMetal),this._addCollider(-3.6,0,-24.1,3.6,8.2,-16.9,!0,"reactor"),this._addBatterySocket("GEN_SOCK_1","Reactor Socket Alpha",-3.6,0,-15.2,.35),this._addBatterySocket("GEN_SOCK_2","Reactor Socket Beta",0,0,-14.8,0),this._addBatterySocket("GEN_SOCK_3","Reactor Socket Gamma",3.6,0,-15.2,-.35);let o=new N(new Ae(23.2,.24,5.2),this.mats.grate);o.position.set(0,3.68,-27.2),o.receiveShadow=!0,this.root.add(o),this.surfaces.push({minX:-11.6,maxX:11.6,minZ:-29.8,maxZ:-24.6,y:3.8,id:"catwalk"});let a=new N(new Ae(18.6,.08,.08),this.mats.yellowMetal);a.position.set(-2.3,4.82,-24.68);let l=new N(new Ae(18.6,.05,.05),this.mats.steel);l.position.set(-2.3,4.3,-24.68),this.root.add(a,l);for(let x=-11;x<=6.8;x+=2.9){let w=new N(new Ae(.08,1.05,.08),this.mats.yellowMetal);w.position.set(x,4.3,-24.68),this.root.add(w)}this._addCollider(-11.6,3.8,-24.8,7.2,5,-24.5,!1,"railing"),this._addTerminal("overlook_terminal","Overlook Telemetry Archive",-2,-27.8,0,"MIMIC // OVERLOOK",["SURFACE LINK: READY","REACTOR OUTPUT: NOMINAL","ECOSYSTEM: ACTIVE","READ ARCHIVE [E]"],"#83DCEB","overlook_terminal");let c=this.root.children[this.root.children.length-1];c.position.y=3.8,this.colliders[this.colliders.length-1].minY=3.8,this.colliders[this.colliders.length-1].maxY=5.6;let h=9.2,d=-22.2,u=new st;u.position.set(h,0,d);let f=new N(je(3.4,.22,3.8,.04,1),this.mats.darkMetal);f.position.y=-.11,f.receiveShadow=!0,u.add(f);let p=new N(new Ae(3.46,.08,3.86),this.mats.hazard);p.position.y=-.02,u.add(p);for(let x of[h-1.75,h+1.75]){let w=new N(new Ae(.22,8.2,.22),this.mats.steel);w.position.set(x,4.1,d-1.85),this.root.add(w)}let _=new N(je(.38,1.1,.34,.03,1),this.mats.darkMetal);_.position.set(1.25,.55,.9);let m=new $e({color:14254647,emissive:14254647,emissiveIntensity:1.6}),g=new N(new Ae(.2,.2,.08),m);g.position.set(0,.22,.16),_.add(g),_.userData.interact={type:"elevator",label:"Freight Lift"},g.userData.interact={type:"elevator",label:"Freight Lift"},this.interactables.push(_,g),u.add(_),this.root.add(u);let v=new N(je(.34,.5,.18,.02,1),this.mats.darkMetal);v.position.set(7.25,1.25,-20.2),v.userData.interact={type:"elevator",label:"Call Freight Lift"},this.interactables.push(v),this.root.add(v);let T={minX:h-1.7,maxX:h+1.7,minZ:d-1.9,maxZ:d+1.9,y:0,id:"elevator"};this.surfaces.push(T),this.elevator={group:u,btnMat:m,surface:T,y:0,targetY:0,lowY:0,highY:3.8,x:h,z:d},Xr(this.root,new R(0,8.5,-20.5),0,0,1.8,5.2,8,vt.coldCyan,.055),this.particles.addSteamEmitter(new R(-4.2,3.6,-22.2),new R(.5,.3,.4),.32,[.78,.88,.96])}_buildResearchLab(){for(let n of[-16.5,-22.5])for(let s of[-29.2,-15.2]){let o=new N(je(1.25,2.8,2.4,.04,1),this.mats.darkMetal);o.position.set(s,1.4,n),o.castShadow=!0,this.root.add(o);for(let a=0;a<5;a++){let l=new N(new Ae(1.28,.08,.45),a%2===0?this.mats.emissiveCyan:this.mats.emissiveBlue);l.position.set(s,.55+a*.46,n+(a%3-1)*.55),this.root.add(l)}this._addCollider(s-.7,0,n-1.3,s+.7,2.8,n+1.3,!0,"server")}let e=new N(new Xe(1.2,1.4,.8,16),this.mats.pearlShell);e.position.set(-22,.4,-19.5);let t=new N(new Xe(.95,.95,3.2,18),this.mats.glassOptic);t.position.set(-22,2.4,-19.5);let i=new N(new Xe(1.25,1.15,.5,16),this.mats.darkMetal);i.position.set(-22,4.1,-19.5),this.root.add(e,t,i);for(let n=0;n<3;n++){let s=new N(new Pt(.55+n*.14,.024,8,28),this.mats.emissiveCyan);s.position.set(-22,2.35,-19.5),this.root.add(s),this.labCoreRings.push(s)}this._addCollider(-23.4,0,-20.9,-20.6,4.2,-18.1,!1,"labcore"),this._addTerminal("lab_terminal","MIMIC Core Archive Terminal",-22,-25.2,0,"DR. VANCE // FINAL LOG",["SUBJECT: PROJECT MIMIC","WHY YOU WOKE ALONE","THE SIX UNITS SAVED YOU","PRESS [E] TO DECRYPT"],"#83DCEB","lab_terminal"),Xr(this.root,new R(-22,5.5,-19.5),0,0,1,2.8,5.4,vt.paleBlue,.06)}_buildSecurityBay(){let i=new st;i.position.set(22,0,-21.8);let n=new N(je(1.5,.65,1.5,.06,1),this.mats.darkMetal);n.position.y=.325,n.castShadow=!0;let s=new N(new Xe(.32,.48,2.6,10),this.mats.redArmor);s.position.y=1.9;let o=new $e({color:13911622,emissive:13911622,emissiveIntensity:2.6}),a=new N(new It(.36,14,12),o);a.position.y=3.35;let l=new N(new Pt(.62,.045,8,20),o);l.rotation.x=Math.PI*.5,l.position.y=2.65,i.add(n,s,a,l),this.root.add(i);let c={pos:new R(22,3.2,-21.8),interval:.9,timer:.2,hex:16734810,active:!0};this.particles.sparkEmitters.push(c),this.arcPylon={group:i,orb:a,halo:l,capMat:o,sparkEm:c,pos:new R(22,1.6,-21.8),pulseTimer:3.5},this._addCollider(22-.85,0,-21.8-.85,22+.85,3.6,-21.8+.85,!0,"pylon");let h=this._addTerminal("sec_console","Arc Suppression Console",15.8,-19.2,Math.PI*.5,"SECURITY // PYLON #4",["STATUS: EMP SURGE","DAMAGE: CRITICAL","USE [E] TO SUPPRESS","OR THROW BALLAST"],"#D96A55",null);this.secConsole=h,this._addWorkbench(16.4,-13.6,0,1.8,.9)}_buildWallJunctions(){for(let e of Mu){if(!e.wallMounted)continue;let t=new st;t.position.set(e.x,0,e.z),t.rotation.y=e.rotY;let i=new N(je(.92,1.18,.38,.04,1),this.mats.darkMetal);i.position.y=1.25,i.castShadow=!0,t.add(i);let n=new N(new Ae(.76,.96,.06),this.mats.steel);n.position.set(0,1.25,.19),t.add(n);let s=new $e({color:4507864,emissive:4507864,emissiveIntensity:1.6}),o=new N(new Ae(.16,.56,.08),s);o.position.set(.22,1.28,.21),t.add(o);let a=new N(new Ae(.08,.32,.08),this.mats.yellowMetal);a.position.set(-.22,1.24,.22),t.add(a);let l={type:"repair_panel",panelId:e.id,label:e.label};t.traverse(d=>{d.userData.interact=l,this.interactables.push(d)}),this.root.add(t);let h={pos:new R(e.x,1.25,e.z),interval:1.65,timer:.3,hex:16753738,active:!1};this.particles.sparkEmitters.push(h),this.junctions.set(e.id,{id:e.id,label:e.label,room:e.room,group:t,lightMat:s,sparkEm:h,pos:new R(e.standX,.9,e.standZ),standPos:new R(e.standX,0,e.standZ),repaired:!0,damaged:!1})}}setJunctionDamaged(e,t){let i=this.junctions.get(e);if(!i)return!1;i.damaged=!!t,i.repaired=!t,i.sparkEm.active=!!t;let n=t?14254647:4518104;return i.lightMat.color.setHex(n),i.lightMat.emissive.setHex(n),e==="RELAY_REPAIR"&&(this.relayRepaired=!t),!0}hasCircleClearance(e,t,i=.56,n=.9){for(let s=0;s<this.colliders.length;s++){let o=this.colliders[s];if(o.disabled||n<o.minY-.1||n>o.maxY+.1)continue;let a=Math.max(o.minX,Math.min(e,o.maxX)),l=Math.max(o.minZ,Math.min(t,o.maxZ)),c=e-a,h=t-l;if(c*c+h*h<i*i)return!1}return!0}getClearStandPosition(e,t,i=e,n=t,s=1.05,o=2){if(this.hasCircleClearance(e,t,.58))return{x:e,z:t};let a=Math.atan2(n-t,i-e);for(let l of[s,s+.45,o,o+.5])for(let c=0;c<12;c++){let h=c===0?0:(c%2===1?1:-1)*Math.ceil(c/2)*(Math.PI/6),d=e+Math.cos(a+h)*l,u=t+Math.sin(a+h)*l;if(this.hasCircleClearance(d,u,.6))return{x:d,z:u}}return{x:e,z:t}}_buildLighting(){let e=new _r(7113888,1711652,.72);this.scene.add(e);let t=new Mr(10470100,.35);t.position.set(14,24,18),this.scene.add(t);let i=(n,s,o,a,l,c,{castShadow:h=!1,flicker:d=!1,room:u="always"}={})=>{let f=new vs(a,l,c,1.5);f.position.set(n,s,o),h&&(f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.bias=-.001),this.scene.add(f);let p=new N(new Ae(1.4,.1,.34),this.mats.darkMetal);p.position.set(n,Math.min(s+.25,8.4),o);let _=new $e({color:a,emissive:a,emissiveIntensity:1.8}),m=new N(new Ae(1.18,.06,.22),_);m.position.y=-.05,p.add(m),this.root.add(p);let g={light:f,bulbMat:_,baseIntensity:l,baseColor:a,room:u,phase:Math.random()*10};return this.roomLights.push(g),d&&this.flickerLights.push(g),g};i(-4.2,3.6,20.4,vt.coldCyan,14,14),i(2,4.1,14.5,vt.warningOrange,11,13,{flicker:!0}),i(0,6,4.2,vt.paleBlue,32,24,{castShadow:!0}),i(-7.5,4.4,8.5,vt.warningOrange,8,12),i(7.5,4.4,.5,vt.coldCyan,9,13),i(-22.5,5.1,5.5,14198890,24,22,{castShadow:!0}),i(-27,4.8,12,vt.warningOrange,11,14,{flicker:!0}),i(22.5,5.1,5.5,vt.warningOrange,20,20,{flicker:!0}),i(26.5,4.8,10.5,vt.coldCyan,10,14),i(-22,4.4,-7,vt.warningOrange,12,16),i(-10,4.4,-7,vt.coldCyan,10,15,{flicker:!0}),i(0,4.5,-7,12573157,16,18),i(10,4.4,-7,vt.warningOrange,10,15),i(22,4.4,-7,vt.emergencyRed,11,16,{flicker:!0}),i(0,7.6,-20.5,vt.warningOrange,30,32,{room:"power"}),i(-6.5,4.8,-15,vt.coldCyan,10,15),i(6.5,6.2,-26.5,vt.paleBlue,12,16,{room:"power"}),i(-22,4.9,-19.5,vt.paleBlue,26,22,{room:"lab"}),i(-22,4.8,-13.5,13428976,10,14,{room:"lab"}),i(22,4.9,-21,vt.emergencyRed,22,20,{flicker:!0}),i(16,4.6,-15,vt.warningOrange,10,14)}_buildFailureBeacon(){let e=new st;e.visible=!1;let t=new hi({color:16726843,transparent:!0,opacity:.72,side:ni,depthWrite:!1,blending:fi}),i=new N(new gs(1.1,1.48,32),t);i.rotation.x=-Math.PI*.5,i.position.y=.08;let n=new N(new gs(.45,.72,28),t);n.rotation.x=-Math.PI*.5,n.position.y=.12;let s=new N(new Xe(.24,1.15,4.2,20,1,!0),new hi({color:16726843,transparent:!0,opacity:.14,side:ni,depthWrite:!1,blending:fi}));s.position.y=2.1,e.add(i,n,s),this.root.add(e),this.failureMarker={grp:e,ring:i,ring2:n,mat:t},this.failureLight=new vs(16723502,0,22,1.4),this.failureLight.position.set(0,2.4,0),this.scene.add(this.failureLight)}setEmergencyVisual(e,t=null,i=0){if(this.emergencyActive=!!e,this.emergencyUrgency=i,this.failureMarker&&(this.failureMarker.grp.visible=!!(e&&t),t&&(this.failureMarker.grp.position.set(t.x,0,t.z),this.failureLight.position.set(t.x,2.4,t.z))),!e&&this.failureLight){this.failureLight.intensity=0;for(let n of this.roomLights)n.light.color.setHex(n.baseColor),n.bulbMat.color.setHex(n.baseColor),n.bulbMat.emissive.setHex(n.baseColor),n.light.intensity=n.baseIntensity,n.bulbMat.emissiveIntensity=1.8;this.refreshPowerVisuals()}}setBlackoutAmount(e){this.blackoutAmount=Math.max(0,Math.min(1,e));let t=1-this.blackoutAmount;for(let i of this.roomLights)i.light.intensity=i.baseIntensity*t,i.bulbMat.emissiveIntensity=1.8*t;for(let i of this.conduitMats)i.emissiveIntensity=Math.max(0,.7*t);this.turbineCoreMat&&(this.turbineCoreMat.emissiveIntensity=Math.max(0,1.4*t)),this.failureLight&&(this.failureLight.intensity=this.blackoutAmount<.85?24*t:4*(1-this.blackoutAmount)*6)}getRoomAt(e,t){for(let i of zn)if(e>=i.xMin&&e<=i.xMax&&t>=i.zMin&&t<=i.zMax)return i;return zn[1]}getSurfaceHeight(e,t,i=0){let n=0;for(let s of this.surfaces)e>=s.minX&&e<=s.maxX&&t>=s.minZ&&t<=s.maxZ&&s.y<=i+.55&&s.y>n&&(n=s.y);return n}resolveHorizontalCircle(e,t,i,n){let s=e,o=i,a=!1;for(let l=0;l<this.colliders.length;l++){let c=this.colliders[l];if(c.disabled||t<c.minY-.1||t>c.maxY+.1)continue;let h=Math.max(c.minX,Math.min(s,c.maxX)),d=Math.max(c.minZ,Math.min(o,c.maxZ)),u=s-h,f=o-d,p=u*u+f*f;if(p<n*n)if(a=!0,p>1e-6){let _=Math.sqrt(p),m=n-_;s+=u/_*m,o+=f/_*m}else{let _=Math.abs(s-c.minX),m=Math.abs(c.maxX-s),g=Math.abs(o-c.minZ),v=Math.abs(c.maxZ-o),T=Math.min(_,m,g,v);T===_?s=c.minX-n:T===m?s=c.maxX+n:T===g?o=c.minZ-n:o=c.maxZ+n}}return{x:s,z:o,collided:a}}hasLineOfSight(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z,c=o-i,h=a-n,d=l-s;if(c*c+h*h+d*d<.01)return!0;for(let f=0;f<this.sightBlockers.length;f++){let p=this.sightBlockers[f];if(p.disabled)continue;let _=0,m=1;if(Math.abs(c)<1e-6){if(i<p.minX||i>p.maxX)continue}else{let g=(p.minX-i)/c,v=(p.maxX-i)/c;if(g>v&&([g,v]=[v,g]),_=Math.max(_,g),m=Math.min(m,v),_>m)continue}if(Math.abs(d)<1e-6){if(s<p.minZ||s>p.maxZ)continue}else{let g=(p.minZ-s)/d,v=(p.maxZ-s)/d;if(g>v&&([g,v]=[v,g]),_=Math.max(_,g),m=Math.min(m,v),_>m)continue}if(Math.abs(h)<1e-6){if(n<p.minY||n>p.maxY)continue}else{let g=(p.minY-n)/h,v=(p.maxY-n)/h;if(g>v&&([g,v]=[v,g]),_=Math.max(_,g),m=Math.min(m,v),_>m)continue}return!1}return!0}refreshPowerVisuals(){let e=Math.min(1,this.powerLevel/3);if(this.turbineCoreMat){let t=this.powerLevel===0?14254647:this.powerLevel===1?6469575:4511978;this.turbineCoreMat.color.setHex(t),this.turbineCoreMat.emissive.setHex(t),this.turbineCoreMat.emissiveIntensity=.8+e*1.9}for(let t of this.conduitMats)t.emissive.setHex(this.powerLevel>0?4507864:14254647),t.emissiveIntensity=this.powerLevel>0?.85+e*1.2:.3;["GEN_SOCK_1","GEN_SOCK_2","GEN_SOCK_3","RELAY_SOCK"].forEach((t,i)=>{let n=this.sockets.get(t),s=this.holoNodes[i];s&&n&&(s.color.setHex(n.powered?4518104:14254647),s.emissive.setHex(n.powered?4518104:14254647))});for(let t of this.roomLights)if(t.room==="power"){let i=this.powerLevel>0?vt.coldCyan:vt.warningOrange;t.light.color.setHex(i),t.bulbMat.color.setHex(i),t.bulbMat.emissive.setHex(i),t.baseIntensity=this.powerLevel>0?34+e*20:28}else t.room==="lab"&&(t.baseIntensity=this.powerLevel>0?30:12);if(this.elevator){let t=this.powerLevel>0?4507864:14254647;this.elevator.btnMat.color.setHex(t),this.elevator.btnMat.emissive.setHex(t)}}toggleElevator(){return this.powerLevel<1?{ok:!1,reason:"Requires Reactor Power (1+ cell)."}:this.elevator?(this.elevator.targetY=Math.abs(this.elevator.targetY-this.elevator.lowY)<.2?this.elevator.highY:this.elevator.lowY,{ok:!0,goingUp:this.elevator.targetY>this.elevator.lowY}):{ok:!1,reason:"Unavailable."}}damagePylon(e=1){return this.pylonActive?(this.pylonHp=Math.max(0,this.pylonHp-e),this.particles.emitSparks(this.arcPylon.pos,22,16736853,5.2),this.pylonHp<=0?(this.pylonActive=!1,this.arcPylon.sparkEm.active=!1,this.arcPylon.capMat.color.setHex(4507864),this.arcPylon.capMat.emissive.setHex(4507864),this.arcPylon.capMat.emissiveIntensity=.7,!0):!1):!1}update(e,t,i){this.time+=e;for(let s of this.doors.values()){let o=s.open?1:0;s.openAmount+=(o-s.openAmount)*Math.min(1,e*5.2);let a=s.openAmount*(s.leafW*.94);s.leftLeaf.position.x=-s.leafW*.5-.01-a,s.rightLeaf.position.x=s.leafW*.5+.01+a,s.collider.disabled=s.openAmount>.72}let n=1-this.blackoutAmount;if(this.turbineRotor){let s=this.emergencyActive?(3.6+this.emergencyUrgency*4.5)*n:(.18+this.powerLevel*1.45)*n;this.turbineRotor.rotation.y+=e*s}if(this.holoRing&&(this.holoRing.visible=this.blackoutAmount<.88,this.holoRing.rotation.y+=e*(.55*n),this.holoRing.position.y=1.65+Math.sin(this.time*1.8)*.07),this.labCoreRings.forEach((s,o)=>{s.rotation.x+=e*(.4+o*.25)*n,s.rotation.y+=e*(.3+o*.18)*n}),this.elevator){let s=this.elevator.y,o=this.elevator.targetY-s;if(Math.abs(o)>.005){let a=Math.sign(o)*Math.min(Math.abs(o),e*2.1);if(this.elevator.y+=a,this.elevator.group.position.y=this.elevator.y,this.elevator.surface.y=this.elevator.y,i){let l=i.position.x,c=i.position.z,h=this.elevator.surface;l>=h.minX&&l<=h.maxX&&c>=h.minZ&&c<=h.maxZ&&Math.abs(i.position.y-s)<.35&&(i.position.y+=a)}}}if(this.emergencyActive&&this.blackoutAmount<.05){let s=3.2+this.emergencyUrgency*5.8,o=.45+.55*Math.abs(Math.sin(this.time*s));for(let a of this.roomLights)a.light.color.setHex(13908024),a.bulbMat.color.setHex(15222856),a.bulbMat.emissive.setHex(13908024),a.light.intensity=a.baseIntensity*(.45+o*.72),a.bulbMat.emissiveIntensity=1+o*1.4;this.failureMarker&&this.failureMarker.grp.visible&&(this.failureMarker.ring.scale.setScalar(.88+o*.34),this.failureMarker.ring2.scale.setScalar(1.2-o*.3),this.failureMarker.mat.opacity=.42+o*.48,this.failureLight.intensity=18+o*26)}else if(this.blackoutAmount<.05)for(let s of this.flickerLights){let o=Math.sin(this.time*17+s.phase)*Math.sin(this.time*5.3+s.phase*2.1),a=o>.86?.22:o>.72?.65:1;s.light.intensity=s.baseIntensity*a,s.bulbMat.emissiveIntensity=1.8*a}if(t)for(let s of this.cameras)if(s.pos.distanceTo(t)<14){let a=Math.atan2(t.x-s.pos.x,t.z-s.pos.z);s.head.rotation.y+=(a-s.head.rotation.y)*Math.min(1,e*1.8)}else s.head.rotation.y=s.baseRot+Math.sin(this.time*.55)*.45;this.arcPylon&&this.pylonActive&&(this.arcPylon.halo.rotation.z+=e*2.6,this.arcPylon.halo.position.y=2.65+Math.sin(this.time*4.5)*.22,this.arcPylon.pulseTimer-=e,this.arcPylon.pulseTimer<=0&&(this.arcPylon.pulseTimer=3.6,this.particles.emitSparks(this.arcPylon.pos.clone().add(new R(0,1.4,0)),18,16734810,4.8)))}}});function h_(r,e){let t=new st,i=null;if(r.kind==="battery"){let n=r.charged!==!1;i=new $e({color:n?4507864:14254647,emissive:n?4507864:14254647,emissiveIntensity:n?2.1:.65,roughness:.2});let s=new N(new Xe(.2,.22,.1,14),e.darkMetal);s.position.y=.05,s.castShadow=!0;let o=new N(new Xe(.2,.2,.1,14),e.darkMetal);o.position.y=.56,o.castShadow=!0;let a=new N(new Xe(.135,.135,.42,14),i);a.position.y=.305;let l=new N(new Xe(.17,.17,.42,14),e.glassOptic);l.position.y=.305,t.add(s,o,a,l);for(let d=0;d<4;d++){let u=d*Math.PI/2+Math.PI/4,f=new N(new Ae(.035,.48,.035),e.steel);f.position.set(Math.sin(u)*.18,.305,Math.cos(u)*.18),f.rotation.y=u,t.add(f)}let c=new N(new Xe(.065,.08,.06,10),e.copper);c.position.y=.63;let h=new N(new Pt(.11,.02,8,12,Math.PI),e.yellowMetal);h.position.y=.6,t.add(c,h)}else if(r.kind==="crate"){let n=r.scale||1,s=new N(je(.68*n,.62*n,.68*n,.035,1),e.yellowMetal);s.position.y=.31*n,s.castShadow=!0,s.receiveShadow=!0,t.add(s);let o=new N(new Ae(.71*n,.12*n,.71*n),e.darkMetal);o.position.y=.31*n,t.add(o);for(let l of[-.32*n,.32*n])for(let c of[-.32*n,.32*n]){let h=new N(new Ae(.09*n,.64*n,.09*n),e.darkMetal);h.position.set(l,.31*n,c),t.add(h)}let a=new N(new Ae(.32*n,.11*n,.04*n),e.hazard);a.position.set(0,.45*n,.345*n),t.add(a)}else if(r.kind==="wrench"){let n=new N(new Ae(.055,.032,.48),e.steel);n.position.y=.04,n.castShadow=!0;let s=new N(new Ae(.068,.042,.2),e.orangeMetal);s.position.set(0,.04,-.15);let o=new N(new Ae(.03,.036,.12),e.steel);o.position.set(-.045,.04,.25),o.rotation.y=.22;let a=new N(new Ae(.03,.036,.12),e.steel);a.position.set(.045,.04,.25),a.rotation.y=-.22,t.add(n,s,o,a)}else if(r.kind==="canister"){let n=new N(new Xe(.14,.14,.56,14),e.orangeMetal);n.position.y=.28,n.castShadow=!0;let s=new N(new It(.14,12,8,0,Math.PI*2,0,Math.PI*.5),e.steel);s.position.y=.56;let o=new N(new Xe(.148,.148,.05,14),e.darkMetal);o.position.y=.16;let a=o.clone();a.position.y=.44;let l=new N(new Pt(.065,.014,6,12),e.redArmor);l.rotation.x=Math.PI*.5,l.position.y=.72,t.add(n,s,o,a,l)}else if(r.kind==="keycard"){i=new $e({color:8641771,emissive:4507864,emissiveIntensity:1.8});let n=new N(new Ae(.22,.016,.14),e.pearlShell);n.position.y=.03;let s=new N(new Ae(.22,.018,.035),i);s.position.set(0,.031,-.03);let o=new N(new Ae(.04,.02,.03),e.yellowMetal);o.position.set(-.06,.031,.025),t.add(n,s,o)}else if(r.kind==="datapad"){i=new $e({color:4507864,emissive:4507864,emissiveIntensity:1.35});let n=new N(je(.32,.032,.24,.015,1),e.darkMetal);n.position.y=.028;let s=new N(new ti(.26,.18),i);s.rotation.x=-Math.PI*.5,s.position.y=.046,t.add(n,s)}else{let n=new N(je(.42,.34,.42,.04,1),e.steel);n.position.y=.17,n.castShadow=!0;let s=new N(new Ae(.3,.06,.3),e.rust);s.position.y=.35,t.add(n,s)}return t.traverse(n=>{n.userData.propId=r.id}),{group:t,glowMat:i}}function Nu(){return[{id:"BAT_1",kind:"battery",label:"Power Cell #01",x:2.8,y:.92,z:18.2,charged:!0,mass:2},{id:"WRENCH_1",kind:"wrench",label:"Torque Wrench",x:2.2,y:.92,z:17.6,mass:1.2},{id:"PAD_WAKE",kind:"datapad",label:"Log 01 // Wake Protocol",x:-1.8,y:.92,z:18.5,logId:"wake_pad",fixed:!0},{id:"CRATE_W1",kind:"crate",label:"Supply Crate",x:4.5,y:0,z:15.2,mass:3.5,scale:.92},{id:"CRATE_A1",kind:"crate",label:"Cargo Crate A1",x:-3.2,y:0,z:6.2,mass:3.8,scale:1},{id:"CRATE_A2",kind:"crate",label:"Cargo Crate A2",x:4.6,y:0,z:1.4,mass:3.8,scale:.95},{id:"BAT_2",kind:"battery",label:"Power Cell #02",x:-24.5,y:0,z:10.6,charged:!0,mass:2},{id:"BAT_3",kind:"battery",label:"Power Cell #03",x:-26.8,y:0,z:1.8,charged:!0,mass:2},{id:"CRATE_S1",kind:"crate",label:"Salvage Crate S1",x:-19.2,y:0,z:9.2,mass:3.6,scale:1},{id:"CRATE_S2",kind:"crate",label:"Salvage Crate S2",x:-18.5,y:0,z:1.2,mass:3.6,scale:1},{id:"CRATE_S3",kind:"crate",label:"Salvage Crate S3",x:-25.2,y:0,z:5.5,mass:3.5,scale:.95},{id:"SCRAP_1",kind:"scrap",label:"Alloy Core",x:-21,y:0,z:2.4,mass:2.5},{id:"KEY_LAB",kind:"keycard",label:"Lab Access Keycard",x:-27.8,y:.92,z:12.8,mass:.3},{id:"PAD_STG",kind:"datapad",label:"Log 03 // Emergent Drift",x:-16.8,y:.92,z:11.4,logId:"storage_pad",fixed:!0},{id:"CAN_1",kind:"canister",label:"Coolant Canister",x:-29,y:0,z:8.4,mass:2.6},{id:"BAT_4",kind:"battery",label:"Power Cell #04",x:27.6,y:0,z:11.4,charged:!0,mass:2},{id:"WRENCH_2",kind:"wrench",label:"Engineer Wrench",x:24.4,y:.92,z:2,mass:1.2},{id:"CAN_2",kind:"canister",label:"Pressurized Coolant",x:28.4,y:0,z:1.4,mass:2.6},{id:"PAD_RLY",kind:"datapad",label:"Log 04 // Repair Cascade",x:26.2,y:.92,z:7.4,logId:"relay_pad",fixed:!0},{id:"BAT_5",kind:"battery",label:"Reserve Cell #05",x:-6.5,y:3.82,z:-26.4,charged:!0,mass:2},{id:"CRATE_P1",kind:"crate",label:"Heavy Crate P1",x:-8.6,y:0,z:-15.4,mass:4,scale:1},{id:"CRATE_G1",kind:"crate",label:"Counterweight Crate",x:18.8,y:0,z:-16.8,mass:3.4,scale:.9},{id:"CRATE_G2",kind:"crate",label:"Ballast Crate",x:25.4,y:0,z:-17.2,mass:3.4,scale:.9},{id:"SCRAP_2",kind:"scrap",label:"Iron Ballast",x:20.5,y:0,z:-14.2,mass:2.8},{id:"PAD_SEC",kind:"datapad",label:"Log 05 // Incident #77",x:16.4,y:.92,z:-13.6,logId:"security_pad",fixed:!0}]}var hl,Ou=xt(()=>{Xt();ll();hl=class{constructor(e,t,i){this.scene=e,this.mats=t,this.facility=i,this.props=[],this.byId=new Map,this.spawnAll(Nu())}spawnAll(e){for(let t of e)this.spawn(t)}spawn(e){let{group:t,glowMat:i}=h_(e,this.mats);t.position.set(e.x,e.y,e.z),e.rotY&&(t.rotation.y=e.rotY),this.scene.add(t);let n={id:e.id,kind:e.kind,label:e.label,mass:e.mass||2,scale:e.scale||1,charged:e.charged!==!1,logId:e.logId||null,fixed:!!e.fixed,mesh:t,glowMat:i,vx:0,vy:0,vz:0,spinX:0,spinY:0,grounded:!0,heldBy:null,socketedIn:null,storedInPad:!1,radius:e.kind==="crate"?.38:e.kind==="battery"?.22:.2,halfH:e.kind==="crate"?.31:e.kind==="battery"?.3:.08,basePos:new R(e.x,e.y,e.z),lastMovedBy:null};return this.props.push(n),this.byId.set(n.id,n),n}resetAll(){for(let e of this.props)this.scene.remove(e.mesh);this.props=[],this.byId.clear(),this.spawnAll(Nu())}getProp(e){return this.byId.get(e)||null}update(e,t,i,n){for(let s of this.props){if(s.fixed||s.heldBy||s.socketedIn)continue;let o=s.vx*s.vx+s.vy*s.vy+s.vz*s.vz;if(s.grounded&&o<.002){s.vx=0,s.vy=0,s.vz=0;continue}s.vy-=17.5*e;let a=s.mesh.position.x+s.vx*e,l=s.mesh.position.y+s.vy*e,c=s.mesh.position.z+s.vz*e,h=this.facility.getSurfaceHeight(a,c,s.mesh.position.y+.12);if(l<=h){if(Math.abs(s.vy)>2.2){if(t&&i){let f=i.distanceTo(s.mesh.position);f<22&&t.playDrop(s.kind==="crate",Math.max(.15,1-f/22))}s.vy=-s.vy*.25,s.vx*=.62,s.vz*=.62,s.grounded=!1}else s.vy=0,s.vx*=.72,s.vz*=.72,s.grounded=!0;l=h,s.mesh.rotation.x*=.78,s.mesh.rotation.z*=.78}else s.grounded=!1,s.mesh.rotation.x+=s.spinX*e,s.mesh.rotation.y+=s.spinY*e;let d=this.facility.resolveHorizontalCircle(a,l+.25,c,s.radius);d.collided&&(a=d.x,c=d.z,Math.hypot(s.vx,s.vz)>2.5&&t&&i&&i.distanceTo(s.mesh.position)<20&&t.playDrop(s.kind==="crate",.45),s.vx*=-.35,s.vz*=-.35),s.mesh.position.set(a,l,c),n&&o>8&&n(s,Math.sqrt(o));let u=s.grounded?.85:.992;s.vx*=u,s.vz*=u,s.spinX*=.94,s.spinY*=.94}}}});function d_(){let r=document.createElement("canvas");r.width=256,r.height=128;let e=r.getContext("2d"),t=new Ri(r);return t.colorSpace=Bt,{canvas:r,ctx:e,tex:t}}function Bu(r,e="idle",t=!1,i=0){let{ctx:n,tex:s}=r;n.fillStyle="#07131a",n.fillRect(0,0,256,128),n.fillStyle="rgba(68,200,216,0.08)";for(let c=0;c<128;c+=8)n.fillRect(0,c,256,2);let a={idle:"#66e2f0",watching:"#d6f9ff",curious:"#83dceb",happy:"#5ff0d0",learn:"#78ffea",confused:"#e8a254",alert:"#e85b5b",busy:"#e5bc5b"}[e]||"#66e2f0";n.strokeStyle=a,n.fillStyle=a,n.lineWidth=7,n.lineCap="round",n.shadowColor=a,n.shadowBlur=14;let l=(c,h,d,u,f)=>{if(t&&e==="idle"){n.beginPath(),n.moveTo(c-d*.5,h),n.lineTo(c+d*.5,h),n.stroke();return}f==="round"?(n.beginPath(),n.roundRect(c-d*.5,h-u*.5,d,u,14),n.fill()):f==="happy"?(n.beginPath(),n.arc(c,h+10,d*.42,Math.PI*1.15,Math.PI*1.85),n.stroke()):f==="ring"?(n.beginPath(),n.arc(c,h,d*.36+Math.sin(i*8)*3,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(c,h,8,0,Math.PI*2),n.fill()):f==="confused"?(n.beginPath(),n.moveTo(c-d*.45,h-10),n.lineTo(c+d*.45,h+10),n.stroke()):f==="alert"?(n.beginPath(),n.moveTo(c,h-22),n.lineTo(c+22,h),n.lineTo(c,h+22),n.lineTo(c-22,h),n.closePath(),n.stroke()):(n.beginPath(),n.roundRect(c-d*.5,h-u*.35,d,u*.7,10),n.fill())};e==="watching"||e==="learn"?(l(82,64,48,48,"ring"),l(174,64,48,48,"ring")):e==="happy"?(l(82,64,46,36,"happy"),l(174,64,46,36,"happy")):e==="curious"?(l(82,66,34,42,"round"),l(174,58,42,52,"round")):e==="confused"?(l(82,64,40,32,"confused"),l(174,64,34,38,"round")):e==="alert"?(l(82,64,44,44,"alert"),l(174,64,44,44,"alert")):e==="busy"?(l(82,64,38,22,"slit"),l(174,64,38,22,"slit")):(l(82,64,34,42,"round"),l(174,64,34,42,"round")),n.shadowBlur=0,s.needsUpdate=!0}function Xi(r,e,t,i=1,n=null){let s=new st,o=new N(new Xe(.08*i,.08*i,.14*i,10),e);o.rotation.z=Math.PI*.5,s.add(o);let a=new N(je(.11*i,.34*i,.12*i,.025,1),r);a.position.y=-.18*i,a.castShadow=!0,s.add(a);let l=new N(new It(.068*i,10,8),t);l.position.y=-.36*i,s.add(l);let c=new st;c.position.y=-.36*i,s.add(c);let h=new N(je(.095*i,.3*i,.105*i,.02,1),e);h.position.y=-.16*i,h.castShadow=!0,c.add(h);let d=new N(new Xe(.055*i,.06*i,.08*i,8),t);if(d.position.y=-.33*i,c.add(d),n){let u=new N(new sr(.045*i,.14*i,8),t);u.rotation.x=Math.PI,u.position.y=-.43*i,c.add(u);let f=new N(new It(.03*i,8,8),n);f.position.y=-.5*i,c.add(f)}else{let u=new N(new Ae(.028*i,.13*i,.05*i),t);u.position.set(-.042*i,-.42*i,.015*i),u.rotation.z=.2;let f=new N(new Ae(.028*i,.13*i,.05*i),t);f.position.set(.042*i,-.42*i,.015*i),f.rotation.z=-.2,c.add(u,f)}return{pivot:s,forePivot:c}}function dl(r,e,t,i=1,n=1){let s=new st,o=new N(new It(.085*i*n,10,8),e);s.add(o);let a=new N(je(.16*i*n,.36*i,.18*i*n,.03,1),r);a.position.y=-.2*i,a.castShadow=!0,s.add(a);let l=new N(new Xe(.024*i,.024*i,.3*i,6),t);l.position.set(.095*i*n,-.2*i,-.04*i),s.add(l);let c=new N(new Xe(.075*i*n,.075*i*n,.19*i*n,10),t);c.rotation.z=Math.PI*.5,c.position.y=-.38*i,s.add(c);let h=new N(je(.14*i*n,.38*i,.16*i*n,.025,1),e);h.position.y=-.57*i,h.castShadow=!0,s.add(h);let d=new N(je(.22*i*n,.1*i,.32*i,.02,1),r);return d.position.set(0,-.78*i,.05*i),d.castShadow=!0,s.add(d),s}function Uu(r,e){let t=new st,i=new st;t.add(i);let n=new st,s=new $e({color:4507864,emissive:4507864,emissiveIntensity:1.8,roughness:.2}),o=new $e({color:8641771,emissive:4507864,emissiveIntensity:2.2,roughness:.12}),a=new Ft,l=null,c=null,h=null,d=null,u=[],f=null,p=null,_=null,m=null,g=1.35;if(r==="worker"){g=1.28;let x=new N(je(.86,.28,.92,.05,2),e.darkMetal);x.position.y=.28,x.castShadow=!0,x.receiveShadow=!0,i.add(x);for(let k of[-.46,.46]){let z=new N(je(.14,.34,.88,.03,1),e.yellowMetal);z.position.set(k,.32,0),i.add(z);for(let K of[-.28,.28]){let G=new st,ne=new N(new Xe(.18,.18,.16,14),e.rubber);ne.rotation.z=Math.PI*.5,ne.castShadow=!0;let H=new N(new Xe(.085,.085,.18,8),e.steel);H.rotation.z=Math.PI*.5,G.add(ne,H),G.position.set(k,.18,K),t.add(G),u.push(G)}}let w=new N(new Ae(.82,.14,.09),e.hazard);w.position.set(0,.28,-.49),i.add(w);let E=new N(new Xe(.24,.3,.2,12),e.steel);E.position.y=.5,i.add(E);let y=new N(je(.76,.62,.62,.06,2),e.yellowMetal);y.position.y=.88,y.castShadow=!0,y.receiveShadow=!0,i.add(y);let S=new N(new Ae(.46,.26,.06),e.darkMetal);S.position.set(0,.84,.3),i.add(S);let I=new N(new Ae(.36,.06,.04),s);I.position.set(0,1.07,.31),i.add(I);let A=new N(je(.54,.48,.26,.04,1),e.darkMetal);A.position.set(0,.9,-.36),i.add(A);for(let k of[-.2,.2]){let z=new N(new Xe(.03,.03,.44,8),e.steel);z.position.set(k,.92,-.46),i.add(z)}n.position.set(0,1.32,.05);let L=new N(je(.44,.26,.38,.05,2),e.yellowMetal);L.castShadow=!0,n.add(L);let F=new N(new Ae(.36,.14,.08),e.darkMetal);F.position.set(0,.01,.18),n.add(F);for(let k of[-.09,.09]){let z=new N(new Xe(.048,.048,.06,12),o);z.rotation.x=Math.PI*.5,z.position.set(k,.01,.21);let K=new N(new It(.045,10,8),e.glassOptic);K.position.set(k,.01,.22),n.add(z,K)}let D=new N(new Xe(.05,.06,.1,10),s);D.position.set(0,.18,-.05),n.add(D),i.add(n),l=Xi(e.yellowMetal,e.darkMetal,e.steel,1.05),l.pivot.position.set(-.46,1.06,.05),c=Xi(e.yellowMetal,e.darkMetal,e.steel,1.05),c.pivot.position.set(.46,1.06,.05),i.add(l.pivot,c.pivot),a.position.set(0,.78,.68),i.add(a)}else if(r==="engineer"){g=1.62,o.color.setHex(8641771),o.emissive.setHex(4507864),h=dl(e.cyanArmor,e.darkMetal,e.steel,.96,.9),h.position.set(-.2,.84,0),d=dl(e.cyanArmor,e.darkMetal,e.steel,.96,.9),d.position.set(.2,.84,0),t.add(h,d);let x=new N(je(.5,.22,.36,.04,1),e.darkMetal);x.position.y=.88,i.add(x);let w=new N(je(.62,.64,.44,.05,2),e.cyanArmor);w.position.y=1.28,w.castShadow=!0,i.add(w);let E=new N(new Xe(.14,.14,.56,12),e.steel);E.position.set(0,1.32,-.32),i.add(E);let y=new N(new Ae(.06,.38,.04),s);y.position.set(0,1.32,-.45),i.add(y);let S=new N(new Pt(.11,.024,8,18),s);S.position.set(0,1.32,.23),i.add(S),n.position.set(0,1.72,.04);let I=new N(new Xe(.09,.12,.16,10),e.darkMetal);I.position.y=-.1,n.add(I);let A=new N(je(.32,.28,.38,.06,2),e.steel);A.castShadow=!0,n.add(A);let L=new N(new It(.075,14,10),o);L.position.set(0,0,.18);let F=new N(new Pt(.088,.018,8,16),e.darkMetal);F.position.set(0,0,.19);let D=new N(new Ae(.03,.26,.14),e.cyanArmor);D.position.set(-.18,.06,-.02),D.rotation.x=-.25;let k=D.clone();k.position.x=.18,n.add(L,F,D,k),i.add(n);let z=new $e({color:8641771,emissive:4507864,emissiveIntensity:2.5});l=Xi(e.cyanArmor,e.darkMetal,e.steel,.98),l.pivot.position.set(-.39,1.48,0),c=Xi(e.cyanArmor,e.darkMetal,e.steel,.98,z),c.pivot.position.set(.39,1.48,0),i.add(l.pivot,c.pivot),a.position.set(0,1.1,.65),i.add(a)}else if(r==="guard"){g=1.66,o.color.setHex(15222856),o.emissive.setHex(13908024),s.color.setHex(13188927),s.emissive.setHex(13188927),h=dl(e.darkMetal,e.darkMetal,e.steel,1.04,1.28),h.position.set(-.27,.88,0),d=dl(e.darkMetal,e.darkMetal,e.steel,1.04,1.28),d.position.set(.27,.88,0),t.add(h,d);let x=new N(je(.68,.26,.48,.04,1),e.darkMetal);x.position.y=.94,i.add(x);let w=new N(je(.92,.72,.62,.07,2),e.darkMetal);w.position.y=1.38,w.castShadow=!0,i.add(w);let E=new N(je(.66,.48,.14,.04,1),e.redArmor);E.position.set(0,1.4,.3),i.add(E);for(let A of[-.56,.56]){let L=new N(je(.32,.32,.46,.05,2),e.redArmor);L.position.set(A,1.62,0),L.rotation.z=A<0?.28:-.28,L.castShadow=!0,i.add(L);let F=new N(new Ae(.16,.06,.06),s);F.position.set(A,1.78,.16),i.add(F)}n.position.set(0,1.84,.06);let y=new N(je(.42,.28,.42,.05,2),e.darkMetal);y.castShadow=!0;let S=new N(new Ae(.32,.065,.06),o);S.position.set(0,.01,.21);let I=new N(new Ae(.08,.14,.36),e.redArmor);I.position.set(0,.15,-.02),n.add(y,S,I),i.add(n),l=Xi(e.redArmor,e.darkMetal,e.steel,1.2),l.pivot.position.set(-.62,1.5,.04),c=Xi(e.redArmor,e.darkMetal,e.steel,1.2),c.pivot.position.set(.62,1.5,.04),i.add(l.pivot,c.pivot),a.position.set(0,1.15,.78),i.add(a)}else if(r==="explorer"){g=1.24,o.color.setHex(8641771),o.emissive.setHex(4507864),s.color.setHex(8641771),s.emissive.setHex(4507864),_=new N(new Pt(.32,.045,10,22),s),_.rotation.x=Math.PI*.5,_.position.y=.22,i.add(_);let x=new N(new Xe(.36,.22,.24,14),e.darkMetal);x.position.y=.42,i.add(x);for(let k=0;k<3;k++){let z=k*Math.PI*2/3+Math.PI/6,K=new N(je(.08,.28,.26,.02,1),e.orangeMetal);K.position.set(Math.sin(z)*.34,.55,Math.cos(z)*.34),K.rotation.y=z,i.add(K)}let w=new N(new It(.38,18,14),e.pearlShell);w.scale.set(1,.92,1.15),w.position.y=.85,w.castShadow=!0,i.add(w);let E=new N(new Pt(.36,.03,8,22),e.orangeMetal);E.rotation.x=Math.PI*.5,E.position.y=.85,i.add(E),n.position.set(0,1.24,.12);let y=new N(new It(.24,16,12),e.darkMetal);y.castShadow=!0,n.add(y);let S=new N(new It(.075,12,10),o);S.position.set(0,.02,.21);let I=new N(new It(.038,8,8),s);I.position.set(-.12,.06,.18);let A=I.clone();A.position.x=.12,n.add(S,I,A),f=new st,f.position.set(0,.27,-.06);let L=new N(new Xe(.022,.028,.18,8),e.steel);L.position.y=.06;let F=new N(new Xe(.18,.04,.06,14),e.pearlShell);F.position.set(0,.16,.04),F.rotation.x=.85,f.add(L,F),n.add(f),p=new N(new Xe(.01,.014,.42,6),e.steel),p.position.set(.18,.34,-.14),p.rotation.z=-.16;let D=new N(new It(.024,8,8),s);D.position.y=.22,p.add(D),n.add(p),i.add(n),l=Xi(e.pearlShell,e.darkMetal,e.steel,.72),l.pivot.position.set(-.4,.86,.08),c=Xi(e.pearlShell,e.darkMetal,e.steel,.72),c.pivot.position.set(.4,.86,.08),i.add(l.pivot,c.pivot),a.position.set(0,.65,.6),i.add(a)}else{g=1.25,_=new N(new Pt(.28,.036,10,24),s),_.rotation.x=Math.PI*.5,_.position.y=.24,i.add(_);let x=new N(new It(.32,18,12),e.darkMetal);x.scale.set(1,.75,1),x.position.y=.45,i.add(x);let w=new N(new It(.38,22,16),e.pearlShell);w.scale.set(1.02,1.15,.94),w.position.y=.82,w.castShadow=!0,i.add(w);let E=new N(new Pt(.26,.045,10,20),e.darkMetal);E.rotation.x=Math.PI*.5,E.position.y=1.12,i.add(E);let y=new N(new Pt(.085,.02,8,16),s);y.position.set(0,.84,.36),i.add(y),n.position.set(0,1.32,.04);let S=new N(je(.56,.38,.4,.12,3),e.pearlShell);S.castShadow=!0,n.add(S),m=d_(),Bu(m,"idle",!1,0);let I=new $e({map:m.tex,emissiveMap:m.tex,emissive:16777215,emissiveIntensity:1.35,roughness:.12}),A=new N(new ti(.42,.22),I);A.position.set(0,0,.205),n.add(A);for(let L of[-.31,.31]){let F=new N(new Xe(.055,.055,.08,10),e.cyanArmor);F.rotation.z=Math.PI*.5,F.position.set(L,.02,0),n.add(F)}i.add(n),l=Xi(e.pearlShell,e.cyanArmor,e.steel,.72),l.pivot.position.set(-.44,.94,.04),c=Xi(e.pearlShell,e.cyanArmor,e.steel,.72),c.pivot.position.set(.44,.94,.04),i.add(l.pivot,c.pivot),a.position.set(0,.72,.58),i.add(a)}let v=new hi({color:329481,transparent:!0,opacity:.36,depthWrite:!1}),T=new N(new nr(.55,18),v);return T.rotation.x=-Math.PI*.5,T.position.y=.02,t.add(T),{root:t,body:i,head:n,leftArm:l,rightArm:c,leftLeg:h,rightLeg:d,wheels:u,radar:f,antenna:p,hoverRing:_,statusMat:s,opticMat:o,carryAnchor:a,companionFace:m,visorHeight:g,setFaceMood:(x,w,E)=>{m&&Bu(m,x,w,E)}}}var Fu=xt(()=>{Xt();ll()});var qc,ul,ku=xt(()=>{Hn();qc=class{constructor(){this.data=[]}get size(){return this.data.length}push(e){this.data.push(e);let t=this.data.length-1;for(;t>0;){let i=t-1>>1;if(this.data[i].f<=this.data[t].f)break;[this.data[i],this.data[t]]=[this.data[t],this.data[i]],t=i}}pop(){let e=this.data[0],t=this.data.pop();if(this.data.length>0){this.data[0]=t;let i=0,n=this.data.length;for(;;){let s=i*2+1,o=s+1,a=i;if(s<n&&this.data[s].f<this.data[a].f&&(a=s),o<n&&this.data[o].f<this.data[a].f&&(a=o),a===i)break;[this.data[i],this.data[a]]=[this.data[a],this.data[i]],i=a}}return e}},ul=class{constructor(e,t=.72,i=.54){this.facility=e,this.cellSize=t,this.clearance=i,this.minX=-33,this.maxX=33,this.minZ=-31,this.maxZ=27,this.cols=Math.ceil((this.maxX-this.minX)/t),this.rows=Math.ceil((this.maxZ-this.minZ)/t),this.size=this.cols*this.rows,this.staticBlocked=new Uint8Array(this.size),this.wallPenalty=new Float32Array(this.size),this.doorAtCell=new Map,this._gScore=new Float32Array(this.size),this._cameFrom=new Int32Array(this.size),this._closed=new Uint32Array(this.size),this._stamp=1,this._bake()}_inBounds(e,t){return e>=0&&e<this.cols&&t>=0&&t<this.rows}_idx(e,t){return t*this.cols+e}_worldToCell(e,t){return{cx:Math.max(0,Math.min(this.cols-1,Math.floor((e-this.minX)/this.cellSize))),cz:Math.max(0,Math.min(this.rows-1,Math.floor((t-this.minZ)/this.cellSize)))}}_cellToWorld(e,t){return{x:this.minX+(e+.5)*this.cellSize,z:this.minZ+(t+.5)*this.cellSize}}_isInsideAnyRoom(e,t){for(let i=0;i<zn.length;i++){let n=zn[i];if(e>=n.xMin-.05&&e<=n.xMax+.05&&t>=n.zMin-.05&&t<=n.zMax+.05)return!0}return!1}_isStaticallyClear(e,t,i){let n=this.facility.colliders,s=.9;for(let o=0;o<n.length;o++){let a=n[o];if(a.tag==="door"||s<a.minY-.1||s>a.maxY+.1)continue;let l=Math.max(a.minX,Math.min(e,a.maxX)),c=Math.max(a.minZ,Math.min(t,a.maxZ)),h=e-l,d=t-c;if(h*h+d*d<i*i)return!1}return!0}_bake(){for(let e=0;e<this.rows;e++)for(let t=0;t<this.cols;t++){let i=this._idx(t,e),n=this._cellToWorld(t,e);(!this._isInsideAnyRoom(n.x,n.z)||!this._isStaticallyClear(n.x,n.z,this.clearance))&&(this.staticBlocked[i]=1)}for(let e=0;e<this.rows;e++)for(let t=0;t<this.cols;t++){let i=this._idx(t,e);if(this.staticBlocked[i])continue;let n=0;for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){if(o===0&&s===0)continue;let a=t+o,l=e+s;(!this._inBounds(a,l)||this.staticBlocked[this._idx(a,l)])&&n++}this.wallPenalty[i]=n*.42}for(let e of this.facility.doors.values()){let t=(e.axis==="x"?e.width:1)*.52,i=(e.axis==="x"?1:e.width)*.52;for(let n=0;n<this.rows;n++)for(let s=0;s<this.cols;s++){let o=this._cellToWorld(s,n);if(o.x>=e.x-t&&o.x<=e.x+t&&o.z>=e.z-i&&o.z<=e.z+i){let a=this._idx(s,n);this.doorAtCell.set(a,e.id)}}}}_isWalkableCell(e,t,i,n=null){if(!this._inBounds(e,t))return!1;let s=this._idx(e,t);if(this.staticBlocked[s]||n&&n.has(s))return!1;let o=this.doorAtCell.get(s);if(o){let a=this.facility.doors.get(o);if(a&&a.locked||a&&!a.open&&!i)return!1}return!0}findNearestWalkableCell(e,t,i=!0,n=14){let s=this._worldToCell(e,t);if(this._isWalkableCell(s.cx,s.cz,i))return s;let o=null,a=1/0;for(let l=1;l<=n;l++){for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){if(Math.abs(h)!==l&&Math.abs(c)!==l)continue;let d=s.cx+h,u=s.cz+c;if(!this._isWalkableCell(d,u,i))continue;let f=this._cellToWorld(d,u),p=Math.hypot(f.x-e,f.z-t);p<a&&(a=p,o={cx:d,cz:u})}if(o)return o}return s}findNearestWalkableWorld(e,t,i=!0){let n=this.findNearestWalkableCell(e,t,i);return this._cellToWorld(n.cx,n.cz)}hasCapsuleLineClearance(e,t,i,n,s){let o=Math.hypot(i-e,n-t),a=Math.max(2,Math.ceil(o/(this.cellSize*.45)));for(let l=1;l<a;l++){let c=l/a,h=e+(i-e)*c,d=t+(n-t)*c,u=this._worldToCell(h,d);if(!this._isWalkableCell(u.cx,u.cz,s))return!1;let f=this._idx(u.cx,u.cz);if(this.doorAtCell.has(f))return!1}return!0}_smoothPath(e,t){if(e.length<=2)return e;let i=[e[0]],n=0;for(;n<e.length-1;){if(e[n+1].doorId){i.push(e[n+1]),n+=1;continue}let s=n+1;for(let o=e.length-1;o>n+1;o--)if(!e[o].doorId&&this.hasCapsuleLineClearance(e[n].x,e[n].z,e[o].x,e[o].z,t)){s=o;break}i.push(e[s]),n=s}return i}findPath(e,t,i,n,s=!0){let o=this.findNearestWalkableCell(e,t,!0),a=this.findNearestWalkableCell(i,n,s),l=this._idx(o.cx,o.cz),c=this._idx(a.cx,a.cz);if(l===c){let T=this._cellToWorld(a.cx,a.cz);return[{x:T.x,z:T.z,doorId:this.doorAtCell.get(c)||null}]}this._stamp=this._stamp+1|0,this._stamp>2147483632&&(this._closed.fill(0),this._stamp=1);let h=this._stamp;this._gScore.fill(1/0),this._cameFrom.fill(-1);let d=new qc;this._gScore[l]=0;let u=Math.hypot(a.cx-o.cx,a.cz-o.cz);d.push({idx:l,cx:o.cx,cz:o.cz,f:u});let f=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[-1,1,1.4142],[1,-1,1.4142],[-1,-1,1.4142]],p=!1,_=0;for(;d.size>0&&_<4800;){let T=d.pop();if(this._closed[T.idx]===h)continue;if(this._closed[T.idx]=h,_++,T.idx===c){p=!0;break}let x=this._gScore[T.idx];for(let w=0;w<8;w++){let E=f[w][0],y=f[w][1],S=T.cx+E,I=T.cz+y;if(!this._isWalkableCell(S,I,s)||E!==0&&y!==0&&(!this._isWalkableCell(T.cx+E,T.cz,s)||!this._isWalkableCell(T.cx,T.cz+y,s)))continue;let A=this._idx(S,I);if(this._closed[A]===h)continue;let L=0,F=this.doorAtCell.get(A);if(F){let k=this.facility.doors.get(F);k&&!k.open&&(L=1.8)}let D=x+f[w][2]+this.wallPenalty[A]+L;if(D<this._gScore[A]){this._gScore[A]=D,this._cameFrom[A]=T.idx;let k=Math.hypot(a.cx-S,a.cz-I);d.push({idx:A,cx:S,cz:I,f:D+k})}}}if(!p)return[];let m=[],g=c;for(;g!==-1&&g!==l;){let T=Math.floor(g/this.cols),x=g-T*this.cols,w=this._cellToWorld(x,T);m.unshift({x:w.x,z:w.z,doorId:this.doorAtCell.get(g)||null}),g=this._cameFrom[g]}return this._smoothPath(m,s)}}});function u_(){let r=new Map;for(let e of Eu)r.set(e.id,e);return r}var f_,$c,fl,zu=xt(()=>{Xt();Hn();Fu();ku();f_=u_(),$c=class{constructor(e,t,i){this.id=e.id,this.name=e.name,this.type=e.type,this.archetype=bu[e.type],this.model=Uu(e.type,t),this.model.root.position.set(e.x,0,e.z),this.model.root.rotation.y=e.rotY||0,i.add(this.model.root),this.pos=this.model.root.position,this.rotY=e.rotY||0,this.speed=0,this.animPhase=Math.random()*10,this.blinkTimer=2+Math.random()*3,this.mood="idle",this.moodTimer=0,this.statusFlashTimer=0,this.statusFlashColor=4507864,this.observingActor=null,this.observationBuffer=new Map,this.episodicMemory=[],this.objectMemory=new Map,this.learnedBehaviors=new Map,this.obstacleMemory=[],this.avoidNodes=new Map,this.skipProps=new Map,this.lastObserved=null,this.totalDemonstrationsSeen=0,this.commandedCount=0,this.socialSyncCooldown=5,this.maintenanceMode=!1,this.followMode=e.type==="companion",this.scoutMode=e.type==="explorer",this.emergencyMode=!1,this.emergencyStabilizing=!1,this.shutdownAmount=0,this.speedLevel=1,this.efficiencyLevel=1,this.damaged=!1,this.sparkCooldown=0,this.claims=[],this.homeZone={"UNIT-C1":"companion","UNIT-W1":"worker_atrium","UNIT-W2":"worker_storage","UNIT-E1":"engineer","UNIT-G1":"guard","UNIT-X1":"explorer"}[e.id]||e.type,this.state="idle",this.objective="Awaiting observation",this.activeBehavior=null,this.path=[],this.targetPos=null,this.targetDoorId=null,this.targetPropId=null,this.targetSocketId=null,this.targetJunctionId=null,this.heldPropId=null,this.decisionTimer=1+Math.random()*1.8,this.actTimer=0,this.steerSide=0,this.steerTimer=0,this.yieldTimer=0,this.stuckSampleTimer=0,this.stuckDuration=0,this.stuckStage=0,this.lastCheckPos=new R(e.x,0,e.z),this.recoveryCount=0,this.behaviorCooldowns=new Map,this.aiTickAccum=Math.random()*.12,this.lookTarget=new R,this.hasLookTarget=!1,this.headYaw=0,this.headPitch=0}getEyePosition(e){return e.set(this.pos.x,this.model.visorHeight,this.pos.z)}recordEpisode(e){this.episodicMemory.unshift({...e,timeStr:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})}),this.episodicMemory.length>30&&(this.episodicMemory.length=30)}getSpeedMultiplier(){return 1+(this.speedLevel-1)*.22}getWorkSpeedMultiplier(){return 1+(this.efficiencyLevel-1)*.25}getCreditMultiplier(){return 1+(this.efficiencyLevel-1)*.35}serialize(){return{id:this.id,x:Number(this.pos.x.toFixed(2)),z:Number(this.pos.z.toFixed(2)),rotY:Number(this.rotY.toFixed(2)),episodicMemory:this.episodicMemory,objectMemory:Array.from(this.objectMemory.values()),learnedBehaviors:Array.from(this.learnedBehaviors.values()),obstacleMemory:this.obstacleMemory,lastObserved:this.lastObserved,totalDemonstrationsSeen:this.totalDemonstrationsSeen,commandedCount:this.commandedCount,maintenanceMode:this.maintenanceMode,followMode:this.followMode,scoutMode:this.scoutMode,speedLevel:this.speedLevel,efficiencyLevel:this.efficiencyLevel,damaged:this.damaged}}deserialize(e){if(e){if(typeof e.x=="number"&&typeof e.z=="number"&&(this.pos.set(e.x,0,e.z),this.rotY=e.rotY||0,this.model.root.rotation.y=this.rotY),this.episodicMemory=Array.isArray(e.episodicMemory)?e.episodicMemory:[],this.objectMemory.clear(),Array.isArray(e.objectMemory))for(let t of e.objectMemory)this.objectMemory.set(t.id,t);if(this.learnedBehaviors.clear(),Array.isArray(e.learnedBehaviors))for(let t of e.learnedBehaviors)this.learnedBehaviors.set(t.actionType,t);this.obstacleMemory=Array.isArray(e.obstacleMemory)?e.obstacleMemory:[],this.lastObserved=e.lastObserved||null,this.totalDemonstrationsSeen=e.totalDemonstrationsSeen||0,this.commandedCount=e.commandedCount||0,typeof e.maintenanceMode=="boolean"&&(this.maintenanceMode=e.maintenanceMode),typeof e.followMode=="boolean"&&(this.followMode=e.followMode),typeof e.scoutMode=="boolean"&&(this.scoutMode=e.scoutMode),this.speedLevel=Math.max(1,Math.min(5,e.speedLevel||1)),this.efficiencyLevel=Math.max(1,Math.min(5,e.efficiencyLevel||1)),this.damaged=!!e.damaged,this.damaged&&(this.objective="MALFUNCTION \u2014 NEEDS REPAIR KIT",this.mood="confused")}}getOverallProgress(){if(this.learnedBehaviors.size===0)return 0;let e=0;for(let t of this.learnedBehaviors.values())e+=t.mastery;return Math.min(100,Math.round(e/Math.max(5,this.learnedBehaviors.size)*100))}hasLearned(e){return this.learnedBehaviors.has(e)}ensureBehaviorFromCommand(e,t="Operator Order"){let i=this.learnedBehaviors.get(e);return i?i.confidence=Math.min(.99,i.confidence+.08):(i={actionType:e,label:Wi[e]||e,objectKind:e===fe.INSERT_BATTERY?"battery":e===fe.STORE_CRATE?"crate":null,targetKind:e===fe.INSERT_BATTERY?"socket":e===fe.REPAIR_MACHINE?"junction":null,sequence:[e],confidence:.62,mastery:.35,demonstrations:1,attempts:0,successes:0,failures:0,source:t,lastUsed:0},this.learnedBehaviors.set(e,i)),i}forgetBehavior(e){this.learnedBehaviors.delete(e),this.recordEpisode({kind:"system",actionType:e,summary:`Memory purged: ${Wi[e]||e}`,success:!0})}resetMemory(){this.episodicMemory=[],this.objectMemory.clear(),this.learnedBehaviors.clear(),this.observationBuffer.clear(),this.obstacleMemory=[],this.lastObserved=null,this.totalDemonstrationsSeen=0,this.maintenanceMode=!1,this.objective="Memory wiped \u2014 awaiting observation or command"}},fl=class{constructor(e,t,i,n,s,o,a){this.scene=e,this.mats=t,this.facility=i,this.props=n,this.sound=s,this.particles=o,this.callbacks=a||{},this.robots=Yc.map(l=>new $c(l,t,e)),this.byId=new Map(this.robots.map(l=>[l.id,l])),this.navGrid=new ul(this.facility,.72,.54),this.taskClaims=new Map,this._tmpA=new R,this._tmpB=new R,this.time=0}_claim(e,t){t&&(this.taskClaims.set(t,e.id),e.claims.includes(t)||e.claims.push(t))}_releaseClaims(e){for(let t of e.claims)this.taskClaims.get(t)===e.id&&this.taskClaims.delete(t);e.claims=[]}_isClaimedByOther(e,t){let i=this.taskClaims.get(t);return!!(i&&i!==e.id)}damageRobot(e,t="Servo overload"){let i=this.byId.get(e);if(!i||i.damaged)return!1;if(i.damaged=!0,i.emergencyMode=!1,i.emergencyStabilizing=!1,i.activeBehavior=null,i.path=[],i.speed=0,i.state="idle",i.heldPropId){let n=this.props.getProp(i.heldPropId);n&&this._dropHeld(i,n)}return this._releaseClaims(i),i.mood="confused",i.moodTimer=999,i.objective=`MALFUNCTION (${t}) \u2014 NEEDS REPAIR KIT`,i.statusFlashColor=16736824,i.statusFlashTimer=2,i.recordEpisode({kind:"alert",actionType:"malfunction",summary:`Breakdown: ${t} \u2014 offline until repaired`,success:!1}),this.particles.emitSparks(i.pos.clone().setY(1.1),22,16747069,4),this.sound?.playRobotChirp(i.type,"confused",.9),!0}repairRobot(e,t="Operator"){let i=this.byId.get(e);return!i||!i.damaged?!1:(i.damaged=!1,i.mood="happy",i.moodTimer=2.8,i.statusFlashColor=5824692,i.statusFlashTimer=2.2,i.state="idle",i.decisionTimer=.8,i.objective="Repaired \u2014 resuming assigned role",i.recordEpisode({kind:"action",actionType:"repaired",summary:`Repaired by ${t} using Repair Kit`,success:!0}),this.particles.emitSparks(i.pos.clone().setY(1.15),22,5824692,3.8),this.sound?.playRepairWrench(),this.sound?.playRobotChirp(i.type,"happy",.9),!0)}triggerRandomBreakdown(){let e=this.robots.filter(o=>!o.damaged),t=this.robots.length-e.length;if(e.length===0||t>=2)return null;let i=e[Math.floor(Math.random()*e.length)],n=["Actuator jam","Capacitor fault","Optical desync","Power bus short","Hydraulic leak"],s=n[Math.floor(Math.random()*n.length)];return this.damageRobot(i.id,s),{robot:i,reason:s}}resetAll(e=!0){for(let t of this.robots){if(t.heldPropId){let i=this.props.getProp(t.heldPropId);i&&(i.heldBy=null),t.heldPropId=null}if(t.resetMemory(),t.followMode=t.type==="companion",t.scoutMode=t.type==="explorer",e){let i=Yc.find(n=>n.id===t.id);i&&(t.pos.set(i.x,0,i.z),t.rotY=i.rotY||0,t.model.root.rotation.y=t.rotY)}t.state="idle",t.path=[],t.activeBehavior=null,t.emergencyMode=!1,t.emergencyStabilizing=!1,t.shutdownAmount=0,t.damaged=!1,t.speedLevel=1,t.efficiencyLevel=1,this._releaseClaims(t),t.avoidNodes.clear(),t.skipProps.clear(),t.stuckDuration=0,t.stuckStage=0}}serializeAll(){return this.robots.map(e=>e.serialize())}deserializeAll(e){if(Array.isArray(e))for(let t of e){let i=this.byId.get(t.id);i&&i.deserialize(t)}}commandAll(e,t={}){let i=0,n=new Set,s=new Set;for(let o of this.robots){let a={...t};if(e==="insert_battery"&&!a.socketId){let c=Array.from(this.facility.sockets.values()).find(h=>!h.powered&&!n.has(h.id));c&&(a.socketId=c.id,n.add(c.id))}else if(e==="repair_junction"&&!a.junctionId){let c=Array.from(this.facility.junctions.values()).find(h=>h.damaged&&!s.has(h.id));c&&(a.junctionId=c.id,s.add(c.id))}this.issueCommand(o.id,e,a).ok&&i++}return{ok:i>0,count:i}}issueCommand(e,t,i={}){let n=this.byId.get(e);if(!n)return{ok:!1,msg:"Unit not found."};if(n.damaged)return{ok:!1,msg:`${n.name} is DAMAGED! Repair with a Repair Kit first.`};this._releaseClaims(n),n.activeBehavior=null,n.path=[],n.stuckDuration=0,n.stuckStage=0,n.commandedCount+=1,n.mood="happy",n.moodTimer=2,n.statusFlashColor=5824692,n.statusFlashTimer=1.5;let s=o=>{if(!n.heldPropId)return;let a=this.props.getProp(n.heldPropId);a&&(!o||a.kind!==o)&&this._dropHeld(n,a)};if(t==="stop")return n.maintenanceMode=!1,n.followMode=!1,n.scoutMode=!1,s(null),n.state="idle",n.decisionTimer=6,n.objective="Holding position (Operator order)",n.recordEpisode({kind:"command",actionType:"stop",summary:"Operator ordered: Hold position / Stop",success:!0}),this.sound?.playRobotChirp(n.type,"curious",.8),{ok:!0,msg:`${n.name} holding position.`};if(t==="follow")return n.followMode=!0,n.maintenanceMode=!1,n.scoutMode=!1,n.objective="Escorting Operator",n.state="idle",n.decisionTimer=.25,n.ensureBehaviorFromCommand(fe.FOLLOW_OPERATOR),n.recordEpisode({kind:"command",actionType:fe.FOLLOW_OPERATOR,summary:"Operator ordered: Follow & observe",success:!0}),this.sound?.playRobotChirp(n.type,"happy",.85),{ok:!0,msg:`${n.name} is now following you.`};if(t==="scout")return n.scoutMode=!0,n.followMode=!1,n.state="idle",n.decisionTimer=.2,n.objective="Scouting facility rooms",n.ensureBehaviorFromCommand(fe.SCAN_OBJECT),n.recordEpisode({kind:"command",actionType:fe.SCAN_OBJECT,summary:"Operator ordered: Scout & map facility",success:!0}),this.sound?.playRobotChirp(n.type,"curious",.85),{ok:!0,msg:`${n.name} scouting facility.`};if(t==="maintain")return n.maintenanceMode=!0,n.followMode=!1,n.ensureBehaviorFromCommand(fe.MAINTAIN_FACILITY),n.ensureBehaviorFromCommand(fe.REPAIR_MACHINE),n.ensureBehaviorFromCommand(fe.INSERT_BATTERY),n.ensureBehaviorFromCommand(fe.STORE_CRATE),n.ensureBehaviorFromCommand(fe.OPEN_DOOR),n.state="idle",n.decisionTimer=.15,n.objective="Autonomous Facility Maintenance Mode",n.recordEpisode({kind:"command",actionType:fe.MAINTAIN_FACILITY,summary:"Operator enabled: Full Facility Maintenance Mode",success:!0}),this.sound?.playRobotChirp(n.type,"learn",.9),{ok:!0,msg:`${n.name} entered Facility Maintenance Mode.`};if(t==="insert_battery"){let o=i.socketId?this.facility.sockets.get(i.socketId):Array.from(this.facility.sockets.values()).find(c=>!c.powered);if(!o||o.powered)return{ok:!1,msg:"No empty battery socket available."};s("battery");let a=n.heldPropId?this.props.getProp(n.heldPropId):this._findKnownProp(n,"battery",c=>c.charged,!0);if(!a)return{ok:!1,msg:"No free charged Power Cell available."};let l=n.ensureBehaviorFromCommand(fe.INSERT_BATTERY);return n.followMode=!1,n.recordEpisode({kind:"command",actionType:fe.INSERT_BATTERY,summary:`Operator ordered: Deliver ${a.label} \u2192 ${o.label}`,success:!0}),this._startTask(n,{kind:"deliver_battery",prop:a,socket:o,behavior:l,forced:!0}),this.sound?.playRobotChirp(n.type,"happy",.9),{ok:!0,msg:`${n.name} hauling ${a.label} \u2192 ${o.label}.`}}if(t==="store_crate"){s("crate");let o=this.facility.salvagePad,a=n.heldPropId?this.props.getProp(n.heldPropId):this._findKnownProp(n,"crate",c=>Math.abs(c.mesh.position.x-o.x)>1.7||Math.abs(c.mesh.position.z-o.z)>1.5,!0);if(!a)return{ok:!1,msg:"All loose crates are already on the Salvage Pad."};let l=n.ensureBehaviorFromCommand(fe.STORE_CRATE);return n.followMode=!1,n.recordEpisode({kind:"command",actionType:fe.STORE_CRATE,summary:`Operator ordered: Store ${a.label} in Salvage Bay`,success:!0}),this._startTask(n,{kind:"store_crate",prop:a,behavior:l,forced:!0}),this.sound?.playRobotChirp(n.type,"happy",.9),{ok:!0,msg:`${n.name} hauling ${a.label} to Salvage Pad.`}}if(t==="repair_junction"){let o=i.junctionId?this.facility.junctions.get(i.junctionId):Array.from(this.facility.junctions.values()).find(l=>l.damaged);if(!o||!o.damaged)return{ok:!1,msg:"All facility junctions are currently operational."};s(null);let a=n.ensureBehaviorFromCommand(fe.REPAIR_MACHINE);return n.followMode=!1,n.recordEpisode({kind:"command",actionType:fe.REPAIR_MACHINE,summary:`Operator ordered: Repair ${o.label}`,success:!0}),this._startTask(n,{kind:"repair_junction",junction:o,behavior:a,forced:!0}),this.sound?.playRobotChirp(n.type,"happy",.9),{ok:!0,msg:`${n.name} heading to repair ${o.label}.`}}if(t==="open_doors"){let o=Array.from(this.facility.doors.values()).filter(l=>!l.locked&&!l.open&&l.id!=="DOOR_LAB").sort((l,c)=>Math.hypot(l.x-n.pos.x,l.z-n.pos.z)-Math.hypot(c.x-n.pos.x,c.z-n.pos.z))[0];if(!o)return{ok:!1,msg:"No closed unlocked doors nearby."};let a=n.ensureBehaviorFromCommand(fe.OPEN_DOOR);return n.followMode=!1,n.recordEpisode({kind:"command",actionType:fe.OPEN_DOOR,summary:`Operator ordered: Open ${o.label}`,success:!0}),this._startTask(n,{kind:"open_door",door:o,behavior:a,forced:!0}),this.sound?.playRobotChirp(n.type,"happy",.85),{ok:!0,msg:`${n.name} moving to open ${o.label}.`}}if(t==="defend_threat"){if(!this.facility.pylonActive)return{ok:!1,msg:"Arc Pylon #4 is already neutralized."};s("crate");let o=n.heldPropId?this.props.getProp(n.heldPropId):this._findKnownProp(n,"crate",null,!0)||this._findKnownProp(n,"scrap",null,!0);if(!o)return{ok:!1,msg:"No ballast crate or scrap available to throw."};let a=n.ensureBehaviorFromCommand(fe.DEFEND_THREAT);return n.followMode=!1,n.recordEpisode({kind:"command",actionType:fe.DEFEND_THREAT,summary:`Operator ordered: Neutralize Arc Pylon #4 with ${o.label}`,success:!0}),this._startTask(n,{kind:"defend_pylon",prop:o,behavior:a,forced:!0}),this.sound?.playRobotChirp(n.type,"alert",.9),{ok:!0,msg:`${n.name} engaging Arc Pylon #4!`}}return{ok:!1,msg:"Unknown command."}}triggerEmergencyFailure(e){this.activeFailure=e;let t=e.standX,i=e.standZ,n=0;for(let s of this.robots){if(s.damaged){s.emergencyMode=!1,s.emergencyStabilizing=!1,s.objective="MALFUNCTION \u2014 CANNOT RESPOND",s.recordEpisode({kind:"alert",actionType:"emergency",summary:`Missed emergency (${e.label}) \u2014 unit damaged!`,success:!1});continue}if(this._releaseClaims(s),s.heldPropId){let h=this.props.getProp(s.heldPropId);h&&this._dropHeld(s,h)}s.activeBehavior={kind:"emergency_rush",failure:e},s.emergencyMode=!0,s.emergencyStabilizing=!1,s.shutdownAmount=0,s.mood="alert",s.moodTimer=32,s.statusFlashColor=16726843,s.statusFlashTimer=3;let o=n*Math.PI*2/Math.max(1,this.robots.length);n+=1;let a=t+Math.cos(o)*(n===1?.65:1.75),l=i+Math.sin(o)*(n===1?.65:1.75),c=this.navGrid.findNearestWalkableWorld(a,l,!0);s.path=this.navGrid.findPath(s.pos.x,s.pos.z,c.x,c.z,!0),s.targetPos={x:c.x,z:c.z},s.state="move",s.objective=`EMERGENCY: Rush to ${e.label}`,s.stuckDuration=0,s.stuckStage=0,s.lastCheckPos.copy(s.pos),s.recordEpisode({kind:"alert",actionType:"emergency",summary:`ALARM! Rushing to ${e.label}`,success:!0})}}clearEmergencyFailure(e=!0){let t=this.activeFailure;this.activeFailure=null;for(let i of this.robots)i.emergencyMode=!1,i.emergencyStabilizing=!1,i.activeBehavior=null,i.path=[],e&&(i.mood="happy",i.moodTimer=3.2,i.statusFlashColor=5824692,i.statusFlashTimer=2.4,i.state="idle",i.decisionTimer=1.6+Math.random()*1.4,i.objective="Crisis averted \u2014 resuming duties",t&&i.recordEpisode({kind:"action",actionType:fe.REPAIR_MACHINE,summary:`Saved facility from ${t.label}!`,success:!0}))}setShutdownAmount(e){for(let t of this.robots)t.shutdownAmount=Math.max(0,Math.min(1,e)),e>.1&&(t.state="idle",t.speed=0,t.path=[],t.mood="confused",t.objective="SYSTEM OFFLINE \u2014 POWER LOST")}getEmergencyStats(){let e=0,t=0,i=0,n=[];for(let s of this.robots){if(s.damaged){i+=1;continue}s.emergencyStabilizing&&(e+=1,t+=s.getWorkSpeedMultiplier(),n.push(s.name))}return{total:this.robots.length-i,damagedCount:i,stabilizing:e,totalEffWeight:t,enRoute:this.robots.length-i-e,names:n}}broadcastAction(e){let t=e.position,i=e.actorKind==="player";for(let n of this.robots)n.id!==e.actorId&&this._canObservePoint(n,t,i?1.05:.92)&&this._ingestObservation(n,e)}_canObservePoint(e,t,i=1){let n=e.getEyePosition(this._tmpA),s=t.x-n.x,o=t.z-n.z,a=Math.hypot(s,o),l=e.archetype.visionRange*i;if(a>l)return!1;if(a>4.5&&e.type!=="companion"){let c=Math.sin(e.rotY),h=Math.cos(e.rotY);if((s*c+o*h)/a<e.archetype.visionCos)return!1}return this._tmpB.set(t.x,Math.max(1,t.y||1.1),t.z),this.facility.hasLineOfSight(n,this._tmpB)}_ingestObservation(e,t){e.totalDemonstrationsSeen+=1,e.lastObserved=`${t.actorLabel}: ${Wi[t.actionType]||t.actionType}`,e.observingActor={id:t.actorId,label:t.actorLabel,actionLabel:Wi[t.actionType]||t.actionType,timer:3.4,progress:1},e.lookTarget.set(t.position.x,t.position.y||1.4,t.position.z),e.hasLookTarget=!0,e.mood="watching",e.moodTimer=2.6;let i=e.observationBuffer.get(t.actorId)||[],n=performance.now(),s=i.filter(f=>n-f.t<24e3);s.push({actionType:t.actionType,objectKind:t.objectKind,targetKind:t.targetKind,t:n}),e.observationBuffer.set(t.actorId,s);let o=s.slice(-4).map(f=>f.actionType),a=o.length>=2?.1:0;if(e.recordEpisode({kind:"observed",actor:t.actorLabel,actionType:t.actionType,objectKind:t.objectKind,summary:`Saw ${t.actorLabel} ${Wi[t.actionType]||t.actionType}`+(t.objectLabel?` (${t.objectLabel})`:""),success:t.success!==!1}),t.objectId){let f=this.props.getProp(t.objectId);f&&e.objectMemory.set(f.id,{id:f.id,kind:f.kind,label:f.label,x:f.mesh.position.x,y:f.mesh.position.y,z:f.mesh.position.z,room:this.facility.getRoomAt(f.mesh.position.x,f.mesh.position.z).name,lastSeen:Date.now()})}let l=e.learnedBehaviors.get(t.actionType),c=e.archetype.learningRate,h=t.actorKind==="robot",d=(h?.38:.56)*c+a,u=!1;if(l)l.demonstrations+=1,l.confidence=Math.min(.99,l.confidence+d*.42),l.mastery=Math.min(1,l.mastery+d*.38),o.length>l.sequence.length&&(l.sequence=o),!l.objectKind&&t.objectKind&&(l.objectKind=t.objectKind);else{u=!0;let f=Math.min(.86,.38+d);e.learnedBehaviors.set(t.actionType,{actionType:t.actionType,label:Wi[t.actionType]||t.actionType,objectKind:t.objectKind||null,targetKind:t.targetKind||null,sequence:o,confidence:f,mastery:Math.min(.7,f*.82),demonstrations:1,attempts:0,successes:0,failures:0,source:h?t.actorLabel:"Operator",lastUsed:0})}e.statusFlashColor=u?6750172:8641771,e.statusFlashTimer=1.6,e.mood=u?"learn":"watching",this.sound?.playRobotChirp(e.type,u?"learn":"curious",.82),u&&(e.decisionTimer=Math.min(e.decisionTimer,1.3),this.callbacks.onLearn?.(e,e.learnedBehaviors.get(t.actionType),h)),t.actionType===fe.INSERT_BATTERY&&!e.hasLearned(fe.CARRY)&&e.learnedBehaviors.set(fe.CARRY,{actionType:fe.CARRY,label:Wi[fe.CARRY],objectKind:"battery",targetKind:null,sequence:[fe.PICK_UP,fe.CARRY],confidence:Math.min(.76,.38+d),mastery:.42,demonstrations:1,attempts:0,successes:0,failures:0,source:h?t.actorLabel:"Operator (inferred)",lastUsed:0})}_scanVisibleEnvironment(e){let t=e.getEyePosition(this._tmpA),i=e.archetype.visionRange;for(let n of this.props.props){if(n.heldBy&&n.heldBy!==e.id||n.socketedIn)continue;let s=n.mesh.position.x-t.x,o=n.mesh.position.z-t.z;s*s+o*o>i*i||this.facility.hasLineOfSight(t,this._tmpB.set(n.mesh.position.x,n.mesh.position.y+.3,n.mesh.position.z))&&e.objectMemory.set(n.id,{id:n.id,kind:n.kind,label:n.label,x:n.mesh.position.x,y:n.mesh.position.y,z:n.mesh.position.z,room:this.facility.getRoomAt(n.mesh.position.x,n.mesh.position.z).name,lastSeen:Date.now()})}if(e.socialSyncCooldown<=0)for(let n of this.robots){if(n.id===e.id)continue;if(e.pos.distanceTo(n.pos)<5.6&&this.facility.hasLineOfSight(t,n.getEyePosition(this._tmpB))){let o=0;for(let[l,c]of n.objectMemory.entries()){let h=e.objectMemory.get(l);(!h||c.lastSeen>h.lastSeen)&&(e.objectMemory.set(l,{...c}),o++)}let a=null;for(let[l,c]of n.learnedBehaviors.entries())if(c.mastery>=.45&&!e.learnedBehaviors.has(l)){e.learnedBehaviors.set(l,{...c,confidence:Math.max(.4,c.confidence*.74),mastery:Math.max(.3,c.mastery*.68),demonstrations:1,attempts:0,successes:0,failures:0,source:`${n.name} (peer sync)`}),a=e.learnedBehaviors.get(l);break}a?(e.socialSyncCooldown=14,n.socialSyncCooldown=10,e.statusFlashColor=8641771,e.statusFlashTimer=1.4,e.mood="happy",e.moodTimer=2,e.recordEpisode({kind:"social",actionType:a.actionType,summary:`Synced [${a.label}] from ${n.name}`,success:!0}),this.sound?.playRobotChirp(e.type,"share",.62),this.callbacks.onLearn?.(e,a,!0)):o>0&&(e.socialSyncCooldown=9)}}}_findKnownProp(e,t,i=null,n=!1){let s=null,o=1/0;for(let l of e.objectMemory.values()){if(l.kind!==t||(e.skipProps.get(l.id)||0)>this.time||this._isClaimedByOther(e,`prop:${l.id}`))continue;let c=this.props.getProp(l.id);if(!c||c.heldBy||c.socketedIn||c.fixed||i&&!i(c))continue;let h=Math.hypot(c.mesh.position.x-e.pos.x,c.mesh.position.z-e.pos.z);h<o&&(o=h,s=c)}if(s)return s;let a=n||e.maintenanceMode?90:28;for(let l of this.props.props){if(l.kind!==t||l.heldBy||l.socketedIn||l.fixed||(e.skipProps.get(l.id)||0)>this.time||this._isClaimedByOther(e,`prop:${l.id}`)||this.facility.getRoomAt(l.mesh.position.x,l.mesh.position.z).id==="lab"&&this.facility.doors.get("DOOR_LAB")?.locked||i&&!i(l))continue;let h=Math.hypot(l.mesh.position.x-e.pos.x,l.mesh.position.z-e.pos.z);h<a&&h<o&&(o=h,s=l)}return s}_chooseNextTask(e,t){if(e.damaged)return;this._releaseClaims(e);let i=[],n=this.time,s=p=>n>=(e.behaviorCooldowns.get(p)||0),o=e.maintenanceMode?1.45:1,a=Array.from(this.facility.junctions.values()).find(p=>p.damaged&&!this._isClaimedByOther(e,`junction:${p.id}`));if(a&&(e.type==="engineer"||e.hasLearned(fe.REPAIR_MACHINE)||e.maintenanceMode)&&s("repair_machine")){let p=e.learnedBehaviors.get(fe.REPAIR_MACHINE)||e.ensureBehaviorFromCommand(fe.REPAIR_MACHINE,"Profession"),_=e.type==="engineer"?2.1:.72;i.push({score:3.4*p.confidence*_*o,kind:"repair_junction",junction:a,behavior:p})}let l=Array.from(this.facility.sockets.values()).find(p=>!p.powered&&!this._isClaimedByOther(e,`socket:${p.id}`));if(l&&(e.type==="worker"||e.hasLearned(fe.INSERT_BATTERY)||e.maintenanceMode)&&s("insert_battery")){let p=e.heldPropId?this.props.getProp(e.heldPropId):this._findKnownProp(e,"battery",_=>_.charged);if(p&&p.kind==="battery"&&p.charged){let _=e.learnedBehaviors.get(fe.INSERT_BATTERY)||e.ensureBehaviorFromCommand(fe.INSERT_BATTERY,"Profession"),m=e.type==="worker"?1.85:e.type==="engineer"?1.2:.78;i.push({score:3.1*_.confidence*m*o,kind:"deliver_battery",prop:p,socket:l,behavior:_})}}if(this.facility.pylonActive&&!this._isClaimedByOther(e,"pylon_defense")&&(e.type==="guard"||e.hasLearned(fe.DEFEND_THREAT))&&s("defend_threat")){let p=e.heldPropId?this.props.getProp(e.heldPropId):this._findKnownProp(e,"crate")||this._findKnownProp(e,"scrap");if(p){let _=e.learnedBehaviors.get(fe.DEFEND_THREAT)||e.ensureBehaviorFromCommand(fe.DEFEND_THREAT,"Profession"),m=e.type==="guard"?2.4:.55;i.push({score:3.25*_.confidence*m,kind:"defend_pylon",prop:p,behavior:_})}}if((e.type==="worker"||e.hasLearned(fe.STORE_CRATE)||e.maintenanceMode)&&s("store_crate")){let p=this.facility.salvagePad,_=this._findKnownProp(e,"crate",m=>Math.abs(m.mesh.position.x-p.x)>1.7||Math.abs(m.mesh.position.z-p.z)>1.5);if(_){let m=e.learnedBehaviors.get(fe.STORE_CRATE)||e.ensureBehaviorFromCommand(fe.STORE_CRATE,"Profession"),g=e.type==="worker"?1.95:.55;i.push({score:2.35*m.confidence*g*o,kind:"store_crate",prop:_,behavior:m})}}if(!e.maintenanceMode&&e.type!=="guard"&&(e.hasLearned(fe.CARRY)||e.hasLearned(fe.PICK_UP))&&s("carry")){let p=e.learnedBehaviors.get(fe.CARRY)||e.learnedBehaviors.get(fe.PICK_UP),_=p.objectKind||(e.type==="worker"?"crate":"battery"),m=this._findKnownProp(e,_);m&&i.push({score:1.25*p.confidence*(e.archetype.priorities.carry||.7),kind:"carry_demo",prop:m,behavior:p})}if((e.type==="explorer"||e.hasLearned(fe.OPEN_DOOR)||e.maintenanceMode)&&s("open_door")){let p=e.learnedBehaviors.get(fe.OPEN_DOOR);for(let _ of this.facility.doors.values())if(!_.locked&&!_.open&&_.id!=="DOOR_LAB"&&!this._isClaimedByOther(e,`door:${_.id}`)&&Math.hypot(_.x-e.pos.x,_.z-e.pos.z)<(e.type==="explorer"?16:8.5)){let g=e.type==="explorer"?1.75:.7;i.push({score:1.55*(p?.confidence||.72)*g,kind:"open_door",door:_,behavior:p});break}}if(i.length>0){i.sort((p,_)=>_.score-p.score),this._startTask(e,i[0]);return}if(e.followMode&&t){let p=e.pos.distanceTo(t);if(p>4.2&&p<32){if(this.facility.getRoomAt(t.x,t.z).id==="lab"&&this.facility.doors.get("DOOR_LAB")?.locked){e.objective="Waiting outside locked Research Lab",e.state="idle",e.decisionTimer=2;return}let m=this.facility.getClearStandPosition(t.x+(Math.random()-.5)*2.2,t.z+(Math.random()-.5)*2.2,e.pos.x,e.pos.z);this._navigateTo(e,m.x,m.z,"Escorting Operator"),e.state="follow";return}e.state="idle",e.objective=e.maintenanceMode?"Maintenance patrol \u2014 awaiting faults":"Observing operator",e.decisionTimer=2.2;return}let c={worker_atrium:["atrium_w","atrium_s","atrium_e","atrium_c"],worker_storage:["stg_c","stg_w","stg_s","stg_e","stg_n"],engineer:["rly_c","rly_e","rly_s","pwr_sw","pwr_se","pwr_w"],guard:["sec_c","sec_e","sec_n","sec_s","corr_e2","corr_e"],explorer:["corr_w2","corr_w","corr_mw","corr_c","corr_me","stg_n","rly_n","pwr_s","cryo_n"],companion:["atrium_c","atrium_s","cryo_n"]}[e.homeZone]||["atrium_c"],h=c.filter(p=>!this._isClaimedByOther(e,`patrol:${p}`)),d=h.length>0?h:c,u=d[Math.floor(Math.random()*d.length)],f=f_.get(u);if(f){this._claim(e,`patrol:${u}`);let p=this.navGrid.findNearestWalkableWorld(f.x+(Math.random()-.5)*1.4,f.z+(Math.random()-.5)*1.4,!0),_=e.type==="worker"?"Logistics sweep":e.type==="engineer"?"Grid inspection":e.type==="guard"?"Security patrol":e.type==="explorer"?"Mapping":"Monitoring";this._navigateTo(e,p.x,p.z,`${_}: ${this.facility.getRoomAt(p.x,p.z).name}`),e.state="wander"}}_startTask(e,t){if(!t.forced&&t.behavior&&t.behavior.confidence<.6&&Math.random()<.24&&(t.kind==="deliver_battery"||t.kind==="store_crate")){let i=this.props.props.find(n=>!n.fixed&&!n.heldBy&&!n.socketedIn&&n.kind!==t.prop.kind&&e.pos.distanceTo(n.mesh.position)<9);i&&(t.prop=i,t.isMistake=!0)}if(e.activeBehavior=t,e.targetPropId=t.prop?t.prop.id:null,e.targetSocketId=t.socket?t.socket.id:null,e.targetJunctionId=t.junction?t.junction.id:null,e.targetDoorId=t.door?t.door.id:null,t.prop&&this._claim(e,`prop:${t.prop.id}`),t.socket&&this._claim(e,`socket:${t.socket.id}`),t.junction&&this._claim(e,`junction:${t.junction.id}`),t.door&&this._claim(e,`door:${t.door.id}`),t.kind==="defend_pylon"&&this._claim(e,"pylon_defense"),t.kind==="open_door"){let i=t.door.panelPositions[0],n=this.facility.getClearStandPosition(i.x,i.z,e.pos.x,e.pos.z);this._navigateTo(e,n.x,n.z,`Operating ${t.door.label}`),e.state="move"}else if(t.kind==="repair_junction"){let i=t.junction;this._navigateTo(e,i.standPos.x,i.standPos.z,`Repairing ${i.label}`),e.state="move"}else if(t.prop&&e.heldPropId===t.prop.id)this._routeWithHeldObject(e);else if(t.prop){let i=this.facility.getClearStandPosition(t.prop.mesh.position.x,t.prop.mesh.position.z,e.pos.x,e.pos.z,.9,1.5);this._navigateTo(e,i.x,i.z,`Fetching ${t.prop.label}`),e.state="move"}}_routeWithHeldObject(e){let t=e.activeBehavior;if(t)if(t.kind==="deliver_battery"&&t.socket){let i=this.facility.getClearStandPosition(t.socket.anchorWorld.x,t.socket.anchorWorld.z,e.pos.x,e.pos.z,1.15,1.75);this._navigateTo(e,i.x,i.z,`Installing cell \u2192 ${t.socket.label}`),e.state="move"}else if(t.kind==="store_crate"){let i=this.facility.salvagePad,n=i.x+(Math.random()-.5)*1.1,s=i.z+(Math.random()-.5)*.8;this._navigateTo(e,n,s,"Hauling crate \u2192 Salvage Pad"),e.state="move"}else if(t.kind==="defend_pylon")this._navigateTo(e,this.facility.arcPylon.pos.x,this.facility.arcPylon.pos.z+5.2,"Engaging Arc Pylon #4"),e.state="move";else{let i=[{x:-2.8,z:6.2},{x:2.8,z:2.2},{x:-18.5,z:4.5}],n=i[Math.floor(Math.random()*i.length)];this._navigateTo(e,n.x,n.z,"Relocating object"),e.state="move"}}_buildAvoidSet(e){let t=new Set;for(let[i,n]of e.avoidNodes.entries())this.time<n?t.add(i):e.avoidNodes.delete(i);return t}_navigateTo(e,t,i,n){let s=e.hasLearned(fe.OPEN_DOOR)||e.type==="engineer"||e.type==="companion"||e.maintenanceMode||e.emergencyMode,o=this.navGrid.findNearestWalkableWorld(t,i,s);e.path=this.navGrid.findPath(e.pos.x,e.pos.z,o.x,o.z,s),e.targetPos={x:o.x,z:o.z},e.objective=n,e.stuckDuration=0,e.stuckStage=0,e.yieldTimer=0,e.lastCheckPos.copy(e.pos)}_executeArrival(e){let t=e.activeBehavior;if(!t){e.state="idle",e.decisionTimer=1.4;return}if(t.kind==="open_door"){let i=this.facility.doors.get(t.door.id);i&&!i.locked&&!i.open&&(this.facility.setDoorOpen(i.id,!0),this.sound?.playDoor(!0),this._recordAttempt(e,t.behavior,!0,`Opened ${i.label}`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.OPEN_DOOR,objectId:null,objectKind:"door",position:e.pos.clone(),success:!0})),e.activeBehavior=null,this._releaseClaims(e),e.behaviorCooldowns.set("open_door",this.time+12),e.state="idle",e.decisionTimer=1.6;return}if(t.kind==="repair_junction"){e.state="act",e.actTimer=2.2/e.getWorkSpeedMultiplier(),e.mood="busy",e.objective=`Welding ${t.junction.label}`;return}if(t.prop&&!e.heldPropId){let i=this.props.getProp(t.prop.id);if(!i||i.heldBy||i.socketedIn){e.skipProps.set(t.prop.id,this.time+15),this._recordAttempt(e,t.behavior,!1,`Target missing: ${t.prop.label} \u2014 searching alternate`),e.mood="confused",e.moodTimer=1.8,e.activeBehavior=null,e.behaviorCooldowns.set(t.behavior?.actionType||"carry",this.time+4),e.state="confused",e.actTimer=1.1;return}i.heldBy=e.id,i.lastMovedBy=e.id,i.vx=0,i.vy=0,i.vz=0,e.heldPropId=i.id,this.sound?.playPickup(),e.recordEpisode({kind:"action",actionType:fe.PICK_UP,summary:`Picked up ${i.label}`,success:!0}),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.PICK_UP,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0}),this._routeWithHeldObject(e);return}if(e.heldPropId){let i=this.props.getProp(e.heldPropId);if(!i){e.heldPropId=null,e.activeBehavior=null,e.state="idle";return}if(t.kind==="deliver_battery"&&t.socket){let n=this.facility.sockets.get(t.socket.id);if(n&&!n.powered&&i.kind==="battery"&&i.charged&&!t.isMistake)i.heldBy=null,e.heldPropId=null,this.callbacks.onRobotInsertBattery?.(e,i,n),this._recordAttempt(e,t.behavior,!0,`Installed ${i.label} \u2192 ${n.label}`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.INSERT_BATTERY,objectId:i.id,objectKind:"battery",objectLabel:i.label,targetId:n.id,targetKind:"socket",position:e.pos.clone(),success:!0}),e.behaviorCooldowns.set("insert_battery",this.time+5);else{this._dropHeld(e,i),this._recordAttempt(e,t.behavior,!1,t.isMistake?`Mistake: brought ${i.label} instead of cell!`:"Socket occupied"),e.mood="confused",e.moodTimer=2,e.behaviorCooldowns.set("insert_battery",this.time+8),e.state="confused",e.actTimer=1.4,e.activeBehavior=null;return}}else if(t.kind==="store_crate"){this._dropHeld(e,i);let n=this.facility.salvagePad,s=i.kind==="crate"&&Math.abs(i.mesh.position.x-n.x)<2.6&&Math.abs(i.mesh.position.z-n.z)<2.2;this._recordAttempt(e,t.behavior,s,s?`Shelved ${i.label} on Salvage Pad`:`Dropped ${i.label} short of pad`),s&&(this.callbacks.onRobotStoreCrate?.(e,i),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.STORE_CRATE,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0})),e.behaviorCooldowns.set("store_crate",this.time+8)}else if(t.kind==="defend_pylon"){let n=this.facility.arcPylon.pos,s=new R().subVectors(n,i.mesh.position);s.y+=1.4,s.normalize(),i.heldBy=null,e.heldPropId=null,i.vx=s.x*11.4,i.vy=s.y*5.6+2.4,i.vz=s.z*11.4,i.spinX=4.2,i.spinY=2,i.grounded=!1,this.sound?.playDrop(!0,.8),this._recordAttempt(e,t.behavior,!0,`Hurled ${i.label} at Arc Pylon #4!`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.DEFEND_THREAT,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0}),e.behaviorCooldowns.set("defend_threat",this.time+5.5)}else this._dropHeld(e,i),this._recordAttempt(e,t.behavior,!0,`Relocated ${i.label}`),e.behaviorCooldowns.set("carry",this.time+14);e.activeBehavior=null,this._releaseClaims(e),e.state="idle",e.decisionTimer=e.maintenanceMode?.9:2}}_dropHeld(e,t){t.heldBy=null,e.heldPropId=null;let i=Math.sin(e.rotY)*.9,n=Math.cos(e.rotY)*.9;t.mesh.position.set(e.pos.x+i,.35,e.pos.z+n),t.vx=i*.55,t.vy=.2,t.vz=n*.55,t.grounded=!1,this.sound?.playDrop(t.kind==="crate",.55)}_recordAttempt(e,t,i,n){t&&(t.attempts+=1,t.lastUsed=Date.now(),i?(t.successes+=1,t.confidence=Math.min(.99,t.confidence+.08),t.mastery=Math.min(1,t.mastery+.12)):(t.failures+=1,t.confidence=Math.max(.28,t.confidence-.05))),e.recordEpisode({kind:"action",actionType:t?.actionType||"unknown",summary:n,success:i}),e.statusFlashColor=i?6287560:15237692,e.statusFlashTimer=1.6,e.mood=i?"happy":"confused",e.moodTimer=2,this.sound?.playRobotChirp(e.type,i?"happy":"confused",.7),i&&this.callbacks.onAutonomousSuccess?.(e,t,n)}_runStuckRecovery(e,t){if(e.stuckSampleTimer+=t,e.stuckSampleTimer<.55)return!1;let i=e.stuckSampleTimer;e.stuckSampleTimer=0;let n=e.pos.distanceTo(e.lastCheckPos);if(e.lastCheckPos.copy(e.pos),n>=.18)return e.stuckDuration=Math.max(0,e.stuckDuration-i*1.5),e.stuckDuration<.1&&(e.stuckStage=0),!1;if(e.stuckDuration+=i,e.stuckDuration>1.35&&e.stuckStage<1){if(e.stuckStage=1,e.targetPos){let s=e.hasLearned(fe.OPEN_DOOR)||e.type==="engineer"||e.type==="companion"||e.maintenanceMode||e.emergencyMode;e.path=this.navGrid.findPath(e.pos.x,e.pos.z,e.targetPos.x,e.targetPos.z,s)}return!1}if(e.stuckDuration>2.8){let s=this.navGrid.findNearestWalkableWorld(e.pos.x,e.pos.z,!0);e.pos.x=s.x,e.pos.z=s.z,e.recoveryCount+=1;let o=this.facility.getRoomAt(s.x,s.z).name;if(e.obstacleMemory.includes(o)||(e.obstacleMemory.push(o),e.obstacleMemory.length>6&&e.obstacleMemory.shift()),e.recordEpisode({kind:"system",actionType:"recovery",summary:`A* cell recovery in ${o} \u2014 resumed route`,success:!0}),e.targetPos){let a=e.hasLearned(fe.OPEN_DOOR)||e.type==="engineer"||e.type==="companion"||e.maintenanceMode||e.emergencyMode;e.path=this.navGrid.findPath(e.pos.x,e.pos.z,e.targetPos.x,e.targetPos.z,a)}else e.path=[],e.state="idle";return e.stuckDuration=0,e.stuckStage=0,!0}return!1}update(e,t){this.time+=e;for(let i of this.robots){let n=t?i.pos.distanceTo(t):10,s=n<16?0:n<32?.06:.16;if(i.aiTickAccum+=e,i.observingActor&&(i.observingActor.timer-=e,i.observingActor.progress=Math.max(0,i.observingActor.timer/3.4),i.observingActor.timer<=0&&(i.observingActor=null)),i.moodTimer>0&&(i.moodTimer-=e,i.moodTimer<=0&&(i.mood=i.state==="move"?"busy":"idle")),i.statusFlashTimer>0&&(i.statusFlashTimer-=e),i.socialSyncCooldown>0&&(i.socialSyncCooldown-=e),i.aiTickAccum>=s){let o=i.aiTickAccum;i.aiTickAccum=0,this._updateLogic(i,o,t)}this._updateAnimation(i,e,t)}}_updateLogic(e,t,i){if(Math.random()<t*1.4&&this._scanVisibleEnvironment(e),e.shutdownAmount>.05){e.speed=0;return}if(e.damaged){e.speed=0,e.sparkCooldown-=t,e.sparkCooldown<=0&&(e.sparkCooldown=.75+Math.random()*1.1,this.particles.emitSparks(e.pos.clone().setY(1.05),5,16747578,2.8));return}if(e.state==="act"){if(e.actTimer-=t,e.emergencyMode&&e.activeBehavior?.kind==="emergency_rush"){e.emergencyStabilizing=!0,e.speed=0,e.objective=`STABILIZING ${e.activeBehavior.failure.label}`;let s=e.activeBehavior.failure.pos;e.rotY+=(Math.atan2(s.x-e.pos.x,s.z-e.pos.z)-e.rotY)*Math.min(1,t*6),Math.random()<t*7&&this.particles.emitSparks(new R(s.x,1.15,s.z),3,Math.random()>.3?6484223:16756042,2.8);return}let n=e.activeBehavior?.junction;n&&Math.random()<t*6&&this.particles.emitSparks(n.sparkEm.pos,3,7923967,2.3),e.actTimer<=0&&e.activeBehavior?.kind==="repair_junction"&&n&&(this.callbacks.onRobotRepairJunction?.(e,n),this._recordAttempt(e,e.activeBehavior.behavior,!0,`Repaired ${n.label}`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:fe.REPAIR_MACHINE,objectId:null,objectKind:"junction",targetId:n.id,position:e.pos.clone(),success:!0}),e.activeBehavior=null,this._releaseClaims(e),e.behaviorCooldowns.set("repair_machine",this.time+6),e.state="idle",e.decisionTimer=e.maintenanceMode?.8:1.8),e.speed=0;return}if(e.state==="confused"){e.actTimer-=t,e.speed=0,e.actTimer<=0&&(this._releaseClaims(e),e.state="idle",e.decisionTimer=1.2);return}if(e.state==="move"||e.state==="wander"||e.state==="follow"){if(e.path.length===0){e.speed=0,e.state==="move"?this._executeArrival(e):(e.state="idle",e.decisionTimer=2+Math.random()*2);return}let n=e.path[0];if(n.doorId){let v=this.facility.doors.get(n.doorId);if(v&&!v.open&&Math.hypot(v.x-e.pos.x,v.z-e.pos.z)<2.8)if(!v.locked&&(e.hasLearned(fe.OPEN_DOOR)||e.type==="engineer"||e.type==="companion"||e.maintenanceMode))this.facility.setDoorOpen(v.id,!0),this.sound?.playDoor(!0),e.recordEpisode({kind:"action",actionType:fe.OPEN_DOOR,summary:`Opened ${v.label}`,success:!0});else{e.path=[],e.mood="confused",e.moodTimer=1.8,e.objective=v.locked?`${v.label} sealed (needs Keycard)`:`Blocked by ${v.label}`,e.state="confused",e.actTimer=1.3;return}}let s=n.x-e.pos.x,o=n.z-e.pos.z,a=Math.hypot(s,o),l=e.path.length===1?e.emergencyMode?2:1.15:.48;if(a<l){e.path.shift(),e.stuckDuration=0,e.path.length===0&&e.emergencyMode&&e.activeBehavior?.kind==="emergency_rush"&&(e.state="act",e.actTimer=999,e.emergencyStabilizing=!0,e.objective=`STABILIZING ${e.activeBehavior.failure.label}`,this.sound?.playRobotChirp(e.type,"alert",.75));return}let h=Math.atan2(s,o)-e.rotY;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;if(e.rotY+=Math.sign(h)*Math.min(Math.abs(h),e.archetype.turnSpeed*(e.emergencyMode?2:1.7)*t),e.yieldTimer>0){e.yieldTimer-=t,e.speed=0;return}let d=s/Math.max(.01,a),u=o/Math.max(.01,a);for(let v of this.robots){if(v.id===e.id||v.damaged)continue;let T=v.pos.x-e.pos.x,x=v.pos.z-e.pos.z,w=Math.hypot(T,x);if(w>.01&&w<1.35&&(T*d+x*u)/w>.65&&e.id<v.id){e.yieldTimer=.45,e.speed=0;return}}let f=Math.abs(h)>1.1?.35:Math.abs(h)>.55?.72:1,p=e.archetype.speed*e.getSpeedMultiplier()*f*(e.emergencyMode?1.38:e.heldPropId?.88:1),_=e.pos.x+d*p*t,m=e.pos.z+u*p*t,g=this.facility.resolveHorizontalCircle(_,.9,m,.46);e.pos.x=g.x,e.pos.z=g.z,e.speed=p,this._runStuckRecovery(e,t);return}e.speed=0,e.decisionTimer-=t,e.decisionTimer<=0&&(e.decisionTimer=e.maintenanceMode?1.4:2.5+Math.random()*1.8,this._chooseNextTask(e,i))}_updateAnimation(e,t,i){e.animPhase+=t*(e.speed>.2?6.8:2.1);let n=e.model;n.root.rotation.y=e.rotY;let s=null,o=1.4,a=null;e.observingActor&&e.hasLookTarget?(s=e.lookTarget.x,o=e.lookTarget.y,a=e.lookTarget.z):i&&e.pos.distanceTo(i)<8.5?(s=i.x,o=i.y+1.55,a=i.z):e.path.length>0&&(s=e.path[0].x,o=n.visorHeight,a=e.path[0].z);let l=0,c=0;if(s!==null){let f=Math.atan2(s-e.pos.x,a-e.pos.z)-e.rotY;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;l=Math.max(-.95,Math.min(.95,f));let p=Math.hypot(s-e.pos.x,a-e.pos.z);c=Math.max(-.35,Math.min(.35,-Math.atan2(o-n.visorHeight,Math.max(.5,p))))}e.state==="confused"&&(l=Math.sin(e.animPhase*1.4)*.55),e.headYaw+=(l-e.headYaw)*Math.min(1,t*5),e.headPitch+=(c-e.headPitch)*Math.min(1,t*4.5),n.head.rotation.y=e.headYaw,n.head.rotation.x=e.headPitch;let h=Math.min(1,e.speed/2.2);if(n.leftLeg&&n.rightLeg)n.leftLeg.rotation.x=Math.sin(e.animPhase)*.45*h,n.rightLeg.rotation.x=-Math.sin(e.animPhase)*.45*h,n.body.position.y=Math.abs(Math.sin(e.animPhase))*.055*h+Math.sin(this.time*1.8+e.pos.x)*.015;else if(n.hoverRing)n.body.position.y=Math.sin(this.time*3.1+e.pos.z)*.065+.04,n.hoverRing.rotation.z+=t*(1.2+h*3);else{for(let u of n.wheels)u.rotation.x+=t*e.speed*4.6;n.body.position.y=Math.sin(e.animPhase*2)*.014*h}if(n.leftArm&&n.rightArm&&(e.heldPropId?(n.leftArm.pivot.rotation.x+=(-1.15-n.leftArm.pivot.rotation.x)*t*8,n.rightArm.pivot.rotation.x+=(-1.15-n.rightArm.pivot.rotation.x)*t*8,n.leftArm.forePivot.rotation.x+=(-.35-n.leftArm.forePivot.rotation.x)*t*8,n.rightArm.forePivot.rotation.x+=(-.35-n.rightArm.forePivot.rotation.x)*t*8):e.state==="act"?(n.rightArm.pivot.rotation.x=-1.25+Math.sin(this.time*14)*.18,n.leftArm.pivot.rotation.x=-.6):e.mood==="learn"||e.mood==="happy"?(n.leftArm.pivot.rotation.x=-.7+Math.sin(this.time*9)*.35,n.rightArm.pivot.rotation.x=-.7-Math.sin(this.time*9)*.35):(n.leftArm.pivot.rotation.x=-Math.sin(e.animPhase)*.36*h,n.rightArm.pivot.rotation.x=Math.sin(e.animPhase)*.36*h,n.leftArm.forePivot.rotation.x=-.18,n.rightArm.forePivot.rotation.x=-.18)),n.radar&&(n.radar.rotation.y+=t*1.9),n.antenna&&(n.antenna.rotation.z=-.16+Math.sin(this.time*4.5+e.pos.x)*.06),e.heldPropId){let u=this.props.getProp(e.heldPropId);u&&(n.carryAnchor.getWorldPosition(this._tmpA),u.mesh.position.set(this._tmpA.x,this._tmpA.y-u.halfH*.5,this._tmpA.z),u.mesh.rotation.set(0,e.rotY,0))}if(e.shutdownAmount>.01||e.damaged){let u=e.damaged?.62:e.shutdownAmount;if(n.head.rotation.x+=(.58*u-n.head.rotation.x)*t*3.5,n.head.rotation.y+=(e.damaged?Math.sin(this.time*11)*.14:0-n.head.rotation.y)*t*5,n.body.position.y+=(-.08*u-n.body.position.y)*t*3,n.leftArm&&n.rightArm&&(n.leftArm.pivot.rotation.x+=(.28*u-n.leftArm.pivot.rotation.x)*t*3,n.rightArm.pivot.rotation.x+=(.28*u-n.rightArm.pivot.rotation.x)*t*3),e.damaged){let f=Math.sin(this.time*14)>0;n.statusMat.color.setHex(f?16741942:5579281),n.statusMat.emissive.setHex(f?16736808:2230276),n.statusMat.emissiveIntensity=f?2.2:.35,n.opticMat.emissiveIntensity=f?1.1:.2}else{let f=Math.max(0,1-u);n.statusMat.color.setHex(f>.3?13908024:2362123),n.statusMat.emissive.setHex(f>.3?13908024:1442820),n.statusMat.emissiveIntensity=1.4*f,n.opticMat.emissiveIntensity=2*f}return}let d=e.archetype.accent;if(e.emergencyMode?d=Math.sin(this.time*16)>0?16728642:16755268:e.statusFlashTimer>0?d=e.statusFlashColor:e.observingActor?d=14219519:e.maintenanceMode?d=5824692:e.mood==="confused"?d=14254647:e.state==="act"&&(d=6287615),n.statusMat.color.setHex(d),n.statusMat.emissive.setHex(d),n.statusMat.emissiveIntensity=1.6+Math.sin(this.time*(e.emergencyMode?14:e.observingActor?9:3.2))*.4,n.opticMat.emissiveIntensity=2.1,n.companionFace){e.blinkTimer-=t;let u=!1;e.blinkTimer<=0&&(u=e.blinkTimer>-.14,e.blinkTimer<=-.14&&(e.blinkTimer=2.6+Math.random()*2.5)),n.setFaceMood(e.mood,u,this.time)}}}});var Hu,pl,Gu=xt(()=>{Hu=[{id:"repair_atrium",kind:"repair",junctionId:"ATRIUM_JUNC",owner:"bot",assignedBot:"UNIT-E1",assignedName:"Gauge",reward:45,title:"Gauge [ENG]: Atrium Conduit Junction",detail:"Repair sparking junction on the Atrium west pillar (Wrench or Gauge)."},{id:"repair_corridor",kind:"repair",junctionId:"CORR_JUNC",owner:"bot",assignedBot:"UNIT-E1",assignedName:"Gauge",reward:50,title:"Gauge [ENG]: Spine Power Junction",detail:"Repair the Main Corridor junction to stabilize corridor voltage."},{id:"repair_storage",kind:"repair",junctionId:"STG_JUNC",owner:"coop",assignedBot:"UNIT-E1",assignedName:"Gauge",reward:45,title:"Fault: Storage Lift Junction",detail:"Repair Storage Bay north junction (Operator wrench or Engineer)."},{id:"repair_power",kind:"repair",junctionId:"PWR_JUNC",owner:"operator",assignedBot:null,assignedName:"Operator",reward:55,title:"Operator: Coolant Valve Panel",detail:"Check & repair the Reactor Hall west coolant junction."},{id:"salvage_crate",kind:"salvage",owner:"bot",assignedBot:"UNIT-W1",assignedName:"Mule",reward:35,title:"Mule [WORK]: Clear Cargo Crate",detail:"Haul an unstored cargo crate onto the Salvage Pad in Bay B."},{id:"salvage_crate_2",kind:"salvage",owner:"bot",assignedBot:"UNIT-W2",assignedName:"Fork",reward:35,title:"Fork [WORK]: Stage Salvage Crate",detail:"Move a spare crate into Storage Bay B drop pad."},{id:"power_socket",kind:"battery",owner:"coop",assignedBot:"UNIT-W1",assignedName:"Mule",reward:55,title:"Grid: Deliver Power Cell",detail:"Install a charged Power Cell into an offline Reactor or Relay socket."},{id:"cycle_door",kind:"door",owner:"bot",assignedBot:"UNIT-X1",assignedName:"Scout",reward:30,title:"Scout [EXPLORE]: Cycle Bulkhead",detail:"Operate any closed unlocked bulkhead panel to verify pneumatics."},{id:"terminal_diag",kind:"terminal",owner:"operator",assignedBot:null,assignedName:"Operator",reward:40,title:"Operator: Audit Terminal Logs",detail:"Access any facility computer terminal to refresh telemetry."},{id:"pylon_surge",kind:"security",owner:"bot",assignedBot:"UNIT-G1",assignedName:"Aegis",reward:65,title:"Aegis [GUARD]: Suppress Arc Pylon",detail:"Neutralize Arc Pylon #4 with ballast or the Security Console."}],pl=class{constructor(e,t,i={}){this.facility=e,this.props=t,this.cb=i,this.activeTasks=[],this.completedCount=0,this.spawnTimer=11,this.seq=1,this.hasExitedCryo=!1}reset(){this.activeTasks=[],this.completedCount=0,this.spawnTimer=11,this.seq=1,this.hasExitedCryo=!1}notifyExitedCryo(){this.hasExitedCryo||(this.hasExitedCryo=!0,this.spawnTimer=Math.min(this.spawnTimer,3.5))}serialize(){return{completedCount:this.completedCount,seq:this.seq,activeTasks:this.activeTasks.map(e=>({...e}))}}deserialize(e){if(e){this.completedCount=e.completedCount||0,this.seq=e.seq||1,this.activeTasks=Array.isArray(e.activeTasks)?e.activeTasks:[];for(let t of this.activeTasks)t.kind==="repair"&&t.junctionId&&this.facility.setJunctionDamaged(t.junctionId,!0)}}_canUseTemplate(e){if(this.activeTasks.some(t=>t.templateId===e.id))return!1;if(e.kind==="repair"){let t=this.facility.junctions.get(e.junctionId);return!(!t||t.damaged)}if(e.kind==="battery")return Array.from(this.facility.sockets.values()).some(t=>!t.powered);if(e.kind==="salvage"){let t=this.facility.salvagePad;return this.props.props.some(i=>i.kind==="crate"&&!i.socketedIn&&!i.heldBy&&(Math.abs(i.mesh.position.x-t.x)>2.2||Math.abs(i.mesh.position.z-t.z)>2))}return e.kind==="security"?this.facility.pylonActive:!0}spawnTask(e=null){if(this.activeTasks.length>=3)return null;let t=e?Hu.filter(s=>s.id===e&&this._canUseTemplate(s)):Hu.filter(s=>this._canUseTemplate(s));if(t.length===0)return null;let i=t[Math.floor(Math.random()*t.length)],n={uid:`TASK-${this.seq++}`,templateId:i.id,kind:i.kind,owner:i.owner,assignedBot:i.assignedBot||null,assignedName:i.assignedName||null,reward:i.reward||40,title:i.title,detail:i.detail,junctionId:i.junctionId||null,timeLeft:i.owner==="operator"?120:145,maxTime:i.owner==="operator"?120:145};return n.kind==="repair"&&n.junctionId&&this.facility.setJunctionDamaged(n.junctionId,!0),this.activeTasks.push(n),this.cb.onSpawn?.(n),n}completeByEvent(e,t={},i="Operator"){for(let n=this.activeTasks.length-1;n>=0;n--){let s=this.activeTasks[n];if(s.kind===e&&!(e==="repair"&&s.junctionId&&t.junctionId&&s.junctionId!==t.junctionId))return this.activeTasks.splice(n,1),this.completedCount+=1,this.cb.onComplete?.(s,i),s}return null}update(e){for(let t=this.activeTasks.length-1;t>=0;t--){let i=this.activeTasks[t];i.timeLeft-=e,i.timeLeft<=0&&(this.activeTasks.splice(t,1),this.cb.onExpire?.(i))}this.hasExitedCryo&&this.activeTasks.length<3&&(this.spawnTimer-=e,this.spawnTimer<=0&&(this.spawnTask(),this.spawnTimer=28+Math.random()*18))}}});var ml,Vu=xt(()=>{Xt();Hn();ml=class{constructor(e,t,i){this.camera=e,this.facility=t,this.sound=i,this.position=new R(0,0,22.8),this.velocity=new R,this.yaw=0,this.pitch=-.04,this.smoothYaw=0,this.smoothPitch=-.04,this.grounded=!0,this.coyoteTimer=0,this.bobPhase=0,this.landDip=0,this.keys=new Set,this.enabled=!1,this.locked=!1,this.health=100,this.maxHealth=100,this.hurtFlash=0,this.hasKeycard=!1,this.hasWrench=!1,this.heldPropId=null,this.mouseSensitivity=1,this.headBobEnabled=!0,this._forward=new R,this._right=new R,this._tmpQuat=new xi,this._euler=new Ai(0,0,0,"YXZ"),this._bindEvents()}_bindEvents(){window.addEventListener("keydown",e=>{this.keys.add(e.code),e.code==="Space"&&this.enabled&&e.preventDefault()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("mousemove",e=>{if(!this.enabled||!this.locked)return;let t=.0021*this.mouseSensitivity;this.yaw-=e.movementX*t,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-e.movementY*t))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement!==null})}reset(){this.position.set(0,0,22.8),this.velocity.set(0,0,0),this.yaw=0,this.pitch=-.04,this.smoothYaw=0,this.smoothPitch=-.04,this.health=100,this.hurtFlash=0,this.hasKeycard=!1,this.hasWrench=!1,this.heldPropId=null,this.keys.clear()}damage(e){this.health=Math.max(0,this.health-e),this.hurtFlash=1}getEyePosition(e=new R){return e.set(this.position.x,this.position.y+si.eyeHeight,this.position.z)}getLookDirection(e=new R){return this._euler.set(this.smoothPitch,this.smoothYaw,0,"YXZ"),e.set(0,0,-1).applyEuler(this._euler).normalize()}update(e){if(this.hurtFlash>0&&(this.hurtFlash=Math.max(0,this.hurtFlash-e*2.4)),this.enabled){this.health>0&&this.health<this.maxHealth&&this.hurtFlash<=0&&(this.health=Math.min(this.maxHealth,this.health+e*1.4));let a=0,l=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(a+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(a-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(l+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(l-=1);let c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=c?si.sprintSpeed:si.walkSpeed;this._forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this._right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));let d=this._forward.x*a+this._right.x*l,u=this._forward.z*a+this._right.z*l,f=Math.hypot(d,u),p=f>0?d/f*h:0,_=f>0?u/f*h:0,m=this.grounded?12.5:4.2;this.velocity.x+=(p-this.velocity.x)*Math.min(1,e*m),this.velocity.z+=(_-this.velocity.z)*Math.min(1,e*m),this.grounded?this.coyoteTimer=.12:this.coyoteTimer-=e,this.keys.has("Space")&&this.coyoteTimer>0&&(this.velocity.y=si.jumpVelocity,this.grounded=!1,this.coyoteTimer=0,this.sound?.playJump());let g=this.grounded,v=this.velocity.y;this.velocity.y-=si.gravity*e;let T=this.position.x+this.velocity.x*e,x=this.position.y+this.velocity.y*e,w=this.position.z+this.velocity.z*e,E=this.facility.getSurfaceHeight(T,w,this.position.y);x<=E?(!g&&v<-3.2&&(this.landDip=Math.min(.18,Math.abs(v)*.018),this.sound?.playLand(Math.min(1,Math.abs(v)/10))),x=E,this.velocity.y=0,this.grounded=!0):this.grounded=!1;let y=this.facility.resolveHorizontalCircle(T,x+.9,w,si.radius);this.position.set(y.x,x,y.z);let S=Math.hypot(this.velocity.x,this.velocity.z);this.grounded&&S>.7?(this.bobPhase+=e*(c?12.2:8.4),this.sound?.playFootstep(c)):this.bobPhase+=e*1.4,this.landDip*=Math.max(0,1-e*10)}let t=Math.min(1,e*24);this.smoothYaw+=(this.yaw-this.smoothYaw)*t,this.smoothPitch+=(this.pitch-this.smoothPitch)*t;let i=Math.hypot(this.velocity.x,this.velocity.z),n=this.headBobEnabled&&this.grounded&&i>.5?Math.min(1,i/5.2):0,s=Math.sin(this.bobPhase)*.048*n,o=Math.cos(this.bobPhase*.5)*.025*n;this.camera.position.set(this.position.x+Math.cos(this.smoothYaw)*o,this.position.y+si.eyeHeight+s-this.landDip,this.position.z-Math.sin(this.smoothYaw)*o),this._euler.set(this.smoothPitch,this.smoothYaw,0,"YXZ"),this._tmpQuat.setFromEuler(this._euler),this.camera.quaternion.copy(this._tmpQuat)}}});var gl,Wu=xt(()=>{Hn();gl=class{constructor(e){this.cb=e,this.root=document.getElementById("ui-root"),this.watchLayer=document.getElementById("watch-layer"),this.toastBox=document.getElementById("toast-container"),this.vignette=document.getElementById("vignette-overlay"),this.hurtOverlay=document.getElementById("hurt-overlay"),this.mainMenu=document.getElementById("main-menu"),this.pauseMenu=document.getElementById("pause-menu"),this.settingsMenu=document.getElementById("settings-menu"),this.inspectMenu=document.getElementById("inspect-menu"),this.commandBar=document.getElementById("command-bar"),this.logModal=document.getElementById("log-modal"),this.hud=document.getElementById("hud"),this.failureBanner=document.getElementById("failure-banner"),this.failTimerEl=document.getElementById("fail-timer"),this.failLocEl=document.getElementById("fail-location"),this.failTimeBar=document.getElementById("fail-time-bar"),this.failStabBar=document.getElementById("fail-stab-bar"),this.failBotsEl=document.getElementById("fail-bots"),this.failStabPctEl=document.getElementById("fail-stab-pct"),this.cutsceneLayer=document.getElementById("cutscene-layer"),this.overloadFlash=document.getElementById("overload-flash"),this.cutsceneStatic=document.getElementById("cutscene-static"),this.cutsceneCaption=document.getElementById("cutscene-caption"),this.collapseScreen=document.getElementById("collapse-screen"),this.healthFill=document.getElementById("health-fill"),this.healthVal=document.getElementById("health-val"),this.roomNameEl=document.getElementById("room-name"),this.powerValEl=document.getElementById("power-val"),this.crosshair=document.getElementById("crosshair"),this.promptBox=document.getElementById("interact-prompt"),this.promptText=document.getElementById("prompt-text"),this.promptSub=document.getElementById("prompt-sub"),this.objList=document.getElementById("objective-list"),this.taskList=document.getElementById("task-list"),this.tasksScore=document.getElementById("tasks-score"),this.cmdTargetLabel=document.getElementById("cmd-target-label"),this.cmdScopeUnit=document.getElementById("cmd-scope-unit"),this.cmdScopeAll=document.getElementById("cmd-scope-all"),this.cmdApplyAll=!1,this.cmdRobotId=null,this.invHeld=document.getElementById("inv-held"),this.invKey=document.getElementById("inv-key"),this.invWrench=document.getElementById("inv-wrench"),this.invKits=document.getElementById("inv-kits"),this.invCredits=document.getElementById("inv-credits"),this.invLogs=document.getElementById("inv-logs"),this.continueBtn=document.getElementById("btn-continue"),this.watchEls=new Map,this.inspectedRobotId=null,this.settingsReturnTo="main",this._bindButtons()}_bindButtons(){document.getElementById("btn-new-game").addEventListener("click",()=>this.cb.onNewGame?.()),document.getElementById("btn-continue").addEventListener("click",()=>this.cb.onContinue?.()),document.getElementById("btn-main-settings").addEventListener("click",()=>this.openSettings("main")),document.getElementById("btn-resume").addEventListener("click",()=>this.cb.onResume?.()),document.getElementById("btn-save").addEventListener("click",()=>this.cb.onSave?.()),document.getElementById("btn-load").addEventListener("click",()=>this.cb.onLoad?.()),document.getElementById("btn-pause-settings").addEventListener("click",()=>this.openSettings("pause")),document.getElementById("btn-sim-failure").addEventListener("click",()=>this.cb.onSimulateFailure?.()),document.getElementById("btn-sim-breakdown").addEventListener("click",()=>this.cb.onSimulateBreakdown?.()),document.getElementById("btn-restart").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("btn-upg-speed").addEventListener("click",()=>{this.inspectedRobotId&&this.cb.onUpgradeRobot?.(this.inspectedRobotId,"speed")}),document.getElementById("btn-upg-eff").addEventListener("click",()=>{this.inspectedRobotId&&this.cb.onUpgradeRobot?.(this.inspectedRobotId,"efficiency")}),document.getElementById("btn-buy-kit").addEventListener("click",()=>this.cb.onBuyRepairKit?.()),document.getElementById("btn-repair-unit").addEventListener("click",()=>{this.inspectedRobotId&&this.cb.onRepairRobot?.(this.inspectedRobotId)}),document.getElementById("btn-col-reboot").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("btn-col-load").addEventListener("click",()=>this.cb.onLoad?.()),document.getElementById("btn-col-main").addEventListener("click",()=>this.cb.onToMain?.()),document.getElementById("btn-to-main").addEventListener("click",()=>this.cb.onToMain?.()),document.getElementById("btn-settings-close").addEventListener("click",()=>this.closeSettings()),document.getElementById("btn-inspect-close").addEventListener("click",()=>this.cb.onCloseOverlay?.()),document.getElementById("btn-log-close").addEventListener("click",()=>this.cb.onCloseOverlay?.()),document.getElementById("btn-robot-reset-mem").addEventListener("click",()=>{this.inspectedRobotId&&this.cb.onResetRobotMemory?.(this.inspectedRobotId)}),document.querySelectorAll(".insp-cmd-btn").forEach(i=>{i.addEventListener("click",()=>{let n=i.dataset.cmd,s=document.getElementById("insp-cmd-all").checked,o={socketId:document.getElementById("insp-socket-sel").value||void 0,junctionId:document.getElementById("insp-junc-sel").value||void 0};this.cb.onIssueCommand?.(s?"ALL":this.inspectedRobotId,n,o)})}),document.getElementById("cmd-close").addEventListener("click",()=>this.cb.onCloseOverlay?.()),this.cmdScopeUnit.addEventListener("click",()=>{this.cmdApplyAll=!1,this._refreshCmdScopeButtons()}),this.cmdScopeAll.addEventListener("click",()=>{this.cmdApplyAll=!0,this._refreshCmdScopeButtons()}),document.querySelectorAll(".cmd-btn").forEach(i=>{i.addEventListener("click",()=>{let n=i.dataset.cmd;this.cb.onIssueCommand?.(this.cmdApplyAll?"ALL":this.cmdRobotId,n,{}),this.cb.onCloseOverlay?.()})});let e=(i,n,s)=>{let o=document.getElementById(i),a=document.getElementById(`${i}-val`);o.addEventListener("input",()=>{let l=Number(o.value);a.textContent=s(l),this.cb.onSettingChange?.(n,l)})};e("set-sens","mouseSensitivity",i=>`${i.toFixed(1)}\xD7`),e("set-fov","fov",i=>`${i}\xB0`),e("set-vol","volume",i=>`${Math.round(i*100)}%`);let t=(i,n)=>{let s=document.getElementById(i);s.addEventListener("change",()=>this.cb.onSettingChange?.(n,s.checked))};t("set-bob","headBob"),t("set-bloom","bloom"),t("set-vignette","vignette"),document.getElementById("set-quality").addEventListener("change",i=>{this.cb.onSettingChange?.("quality",i.target.value)})}applySettingsUI(e){document.getElementById("set-sens").value=e.mouseSensitivity,document.getElementById("set-sens-val").textContent=`${e.mouseSensitivity.toFixed(1)}\xD7`,document.getElementById("set-fov").value=e.fov,document.getElementById("set-fov-val").textContent=`${e.fov}\xB0`,document.getElementById("set-vol").value=e.volume,document.getElementById("set-vol-val").textContent=`${Math.round(e.volume*100)}%`,document.getElementById("set-bob").checked=!!e.headBob,document.getElementById("set-bloom").checked=!!e.bloom,document.getElementById("set-vignette").checked=!!e.vignette,document.getElementById("set-quality").value=e.quality||"high",this.vignette.style.opacity=e.vignette?"1":"0"}setMode(e,t=!1){this.continueBtn.classList.toggle("hidden",!t),this.mainMenu.classList.toggle("hidden",e!=="main"),this.pauseMenu.classList.toggle("hidden",e!=="pause"),this.inspectMenu.classList.toggle("hidden",e!=="inspect"),this.commandBar.classList.toggle("hidden",e!=="command"),this.logModal.classList.toggle("hidden",e!=="log"),this.hud.classList.toggle("hidden",e!=="play"),this.cutsceneLayer.classList.toggle("hidden",e!=="cutscene"),this.collapseScreen.classList.toggle("hidden",e!=="collapsed"),e!=="cutscene"&&(this.cutsceneLayer.classList.remove("bars-in"),this.overloadFlash.style.opacity="0",this.cutsceneStatic.style.opacity="0",this.cutsceneCaption.classList.add("hidden")),e!=="settings"&&this.settingsMenu.classList.add("hidden")}updateFailureBanner(e,t){if(!e){this.failureBanner.classList.add("hidden");return}this.failureBanner.classList.remove("hidden"),this.failTimerEl.textContent=`${Math.max(0,e.timeLeft).toFixed(1)}s`,this.failLocEl.textContent=`${e.label.toUpperCase()} \u2014 ${e.room.toUpperCase()}`,this.failTimeBar.style.width=`${Math.max(0,Math.min(100,e.timeLeft/e.maxTime*100))}%`;let i=Math.min(100,Math.round(e.progress));this.failStabBar.style.width=`${i}%`,this.failStabPctEl.textContent=`${i}% STABILIZED`;let n=t.damagedCount>0?` \xB7 ${t.damagedCount} OFFLINE`:"";this.failBotsEl.textContent=`${t.stabilizing}/${t.total} STABILIZING \xB7 ${t.enRoute} RUSHING${n}`}setCutsceneFX({barsIn:e=!0,flash:t=0,staticAlpha:i=0,caption:n=""}={}){this.cutsceneLayer.classList.toggle("bars-in",e),this.overloadFlash.style.opacity=`${Math.max(0,Math.min(1,t))}`,this.cutsceneStatic.style.opacity=`${Math.max(0,Math.min(.65,i))}`,n?(this.cutsceneCaption.textContent=n,this.cutsceneCaption.classList.remove("hidden")):this.cutsceneCaption.classList.add("hidden")}showCollapseScreen(e,t){document.getElementById("col-site").textContent=e.site,document.getElementById("col-bots").textContent=`${e.botsOnSite} / ${e.totalBots}`,document.getElementById("col-pct").textContent=`${e.progress}%`,document.getElementById("col-tasks").textContent=String(e.tasksCompleted),document.getElementById("col-final-line").textContent=e.quote,document.getElementById("btn-col-load").classList.toggle("hidden",!t)}openCommandBar(e){this.cmdRobotId=e.id,this.cmdRobotLabel=`${e.name.toUpperCase()} (${e.archetype.title})`,this.cmdApplyAll=!1,this._refreshCmdScopeButtons()}_refreshCmdScopeButtons(){this.cmdScopeUnit.classList.toggle("btn-primary",!this.cmdApplyAll),this.cmdScopeAll.classList.toggle("btn-primary",this.cmdApplyAll),this.cmdTargetLabel.textContent=this.cmdApplyAll?"TARGET: ALL 6 ROBOT UNITS":`TARGET: ${this.cmdRobotLabel||"NEAREST UNIT"}`}openSettings(e){this.settingsReturnTo=e,this.mainMenu.classList.add("hidden"),this.pauseMenu.classList.add("hidden"),this.settingsMenu.classList.remove("hidden")}closeSettings(){this.settingsMenu.classList.add("hidden"),this.settingsReturnTo==="main"?this.mainMenu.classList.remove("hidden"):this.pauseMenu.classList.remove("hidden")}updateHud(e){let t=Math.round(e.health);this.healthFill.style.width=`${t}%`,this.healthFill.classList.toggle("low",t<35),this.healthVal.textContent=`${t}`,this.hurtOverlay.style.opacity=`${Math.min(.65,e.hurtFlash*.65)}`,this.roomNameEl.textContent=e.roomName.toUpperCase();let i=Math.min(100,Math.round((e.powerLevel+(e.relayPowered?1:0))/4*100));this.powerValEl.textContent=`${i}%`,this.powerValEl.classList.toggle("online",e.powerLevel>0),this.invHeld.textContent=e.heldLabel?e.heldLabel:"EMPTY",this.invHeld.parentElement.classList.toggle("active",!!e.heldLabel),this.invKey.parentElement.classList.toggle("active",!!e.hasKeycard),this.invKey.textContent=e.hasKeycard?"LVL-3 KEY":"\u2014",this.invWrench.parentElement.classList.toggle("active",!!e.hasWrench),this.invWrench.textContent=e.hasWrench?"WRENCH":"\u2014",this.invKits.textContent=String(e.repairKits??0),this.invKits.parentElement.classList.toggle("active",(e.repairKits??0)>0),this.invCredits.textContent=`$${e.credits??0}`,this.invLogs.textContent=`${e.logsRead}/7`,e.prompt?(this.crosshair.classList.add("target"),this.promptBox.classList.remove("hidden"),this.promptText.textContent=e.prompt.primary,this.promptSub.textContent=e.prompt.secondary||"",this.promptSub.classList.toggle("hidden",!e.prompt.secondary)):(this.crosshair.classList.remove("target"),this.promptBox.classList.add("hidden")),this.objList.innerHTML="";for(let s of wu){let o=e.completedObjectives.has(s.id),a=document.createElement("div");a.className=`obj-item ${o?"done":""}`,a.innerHTML=`<span class="obj-dot"></span><div><div class="obj-title">${s.title}</div>${o?"":`<div class="obj-sub">${s.detail}</div>`}</div>`,this.objList.appendChild(a)}this.tasksScore.textContent=`${e.tasksCompleted||0} DONE`,this.taskList.innerHTML="";let n=e.activeTasks||[];if(n.length===0)this.taskList.innerHTML='<div class="empty-note" style="padding:2px 0;">All systems stable \u2014 awaiting next task...</div>';else for(let s of n){let o=Math.max(0,Math.ceil(s.timeLeft)),a=Math.floor(o/60),l=String(o%60).padStart(2,"0"),c=s.owner==="operator"?"OPERATOR":s.owner==="bot"?"BOT ORDER":"CO-OP",h=document.createElement("div");h.className="task-item",h.innerHTML=`
          <div class="task-head">
            <span class="task-badge ${s.owner}">${c}</span>
            <span class="task-time">${a}:${l}</span>
          </div>
          <div class="obj-title">${s.title}</div>
          <div class="obj-sub">${s.detail}</div>
        `,this.taskList.appendChild(h)}}updateWatchIndicators(e,t,i){let n=window.innerWidth,s=window.innerHeight;for(let o of e){let a=this.watchEls.get(o.id);a||(a=document.createElement("div"),a.className="watch-marker",a.innerHTML='<div class="watch-ring"></div><div class="watch-tag"></div>',this.watchLayer.appendChild(a),this.watchEls.set(o.id,a));let l=i.distanceTo(o.pos);if(!(o.damaged||o.observingActor&&l<24||o.mood==="learn"&&l<22||l<6.5)){a.style.opacity="0";continue}let h=o.pos.clone();if(h.y=o.model.visorHeight+.55,h.project(t),h.z>1||h.x<-1.05||h.x>1.05||h.y<-1.05||h.y>1.05){a.style.opacity="0";continue}let d=(h.x*.5+.5)*n,u=(-h.y*.5+.5)*s;a.style.transform=`translate(${d}px, ${u}px) translate(-50%, -100%)`,a.style.opacity="1";let f=a.querySelector(".watch-tag");a.classList.toggle("damaged",!!o.damaged),a.classList.toggle("watching",!o.damaged&&!!o.observingActor),a.classList.toggle("learned",!o.damaged&&o.mood==="learn"),o.damaged?f.textContent=`${o.name.toUpperCase()} \xB7 DAMAGED [REPAIR]`:o.mood==="learn"?f.textContent=`${o.name.toUpperCase()} \xB7 LEARNED`:o.observingActor?f.textContent=`${o.name.toUpperCase()} \xB7 WATCHING`:o.mood==="confused"?f.textContent=`${o.name.toUpperCase()} \xB7 CONFUSED?`:f.textContent=`${o.name.toUpperCase()} [${o.type.toUpperCase()}]`}}hideWatchIndicators(){for(let e of this.watchEls.values())e.style.opacity="0"}showToast(e,t="",i="cyan"){let n=document.createElement("div");for(n.className=`toast toast-${i}`,n.innerHTML=`<div class="toast-title">${e}</div>${t?`<div class="toast-detail">${t}</div>`:""}`,this.toastBox.prepend(n);this.toastBox.children.length>4;)this.toastBox.lastChild.remove();setTimeout(()=>n.classList.add("out"),4100),setTimeout(()=>n.remove(),4700)}openLog(e){document.getElementById("log-title").textContent=e.title,document.getElementById("log-meta").textContent=`${e.author}  \xB7  ${e.timestamp}`;let t=document.getElementById("log-body");t.innerHTML="";for(let i of e.body){let n=document.createElement("p");n.textContent=i,t.appendChild(n)}}renderRobotInspector(e,t,i={credits:0,repairKits:0}){this.inspectedRobotId=e.id;let n=document.getElementById("inspect-tabs");n.innerHTML="";for(let _ of t){let m=document.createElement("button");m.className=`tab-btn ${_.id===e.id?"active":""}`,m.innerHTML=`<span class="dot" style="background:${_.damaged?"#ff7636":_.archetype.accentHex}"></span>${_.name}${_.damaged?" !":""}`,m.addEventListener("click",()=>this.cb.onSelectInspectRobot?.(_.id)),n.appendChild(m)}let s=[0,50,85,130,190,0],o=[0,60,100,155,220,0];document.getElementById("insp-wallet").textContent=`$${i.credits} \xB7 ${i.repairKits} KITS`;let a=document.getElementById("btn-upg-speed"),l=document.getElementById("btn-upg-eff");if(document.getElementById("upg-speed-lv").textContent=`Lv ${e.speedLevel}/5`,document.getElementById("upg-speed-stat").textContent=`+${Math.round((e.getSpeedMultiplier()-1)*100)}% move & response speed`,e.speedLevel>=5)document.getElementById("upg-speed-cost").textContent="MAX",a.disabled=!0;else{let _=s[e.speedLevel];document.getElementById("upg-speed-cost").textContent=`$${_}`,a.disabled=i.credits<_}if(document.getElementById("upg-eff-lv").textContent=`Lv ${e.efficiencyLevel}/5`,document.getElementById("upg-eff-stat").textContent=`${e.getWorkSpeedMultiplier().toFixed(2)}\xD7 work \xB7 ${e.getCreditMultiplier().toFixed(2)}\xD7 $ earned`,e.efficiencyLevel>=5)document.getElementById("upg-eff-cost").textContent="MAX",l.disabled=!0;else{let _=o[e.efficiencyLevel];document.getElementById("upg-eff-cost").textContent=`$${_}`,l.disabled=i.credits<_}document.getElementById("btn-buy-kit").disabled=i.credits<35;let c=document.getElementById("btn-repair-unit");c.classList.toggle("hidden",!e.damaged),c.disabled=!e.damaged||i.repairKits<1,document.getElementById("insp-name").textContent=`${e.id} // ${e.name.toUpperCase()}`;let h=document.getElementById("insp-type");h.textContent=e.archetype.title,h.style.color=e.archetype.accentHex,h.style.borderColor=e.archetype.accentHex,document.getElementById("insp-desc").textContent=e.archetype.description,document.getElementById("insp-state").textContent=e.state.toUpperCase(),document.getElementById("insp-obj").textContent=e.objective,document.getElementById("insp-last").textContent=e.lastObserved||"None yet \u2014 perform an action in sight.",document.getElementById("insp-demos").textContent=String(e.totalDemonstrationsSeen);let d=e.getOverallProgress();document.getElementById("insp-prog-val").textContent=`${d}%`,document.getElementById("insp-prog-bar").style.width=`${d}%`;let u=document.getElementById("insp-behaviors");if(u.innerHTML="",e.learnedBehaviors.size===0)u.innerHTML=`<div class="empty-note">No behaviors recorded yet. Demonstrate pickups, doors, batteries, repairs, crates, or throws within ${e.name}'s line of sight.</div>`;else for(let _ of e.learnedBehaviors.values()){let m=document.createElement("div");m.className="beh-card";let g=(_.sequence||[_.actionType]).map(v=>Wi[v]||v).join(" \u2192 ");m.innerHTML=`
          <div class="beh-head">
            <strong>${_.label}</strong>
            <span class="beh-src">src: ${_.source}</span>
          </div>
          <div class="beh-seq">${g}</div>
          <div class="beh-stats">
            <span>CONF ${Math.round(_.confidence*100)}%</span>
            <span>MAST ${Math.round(_.mastery*100)}%</span>
            <span>OK ${_.successes} / FAIL ${_.failures}</span>
            <button class="mini-purge" data-act="${_.actionType}">FORGET</button>
          </div>
          <div class="mini-bar"><div style="width:${Math.round(_.mastery*100)}%"></div></div>
        `,m.querySelector(".mini-purge").addEventListener("click",()=>{this.cb.onForgetBehavior?.(e.id,_.actionType)}),u.appendChild(m)}let f=document.getElementById("insp-objects");if(f.innerHTML="",e.objectMemory.size===0)f.innerHTML='<div class="empty-note">No objects scanned yet.</div>';else for(let _ of Array.from(e.objectMemory.values()).slice(0,10)){let m=document.createElement("div");m.className="mem-row",m.innerHTML=`<span class="mem-kind">${_.kind.toUpperCase()}</span><span>${_.label}</span><span class="mem-room">${_.room}</span>`,f.appendChild(m)}let p=document.getElementById("insp-episodes");if(p.innerHTML="",e.episodicMemory.length===0)p.innerHTML='<div class="empty-note">Episodic log empty.</div>';else for(let _ of e.episodicMemory.slice(0,12)){let m=document.createElement("div");m.className=`ep-row ${_.success===!1?"fail":""}`,m.innerHTML=`<span class="ep-time">${_.timeStr||""}</span><span>${_.summary}</span>`,p.appendChild(m)}}}});function Yu(){try{let r=localStorage.getItem(Xu);if(!r)return{...Kc};let e=JSON.parse(r);return{...Kc,...e}}catch{return{...Kc}}}function qu(r){try{localStorage.setItem(Xu,JSON.stringify(r))}catch{}}function Li(){try{return!!localStorage.getItem(yl)}catch{return!1}}function $u(r){try{let e={version:1,savedAt:Date.now(),...r};return localStorage.setItem(yl,JSON.stringify(e)),!0}catch(e){return console.warn("MIMIC: Failed to save state:",e),!1}}function Ku(){try{let r=localStorage.getItem(yl);if(!r)return null;let e=JSON.parse(r);return!e||e.version!==1?null:e}catch(r){return console.warn("MIMIC: Failed to load saved state:",r),null}}function Zu(){try{localStorage.removeItem(yl)}catch{}}var yl,Xu,Kc,Ju=xt(()=>{yl="mimic_save_v1",Xu="mimic_settings_v1",Kc={mouseSensitivity:1,fov:72,headBob:!0,bloom:!0,volume:.65,quality:"high",vignette:!0}});var _l,ju=xt(()=>{Xt();pu();mu();_u();vu();Hn();Ru();Cu();Pu();Du();Ou();zu();Gu();Vu();Wu();Ju();_l=class{constructor(){this.canvas=document.getElementById("game-canvas"),this.settings=Yu(),this.mode="main",this.completedObjectives=new Set,this.logsRead=new Set,this.lastTime=performance.now(),this.autoSaveTimer=18,this.titleCamAngle=0,this.currentTarget=null,this.inspectedRobotId=null,this.credits=120,this.repairKits=2,this.breakdownTimer=50+Math.random()*22,this.activeFailure=null,this.nextFailureTimer=62,this.alarmTickAccum=0,this.secondTick=30,this.cutscene=null,this._raycaster=new Er,this._centerNDC=new ue(0,0),this._tmpVec=new R,this._tmpLook=new R,this._initThree(),this._initSystems(),this._bindInputs(),this.ui.applySettingsUI(this.settings),this.ui.setMode("main",Li()),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_initThree(){this.scene=new $s,this.scene.background=new Ge(vt.deepVoid),this.scene.fog=new qs(1120030,.024),this.camera=new Zt(this.settings.fov,window.innerWidth/window.innerHeight,.1,110),this.renderer=new ja({canvas:this.canvas,antialias:this.settings.quality!=="low",powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.settings.quality==="high"?1.75:1.15)),this.renderer.shadowMap.enabled=this.settings.quality!=="low",this.renderer.shadowMap.type=oa,this.renderer.toneMapping=Bn,this.renderer.toneMappingExposure=1.18;try{this.composer=new nl(this.renderer),this.renderPass=new sl(this.scene,this.camera),this.bloomPass=new Ps(new ue(window.innerWidth,window.innerHeight),.34,.48,.78),this.bloomPass.enabled=!!this.settings.bloom,this.outputPass=new rl,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass)}catch(e){console.warn("MIMIC: Post-processing fallback to direct renderer",e),this.composer=null}window.addEventListener("resize",()=>{let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer?.setSize(e,t)})}_initSystems(){this.mats=Au(),this.sound=new ol(this.settings.volume),this.particles=new al(this.scene),this.facility=new cl(this.scene,this.mats,this.particles),this.props=new hl(this.scene,this.mats,this.facility),this.player=new ml(this.camera,this.facility,this.sound),this.player.mouseSensitivity=this.settings.mouseSensitivity,this.player.headBobEnabled=this.settings.headBob,this.ai=new fl(this.scene,this.mats,this.facility,this.props,this.sound,this.particles,{onLearn:(e,t,i)=>{this.completedObjectives.add("teach_robot"),this.ui.showToast(i?`${e.name.toUpperCase()} SYNCED MEMORY`:`${e.name.toUpperCase()} LEARNED`,`${t.label} (${Math.round(t.confidence*100)}% confidence)${i?` \u2190 ${t.source}`:""}`,i?"blue":"cyan")},onAutonomousSuccess:(e,t,i)=>{this.completedObjectives.add("robot_assist");let n=Math.round(15*e.getCreditMultiplier());this.credits+=n,this.ui.showToast(`${e.name.toUpperCase()} ACTED AUTONOMOUSLY`,`${i} (+$${n})`,"green")},onRobotInsertBattery:(e,t,i)=>{this._seatBatteryInSocket(t,i,e.name)},onRobotRepairJunction:(e,t)=>{this._completeJunctionRepair(t.id,e.name)},onRobotStoreCrate:(e,t)=>{this._checkSalvagePad(t,e.name)}}),this.tasks=new pl(this.facility,this.props,{onSpawn:e=>{let t=e.owner==="operator"?"OPERATOR ORDER":e.owner==="bot"?"BOT ORDER":"WORK ORDER";if(this.ui.showToast(`${t}: ${e.title}`,e.detail,e.owner==="bot"?"green":"amber"),this.sound.playRobotChirp("engineer","curious",.55),e.assignedBot){let i=this.ai.byId.get(e.assignedBot);i&&!i.damaged&&!i.emergencyMode&&i.state==="idle"&&(i.decisionTimer=Math.min(i.decisionTimer,.5))}},onComplete:(e,t)=>{let i=this.ai.robots.find(o=>o.name===t),n=i?i.getCreditMultiplier():1,s=Math.round((e.reward||40)*n);this.credits+=s,this.ui.showToast("TASK COMPLETED",`${e.title} \u2014 ${t} (+$${s})`,"green"),this.sound.playBatteryInsert()},onExpire:e=>{this.ui.showToast("TASK EXPIRED",`${e.title} \u2014 cycling next check`,"amber")}}),this.ui=new gl({onNewGame:()=>this.startNewGame(),onContinue:()=>this.continueSavedGame(),onResume:()=>this.resumeGame(),onSave:()=>{this.saveProgress()&&this.ui.showToast("SYSTEM SAVED","Player state & all robot memories stored.","cyan")},onLoad:()=>{this.loadProgress()&&(this.ui.showToast("SYSTEM RESTORED","Loaded saved facility and robot memories.","cyan"),this.resumeGame())},onRestart:()=>this.startNewGame(),onToMain:()=>{this._clearCrisisState(),this.saveProgress(),this.mode="main",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("main",Li())},onCloseOverlay:()=>this.resumeGame(),onSelectInspectRobot:e=>{let t=this.ai.byId.get(e);t&&(this.inspectedRobotId=e,this.ui.renderRobotInspector(t,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}))},onForgetBehavior:(e,t)=>{let i=this.ai.byId.get(e);i&&(i.forgetBehavior(t),this.ui.renderRobotInspector(i,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}),this.ui.showToast(`${i.name.toUpperCase()} MEMORY UPDATED`,"Behavior erased for re-teaching.","amber"))},onResetRobotMemory:e=>{let t=this.ai.byId.get(e);t&&(t.resetMemory(),this.ui.renderRobotInspector(t,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}),this.ui.showToast(`${t.name.toUpperCase()} WIPED`,"Ready for fresh demonstrations.","amber"))},onUpgradeRobot:(e,t)=>this._upgradeRobot(e,t),onBuyRepairKit:()=>this._buyRepairKit(),onRepairRobot:e=>this._repairRobotWithKit(e),onIssueCommand:(e,t,i)=>this._dispatchCommand(e,t,i),onSimulateFailure:()=>{this.resumeGame(),this.triggerCriticalFailure()},onSimulateBreakdown:()=>{let e=this._getFocusedOrNearestRobot();e&&!e.damaged&&(this.ai.damageRobot(e.id,"Diagnostic fault test"),this.breakdownTimer=Math.max(45,this.breakdownTimer),this.ui.showToast(`${e.name.toUpperCase()} MALFUNCTIONED`,"Walk up & press [E] with a Repair Kit!","amber")),this.resumeGame()},onSettingChange:(e,t)=>this._applySetting(e,t)})}_applySetting(e,t){this.settings[e]=t,qu(this.settings),e==="mouseSensitivity"&&(this.player.mouseSensitivity=t),e==="fov"&&(this.camera.fov=t,this.camera.updateProjectionMatrix()),e==="headBob"&&(this.player.headBobEnabled=t),e==="volume"&&this.sound.setVolume(t),e==="bloom"&&this.bloomPass&&(this.bloomPass.enabled=!!t),e==="vignette"&&(this.ui.vignette.style.opacity=t?"1":"0"),e==="quality"&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t==="high"?1.75:t==="medium"?1.25:.9)),this.renderer.shadowMap.enabled=t!=="low")}_bindInputs(){window.addEventListener("keydown",e=>{if(e.code==="Escape"){this.mode==="play"?this.pauseGame():this.mode==="inspect"||this.mode==="log"||this.mode==="command"?this.resumeGame():this.mode==="pause"&&this.resumeGame();return}if(this.mode==="play")e.code==="KeyE"&&this._handleInteract(),(e.code==="KeyF"||e.code==="Tab")&&(e.preventDefault(),this._openRobotInspector()),e.code==="KeyC"&&(e.preventDefault(),this._openCommandBar()),e.code==="KeyQ"&&this._dropHeldProp();else if(this.mode==="inspect"&&(e.code==="KeyF"||e.code==="Tab"))e.preventDefault(),this.resumeGame();else if(this.mode==="command"){if(e.code==="KeyC"){e.preventDefault(),this.resumeGame();return}let t={Digit1:"insert_battery",Digit2:"store_crate",Digit3:"repair_junction",Digit4:"maintain",Digit5:"follow",Digit6:"defend_threat",Digit7:"scout",Digit8:"open_doors",Digit9:"stop"};t[e.code]&&(this._dispatchCommand(this.ui.cmdApplyAll?"ALL":this.ui.cmdRobotId,t[e.code],{}),this.resumeGame())}}),this.canvas.addEventListener("mousedown",e=>{if(this.mode==="play"){if(this.sound.unlock(),!this.player.locked){this._lockPointer();return}if(e.button===0)if(this.player.heldPropId){let t=this.props.getProp(this.player.heldPropId);this.currentTarget?.kind==="socket"&&t?.kind==="battery"?this._handleInteract():this.currentTarget?.kind==="repair_panel"?this._handleInteract():this._throwHeldProp()}else this._handleInteract();else e.button===2&&(this.player.heldPropId?this._dropHeldProp():this.currentTarget?.kind==="prop"&&this._handleInteract())}}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault())}_lockPointer(){try{this.canvas.requestPointerLock?.()}catch{}}_unlockPointer(){try{document.pointerLockElement&&document.exitPointerLock?.()}catch{}}startNewGame(){this.sound.unlock(),this.sound.playUiClick(),Zu(),this._resetWorldState(),this.resumeGame(),this.ui.showToast("PROJECT MIMIC","Demonstrate actions in front of robots to teach them.","cyan")}continueSavedGame(){this.sound.unlock(),this.sound.playUiClick(),this._resetWorldState(),this.loadProgress(),this.resumeGame(),this.ui.showToast("SESSION RESTORED","Robot memories & facility status loaded.","cyan")}_resetWorldState(){this.player.reset(),this.props.resetAll(),this.ai.resetAll(!0),this.tasks.reset(),this.completedObjectives.clear(),this.logsRead.clear(),this.credits=120,this.repairKits=2,this.breakdownTimer=50+Math.random()*22,this.activeFailure=null,this.nextFailureTimer=62,this.cutscene=null,this.facility.setEmergencyVisual(!1),this.facility.setBlackoutAmount(0),this.ai.clearEmergencyFailure(!1),this.ai.setShutdownAmount(0),this.sound.restoreAmbience(),this.ui.updateFailureBanner(null,null),this.facility.powerLevel=0,this.facility.relayRepaired=!1,this.facility.relayPowered=!1,this.facility.pylonActive=!0,this.facility.pylonHp=3,this.facility.salvageCount=0;for(let e of this.facility.junctions.values())this.facility.setJunctionDamaged(e.id,e.id==="RELAY_REPAIR");this.facility.arcPylon.sparkEm.active=!0,this.facility.arcPylon.capMat.color.setHex(13911622),this.facility.arcPylon.capMat.emissive.setHex(13911622),this.facility.elevator.y=0,this.facility.elevator.targetY=0,this.facility.elevator.group.position.y=0,this.facility.elevator.surface.y=0;for(let e of this.facility.sockets.values())e.powered=!1,e.batteryId=null,e.rimMat.color.setHex(14254647),e.rimMat.emissive.setHex(14254647);for(let e of this.facility.doors.values())e.open=!1,e.openAmount=0,e.locked=e.id==="DOOR_LAB",e.statusMat.color.setHex(e.locked?11025725:4507864),e.statusMat.emissive.setHex(e.locked?13188927:4507864);this.facility.refreshPowerVisuals(),this.sound.setReactorLevel(0)}pauseGame(){this.mode="pause",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("pause",Li())}resumeGame(){this.mode="play",this.player.enabled=!0,this.ui.setMode("play",Li()),this._lockPointer()}_openRobotInspector(e=null){let t=e;if(!t&&this.currentTarget?.kind==="robot"&&(t=this.currentTarget.robot.id),!t){let n=this.ai.robots[0],s=1/0;for(let o of this.ai.robots){let a=o.pos.distanceTo(this.player.position);a<s&&(s=a,n=o)}t=n.id}let i=this.ai.byId.get(t);i&&(this.inspectedRobotId=t,this.mode="inspect",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.renderRobotInspector(i,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}),this.ui.setMode("inspect",Li()),this.sound.playUiClick())}_getFocusedOrNearestRobot(){if(this.currentTarget?.kind==="robot")return this.currentTarget.robot;let e=this.ai.robots[0],t=1/0;for(let i of this.ai.robots){let n=i.pos.distanceTo(this.player.position);n<t&&(t=n,e=i)}return e}_openCommandBar(){let e=this._getFocusedOrNearestRobot();e&&(this.mode="command",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.openCommandBar(e),this.ui.setMode("command",Li()),this.sound.playUiClick())}_dispatchCommand(e,t,i={}){if(e==="ALL"){let n=this.ai.commandAll(t,i);this.ui.showToast(n.ok?"SQUAD ORDER ACCEPTED":"ORDER UNAVAILABLE",n.ok?`${n.count} unit(s) executing: ${t.replace("_"," ").toUpperCase()}`:"No matching target available right now.",n.ok?"green":"amber")}else{let n=this.ai.issueCommand(e,t,i);this.ui.showToast(n.ok?"ORDER ACCEPTED":"ORDER BLOCKED",n.msg,n.ok?"green":"amber")}if(this.mode==="inspect"&&this.inspectedRobotId){let n=this.ai.byId.get(this.inspectedRobotId);n&&this.ui.renderRobotInspector(n,this.ai.robots,{credits:this.credits,repairKits:this.repairKits})}this.sound.playUiClick()}_upgradeRobot(e,t){let i=this.ai.byId.get(e);if(!i)return;let n=[0,50,85,130,190,0],s=[0,60,100,155,220,0];if(t==="speed"){if(i.speedLevel>=5)return;let o=n[i.speedLevel];if(this.credits<o){this.sound.playDenied();return}this.credits-=o,i.speedLevel+=1,this.ui.showToast(`${i.name.toUpperCase()} UPGRADED`,`Speed Lv ${i.speedLevel}/5 (+${Math.round((i.getSpeedMultiplier()-1)*100)}%)`,"green")}else if(t==="efficiency"){if(i.efficiencyLevel>=5)return;let o=s[i.efficiencyLevel];if(this.credits<o){this.sound.playDenied();return}this.credits-=o,i.efficiencyLevel+=1,this.ui.showToast(`${i.name.toUpperCase()} UPGRADED`,`Efficiency Lv ${i.efficiencyLevel}/5 (${i.getWorkSpeedMultiplier().toFixed(2)}\xD7 work \xB7 ${i.getCreditMultiplier().toFixed(2)}\xD7 $)`,"green")}this.sound.playBatteryInsert(),this.ui.renderRobotInspector(i,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}),this.saveProgress()}_buyRepairKit(){if(this.credits<35){this.sound.playDenied(),this.ui.showToast("INSUFFICIENT CREDITS","Complete tasks or bot jobs to earn $35.","amber");return}if(this.credits-=35,this.repairKits+=1,this.sound.playPickup(),this.ui.showToast("REPAIR KIT PURCHASED",`Inventory: ${this.repairKits} Repair Kit(s).`,"cyan"),this.mode==="inspect"&&this.inspectedRobotId){let e=this.ai.byId.get(this.inspectedRobotId);e&&this.ui.renderRobotInspector(e,this.ai.robots,{credits:this.credits,repairKits:this.repairKits})}this.saveProgress()}_repairRobotWithKit(e){let t=this.ai.byId.get(e);if(!(!t||!t.damaged)){if(this.repairKits<1){this.sound.playDenied(),this.ui.showToast("NO REPAIR KIT","Buy a Repair Kit in [F] Terminal for $35!","amber");return}this.repairKits-=1,this.ai.repairRobot(t.id,"Operator"),this.credits+=20,this.ui.showToast(`${t.name.toUpperCase()} REPAIRED`,"Used 1 Repair Kit \xB7 Back online! (+$20 bonus)","green"),this.mode==="inspect"&&this.ui.renderRobotInspector(t,this.ai.robots,{credits:this.credits,repairKits:this.repairKits}),this.saveProgress()}}_raycastTarget(){this.camera.updateMatrixWorld(),this._raycaster.setFromCamera(this._centerNDC,this.camera),this._raycaster.far=si.interactRange+1;let e=null,t=5.2,i=this.player.getEyePosition(this._tmpVec),n=this.player.getLookDirection(this._tmpLook);for(let c of this.ai.robots){let h=new R(c.pos.x,c.model.visorHeight*.72,c.pos.z).sub(i),d=h.length();d>t||(h.normalize(),h.dot(n)>.94&&this.facility.hasLineOfSight(i,c.pos.clone().setY(1.2))&&(e=c,t=d))}let s=this.props.props.filter(c=>!c.heldBy&&!c.socketedIn).map(c=>c.mesh),o=this._raycaster.intersectObjects([...s,...this.facility.interactables],!0),a=null,l=1/0;for(let c of o){if(c.distance>si.interactRange+.5)continue;let h=c.object;for(;h;){if(h.userData?.propId){let d=this.props.getProp(h.userData.propId);if(d&&!d.heldBy&&!d.socketedIn){a={kind:"prop",prop:d,dist:c.distance},l=c.distance;break}}if(h.userData?.interact){let d=h.userData.interact;a={kind:d.type,interact:d,dist:c.distance},l=c.distance;break}h=h.parent}if(a)break}return a&&l<t+.35?a:e?{kind:"robot",robot:e,dist:t}:a}_buildPrompt(e){let t=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;if(!e)return t?{primary:`HOLDING: ${t.label}`,secondary:"[LMB] Throw  \xB7  [RMB / Q] Drop"}:null;if(e.kind==="prop"){let i=e.prop;return i.kind==="datapad"?{primary:`[E] Read ${i.label}`,secondary:"Story Datapad"}:i.kind==="keycard"?{primary:`[E] Collect ${i.label}`,secondary:"Unlocks Research Lab"}:i.kind==="wrench"?{primary:`[E] Take ${i.label}`,secondary:"Enables Machinery Repair"}:{primary:`[E / RMB] Pick up ${i.label}`,secondary:t?"Drops current item":"Teach robots by holding & moving"}}if(e.kind==="door_panel"){let i=this.facility.doors.get(e.interact.doorId);return i?.locked?{primary:this.player.hasKeycard?`[E] Unlock ${i.label}`:`${i.label} [KEYCARD REQUIRED]`,secondary:"Requires Level-3 Keycard (Storage Bay B)"}:{primary:`[E] ${i?.open?"Close":"Open"} ${i?.label||"Door"}`,secondary:"Nearby robots can learn this"}}if(e.kind==="socket"){let i=this.facility.sockets.get(e.interact.socketId);return i?.powered?{primary:`${i.label} [ONLINE]`,secondary:"Power Cell Active"}:t?.kind==="battery"?{primary:`[E / LMB] Insert ${t.label}`,secondary:`Energize ${i?.label}`}:{primary:`${i?.label} [EMPTY]`,secondary:"Bring a Charged Power Cell"}}if(e.kind==="repair_panel"){let i=this.facility.junctions.get(e.interact.panelId);return this.activeFailure&&this.activeFailure.junctionId===e.interact.panelId?{primary:`[E] EMERGENCY STABILIZE ${i?.label||"SYSTEM"}`,secondary:`${Math.round(this.activeFailure.progress)}% stabilized \xB7 ${this.activeFailure.timeLeft.toFixed(1)}s left!`}:!i||!i.damaged?{primary:`${e.interact.label} [ONLINE]`,secondary:"No faults detected"}:this.player.hasWrench||t?.kind==="wrench"?{primary:`[E] Repair ${i.label}`,secondary:"Demonstrates REPAIR to watching robots"}:{primary:`${i.label} [DAMAGED]`,secondary:"Needs Torque Wrench (or command a bot)"}}if(e.kind==="terminal")return e.interact.terminalId==="sec_console"?{primary:this.facility.pylonActive?"[E] Trigger Arc Suppression":"Arc Pylon #4 [NEUTRALIZED]",secondary:"Or throw crates at the pylon"}:{primary:`[E] Access ${e.interact.label}`,secondary:"Facility Archive Terminal"};if(e.kind==="elevator")return{primary:this.facility.powerLevel>0?"[E] Activate Freight Lift":"Freight Lift [NO POWER]",secondary:this.facility.powerLevel>0?"Upper Control Overlook":"Restore 1 Reactor Socket first"};if(e.kind==="robot"){let i=e.robot;return i.damaged?{primary:this.repairKits>0?`[E] Repair ${i.name} (1 Repair Kit)`:`${i.name} [DAMAGED \u2014 NO KITS]`,secondary:this.repairKits>0?"Unit offline until repaired":"Buy Repair Kit ($35) inside [F] Terminal"}:{primary:`[F] Inspect/Upgrade ${i.name} (${i.archetype.title})`,secondary:`[C] Command  \xB7  SPD Lv${i.speedLevel} \xB7 EFF Lv${i.efficiencyLevel}  \xB7  ${i.objective}`}}return null}_handleInteract(){let e=this.currentTarget;if(this.activeFailure&&Math.hypot(this.player.position.x-this.activeFailure.pos.x,this.player.position.z-this.activeFailure.pos.z)<4.2&&(!e||e.kind==="repair_panel"||e.kind==="socket")){let i=this.player.hasWrench?52:34;this.activeFailure.progress=Math.min(100,this.activeFailure.progress+i),this.particles.emitSparks(this.activeFailure.pos.clone().setY(1.2),18,6485503,3.8),this.sound.playRepairWrench(),this.ui.showToast("MANUAL SHUNT APPLIED",`${Math.round(this.activeFailure.progress)}% stabilized!`,"cyan"),this._broadcastPlayerAction(fe.REPAIR_MACHINE,null,this.activeFailure.id,"failure"),this.activeFailure.progress>=100&&this._resolveCriticalFailure(!0);return}if(e){if(e.kind==="robot"){e.robot.damaged?this._repairRobotWithKit(e.robot.id):this._openRobotInspector(e.robot.id);return}if(e.kind==="prop"){let t=e.prop;if(t.kind==="datapad"&&t.logId){this._openStoryLog(t.logId);return}if(t.kind==="keycard"){this.player.hasKeycard=!0,t.heldBy="inventory",t.mesh.visible=!1,this.sound.playPickup(),this.ui.showToast("KEYCARD ACQUIRED","Level-3 Research Lab access granted.","cyan"),this._broadcastPlayerAction(fe.PICK_UP,t,null);return}t.kind==="wrench"&&(this.player.hasWrench=!0,this.ui.showToast("TOOL ACQUIRED","Torque Wrench ready \u2014 repair damaged junctions.","cyan")),this.player.heldPropId&&this._dropHeldProp(),t.heldBy="player",t.lastMovedBy="player",t.vx=0,t.vy=0,t.vz=0,this.player.heldPropId=t.id,this.sound.playPickup(),this._broadcastPlayerAction(fe.PICK_UP,t,null);return}if(e.kind==="door_panel"){let t=this.facility.doors.get(e.interact.doorId);if(!t)return;if(t.locked){this.player.hasKeycard?(this.facility.unlockDoor(t.id),this.facility.setDoorOpen(t.id,!0),this.sound.playDoor(!0),this.ui.showToast("DOOR UNLOCKED",`${t.label} \u2014 Level-3 Keycard accepted`,"cyan"),this._broadcastPlayerAction(fe.OPEN_DOOR,null,t.id)):(this.sound.playDenied(),this.ui.showToast("ACCESS DENIED","Level-3 Keycard required (check Storage Bay B).","amber"));return}let i=!t.open;this.facility.setDoorOpen(t.id,i),this.sound.playDoor(i),this.tasks.completeByEvent("door",{doorId:t.id},"Operator"),this._broadcastPlayerAction(fe.OPEN_DOOR,null,t.id);return}if(e.kind==="socket"){let t=this.facility.sockets.get(e.interact.socketId);if(!t||t.powered)return;let i=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;i&&i.kind==="battery"&&i.charged?(this.player.heldPropId=null,i.heldBy=null,this._seatBatteryInSocket(i,t,"Operator"),this._broadcastPlayerAction(fe.INSERT_BATTERY,i,t.id,"socket")):(this.sound.playDenied(),this.ui.showToast("CELL REQUIRED","Carry a charged Power Cell here.","amber"));return}if(e.kind==="repair_panel"){let t=this.facility.junctions.get(e.interact.panelId);if(!t||!t.damaged)return;let i=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;this.player.hasWrench||i?.kind==="wrench"?(this._completeJunctionRepair(t.id,"Operator"),this._broadcastPlayerAction(fe.REPAIR_MACHINE,i,t.id,"junction")):(this.sound.playDenied(),this.ui.showToast("WRENCH REQUIRED","Find a Torque Wrench or command a bot to repair it.","amber"));return}if(e.kind==="terminal"){if(e.interact.terminalId==="sec_console"){this.facility.pylonActive&&(this.facility.damagePylon(3),this.sound.playPowerRestore(),this.ui.showToast("ARC PYLON #4 NEUTRALIZED","Security Bay stabilized.","green"),this.tasks.completeByEvent("security",{},"Operator"),this._broadcastPlayerAction(fe.DEFEND_THREAT,null,"ARC_PYLON","threat"));return}e.interact.logId&&(this._openStoryLog(e.interact.logId),this.tasks.completeByEvent("terminal",{},"Operator"),this._broadcastPlayerAction(fe.ACTIVATE_TERMINAL,null,e.interact.terminalId,"terminal"));return}if(e.kind==="elevator"){let t=this.facility.toggleElevator();t.ok?(this.sound.playDoor(t.goingUp),this.ui.showToast("FREIGHT LIFT",t.goingUp?"Ascending to Control Overlook...":"Descending to Reactor floor...","cyan")):(this.sound.playDenied(),this.ui.showToast("LIFT OFFLINE",t.reason,"amber"))}}}_seatBatteryInSocket(e,t,i){e.socketedIn=t.id,e.heldBy=null,e.vx=0,e.vy=0,e.vz=0,e.mesh.position.copy(t.anchorWorld),e.mesh.rotation.set(0,0,0),t.powered=!0,t.batteryId=e.id,t.rimMat.color.setHex(4518104),t.rimMat.emissive.setHex(4518104),this.particles.emitSparks(t.anchorWorld,18,6485503,3.6),t.id.startsWith("GEN_SOCK_")?(this.facility.powerLevel=["GEN_SOCK_1","GEN_SOCK_2","GEN_SOCK_3"].filter(n=>this.facility.sockets.get(n)?.powered).length,this.facility.powerLevel===1?(this.sound.playPowerRestore(),this.completedObjectives.add("restore_main"),this.ui.showToast("MAIN REACTOR ONLINE",`Freight Lift unlocked! Lab still requires Keycard. (${i})`,"cyan")):(this.sound.playBatteryInsert(),this.ui.showToast(`REACTOR ${this.facility.powerLevel}/3 ONLINE`,`Powered by ${i}`,"cyan")),this.sound.setReactorLevel(this.facility.powerLevel/3)):t.id==="RELAY_SOCK"&&(this.facility.relayPowered=!0,this.sound.playPowerRestore(),this.ui.showToast("AUXILIARY RELAY ENERGIZED",`East grid node active (${i})`,"cyan")),this.tasks.completeByEvent("battery",{socketId:t.id},i),this.facility.refreshPowerVisuals(),this.facility.powerLevel>=3&&this.facility.relayPowered&&this.facility.relayRepaired&&(this.completedObjectives.add("restore_full"),this.ui.showToast("FULL FACILITY POWER ACHIEVED","All reactor sockets and East Relay online!","green")),this.saveProgress()}_completeJunctionRepair(e,t){let i=this.facility.junctions.get(e);!i||!i.damaged||(this.facility.setJunctionDamaged(e,!1),this.particles.emitSparks(i.sparkEm.pos,16,7923967,3.4),this.sound.playRepairWrench(),this.ui.showToast("JUNCTION REPAIRED",`${i.label} restored by ${t}.`,"cyan"),this.tasks.completeByEvent("repair",{junctionId:e},t),this.facility.powerLevel>=3&&this.facility.relayPowered&&this.facility.relayRepaired&&this.completedObjectives.add("restore_full"),this.saveProgress())}_dropHeldProp(){if(!this.player.heldPropId)return;let e=this.props.getProp(this.player.heldPropId);if(this.player.heldPropId=null,!e)return;e.heldBy=null;let t=this.player.getLookDirection(this._tmpLook);e.vx=t.x*1.4,e.vy=.4,e.vz=t.z*1.4,e.grounded=!1,this.sound.playDrop(e.kind==="crate",.65);let i=this._checkSalvagePad(e);this._broadcastPlayerAction(i?fe.STORE_CRATE:fe.DROP,e,i?"SALVAGE_PAD":null)}_throwHeldProp(){if(!this.player.heldPropId)return;let e=this.props.getProp(this.player.heldPropId);if(this.player.heldPropId=null,!e)return;e.heldBy=null;let t=this.player.getLookDirection(this._tmpLook),i=si.throwForce*(e.kind==="crate"?.92:1.15);e.vx=t.x*i,e.vy=t.y*i+2.4,e.vz=t.z*i,e.spinX=4.6,e.spinY=2.4,e.grounded=!1,this.sound.playDrop(!0,.9),this._broadcastPlayerAction(fe.THROW,e,null)}_checkSalvagePad(e,t="Operator"){if(e.kind!=="crate")return!1;let i=this.facility.salvagePad,n=Math.abs(e.mesh.position.x-i.x)<i.w*.55&&Math.abs(e.mesh.position.z-i.z)<i.d*.55;return n&&!e.storedInPad&&(e.storedInPad=!0,this.facility.salvageCount+=1,i.mat.emissive.setHex(4518104),i.mat.emissiveIntensity=.75,this.tasks.completeByEvent("salvage",{propId:e.id},t),this.ui.showToast("CARGO STORED",`${e.label} logged on Salvage Pad (${this.facility.salvageCount}).`,"cyan")),n}_openStoryLog(e){let t=Tu[e];t&&(this.logsRead.add(e),e==="lab_terminal"&&(this.completedObjectives.add("discover_truth"),this.ui.showToast("TRUTH DISCOVERED","Project MIMIC archive decrypted!","green")),this.ui.openLog(t),this.mode="log",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("log",Li()),this.sound.playUiClick())}_broadcastPlayerAction(e,t,i,n=null){this.ai.broadcastAction({actorId:"player",actorKind:"player",actorLabel:"Operator",actionType:e,objectId:t?t.id:null,objectKind:t?t.kind:null,objectLabel:t?t.label:null,targetId:i,targetKind:n,position:this.player.getEyePosition(new R),success:!0})}saveProgress(){return $u({player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch,health:this.player.health,hasKeycard:this.player.hasKeycard,hasWrench:this.player.hasWrench,credits:this.credits,repairKits:this.repairKits},world:{powerLevel:this.facility.powerLevel,relayRepaired:this.facility.relayRepaired,relayPowered:this.facility.relayPowered,pylonActive:this.facility.pylonActive,pylonHp:this.facility.pylonHp,salvageCount:this.facility.salvageCount,sockets:Array.from(this.facility.sockets.values()).map(e=>({id:e.id,powered:e.powered,batteryId:e.batteryId})),junctions:Array.from(this.facility.junctions.values()).map(e=>({id:e.id,damaged:e.damaged})),doors:Array.from(this.facility.doors.values()).map(e=>({id:e.id,locked:e.locked,open:e.open})),completedObjectives:Array.from(this.completedObjectives),logsRead:Array.from(this.logsRead)},tasks:this.tasks.serialize(),props:this.props.props.map(e=>({id:e.id,x:e.mesh.position.x,y:e.mesh.position.y,z:e.mesh.position.z,socketedIn:e.socketedIn,storedInPad:e.storedInPad,visible:e.mesh.visible})),robots:this.ai.serializeAll()})}_clearCrisisState(){this.activeFailure=null,this.cutscene=null,this.facility.setEmergencyVisual(!1),this.facility.setBlackoutAmount(0),this.ai.clearEmergencyFailure(!1),this.ai.setShutdownAmount(0),this.sound.restoreAmbience(),this.ui.updateFailureBanner(null,null)}loadProgress(){let e=Ku();if(!e)return!1;this._clearCrisisState();try{if(e.player&&(this.player.position.set(e.player.x,e.player.y,e.player.z),this.player.yaw=e.player.yaw||0,this.player.pitch=e.player.pitch||0,this.player.health=e.player.health??100,this.player.hasKeycard=!!e.player.hasKeycard,this.player.hasWrench=!!e.player.hasWrench,this.credits=typeof e.player.credits=="number"?e.player.credits:120,this.repairKits=typeof e.player.repairKits=="number"?e.player.repairKits:2),e.world){this.facility.powerLevel=e.world.powerLevel||0,this.facility.relayRepaired=!!e.world.relayRepaired,this.facility.relayPowered=!!e.world.relayPowered,this.facility.pylonActive=e.world.pylonActive!==!1,this.facility.pylonHp=e.world.pylonHp??3,this.facility.salvageCount=e.world.salvageCount||0;for(let t of e.world.junctions||[])this.facility.setJunctionDamaged(t.id,t.damaged);e.world.relayRepaired&&this.facility.setJunctionDamaged("RELAY_REPAIR",!1),this.facility.pylonActive||(this.facility.arcPylon.sparkEm.active=!1,this.facility.arcPylon.capMat.color.setHex(4507864),this.facility.arcPylon.capMat.emissive.setHex(4507864));for(let t of e.world.doors||[]){let i=this.facility.doors.get(t.id);i&&(t.id==="DOOR_LAB"&&!this.player.hasKeycard?(i.locked=!0,i.open=!1,i.openAmount=0):(i.locked=t.locked,i.open=t.open,i.openAmount=t.open?1:0),i.statusMat.color.setHex(i.locked?11025725:4507864),i.statusMat.emissive.setHex(i.locked?13188927:4507864))}e.tasks&&this.tasks.deserialize(e.tasks);for(let t of e.world.sockets||[]){let i=this.facility.sockets.get(t.id);i&&(i.powered=t.powered,i.batteryId=t.batteryId,i.rimMat.color.setHex(t.powered?4518104:14254647),i.rimMat.emissive.setHex(t.powered?4518104:14254647))}this.completedObjectives=new Set(e.world.completedObjectives||[]),this.logsRead=new Set(e.world.logsRead||[]),this.facility.refreshPowerVisuals(),this.sound.setReactorLevel(this.facility.powerLevel/3)}for(let t of e.props||[]){let i=this.props.getProp(t.id);i&&(i.mesh.position.set(t.x,t.y,t.z),i.socketedIn=t.socketedIn||null,i.storedInPad=!!t.storedInPad,i.mesh.visible=t.visible!==!1)}return this.ai.deserializeAll(e.robots),!0}catch(t){return console.warn("MIMIC: Failed to apply saved state:",t),!1}}_loop(e){requestAnimationFrame(this._loop);let t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));if(this.lastTime=e,this.mode==="main"){this.titleCamAngle+=t*.11;let i=Math.sin(this.titleCamAngle)*5.8,n=8.4+Math.cos(this.titleCamAngle*.7)*1.4;this.camera.position.set(i,2.7,n),this.camera.lookAt(0,1.85,-3.5),this.facility.update(t,null,null),this.ai.update(t,null),this.particles.update(t)}else if(this.mode==="play"){if(this.player.update(t),this.player.heldPropId){let s=this.props.getProp(this.player.heldPropId);if(s){let o=this.player.getEyePosition(this._tmpVec),a=this.player.getLookDirection(this._tmpLook),l=o.x+a.x*si.carryDistance,c=o.y+a.y*si.carryDistance-.34,h=o.z+a.z*si.carryDistance;s.mesh.position.lerp(new R(l,c,h),Math.min(1,t*16)),s.mesh.rotation.y+=(this.player.smoothYaw-s.mesh.rotation.y)*Math.min(1,t*10)}}let i=this.facility.getRoomAt(this.player.position.x,this.player.position.z);if(i.id!=="cryo"&&(this.completedObjectives.add("exit_cryo"),this.tasks.notifyExitedCryo()),i.id==="lab"&&(!this.player.hasKeycard||this.facility.doors.get("DOOR_LAB")?.locked)&&(this.player.position.set(-22,0,-8.2),this.sound.playDenied(),this.ui.showToast("ACCESS DENIED","Research Lab requires the Level-3 Keycard.","amber")),this.facility.update(t,this.player.position,this.player),this.tasks.update(t),this._updateCriticalFailure(t),this.completedObjectives.has("exit_cryo")&&!this.activeFailure&&(this.breakdownTimer-=t,this.breakdownTimer<=0)){let s=this.ai.triggerRandomBreakdown();s&&this.ui.showToast(`${s.robot.name.toUpperCase()} MALFUNCTIONED!`,`${s.reason} \u2014 Repair with a Repair Kit [E] so it can work again!`,"amber"),this.breakdownTimer=45+Math.random()*35}this.props.update(t,this.sound,this.player.position,(s,o)=>{if(this.facility.pylonActive&&o>3.5&&s.mesh.position.distanceTo(this.facility.arcPylon.pos)<1.95){let l=this.facility.damagePylon(1);if(this.sound.playDrop(!0,1),s.vx*=-.4,s.vz*=-.4,l){let c=s.lastMovedBy&&this.ai.byId.get(s.lastMovedBy)?.name||"Operator";this.tasks.completeByEvent("security",{},c),this.ui.showToast("ARC PYLON #4 NEUTRALIZED",`Disabled with ${s.label} (${c})!`,"green")}else this.ui.showToast("ARC PYLON HIT",`${this.facility.pylonHp} hit(s) remaining`,"amber");s.lastMovedBy==="player"&&this._broadcastPlayerAction(fe.DEFEND_THREAT,s,"ARC_PYLON","threat")}}),this.facility.pylonActive&&this.player.position.distanceTo(this.facility.arcPylon.pos)<4.5&&this.facility.arcPylon.pulseTimer<.08&&(this.player.damage(14),this.sound.playSpark(.95),this.ui.showToast("EMP DISCHARGE","Throw crates or use Suppression Console!","amber")),this.ai.update(t,this.player.position),this.particles.update(t,this.sound,this.player.position),this.currentTarget=this._raycastTarget();let n=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;this.ui.updateHud({health:this.player.health,hurtFlash:this.player.hurtFlash,roomName:i.name,powerLevel:this.facility.powerLevel,relayPowered:this.facility.relayPowered,heldLabel:n?n.label:null,hasKeycard:this.player.hasKeycard,hasWrench:this.player.hasWrench,credits:this.credits,repairKits:this.repairKits,logsRead:this.logsRead.size,prompt:this._buildPrompt(this.currentTarget),completedObjectives:this.completedObjectives,activeTasks:this.tasks.activeTasks,tasksCompleted:this.tasks.completedCount}),this.ui.updateWatchIndicators(this.ai.robots,this.camera,this.player.position),this.autoSaveTimer-=t,this.autoSaveTimer<=0&&(this.autoSaveTimer=20,this.saveProgress())}else this.mode==="cutscene"&&this.cutscene?this._updateCutscene(t):this.particles.update(t*.4);this.composer&&this.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera)}triggerCriticalFailure(e=null){if(this.activeFailure||this.mode==="cutscene"||this.mode==="collapsed")return!1;let t=[{id:"atrium_collapse",label:"Atrium Grid Collapse",room:"Central Atrium",junctionId:"ATRIUM_JUNC",pos:new R(-9.35,1.1,7.5),standX:-7.5,standZ:7.5},{id:"spine_overload",label:"Spine Conduit Overload",room:"Main Spine Corridor",junctionId:"CORR_JUNC",pos:new R(-12.6,1.1,-9.35),standX:-12.6,standZ:-7.2},{id:"relay_cascade",label:"Relay Cascade Failure",room:"Auxiliary Relay Room",junctionId:"RELAY_REPAIR",pos:new R(25.2,1.1,6.2),standX:23,standZ:6.2},{id:"reactor_runaway",label:"Reactor Thermal Runaway",room:"Reactor Power Hall",junctionId:"PWR_JUNC",pos:new R(-11.35,1.1,-19.2),standX:-9.4,standZ:-19.2}],i=e?t.find(n=>n.id===e)||t[0]:t[Math.floor(Math.random()*t.length)];return this.activeFailure={...i,timeLeft:30,maxTime:30,progress:0},this.secondTick=30,this.alarmTickAccum=0,i.junctionId&&this.facility.setJunctionDamaged(i.junctionId,!0),this.facility.setEmergencyVisual(!0,i.pos,0),this.ai.triggerEmergencyFailure(this.activeFailure),this.sound.playAlarmPulse(!1),this.ui.showToast("CRITICAL SYSTEM FAILURE!",`${i.label} \u2014 30 seconds! Every bot is rushing to stabilize it!`,"amber"),!0}_updateCriticalFailure(e){if(!this.activeFailure){this.completedObjectives.has("exit_cryo")&&(this.nextFailureTimer-=e,this.nextFailureTimer<=0&&(this.triggerCriticalFailure(),this.nextFailureTimer=95+Math.random()*25)),this.ui.updateFailureBanner(null,null);return}let t=this.activeFailure;t.timeLeft-=e;let i=Math.max(0,Math.min(1,1-t.timeLeft/t.maxTime));this.facility.setEmergencyVisual(!0,t.pos,i);let n=this.ai.getEmergencyStats();n.totalEffWeight>0&&(t.progress=Math.min(100,t.progress+n.totalEffWeight*9.5*e)),Math.random()<e*(3+i*7)&&this.particles.emitSparks(t.pos,4,i>.66?16728642:16755268,3.8),this.alarmTickAccum-=e,this.alarmTickAccum<=0&&(this.alarmTickAccum=i>.66?1.15:2.2,this.sound.playAlarmPulse(i>.66));let s=Math.ceil(t.timeLeft);s<this.secondTick&&s<=10&&s>0&&(this.secondTick=s,this.sound.playCountdownTick(s<=5)),this.ui.updateFailureBanner(t,n),t.progress>=100?this._resolveCriticalFailure(!0):t.timeLeft<=0&&this._resolveCriticalFailure(!1)}_resolveCriticalFailure(e){let t=this.activeFailure;if(!t)return;let i=this.ai.getEmergencyStats();if(this.ui.updateFailureBanner(null,null),e){this.activeFailure=null,t.junctionId&&this.facility.setJunctionDamaged(t.junctionId,!1),this.facility.setEmergencyVisual(!1),this.ai.clearEmergencyFailure(!0),this.sound.playPowerRestore(),this.particles.emitSparks(t.pos,28,5824692,4.8);let o=i.names.length>0?i.names.join(", "):"Operator";this.credits+=80,this.ui.showToast("CRISIS AVERTED!",`${t.label} stabilized by ${o}! (+$80)`,"green"),this.nextFailureTimer=95+Math.random()*25,this.saveProgress();return}this.activeFailure=null,this.mode="cutscene",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.sound.playSystemCollapse();let s=({atrium_collapse:new R(-3.8,2.45,6.4),spine_overload:new R(-7.6,2.3,-6.8),relay_cascade:new R(19,2.45,5),reactor_runaway:new R(-5.6,2.85,-14.8)}[t.id]||new R(t.standX,2.5,t.standZ)).clone();this.cutscene={t:0,failure:t,stats:i,camStart:s,lookTarget:t.pos.clone().setY(1.2),sparkTimer:0,ended:!1},this.ui.setMode("cutscene",Li()),this.ui.setCutsceneFX({barsIn:!0,flash:.92,staticAlpha:.08,caption:"GRID OVERLOAD DETECTED \u2014 CONTAINMENT LOST"}),this.particles.emitSparks(t.pos,42,16734776,6.2)}_updateCutscene(e){let t=this.cutscene;t.t+=e;let i=t.t<2.2?(1-t.t/2.2)*.28:.015,n=Math.min(2.2,t.t*.34),s=new R().subVectors(t.camStart,t.lookTarget).normalize(),o=t.camStart.clone().addScaledVector(s,n),a=this.facility.resolveHorizontalCircle(o.x,1.8,o.z,.55);if(this.camera.position.set(a.x+(Math.random()-.5)*i,o.y+Math.sin(t.t*.7)*.12+(Math.random()-.5)*i,a.z+(Math.random()-.5)*i),this.camera.lookAt(t.lookTarget),t.t<1.8){let l=Math.max(0,.92-t.t*.65);this.ui.setCutsceneFX({barsIn:!0,flash:l,staticAlpha:.08,caption:"GRID OVERLOAD DETECTED \u2014 CONTAINMENT LOST"}),t.sparkTimer-=e,t.sparkTimer<=0&&(t.sparkTimer=.14,this.particles.emitSparks(t.failure.pos,16,Math.random()>.4?16733496:16760149,5.2))}else if(t.t<4.4){let l=(t.t-1.8)/2.6;this.facility.setBlackoutAmount(l),this.ai.setShutdownAmount(l),this.ui.setCutsceneFX({barsIn:!0,flash:0,staticAlpha:.12+l*.22,caption:"CASCADING BLACKOUT \u2014 ALL UNITS OFFLINE"}),Math.random()<e*2.5&&this.particles.emitSparks(t.failure.pos,6,16734778,2.5)}else if(t.t<6.4)this.facility.setBlackoutAmount(1),this.ai.setShutdownAmount(1),this.ui.setCutsceneFX({barsIn:!0,flash:0,staticAlpha:.26,caption:'ECHO: "...power lost... waiting for reboot..."'});else if(!t.ended){t.ended=!0,this.mode="collapsed";let l=t.stats.stabilizing>0?`"${t.stats.names[0]}: stabilization reached ${Math.round(t.failure.progress)}% \u2014 almost held it..."`:'"Echo: power lost before any unit could reach the core..."';this.ui.showCollapseScreen({site:t.failure.label.toUpperCase(),botsOnSite:t.stats.stabilizing,totalBots:t.stats.total,progress:Math.round(t.failure.progress),tasksCompleted:this.tasks.completedCount,quote:l},Li()),this.ui.setMode("collapsed",Li())}this.facility.update(e,null,null),this.ai.update(e,null),this.particles.update(e)}}});var p_=rf(()=>{ju();window.addEventListener("DOMContentLoaded",()=>{try{window.__MIMIC__=new _l}catch(r){console.error("MIMIC fatal initialization error:",r);let e=document.getElementById("error-banner");e&&(e.classList.remove("hidden"),e.textContent=`WebGL initialization error: ${r.message}`)}})});p_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=game.bundle.js.map
