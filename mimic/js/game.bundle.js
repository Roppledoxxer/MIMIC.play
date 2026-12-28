(()=>{var Et=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(i){throw t=[i],i}};var Qu=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ef(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vd(){let s=Gs("canvas");return s.style.display="block",s}function Ec(...s){let e="THREE."+s.shift();ss?ss("log",e,...s):console.log(e,...s)}function Md(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ye(...s){s=Md(s);let e="THREE."+s.shift();if(ss)ss("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function We(...s){s=Md(s);let e="THREE."+s.shift();if(ss)ss("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function mi(...s){let e=s.join(" ");e in sh||(sh[e]=!0,Ye(...s))}function Sd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ms(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function sf(s,e){return(s%e+e)%e}function vl(s,e,t){return(1-t)*s+t*e}function Wa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function of(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function af(){let s={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ci?Hs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ks]:{primaries:e,whitePoint:i,transfer:Hs,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function El(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}function Rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Ol(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){wn.fromArray(s,r);let a=n.x*Math.abs(wn.x)+n.y*Math.abs(wn.y)+n.z*Math.abs(wn.z),l=e.dot(wn),c=t.dot(wn),h=i.dot(wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function bf(s,e,t,i,n,r,o,a){let l;if(e.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,e.side===mn,a),l===null)return null;ho.copy(a),ho.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:s}}function uo(s,e,t,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,no),s.getVertexAttribute("position",l,so),s.getVertexAttribute("position",c,ro);let h=bf(s,e,t,i,no,so,ro,Mh);if(h){let d=new C;Ys.getBarycoord(Mh,no,so,ro,d),n&&(s.getVertexAttribute("uv",a,oo),s.getVertexAttribute("uv",l,ao),s.getVertexAttribute("uv",c,lo),h.uv=new ue().addScaledVector(oo,d.x).addScaledVector(ao,d.y).addScaledVector(lo,d.z)),r&&(s.getVertexAttribute("uv1",a,oo),s.getVertexAttribute("uv1",l,ao),s.getVertexAttribute("uv1",c,lo),h.uv1=new ue().addScaledVector(oo,d.x).addScaledVector(ao,d.y).addScaledVector(lo,d.z)),o&&(s.getVertexAttribute("normal",a,yh),s.getVertexAttribute("normal",l,xh),s.getVertexAttribute("normal",c,vh),h.normal=new C().addScaledVector(yh,d.x).addScaledVector(xh,d.y).addScaledVector(vh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};Ys.getNormal(no,so,ro,u.normal),h.face=u,h.barycoord=d}return h}function wh(s,e,t,i,n,r,o){let a=Zl.distanceSqToPoint(s);if(a<t){let l=new C;Zl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Tc(){let s=0,e=0,t=0,i=0;function n(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,n(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+i*a}}}function Ch(s,e,t,i,n){let r=(i-e)*.5,o=(n-t)*.5,a=s*s,l=s*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*s+t}function Af(s,e){let t=1-s;return t*t*e}function Rf(s,e){return 2*(1-s)*s*e}function Cf(s,e){return s*s*e}function Fs(s,e,t,i){return Af(s,e)+Rf(s,t)+Cf(s,i)}function If(s,e){let t=1-s;return t*t*t*e}function Pf(s,e){let t=1-s;return 3*t*t*s*e}function Lf(s,e){return 3*(1-s)*s*s*e}function Df(s,e){return s*s*s*e}function Bs(s,e,t,i,n){return If(s,e)+Pf(s,t)+Lf(s,i)+Df(s,n)}function Nf(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Td(s,0,n,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zf(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,d=l;for(let u=t;u<n;u+=t){let f=s[u],m=s[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return lr(r,o,t,a,l,c,0),o}function Td(s,e,t,i,n){let r;if(n===Zf(s,e,t,i)>0)for(let o=e;o<t;o+=i)r=Ih(o/i|0,s[o],s[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Ih(o/i|0,s[o],s[o+1],r);return r&&fs(r,r.next)&&(hr(r),r=r.next),r}function Ln(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(fs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function lr(s,e,t,i,n,r,o){if(!s)return;!o&&r&&Wf(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Of(s,i,n,r):Uf(s)){e.push(l.i,s.i,c.i),hr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ff(Ln(s),e),lr(s,e,t,i,n,r,2)):o===2&&Bf(s,e,t,i,n,r):lr(Ln(s),e,t,i,n,r,1);break}}}function Uf(s){let e=s.prev,t=s,i=s.next;if(Tt(e,t,i)>=0)return!1;let n=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(n,r,o),d=Math.min(a,l,c),u=Math.max(n,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Os(n,a,r,l,o,c,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Of(s,e,t,i){let n=s.prev,r=s,o=s.next;if(Tt(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),y=Math.max(a,l,c),p=Math.max(h,d,u),g=Jl(f,m,e,t,i),v=Jl(y,p,e,t,i),T=s.prevZ,x=s.nextZ;for(;T&&T.z>=g&&x&&x.z<=v;){if(T.x>=f&&T.x<=y&&T.y>=m&&T.y<=p&&T!==n&&T!==o&&Os(a,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=y&&x.y>=m&&x.y<=p&&x!==n&&x!==o&&Os(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=m&&T.y<=p&&T!==n&&T!==o&&Os(a,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=y&&x.y>=m&&x.y<=p&&x!==n&&x!==o&&Os(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ff(s,e){let t=s;do{let i=t.prev,n=t.next.next;!fs(i,n)&&Ad(i,t,t.next,n)&&cr(i,n)&&cr(n,i)&&(e.push(i.i,t.i,n.i),hr(t),hr(t.next),t=s=n),t=t.next}while(t!==s);return Ln(t)}function Bf(s,e,t,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qf(o,a)){let l=Rd(o,a);o=Ln(o,o.next),l=Ln(l,l.next),lr(o,e,t,i,n,r,0),lr(l,e,t,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function zf(s,e,t,i){let n=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:s.length,c=Td(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Yf(c))}n.sort(kf);for(let r=0;r<n.length;r++)t=Hf(n[r],t);return t}function kf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function Hf(s,e){let t=Gf(s,e);if(!t)return e;let i=Rd(t,s);return Ln(i,i.next),Ln(t,t.next)}function Gf(s,e){let t=e,i=s.x,n=s.y,r=-1/0,o;if(fs(s,t))return t;do{if(fs(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let d=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wd(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let d=Math.abs(n-t.y)/(i-t.x);cr(t,s)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Vf(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Vf(s,e){return Tt(s.prev,s,e.prev)<0&&Tt(e.next,s,s.next)<0}function Wf(s,e,t,i){let n=s;do n.z===0&&(n.z=Jl(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Xf(n)}function Xf(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,t*=2}while(e>1);return s}function Jl(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Yf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wd(s,e,t,i,n,r,o,a){return(n-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(n-o)*(i-a)}function Os(s,e,t,i,n,r,o,a){return!(s===o&&e===a)&&wd(s,e,t,i,n,r,o,a)}function qf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$f(s,e)&&(cr(s,e)&&cr(e,s)&&Kf(s,e)&&(Tt(s.prev,s,e.prev)||Tt(s,e.prev,e))||fs(s,e)&&Tt(s.prev,s,s.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function fs(s,e){return s.x===e.x&&s.y===e.y}function Ad(s,e,t,i){let n=yo(Tt(s,e,t)),r=yo(Tt(s,e,i)),o=yo(Tt(t,i,s)),a=yo(Tt(t,i,e));return!!(n!==r&&o!==a||n===0&&_o(s,t,e)||r===0&&_o(s,i,e)||o===0&&_o(t,s,i)||a===0&&_o(t,e,i))}function _o(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yo(s){return s>0?1:s<0?-1:0}function $f(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function cr(s,e){return Tt(s.prev,s,s.next)<0?Tt(s,e,s.next)>=0&&Tt(s,s.prev,e)>=0:Tt(s,e,s.prev)<0||Tt(s,s.next,e)<0}function Kf(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function Rd(s,e){let t=jl(s.i,s.x,s.y),i=jl(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ih(s,e,t,i){let n=jl(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zf(s,e,t,i){let n=0;for(let r=e,o=t-i;r<t;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function Ph(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Lh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function jf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Bn(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Dh(n))n.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Dh(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let i=Bn(s[t]);for(let n in i)e[n]=i[n]}return e}function Dh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Qf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function wc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}function jn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Cd(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function ip(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function np(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=Cd(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let l=ip(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Nh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Uh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}function sp(){this._document.hidden===!1&&this.reset()}function Hh(s,e){return s.distance-e.distance}function nc(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)nc(r[o],e,t,!0)}}function Cc(s,e,t,i){let n=fp(i);switch(t){case _c:return s*e;case ca:return s*e/n.components*n.byteLength;case ha:return s*e/n.components*n.byteLength;case _n:return s*e*2/n.components*n.byteLength;case da:return s*e*2/n.components*n.byteLength;case yc:return s*e*3/n.components*n.byteLength;case Ri:return s*e*4/n.components*n.byteLength;case ua:return s*e*4/n.components*n.byteLength;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(s,16)*Math.max(e,8)/4;case fa:case ma:return Math.max(s,8)*Math.max(e,8)/2;case _a:case ya:case va:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xa:case Ur:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Ba:case za:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ka:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Or:case Ga:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(s){switch(s){case si:case fc:return{byteLength:1,components:1};case vs:case pc:case Wt:return{byteLength:2,components:1};case aa:case la:return{byteLength:2,components:4};case Ai:case oa:case di:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Gh,rc,Vh,Sr,sa,ys,mn,ii,_i,Qi,xs,Bi,oc,ac,Wh,Nn,Xh,Yh,qh,$h,Kh,Zh,Jh,jh,lc,cc,Qh,ed,td,id,nd,sd,rd,od,ad,To,wo,Ao,is,Ro,Co,Io,Po,hc,ld,cd,zi,Er,br,Tr,Un,wr,Ar,Rr,dc,en,gn,Cr,Ir,In,Di,Lo,wt,ra,uc,Qt,hd,On,si,fc,pc,vs,oa,Ai,di,Wt,aa,la,Fn,mc,gc,_c,yc,Ri,Ni,ki,ca,ha,_n,da,ua,Pr,Lr,Dr,Nr,fa,pa,ma,ga,_a,ya,xa,va,Ma,Ur,Sa,Ea,ba,Ta,wa,Aa,Ra,Ca,Ia,Pa,La,Da,Na,Ua,Oa,Fa,Ba,za,ka,Ha,Or,Ga,zs,Do,Eo,Yl,ql,$l,Kl,dd,Va,ud,Ci,Ot,ks,Hs,pt,bo,fd,pd,md,gd,xc,_d,yd,vc,Mc,xd,Sc,pi,ns,tf,sh,ss,Ed,Ui,$t,xl,No,ue,gi,C,Ml,rh,Je,Sl,oh,ah,at,Hn,Uo,lf,rs,cf,bl,ei,Mt,Oo,Ft,Vs,Fo,gt,Gn,vi,hf,df,on,Yr,ai,lh,ch,Ti,os,uf,hh,Vn,Wi,qr,Is,ff,pf,dh,uh,fh,ph,mf,Wn,Tl,wl,Al,Bt,lt,gf,as,bd,Mi,bn,Ge,Kt,Ws,Xs,Si,Xi,Cl,Yi,Xn,Yn,mh,Il,Pl,Ll,Dl,Nl,Ul,Ys,Oi,qi,Ei,$r,qn,$n,Kn,an,ln,Tn,Ps,Kr,Zr,wn,_f,Nt,Jr,yf,Vt,qs,$s,dt,xf,Ls,Fl,Zi,vf,fi,Bl,Zn,li,Ds,Pi,jr,Qr,Ct,zl,Mf,Sf,bi,Ef,Ji,$i,kl,eo,to,ls,Fi,gh,An,io,_h,no,so,ro,yh,xh,vh,oo,ao,lo,Hl,co,Mh,ho,U,Ks,Zs,Jn,Sh,fo,Eh,Tf,Ns,Us,cs,Rn,wf,po,hn,bh,Bo,dn,Th,Zl,mo,go,Pn,Js,wi,ji,js,Qs,Ie,er,qe,tr,zo,ci,hs,ko,Ah,Rh,Gl,Vl,Wl,ds,ir,Ho,nr,Go,sr,rr,or,Vo,Wo,ar,us,Ql,Cn,dr,Jf,ur,ti,It,Pt,fr,tn,ep,tp,Gt,ps,Ke,ms,Xo,Yo,un,qo,$o,Ko,Zo,hi,fn,Jo,jo,Qo,pr,pn,ea,ta,Id,ia,gs,mr,Xl,Oh,Fh,gr,vo,Mo,Li,_r,cn,Bh,zh,Zt,ec,yr,Dn,tc,xr,Qn,es,_s,na,vr,Ac,rp,Rc,op,ap,lp,cp,hp,dp,up,So,ic,bt,dy,kh,Mr,sc,Ic=Et(()=>{Gh=0,rc=1,Vh=2,Sr=1,sa=2,ys=3,mn=0,ii=1,_i=2,Qi=0,xs=1,Bi=2,oc=3,ac=4,Wh=5,Nn=100,Xh=101,Yh=102,qh=103,$h=104,Kh=200,Zh=201,Jh=202,jh=203,lc=204,cc=205,Qh=206,ed=207,td=208,id=209,nd=210,sd=211,rd=212,od=213,ad=214,To=0,wo=1,Ao=2,is=3,Ro=4,Co=5,Io=6,Po=7,hc=0,ld=1,cd=2,zi=0,Er=1,br=2,Tr=3,Un=4,wr=5,Ar=6,Rr=7,dc=300,en=301,gn=302,Cr=303,Ir=304,In=1e3,Di=1001,Lo=1002,wt=1003,ra=1004,uc=1005,Qt=1006,hd=1007,On=1008,si=1009,fc=1010,pc=1011,vs=1012,oa=1013,Ai=1014,di=1015,Wt=1016,aa=1017,la=1018,Fn=1020,mc=35902,gc=35899,_c=1021,yc=1022,Ri=1023,Ni=1026,ki=1027,ca=1028,ha=1029,_n=1030,da=1031,ua=1033,Pr=33776,Lr=33777,Dr=33778,Nr=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,ya=37492,xa=37496,va=37488,Ma=37489,Ur=37490,Sa=37491,Ea=37808,ba=37809,Ta=37810,wa=37811,Aa=37812,Ra=37813,Ca=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Na=37819,Ua=37820,Oa=37821,Fa=36492,Ba=36494,za=36495,ka=36283,Ha=36284,Or=36285,Ga=36286,zs=2300,Do=2301,Eo=2302,Yl=2303,ql=2400,$l=2401,Kl=2402,dd=3200,Va=0,ud=1,Ci="",Ot="srgb",ks="srgb-linear",Hs="linear",pt="srgb",bo=7680,fd=519,pd=512,md=513,gd=514,xc=515,_d=516,yd=517,vc=518,Mc=519,xd=35044,Sc="300 es",pi=2e3,ns=2001;tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tf.Float16Array=Float16Array);sh={},ss=null;Ed={[To]:To,[Ao]:Io,[Ro]:Ro,[is]:Co,[wo]:wo,[Io]:Ao,[Po]:Po,[Co]:is},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xl=Math.PI/180,No=180/Math.PI;ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*y;p<0&&(u=-u,f=-f,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+y*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),u=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-r*n),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new C,rh=new gi,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c)}set(e,t,i,n,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],y=n[0],p=n[3],g=n[6],v=n[1],T=n[4],x=n[7],w=n[2],b=n[5],_=n[8];return r[0]=o*y+a*v+l*w,r[3]=o*p+a*T+l*b,r[6]=o*g+a*x+l*_,r[1]=c*y+h*v+d*w,r[4]=c*p+h*T+d*b,r[7]=c*g+h*x+d*_,r[2]=u*y+f*v+m*w,r[5]=u*p+f*T+m*b,r[8]=u*g+f*x+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(n*c-h*i)*y,e[2]=(a*i-n*o)*y,e[3]=u*y,e[4]=(h*t-n*l)*y,e[5]=(n*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new Je,oh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at=af();Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hn===void 0&&(Hn=Gs("canvas")),Hn.width=e.width,Hn.height=e.height;let n=Hn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Hn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lf=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(El(n[o].image)):r.push(El(n[o]))}else r=El(n);i.url=r}return t||(e.images[this.uuid]=i),i}};cf=0,bl=new C,ei=class s extends Ui{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Di,n=Di,r=Qt,o=On,a=Ri,l=si,c=s.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ms(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=dc;ei.DEFAULT_ANISOTROPY=1;Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(f+1)/2,w=(g+1)/2,b=(h+u)/4,_=(d+y)/4,S=(m+p)/4;return T>x&&T>w?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=b/i,r=_/i):x>w?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=b/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=_/r,n=S/r),this.set(i,n,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ei({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Oo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vs=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fo=class extends ei{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,o,a,l,c,h,d,u,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c,h,d,u,f,m,y,p)}set(e,t,i,n,r,o,a,l,c,h,d,u,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Gn.setFromMatrixColumn(e,0).length(),r=1/Gn.setFromMatrixColumn(e,1).length(),o=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;t[0]=u+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,df)}lookAt(e,t,i){let n=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),on.crossVectors(i,ai),on.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),on.crossVectors(i,ai)),on.normalize(),Yr.crossVectors(ai,on),n[0]=on.x,n[4]=Yr.x,n[8]=ai.x,n[1]=on.y,n[5]=Yr.y,n[9]=ai.y,n[2]=on.z,n[6]=Yr.z,n[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],y=i[6],p=i[10],g=i[14],v=i[3],T=i[7],x=i[11],w=i[15],b=n[0],_=n[4],S=n[8],P=n[12],R=n[1],L=n[5],B=n[9],D=n[13],z=n[2],k=n[6],K=n[10],G=n[14],ne=n[3],H=n[7],$=n[11],j=n[15];return r[0]=o*b+a*R+l*z+c*ne,r[4]=o*_+a*L+l*k+c*H,r[8]=o*S+a*B+l*K+c*$,r[12]=o*P+a*D+l*G+c*j,r[1]=h*b+d*R+u*z+f*ne,r[5]=h*_+d*L+u*k+f*H,r[9]=h*S+d*B+u*K+f*$,r[13]=h*P+d*D+u*G+f*j,r[2]=m*b+y*R+p*z+g*ne,r[6]=m*_+y*L+p*k+g*H,r[10]=m*S+y*B+p*K+g*$,r[14]=m*P+y*D+p*G+g*j,r[3]=v*b+T*R+x*z+w*ne,r[7]=v*_+T*L+x*k+w*H,r[11]=v*S+T*B+x*K+w*$,r[15]=v*P+T*D+x*G+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15],v=l*f-c*u,T=a*f-c*d,x=a*u-l*d,w=o*f-c*h,b=o*u-l*h,_=o*d-a*h;return t*(y*v-p*T+g*x)-i*(m*v-p*w+g*b)+n*(m*T-y*w+g*_)-r*(m*x-y*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],v=t*a-i*o,T=t*l-n*o,x=t*c-r*o,w=i*l-n*a,b=i*c-r*a,_=n*c-r*l,S=h*y-d*m,P=h*p-u*m,R=h*g-f*m,L=d*p-u*y,B=d*g-f*y,D=u*g-f*p,z=v*D-T*B+x*L+w*R-b*P+_*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*D-l*B+c*L)*k,e[1]=(n*B-i*D-r*L)*k,e[2]=(y*_-p*b+g*w)*k,e[3]=(u*b-d*_-f*w)*k,e[4]=(l*R-o*D-c*P)*k,e[5]=(t*D-n*R+r*P)*k,e[6]=(p*x-m*_-g*T)*k,e[7]=(h*_-u*x+f*T)*k,e[8]=(o*B-a*R+c*S)*k,e[9]=(i*R-t*B-r*S)*k,e[10]=(m*b-y*x+g*v)*k,e[11]=(d*x-h*b-f*v)*k,e[12]=(a*P-o*L-l*S)*k,e[13]=(t*L-i*P+n*S)*k,e[14]=(y*T-m*w-p*v)*k,e[15]=(h*w-d*T+u*v)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,y=o*h,p=o*d,g=a*d,v=l*c,T=l*h,x=l*d,w=i.x,b=i.y,_=i.z;return n[0]=(1-(y+g))*w,n[1]=(f+x)*w,n[2]=(m-T)*w,n[3]=0,n[4]=(f-x)*b,n[5]=(1-(u+g))*b,n[6]=(p+v)*b,n[7]=0,n[8]=(m+T)*_,n[9]=(p-v)*_,n[10]=(1-(u+y))*_,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Gn.set(n[0],n[1],n[2]).length(),a=Gn.set(n[4],n[5],n[6]).length(),l=Gn.set(n[8],n[9],n[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ns)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=pi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===pi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ns)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gn=new C,vi=new gt,hf=new C(0,0,0),df=new C(1,1,1),on=new C,Yr=new C,ai=new C,lh=new gt,ch=new gi,Ti=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,hh=new C,Vn=new gi,Wi=new gt,qr=new C,Is=new C,ff=new C,pf=new gi,dh=new C(1,0,0),uh=new C(0,1,0),fh=new C(0,0,1),ph={type:"added"},mf={type:"removed"},Wn={type:"childadded",child:null},Tl={type:"childremoved",child:null},wl=!0,Al=!0,Bt=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Ti,i=new gi,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new gt},normalMatrix:{value:new Je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=Al,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qr.copy(e):qr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Is,qr,this.up):Wi.lookAt(qr,Is,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Vn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mf),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al=e}};Bt.DEFAULT_UP=new C(0,1,0);lt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},bn={h:0,s:0,l:0};Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=at.workingColorSpace){if(e=sf(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return at.colorSpaceToWorking(this,n),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return at.workingToColorSpace(Kt.copy(this),e),Math.round(nt(Kt.r*255,0,255))*65536+Math.round(nt(Kt.g*255,0,255))*256+Math.round(nt(Kt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,n=Kt.g,r=Kt.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ot){at.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,n=Kt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(bn),Mi.s===0&&(Mi.h=bn.h),bn.s===0&&(bn.h=Mi.h);let i=vl(Mi.h,bn.h,t),n=vl(Mi.s,bn.s,t),r=vl(Mi.l,bn.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ge;Ge.NAMES=bd;Ws=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Xs=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new C,Xi=new C,Cl=new C,Yi=new C,Xn=new C,Yn=new C,mh=new C,Il=new C,Pl=new C,Ll=new C,Dl=new Mt,Nl=new Mt,Ul=new Mt,Ys=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Si.subVectors(e,t),n.cross(Si);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Si.subVectors(n,t),Xi.subVectors(i,t),Cl.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(Xi),l=Si.dot(Cl),c=Xi.dot(Xi),h=Xi.dot(Cl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,n,r,o,a,l){return this.getBarycoord(e,t,i,n,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,i,n,r,o){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),Ul.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(e,t,i,n){return Si.subVectors(i,t),Xi.subVectors(e,t),Si.cross(Xi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Si.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;Xn.subVectors(n,i),Yn.subVectors(r,i),Il.subVectors(e,i);let l=Xn.dot(Il),c=Yn.dot(Il);if(l<=0&&c<=0)return t.copy(i);Pl.subVectors(e,n);let h=Xn.dot(Pl),d=Yn.dot(Pl);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Xn,o);Ll.subVectors(e,r);let f=Xn.dot(Ll),m=Yn.dot(Ll);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Yn,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return mh.subVectors(r,n),a=(d-h)/(d-h+(f-m)),t.copy(n).addScaledVector(mh,a);let g=1/(p+y+u);return o=y*g,a=u*g,t.copy(i).addScaledVector(Xn,o).addScaledVector(Yn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ps),Kr.subVectors(this.max,Ps),qn.subVectors(e.a,Ps),$n.subVectors(e.b,Ps),Kn.subVectors(e.c,Ps),!Ol(_f,qn,$n,Kn,Kr)))return!1;an.subVectors($n,qn),ln.subVectors(Kn,$n),Tn.subVectors(qn,Kn);let t=[0,-an.z,an.y,0,-ln.z,ln.y,0,-Tn.z,Tn.y,an.z,0,-an.x,ln.z,0,-ln.x,Tn.z,0,-Tn.x,-an.y,an.x,0,-ln.y,ln.x,0,-Tn.y,Tn.x,0];return Ol(t,qn,$n,Kn,Kr)?(Zr.crossVectors(an,ln),t=[Zr.x,Zr.y,Zr.z],Ol(t,qn,$n,Kn,Kr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new C,new C,new C,new C,new C,new C,new C,new C],Ei=new C,$r=new Oi,qn=new C,$n=new C,Kn=new C,an=new C,ln=new C,Tn=new C,Ps=new C,Kr=new C,Zr=new C,wn=new C,_f=[1,0,0,0,1,0,0,0,1];Nt=new C,Jr=new ue,yf=0,Vt=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}},qs=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},$s=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},dt=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xf=new Oi,Ls=new C,Fl=new C,Zi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xf.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ls,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(Fl)),this.expandByPoint(Ls.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vf=0,fi=new gt,Bl=new Bt,Zn=new C,li=new Oi,Ds=new Oi,Pi=new C,jr=new C,Qr=new C,Ct=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ef(e)?$s:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,li.min),Qr.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(jr.addVectors(li.min,Ds.min),Qr.addVectors(li.max,Ds.max),li.expandByPoint(jr),li.expandByPoint(Qr)):(li.expandByPoint(Ds.min),li.expandByPoint(Ds.max))}li.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)Pi.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Pi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(Zn.fromBufferAttribute(e,c),Pi.add(Zn)),n=Math.max(n,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;let h=new C,d=new C,u=new C,f=new ue,m=new ue,y=new ue,p=new C,g=new C;function v(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let B=1/(m.x*y.y-y.x*m.y);isFinite(B)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(B),a[P].add(p),a[R].add(p),a[L].add(p),l[P].add(g),l[R].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){let L=T[P],B=L.start,D=L.count;for(let z=B,k=Math.min(e.count,B+D);z<k;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new C,w=new C,b=new C,_=new C;function S(P){b.fromBufferAttribute(n,P),_.copy(b);let R=a[P];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(_.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(_,x).normalize()),w.crossVectors(_,R);let B=w.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,B)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Vt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=new C,Mf=new C,Sf=new Je,bi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=zl.subVectors(i,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sf.getNormalMatrix(e),n=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ef=0,Ji=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=xs,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=new C,kl=new C,eo=new C,to=new C,ls=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){kl.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=to.dot(this.direction),l=-to.dot(eo),c=to.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(kl).addScaledVector(eo,u),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),n=$i.dot($i)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,x=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,P,R,L,B,D,z,k,K,G,ne;if(x>=w&&x>=b?(P=l,B=d,k=m,ne=g,l>=0?(_=c,S=h,R=u,L=f,D=y,z=p,K=v,G=T):(_=h,S=c,R=f,L=u,D=p,z=y,K=T,G=v)):w>=b?(P=c,B=u,k=y,ne=v,c>=0?(_=h,S=l,R=f,L=d,D=p,z=m,K=T,G=g):(_=l,S=h,R=d,L=f,D=m,z=p,K=g,G=T)):(P=h,B=f,k=p,ne=T,h>=0?(_=l,S=c,R=d,L=u,D=m,z=y,K=g,G=v):(_=c,S=l,R=u,L=d,D=y,z=m,K=v,G=g)),P===0)return null;let H=_/P,$=S/P,j=1/P,te=R-H*B,le=L-$*B,F=D-H*k,q=z-$*k,Ee=K-H*ne,Ne=G-$*ne,re=Ee*q-Ne*F,oe=te*Ne-le*Ee,He=F*le-q*te;if(n){if(re<0||oe<0||He<0)return null}else if((re<0||oe<0||He<0)&&(re>0||oe>0||He>0))return null;let Me=re+oe+He;if(Me===0)return null;let Ue=j*(re*B+oe*k+He*ne);return(Me>0?Ue<0:Ue>0)?null:this.at(Ue/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gh=new gt,An=new ls,io=new Zi,_h=new C,no=new C,so=new C,ro=new C,yh=new C,xh=new C,vh=new C,oo=new ue,ao=new ue,lo=new ue,Hl=new Mt,co=new Mt,Mh=new C,ho=new C,U=class extends Bt{constructor(e=new Ct,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){co.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Hl.fromBufferAttribute(o[c],t),a?co.addScaledVector(Hl,d):co.addScaledVector(Hl.sub(i),d))}i.add(co)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(r),An.copy(e.ray).recast(e.near),!(io.containsPoint(An.origin)===!1&&(An.intersectSphere(io,_h)===null||An.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(gh.copy(r).invert(),An.copy(e.ray).applyMatrix4(gh),!(i.boundingBox!==null&&An.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,An)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=T;x<w;x+=3){let b=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);n=uo(this,g,e,i,c,h,d,b,_,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let v=a.getX(p),T=a.getX(p+1),x=a.getX(p+2);n=uo(this,o,e,i,c,h,d,v,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=T;x<w;x+=3){let b=x,_=x+1,S=x+2;n=uo(this,g,e,i,c,h,d,b,_,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let v=p,T=p+1,x=p+2;n=uo(this,o,e,i,c,h,d,v,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};Ks=class extends ei{constructor(e=null,t=1,i=1,n,r,o,a,l,c=wt,h=wt,d,u){super(null,o,a,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zs=class extends Vt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jn=new gt,Sh=new gt,fo=[],Eh=new Oi,Tf=new gt,Ns=new U,Us=new Zi,cs=class extends U{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Tf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),Eh.copy(e.boundingBox).applyMatrix4(Jn),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),Us.copy(e.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(i),e.ray.intersectsSphere(Us)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Jn),Sh.multiplyMatrices(i,Jn),Ns.matrixWorld=Sh,Ns.raycast(e,fo);for(let o=0,a=fo.length;o<a;o++){let l=fo[o];l.instanceId=r,l.object=this,t.push(l)}fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(n*this.count),n,this.count,ca,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rn=new Zi,wf=new ue(.5,.5),po=new C,hn=class{constructor(e=new bi,t=new bi,i=new bi,n=new bi,r=new bi,o=new bi){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],v=r[12],T=r[13],x=r[14],w=r[15];if(n[0].setComponents(c-o,f-h,g-m,w-v).normalize(),n[1].setComponents(c+o,f+h,g+m,w+v).normalize(),n[2].setComponents(c+a,f+d,g+y,w+T).normalize(),n[3].setComponents(c-a,f-d,g-y,w-T).normalize(),i)n[4].setComponents(l,u,p,x).normalize(),n[5].setComponents(c-l,f-u,g-p,w-x).normalize();else if(n[4].setComponents(c-l,f-u,g-p,w-x).normalize(),t===pi)n[5].setComponents(c+l,f+u,g+p,w+x).normalize();else if(t===ns)n[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(e){Rn.center.set(0,0,0);let t=wf.distanceTo(e.center);return Rn.radius=.7071067811865476+t,Rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(po.x=n.normal.x>0?e.max.x:e.min.x,po.y=n.normal.y>0?e.max.y:e.min.y,po.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bh=new gt,Bo=class s{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new hn),i[n].setFromProjectionMatrix(bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new hn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}},dn=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new gt,Zl=new ls,mo=new Zi,go=new C,Pn=class extends Bt{constructor(e=new Ct,t=new dn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(n),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;Th.copy(n).invert(),Zl.copy(e.ray).applyMatrix4(Th);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,y=f;m<y;m++){let p=c.getX(m);go.fromBufferAttribute(d,p),wh(go,p,l,n,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,y=f;m<y;m++)go.fromBufferAttribute(d,m),wh(go,m,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Js=class extends ei{constructor(e=[],t=en,i,n,r,o,a,l,c,h){super(e,t,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends ei{constructor(e,t,i,n,r,o,a,l,c){super(e,t,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends ei{constructor(e,t,i=Ai,n,r,o,a=wt,l=wt,c,h=Ni,d=1){if(h!==Ni&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},js=class extends ji{constructor(e,t=Ai,i=en,n,r,o=wt,a=wt,l,c=Ni){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qs=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ie=class s extends Ct{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function m(y,p,g,v,T,x,w,b,_,S,P){let R=x/_,L=w/S,B=x/2,D=w/2,z=b/2,k=_+1,K=S+1,G=0,ne=0,H=new C;for(let $=0;$<K;$++){let j=$*L-D;for(let te=0;te<k;te++){let le=te*R-B;H[y]=le*v,H[p]=j*T,H[g]=z,c.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(te/_),d.push(1-$/S),G+=1}}for(let $=0;$<S;$++)for(let j=0;j<_;j++){let te=u+j+k*$,le=u+j+k*($+1),F=u+(j+1)+k*($+1),q=u+(j+1)+k*$;l.push(te,le,q),l.push(le,F,q),ne+=6}a.addGroup(f,ne,P),f+=ne,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},er=class s extends Ct{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class s extends Ct{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],p=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function v(){let x=new C,w=new C,b=0,_=(t-e)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,L=R*(t-e)+e;for(let B=0;B<=n;B++){let D=B/n,z=D*l+a,k=Math.sin(z),K=Math.cos(z);w.x=L*k,w.y=-R*i+p,w.z=L*K,d.push(w.x,w.y,w.z),x.set(k,_,K).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-R),P.push(m++)}y.push(P)}for(let S=0;S<n;S++)for(let P=0;P<r;P++){let R=y[P][S],L=y[P+1][S],B=y[P+1][S+1],D=y[P][S+1];(e>0||P!==0)&&(h.push(R,L,D),b+=3),(t>0||P!==r-1)&&(h.push(L,B,D),b+=3)}c.addGroup(g,b,0),g+=b}function T(x){let w=m,b=new ue,_=new C,S=0,P=x===!0?e:t,R=x===!0?1:-1;for(let B=1;B<=n;B++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let B=0;B<=n;B++){let z=B/n*l+a,k=Math.cos(z),K=Math.sin(z);_.x=P*K,_.y=p*R,_.z=P*k,d.push(_.x,_.y,_.z),u.push(0,R,0),b.x=k*.5+.5,b.y=K*.5*R+.5,f.push(b.x,b.y),m++}for(let B=0;B<n;B++){let D=w+B,z=L+B;x===!0?h.push(z,z+1,D):h.push(z+1,z,D),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class s extends qe{constructor(e=1,t=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zo=class s extends Ct{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new C,x=new C,w=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],x),f(t[b+2],w),l(T,x,w,v)}function l(v,T,x,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let P=v.clone().lerp(x,S/b),R=T.clone().lerp(x,S/b),L=b-S;for(let B=0;B<=L;B++)B===0&&S===b?_[S][B]=P:_[S][B]=P.clone().lerp(R,B/L)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let R=Math.floor(P/2);P%2===0?(u(_[S][R+1]),u(_[S+1][R]),u(_[S][R])):(u(_[S][R+1]),u(_[S+1][R+1]),u(_[S+1][R]))}}function c(v){let T=new C;for(let x=0;x<r.length;x+=3)T.x=r[x+0],T.y=r[x+1],T.z=r[x+2],T.normalize().multiplyScalar(v),r[x+0]=T.x,r[x+1]=T.y,r[x+2]=T.z}function h(){let v=new C;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let x=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(x,1-w)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],x=o[v+2],w=o[v+4],b=Math.max(T,x,w),_=Math.min(T,x,w);b>.9&&_<.1&&(T<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,T){let x=v*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function m(){let v=new C,T=new C,x=new C,w=new C,b=new ue,_=new ue,S=new ue;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),b.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(v).add(T).add(x).divideScalar(3);let L=p(w);y(b,R+0,v,L),y(_,R+2,T,L),y(S,R+4,x,L)}}function y(v,T,x,w){w<0&&v.x===1&&(o[T]=v.x-1),x.x===0&&x.z===0&&(o[T]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(o-h)/u;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=t||(o.isVector2?new ue:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],r=[],o=[],a=new C,l=new gt;for(let f=0;f<=e;f++){let m=f/e;n[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),o[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends ci{constructor(e=0,t=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ko=class extends hs{constructor(e,t,i,n,r,o){super(e,t,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ah=new C,Rh=new C,Gl=new Tc,Vl=new Tc,Wl=new Tc,ds=class extends ci{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Rh.subVectors(n[0],n[1]).add(n[0]),c=Rh);let d=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Ah.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Gl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,p),Vl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,p),Wl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Vl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Wl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Gl.calc(l),Vl.calc(l),Wl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ir=class extends ci{constructor(e=new ue,t=new ue,i=new ue,n=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ue){let i=t,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bs(e,n.x,r.x,o.x,a.x),Bs(e,n.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends ci{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bs(e,n.x,r.x,o.x,a.x),Bs(e,n.y,r.y,o.y,a.y),Bs(e,n.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nr=class extends ci{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ci{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends ci{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,n=this.v0,r=this.v1,o=this.v2;return i.set(Fs(e,n.x,r.x,o.x),Fs(e,n.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends ci{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,o=this.v2;return i.set(Fs(e,n.x,r.x,o.x),Fs(e,n.y,r.y,o.y),Fs(e,n.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,n=this.points,r=(n.length-1)*e,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Ch(a,l.x,c.x,h.x,d.x),Ch(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:ds,CubicBezierCurve:ir,CubicBezierCurve3:Ho,EllipseCurve:hs,LineCurve:nr,LineCurve3:Go,QuadraticBezierCurve:sr,QuadraticBezierCurve3:rr,SplineCurve:or}),Wo=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Vo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ar=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new nr(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new sr(this.currentPoint.clone(),new ue(e,t),new ue(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,o){let a=new ir(this.currentPoint.clone(),new ue(e,t),new ue(i,n),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new or(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,r,o),this}absarc(e,t,i,n,r,o){return this.absellipse(e,t,i,i,n,r,o),this}ellipse(e,t,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,o,a,l),this}absellipse(e,t,i,n,r,o,a,l){let c=new hs(e,t,i,n,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},us=class extends ar{constructor(e){super(e),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ar().fromJSON(n))}return this}};Ql=class{static triangulate(e,t,i=2){return Nf(e,t,i)}},Cn=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Ph(e),Lh(i,e);let o=e.length;t.forEach(Ph);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,Lh(i,t[l]);let a=Ql.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};dr=class s extends Ct{constructor(e=new us([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(n,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jf,T,x=!1,w,b,_,S;if(g){T=g.getSpacedPoints(h),x=!0,u=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Y),b=new C,_=new C,S=new C}u||(p=0,f=0,m=0,y=0);let P=a.extractPoints(c),R=P.shape,L=P.holes;!Cn.isClockWise(R)&&(R=R.reverse());for(let Y=0,ie=L.length;Y<ie;Y++){let ae=L[Y];Cn.isClockWise(ae)&&(L[Y]=ae.reverse())}function D(Y){let ae=10000000000000001e-36,Re=Y[0];for(let pe=1;pe<=Y.length;pe++){let je=pe%Y.length,Be=Y[je],st=Be.x-Re.x,ct=Be.y-Re.y,ft=st*st+ct*ct,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Re.x),Math.abs(Re.y)),Lt=ae*O*O;if(ft<=Lt){Y.splice(je,1),pe--;continue}Re=Be}}D(R),L.forEach(D);let z=L.length,k=R;for(let Y=0;Y<z;Y++){let ie=L[Y];R=R.concat(ie)}function K(Y,ie,ae){return ie||We("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ie,ae)}let G=R.length;function ne(Y,ie,ae){let Re,pe,je,Be=Y.x-ie.x,st=Y.y-ie.y,ct=ae.x-Y.x,ft=ae.y-Y.y,O=Be*Be+st*st,Lt=Be*ft-st*ct;if(Math.abs(Lt)>Number.EPSILON){let rt=Math.sqrt(O),_t=Math.sqrt(ct*ct+ft*ft),me=ie.x-st/rt,At=ie.y+Be/rt,Ve=ae.x-ft/_t,Ze=ae.y+ct/_t,A=((Ve-me)*ft-(Ze-At)*ct)/(Be*ft-st*ct);Re=me+Be*A-Y.x,pe=At+st*A-Y.y;let M=Re*Re+pe*pe;if(M<=2)return new ue(Re,pe);je=Math.sqrt(M/2)}else{let rt=!1;Be>Number.EPSILON?ct>Number.EPSILON&&(rt=!0):Be<-Number.EPSILON?ct<-Number.EPSILON&&(rt=!0):Math.sign(st)===Math.sign(ft)&&(rt=!0),rt?(Re=-st,pe=Be,je=Math.sqrt(O)):(Re=Be,pe=st,je=Math.sqrt(O/2))}return new ue(Re/je,pe/je)}let H=[];for(let Y=0,ie=k.length,ae=ie-1,Re=Y+1;Y<ie;Y++,ae++,Re++)ae===ie&&(ae=0),Re===ie&&(Re=0),H[Y]=ne(k[Y],k[ae],k[Re]);let $=[],j,te=H.concat();for(let Y=0,ie=z;Y<ie;Y++){let ae=L[Y];j=[];for(let Re=0,pe=ae.length,je=pe-1,Be=Re+1;Re<pe;Re++,je++,Be++)je===pe&&(je=0),Be===pe&&(Be=0),j[Re]=ne(ae[Re],ae[je],ae[Be]);$.push(j),te=te.concat(j)}let le;if(p===0)le=Cn.triangulateShape(k,L);else{let Y=[],ie=[];for(let ae=0;ae<p;ae++){let Re=ae/p,pe=f*Math.cos(Re*Math.PI/2),je=m*Math.sin(Re*Math.PI/2)+y;for(let Be=0,st=k.length;Be<st;Be++){let ct=K(k[Be],H[Be],je);oe(ct.x,ct.y,-pe),Re===0&&Y.push(ct)}for(let Be=0,st=z;Be<st;Be++){let ct=L[Be];j=$[Be];let ft=[];for(let O=0,Lt=ct.length;O<Lt;O++){let rt=K(ct[O],j[O],je);oe(rt.x,rt.y,-pe),Re===0&&ft.push(rt)}Re===0&&ie.push(ft)}}le=Cn.triangulateShape(Y,ie)}let F=le.length,q=m+y;for(let Y=0;Y<G;Y++){let ie=u?K(R[Y],te[Y],q):R[Y];x?(_.copy(w.normals[0]).multiplyScalar(ie.x),b.copy(w.binormals[0]).multiplyScalar(ie.y),S.copy(T[0]).add(_).add(b),oe(S.x,S.y,S.z)):oe(ie.x,ie.y,0)}for(let Y=1;Y<=h;Y++)for(let ie=0;ie<G;ie++){let ae=u?K(R[ie],te[ie],q):R[ie];x?(_.copy(w.normals[Y]).multiplyScalar(ae.x),b.copy(w.binormals[Y]).multiplyScalar(ae.y),S.copy(T[Y]).add(_).add(b),oe(S.x,S.y,S.z)):oe(ae.x,ae.y,d/h*Y)}for(let Y=p-1;Y>=0;Y--){let ie=Y/p,ae=f*Math.cos(ie*Math.PI/2),Re=m*Math.sin(ie*Math.PI/2)+y;for(let pe=0,je=k.length;pe<je;pe++){let Be=K(k[pe],H[pe],Re);oe(Be.x,Be.y,d+ae)}for(let pe=0,je=L.length;pe<je;pe++){let Be=L[pe];j=$[pe];for(let st=0,ct=Be.length;st<ct;st++){let ft=K(Be[st],j[st],Re);x?oe(ft.x,ft.y+T[h-1].y,T[h-1].x+ae):oe(ft.x,ft.y,d+ae)}}}Ee(),Ne();function Ee(){let Y=n.length/3;if(u){let ie=0,ae=G*ie;for(let Re=0;Re<F;Re++){let pe=le[Re];He(pe[2]+ae,pe[1]+ae,pe[0]+ae)}ie=h+p*2,ae=G*ie;for(let Re=0;Re<F;Re++){let pe=le[Re];He(pe[0]+ae,pe[1]+ae,pe[2]+ae)}}else{for(let ie=0;ie<F;ie++){let ae=le[ie];He(ae[2],ae[1],ae[0])}for(let ie=0;ie<F;ie++){let ae=le[ie];He(ae[0]+G*h,ae[1]+G*h,ae[2]+G*h)}}i.addGroup(Y,n.length/3-Y,0)}function Ne(){let Y=n.length/3,ie=0;re(k,ie),ie+=k.length;for(let ae=0,Re=L.length;ae<Re;ae++){let pe=L[ae];re(pe,ie),ie+=pe.length}i.addGroup(Y,n.length/3-Y,1)}function re(Y,ie){let ae=Y.length;for(;--ae>=0;){let Re=ae,pe=ae-1;pe<0&&(pe=Y.length-1);for(let je=0,Be=h+p*2;je<Be;je++){let st=G*je,ct=G*(je+1),ft=ie+Re+st,O=ie+pe+st,Lt=ie+pe+ct,rt=ie+Re+ct;Me(ft,O,Lt,rt)}}}function oe(Y,ie,ae){l.push(Y),l.push(ie),l.push(ae)}function He(Y,ie,ae){Ue(Y),Ue(ie),Ue(ae);let Re=n.length/3,pe=v.generateTopUV(i,n,Re-3,Re-2,Re-1);Ae(pe[0]),Ae(pe[1]),Ae(pe[2])}function Me(Y,ie,ae,Re){Ue(Y),Ue(ie),Ue(Re),Ue(ie),Ue(ae),Ue(Re);let pe=n.length/3,je=v.generateSideWallUV(i,n,pe-6,pe-3,pe-2,pe-1);Ae(je[0]),Ae(je[1]),Ae(je[3]),Ae(je[1]),Ae(je[2]),Ae(je[3])}function Ue(Y){n.push(l[Y*3+0]),n.push(l[Y*3+1]),n.push(l[Y*3+2])}function Ae(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return jf(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Vo[n.type]().fromJSON(n)),new s(i,e.options)}},Jf={generateTopUV:function(s,e,t,i,n){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[n*3],f=e[n*3+1],m=e[n*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-d),new ue(u,1-m),new ue(y,1-g)]:[new ue(a,1-l),new ue(h,1-d),new ue(f,1-m),new ue(p,1-g)]}};ur=class s extends zo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ti=class s extends Ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let T=0;T<c;T++){let x=T*d-r;m.push(x,-v,0),y.push(0,0,1),p.push(T/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,x=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(T,x,b),f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},It=class s extends Ct{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new C,u=new C,f=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let v=[],T=g/i,x=o+T*a,w=e*Math.cos(x),b=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let P=S/t,R=n+P*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(P+_,1-T),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=h[g][v+1],x=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&f.push(T,x,b),(g!==i-1||l<Math.PI)&&f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pt=class s extends Ct{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new C,f=new C,m=new C;for(let y=0;y<=i;y++){let p=o+y/i*a;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/n),d.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=n;p++){let g=(n+1)*y+p-1,v=(n+1)*(y-1)+p-1,T=(n+1)*(y-1)+p,x=(n+1)*y+p;l.push(g,v,x),l.push(v,T,x)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},fr=class s extends Ct{constructor(e=new rr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new ue,h=new C,d=[],u=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function y(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),v(),g()}function p(T){h=e.getPointAt(T/t,h);let x=o.normals[T],w=o.binormals[T];for(let b=0;b<=n;b++){let _=b/n*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*x.x+S*w.x,l.y=P*x.y+S*w.y,l.z=P*x.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let x=1;x<=n;x++){let w=(n+1)*(T-1)+(x-1),b=(n+1)*T+(x-1),_=(n+1)*T+x,S=(n+1)*(T-1)+x;m.push(w,b,S),m.push(b,_,S)}}function v(){for(let T=0;T<=t;T++)for(let x=0;x<=n;x++)c.x=T/t,c.y=x/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};tn={clone:Bn,merge:Jt},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bn(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(n.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ps=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ms=class extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xo=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};un=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends un{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-i;break;case Kl:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,l=2*i-t;break;case Kl:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),y=m*m,p=y*m,g=-u*p+2*u*y-u*m,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,T=(-1-f)*p+(1.5+f)*y+.5*m,x=f*p-f*y;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+T*o[l+w]+x*o[d+w];return r}},$o=class extends un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ko=class extends un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends un{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(n-t),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=f*u+m*2,v=d[g],T=d[g+1],x=e*u+m*2,w=h[x],b=h[x+1],_=np(i,t,v,w,n);r[m]=Cd(_,y,T,b,p)}return r}};hi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jn(t,this.TimeBufferType),this.values=jn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jn(e.times,Array),values:jn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),xo(e.settings)&&(i.settings={inTangents:jn(e.settings.inTangents,Array),outTangents:jn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;xo(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;xo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&nf(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Eo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,xo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Do;fn=class extends hi{constructor(e,t,i){super(e,t,i)}};fn.prototype.ValueTypeName="bool";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=zs;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}};Jo.prototype.ValueTypeName="color";jo=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}};jo.prototype.ValueTypeName="number";Qo=class extends un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},pr=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;pn=class extends hi{constructor(e,t,i){super(e,t,i)}};pn.prototype.ValueTypeName="string";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=zs;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;ea=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}};ea.prototype.ValueTypeName="vector";ta=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new ta,ia=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";gs=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mr=class extends gs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xl=new gt,Oh=new C,Fh=new C,gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new C,Mo=new gi,Li=new C,_r=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vo,Mo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Li.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},cn=new C,Bh=new ue,zh=new ue,Zt=class extends _r{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cn.x,cn.y).multiplyScalar(-e/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-e/cn.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,zh),t.subVectors(zh,Bh)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xl*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ec=class extends gr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},yr=class extends gs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dn=class extends _r{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends gr{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Qn=-90,es=1,_s=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Zt(Qn,es,e,t);n.layers=this.layers,this.add(n);let r=new Zt(Qn,es,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Qn,es,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Qn,es,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Qn,es,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Qn,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},na=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Ac="\\[\\]\\.:\\/",rp=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",op="[^"+Ac.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Rc),lp=/(WCOD+)?/.source.replace("WCOD",op),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),dp=new RegExp("^"+ap+lp+cp+hp+"$"),up=["material","materials","bones","map"],So=["__proto__","constructor","prototype"],ic=class{constructor(e,t,i){let n=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);up.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(So.includes(i)||So.includes(t.objectIndex)||So.includes(n)||So.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=ic;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dy=new Float32Array(1),kh=new gt,Mr=class{constructor(e,t,i=0,n=1/0){this.ray=new ls(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(e,t=!0,i=[]){return nc(e,this,i,t),i.sort(Hh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)nc(e[n],this,i,t);return i.sort(Hh),i}};sc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function jd(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mp(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let m=1;m<u.length;m++){let y=u[f],p=u[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let p=u[m];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function $a(s,e,t){return new zr(s,{minFilter:On,generateMipmaps:e,type:Wt,colorSpace:ks,depthBuffer:t})}function Es(s,e,t){return new Gt({name:s,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:ii,blending:Qi,depthTest:!1,depthWrite:!1})}function Pd(s){return Es(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(s){return Es(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function J0(){return Es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Q0(s,e,t,i,n,r){let o=new Ge(0),a=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===en||_===gn||_===Cr||_===Ir)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Dc(s)),_.renderTarget=m.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let b=!1,_=y(w);_===null?T(o,a):_&&_.isColor&&(T(_,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new U(new Ie(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Bn(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new U(new ti(2,2),new Gt({name:"BackgroundMaterial",uniforms:Bn(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(Xa,wc(s)),t.buffers.color.setClear(Xa.r,Xa.g,Xa.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:g,addToRenderList:v,dispose:x}}function eg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(L,B,D,z,k){let K=!1,G=d(L,z,D,B);r!==G&&(r=G,c(r.object)),K=f(L,z,D,k),K&&m(L,z,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(L,B,D,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,B,D,z){let k=z.wireframe===!0,K=i[B.id];K===void 0&&(K={},i[B.id]=K);let G=L.isInstancedMesh===!0?L.id:0,ne=K[G];ne===void 0&&(ne={},K[G]=ne);let H=ne[D.id];H===void 0&&(H={},ne[D.id]=H);let $=H[k];return $===void 0&&($=u(l()),H[k]=$),$}function u(L){let B=[],D=[],z=[];for(let k=0;k<t;k++)B[k]=0,D[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,B,D,z){let k=r.attributes,K=B.attributes,G=0,ne=D.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=k[H],te=K[H];if(te===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function m(L,B,D,z){let k={},K=B.attributes,G=0,ne=D.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=K[H];j===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),k[H]=te,G++}r.attributes=k,r.attributesNum=G,r.index=z}function y(){let L=r.newAttributes;for(let B=0,D=L.length;B<D;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let D=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;D[L]=1,z[L]===0&&(s.enableVertexAttribArray(L),z[L]=1),k[L]!==B&&(s.vertexAttribDivisor(L,B),k[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let D=0,z=B.length;D<z;D++)B[D]!==L[D]&&(s.disableVertexAttribArray(D),B[D]=0)}function T(L,B,D,z,k,K,G){G===!0?s.vertexAttribIPointer(L,B,D,k,K):s.vertexAttribPointer(L,B,D,z,k,K)}function x(L,B,D,z){y();let k=z.attributes,K=D.getAttributes(),G=B.defaultAttributeValues;for(let ne in K){let H=K[ne];if(H.location>=0){let $=k[ne];if($===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let j=$.normalized,te=$.itemSize,le=e.get($);if(le===void 0)continue;let F=le.buffer,q=le.type,Ee=le.bytesPerElement,Ne=q===s.INT||q===s.UNSIGNED_INT||$.gpuType===oa;if($.isInterleavedBufferAttribute){let re=$.data,oe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,He=$.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Me=0;Me<H.locationSize;Me++)g(H.location+Me,re.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<H.locationSize;Me++)p(H.location+Me);s.bindBuffer(s.ARRAY_BUFFER,F);for(let Me=0;Me<H.locationSize;Me++)T(H.location+Me,te/H.locationSize,q,j,oe*Ee,(He+te/H.locationSize*Me)*Ee,Ne)}else{if($.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)g(H.location+re,$.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let re=0;re<H.locationSize;re++)p(H.location+re);s.bindBuffer(s.ARRAY_BUFFER,F);for(let re=0;re<H.locationSize;re++)T(H.location+re,te/H.locationSize,q,j,te*Ee,te/H.locationSize*re*Ee,Ne)}}else if(G!==void 0){let j=G[ne];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(H.location,j);break;case 3:s.vertexAttrib3fv(H.location,j);break;case 4:s.vertexAttrib4fv(H.location,j);break;default:s.vertexAttrib1fv(H.location,j)}}}}v()}function w(){P();for(let L in i){let B=i[L];for(let D in B){let z=B[D];for(let k in z){let K=z[k];for(let G in K)h(K[G].object),delete K[G];delete z[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let D in B){let z=B[D];for(let k in z){let K=z[k];for(let G in K)h(K[G].object),delete K[G];delete z[k]}}delete i[L.id]}function _(L){for(let B in i){let D=i[B];for(let z in D){let k=D[z];if(k[L.id]===void 0)continue;let K=k[L.id];for(let G in K)h(K[G].object),delete K[G];delete k[L.id]}}}function S(L){for(let B in i){let D=i[B],z=L.isInstancedMesh===!0?L.id:0,k=D[z];if(k!==void 0){for(let K in k){let G=k[K];for(let ne in G)h(G[ne].object),delete G[ne];delete k[K]}delete D[z],Object.keys(D).length===0&&delete i[B]}}}function P(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function tg(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ig(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==Ri&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==di&&!S&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:x,maxSamples:w,samples:b}}function ng(s){let e=this,t=null,i=0,n=!1,r=!1,o=new bi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,x=g.clippingState||null;l.value=x,x=h(m,u,T,f);for(let w=0;w!==T;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,x=f;T!==y;++T,x+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function cg(){return Es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eu}u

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
	`)}function hg(){return Es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tu}},`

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
	`)}function dg(){return Es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function ug(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Cr||f===Ir)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new zr(m.height);return y.fromEquirectangularTexture(s,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Cr||f===Ir,y=f===en||f===gn;if(m||y){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ka(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ka(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Cr?u.mapping=en:f===Ir&&(u.mapping=gn),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function fg(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&mi("WebGLRenderer: "+i+" extension not supported."),n}}}function pg(s,e,t,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return n[y.id]!==void 0||(y.addEventListener("dispose",a),n[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],s.ARRAY_BUFFER)}function d(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,T=p.count>=65535?$s:qs,x=new T(Math.ceil(v/3)*6,1),w=x.array;if(y!==null){let _=y.array;g=y.version;for(let S=0,P=0;S<v;S+=3){let R=_[S+0],L=_[S+1],B=_[S+2];w[P++]=R,w[P++]=L,w[P++]=L,w[P++]=B,w[P++]=B,w[P++]=R}}else{g=p.version;for(let _=0,S=0;_<v;_+=3){let P=_+0,R=_+1,L=_+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=P}}x.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,x)}function u(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in n){let y=n[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function mg(s,e,t){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function _g(s,e,t){let i=new WeakMap,n=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let x=a.attributes.position.count*T,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*w*4*d),_=new Vs(b,x,w,d);_.type=di,_.needsUpdate=!0;let S=T*4;for(let R=0;R<d;R++){let L=p[R],B=g[R],D=v[R],z=x*w*4*R;for(let k=0;k<L.count;k++){let K=k*S;f===!0&&(n.fromBufferAttribute(L,k),b[z+K+0]=n.x,b[z+K+1]=n.y,b[z+K+2]=n.z,b[z+K+3]=0),m===!0&&(n.fromBufferAttribute(B,k),b[z+K+4]=n.x,b[z+K+5]=n.y,b[z+K+6]=n.z,b[z+K+7]=0),y===!0&&(n.fromBufferAttribute(D,k),b[z+K+8]=n.x,b[z+K+9]=n.y,b[z+K+10]=n.z,b[z+K+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:_,size:new ue(x,w)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function yg(s,e,t,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function vg(s,e,t,i,n,r){let o=new Ft(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let d=new ps({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new U(h,d),f=new Dn(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,v=null,T=[],x=!1,w=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){T=b,x=T.length>0&&T[0].isRenderPass===!0;let _=o.width,S=o.height;T.length>0&&a===null&&(a=new Ft(_,S,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(_,S,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ji(_,S),r===!0&&(c.format=ki,c.type=Fn)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(_,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===zi&&T.length===0)return!1;if(v=_,_!==null){let S=_.width,P=_.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return x===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return x},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let P=o,R=a;for(let L=0;L<T.length;L++){let B=T[L];B.enabled!==!1&&(B.render(b,R,P,S),B.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,d.defines={},at.getTransfer(m)===pt&&(d.defines.SRGB_TRANSFER="");let L=xg[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function bs(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Ud[n];if(r===void 0&&(r=new Float32Array(n),Ud[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ja(s,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Mg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function Eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function Tg(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;zd.set(i),s.uniformMatrix2fv(this.addr,!1,zd),kt(t,i)}}function wg(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Bd.set(i),s.uniformMatrix3fv(this.addr,!1,Bd),kt(t,i)}}function Ag(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Fd.set(i),s.uniformMatrix4fv(this.addr,!1,Fd),kt(t,i)}}function Rg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function Ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function Pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function Lg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function Ng(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function Ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function ja(s){return s.version===0&&(s.compareFunction=Mc,s.needsUpdate=!0),s}function Og(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ja(nu):r=iu,t.setTexture2D(e||r,n)}function Fg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ou,n)}function Bg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ja(su):r=au,t.setTextureCube(e||r,n)}function zg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ru,n)}function kg(s){switch(s){case 5126:return Mg;case 35664:return Sg;case 35665:return Eg;case 35666:return bg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Hg(s,e){s.uniform1fv(this.addr,e)}function Gg(s,e){let t=bs(e,this.size,2);s.uniform2fv(this.addr,t)}function Vg(s,e){let t=bs(e,this.size,3);s.uniform3fv(this.addr,t)}function Wg(s,e){let t=bs(e,this.size,4);s.uniform4fv(this.addr,t)}function Xg(s,e){let t=bs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Yg(s,e){let t=bs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qg(s,e){let t=bs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $g(s,e){s.uniform1iv(this.addr,e)}function Kg(s,e){s.uniform2iv(this.addr,e)}function Zg(s,e){s.uniform3iv(this.addr,e)}function Jg(s,e){s.uniform4iv(this.addr,e)}function jg(s,e){s.uniform1uiv(this.addr,e)}function Qg(s,e){s.uniform2uiv(this.addr,e)}function e_(s,e){s.uniform3uiv(this.addr,e)}function t_(s,e){s.uniform4uiv(this.addr,e)}function i_(s,e,t){let i=this.cache,n=e.length,r=Ja(t,n);zt(i,r)||(s.uniform1iv(this.addr,r),kt(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ja(nu):o=iu;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function n_(s,e,t){let i=this.cache,n=e.length,r=Ja(t,n);zt(i,r)||(s.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||ou,r[o])}function s_(s,e,t){let i=this.cache,n=e.length,r=Ja(t,n);zt(i,r)||(s.uniform1iv(this.addr,r),kt(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ja(su):o=au;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,r[a])}function r_(s,e,t){let i=this.cache,n=e.length,r=Ja(t,n);zt(i,r)||(s.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||ru,r[o])}function o_(s){switch(s){case 5126:return Hg;case 35664:return Gg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return Yg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Qg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function kd(s,e){s.seq.push(e),s.map[e.id]=e}function a_(s,e,t){let i=s.name,n=i.length;for(Pc.lastIndex=0;;){let r=Pc.exec(i),o=Pc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){kd(t,c===void 0?new Nc(a,s,e):new Uc(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Oc(a),kd(t,d)),t=d}}}function Hd(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}function h_(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function d_(s){at._getMatrix(Gd,at.workingColorSpace,s);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Hs:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vd(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h_(s.getShaderSource(e),a)}else return r}function u_(s,e){let t=d_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function p_(s,e){let t=f_[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function m_(){at.getLuminanceCoefficients(Ya);let s=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function __(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y_(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Br(s){return s!==""}function Wd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Fc(s){return s.replace(x_,v_)}function v_(s,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}function Yd(s){return s.replace(M_,S_)}function S_(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function qd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b_(s){return E_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function w_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function R_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":A_[s.combine]||"ENVMAP_BLENDING_NONE"}function C_(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=b_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w_(t),d=R_(t),u=g_(t),f=__(r),m=n.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Br).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(y=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?it.tonemapping_pars_fragment:"",t.toneMapping!==zi?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),o=Fc(o),o=Wd(o,t),o=Xd(o,t),a=Fc(a),a=Wd(a,t),a=Xd(a,t),o=Yd(o),a=Yd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+y+o,T=g+p+a,x=Hd(n,n.VERTEX_SHADER,v),w=Hd(n,n.FRAGMENT_SHADER,T);n.attachShader(m,x),n.attachShader(m,w),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function b(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",B=n.getShaderInfoLog(x)||"",D=n.getShaderInfoLog(w)||"",z=L.trim(),k=B.trim(),K=D.trim(),G=!0,ne=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,x,w);else{let H=Vd(n,x,"vertex"),$=Vd(n,w,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+H+`
`+$)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(k===""||K==="")&&(ne=!1);ne&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:k,prefix:y},fragmentShader:{log:K,prefix:p}})}n.deleteShader(x),n.deleteShader(w),_=new Ss(n,m),S=y_(n,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(m,l_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}function P_(s){return s===_n||s===Ur||s===Or}function L_(s,e,t,i,n,r){let o=new os,a=new Bc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,R,L,B){let D=R.fog,z=L.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||k,K),ne=u[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=$!==void 0?$.length:0,te=0;z.morphAttributes.position!==void 0&&(te=1),z.morphAttributes.normal!==void 0&&(te=2),z.morphAttributes.color!==void 0&&(te=3);let le,F,q,Ee;if(ne){let Te=Gi[ne];le=Te.vertexShader,F=Te.fragmentShader}else{le=_.vertexShader,F=_.fragmentShader;let Te=a.getVertexShaderStage(_),tt=a.getFragmentShaderStage(_);a.update(_,Te,tt),q=Te.id,Ee=tt.id}let Ne=s.getRenderTarget(),re=s.state.buffers.depth.getReversed(),oe=L.isInstancedMesh===!0,He=L.isBatchedMesh===!0,Me=!!_.map,Ue=!!_.matcap,Ae=!!G,Y=Ae&&G.isPMREMTexture===!0,ie=!!_.aoMap,ae=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,je=!!_.displacementMap,Be=!!_.emissiveMap,st=!!_.metalnessMap,ct=!!_.roughnessMap,ft=_.anisotropy>0,O=_.clearcoat>0,Lt=_.diffuseRoughness>0,rt=_.dispersion>0,_t=_.retroreflectivity>0,me=_.iridescence>0,At=_.sheen>0,Ve=_.transmission>0,Ze=ft&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,M=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,ce=Lt&&!!_.diffuseRoughnessMap,se=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,ye=At&&!!_.sheenColorMap,Q=At&&!!_.sheenRoughnessMap,ee=!!_.specularMap,_e=!!_.specularColorMap,Pe=!!_.specularIntensityMap,I=Ve&&!!_.transmissionMap,J=Ve&&!!_.thicknessMap,he=!!_.gradientMap,fe=!!_.alphaMap,Se=_.alphaTest>0,be=!!_.alphaHash,Xe=!!_.extensions,de=zi;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(de=s.toneMapping);let et=Y?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:F,defines:_.defines,customVertexShaderID:q,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:He,batchingColor:He&&L._colorsTexture!==null,instancing:oe,instancingColor:oe&&L.instanceColor!==null,instancingMorph:oe&&L.morphTexture!==null,outputColorSpace:Ne===null?s.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Ue,envMap:Ae,envMapMode:Ae&&G.mapping,envMapPMREM:Y,envMapMaxLod:Y?et.length-1:null,envMapSize:Y?et[0].width:null,aoMap:ie,lightMap:ae,bumpMap:Re,normalMap:pe,displacementMap:je,emissiveMap:Be,normalMapObjectSpace:pe&&_.normalMapType===ud,normalMapTangentSpace:pe&&_.normalMapType===Va,packedNormalMap:pe&&_.normalMapType===Va&&P_(_.normalMap.format),metalnessMap:st,roughnessMap:ct,anisotropy:ft,anisotropyMap:Ze,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Lt,diffuseRoughnessMap:ce,dispersion:rt,retroreflection:_t,iridescence:me,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:At,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:Pe,transmission:Ve,transmissionMap:I,thicknessMap:J,gradientMap:he,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:Se,alphaHash:be,combine:_.combine,mapUv:Me&&f(_.map.channel),aoMapUv:ie&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:Re&&f(_.bumpMap.channel),normalMapUv:pe&&f(_.normalMap.channel),displacementMapUv:je&&f(_.displacementMap.channel),emissiveMapUv:Be&&f(_.emissiveMap.channel),metalnessMapUv:st&&f(_.metalnessMap.channel),roughnessMapUv:ct&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:_e&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||ft),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Me||fe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_i,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=u[_.type],P;if(S){let R=Gi[S];P=tn.clone(R.uniforms)}else P=_.uniforms;return P}function T(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new C_(s,S,_,n),c.push(P),h.set(S,P)),P}function x(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:b}}function D_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function N_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function $d(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kd(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,y,p,g){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},s[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function l(u,f,m,y,p,g,v){v.reversedDepth===!0&&(p=-p);let T=a(u,f,m,y,p,g);m.transmission>0?i.push(T):m.transparent===!0?n.push(T):t.push(T)}function c(u,f,m,y,p,g){let v=a(u,f,m,y,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||N_),i.length>1&&i.sort(f||$d),n.length>1&&n.sort(f||$d)}function d(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function U_(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Kd,s.set(i,[o])):n>=r.length?(o=new Kd,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function O_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ge};break;case"SpotLight":t={position:new C,direction:new C,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function F_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function z_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function k_(s){let e=new O_,t=F_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new gt,o=new gt;function a(c){let h=0,d=0,u=0,f=0,m=0,y=0,p=0,g=0,v=0,T=0,x=0,w=0,b=0,_=0,S=0,P=0;c.sort(z_);for(let L=0,B=c.length;L<B;L++){let D=c[L],z=D.color,k=D.intensity,K=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_n?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*k,d+=z.g*k,u+=z.b*k;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=G;let j=H.getViewportCount();for(let te=0;te<j;te++)i.sunShadowMatrix[y+te]=H.getMatrix(te),i.sunShadowCascade[y+te]=H._cascadeData[te];y+=j,m++}i.sun[f]=ne,f++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=ne,p++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(z).multiplyScalar(k),ne.distance=K,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[v]=ne;let H=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,H.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[v]=H.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(z).multiplyScalar(k),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=ne,T++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=ne,g++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(k),ne.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[x]=ne,x++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==x||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=x,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=S,i.version=B_++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let x=c[v];if(x.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Zd(s){let e=new k_(s),t=[],i=[],n=[];function r(d){h.camera=d,t.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function H_(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new Zd(s),e.set(n,[a])):r>=o.length?(a=new Zd(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Y_(s,e,t){let i=new hn,n=new ue,r=new ue,o=new Mt,a=new Xo,l=new Yo,c={},h=t.maxTextureSize,d={[mn]:ii,[ii]:mn,[_i]:_i},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:G_,fragmentShader:V_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new U(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===sa&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){let K=b[z],G=K.shadow;if(G===void 0){Ye("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let ne=G.getFrameExtents();n.multiply(ne),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ne.x),n.x=r.x*ne.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ne.y),n.y=r.y*ne.y,G.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ys){if(K.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ft(n.x,n.y,{format:_n,type:Wt,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new ji(n.x,n.y,di),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=Ni,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt}else K.isPointLight?(G.map=new zr(n.x),G.map.depthTexture=new js(n.x,Ai)):(G.map=new Ft(n.x,n.y),G.map.depthTexture=new ji(n.x,n.y,Ai)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=Ni,this.type===Sr?(G.map.depthTexture.compareFunction=H?vc:xc,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,S);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let te=0;te<$;te++){let le=G.getCamera(te);if(K.isPointLight){let F=G.camera,q=G.matrix,Ee=K.distance||F.far;Ee!==F.far&&(F.far=Ee,F.updateProjectionMatrix()),Fr.setFromMatrixPosition(K.matrixWorld),F.position.copy(Fr),Lc.copy(F.position),Lc.add(W_[te]),F.up.copy(X_[te]),F.lookAt(Lc),F.updateMatrixWorld(),q.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Jd.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jd,F.coordinateSystem,F.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,te),s.clear();else{te===0&&(s.setRenderTarget(G.map),s.clear());let F=G.getViewport(te);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),B.viewport(o)}i=G.getFrustum(te),x(_,S,le,K,j,this.type)}G.isPointLightShadow!==!0&&this.type===ys&&v(G,S),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(P,R,L)};function v(b,_){let S=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ft(n.x,n.y,{format:_n,type:Wt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,S,f,y,null)}function T(b,_,S,P){let R=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=R.uuid,D=_.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[D];k===void 0&&(k=R.clone(),z[D]=k,_.addEventListener("dispose",w)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ys?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=s.properties.get(R);B.light=S}return R}function x(b,_,S,P,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ys)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=e.update(b),k=b.material;if(Array.isArray(k)){let K=z.groups;for(let G=0,ne=K.length;G<ne;G++){let H=K[G],$=k[H.materialIndex];if($&&$.visible){let j=T(b,$,P,L);b.onBeforeShadow(s,b,_,S,z,j,H),s.renderBufferDirect(S,null,z,j,b,H),b.onAfterShadow(s,b,_,S,z,j,H)}}}else if(k.visible){let K=T(b,k,P,L);b.onBeforeShadow(s,b,_,S,z,K,null),s.renderBufferDirect(S,null,z,K,b,null),b.onAfterShadow(s,b,_,S,z,K,null)}}let D=b.children;for(let z=0,k=D.length;z<k;z++)x(D[z],_,S,P,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function q_(s,e){function t(){let I=!1,J=new Mt,he=null,fe=new Mt(0,0,0,0);return{setMask:function(Se){he!==Se&&!I&&(s.colorMask(Se,Se,Se,Se),he=Se)},setLocked:function(Se){I=Se},setClear:function(Se,be,Xe,de,et){et===!0&&(Se*=de,be*=de,Xe*=de),J.set(Se,be,Xe,de),fe.equals(J)===!1&&(s.clearColor(Se,be,Xe,de),fe.copy(J))},reset:function(){I=!1,he=null,fe.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,he=null,fe=null,Se=null;return{setReversed:function(be){if(J!==be){let Xe=e.get("EXT_clip_control");be?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),J=be;let de=Se;Se=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(be){be?re(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(be){he!==be&&!I&&(s.depthMask(be),he=be)},setFunc:function(be){if(J&&(be=Ed[be]),fe!==be){switch(be){case To:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case Ao:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Ro:s.depthFunc(s.EQUAL);break;case Co:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=be}},setLocked:function(be){I=be},setClear:function(be){Se!==be&&(Se=be,J&&(be=1-be),s.clearDepth(be))},reset:function(){I=!1,he=null,fe=null,Se=null,J=!1}}}function n(){let I=!1,J=null,he=null,fe=null,Se=null,be=null,Xe=null,de=null,et=null;return{setTest:function(Fe){I||(Fe?re(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!I&&(s.stencilMask(Fe),J=Fe)},setFunc:function(Fe,Te,tt){(he!==Fe||fe!==Te||Se!==tt)&&(s.stencilFunc(Fe,Te,tt),he=Fe,fe=Te,Se=tt)},setOp:function(Fe,Te,tt){(be!==Fe||Xe!==Te||de!==tt)&&(s.stencilOp(Fe,Te,tt),be=Fe,Xe=Te,de=tt)},setLocked:function(Fe){I=Fe},setClear:function(Fe){et!==Fe&&(s.clearStencil(Fe),et=Fe)},reset:function(){I=!1,J=null,he=null,fe=null,Se=null,be=null,Xe=null,de=null,et=null}}}let r=new t,o=new i,a=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,p=!1,g=null,v=null,T=null,x=null,w=null,b=null,_=null,S=new Ge(0,0,0),P=0,R=!1,L=null,B=null,D=null,z=null,k=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=ne>=2);let $=null,j={},te=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),F=new Mt().fromArray(te),q=new Mt().fromArray(le);function Ee(I,J,he,fe){let Se=new Uint8Array(4),be=s.createTexture();s.bindTexture(I,be),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<he;Xe++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(J+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return be}let Ne={};Ne[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(is),pe(!1),je(rc),re(s.CULL_FACE),ae(Qi);function re(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function oe(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function He(I,J){return I===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===J&&u[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),u[s.DRAW_FRAMEBUFFER]=J,u[s.READ_FRAMEBUFFER]=J,!0):u[I]===J?!1:(s.bindFramebuffer(I,J),u[I]=J,!0)}function Me(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),u[I]||null}function Ue(I,J){let he=m,fe=!1;if(I){he=f.get(J),he===void 0&&(he=[],f.set(J,he));let Se=I.textures;if(he.length!==Se.length||he[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Xe=Se.length;be<Xe;be++)he[be]=s.COLOR_ATTACHMENT0+be;he.length=Se.length,fe=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,fe=!0);fe&&s.drawBuffers(he)}function Ae(I){return y!==I?(s.useProgram(I),y=I,!0):!1}let Y={[Nn]:s.FUNC_ADD,[Xh]:s.FUNC_SUBTRACT,[Yh]:s.FUNC_REVERSE_SUBTRACT};Y[qh]=s.MIN,Y[$h]=s.MAX;let ie={[Kh]:s.ZERO,[Zh]:s.ONE,[Jh]:s.SRC_COLOR,[lc]:s.SRC_ALPHA,[nd]:s.SRC_ALPHA_SATURATE,[td]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[jh]:s.ONE_MINUS_SRC_COLOR,[cc]:s.ONE_MINUS_SRC_ALPHA,[id]:s.ONE_MINUS_DST_COLOR,[ed]:s.ONE_MINUS_DST_ALPHA,[sd]:s.CONSTANT_COLOR,[rd]:s.ONE_MINUS_CONSTANT_COLOR,[od]:s.CONSTANT_ALPHA,[ad]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(I,J,he,fe,Se,be,Xe,de,et,Fe){if(I===Qi){p===!0&&(oe(s.BLEND),p=!1);return}if(p===!1&&(re(s.BLEND),p=!0),I!==Wh){if(I!==g||Fe!==R){if((v!==Nn||w!==Nn)&&(s.blendEquation(s.FUNC_ADD),v=Nn,w=Nn),Fe)switch(I){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bi:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}T=null,x=null,b=null,_=null,S.set(0,0,0),P=0,g=I,R=Fe}return}Se=Se||J,be=be||he,Xe=Xe||fe,(J!==v||Se!==w)&&(s.blendEquationSeparate(Y[J],Y[Se]),v=J,w=Se),(he!==T||fe!==x||be!==b||Xe!==_)&&(s.blendFuncSeparate(ie[he],ie[fe],ie[be],ie[Xe]),T=he,x=fe,b=be,_=Xe),(de.equals(S)===!1||et!==P)&&(s.blendColor(de.r,de.g,de.b,et),S.copy(de),P=et),g=I,R=!1}function Re(I,J){I.side===_i?oe(s.CULL_FACE):re(s.CULL_FACE);let he=I.side===ii;J&&(he=!he),pe(he),I.blending===xs&&I.transparent===!1?ae(Qi):ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let fe=I.stencilWrite;a.setTest(fe),fe&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),st(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function je(I){I!==Gh?(re(s.CULL_FACE),I!==B&&(I===rc?s.cullFace(s.BACK):I===Vh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),B=I}function Be(I){I!==D&&(G&&s.lineWidth(I),D=I)}function st(I,J,he){I?(re(s.POLYGON_OFFSET_FILL),(z!==J||k!==he)&&(z=J,k=he,o.getReversed()&&(J=-J,he=-he),s.polygonOffset(J,he))):oe(s.POLYGON_OFFSET_FILL)}function ct(I){I?re(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function ft(I){I===void 0&&(I=s.TEXTURE0+K-1),$!==I&&(s.activeTexture(I),$=I)}function O(I,J,he){he===void 0&&($===null?he=s.TEXTURE0+K-1:he=$);let fe=j[he];fe===void 0&&(fe={type:void 0,texture:void 0},j[he]=fe),(fe.type!==I||fe.texture!==J)&&($!==he&&(s.activeTexture(he),$=he),s.bindTexture(I,J||Ne[I]),fe.type=I,fe.texture=J)}function Lt(){let I=j[$];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function rt(){try{s.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function _t(){try{s.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function me(){try{s.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function At(){try{s.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Ve(){try{s.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ze(){try{s.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function M(){try{s.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function V(){try{s.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function ce(){try{s.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function se(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function ge(I,J){d[I]!==J&&(s.pixelStorei(I,J),d[I]=J)}function ye(I){F.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),F.copy(I))}function Q(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function ee(I,J){let he=c.get(J);he===void 0&&(he=new WeakMap,c.set(J,he));let fe=he.get(I);fe===void 0&&(fe=s.getUniformBlockIndex(J,I.name),s.uniformBlockBinding(J,fe,fe),he.set(I,fe))}function _e(I,J,he){let Se=c.get(J).get(I);l[Se]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Se,he),l[Se]=he)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,j={},u={},l={},f=new WeakMap,m=[],y=null,p=!1,g=null,v=null,T=null,x=null,w=null,b=null,_=null,S=new Ge(0,0,0),P=0,R=!1,L=null,B=null,D=null,z=null,k=null,F.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:oe,bindFramebuffer:He,getBoundFramebuffer:Me,drawBuffers:Ue,useProgram:Ae,setBlending:ae,setMaterial:Re,setFlipSided:pe,setCullFace:je,setLineWidth:Be,setPolygonOffset:st,setScissorTest:ct,activeTexture:ft,bindTexture:O,unbindTexture:Lt,compressedTexImage2D:rt,compressedTexImage3D:_t,texImage2D:V,texImage3D:ce,pixelStorei:ge,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:A,texStorage3D:M,texSubImage2D:me,texSubImage3D:At,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ze,scissor:ye,viewport:Q,reset:Pe}}function $_(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Gs("canvas")}function v(A,M,V){let ce=1,se=Ze(A);if((se.width>V||se.height>V)&&(ce=V/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ge=Math.floor(ce*se.width),ye=Math.floor(ce*se.height);u===void 0&&(u=g(ge,ye));let Q=M?g(ge,ye):u;return Q.width=ge,Q.height=ye,Q.getContext("2d").drawImage(A,0,0,ge,ye),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+ye+")."),Q}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function T(A){return A.type===di&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function x(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,M,V,ce,se,ge=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8),V===s.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),V===s.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),M===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8),V===s.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),V===s.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),V===s.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),M===s.RGBA){let ee=ge?Hs:at.getTransfer(se);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=ee===pt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),V===s.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(A,M){let V;return A?M===null||M===Ai||M===Fn?V=s.DEPTH24_STENCIL8:M===di?V=s.DEPTH32F_STENCIL8:M===vs&&(V=s.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Fn?V=s.DEPTH_COMPONENT24:M===di?V=s.DEPTH_COMPONENT32F:M===vs&&(V=s.DEPTH_COMPONENT16),V}function S(A,M){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==wt&&A.minFilter!==Qt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),y.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function L(A){D(A.target)}function B(A){z(A.target)}function D(A){A.removeEventListener("dispose",L),R(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function z(A){A.removeEventListener("dispose",B),R(A),ne(A)}function k(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):D(M))}m.clear(),d.clear()}function K(A){let M=i.get(A);if(M.__webglInit===void 0)return;let V=A.source,ce=f.get(V);if(ce){let se=ce[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(A),Object.keys(ce).length===0&&f.delete(V)}i.remove(A)}function G(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let V=A.source,ce=f.get(V);delete ce[M.__cacheKey],o.memory.textures--}function ne(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&D(V),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ge=0;ge<M.__webglFramebuffer[se].length;ge++)s.deleteFramebuffer(M.__webglFramebuffer[se][ge]);else s.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)s.deleteFramebuffer(M.__webglFramebuffer[se]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=A.textures;for(let se=0,ge=ce.length;se<ge;se++){let ye=i.get(ce[se]);ye.__webglTexture&&(s.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(ce[se])}i.remove(A)}let H=0;function $(){H=0}function j(){return H}function te(A){H=A}function le(){let A=H;return A>=n.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,A}function F(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function q(A,M){let V=i.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ce=A.image;if(ce===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,A,M);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function Ee(A,M){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ae(V,A,M);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function Ne(A,M){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ae(V,A,M);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function re(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Re(V,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let oe={[In]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},He={[wt]:s.NEAREST,[ra]:s.NEAREST_MIPMAP_NEAREST,[uc]:s.NEAREST_MIPMAP_LINEAR,[Qt]:s.LINEAR,[hd]:s.LINEAR_MIPMAP_NEAREST,[On]:s.LINEAR_MIPMAP_LINEAR},Me={[pd]:s.NEVER,[Mc]:s.ALWAYS,[md]:s.LESS,[xc]:s.LEQUAL,[gd]:s.EQUAL,[vc]:s.GEQUAL,[_d]:s.GREATER,[yd]:s.NOTEQUAL};function Ue(A,M){let V=M.magFilter,ce=M.minFilter;if(M.type===di&&M.format!==Ni&&M.format!==ki&&e.has("OES_texture_float_linear")===!1&&((V!==wt||ce!==wt&&ce!==ra)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=wt,ce=ce!==wt&&ce!==Qt&&M.mipmaps.length>0?ra:wt),s.texParameteri(A,s.TEXTURE_WRAP_S,oe[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,oe[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,oe[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,He[V]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,He[ce]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==uc&&M.minFilter!==On||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ae(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L),P(M));let ce=M.source,se=f.get(ce);se===void 0&&(se={},f.set(ce,se));let ge=F(M);if(ge!==A.__cacheKey){se[ge]===void 0&&(se[ge]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[ge].usedTimes++;let ye=se[A.__cacheKey];ye!==void 0&&(se[A.__cacheKey].usedTimes--,ye.usedTimes===0&&G(M)),A.__cacheKey=ge,A.__webglTexture=se[ge].texture}return V}function Y(A,M,V){return Math.floor(Math.floor(A/V)/M)}function ie(A,M,V,ce){let ge=A.updateRanges;if(ge.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,ce,M.data);else{ge.sort((Pe,I)=>Pe.start-I.start);let ye=0;for(let Pe=1;Pe<ge.length;Pe++){let I=ge[ye],J=ge[Pe],he=I.start+I.count,fe=Y(J.start,M.width,4),Se=Y(I.start,M.width,4);J.start<=he+1&&fe===Se&&Y(J.start+J.count-1,M.width,4)===fe?I.count=Math.max(I.count,J.start+J.count-I.start):(++ye,ge[ye]=J)}ge.length=ye+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),_e=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,I=ge.length;Pe<I;Pe++){let J=ge[Pe],he=Math.floor(J.start/4),fe=Math.ceil(J.count/4),Se=he%M.width,be=Math.floor(he/M.width),Xe=fe,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,be),t.texSubImage2D(s.TEXTURE_2D,0,Se,be,Xe,de,V,ce,M.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function ae(A,M,V){let ce=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=s.TEXTURE_3D);let se=Ae(A,M),ge=M.source;t.bindTexture(ce,A.__webglTexture,s.TEXTURE0+V);let ye=i.get(ge);if(ge.version!==ye.__version||se===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=at.getPrimaries(at.workingColorSpace),et=M.colorSpace===Ci?null:at.getPrimaries(M.colorSpace),Fe=M.colorSpace===Ci||de===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,n.maxTextureSize);ee=Ve(M,ee);let _e=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),I=b(M.internalFormat,_e,Pe,M.normalized,M.colorSpace,M.isVideoTexture);Ue(ce,M);let J,he=M.mipmaps,fe=M.isVideoTexture!==!0,Se=ye.__version===void 0||se===!0,be=ge.dataReady,Xe=S(M,ee);if(M.isDepthTexture)I=_(M.format===ki,M.type),Se&&(fe?t.texStorage2D(s.TEXTURE_2D,1,I,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,I,ee.width,ee.height,0,_e,Pe,null));else if(M.isDataTexture)if(he.length>0){fe&&Se&&t.texStorage2D(s.TEXTURE_2D,Xe,I,he[0].width,he[0].height);for(let de=0,et=he.length;de<et;de++)J=he[de],fe?be&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,J.width,J.height,_e,Pe,J.data):t.texImage2D(s.TEXTURE_2D,de,I,J.width,J.height,0,_e,Pe,J.data);M.generateMipmaps=!1}else fe?(Se&&t.texStorage2D(s.TEXTURE_2D,Xe,I,ee.width,ee.height),be&&ie(M,ee,_e,Pe)):t.texImage2D(s.TEXTURE_2D,0,I,ee.width,ee.height,0,_e,Pe,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,I,he[0].width,he[0].height,ee.depth);for(let de=0,et=he.length;de<et;de++)if(J=he[de],M.format!==Ri)if(_e!==null)if(fe){if(be)if(M.layerUpdates.size>0){let Fe=Cc(J.width,J.height,M.format,M.type);for(let Te of M.layerUpdates){let tt=J.data.subarray(Te*Fe/J.data.BYTES_PER_ELEMENT,(Te+1)*Fe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Te,J.width,J.height,1,_e,tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,_e,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,I,J.width,J.height,ee.depth,0,J.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,_e,Pe,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,I,J.width,J.height,ee.depth,0,_e,Pe,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&Se&&t.texStorage2D(s.TEXTURE_2D,Xe,I,he[0].width,he[0].height);for(let de=0,et=he.length;de<et;de++)J=he[de],M.format!==Ri?_e!==null?fe?be&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,J.width,J.height,_e,J.data):t.compressedTexImage2D(s.TEXTURE_2D,de,I,J.width,J.height,0,J.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?be&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,J.width,J.height,_e,Pe,J.data):t.texImage2D(s.TEXTURE_2D,de,I,J.width,J.height,0,_e,Pe,J.data)}else if(M.isDataArrayTexture)if(fe){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,I,ee.width,ee.height,ee.depth),be)if(M.layerUpdates.size>0){let de=Cc(ee.width,ee.height,M.format,M.type);for(let et of M.layerUpdates){let Fe=ee.data.subarray(et*de/ee.data.BYTES_PER_ELEMENT,(et+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,_e,Pe,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Pe,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,ee.width,ee.height,ee.depth,0,_e,Pe,ee.data);else if(M.isData3DTexture)fe?(Se&&t.texStorage3D(s.TEXTURE_3D,Xe,I,ee.width,ee.height,ee.depth),be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Pe,ee.data)):t.texImage3D(s.TEXTURE_3D,0,I,ee.width,ee.height,ee.depth,0,_e,Pe,ee.data);else if(M.isFramebufferTexture){if(Se)if(fe)t.texStorage2D(s.TEXTURE_2D,Xe,I,ee.width,ee.height);else{let de=ee.width,et=ee.height;for(let Fe=0;Fe<Xe;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,I,de,et,0,_e,Pe,null),de>>=1,et>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let de=s.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==de){de.appendChild(ee),d.add(M),de.onpaint=tt=>{let Dt=tt.changedElements;for(let yi of d)Dt.includes(yi.image)&&(yi.needsUpdate=!0)},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize(ee)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;de.requestPaint();return}let Fe=Math.ceil(et.width),Te=Math.ceil(et.height);if(Fe===0||Te===0)return;(Se||A.__width!==Fe||A.__height!==Te)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Fe,Te,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Fe,A.__height=Te),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ee,{width:Fe,height:Te}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(fe&&Se){let de=Ze(he[0]);t.texStorage2D(s.TEXTURE_2D,Xe,I,de.width,de.height)}for(let de=0,et=he.length;de<et;de++)J=he[de],fe?be&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,_e,Pe,J):t.texImage2D(s.TEXTURE_2D,de,I,_e,Pe,J);M.generateMipmaps=!1}else if(fe){if(Se){let de=Ze(ee);t.texStorage2D(s.TEXTURE_2D,Xe,I,de.width,de.height)}be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Pe,ee)}else t.texImage2D(s.TEXTURE_2D,0,I,_e,Pe,ee);T(M)&&M.mipmapsAutoUpdate===!0&&x(ce),ye.__version=ge.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Re(A,M,V){if(M.image.length!==6)return;let ce=Ae(A,M),se=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let ge=i.get(se);if(se.version!==ge.__version||ce===!0){t.activeTexture(s.TEXTURE0+V);let ye=at.getPrimaries(at.workingColorSpace),Q=M.colorSpace===Ci?null:at.getPrimaries(M.colorSpace),ee=M.colorSpace===Ci||ye===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!_e&&!Pe?I[Te]=v(M.image[Te],!0,n.maxCubemapSize):I[Te]=Pe?M.image[Te].image:M.image[Te],I[Te]=Ve(M,I[Te]);let J=I[0],he=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Se=b(M.internalFormat,he,fe,M.normalized,M.colorSpace),be=M.isVideoTexture!==!0,Xe=ge.__version===void 0||ce===!0,de=se.dataReady,et=S(M,J);Ue(s.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(Se=_(M.format===ki,M.type),Xe)if(be)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Se,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,J.width,J.height,0,he,fe,null)}else if(_e){be&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Se,J.width,J.height);for(let Te=0;Te<6;Te++){Fe=I[Te].mipmaps;for(let tt=0;tt<Fe.length;tt++){let Dt=Fe[tt];M.format!==Ri?he!==null?be?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Dt.width,Dt.height,he,Dt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,Se,Dt.width,Dt.height,0,Dt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Dt.width,Dt.height,he,fe,Dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,Se,Dt.width,Dt.height,0,he,fe,Dt.data)}}}else{if(Fe=M.mipmaps,be&&Xe){Fe.length>0&&et++;let Te=Ze(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Pe){be?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,he,fe,I[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,I[Te].width,I[Te].height,0,he,fe,I[Te].data);for(let tt=0;tt<Fe.length;tt++){let yi=Fe[tt].image[Te].image;be?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,yi.width,yi.height,he,fe,yi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,Se,yi.width,yi.height,0,he,fe,yi.data)}}else{be?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he,fe,I[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,he,fe,I[Te]);for(let tt=0;tt<Fe.length;tt++){let Dt=Fe[tt];be?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,he,fe,Dt.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,Se,he,fe,Dt.image[Te])}}}T(M)&&M.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),ge.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function pe(A,M,V,ce,se,ge){let ye=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ee=b(V.internalFormat,ye,Q,V.normalized,V.colorSpace),_e=i.get(M),Pe=i.get(V);if(Pe.__renderTarget=M,!_e.__hasExternalTextures){let I=Math.max(1,M.width>>ge),J=Math.max(1,M.height>>ge);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ee,I,J,M.depth,0,ye,Q,null):t.texImage2D(se,ge,ee,I,J,0,ye,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),me(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,se,Pe.__webglTexture,0,_t(M)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,se,Pe.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function je(A,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let ce=M.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,ge=_(M.stencilBuffer,se),ye=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(M),ge,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(M),ge,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ge,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,A)}else{let ce=M.textures;for(let se=0;se<ce.length;se++){let ge=ce[se],ye=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),ee=b(ge.internalFormat,ye,Q,ge.normalized,ge.colorSpace);me(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(M),ee,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(M),ee,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ee,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(A,M,V){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(M.depthTexture);se.__renderTarget=M;let ge=ce?M.depthTexture.image[0]:M.depthTexture.image;(!se.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),ce?re(M.depthTexture,0):q(M.depthTexture,0);let ye=se.__webglTexture,Q=_t(M),ee=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,_e=M.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ni)me(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ee,ye,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ee,ye,0);else if(M.depthTexture.format===ki)me(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ee,ye,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(A){let M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ce=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ce}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)Be(M.__webglFramebuffer[ce],A,ce);else A.texture.mipmaps.length>0?Be(M.__webglFramebuffer[0],A,0):Be(M.__webglFramebuffer,A,0);else if(V){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=s.createRenderbuffer(),je(M.__webglDepthbuffer[ce],A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ge)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),je(M.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(A,M,V){let ce=i.get(A);M!==void 0&&pe(ce.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&st(A)}function ft(A){let M=A.texture,V=i.get(A),ce=i.get(M);A.addEventListener("dispose",B),P(A);let se=A.textures,ge=A.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=M.version,o.memory.textures++),ge){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)V.__webglFramebuffer[Q][ee]=s.createFramebuffer()}else V.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[Q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ye)for(let Q=0,ee=se.length;Q<ee;Q++){let _e=i.get(se[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&me(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ee=se[Q];V.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let _e=r.convert(ee.format,ee.colorSpace),Pe=r.convert(ee.type),I=b(ee.internalFormat,_e,Pe,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),J=_t(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),je(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),Ue(s.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pe(V.__webglFramebuffer[Q][ee],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else pe(V.__webglFramebuffer[Q],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?x(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,ee=se.length;Q<ee;Q++){let _e=se[Q],Pe=i.get(_e),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,Pe.__webglTexture),Ue(I,_e),pe(V.__webglFramebuffer,A,_e,s.COLOR_ATTACHMENT0+Q,I,0),T(_e)&&x(I)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),Ue(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pe(V.__webglFramebuffer[ee],A,M,s.COLOR_ATTACHMENT0,Q,ee);else pe(V.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Q,0);T(M)?x(Q):M.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&st(A)}function O(A){let M=A.textures;for(let V=0,ce=M.length;V<ce;V++){let se=M[V];if(T(se)&&se.mipmapsAutoUpdate===!0){let ge=w(A),ye=i.get(se).__webglTexture;t.bindTexture(ge,ye),x(ge),t.unbindTexture()}}}let Lt=[];function rt(A){if(A.samples>0){if(me(A)===!1){let M=A.textures,V=A.width,ce=A.height,se=s.COLOR_BUFFER_BIT,ge=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=i.get(A),Q=M.length>1;if(Q)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Pe=i.get(M[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,V,ce,0,0,V,ce,se,s.NEAREST),l===!0&&(Lt.length=0,Lt.push(s.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Lt.push(ge),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Pe=i.get(M[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function _t(A){return Math.min(n.maxSamples,A.samples)}function me(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function At(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ve(A,M){let V=A.colorSpace,ce=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ks&&V!==Ci&&(at.getTransfer(V)===pt?(ce!==Ri||se!==si)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",V)),M}function Ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=te,this.setTexture2D=q,this.setTexture2DArray=Ee,this.setTexture3D=Ne,this.setTextureCube=re,this.rebindTextures=ct,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=me,this.dispose=k}function K_(s,e){function t(i,n=Ci){let r,o=at.getTransfer(n);if(i===si)return s.UNSIGNED_BYTE;if(i===aa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===la)return s.UNSIGNED_SHORT_5_5_5_1;if(i===mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===fc)return s.BYTE;if(i===pc)return s.SHORT;if(i===vs)return s.UNSIGNED_SHORT;if(i===oa)return s.INT;if(i===Ai)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===Wt)return s.HALF_FLOAT;if(i===_c)return s.ALPHA;if(i===yc)return s.RGB;if(i===Ri)return s.RGBA;if(i===Ni)return s.DEPTH_COMPONENT;if(i===ki)return s.DEPTH_STENCIL;if(i===ca)return s.RED;if(i===ha)return s.RED_INTEGER;if(i===_n)return s.RG;if(i===da)return s.RG_INTEGER;if(i===ua)return s.RGBA_INTEGER;if(i===Pr||i===Lr||i===Dr||i===Nr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fa||i===pa||i===ma||i===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_a||i===ya||i===xa||i===va||i===Ma||i===Ur||i===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_a||i===ya)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===va)return r.COMPRESSED_R11_EAC;if(i===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ur)return r.COMPRESSED_RG11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ea||i===ba||i===Ta||i===wa||i===Aa||i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Da||i===Na||i===Ua||i===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ea)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ba)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ta)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Aa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ra)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ca)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ia)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===La)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Da)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Na)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===Ba||i===za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ka||i===Ha||i===Or||i===Ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}function Q_(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,wc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,v,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ii&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ii&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,x=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ey(s,e,t,i){let n={},r={};function o(v,T){let x=T.program;i.uniformBlockBinding(v,x,n[v.id])}function a(v,T){let x=n[v.id];x===void 0&&(m(v),x=l(v),n[v.id]=x,v.addEventListener("dispose",p));let w=T.program;i.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=s.createBuffer(),x=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){let T=n[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,_=x.length;b<_;b++){let S=x[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],b,P,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,x,w){if(u(v,T,x,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let R=_[P],L=y(R,!0);d(R,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function d(v,T,x){typeof v=="number"||typeof v=="boolean"?T[x]=v:v.isMatrix3?(T[x]=v.elements[0],T[x+1]=v.elements[1],T[x+2]=v.elements[2],T[x+3]=0,T[x+4]=v.elements[3],T[x+5]=v.elements[4],T[x+6]=v.elements[5],T[x+7]=0,T[x+8]=v.elements[6],T[x+9]=v.elements[7],T[x+10]=v.elements[8],T[x+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-x),x):v.toArray(T,x)}function u(v,T,x,w){let b=v.value,_=T+"_"+x;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],P=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(P=!0);return P}return f(b,w,_)}function f(v,T,x){if(T[x]===void 0)return typeof v=="number"||typeof v=="boolean"?T[x]=v:ArrayBuffer.isView(v)?T[x]=v.slice():T[x]=v.clone(),!0;{let w=T[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let T=v.uniforms,x=0,w=16;for(let _=0,S=T.length;_<S;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,L=P.length;R<L;R++){let B=P[R],D=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(T[_])||Array.isArray(B.value),k=x;for(let G=0,ne=D.length;G<ne;G++){let H=D[G],$=y(H,z),j=x%w,te=j%$.boundary,le=j+te;x+=te,le!==0&&w-le<$.storage&&(x+=w-le),G===0&&(k=x),x+=$.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((x-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let b=x%w;return b>0&&(x+=w-b),v.__size=x,v.__cache={},this}function y(v,T){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let T=v.target;T.removeEventListener("dispose",p),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:g}}function iy(){return Hi===null&&(Hi=new Ks(ty,16,16,_n,Wt),Hi.name="DFG_LUT",Hi.minFilter=Qt,Hi.magFilter=Qt,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var gp,_p,yp,xp,vp,Mp,Sp,Ep,bp,Tp,wp,Ap,Rp,Cp,Ip,Pp,Lp,Dp,Np,Up,Op,Fp,Bp,zp,kp,Hp,Gp,Vp,Wp,Xp,Yp,qp,$p,Kp,Zp,Jp,jp,Qp,em,tm,im,nm,sm,rm,om,am,lm,cm,hm,dm,um,fm,pm,mm,gm,_m,ym,xm,vm,Mm,Sm,Em,bm,Tm,wm,Am,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Om,Fm,Bm,zm,km,Hm,Gm,Vm,Wm,Xm,Ym,qm,$m,Km,Zm,Jm,jm,Qm,e0,t0,i0,n0,s0,r0,o0,a0,l0,c0,h0,d0,u0,f0,p0,m0,g0,_0,y0,x0,v0,M0,S0,E0,b0,T0,w0,A0,R0,C0,I0,P0,L0,D0,N0,U0,O0,F0,B0,z0,k0,H0,G0,V0,W0,X0,Y0,q0,$0,it,zr,qa,K0,Dd,Z0,Dc,we,Gi,Xa,j0,Qd,Nd,sg,rg,eu,tu,og,ag,lg,Ka,xg,iu,nu,su,ru,ou,au,Ud,Od,Fd,Bd,zd,Nc,Uc,Oc,Pc,Ss,l_,c_,Gd,f_,Ya,x_,M_,E_,T_,A_,I_,Bc,zc,B_,G_,V_,W_,X_,Jd,Fr,Lc,Z_,J_,kc,Hc,j_,lu,ty,Hi,Za,Xt=Et(()=>{Ic();Ic();gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform float backgroundBlurriness;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:yp,alphamap_pars_fragment:xp,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:Ep,batching_pars_vertex:bp,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Op,color_pars_vertex:Fp,color_vertex:Bp,common:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:qp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Kp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:am,envmap_vertex:Jp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:em,fog_pars_fragment:tm,gradientmap_pars_fragment:im,lightmap_pars_fragment:nm,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:dm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:Em,map_particle_fragment:bm,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Om,normal_vertex:Fm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:qm,dithering_pars_fragment:$m,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:i0,skinning_vertex:n0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:d0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:_0,backgroundCube_frag:y0,cube_vert:x0,cube_frag:v0,depth_vert:M0,depth_frag:S0,distance_vert:E0,distance_frag:b0,equirect_vert:T0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:O0,meshphong_vert:F0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:V0,points_frag:W0,shadow_vert:X0,shadow_frag:Y0,sprite_vert:q0,sprite_frag:$0},zr=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Js(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ie(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Qi});r.uniforms.tEquirect.value=t;let o=new U(n,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=Qt),new _s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}},qa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _s(1,10,null),this._boxMesh=new U(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===en||e.mapping===gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};K0=256,Dd=256,Z0=512,Dc=class{constructor(e){this._cubeMapGenerator=new qa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Wa(6/r),16),K0),a=Math.min(2*o,Dd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$a(o,!1,!1),i.texture.minFilter=Qt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=J0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===en||e.mapping===gn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wa(n),Dd),Z0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$a(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};we={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gi={basic:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Jt([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Jt([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Jt([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Jt([we.common,we.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Jt([we.lights,we.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Gi.physical={uniforms:Jt([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};Xa={r:0,b:0,g:0},j0=new gt,Qd=new Je;Qd.set(-1,0,0,0,1,0,0,0,1);Nd=256,sg=3,rg=20,eu=256,tu=16,og=3,ag=new C,lg=new Ge,Ka=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=ag}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(lg));let p=new _s(i,n,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,Wa(e))}_fromTexture(e,t){e.mapping===en||e.mapping===gn?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$a(e,!1,!1),i=Math.log2(e)-sg;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$a(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tu);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-og)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(eu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};xg={[Er]:"LINEAR_TONE_MAPPING",[br]:"REINHARD_TONE_MAPPING",[Tr]:"CINEON_TONE_MAPPING",[Un]:"ACES_FILMIC_TONE_MAPPING",[Ar]:"AGX_TONE_MAPPING",[Rr]:"NEUTRAL_TONE_MAPPING",[wr]:"CUSTOM_TONE_MAPPING"};iu=new ei,nu=new ji(1,1),su=new js(1),ru=new Vs,ou=new Fo,au=new Js,Ud=[],Od=[],Fd=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);Nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},Uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},Pc=/(\w+)(\])?(\[|\.)?/g;Ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);a_(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};l_=37297,c_=0;Gd=new Je;f_={[Er]:"Linear",[br]:"Reinhard",[Tr]:"Cineon",[Un]:"ACESFilmic",[Ar]:"AgX",[Rr]:"Neutral",[wr]:"Custom"};Ya=new C;x_=/^[ \t]*#include +<([\w\d./]+)>/gm;M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;E_={[Sr]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};T_={[gn]:"ENVMAP_MODE_REFRACTION"};A_={[hc]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};I_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zc(e),t.set(e,i)),i}},zc=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};B_=0;G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,W_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],X_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Jd=new gt,Fr=new C,Lc=new C;Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:Z_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends Ui{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new kc,g={},v=t.getContextAttributes(),T=null,x=null,w=[],b=[],_=new ue,S=null,P=null,R=new Zt;R.viewport=new Mt;let L=new Zt;L.viewport=new Mt;let B=[R,L],D=new na,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let q=w[F];return q===void 0&&(q=new as,w[F]=q),q.getTargetRaySpace()},this.getControllerGrip=function(F){let q=w[F];return q===void 0&&(q=new as,w[F]=q),q.getGripSpace()},this.getHand=function(F){let q=w[F];return q===void 0&&(q=new as,w[F]=q),q.getHandSpace()};function K(F){let q=b.indexOf(F.inputSource);if(q===-1)return;let Ee=w[q];Ee!==void 0&&(Ee.update(F.inputSource,F.frame,c||o),Ee.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",ne);for(let F=0;F<w.length;F++){let q=b[F];q!==null&&(b[F]=null,w[F].disconnect(q))}z=null,k=null,p.reset();for(let F in g)delete g[F];if(e.setRenderTarget(T),f=null,u=null,d=null,n=null,x=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(F){if(n=F,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",G),n.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?ki:Ni,Ne=v.stencil?Fn:Ai);let oe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(oe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ft(u.textureWidth,u.textureHeight,{format:Ri,type:si,depthTexture:new ji(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ft(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),le.setContext(n),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(F){for(let q=0;q<F.removed.length;q++){let Ee=F.removed[q],Ne=b.indexOf(Ee);Ne>=0&&(b[Ne]=null,w[Ne].disconnect(Ee))}for(let q=0;q<F.added.length;q++){let Ee=F.added[q],Ne=b.indexOf(Ee);if(Ne===-1){for(let oe=0;oe<w.length;oe++)if(oe>=b.length){b.push(Ee),Ne=oe;break}else if(b[oe]===null){b[oe]=Ee,Ne=oe;break}if(Ne===-1)break}let re=w[Ne];re&&re.connect(Ee)}}function H(F,q){q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(n===null)return;let q=F.near,Ee=F.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),D.near=L.near=R.near=q,D.far=L.far=R.far=Ee,(z!==D.near||k!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,k=D.far),D.layers.mask=F.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ne=F.parent,re=D.cameras;H(D,Ne);for(let oe=0;oe<re.length;oe++)H(re[oe],Ne);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),$(F,D,Ne)};function $(F,q,Ee){Ee===null?F.matrix.copy(q.matrixWorld):(F.matrix.copy(Ee.matrixWorld),F.matrix.invert(),F.matrix.multiply(q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=No*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(F){return g[F]};let j=null;function te(F,q){if(h=q.getViewerPose(c||o),m=q,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ne=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let Me=0;Me<Ee.length;Me++){let Ue=Ee[Me],Ae=null;if(f!==null)Ae=f.getViewport(Ue);else{let ie=d.getViewSubImage(u,Ue);Ae=ie.viewport,Me===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let Y=B[Me];Y===void 0&&(Y=new Zt,Y.layers.enable(Me),Y.viewport=new Mt,B[Me]=Y),Y.matrix.fromArray(Ue.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Ue.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Me===0&&(D.matrix.copy(Y.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(Y)}let re=n.enabledFeatures;if(re&&re.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Me=d.getDepthInformation(Ee[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,n.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Me=0;Me<Ee.length;Me++){let Ue=Ee[Me].camera;if(Ue){let Ae=g[Ue];Ae||(Ae=new Qs,g[Ue]=Ae);let Y=d.getCameraImage(Ue);Ae.sourceTexture=Y}}}}for(let Ee=0;Ee<w.length;Ee++){let Ne=b[Ee],re=w[Ee];Ne!==null&&re!==void 0&&re.update(Ne,q,c||o)}j&&j(F,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let le=new jd;le.setAnimationLoop(te),this.setAnimationLoop=function(F){j=F},this.dispose=function(){}}},j_=new gt,lu=new Je;lu.set(-1,0,0,0,1,0,0,0,1);ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;Za=class{constructor(e={}){let{canvas:t=vd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,p=new Set([ua,da,ha]),g=new Set([si,Ai,vs,Fn,aa,la]),v=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,B=null,D=null,z=null,k=null;this._outputColorSpace=Ot;let K=0,G=0,ne=null,H=-1,$=null,j=new Mt,te=new Mt,le=null,F=new Ge(0),q=0,Ee=t.width,Ne=t.height,re=1,oe=null,He=null,Me=new Mt(0,0,Ee,Ne),Ue=new Mt(0,0,Ee,Ne),Ae=!1,Y=new hn,ie=new Bo,ae=!1,Re=!1,pe=new gt,je=new C,Be=new Mt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ft(){return ne===null?re:1}let O=i;function Lt(E,N){return t.getContext(E,N)}let rt,_t,me,At,Ve,Ze,A,M,V,ce,se,ge,ye,Q,ee,_e,Pe,I,J,he,fe,Se,be;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let N="webgl2";if(O=Lt(N,E),O===null)throw Lt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(E){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We("WebGLRenderer: "+E.message),E}function Xe(){rt=new fg(O),rt.init(),fe=new K_(O,rt),_t=new ig(O,rt,e,fe),me=new q_(O,rt),_t.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),D=O.createFramebuffer(),z=O.createFramebuffer(),k=O.createFramebuffer(),At=new gg(O),Ve=new D_,Ze=new $_(O,rt,me,Ve,_t,fe,At),A=new ug(R),M=new mp(O),Se=new eg(O,M),V=new pg(O,M,At,Se),ce=new yg(O,V,M,Se,At),I=new _g(O,_t,Ze),ee=new ng(Ve),se=new L_(R,A,rt,_t,Se,ee),ge=new Q_(R,Ve),ye=new U_,Q=new H_(rt),Pe=new Q0(R,A,me,ce,m,l),_e=new Y_(R,ce,_t),be=new ey(O,At,_t,me),J=new tg(O,rt,At),he=new mg(O,rt,At),At.programs=se.programs,R.capabilities=_t,R.extensions=rt,R.properties=Ve,R.renderLists=ye,R.shadowMap=_e,R.state=me,R.info=At}y!==si&&(P=new vg(y,t.width,t.height,a,n,r));let de=new Hc(R,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E===void 0||E===re||(re=E,this.setSize(Ee,Ne,!1))},this.getSize=function(E){return E.set(Ee,Ne)},this.setSize=function(E,N,Z=!0){if(de.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=E,Ne=N,t.width=Math.floor(E*re),t.height=Math.floor(N*re),Z===!0&&(t.style.width=E+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Ee*re,Ne*re).floor()},this.setDrawingBufferSize=function(E,N,Z){Ee=E,Ne=N,re=Z,t.width=Math.floor(E*Z),t.height=Math.floor(N*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(y===si){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,N,Z,W){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,N,Z,W),me.viewport(j.copy(Me).multiplyScalar(ft()).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,N,Z,W){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,N,Z,W),me.scissor(te.copy(Ue).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){me.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,Z=!0){let W=0;if(E){let X=!1;if(ne!==null){let xe=ne.texture.format;X=p.has(xe)}if(X){let xe=ne.texture.type,Le=g.has(xe),ve=Pe.getClearColor(),Ce=Pe.getClearAlpha(),ke=ve.r,$e=ve.g,ht=ve.b;Le?(v[0]=ke,v[1]=$e,v[2]=ht,v[3]=Ce,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=ke,T[1]=$e,T[2]=ht,T[3]=Ce,O.clearBufferiv(O.COLOR,0,T))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),P!==null&&P.dispose(),Pe.dispose(),ye.dispose(),Q.dispose(),Ze.dispose(),Ve.dispose(),A.dispose(),ce.dispose(),V.dispose(),Se.dispose(),be.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",$c),de.removeEventListener("sessionend",Kc),Mn.stop()};function et(E){E.preventDefault(),Ec("WebGLRenderer: Context Lost."),L=!0}function Fe(){Ec("WebGLRenderer: Context Restored."),L=!1;let E=At.autoReset,N=_e.enabled,Z=_e.autoUpdate,W=_e.needsUpdate,X=_e.type;Xe(),At.autoReset=E,_e.enabled=N,_e.autoUpdate=Z,_e.needsUpdate=W,_e.type=X}function Te(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){let N=E.target;N.removeEventListener("dispose",tt),Dt(N)}function Dt(E){yi(E),Ve.remove(E)}function yi(E){let N=Ve.get(E).programs;N!==void 0&&(N.forEach(function(Z){se.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,Z,W,X,xe){N===null&&(N=st);let Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=Zu(E,N,Z,W,X);me.setMaterial(W,Le);let Ce=Z.index,ke=1;if(W.wireframe===!0){if(Ce=V.getWireframeAttribute(Z),Ce===void 0)return;ke=2}let $e=Z.drawRange,ht=Z.attributes.position,Oe=$e.start*ke,ot=($e.start+$e.count)*ke;xe!==null&&(Oe=Math.max(Oe,xe.start*ke),ot=Math.min(ot,(xe.start+xe.count)*ke)),Ce!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Ce.count)):ht!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,ht.count));let Rt=ot-Oe;if(Rt<0||Rt===1/0)return;Se.setup(X,W,ve,Z,Ce);let vt,yt=J;if(Ce!==null&&(vt=M.get(Ce),yt=he,yt.setIndex(vt)),X.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*ft()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(X.isLine){let Yt=W.linewidth;Yt===void 0&&(Yt=1),me.setLineWidth(Yt*ft()),X.isLineSegments?yt.setMode(O.LINES):X.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else X.isPoints?yt.setMode(O.POINTS):X.isSprite&&yt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Yt=X._multiDrawStarts,De=X._multiDrawCounts,jt=X._multiDrawCount,mt=Ce?M.get(Ce).bytesPerElement:1,Sn=Ve.get(W).currentProgram.getUniforms();for(let qt=0;qt<jt;qt++)Sn.setValue(O,"_gl_DrawID",qt),yt.render(Yt[qt]/mt,De[qt])}else if(X.isInstancedMesh)yt.renderInstances(Oe,Rt,X.count);else if(Z.isInstancedBufferGeometry){let Yt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,De=Math.min(Z.instanceCount,Yt);yt.renderInstances(Oe,Rt,De)}else yt.render(Oe,Rt)};function qc(E,N,Z,W){B!==null&&E.isNodeMaterial&&B.setObject(W,E),ae===!0&&ee.setState(E,Z,!1),E.transparent===!0&&E.side===_i&&E.forceSinglePass===!1?(E.side=ii,E.needsUpdate=!0,Cs(E,N,W),E.side=mn,E.needsUpdate=!0,Cs(E,N,W),E.side=_i):Cs(E,N,W)}this.compile=function(E,N,Z=null){Z===null&&(Z=E),B!==null&&B.renderStart(E,N,Z),b=Q.get(Z),b.init(N),S.push(b),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),E!==Z&&E.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Re=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Re),ae===!0&&ee.setGlobalState(this.clippingPlanes,N),B!==null&&_e.render(b.state.shadowsArray,Z,N);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){let ve=xe[Le];qc(ve,Z,N,X),W.add(ve)}else qc(xe,Z,N,X),W.add(xe)}),b=S.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(E,N,Z=null){let W=this.compile(E,N,Z);return new Promise(X=>{function xe(){if(W.forEach(function(Le){let Ce=Ve.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Le)}),W.size===0){X(E);return}setTimeout(xe,10)}rt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let _l=null;function $u(E){_l&&_l(E)}function $c(){Mn.stop()}function Kc(){Mn.start()}let Mn=new jd;Mn.setAnimationLoop($u),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(E){_l=E,de.setAnimationLoop(E),E===null?Mn.stop():Mn.start()},de.addEventListener("sessionstart",$c),de.addEventListener("sessionend",Kc),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(E,N);let Z=de.enabled===!0&&de.isPresenting===!0,W=P!==null&&(ne===null||Z)&&P.begin(R,ne);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(N),N=de.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,N,ne),b=Q.get(E,S.length),b.init(N),b.state.textureUnits=Ze.getTextureUnits(),S.push(b),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ie.setFromArrayCamera(N):Y.setFromProjectionMatrix(pe,pi,N.reversedDepth),Re=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Re),w=ye.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&yl(Le,N,-1/0,R.sortObjects)}yl(E,N,0,R.sortObjects),w.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(oe,He),ct=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ct&&Pe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ee.beginShadows();let X=b.state.shadowsArray;if(_e.render(X,E,N),ae===!0&&ee.endShadows(),(W&&P.hasRenderPass())===!1){let Le=w.opaque,ve=w.transmissive;if(b.setupLights(),N.isArrayCamera){let Ce=N.cameras;if(ve.length>0)for(let ke=0,$e=Ce.length;ke<$e;ke++){let ht=Ce[ke];Jc(Le,ve,E,ht)}ct&&Pe.render(E);for(let ke=0,$e=Ce.length;ke<$e;ke++){let ht=Ce[ke];Zc(w,E,ht,ht.viewport)}}else ve.length>0&&Jc(Le,ve,E,N),ct&&Pe.render(E),Zc(w,E,N)}ne!==null&&G===0&&(Ze.updateMultisampleRenderTarget(ne),Ze.updateRenderTargetMipmap(ne)),W&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,N),Se.resetDefaultState(),H=-1,$=null,S.pop(),S.length>0?(b=S[S.length-1],Ze.setTextureUnits(b.state.textureUnits),ae===!0&&ee.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,B!==null&&B.renderEnd()};function yl(E,N,Z,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Le=N.isArrayCamera?ie:Y;if(!E.frustumCulled||E.intersectsFrustum(Le)){W&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let ve=ce.update(E),Ce=E.material;Ce.visible&&w.push(E,ve,Ce,Z,Be.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=N.isArrayCamera?ie:Y;if(!E.frustumCulled||E.intersectsFrustum(Le)){let ve=ce.update(E),Ce=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Be.copy(ve.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ce)){let ke=ve.groups;for(let $e=0,ht=ke.length;$e<ht;$e++){let Oe=ke[$e],ot=Ce[Oe.materialIndex];ot&&ot.visible&&w.push(E,ve,ot,Z,Be.z,Oe,N)}}else Ce.visible&&w.push(E,ve,Ce,Z,Be.z,null,N)}}}let xe=E.children;for(let Le=0,ve=xe.length;Le<ve;Le++)yl(xe[Le],N,Z,W)}function Zc(E,N,Z,W){let{opaque:X,transmissive:xe,transparent:Le}=E;b.setupLightsView(Z),ae===!0&&ee.setGlobalState(R.clippingPlanes,Z),W&&me.viewport(j.copy(W)),X.length>0&&Wr(X,N,Z),xe.length>0&&Wr(xe,N,Z),Le.length>0&&Wr(Le,N,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Jc(E,N,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Oe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Ft(1,1,{generateMipmaps:!0,type:Oe?Wt:si,minFilter:On,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let xe=b.state.transmissionRenderTarget[W.id],Le=W.viewport||j;xe.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ce=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(F),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),ct&&Pe.render(Z);let $e=R.toneMapping;R.toneMapping=zi;let ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ae===!0&&ee.setGlobalState(R.clippingPlanes,W),Wr(E,Z,W),Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Rt=N.length;ot<Rt;ot++){let vt=N[ot],{object:yt,geometry:Yt,material:De,group:jt}=vt;if(De.side===_i&&yt.layers.test(W.layers)){let mt=De.side;De.side=ii,De.needsUpdate=!0,jc(yt,Z,W,Yt,De,jt),De.side=mt,De.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe))}R.setRenderTarget(ve,Ce,ke),R.setClearColor(F,q),ht!==void 0&&(W.viewport=ht),R.toneMapping=$e}function Wr(E,N,Z){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,xe=E.length;X<xe;X++){let Le=E[X],{object:ve,geometry:Ce,group:ke}=Le,$e=Le.material;$e.allowOverride===!0&&W!==null&&($e=W),ve.layers.test(Z.layers)&&jc(ve,N,Z,Ce,$e,ke)}}function jc(E,N,Z,W,X,xe){B!==null&&X.isNodeMaterial&&B.setObject(E,X),E.onBeforeRender(R,N,Z,W,X,xe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,N,Z,W,E,xe),X.transparent===!0&&X.side===_i&&X.forceSinglePass===!1?(X.side=ii,X.needsUpdate=!0,R.renderBufferDirect(Z,N,W,X,E,xe),X.side=mn,X.needsUpdate=!0,R.renderBufferDirect(Z,N,W,X,E,xe),X.side=_i):R.renderBufferDirect(Z,N,W,X,E,xe),E.onAfterRender(R,N,Z,W,X,xe)}function Qc(E){let N=0;for(let Z of E)Z.texture!==null&&N++;return N}function Cs(E,N,Z){N.isScene!==!0&&(N=st);let W=Ve.get(E),X=b.state.lights,xe=b.state.shadowsArray,Le=X.state.version,ve=se.getParameters(E,X.state,xe,N,Z,b.state.lightProbeGridArray),Ce=se.getProgramCacheKey(ve),ke=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=A.get(E.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",tt),ke=new Map,W.programs=ke,W.programVariants=new Map);let ht=ke.get(Ce);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===Le)return th(E,ve),ht}else ve.uniforms=se.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Z,ve),E.onBeforeCompile(ve,R),ht=se.acquireProgram(ve,Ce),ke.set(Ce,ht),W.uniforms=ve.uniforms;let Oe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),th(E,ve),W.needsLights=ju(E),W.lightsStateVersion=Le,W.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Qc(b.state.lightProbeGridArray),W.currentProgram=ht,W.uniformsList=null,ht}function Ku(E,N,Z,W,X){let xe=Ve.get(E),Le=xe.currentProgram.id+","+W+","+X,ve=xe.programVariants.get(Le);return ve===void 0?(ve=Cs(E,N,Z),xe.programVariants.set(Le,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=X),ve}function eh(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Ss.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function th(E,N){let Z=Ve.get(E);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Zu(E,N,Z,W,X){N.isScene!==!0&&(N=st),Ze.resetTextureUnits();let xe=N.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,ve=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:at.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ke=A.get(W.envMap||Le,Ce),$e=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color,vt=zi;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(vt=R.toneMapping);let yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Yt=yt!==void 0?yt.length:0,De=Ve.get(W),jt=b.state.lights;if(ae===!0&&(Re===!0||E!==$)){let St=E===$&&W.id===H;ee.setState(W,E,St)}let mt=!1,Sn=!1;W.version===De.__version?De.needsLights&&De.lightsStateVersion!==jt.state.version||X.isBatchedMesh&&De.batching===!1||!X.isBatchedMesh&&De.batching===!0||X.isBatchedMesh&&De.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&De.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&De.instancing===!1||!X.isInstancedMesh&&De.instancing===!0||X.isSkinnedMesh&&De.skinning===!1||!X.isSkinnedMesh&&De.skinning===!0||X.isInstancedMesh&&De.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&De.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&De.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&De.instancingMorph===!1&&X.morphTexture!==null||De.envMap!==ke||W.fog===!0&&De.fog!==xe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==$e||De.vertexTangents!==ht||De.morphTargets!==Oe||De.morphNormals!==ot||De.morphColors!==Rt||De.morphTargetsCount!==Yt||De.numLightProbeGrids!==Qc(b.state.lightProbeGridArray)?mt=!0:(De.outputColorSpace!==ve||De.toneMapping!==vt)&&(Sn=!0):(mt=!0,De.__version=W.version);let qt=De.currentProgram;(mt===!0||Sn===!0)&&(qt=Sn===!0?Ku(W,N,X,ve,vt):Cs(W,N,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,qt,De));let Xr=!1,rn=!1,En=!1,ut=qt.getUniforms(),Ht=De.uniforms;if(me.useProgram(qt.program)&&(Xr=!0,rn=!0,En=!0),W.id!==H&&(H=W.id,rn=!0),Xr||$!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",E.projectionMatrix),ut.setValue(O,"viewMatrix",E.matrixWorldInverse);let Ut=ut.map.cameraPosition;Ut!==void 0&&Ut.setValue(O,je.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,rn=!0,En=!0)}if(De.needsLights&&(jt.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",jt.state.sunShadowMap,Ze),jt.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",jt.state.directionalShadowMap,Ze),jt.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",jt.state.spotShadowMap,Ze),jt.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",jt.state.pointShadowMap,Ze)),X.isSkinnedMesh){ut.setOptional(O,X,"bindMatrix"),ut.setOptional(O,X,"bindMatrixInverse");let St=X.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ut.setValue(O,"boneTexture",St.boneTexture,Ze))}X.isBatchedMesh&&(ut.setOptional(O,X,"batchingTexture"),ut.setValue(O,"batchingTexture",X._matricesTexture,Ze),ut.setOptional(O,X,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",X._indirectTexture,Ze),ut.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",X._colorsTexture,Ze));let xi=Z.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&I.update(X,Z,qt),(rn||De.receiveShadow!==X.receiveShadow)&&(De.receiveShadow=X.receiveShadow,ut.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Ht.envMapIntensity.value=N.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=iy()),rn){if(ut.setValue(O,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&Ju(Ht,En),xe&&W.fog===!0&&ge.refreshFogUniforms(Ht,xe),ge.refreshMaterialUniforms(Ht,W,re,Ne,b.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){let St=x,Ut=0;for(let Ii of b.state.lightProbeGridArray)Ii.texture!==null&&(St.textures[Ut]=Ii.texture,St.min[Ut]=Ii.boundingBox.min,St.max[Ut]=Ii.boundingBox.max,St.resolution[Ut]=Ii.resolution,St.intensity[Ut]=Ii.intensity,Ut++);for(let Ii in St)St[Ii].length=Ut;Ht.probesSH.value=St.textures,Ht.probesMin.value=St.min,Ht.probesMax.value=St.max,Ht.probesResolution.value=St.resolution,Ht.probesIntensity.value=St.intensity}Ss.upload(O,eh(De),Ht,Ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ss.upload(O,eh(De),Ht,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(O,"center",X.center),ut.setValue(O,"modelViewMatrix",X.modelViewMatrix),ut.setValue(O,"normalMatrix",X.normalMatrix),ut.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let St=W.uniformsGroups;for(let Ut=0,Ii=St.length;Ut<Ii;Ut++){let nh=St[Ut];be.update(nh,qt),be.bind(nh,qt)}}return qt}function Ju(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function ju(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(E,N,Z){let W=Ve.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ve.get(E.texture).__webglTexture=N,Ve.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let Z=Ve.get(E);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,Z=0){ne=E,K=N,G=Z;let W=null,X=!1,xe=!1;if(E){let ve=Ve.get(E);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),j.copy(E.viewport),te.copy(E.scissor),le=E.scissorTest,me.viewport(j),me.scissor(te),me.setScissorTest(le),H=-1;return}else if(ve.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(ve.__hasExternalTextures)Ze.rebindTextures(E,Ve.get(E.texture).__webglTexture,Ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);let ke=Ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?W=ke[N][Z]:W=ke[N],X=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?W=Ve.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[Z]:W=ke,j.copy(E.viewport),te.copy(E.scissor),le=E.scissorTest}else j.copy(Me).multiplyScalar(re).round(),te.copy(Ue).multiplyScalar(re).round(),le=Ae;if(Z!==0&&(W=D),me.bindFramebuffer(O.FRAMEBUFFER,W)&&me.drawBuffers(E,W),me.viewport(j),me.scissor(te),me.setScissorTest(le),X){let ve=Ve.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,Z)}else if(xe){let ve=N;for(let Ce=0;Ce<E.textures.length;Ce++){let ke=Ve.get(E.textures[Ce]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ce,ke.__webglTexture,Z,ve)}}else if(E!==null&&Z!==0){let ve=Ve.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,Z)}H=-1};function ih(E){let N=Ve.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=_t.textureFormatReadable(E.format),N.__typeReadable=_t.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,Z,W,X,xe,Le,ve=0){if(!(E&&E.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let ke=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Ce);try{let $e=E.textures[ve],ht=$e.format,Oe=$e.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let ot=ih($e);if(ot.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&Z>=0&&Z<=E.height-X&&O.readPixels(N,Z,W,X,fe.convert(ht),fe.convert(Oe),xe)}finally{me.bindFramebuffer(O.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,N,Z,W,X,xe,Le,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(N>=0&&N<=E.width-W&&Z>=0&&Z<=E.height-X){let ke=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Ce);let $e=E.textures[ve],ht=$e.format,Oe=$e.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let ot=ih($e);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(N,Z,W,X,fe.convert(ht),fe.convert(Oe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(O.READ_FRAMEBUFFER,ke);let vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sd(O,vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Rt),O.deleteSync(vt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(E.image.width*W),xe=Math.floor(E.image.height*W),Le=N!==null?N.x:0,ve=N!==null?N.y:0;Ze.setTexture2D(E,0),me.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Le,ve,X,xe),me.unbindTexture()},this.copyTextureToTexture=function(E,N,Z=null,W=null,X=0,xe=0){let Le,ve,Ce,ke,$e,ht,Oe,ot,Rt,vt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(Z!==null)Le=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,$e=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let ut=Math.pow(2,-X);Le=Math.floor(E.width*ut),ve=Math.floor(E.height*ut),E.isDataArrayTexture?Ce=vt.depth:E.isData3DTexture?Ce=Math.floor(vt.depth*ut):Ce=1,ke=0,$e=0,ht=0}W!==null?(Oe=W.x,ot=W.y,Rt=W.z):(Oe=0,ot=0,Rt=0);let yt=fe.convert(N.format),Yt=fe.convert(N.type),De;N.isData3DTexture?(Ze.setTexture3D(N,0),De=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ze.setTexture2DArray(N,0),De=O.TEXTURE_2D_ARRAY):(Ze.setTexture2D(N,0),De=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let jt=me.getParameter(O.UNPACK_ROW_LENGTH),mt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),Sn=me.getParameter(O.UNPACK_SKIP_PIXELS),qt=me.getParameter(O.UNPACK_SKIP_ROWS),Xr=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,vt.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,vt.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,ke),me.pixelStorei(O.UNPACK_SKIP_ROWS,$e),me.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let rn=E.isDataArrayTexture||E.isData3DTexture,En=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let ut=Ve.get(E),Ht=Ve.get(N),xi=Ve.get(ut.__renderTarget),St=Ve.get(Ht.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,xi.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<Ce;Ut++)rn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(E).__webglTexture,X,ht+Ut),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(N).__webglTexture,xe,Rt+Ut)),O.blitFramebuffer(ke,$e,ke+Le,$e+ve,Oe,ot,Oe+Le,ot+ve,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ve.has(E)){let ut=Ve.get(E),Ht=Ve.get(N);me.bindFramebuffer(O.READ_FRAMEBUFFER,z),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let xi=0;xi<Ce;xi++)rn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,X,ht+xi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,X),En?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.__webglTexture,xe,Rt+xi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,xe),X!==0?O.blitFramebuffer(ke,$e,ke+Le,$e+ve,Oe,ot,Oe+Le,ot+ve,O.COLOR_BUFFER_BIT,O.NEAREST):En?O.copyTexSubImage3D(De,xe,Oe,ot,Rt+xi,ke,$e,Le,ve):O.copyTexSubImage2D(De,xe,Oe,ot,ke,$e,Le,ve);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else En?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(De,xe,Oe,ot,Rt,Le,ve,Ce,yt,Yt,vt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(De,xe,Oe,ot,Rt,vt.width,vt.height,Ce,yt,vt.data):O.texSubImage3D(De,xe,Oe,ot,Rt,Le,ve,Ce,yt,Yt,vt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Oe,ot,Le,ve,yt,Yt,vt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Oe,ot,vt.width,vt.height,yt,vt.data):O.texSubImage2D(O.TEXTURE_2D,xe,Oe,ot,Le,ve,yt,Yt,vt);me.pixelStorei(O.UNPACK_ROW_LENGTH,jt),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Sn),me.pixelStorei(O.UNPACK_SKIP_ROWS,qt),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Xr),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(De),me.unbindTexture()},this.initRenderTarget=function(E){Ve.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){K=0,G=0,ne=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}});var Ts,Gc=Et(()=>{Ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ui,ny,Vc,sy,yn,ws=Et(()=>{Xt();ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ny=new Dn(-1,1,1,-1,0,1),Vc=class extends Ct{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},sy=new Vc,yn=class{constructor(e){this._mesh=new U(sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ny)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Qa,cu=Et(()=>{Xt();ws();Qa=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tn.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var kr,el,hu=Et(()=>{ws();kr=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},el=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var tl,du=Et(()=>{Xt();Gc();cu();hu();tl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qa(Ts),this.copyPass.material.blending=Qi,this.timer=new vr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kr!==void 0&&(o instanceof kr?i=!0:o instanceof el&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var il,uu=Et(()=>{Xt();ws();il=class extends ui{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}});var fu,pu=Et(()=>{Xt();fu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var As,mu=Et(()=>{Xt();ws();Gc();pu();As=class s extends ui{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,o,{type:Wt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ft(r,o,{type:Wt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ft(r,o,{type:Wt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=fu;this.highPassUniforms=tn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tn.clone(Ts.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:Ts.vertexShader,fragmentShader:Ts.fragmentShader,premultipliedAlpha:!0,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Fi,this._fsQuad=new yn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new Gt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};As.BlurDirectionX=new ue(1,0);As.BlurDirectionY=new ue(0,1)});var Hr,gu=Et(()=>{Hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var nl,_u=Et(()=>{Xt();ws();gu();nl=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=tn.clone(Hr.uniforms),this.material=new ps({name:Hr.name,uniforms:this.uniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader}),this._fsQuad=new yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Er?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===br?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Un?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var xt,ni,ze,sn,sl,yu,xu,vu,Mu,Wc,Su,Eu,Rs=Et(()=>{xt={charcoal:1514272,industrialGray:3423042,concreteGray:5659488,mutedSteel:6715265,coldCyan:4507864,paleBlue:8641771,warningOrange:14254647,fadedYellow:12163656,rustBrown:7621429,emergencyRed:11025725,dirtyWhite:12171177,deepVoid:724498,css:{charcoal:"#171B20",industrialGray:"#343B42",concreteGray:"#565B60",mutedSteel:"#667781",coldCyan:"#44C8D8",paleBlue:"#83DCEB",warningOrange:"#D98237",fadedYellow:"#B99A48",rustBrown:"#744B35",emergencyRed:"#A83D3D",dirtyWhite:"#B9B7A9"}},ni={eyeHeight:1.68,radius:.42,height:1.85,walkSpeed:5.2,sprintSpeed:8.6,jumpVelocity:6.4,gravity:18.5,interactRange:3.4,carryDistance:2.05,throwForce:11.5},ze={PICK_UP:"pick_up",CARRY:"carry",DROP:"drop",THROW:"throw",INSERT_BATTERY:"insert_battery",OPEN_DOOR:"open_door",REPAIR_MACHINE:"repair_machine",ACTIVATE_TERMINAL:"activate_terminal",STORE_CRATE:"store_crate",DEFEND_THREAT:"defend_threat",SCAN_OBJECT:"scan_object",POWER_RELAY:"power_relay"},sn={[ze.PICK_UP]:"Pick Up Object",[ze.CARRY]:"Transport Object",[ze.DROP]:"Place Object",[ze.THROW]:"Hurl Projectile",[ze.INSERT_BATTERY]:"Install Battery",[ze.OPEN_DOOR]:"Operate Door Panel",[ze.REPAIR_MACHINE]:"Repair Machinery",[ze.ACTIVATE_TERMINAL]:"Access Terminal",[ze.STORE_CRATE]:"Shelve Cargo Crate",[ze.DEFEND_THREAT]:"Neutralize Threat",[ze.SCAN_OBJECT]:"Scan Environment",[ze.POWER_RELAY]:"Energize Relay"},sl=[{id:"cryo",name:"Cryo Wakeup Bay",xMin:-8,xMax:8,zMin:12,zMax:26,height:4.8,theme:"cryo"},{id:"atrium",name:"Central Atrium",xMin:-10,xMax:10,zMin:-4,zMax:12,height:6.8,theme:"hub"},{id:"storage_hall",name:"West Transfer Hall",xMin:-14,xMax:-10,zMin:1,zMax:7,height:4.4,theme:"corridor"},{id:"storage",name:"Storage & Salvage Bay",xMin:-32,xMax:-14,zMin:-4,zMax:16,height:5.8,theme:"storage"},{id:"relay_hall",name:"East Transfer Hall",xMin:10,xMax:14,zMin:1,zMax:7,height:4.4,theme:"corridor"},{id:"relay",name:"Auxiliary Relay Room",xMin:14,xMax:32,zMin:-4,zMax:16,height:5.8,theme:"maintenance"},{id:"corridor",name:"Main Spine Corridor",xMin:-32,xMax:32,zMin:-10,zMax:-4,height:5,theme:"corridor"},{id:"lab",name:"Server & Research Lab",xMin:-32,xMax:-12,zMin:-28,zMax:-10,height:5.6,theme:"lab"},{id:"power",name:"Reactor Power Hall",xMin:-12,xMax:12,zMin:-30,zMax:-10,height:8.6,theme:"power"},{id:"security",name:"Security & Defense Bay",xMin:12,xMax:32,zMin:-28,zMax:-10,height:5.6,theme:"security"}],yu=[{id:"DOOR_WAKE",label:"Cryo Airlock",x:0,z:12,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_HUB",label:"Atrium North Gate",x:0,z:-4,axis:"x",width:3.4,height:3.3,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_STG",label:"Storage Bulkhead",x:-10,z:4,axis:"z",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_RLY",label:"Relay Bulkhead",x:10,z:4,axis:"z",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_STG_N",label:"Storage North Link",x:-22,z:-4,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_RLY_N",label:"Relay North Link",x:22,z:-4,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_PWR",label:"Reactor Blast Door",x:0,z:-10,axis:"x",width:3.8,height:3.5,locked:!1,needsPower:!1,open:!1,keycard:!1},{id:"DOOR_LAB",label:"Research Lab Door",x:-22,z:-10,axis:"x",width:3.2,height:3.2,locked:!0,needsPower:!0,open:!1,keycard:!0},{id:"DOOR_SEC",label:"Security Bay Door",x:22,z:-10,axis:"x",width:3.2,height:3.2,locked:!1,needsPower:!1,open:!1,keycard:!1}],xu=[{id:"cryo_c",x:0,z:20,room:"cryo"},{id:"cryo_n",x:0,z:14.5,room:"cryo"},{id:"atrium_s",x:0,z:9.5,room:"atrium"},{id:"atrium_c",x:0,z:4,room:"atrium"},{id:"atrium_w",x:-7.2,z:4,room:"atrium"},{id:"atrium_e",x:7.2,z:4,room:"atrium"},{id:"atrium_n",x:0,z:-1.5,room:"atrium"},{id:"stg_hall",x:-12,z:4,room:"storage_hall"},{id:"stg_e",x:-16.5,z:4,room:"storage"},{id:"stg_c",x:-22.5,z:5.5,room:"storage"},{id:"stg_s",x:-22.5,z:12.2,room:"storage"},{id:"stg_w",x:-28,z:5.5,room:"storage"},{id:"stg_n",x:-22,z:-1.5,room:"storage"},{id:"rly_hall",x:12,z:4,room:"relay_hall"},{id:"rly_w",x:16.5,z:4,room:"relay"},{id:"rly_c",x:22.5,z:5.5,room:"relay"},{id:"rly_s",x:22.5,z:12.2,room:"relay"},{id:"rly_e",x:28,z:5.5,room:"relay"},{id:"rly_n",x:22,z:-1.5,room:"relay"},{id:"corr_w2",x:-28,z:-7,room:"corridor"},{id:"corr_w",x:-22,z:-7,room:"corridor"},{id:"corr_mw",x:-11,z:-7,room:"corridor"},{id:"corr_c",x:0,z:-7,room:"corridor"},{id:"corr_me",x:11,z:-7,room:"corridor"},{id:"corr_e",x:22,z:-7,room:"corridor"},{id:"corr_e2",x:28,z:-7,room:"corridor"},{id:"pwr_s",x:0,z:-12.6,room:"power"},{id:"pwr_sw",x:-7,z:-14.2,room:"power"},{id:"pwr_se",x:7,z:-14.2,room:"power"},{id:"pwr_w",x:-8.2,z:-20,room:"power"},{id:"pwr_e",x:8.2,z:-20,room:"power"},{id:"pwr_nw",x:-6.5,z:-25.2,room:"power"},{id:"lab_s",x:-22,z:-12.6,room:"lab"},{id:"lab_c",x:-22,z:-19,room:"lab"},{id:"lab_w",x:-28,z:-19,room:"lab"},{id:"lab_n",x:-22,z:-24.5,room:"lab"},{id:"sec_s",x:22,z:-12.6,room:"security"},{id:"sec_c",x:22,z:-19,room:"security"},{id:"sec_e",x:28,z:-19,room:"security"},{id:"sec_n",x:22,z:-24.5,room:"security"}],vu=[["cryo_c","cryo_n"],["cryo_n","atrium_s","DOOR_WAKE"],["atrium_s","atrium_c"],["atrium_c","atrium_w"],["atrium_c","atrium_e"],["atrium_c","atrium_n"],["atrium_s","atrium_w"],["atrium_s","atrium_e"],["atrium_n","atrium_w"],["atrium_n","atrium_e"],["atrium_w","stg_hall","DOOR_STG"],["stg_hall","stg_e"],["stg_e","stg_c"],["stg_c","stg_s"],["stg_c","stg_w"],["stg_c","stg_n"],["stg_e","stg_n"],["stg_w","stg_s"],["atrium_e","rly_hall","DOOR_RLY"],["rly_hall","rly_w"],["rly_w","rly_c"],["rly_c","rly_s"],["rly_c","rly_e"],["rly_c","rly_n"],["rly_w","rly_n"],["rly_e","rly_s"],["stg_n","corr_w","DOOR_STG_N"],["atrium_n","corr_c","DOOR_HUB"],["rly_n","corr_e","DOOR_RLY_N"],["corr_w2","corr_w"],["corr_w","corr_mw"],["corr_mw","corr_c"],["corr_c","corr_me"],["corr_me","corr_e"],["corr_e","corr_e2"],["corr_c","pwr_s","DOOR_PWR"],["pwr_s","pwr_sw"],["pwr_s","pwr_se"],["pwr_sw","pwr_w"],["pwr_se","pwr_e"],["pwr_w","pwr_nw"],["corr_w","lab_s","DOOR_LAB"],["lab_s","lab_c"],["lab_c","lab_w"],["lab_c","lab_n"],["corr_e","sec_s","DOOR_SEC"],["sec_s","sec_c"],["sec_c","sec_e"],["sec_c","sec_n"]],Mu={worker:{id:"worker",title:"WORKER",accent:12163656,accentHex:"#B99A48",speed:2.35,turnSpeed:3.1,visionRange:13.5,visionCos:.25,learningRate:.55,curiosity:.4,priorities:{carry:1.5,insert_battery:1.35,store_crate:1.45,open_door:.9,repair_machine:.4,defend_threat:.25,scan_object:.5},description:"Heavy-duty industrial hauler specialized in lifting, carrying, and organizing physical payloads."},engineer:{id:"engineer",title:"ENGINEER",accent:4507864,accentHex:"#44C8D8",speed:2.6,turnSpeed:3.5,visionRange:15,visionCos:.2,learningRate:.72,curiosity:.55,priorities:{insert_battery:1.65,repair_machine:1.7,power_relay:1.55,activate_terminal:1.3,open_door:1.15,carry:.95,store_crate:.5,defend_threat:.35,scan_object:.75},description:"Precision maintenance chassis equipped with manipulator claws to repair machinery and restore power circuits."},guard:{id:"guard",title:"GUARD",accent:11025725,accentHex:"#A83D3D",speed:2.2,turnSpeed:2.8,visionRange:16.5,visionCos:.15,learningRate:.48,curiosity:.35,priorities:{defend_threat:1.9,open_door:1,carry:.7,insert_battery:.85,repair_machine:.5,store_crate:.4,scan_object:.85},description:"Armored security unit designed to patrol chokepoints, neutralize hazards, and hurl heavy countermeasures."},explorer:{id:"explorer",title:"EXPLORER",accent:8641771,accentHex:"#83DCEB",speed:3.25,turnSpeed:4.2,visionRange:18,visionCos:0,learningRate:.68,curiosity:.92,priorities:{scan_object:1.65,open_door:1.45,activate_terminal:1.35,carry:.8,insert_battery:.95,store_crate:.65,repair_machine:.6,defend_threat:.4},description:"Lightweight recon scout that maps forgotten rooms, logs equipment locations, and shares memories with peers."},companion:{id:"companion",title:"COMPANION",accent:4507864,accentHex:"#44C8D8",speed:3,turnSpeed:4.5,visionRange:14.5,visionCos:-.1,learningRate:.9,curiosity:.88,priorities:{insert_battery:1.25,open_door:1.25,carry:1.15,repair_machine:1.1,store_crate:1,defend_threat:.9,activate_terminal:1.15,scan_object:1},description:"Expressive neural-mirror prototype. Stays near the operator, learns fastest, and adapts to any demonstrated workflow."}},Wc=[{id:"UNIT-C1",name:"Echo",type:"companion",x:-2.4,z:20.5,rotY:.9},{id:"UNIT-W1",name:"Mule",type:"worker",x:-4.2,z:3.8,rotY:.6},{id:"UNIT-W2",name:"Fork",type:"worker",x:-21.5,z:6.5,rotY:-.4},{id:"UNIT-E1",name:"Gauge",type:"engineer",x:20.8,z:4.2,rotY:2.3},{id:"UNIT-X1",name:"Scout",type:"explorer",x:1.8,z:-6.8,rotY:-1.57},{id:"UNIT-G1",name:"Aegis",type:"guard",x:21.8,z:-15.6,rotY:0}],Su={wake_pad:{id:"wake_pad",title:"LOG 01 // WAKE PROTOCOL",author:"Dr. M. Vance \u2014 Chief Systems Lead",timestamp:"DAY 412 \u2014 04:19 UTC",body:["If you are reading this, the auxiliary cryo-cell cycled successfully.","Project MIMIC was never about scripted automation. We stripped the hardcoded task trees out of six chassis archetypes and gave them an episodic mirror engine.","Show a unit what a task looks like \u2014 pick up a battery, toggle a bulkhead, slot a power core, even toss a crate at a malfunctioning node. Keep them in visual range. Watch their optic bracket lock on.","Start by restoring primary voltage to the Reactor Hall north of the Central Atrium. There is a charged cell on the bench beside you."]},atrium_terminal:{id:"atrium_terminal",title:"LOG 02 // FACILITY STATUS",author:"HELIX OS v4.7",timestamp:"AUTO-GENERATED DIAGNOSTIC",body:["POWER GRID: CRITICAL (12% reserve \u2014 Cryo & Emergency Beacons only).","\u2022 Reactor Hall (North): 3 core sockets offline. Inserting 1 cell restores main lighting & unlocks the Research Lab & Freight Lift. 3 cells achieve full resonance.","\u2022 Auxiliary Relay (East): Damaged transformer requires wrench repair + 1 charged battery.","\u2022 Security Bay (Northeast): Arc Pylon #4 discharging unshielded EMP bursts. Recommend heavy kinetic suppression or console override.","NOTE: Observed robot behavior propagates socially. Teach one chassis; others watching it will inherit the sequence."]},storage_pad:{id:"storage_pad",title:"LOG 03 // EMERGENT DRIFT",author:"K. Okafor \u2014 Logistics Foreman",timestamp:"DAY 398 \u2014 17:42 UTC",body:["I swear Mule and Fork stopped waiting for shift orders on Tuesday.","I stacked two yellow salvage crates onto the illuminated drop pad in Bay B while Mule was watching. Twenty minutes later, Fork copied Mule \u2014 except Fork tried stacking a coolant canister first and jammed its wrist.","They make mistakes when you rush a demonstration. Slow, clear steps with line of sight work best.","Also: someone locked the spare High-Output cell near the north shelves. Keep an eye on Scout \u2014 it remembers where everything is."]},relay_pad:{id:"relay_pad",title:"LOG 04 // REPAIR CASCADE",author:"S. Lindqvist \u2014 Field Engineer",timestamp:"DAY 405 \u2014 22:08 UTC",body:["Gauge picked up my repair cadence in three tries. First it watched me smack the junction housing with a torque wrench, then watched me seat the auxiliary battery.","When power browned out yesterday, nobody told it to check the East Relay. It just walked over, remembered the missing cell, and started signaling Mule to haul one from Storage.","We did not program a team. We just gave them memory and curiosity."]},security_pad:{id:"security_pad",title:"LOG 05 // INCIDENT REPORT #77",author:"Cmdr. R. Hale \u2014 Site Security",timestamp:"DAY 411 \u2014 01:03 UTC",body:["The evacuation was triggered after Arc Pylon #4 surged during an unscheduled overload test.","Aegis kept throwing empty crates at the pylon capacitor until the breaker tripped. Nobody had ever programmed a combat routine for thrown debris \u2014 Aegis saw a panic-stricken tech hurl a toolbox to clear a jam.","We pulled the plugs and left them in the dark. Except Echo. Echo stayed by Cryo Pod 01 and waited."]},lab_terminal:{id:"lab_terminal",title:"LOG 06 // THE MIMIC TRUTH",author:"Dr. M. Vance \u2014 FINAL ENTRY",timestamp:"DAY 412 \u2014 02:14 UTC",body:["You are not the last technician. We left one person in cryo so the robots would not lose the only thing they ever truly cared about: a teacher.","During the surge, the crew panicked and sealed the elevators. Instead of shutting down, the six units pooled their spatial memory, carried the last stable cells to your cryo pod, and kept you alive for fourteen months.","Every time you look inside their logs, you are looking at what they chose to keep from us.","Full power is yours. The freight lift on the east side of the Reactor Hall leads up to the Control Overlook \u2014 and the facility belongs to what you teach it next."]},overlook_terminal:{id:"overlook_terminal",title:"ARCHIVE // NEURAL ECHO SUMMARY",author:"PROJECT MIMIC CORE",timestamp:"LIVE TELEMETRY",body:["Surface relay beacon unlocked. You discovered the true reason you woke up alone.","From this overlook, observe your living ecosystem below \u2014 haulers, engineers, scouts, guards, and Echo executing the behaviors you demonstrated.","Keep experimenting: teach new chains, reset memories inside the inspection terminal, or watch two chassis improvise together."]}},Eu=[{id:"exit_cryo",title:"Exit Cryo Wakeup Bay",detail:"Grab the battery and operate the Cryo Airlock panel (E)."},{id:"restore_main",title:"Restore Main Reactor Power",detail:"Insert a charged battery into any Reactor Hall socket."},{id:"teach_robot",title:"Teach a Robot a Behavior",detail:"Demonstrate an action within line of sight of any robot until it learns."},{id:"robot_assist",title:"Witness Autonomous Help",detail:"Have a learned robot independently perform a useful action."},{id:"restore_full",title:"Achieve Full Power (3/3 + Relay)",detail:"Power all 3 reactor sockets and repair + energize the East Relay."},{id:"discover_truth",title:"Uncover What Happened",detail:"Enter the Research Lab (west corridor) and read the final log."}]});function xn(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ri(s){let e=document.createElement("canvas");return e.width=s,e.height=s,e}function oi(s,{repeatX:e=1,repeatY:t=1,isColor:i=!0}={}){let n=new wi(s);return n.wrapS=In,n.wrapT=In,n.repeat.set(e,t),n.anisotropy=4,n.colorSpace=i?Ot:Ci,n.needsUpdate=!0,n}function zn(s,e,t,{scratches:i=45,grime:n=30,rust:r=0,dust:o=18}={}){for(let a=0;a<n;a++){let l=t()*e,c=t()*e,h=10+t()*(e*.14),d=s.createRadialGradient(l,c,0,l,c,h),u=.04+t()*.08;d.addColorStop(0,`rgba(14,16,19,${u})`),d.addColorStop(1,"rgba(14,16,19,0)"),s.fillStyle=d,s.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<o;a++){let l=t()*e,c=t()*e,h=8+t()*(e*.12),d=s.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,`rgba(185,183,169,${.02+t()*.04})`),d.addColorStop(1,"rgba(185,183,169,0)"),s.fillStyle=d,s.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<r;a++){let l=t()*e,c=t()*e,h=4+t()*20,d=10+t()*55,u=s.createLinearGradient(l,c,l,c+d);u.addColorStop(0,`rgba(116,75,53,${.25+t()*.25})`),u.addColorStop(1,"rgba(116,75,53,0)"),s.fillStyle=u,s.fillRect(l-h*.5,c,h,d)}for(let a=0;a<i;a++){let l=t()*e,c=t()*e,h=6+t()*38,d=(t()-.5)*1.4;s.strokeStyle=t()>.35?`rgba(195,205,212,${.08+t()*.16})`:`rgba(16,18,22,${.12+t()*.2})`,s.lineWidth=.6+t()*1.1,s.beginPath(),s.moveTo(l,c),s.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),s.stroke()}}function bu(){let s=xn(41207),e=[],t=H=>(e.push(H),H),i=(H,$,j,te=1)=>{let le=xn(j),F=512,q=ri(F),Ee=ri(F),Ne=ri(F),re=q.getContext("2d"),oe=Ee.getContext("2d"),He=Ne.getContext("2d");re.fillStyle=H,re.fillRect(0,0,F,F),oe.fillStyle="#888",oe.fillRect(0,0,F,F),He.fillStyle="#b4b4b4",He.fillRect(0,0,F,F);for(let Ue=0;Ue<4200;Ue++){let Ae=le()*F,Y=le()*F,ie=le()>.5?255:0,ae=1+le()*2.2;re.fillStyle=`rgba(${ie},${ie},${ie},${.025+le()*.04})`,re.fillRect(Ae,Y,ae,ae),oe.fillStyle=`rgba(${ie},${ie},${ie},0.10)`,oe.fillRect(Ae,Y,ae,ae)}let Me=F/2;for(let Ue=0;Ue<2;Ue++)for(let Ae=0;Ae<2;Ae++){let Y=Ue*Me,ie=Ae*Me,ae=(le()-.5)*14;re.fillStyle=ae>0?`rgba(255,255,255,${ae/260})`:`rgba(0,0,0,${-ae/260})`,re.fillRect(Y+4,ie+4,Me-8,Me-8),re.strokeStyle="rgba(180,192,200,0.12)",re.lineWidth=2,re.strokeRect(Y+5,ie+5,Me-10,Me-10),re.strokeStyle="rgba(10,12,15,0.8)",re.lineWidth=5,re.strokeRect(Y,ie,Me,Me),oe.strokeStyle="#202020",oe.lineWidth=6,oe.strokeRect(Y,ie,Me,Me),He.strokeStyle="#ececec",He.lineWidth=6,He.strokeRect(Y,ie,Me,Me);for(let[Re,pe]of[[14,14],[Me-14,14],[14,Me-14],[Me-14,Me-14]])re.fillStyle="#23282e",re.beginPath(),re.arc(Y+Re,ie+pe,4,0,Math.PI*2),re.fill(),re.fillStyle=$,re.beginPath(),re.arc(Y+Re-.8,ie+pe-.8,1.8,0,Math.PI*2),re.fill(),oe.fillStyle="#ddd",oe.beginPath(),oe.arc(Y+Re,ie+pe,3.5,0,Math.PI*2),oe.fill()}for(let Ue=0;Ue<6*te;Ue++){let Ae=le()*F,Y=le()*F,ie=28+le()*68,ae=He.createRadialGradient(Ae,Y,0,Ae,Y,ie);ae.addColorStop(0,"rgba(42,42,42,0.58)"),ae.addColorStop(1,"rgba(180,180,180,0)"),He.fillStyle=ae,He.fillRect(Ae-ie,Y-ie,ie*2,ie*2);let Re=re.createRadialGradient(Ae,Y,0,Ae,Y,ie);Re.addColorStop(0,"rgba(12,16,20,0.22)"),Re.addColorStop(1,"rgba(12,16,20,0)"),re.fillStyle=Re,re.fillRect(Ae-ie,Y-ie,ie*2,ie*2)}for(let Ue=0;Ue<3*te;Ue++){let Ae=le()*F,Y=le()*F;re.strokeStyle="rgba(12,14,17,0.48)",oe.strokeStyle="#141414",re.lineWidth=1.4,oe.lineWidth=2,re.beginPath(),oe.beginPath(),re.moveTo(Ae,Y),oe.moveTo(Ae,Y);for(let ie=0;ie<5;ie++)Ae+=(le()-.5)*44,Y+=(le()-.5)*44,re.lineTo(Ae,Y),oe.lineTo(Ae,Y);re.stroke(),oe.stroke()}return zn(re,F,le,{scratches:40*te,grime:28*te,rust:5*te,dust:20}),{map:t(oi(q,{isColor:!0})),bumpMap:t(oi(Ee,{isColor:!1})),roughnessMap:t(oi(Ne,{isColor:!1}))}},n=(H,$,j,te,le=1)=>{let F=xn(te),q=512,Ee=ri(q),Ne=ri(q),re=ri(q),oe=Ee.getContext("2d"),He=Ne.getContext("2d"),Me=re.getContext("2d");oe.fillStyle=H,oe.fillRect(0,0,q,q),He.fillStyle="#808080",He.fillRect(0,0,q,q),Me.fillStyle="#9c9c9c",Me.fillRect(0,0,q,q);for(let Ae=0;Ae<600;Ae++){let Y=F()*q,ie=F()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.03)";oe.fillStyle=ie,oe.fillRect(Y,0,1+F()*2,q)}oe.fillStyle=$,oe.fillRect(0,q*.62,q,q*.38),He.fillStyle="#9e9e9e",He.fillRect(0,q*.62,q,q*.38),Me.fillStyle="#7e7e7e",Me.fillRect(0,q*.62,q,q*.38),j&&(oe.fillStyle=j,oe.fillRect(0,q*.585,q,q*.03),Me.fillStyle="#686868",Me.fillRect(0,q*.585,q,q*.03));for(let Ae of[0,128,256,384]){oe.fillStyle="rgba(0,0,0,0.34)",oe.fillRect(Ae,0,4,q),oe.fillStyle="rgba(220,230,240,0.08)",oe.fillRect(Ae+4,0,2,q),He.fillStyle="#383838",He.fillRect(Ae,0,5,q);for(let Y=0;Y<4;Y++){let ie=q*.72+Y*14;oe.fillStyle="#12161b",oe.fillRect(Ae+28,ie,72,6),He.fillStyle="#1c1c1c",He.fillRect(Ae+28,ie,72,6)}for(let Y of[18,q*.55,q*.65,q-20])for(let ie of[Ae+14,Ae+114])oe.fillStyle="#20262c",oe.beginPath(),oe.arc(ie,Y,3,0,Math.PI*2),oe.fill(),He.fillStyle="#d0d0d0",He.beginPath(),He.arc(ie,Y,3,0,Math.PI*2),He.fill()}let Ue=oe.createLinearGradient(0,q*.75,0,q);Ue.addColorStop(0,"rgba(10,12,15,0)"),Ue.addColorStop(1,`rgba(10,12,15,${.48*Math.min(1.4,le)})`),oe.fillStyle=Ue,oe.fillRect(0,q*.75,q,q*.25);for(let Ae=0;Ae<12*le;Ae++){let Y=F()*q,ie=40+F()*140,ae=oe.createLinearGradient(Y,0,Y,ie);ae.addColorStop(0,"rgba(18,22,26,0.38)"),ae.addColorStop(1,"rgba(18,22,26,0)"),oe.fillStyle=ae,oe.fillRect(Y,0,4+F()*12,ie)}for(let Ae=0;Ae<35*le;Ae++)oe.fillStyle="#2a3036",oe.fillRect(F()*q,q*.58+(F()-.5)*18,2+F()*10,2+F()*5);return zn(oe,q,F,{scratches:48*le,grime:20*le,rust:9*le,dust:16}),{map:t(oi(Ee,{isColor:!0})),bumpMap:t(oi(Ne,{isColor:!1})),roughnessMap:t(oi(re,{isColor:!1}))}},r=(H,$,j=6,te=50,le=.45)=>{let F=xn($),q=256,Ee=ri(q),Ne=ri(q),re=ri(q),oe=Ee.getContext("2d"),He=Ne.getContext("2d"),Me=re.getContext("2d");oe.fillStyle=H,oe.fillRect(0,0,q,q),He.fillStyle="#808080",He.fillRect(0,0,q,q);let Ue=Math.round(le*255);Me.fillStyle=`rgb(${Ue},${Ue},${Ue})`,Me.fillRect(0,0,q,q);for(let Ae=0;Ae<450;Ae++){let Y=F()*q;oe.fillStyle=F()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.035)",oe.fillRect(0,Y,q,1),Me.fillStyle=F()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)",Me.fillRect(0,Y,q,1)}return oe.strokeStyle="rgba(205,215,222,0.22)",oe.lineWidth=4,oe.strokeRect(3,3,q-6,q-6),He.strokeStyle="#9c9c9c",He.lineWidth=3,He.strokeRect(3,3,q-6,q-6),zn(oe,q,F,{scratches:te,grime:14,rust:j,dust:10}),{map:t(oi(Ee,{isColor:!0})),bumpMap:t(oi(Ne,{isColor:!1})),roughnessMap:t(oi(re,{isColor:!1}))}},o=()=>{let $=ri(256),j=$.getContext("2d");j.fillStyle="#1b1e22",j.fillRect(0,0,256,256),j.fillStyle="#b99a48",j.save();for(let te=-256;te<256*2;te+=48)j.beginPath(),j.moveTo(te,0),j.lineTo(te+24,0),j.lineTo(te+24-256,256),j.lineTo(te-256,256),j.closePath(),j.fill();return j.restore(),zn(j,256,xn(991),{scratches:45,grime:24,rust:8,dust:10}),t(oi($,{isColor:!0}))},a=()=>{let $=ri(256),j=ri(256),te=$.getContext("2d"),le=j.getContext("2d");te.fillStyle="#161b20",te.fillRect(0,0,256,256),le.fillStyle="#141414",le.fillRect(0,0,256,256),te.fillStyle="#475159",le.fillStyle="#c8c8c8";for(let F=0;F<256;F+=32)te.fillRect(F,0,8,256),te.fillRect(0,F,256,8),le.fillRect(F,0,8,256),le.fillRect(0,F,256,8);te.strokeStyle="#687681",te.lineWidth=1.5;for(let F=0;F<256;F+=32)te.strokeRect(F+1,0,6,256);return zn(te,256,xn(773),{scratches:28,grime:18,rust:14,dust:8}),{map:t(oi($,{isColor:!0})),bumpMap:t(oi(j,{isColor:!1}))}},l=()=>{let $=ri(256),j=ri(256),te=$.getContext("2d"),le=j.getContext("2d");te.fillStyle="#20262c",te.fillRect(0,0,256,256),te.strokeStyle="#111519",te.lineWidth=8,te.strokeRect(0,0,256,256),te.fillStyle="#2b323a",te.fillRect(18,18,220,220),te.strokeStyle="#404a53",te.lineWidth=2,te.strokeRect(24,24,208,208),te.fillStyle="#181c20";for(let F=44;F<212;F+=20)te.fillRect(40,F,176,7);return le.fillStyle="#505050",le.fillRect(0,0,256,256),le.fillStyle="#909090",le.fillRect(18,18,220,220),zn(te,256,xn(314),{scratches:15,grime:18,rust:4,dust:14}),{map:t(oi($,{isColor:!0})),bumpMap:t(oi(j,{isColor:!1}))}},c=(H,$,j="#44C8D8",te="#151a20")=>{let le=document.createElement("canvas");le.width=512,le.height=192;let F=le.getContext("2d");F.fillStyle=te,F.fillRect(0,0,512,192),F.strokeStyle=j,F.lineWidth=6,F.strokeRect(8,8,496,176),F.fillStyle=j,F.fillRect(8,8,26,176),F.fillStyle="#cfd4cf",F.font='bold 46px "Segoe UI", Arial, sans-serif',F.textBaseline="middle",F.fillText(H,54,74),F.fillStyle=j,F.font="600 26px Consolas, monospace",F.fillText($,54,134),zn(F,192,xn(H.length*91),{scratches:18,grime:8,rust:2,dust:6});let q=new wi(le);return q.colorSpace=Ot,q.needsUpdate=!0,t(q)},h=(H,$,j="#44C8D8")=>{let te=document.createElement("canvas");te.width=512,te.height=320;let le=te.getContext("2d");le.fillStyle="#071116",le.fillRect(0,0,512,320),le.fillStyle="rgba(68,200,216,0.05)";for(let q=0;q<320;q+=6)le.fillRect(0,q,512,2);le.strokeStyle=j,le.lineWidth=4,le.strokeRect(10,10,492,300),le.fillStyle=j,le.fillRect(10,10,492,46),le.fillStyle="#081217",le.font="bold 26px Consolas, monospace",le.fillText(H,24,42),le.fillStyle="#b9e8f0",le.font="19px Consolas, monospace",$.forEach((q,Ee)=>{le.fillText(q,26,94+Ee*34)});let F=new wi(te);return F.colorSpace=Ot,F.needsUpdate=!0,t(F)},d=i("#3d4349","#6c7780",101,1.1),u=i("#4c545b","#7da0ab",202,.45),f=i("#2f353b","#8f7245",303,1.4),m=n("#384149","#23282e","#44c8d8",401,.8),y=n("#343b42","#1f242a","#d98237",402,1.1),p=n("#3a3e41","#26282a","#b99a48",403,1.35),g=n("#4b5359","#2b3238","#83dceb",404,.55),v=n("#33383e","#202328","#a83d3d",405,1),T=n("#2e343a","#1b1f24","#d98237",406,1.25),x=r("#667781",501,5,55,.42),w=r("#242a31",502,6,45,.48),b=r("#694534",503,28,60,.82),_=r("#b99a48",504,10,62,.56),S=r("#c6722d",505,10,50,.55),P=r("#8f3434",506,8,52,.46),R=r("#b9b7a9",507,2,24,.34),L=r("#3b7f8c",508,4,34,.38),B=o(),D=a(),z=l(),k=(H,$,j)=>{let te=H.clone();return te.repeat.set($,j),te.needsUpdate=!0,t(te)},K=(H,$,j,te=.82,le=.18)=>t(new Ke({map:k(H.map,$,j),bumpMap:k(H.bumpMap,$,j),bumpScale:.035,roughnessMap:k(H.roughnessMap,$,j),roughness:te,metalness:le})),G=(H,$,j)=>t(new Ke({map:k(H.map,$,j),bumpMap:k(H.bumpMap,$,j),bumpScale:.04,roughnessMap:k(H.roughnessMap,$,j),roughness:.72,metalness:.28}));return{floorConcrete:K(d,4,4,.8,.16),floorLab:K(u,5,5,.55,.2),floorPower:K(f,6,5,.76,.26),wallHub:G(m,2,1),wallCorr:G(y,3,1),wallStorage:G(p,2,1),wallLab:G(g,2,1),wallSec:G(v,2,1),wallPower:G(T,3,1),ceiling:t(new Ke({map:k(z.map,4,4),bumpMap:k(z.bumpMap,4,4),bumpScale:.03,roughness:.84,metalness:.24})),grate:t(new Ke({map:k(D.map,3,3),bumpMap:k(D.bumpMap,3,3),bumpScale:.05,roughness:.62,metalness:.72})),hazard:t(new Ke({map:k(B,3,1),roughness:.68,metalness:.22})),steel:t(new Ke({map:x.map,bumpMap:x.bumpMap,bumpScale:.02,roughnessMap:x.roughnessMap,roughness:.45,metalness:.78})),darkMetal:t(new Ke({map:w.map,bumpMap:w.bumpMap,bumpScale:.02,roughnessMap:w.roughnessMap,roughness:.5,metalness:.72})),rust:t(new Ke({map:b.map,bumpMap:b.bumpMap,bumpScale:.04,roughnessMap:b.roughnessMap,roughness:.88,metalness:.45})),yellowMetal:t(new Ke({map:_.map,bumpMap:_.bumpMap,bumpScale:.025,roughnessMap:_.roughnessMap,roughness:.55,metalness:.48})),orangeMetal:t(new Ke({map:S.map,bumpMap:S.bumpMap,bumpScale:.025,roughnessMap:S.roughnessMap,roughness:.52,metalness:.46})),redArmor:t(new Ke({map:P.map,bumpMap:P.bumpMap,bumpScale:.025,roughnessMap:P.roughnessMap,roughness:.46,metalness:.58})),pearlShell:t(new Ke({map:R.map,bumpMap:R.bumpMap,bumpScale:.015,roughnessMap:R.roughnessMap,roughness:.34,metalness:.25})),cyanArmor:t(new Ke({map:L.map,bumpMap:L.bumpMap,bumpScale:.02,roughnessMap:L.roughnessMap,roughness:.38,metalness:.55})),rubber:t(new Ke({color:1514014,roughness:.92,metalness:.08})),copper:t(new Ke({color:10249796,roughness:.36,metalness:.85})),paper:t(new Ke({color:12762798,roughness:.95,metalness:0})),glass:t(new ms({color:10406356,transparent:!0,opacity:.26,roughness:.14,metalness:.08,transmission:0,reflectivity:.85,clearcoat:.8,clearcoatRoughness:.18,depthWrite:!1})),glassOptic:t(new ms({color:2110781,roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.72})),emissiveCyan:t(new Ke({color:4507864,emissive:4507864,emissiveIntensity:1.9,roughness:.2})),emissiveBlue:t(new Ke({color:8641771,emissive:8641771,emissiveIntensity:1.7,roughness:.2})),emissiveOrange:t(new Ke({color:14254647,emissive:14254647,emissiveIntensity:1.7,roughness:.25})),emissiveRed:t(new Ke({color:11025725,emissive:13911622,emissiveIntensity:1.8,roughness:.25})),emissiveOff:t(new Ke({color:1975596,emissive:395789,emissiveIntensity:.1,roughness:.5})),makeSignTexture:c,makeScreenTexture:h,makeWallMatClone:(H,$,j)=>G({hub:m,corr:y,storage:p,lab:g,sec:v,power:T}[H]||y,$,j),makeFloorMatClone:(H,$,j)=>K({concrete:d,lab:u,power:f}[H]||d,$,j,H==="lab"?.54:.8,.2),dispose:()=>{for(let H of e)H.dispose?.()}}}var Tu=Et(()=>{Xt()});var rl,wu=Et(()=>{rl=class{constructor(e=.65){this.ctx=null,this.master=null,this.volume=e,this.initialized=!1,this.muted=!1,this.droneGain=null,this.reactorGain=null,this.lastFootstep=0,this.lastServo=0}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(this.ctx.destination),this.startAmbience(),this.initialized=!0}catch{}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.05)}startAmbience(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter();this.droneGain=this.ctx.createGain(),t.type="sawtooth",t.frequency.value=46,i.type="triangle",i.frequency.value=69.3,n.type="lowpass",n.frequency.value=120,this.droneGain.gain.value=.08,t.connect(n),i.connect(n),n.connect(this.droneGain),this.droneGain.connect(this.master),t.start(e),i.start(e);let r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter();this.reactorGain=this.ctx.createGain(),r.type="sawtooth",r.frequency.value=92,o.type="bandpass",o.frequency.value=180,o.Q.value=2.5,this.reactorGain.gain.value=.008,r.connect(o),o.connect(this.reactorGain),this.reactorGain.connect(this.master),r.start(e);let a=this.ctx.sampleRate*2,l=this.ctx.createBuffer(1,a,this.ctx.sampleRate),c=l.getChannelData(0),h=0;for(let m=0;m<a;m++){let y=Math.random()*2-1;c[m]=(h+.02*y)/1.02,h=c[m],c[m]*=2.4}let d=this.ctx.createBufferSource();d.buffer=l,d.loop=!0;let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=260;let f=this.ctx.createGain();f.gain.value=.055,d.connect(u),u.connect(f),f.connect(this.master),d.start(e)}setReactorLevel(e){!this.reactorGain||!this.ctx||this.reactorGain.gain.setTargetAtTime(.01+e*.075,this.ctx.currentTime,.8)}_noiseBurst(e,t,i=1,n=.1){if(!this.ctx||!this.master)return;let r=this.ctx.currentTime,o=Math.max(128,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let u=0;u<o;u++)l[u]=Math.random()*2-1;let c=this.ctx.createBufferSource();c.buffer=a;let h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t,h.Q.value=i;let d=this.ctx.createGain();d.gain.setValueAtTime(n,r),d.gain.exponentialRampToValueAtTime(8e-4,r+e),c.connect(h),h.connect(d),d.connect(this.master),c.start(r),c.stop(r+e)}playFootstep(e=!1){if(!this.ctx||!this.master)return;let t=performance.now(),i=e?290:450;if(t-this.lastFootstep<i)return;this.lastFootstep=t;let n=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";let a=75+Math.random()*22;r.frequency.setValueAtTime(a,n),r.frequency.exponentialRampToValueAtTime(34,n+.09),o.gain.setValueAtTime(e?.16:.1,n),o.gain.exponentialRampToValueAtTime(.001,n+.11),r.connect(o),o.connect(this.master),r.start(n),r.stop(n+.12),this._noiseBurst(.06,950+Math.random()*350,2.2,e?.055:.032)}playJump(){this._noiseBurst(.14,420,1.5,.07)}playLand(e=.7){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.frequency.setValueAtTime(92,t),i.frequency.exponentialRampToValueAtTime(28,t+.14),n.gain.setValueAtTime(.18*Math.min(1,e),t),n.gain.exponentialRampToValueAtTime(.001,t+.16),i.connect(n),n.connect(this.master),i.start(t),i.stop(t+.17)}playPickup(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(520,e+.09),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.12),this._noiseBurst(.05,1600,3,.04)}playDrop(e=!1,t=1){if(!this.ctx||!this.master)return;let i=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?115:190,i),n.frequency.exponentialRampToValueAtTime(e?32:55,i+.15),r.gain.setValueAtTime((e?.2:.11)*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.16),n.connect(r),r.connect(this.master),n.start(i),n.stop(i+.17),this._noiseBurst(.08,e?520:1200,1.8,(e?.09:.04)*t)}playDoor(e=!0){if(!this.ctx||!this.master)return;let t=this.ctx.currentTime;this._noiseBurst(.45,e?1400:900,1.2,.085);let i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e?78:138,t),i.frequency.linearRampToValueAtTime(e?145:70,t+.55);let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=320,n.gain.setValueAtTime(.08,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(r),r.connect(n),n.connect(this.master),i.start(t),i.stop(t+.62)}playBatteryInsert(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime;[220,330,440,660].forEach((i,n)=>{let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";let a=e+n*.065;r.frequency.setValueAtTime(i,a),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.28),r.connect(o),o.connect(this.master),r.start(a),r.stop(a+.3)})}playPowerRestore(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(42,e),t.frequency.exponentialRampToValueAtTime(210,e+1.8);let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(1200,e+1.7),i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.18,e+.4),i.gain.exponentialRampToValueAtTime(.001,e+2.3),t.connect(n),n.connect(i),i.connect(this.master),t.start(e),t.stop(e+2.35),this.playBatteryInsert()}playRepairWrench(){if(this._noiseBurst(.1,2200,4.5,.09),!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(180,e+.09),i.gain.setValueAtTime(.07,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.12)}playSpark(e=.7){this._noiseBurst(.09,3400+Math.random()*1600,2,.06*e)}playRobotChirp(e="companion",t="curious",i=1){if(!this.ctx||!this.master)return;let n=this.ctx.currentTime,o={worker:210,engineer:360,guard:145,explorer:520,companion:440}[e]||360,a={curious:[1,1.25],learn:[1,1.25,1.5,1.85],confused:[1.15,.85,.92],alert:[1.4,1.4,1.1],happy:[1,1.33,1.5],share:[1.2,1.5,1.2]};(a[t]||a.curious).forEach((c,h)=>{let d=this.ctx.createOscillator(),u=this.ctx.createGain();d.type=e==="guard"?"square":e==="worker"?"triangle":"sine";let f=n+h*.075;d.frequency.setValueAtTime(o*c,f),d.frequency.exponentialRampToValueAtTime(o*c*1.06,f+.055),u.gain.setValueAtTime(.06*i,f),u.gain.exponentialRampToValueAtTime(.001,f+.085),d.connect(u),u.connect(this.master),d.start(f),d.stop(f+.095)})}playServo(e=.5){if(!this.ctx||!this.master)return;let t=performance.now();if(t-this.lastServo<380)return;this.lastServo=t;let i=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(160,i),n.frequency.linearRampToValueAtTime(220,i+.09);let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=600,r.gain.setValueAtTime(.018*e,i),r.gain.exponentialRampToValueAtTime(.001,i+.1),n.connect(o),o.connect(r),r.connect(this.master),n.start(i),n.stop(i+.12)}playUiClick(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(680,e),t.frequency.exponentialRampToValueAtTime(420,e+.04),i.gain.setValueAtTime(.05,e),i.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(i),i.connect(this.master),t.start(e),t.stop(e+.06)}playDenied(){if(!this.ctx||!this.master)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="square";let r=e+t*.11;i.frequency.setValueAtTime(180-t*35,r),n.gain.setValueAtTime(.075,r),n.gain.exponentialRampToValueAtTime(.001,r+.09),i.connect(n),n.connect(this.master),i.start(r),i.stop(r+.1)}}}});function Au(s="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d"),n=i.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,s),n.addColorStop(.45,s.replace(",1)",",0.45)")),n.addColorStop(1,e),i.fillStyle=n,i.fillRect(0,0,64,64);let r=new wi(t);return r.needsUpdate=!0,r}var ol,Ru=Et(()=>{Xt();ol=class{constructor(e){this.scene=e,this.dotTex=Au("rgba(255,255,255,1)","rgba(255,255,255,0)"),this.steamTex=Au("rgba(210,224,232,1)","rgba(180,200,210,0)"),this.dustCount=460;let t=new Float32Array(this.dustCount*3);this.dustSeed=new Float32Array(this.dustCount);for(let d=0;d<this.dustCount;d++)t[d*3]=(Math.random()-.5)*62,t[d*3+1]=.4+Math.random()*5.8,t[d*3+2]=-28+Math.random()*52,this.dustSeed[d]=Math.random()*Math.PI*2;let i=new Ct;i.setAttribute("position",new Vt(t,3));let n=new dn({color:12044756,map:this.dotTex,size:.085,transparent:!0,opacity:.34,depthWrite:!1,blending:Bi});this.dustPoints=new Pn(i,n),this.scene.add(this.dustPoints),this.maxSparks=220,this.sparks=Array.from({length:this.maxSparks},()=>({active:!1,life:0,maxLife:.5,px:0,py:-99,pz:0,vx:0,vy:0,vz:0}));let r=new Float32Array(this.maxSparks*3),o=new Float32Array(this.maxSparks*3);this.sparkGeo=new Ct,this.sparkGeo.setAttribute("position",new Vt(r,3)),this.sparkGeo.setAttribute("color",new Vt(o,3));let a=new dn({size:.14,map:this.dotTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Bi});this.sparkPoints=new Pn(this.sparkGeo,a),this.sparkPoints.frustumCulled=!1,this.scene.add(this.sparkPoints),this.maxSteam=120,this.steams=Array.from({length:this.maxSteam},()=>({active:!1,life:0,maxLife:1.5,px:0,py:-99,pz:0,vx:0,vy:0,vz:0,r:.8,g:.9,b:.95}));let l=new Float32Array(this.maxSteam*3),c=new Float32Array(this.maxSteam*3);this.steamGeo=new Ct,this.steamGeo.setAttribute("position",new Vt(l,3)),this.steamGeo.setAttribute("color",new Vt(c,3));let h=new dn({size:.72,map:this.steamTex,vertexColors:!0,transparent:!0,opacity:.24,depthWrite:!1});this.steamPoints=new Pn(this.steamGeo,h),this.steamPoints.frustumCulled=!1,this.scene.add(this.steamPoints),this.steamEmitters=[],this.sparkEmitters=[],this.time=0}addSteamEmitter(e,t,i=.22,n=[.75,.85,.9]){this.steamEmitters.push({pos:e.clone(),dir:t.clone(),interval:i,timer:Math.random()*i,color:n})}addSparkEmitter(e,t=1.6,i=16754252){this.sparkEmitters.push({pos:e.clone(),interval:t,timer:Math.random()*t,hex:i,active:!0})}emitSparks(e,t=14,i=16756053,n=3.8){let r=new Ge(i),o=0;for(let a=0;a<this.maxSparks&&o<t;a++){let l=this.sparks[a];if(!l.active){l.active=!0,l.life=0,l.maxLife=.28+Math.random()*.42,l.px=e.x+(Math.random()-.5)*.14,l.py=e.y+(Math.random()-.5)*.14,l.pz=e.z+(Math.random()-.5)*.14,l.vx=(Math.random()-.5)*n,l.vy=1.2+Math.random()*n*.85,l.vz=(Math.random()-.5)*n;let c=a*3;this.sparkGeo.attributes.color.array[c]=r.r,this.sparkGeo.attributes.color.array[c+1]=r.g,this.sparkGeo.attributes.color.array[c+2]=r.b,o++}}this.sparkGeo.attributes.color.needsUpdate=!0}emitSteam(e,t,i=[.75,.85,.9]){for(let n=0;n<this.maxSteam;n++){let r=this.steams[n];if(!r.active){r.active=!0,r.life=0,r.maxLife=1.3+Math.random()*.9,r.px=e.x+(Math.random()-.5)*.12,r.py=e.y+(Math.random()-.5)*.12,r.pz=e.z+(Math.random()-.5)*.12,r.vx=t.x*(.7+Math.random()*.55)+(Math.random()-.5)*.22,r.vy=t.y*(.7+Math.random()*.55)+.18+Math.random()*.25,r.vz=t.z*(.7+Math.random()*.55)+(Math.random()-.5)*.22,r.r=i[0],r.g=i[1],r.b=i[2];return}}}update(e,t=null,i=null){this.time+=e;let n=this.dustPoints.geometry.attributes.position.array;for(let c=0;c<this.dustCount;c++){let h=c*3,d=this.dustSeed[c];n[h]+=Math.sin(this.time*.25+d)*e*.08,n[h+1]+=Math.cos(this.time*.22+d*1.4)*e*.05,n[h+2]+=Math.sin(this.time*.18+d*.9)*e*.06}this.dustPoints.geometry.attributes.position.needsUpdate=!0;for(let c of this.steamEmitters)c.timer-=e,c.timer<=0&&(c.timer=c.interval+Math.random()*.1,this.emitSteam(c.pos,c.dir,c.color));for(let c of this.sparkEmitters)if(c.active&&(c.timer-=e,c.timer<=0&&(c.timer=c.interval*(.65+Math.random()*.9),this.emitSparks(c.pos,9,c.hex,3.2),t&&i))){let h=i.distanceTo(c.pos);h<15&&t.playSpark(Math.max(.1,1-h/15)*.55)}let r=this.sparkGeo.attributes.position.array,o=this.sparkGeo.attributes.color.array;for(let c=0;c<this.maxSparks;c++){let h=this.sparks[c],d=c*3;if(!h.active){r[d+1]=-999;continue}if(h.life+=e,h.life>=h.maxLife){h.active=!1,r[d+1]=-999;continue}h.vy-=9.5*e,h.px+=h.vx*e,h.py+=h.vy*e,h.pz+=h.vz*e,h.py<.04&&(h.py=.04,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6);let u=1-h.life/h.maxLife;r[d]=h.px,r[d+1]=h.py,r[d+2]=h.pz,o[d]*=.985,o[d+1]*=.97,o[d+2]*=.94+u*.02}this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0;let a=this.steamGeo.attributes.position.array,l=this.steamGeo.attributes.color.array;for(let c=0;c<this.maxSteam;c++){let h=this.steams[c],d=c*3;if(!h.active){a[d+1]=-999;continue}if(h.life+=e,h.life>=h.maxLife){h.active=!1,a[d+1]=-999;continue}h.px+=h.vx*e,h.py+=h.vy*e,h.pz+=h.vz*e,h.vx*=.96,h.vz*=.96;let u=h.life/h.maxLife,f=Math.sin(u*Math.PI);a[d]=h.px,a[d+1]=h.py,a[d+2]=h.pz,l[d]=h.r*f,l[d+1]=h.g*f,l[d+2]=h.b*f}this.steamGeo.attributes.position.needsUpdate=!0,this.steamGeo.attributes.color.needsUpdate=!0}dispose(){this.dotTex.dispose(),this.steamTex.dispose(),this.dustPoints.geometry.dispose(),this.dustPoints.material.dispose(),this.sparkGeo.dispose(),this.sparkPoints.material.dispose(),this.steamGeo.dispose(),this.steamPoints.material.dispose()}}});function vn(s,e,t,i,n,r=null,o=10){let a=new C().subVectors(t,e),l=a.length();if(l<.01)return null;let c=new lt,h=new qe(i,i,l,o),d=new U(h,n);if(d.castShadow=!1,d.receiveShadow=!0,c.add(d),r&&l>1.2){let f=new qe(i*1.28,i*1.28,.14,o),m=Math.max(2,Math.floor(l/3.2));for(let y=0;y<m;y++){let p=-.45+.9*y/Math.max(1,m-1),g=new U(f,r);g.position.y=l*p,c.add(g)}}let u=new C().addVectors(e,t).multiplyScalar(.5);return c.position.copy(u),c.quaternion.setFromUnitVectors(new C(0,1,0),a.normalize()),s.add(c),c}function Gr(s,e,t,i=.85,n=.032,r){let o=new C().addVectors(e,t).multiplyScalar(.5);o.y-=i;let a=new C().lerpVectors(e,t,.25);a.y-=i*.78;let l=new C().lerpVectors(e,t,.75);l.y-=i*.78;let c=new ds([e,a,o,l,t]),h=new fr(c,16,n,6,!1),d=new U(h,r);return s.add(d),d}function Vr(s,e,t,i,n,r,o,a,l=.055){let c=new qe(n,r,o,18,1,!0);c.translate(0,-o/2,0);let h=new Fi({color:a,transparent:!0,opacity:l,side:_i,depthWrite:!1,blending:Bi}),d=new U(c,h);return d.position.copy(e),d.rotation.set(t,0,i),s.add(d),d}function Qe(s,e,t,i=.04,n=2){let r=Math.min(i,s*.2,e*.2,t*.2),o=new us,a=-s/2,l=-e/2;o.moveTo(a+r,l),o.lineTo(a+s-r,l),o.quadraticCurveTo(a+s,l,a+s,l+r),o.lineTo(a+s,l+e-r),o.quadraticCurveTo(a+s,l+e,a+s-r,l+e),o.lineTo(a+r,l+e),o.quadraticCurveTo(a,l+e,a,l+e-r),o.lineTo(a,l+r),o.quadraticCurveTo(a,l,a+r,l);let c=new dr(o,{depth:Math.max(.01,t-r*2),bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:n});return c.center(),c}function Cu(s,e,t,i,n,r,o="solid"){return{minX:s,minY:e,minZ:t,maxX:i,maxY:n,maxZ:r,tag:o}}var al=Et(()=>{Xt()});var ll,Iu=Et(()=>{Xt();Rs();al();ll=class{constructor(e,t,i){this.scene=e,this.mats=t,this.particles=i,this.root=new lt,this.scene.add(this.root),this.colliders=[],this.sightBlockers=[],this.surfaces=[],this.interactables=[],this.doors=new Map,this.sockets=new Map,this.flickerLights=[],this.roomLights=[],this.conduitMats=[],this.cameras=[],this.turbineRotor=null,this.turbineCoreMat=null,this.holoRing=null,this.holoNodes=[],this.labCoreRings=[],this.arcPylon=null,this.elevator=null,this.salvagePad=null,this.relayRepair=null,this.secConsole=null,this.powerLevel=0,this.relayRepaired=!1,this.relayPowered=!1,this.pylonActive=!0,this.pylonHp=3,this.salvageCount=0,this.time=0,this._buildRooms(),this._buildWallsAndDoors(),this._buildArchitectureDetails(),this._buildCryoBay(),this._buildAtrium(),this._buildStorageBay(),this._buildRelayRoom(),this._buildCorridor(),this._buildPowerHall(),this._buildResearchLab(),this._buildSecurityBay(),this._buildLighting()}_addCollider(e,t,i,n,r,o,a=!0,l="wall"){let c=Cu(e,t,i,n,r,o,l);return this.colliders.push(c),a&&this.sightBlockers.push(c),c}_addMeshBox(e,t,i,n,r,o,a,{collide:l=!0,blocksSight:c=!0,castShadow:h=!1,receiveShadow:d=!0,tag:u="solid"}={}){let f=new U(new Ie(e,t,i),a);return f.position.set(n,r,o),f.castShadow=h,f.receiveShadow=d,this.root.add(f),l&&this._addCollider(n-e/2,r-t/2,o-i/2,n+e/2,r+t/2,o+i/2,c,u),f}_buildRooms(){let e={cryo:"floorLab",hub:"floorConcrete",corridor:"floorConcrete",storage:"floorConcrete",maintenance:"floorPower",lab:"floorLab",power:"floorPower",security:"floorConcrete"};for(let t of sl){let i=t.xMax-t.xMin,n=t.zMax-t.zMin,r=(t.xMin+t.xMax)*.5,o=(t.zMin+t.zMax)*.5,a=e[t.theme]==="floorLab"?"lab":e[t.theme]==="floorPower"?"power":"concrete",l=this.mats.makeFloorMatClone(a,Math.max(1,Math.round(i/4)),Math.max(1,Math.round(n/4))),c=new U(new ti(i,n),l);c.rotation.x=-Math.PI*.5,c.position.set(r,0,o),c.receiveShadow=!0,this.root.add(c);let h=this.mats.ceiling.clone();h.map=this.mats.ceiling.map.clone(),h.map.repeat.set(Math.max(1,Math.round(i/3.5)),Math.max(1,Math.round(n/3.5))),h.map.needsUpdate=!0;let d=new U(new ti(i,n),h);d.rotation.x=Math.PI*.5,d.position.set(r,t.height,o),this.root.add(d)}}_buildWallSegment(e,t,i,n,r,o,a=[]){let c=[...a].sort((u,f)=>u.pos-f.pos),h=i,d=(u,f,m,y,p=!1)=>{let g=f-u,v=y-m;if(g<.05||v<.05)return;let T=(u+f)*.5,x=(m+y)*.5;if(p){let R=e==="x"?g:.08,L=e==="x"?.08:g,B=e==="x"?T:t,D=e==="x"?t:T,z=new U(new Ie(R,v,L),this.mats.glass);z.position.set(B,x,D),this.root.add(z),this._addCollider(B-R/2-.14,m,D-L/2-.14,B+R/2+.14,y,D+L/2+.14,!1,"glass");let k=Math.max(1,Math.floor(g/2.6));for(let K=1;K<k;K++){let G=u+g*K/k,ne=e==="x"?G:t,H=e==="x"?t:G,$=new U(new Ie(e==="x"?.12:.22,v,e==="x"?.22:.12),this.mats.darkMetal);$.position.set(ne,x,H),this.root.add($)}return}let w=e==="x"?g:.56,b=e==="x"?.56:g,_=e==="x"?T:t,S=e==="x"?t:T,P=this.mats.makeWallMatClone(o,Math.max(1,Math.round(g/4.2)),1);this._addMeshBox(w,v,b,_,x,S,P,{collide:!0,blocksSight:!0,receiveShadow:!0})};for(let u of c){let f=u.pos-u.width*.5,m=u.pos+u.width*.5;if(d(h,f,0,r,!1),u.type==="window"){d(f,m,0,u.sill??1.15,!1),d(f,m,u.sill??1.15,u.top??3.3,!0),d(f,m,u.top??3.3,r,!1);let y=e==="x"?u.pos:t,p=e==="x"?t:u.pos,g=e==="x"?u.width+.12:.56+.12,v=e==="x"?.56+.12:u.width+.12,T=new U(new Ie(g,.12,v),this.mats.steel);T.position.set(y,u.sill??1.15,p),this.root.add(T);let x=T.clone();x.position.y=u.top??3.3,this.root.add(x)}else d(f,m,u.height,r,!1);h=m}d(h,n,0,r,!1)}_buildWallsAndDoors(){this._buildWallSegment("x",26,-8.3,8.3,4.8,"lab"),this._buildWallSegment("z",-8,12,26,4.8,"lab"),this._buildWallSegment("z",8,12,26,4.8,"lab"),this._buildWallSegment("x",12,-10,10,6.8,"hub",[{type:"window",pos:-4.8,width:3.4,sill:1.2,top:3.2},{type:"door",pos:0,width:3.2,height:3.2},{type:"window",pos:4.8,width:3.4,sill:1.2,top:3.2}]),this._buildWallSegment("z",-10,-4,12,6.8,"hub",[{type:"window",pos:-.6,width:3.2,sill:1.3,top:3.3},{type:"door",pos:4,width:3.2,height:3.2},{type:"window",pos:8.6,width:3.2,sill:1.3,top:3.3}]),this._buildWallSegment("z",10,-4,12,6.8,"hub",[{type:"window",pos:-.6,width:3.2,sill:1.3,top:3.3},{type:"door",pos:4,width:3.2,height:3.2},{type:"window",pos:8.6,width:3.2,sill:1.3,top:3.3}]),this._buildWallSegment("x",1,-14.3,-9.7,4.6,"corr"),this._buildWallSegment("x",7,-14.3,-9.7,4.6,"corr"),this._buildWallSegment("x",1,9.7,14.3,4.6,"corr"),this._buildWallSegment("x",7,9.7,14.3,4.6,"corr"),this._buildWallSegment("z",-32,-4,16,5.8,"storage"),this._buildWallSegment("x",16,-32.3,-13.7,5.8,"storage"),this._buildWallSegment("z",-14,-4,16,5.8,"storage",[{type:"door",pos:4,width:3.6,height:3.3}]),this._buildWallSegment("z",32,-4,16,5.8,"power"),this._buildWallSegment("x",16,13.7,32.3,5.8,"power"),this._buildWallSegment("z",14,-4,16,5.8,"power",[{type:"door",pos:4,width:3.6,height:3.3}]),this._buildWallSegment("x",-4,-32.3,-14,5.8,"storage",[{type:"door",pos:-22,width:3.2,height:3.2}]),this._buildWallSegment("x",-4,-14,-10,5,"corr"),this._buildWallSegment("x",-4,-10,10,6.8,"hub",[{type:"window",pos:-5.4,width:4,sill:1.1,top:3.5},{type:"door",pos:0,width:3.4,height:3.3},{type:"window",pos:5.4,width:4,sill:1.1,top:3.5}]),this._buildWallSegment("x",-4,10,14,5,"corr"),this._buildWallSegment("x",-4,14,32.3,5.8,"power",[{type:"door",pos:22,width:3.2,height:3.2}]),this._buildWallSegment("z",-32,-10.3,-3.7,5,"corr"),this._buildWallSegment("z",32,-10.3,-3.7,5,"corr"),this._buildWallSegment("x",-10,-32.3,-12,5.6,"lab",[{type:"window",pos:-27.4,width:4,sill:1.15,top:3.3},{type:"door",pos:-22,width:3.2,height:3.2},{type:"window",pos:-16.6,width:4,sill:1.15,top:3.3}]),this._buildWallSegment("x",-10,-12,12,8.6,"power",[{type:"window",pos:-6.8,width:5.8,sill:1.1,top:4.3},{type:"door",pos:0,width:3.8,height:3.5},{type:"window",pos:6.8,width:5.8,sill:1.1,top:4.3}]),this._buildWallSegment("x",-10,12,32.3,5.6,"sec",[{type:"window",pos:16.6,width:4,sill:1.15,top:3.3},{type:"door",pos:22,width:3.2,height:3.2},{type:"window",pos:27.4,width:4,sill:1.15,top:3.3}]),this._buildWallSegment("z",-32,-28.3,-10,5.6,"lab"),this._buildWallSegment("x",-28,-32.3,-12,5.6,"lab"),this._buildWallSegment("z",-12,-30.3,-10,8.6,"power"),this._buildWallSegment("x",-30,-12.3,12.3,8.6,"power"),this._buildWallSegment("z",12,-30.3,-10,8.6,"power"),this._buildWallSegment("z",32,-28.3,-10,5.6,"sec"),this._buildWallSegment("x",-28,12,32.3,5.6,"sec");for(let e of yu)this._createDoor(e)}_createDoor(e){let t=new lt;t.position.set(e.x,0,e.z),e.axis==="z"&&(t.rotation.y=Math.PI*.5),this.root.add(t);let i=Qe(.32,e.height+.16,.78,.04,1),n=new U(i,this.mats.darkMetal);n.position.set(-e.width*.5-.12,e.height*.5+.08,0);let r=n.clone();r.position.x=e.width*.5+.12;let o=new U(Qe(e.width+.62,.36,.82,.04,1),this.mats.darkMetal);o.position.set(0,e.height+.18,0);let a=new U(new Ie(e.width+.2,.12,.84),this.mats.hazard);a.position.set(0,e.height+.02,0),t.add(n,r,o,a);let l=e.width*.5-.01,c=Qe(l,e.height-.04,.22,.03,1),h=e.id==="DOOR_PWR"?this.mats.yellowMetal:e.id==="DOOR_LAB"?this.mats.cyanArmor:this.mats.steel,d=new U(c,h);d.position.set(-l*.5-.01,e.height*.5,0),d.castShadow=!0;let u=new U(c,h);u.position.set(l*.5+.01,e.height*.5,0),u.castShadow=!0;let f=this.mats.darkMetal;for(let b of[d,u]){let _=new U(new Ie(l*.85,.14,.26),f);_.position.y=-.35,b.add(_);let S=new U(new Ie(l*.45,.46,.25),this.mats.glass);S.position.y=.42,b.add(S)}t.add(d,u);let m=new Ke({color:e.locked?11025725:4507864,emissive:e.locked?13188927:4507864,emissiveIntensity:2}),y=new U(new Ie(e.width*.65,.1,.88),m);y.position.set(0,e.height+.36,0),t.add(y);let p=[{lx:e.width*.5+.48,lz:.38,ry:0},{lx:-(e.width*.5+.48),lz:-.38,ry:Math.PI}],g=[];for(let b of p){let _=new U(Qe(.28,.44,.12,.02,1),this.mats.darkMetal);_.position.set(b.lx,1.32,b.lz),_.rotation.y=b.ry;let S=new U(new Ie(.16,.16,.06),m);S.position.set(0,.04,.06),_.add(S),_.userData.interact={type:"door_panel",doorId:e.id,label:e.label},S.userData.interact={type:"door_panel",doorId:e.id,label:e.label},t.add(_),this.interactables.push(_,S),g.push(_)}let v=e.axis==="x"?e.width:.45,T=e.axis==="x"?.45:e.width,x=this._addCollider(e.x-v/2,0,e.z-T/2,e.x+v/2,e.height,e.z+T/2,!0,"door"),w=g.map(b=>{let _=new C;return b.getWorldPosition(_),_});this.doors.set(e.id,{...e,group:t,leftLeaf:d,rightLeaf:u,leafW:l,statusMat:m,openAmount:e.open?1:0,collider:x,panelPositions:w,autoCloseTimer:0})}setDoorOpen(e,t){let i=this.doors.get(e);return!i||i.locked&&t?!1:(i.open===t||(i.open=t,i.autoCloseTimer=t?16:0),!0)}unlockDoor(e){let t=this.doors.get(e);t&&(t.locked=!1,t.statusMat.color.setHex(4507864),t.statusMat.emissive.setHex(4507864))}_addSign(e,t,i,n,r,o,a=0,l=2.6,c=.92){let h=this.mats.makeSignTexture(e,t,i),d=new Ke({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.48,roughness:.4}),u=new U(new Ie(l,c,.08),[this.mats.darkMetal,this.mats.darkMetal,this.mats.darkMetal,this.mats.darkMetal,d,this.mats.darkMetal]);u.position.set(n,r,o),u.rotation.y=a,this.root.add(u)}_addWorkbench(e,t,i=0,n=2.2,r=1){let o=new lt;o.position.set(e,0,t),o.rotation.y=i;let a=new U(Qe(n,.1,r,.02,1),this.mats.steel);a.position.y=.87,a.castShadow=!0,a.receiveShadow=!0,o.add(a);let l=new Ie(.1,.84,.1);for(let u of[-n*.44,n*.44])for(let f of[-r*.4,r*.4]){let m=new U(l,this.mats.darkMetal);m.position.set(u,.42,f),o.add(m)}let c=new U(new Ie(n*.88,.05,r*.78),this.mats.darkMetal);c.position.y=.25,o.add(c),this.root.add(o);let h=Math.abs(Math.cos(i))*(n*.5)+Math.abs(Math.sin(i))*(r*.5),d=Math.abs(Math.sin(i))*(n*.5)+Math.abs(Math.cos(i))*(r*.5);this._addCollider(e-h,0,t-d,e+h,.92,t+d,!1,"bench"),this.surfaces.push({minX:e-h,maxX:e+h,minZ:t-d,maxZ:t+d,y:.92,id:"bench"})}_addTerminal(e,t,i,n,r,o,a,l="#44C8D8",c=null){let h=new lt;h.position.set(i,0,n),h.rotation.y=r,this.root.add(h);let d=new U(Qe(.95,1.05,.62,.04,1),this.mats.darkMetal);d.position.y=.525,d.castShadow=!0,h.add(d);let u=new U(Qe(1.02,.08,.56,.02,1),this.mats.steel);u.position.set(0,1.06,.14),u.rotation.x=.2,h.add(u);let f=new U(new Ie(.56,.02,.22),this.mats.rubber);f.position.set(0,1.11,.22),f.rotation.x=.2,h.add(f);let m=new U(Qe(1.08,.72,.12,.03,1),this.mats.darkMetal);m.position.set(0,1.5,-.14),m.rotation.x=-.14,h.add(m);let y=this.mats.makeScreenTexture(o,a,l),p=new Ke({map:y,emissiveMap:y,emissive:16777215,emissiveIntensity:.95,roughness:.18}),g=new U(new ti(.96,.6),p);g.position.set(0,1.5,-.075),g.rotation.x=-.14,h.add(g);let v={type:"terminal",terminalId:e,logId:c,label:t};return h.traverse(T=>{T.userData.interact=v,this.interactables.push(T)}),this._addCollider(i-.55,0,n-.4,i+.55,1.85,n+.4,!1,"terminal"),h}_addBatterySocket(e,t,i,n,r,o=0){let a=new lt;a.position.set(i,n,r),a.rotation.y=o,this.root.add(a);let l=new U(Qe(.96,.36,.96,.05,1),this.mats.darkMetal);l.position.y=.18,l.castShadow=!0,a.add(l);let c=new U(new qe(.28,.32,.22,16),this.mats.steel);c.position.y=.44,a.add(c);let h=new Ke({color:14254647,emissive:14254647,emissiveIntensity:1.5}),d=new U(new Pt(.29,.036,8,20),h);d.rotation.x=Math.PI*.5,d.position.y=.54,a.add(d);let u=new U(new Ie(.22,1.25,.14),this.mats.darkMetal);u.position.set(0,.72,-.36),a.add(u);let f=new U(new Ie(.1,.85,.04),h);f.position.set(0,.82,-.28),a.add(f);let m={type:"socket",socketId:e,label:t};a.traverse(g=>{g.userData.interact=m,this.interactables.push(g)}),this._addCollider(i-.5,n,r-.5,i+.5,n+1.25,r+.5,!1,"socket");let y=new C(i,n+.42,r),p={id:e,label:t,group:a,rimMat:h,anchorWorld:y,powered:!1,batteryId:null};return this.sockets.set(e,p),p}_buildArchitectureDetails(){let e=new Ie(.45,5,.45),t=[[-28,2.5,-4.3],[-16,2.5,-4.3],[-6,2.5,-4.3],[6,2.5,-4.3],[16,2.5,-4.3],[28,2.5,-4.3],[-28,2.5,-9.7],[-16,2.5,-9.7],[-11.6,2.5,-9.7],[11.6,2.5,-9.7],[16,2.5,-9.7],[28,2.5,-9.7],[-9.5,3.4,-3.5],[9.5,3.4,-3.5],[-9.5,3.4,11.5],[9.5,3.4,11.5],[-31.4,2.9,1.5],[-31.4,2.9,10.5],[-14.6,2.9,11.5],[31.4,2.9,1.5],[31.4,2.9,10.5],[14.6,2.9,11.5]],i=new cs(e,this.mats.darkMetal,t.length),n=new Bt;t.forEach((h,d)=>{n.position.set(h[0],h[1],h[2]),h[1]>3?n.scale.set(1.25,1.38,1.25):n.scale.set(1,1,1),n.updateMatrix(),i.setMatrixAt(d,n.matrix)}),i.instanceMatrix.needsUpdate=!0,this.root.add(i);let r=new Ie(.24,.008,.32),o=[[-2.1,15.6],[1.4,14.2],[-3.8,8.2],[2.9,6.4],[-1.2,-1.8],[-17.4,6.8],[-23.1,3.2],[18.2,8.4],[-19.2,-6.5],[14.6,-7.2],[-20.5,-16.8],[19.4,-14.8],[-3.6,-16.2]],a=new cs(r,this.mats.paper,o.length);o.forEach((h,d)=>{n.position.set(h[0],.01,h[1]),n.rotation.set(0,d*1.13,0),n.scale.set(1,1,1),n.updateMatrix(),a.setMatrixAt(d,n.matrix)}),a.instanceMatrix.needsUpdate=!0,this.root.add(a),vn(this.root,new C(-31,4.35,-5.2),new C(31,4.35,-5.2),.16,this.mats.steel,this.mats.darkMetal),vn(this.root,new C(-31,4.55,-8.8),new C(31,4.55,-8.8),.22,this.mats.rust,this.mats.darkMetal),vn(this.root,new C(-9.2,5.6,-3.5),new C(-9.2,5.6,11.5),.18,this.mats.steel,this.mats.darkMetal),vn(this.root,new C(9.2,5.6,-3.5),new C(9.2,5.6,11.5),.18,this.mats.rust,this.mats.darkMetal),Gr(this.root,new C(-8,4.4,-5.2),new C(-2,4.4,-6.2),.72,.036,this.mats.rubber),Gr(this.root,new C(12,4.5,-8.5),new C(19,4.5,-7.2),.85,.04,this.mats.rubber),Gr(this.root,new C(-22,5.1,2),new C(-16,5.1,5.2),1.05,.035,this.mats.rubber),Gr(this.root,new C(17,5,2),new C(24,5,6.2),.95,.04,this.mats.rubber);let l=[{x:-9.4,y:3.9,z:9.8,baseRot:-Math.PI*.75},{x:9.4,y:3.9,z:-2.6,baseRot:Math.PI*.25},{x:0,y:4.1,z:-4.55,baseRot:Math.PI},{x:13,y:4.1,z:-11,baseRot:-Math.PI*.25}];for(let h of l){let d=new lt;d.position.set(h.x,h.y,h.z);let u=new U(new Ie(.14,.14,.24),this.mats.darkMetal);d.add(u);let f=new lt,m=new U(new Ie(.18,.14,.34),this.mats.pearlShell);m.position.set(0,-.08,.14);let y=new U(new It(.028,6,6),this.mats.emissiveRed);y.position.set(.06,-.04,.31),f.add(m,y),d.add(f),this.root.add(d),this.cameras.push({head:f,pos:new C(h.x,h.y,h.z),baseRot:h.baseRot})}let c=(h,d,u,f)=>{let m=new Ke({color:2503226,emissive:14254647,emissiveIntensity:.35,roughness:.4});this.conduitMats.push(m);let y=new U(new Ie(u,.035,f),m);y.position.set(h,.015,d),this.root.add(y)};c(0,-10.5,.28,12),c(0,-.5,.28,8),c(10.5,-7,21,.26),c(-10.5,-7,21,.26),c(22,-1.5,.26,12)}_buildCryoBay(){let e=new lt;e.position.set(-4.2,0,20.6),e.rotation.y=.55,this.root.add(e);let t=new U(Qe(1.5,.55,2.7,.06,2),this.mats.darkMetal);t.position.y=.275,t.castShadow=!0,e.add(t);let i=new U(new Ie(1.12,.14,2.25),this.mats.pearlShell);i.position.y=.58,e.add(i);let n=new U(new Ie(.9,.06,2),this.mats.emissiveCyan);n.position.y=.64,e.add(n);let r=new U(new qe(.66,.66,2.15,16,1,!0,0,Math.PI),this.mats.glass);r.rotation.z=Math.PI*.5,r.rotation.y=Math.PI*.5,r.position.set(-.55,1.32,0),e.add(r),this._addCollider(-5.3,0,19.3,-3.1,1.8,21.9,!1,"cryopod"),this._addWorkbench(2.5,18,Math.PI*.5,2.4,1),this._addWorkbench(-1.8,18.5,0,1.6,.85);let o=new U(new ti(3.4,6.2),this.mats.grate);o.rotation.x=-Math.PI*.5,o.position.set(0,.015,17.5),this.root.add(o),this._addSign("CRYO BAY 01","AIRLOCK -> ATRIUM","#44C8D8",0,3.85,12.35,0,2.8,.82),this.particles.addSteamEmitter(new C(-4.8,.5,21.3),new C(.4,.8,.2),.28,[.68,.88,.96]),Vr(this.root,new C(-4.2,4.7,20.6),0,0,.55,2.3,4.6,xt.coldCyan,.045)}_buildAtrium(){let e=new lt;e.position.set(0,0,4.2),this.root.add(e);let t=new U(new qe(1.55,1.85,.88,8),this.mats.darkMetal);t.position.y=.44,t.castShadow=!0,t.receiveShadow=!0,e.add(t);let i=new U(new Pt(1.52,.08,10,24),this.mats.steel);i.rotation.x=Math.PI*.5,i.position.y=.9,e.add(i);let n=new U(new qe(1.42,1.42,.06,20),this.mats.glassOptic);n.position.y=.9,e.add(n),this.holoRing=new lt,this.holoRing.position.y=1.65;let r=new U(new Pt(.88,.022,8,36),this.mats.emissiveCyan);r.rotation.x=Math.PI*.5;let o=new U(new Pt(.56,.018,8,28),this.mats.emissiveBlue);o.rotation.x=Math.PI*.35;let a=new U(new ur(.22,0),this.mats.emissiveCyan);this.holoRing.add(r,o,a),e.add(this.holoRing);for(let l=0;l<4;l++){let c=l*Math.PI/2+Math.PI/4,h=new Ke({color:14254647,emissive:14254647,emissiveIntensity:1.8}),d=new U(new It(.09,10,8),h);d.position.set(Math.sin(c)*.95,1.35,Math.cos(c)*.95),e.add(d),this.holoNodes.push(h)}this._addCollider(-1.85,0,2.35,1.85,1.15,6.05,!1,"holotable"),this._addTerminal("atrium_terminal","Facility Status Terminal",3.4,8.8,-.55,"HELIX OS // GRID",["POWER: 12% RESERVE","REACTOR: 0/3 CELLS","EAST RELAY: OFFLINE","LAB DOOR: LOCKED","PRESS [E] TO READ LOG"],"#44C8D8","atrium_terminal"),this._addSign("REACTOR HALL","MAIN SPINE CORRIDOR","#D98237",0,4.35,-3.65,0,3.4,.96),this._addSign("STORAGE BAY B","SALVAGE & CELLS","#B99A48",-9.62,4.25,4,Math.PI*.5,3,.88),this._addSign("EAST RELAY","MAINTENANCE & GRID","#44C8D8",9.62,4.25,4,-Math.PI*.5,3,.88),this._addSign("CRYO BAY 01","WAKE SECTOR","#83DCEB",0,4.25,11.65,Math.PI,2.8,.84);for(let l of[-1.2,4,9.2]){let c=new U(new Ie(19.6,.42,.48),this.mats.darkMetal);c.position.set(0,6.42,l),this.root.add(c)}Vr(this.root,new C(0,6.7,4.2),0,0,1.35,3.8,6.4,xt.paleBlue,.042)}_buildStorageBay(){let e=[{x:-29.2,z:1.5,rotY:Math.PI*.5},{x:-29.2,z:6.2,rotY:Math.PI*.5},{x:-29.2,z:11.2,rotY:Math.PI*.5},{x:-16.6,z:14,rotY:0},{x:-22.2,z:14,rotY:0}];for(let a of e){let l=new lt;l.position.set(a.x,0,a.z),l.rotation.y=a.rotY;for(let f of[-1.5,1.5])for(let m of[-.55,.55]){let y=new U(new Ie(.1,3.4,.1),this.mats.darkMetal);y.position.set(f,1.7,m),l.add(y)}for(let f of[.3,1.35,2.4,3.35]){let m=new U(new Ie(3.2,.08,1.25),this.mats.steel);m.position.y=f,l.add(m)}let c=new U(new Ie(.85,.65,.78),this.mats.rust);c.position.set(-.75,1.72,0);let h=new U(new Ie(.75,.6,.75),this.mats.darkMetal);h.position.set(.65,2.74,0),l.add(c,h),this.root.add(l);let d=Math.abs(Math.cos(a.rotY))*1.6+Math.abs(Math.sin(a.rotY))*.65,u=Math.abs(Math.sin(a.rotY))*1.6+Math.abs(Math.cos(a.rotY))*.65;this._addCollider(a.x-d,0,a.z-u,a.x+d,3.4,a.z+u,!1,"rack")}this._addWorkbench(-27.8,12.8,Math.PI*.5,2,.9),this._addWorkbench(-16.8,11.4,Math.PI*.5,1.8,.9);let t=-22.5,i=10.6,n=new U(new Ie(3.2,.08,2.6),this.mats.hazard);n.position.set(t,.04,i),this.root.add(n);let r=new Ke({color:2503226,emissive:12163656,emissiveIntensity:.4,roughness:.5}),o=new U(new Ie(2.6,.09,2),r);o.position.set(t,.045,i),this.root.add(o);for(let a of[-1.45,1.45])for(let l of[-1.15,1.15]){let c=new U(new qe(.1,.12,.55,8),this.mats.yellowMetal);c.position.set(t+a,.28,i+l),this.root.add(c)}this.salvagePad={x:t,z:i,w:3,d:2.4,mat:r},this._addSign("SALVAGE PAD","DROP CRATES HERE","#B99A48",t,2.9,15.65,Math.PI,2.8,.78),this._addSign("STORAGE BAY B","NORTH LINK","#B99A48",-22,4.1,-3.65,0,2.6,.76)}_buildRelayRoom(){let e=new U(Qe(3.4,2.6,1.8,.08,2),this.mats.darkMetal);e.position.set(27.6,1.3,6.2),e.castShadow=!0,this.root.add(e);for(let h=0;h<3;h++){let d=new U(new qe(.32,.32,2.1,14),this.mats.copper);d.position.set(26.5+h*1.1,1.3,5.2),this.root.add(d)}this._addCollider(25.8,0,4.9,29.4,2.6,7.2,!0,"transformer");let t=new lt;t.position.set(25.2,0,6.2);let i=new U(Qe(.95,1.65,.95,.04,1),this.mats.rust);i.position.y=.825,i.castShadow=!0;let n=new U(new Ie(.76,1.1,.06),this.mats.orangeMetal);n.position.set(-.48,.9,.25),n.rotation.y=-.8;let r=new Ke({color:14254647,emissive:14254647,emissiveIntensity:2}),o=new U(new Ie(.14,.48,.14),r);o.position.set(-.5,1.15,0),t.add(i,n,o);let a={type:"repair_panel",panelId:"RELAY_REPAIR",label:"Auxiliary Relay Junction"};t.traverse(h=>{h.userData.interact=a,this.interactables.push(h)}),this.root.add(t),this._addCollider(24.6,0,5.6,25.8,1.7,6.8,!1,"repair");let c={pos:new C(24.75,1.15,6.2),interval:1.5,timer:.4,hex:16753738,active:!0};this.particles.sparkEmitters.push(c),this.relayRepair={group:t,lightMat:r,sparkEm:c,pos:new C(24.4,.9,6.2),repaired:!1},this._addBatterySocket("RELAY_SOCK","Auxiliary Relay Socket",22.8,0,9.2,-Math.PI*.5),this._addWorkbench(24.4,2,0,2.2,1),this._addWorkbench(26.2,7.4,Math.PI*.5,1.6,.85),this.particles.addSteamEmitter(new C(31.2,2.8,8.8),new C(-.9,.2,0),.24,[.8,.86,.9]),this._addSign("AUXILIARY RELAY","REPAIR + INSERT CELL","#44C8D8",22,4.1,-3.65,0,3,.82)}_buildCorridor(){this._addSign("RESEARCH LAB","RESTRICTED // LEVEL 3","#83DCEB",-22,4,-9.6,0,2.8,.78),this._addSign("REACTOR HALL","AUTHORIZED PERSONNEL","#D98237",0,4.2,-9.6,0,3.4,.86),this._addSign("SECURITY BAY","CAUTION: ARC HAZARD","#A83D3D",22,4,-9.6,0,2.8,.78);for(let e of[-22,0,22]){let t=new U(new ti(3.6,.65),this.mats.hazard);t.rotation.x=-Math.PI*.5,t.position.set(e,.018,-9.15),this.root.add(t)}}_buildPowerHall(){let e=new lt;e.position.set(0,0,-20.5),this.root.add(e);let t=new U(new qe(3.4,3.9,.75,12),this.mats.darkMetal);t.position.y=.375,t.receiveShadow=!0,e.add(t);let i=new U(new qe(3.96,3.96,.16,20),this.mats.hazard);i.position.y=.1,e.add(i),this.turbineCoreMat=new Ke({color:14254647,emissive:14254647,emissiveIntensity:.9,roughness:.18});let n=new U(new qe(1.15,1.15,7.2,20),this.turbineCoreMat);n.position.y=4.2,e.add(n);let r=new U(new qe(1.48,1.48,6.8,20),this.mats.glassOptic);r.position.y=4.2,e.add(r),this.turbineRotor=new lt,this.turbineRotor.position.y=4;for(let x of[-1.8,0,1.8]){let w=new U(new Pt(2.05,.22,10,24),this.mats.steel);w.rotation.x=Math.PI*.5,w.position.y=x,w.castShadow=!0,this.turbineRotor.add(w)}for(let x=0;x<6;x++){let w=x*Math.PI*2/6,b=new U(Qe(.32,4.9,.55,.04,1),this.mats.darkMetal);b.position.set(Math.sin(w)*2.05,0,Math.cos(w)*2.05),b.rotation.y=w,b.castShadow=!0,this.turbineRotor.add(b)}e.add(this.turbineRotor),vn(this.root,new C(-11.8,6.9,-20.5),new C(-2,6.9,-20.5),.42,this.mats.steel,this.mats.darkMetal),vn(this.root,new C(11.8,6.9,-20.5),new C(2,6.9,-20.5),.42,this.mats.steel,this.mats.darkMetal),vn(this.root,new C(0,7.2,-29.8),new C(0,7.2,-22.2),.45,this.mats.rust,this.mats.darkMetal),this._addCollider(-3.6,0,-24.1,3.6,8.2,-16.9,!0,"reactor"),this._addBatterySocket("GEN_SOCK_1","Reactor Socket Alpha",-3.6,0,-15.2,.35),this._addBatterySocket("GEN_SOCK_2","Reactor Socket Beta",0,0,-14.8,0),this._addBatterySocket("GEN_SOCK_3","Reactor Socket Gamma",3.6,0,-15.2,-.35);let o=new U(new Ie(23.2,.24,5.2),this.mats.grate);o.position.set(0,3.68,-27.2),o.receiveShadow=!0,this.root.add(o),this.surfaces.push({minX:-11.6,maxX:11.6,minZ:-29.8,maxZ:-24.6,y:3.8,id:"catwalk"});let a=new U(new Ie(18.6,.08,.08),this.mats.yellowMetal);a.position.set(-2.3,4.82,-24.68);let l=new U(new Ie(18.6,.05,.05),this.mats.steel);l.position.set(-2.3,4.3,-24.68),this.root.add(a,l);for(let x=-11;x<=6.8;x+=2.9){let w=new U(new Ie(.08,1.05,.08),this.mats.yellowMetal);w.position.set(x,4.3,-24.68),this.root.add(w)}this._addCollider(-11.6,3.8,-24.8,7.2,5,-24.5,!1,"railing"),this._addTerminal("overlook_terminal","Overlook Telemetry Archive",-2,-27.8,0,"MIMIC // OVERLOOK",["SURFACE LINK: READY","REACTOR OUTPUT: NOMINAL","ECOSYSTEM: ACTIVE","READ ARCHIVE [E]"],"#83DCEB","overlook_terminal");let c=this.root.children[this.root.children.length-1];c.position.y=3.8,this.colliders[this.colliders.length-1].minY=3.8,this.colliders[this.colliders.length-1].maxY=5.6;let h=9.2,d=-22.2,u=new lt;u.position.set(h,0,d);let f=new U(Qe(3.4,.22,3.8,.04,1),this.mats.darkMetal);f.position.y=-.11,f.receiveShadow=!0,u.add(f);let m=new U(new Ie(3.46,.08,3.86),this.mats.hazard);m.position.y=-.02,u.add(m);for(let x of[h-1.75,h+1.75]){let w=new U(new Ie(.22,8.2,.22),this.mats.steel);w.position.set(x,4.1,d-1.85),this.root.add(w)}let y=new U(Qe(.38,1.1,.34,.03,1),this.mats.darkMetal);y.position.set(1.25,.55,.9);let p=new Ke({color:14254647,emissive:14254647,emissiveIntensity:1.6}),g=new U(new Ie(.2,.2,.08),p);g.position.set(0,.22,.16),y.add(g),y.userData.interact={type:"elevator",label:"Freight Lift"},g.userData.interact={type:"elevator",label:"Freight Lift"},this.interactables.push(y,g),u.add(y),this.root.add(u);let v=new U(Qe(.34,.5,.18,.02,1),this.mats.darkMetal);v.position.set(7.25,1.25,-20.2),v.userData.interact={type:"elevator",label:"Call Freight Lift"},this.interactables.push(v),this.root.add(v);let T={minX:h-1.7,maxX:h+1.7,minZ:d-1.9,maxZ:d+1.9,y:0,id:"elevator"};this.surfaces.push(T),this.elevator={group:u,btnMat:p,surface:T,y:0,targetY:0,lowY:0,highY:3.8,x:h,z:d},Vr(this.root,new C(0,8.5,-20.5),0,0,1.8,5.2,8,xt.coldCyan,.055),this.particles.addSteamEmitter(new C(-4.2,3.6,-22.2),new C(.5,.3,.4),.32,[.78,.88,.96])}_buildResearchLab(){for(let n of[-16.5,-22.5])for(let r of[-29.2,-15.2]){let o=new U(Qe(1.25,2.8,2.4,.04,1),this.mats.darkMetal);o.position.set(r,1.4,n),o.castShadow=!0,this.root.add(o);for(let a=0;a<5;a++){let l=new U(new Ie(1.28,.08,.45),a%2===0?this.mats.emissiveCyan:this.mats.emissiveBlue);l.position.set(r,.55+a*.46,n+(a%3-1)*.55),this.root.add(l)}this._addCollider(r-.7,0,n-1.3,r+.7,2.8,n+1.3,!0,"server")}let e=new U(new qe(1.2,1.4,.8,16),this.mats.pearlShell);e.position.set(-22,.4,-19.5);let t=new U(new qe(.95,.95,3.2,18),this.mats.glassOptic);t.position.set(-22,2.4,-19.5);let i=new U(new qe(1.25,1.15,.5,16),this.mats.darkMetal);i.position.set(-22,4.1,-19.5),this.root.add(e,t,i);for(let n=0;n<3;n++){let r=new U(new Pt(.55+n*.14,.024,8,28),this.mats.emissiveCyan);r.position.set(-22,2.35,-19.5),this.root.add(r),this.labCoreRings.push(r)}this._addCollider(-23.4,0,-20.9,-20.6,4.2,-18.1,!1,"labcore"),this._addTerminal("lab_terminal","MIMIC Core Archive Terminal",-22,-25.2,0,"DR. VANCE // FINAL LOG",["SUBJECT: PROJECT MIMIC","WHY YOU WOKE ALONE","THE SIX UNITS SAVED YOU","PRESS [E] TO DECRYPT"],"#83DCEB","lab_terminal"),Vr(this.root,new C(-22,5.5,-19.5),0,0,1,2.8,5.4,xt.paleBlue,.06)}_buildSecurityBay(){let i=new lt;i.position.set(22,0,-21.8);let n=new U(Qe(1.5,.65,1.5,.06,1),this.mats.darkMetal);n.position.y=.325,n.castShadow=!0;let r=new U(new qe(.32,.48,2.6,10),this.mats.redArmor);r.position.y=1.9;let o=new Ke({color:13911622,emissive:13911622,emissiveIntensity:2.6}),a=new U(new It(.36,14,12),o);a.position.y=3.35;let l=new U(new Pt(.62,.045,8,20),o);l.rotation.x=Math.PI*.5,l.position.y=2.65,i.add(n,r,a,l),this.root.add(i);let c={pos:new C(22,3.2,-21.8),interval:.9,timer:.2,hex:16734810,active:!0};this.particles.sparkEmitters.push(c),this.arcPylon={group:i,orb:a,halo:l,capMat:o,sparkEm:c,pos:new C(22,1.6,-21.8),pulseTimer:3.5},this._addCollider(22-.85,0,-21.8-.85,22+.85,3.6,-21.8+.85,!0,"pylon");let h=this._addTerminal("sec_console","Arc Suppression Console",15.8,-19.2,Math.PI*.5,"SECURITY // PYLON #4",["STATUS: EMP SURGE","DAMAGE: CRITICAL","USE [E] TO SUPPRESS","OR THROW BALLAST"],"#D96A55",null);this.secConsole=h,this._addWorkbench(16.4,-13.6,0,1.8,.9)}_buildLighting(){let e=new mr(7113888,1711652,.72);this.scene.add(e);let t=new xr(10470100,.35);t.position.set(14,24,18),this.scene.add(t);let i=(n,r,o,a,l,c,{castShadow:h=!1,flicker:d=!1,room:u="always"}={})=>{let f=new yr(a,l,c,1.5);f.position.set(n,r,o),h&&(f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.bias=-.001),this.scene.add(f);let m=new U(new Ie(1.4,.1,.34),this.mats.darkMetal);m.position.set(n,Math.min(r+.25,8.4),o);let y=new Ke({color:a,emissive:a,emissiveIntensity:1.8}),p=new U(new Ie(1.18,.06,.22),y);p.position.y=-.05,m.add(p),this.root.add(m);let g={light:f,bulbMat:y,baseIntensity:l,room:u,phase:Math.random()*10};return this.roomLights.push(g),d&&this.flickerLights.push(g),g};i(-4.2,3.6,20.4,xt.coldCyan,14,14),i(2,4.1,14.5,xt.warningOrange,11,13,{flicker:!0}),i(0,6,4.2,xt.paleBlue,32,24,{castShadow:!0}),i(-7.5,4.4,8.5,xt.warningOrange,8,12),i(7.5,4.4,.5,xt.coldCyan,9,13),i(-22.5,5.1,5.5,14198890,24,22,{castShadow:!0}),i(-27,4.8,12,xt.warningOrange,11,14,{flicker:!0}),i(22.5,5.1,5.5,xt.warningOrange,20,20,{flicker:!0}),i(26.5,4.8,10.5,xt.coldCyan,10,14),i(-22,4.4,-7,xt.warningOrange,12,16),i(-10,4.4,-7,xt.coldCyan,10,15,{flicker:!0}),i(0,4.5,-7,12573157,16,18),i(10,4.4,-7,xt.warningOrange,10,15),i(22,4.4,-7,xt.emergencyRed,11,16,{flicker:!0}),i(0,7.6,-20.5,xt.warningOrange,30,32,{room:"power"}),i(-6.5,4.8,-15,xt.coldCyan,10,15),i(6.5,6.2,-26.5,xt.paleBlue,12,16,{room:"power"}),i(-22,4.9,-19.5,xt.paleBlue,26,22,{room:"lab"}),i(-22,4.8,-13.5,13428976,10,14,{room:"lab"}),i(22,4.9,-21,xt.emergencyRed,22,20,{flicker:!0}),i(16,4.6,-15,xt.warningOrange,10,14)}getRoomAt(e,t){for(let i of sl)if(e>=i.xMin&&e<=i.xMax&&t>=i.zMin&&t<=i.zMax)return i;return sl[1]}getSurfaceHeight(e,t,i=0){let n=0;for(let r of this.surfaces)e>=r.minX&&e<=r.maxX&&t>=r.minZ&&t<=r.maxZ&&r.y<=i+.55&&r.y>n&&(n=r.y);return n}resolveHorizontalCircle(e,t,i,n){let r=e,o=i,a=!1;for(let l=0;l<this.colliders.length;l++){let c=this.colliders[l];if(c.disabled||t<c.minY-.1||t>c.maxY+.1)continue;let h=Math.max(c.minX,Math.min(r,c.maxX)),d=Math.max(c.minZ,Math.min(o,c.maxZ)),u=r-h,f=o-d,m=u*u+f*f;if(m<n*n)if(a=!0,m>1e-6){let y=Math.sqrt(m),p=n-y;r+=u/y*p,o+=f/y*p}else{let y=Math.abs(r-c.minX),p=Math.abs(c.maxX-r),g=Math.abs(o-c.minZ),v=Math.abs(c.maxZ-o),T=Math.min(y,p,g,v);T===y?r=c.minX-n:T===p?r=c.maxX+n:T===g?o=c.minZ-n:o=c.maxZ+n}}return{x:r,z:o,collided:a}}hasLineOfSight(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,l=t.z,c=o-i,h=a-n,d=l-r;if(c*c+h*h+d*d<.01)return!0;for(let f=0;f<this.sightBlockers.length;f++){let m=this.sightBlockers[f];if(m.disabled)continue;let y=0,p=1;if(Math.abs(c)<1e-6){if(i<m.minX||i>m.maxX)continue}else{let g=(m.minX-i)/c,v=(m.maxX-i)/c;if(g>v&&([g,v]=[v,g]),y=Math.max(y,g),p=Math.min(p,v),y>p)continue}if(Math.abs(d)<1e-6){if(r<m.minZ||r>m.maxZ)continue}else{let g=(m.minZ-r)/d,v=(m.maxZ-r)/d;if(g>v&&([g,v]=[v,g]),y=Math.max(y,g),p=Math.min(p,v),y>p)continue}if(Math.abs(h)<1e-6){if(n<m.minY||n>m.maxY)continue}else{let g=(m.minY-n)/h,v=(m.maxY-n)/h;if(g>v&&([g,v]=[v,g]),y=Math.max(y,g),p=Math.min(p,v),y>p)continue}return!1}return!0}refreshPowerVisuals(){let e=Math.min(1,this.powerLevel/3);if(this.turbineCoreMat){let t=this.powerLevel===0?14254647:this.powerLevel===1?6469575:4511978;this.turbineCoreMat.color.setHex(t),this.turbineCoreMat.emissive.setHex(t),this.turbineCoreMat.emissiveIntensity=.8+e*1.9}for(let t of this.conduitMats)t.emissive.setHex(this.powerLevel>0?4507864:14254647),t.emissiveIntensity=this.powerLevel>0?.85+e*1.2:.3;["GEN_SOCK_1","GEN_SOCK_2","GEN_SOCK_3","RELAY_SOCK"].forEach((t,i)=>{let n=this.sockets.get(t),r=this.holoNodes[i];r&&n&&(r.color.setHex(n.powered?4518104:14254647),r.emissive.setHex(n.powered?4518104:14254647))});for(let t of this.roomLights)if(t.room==="power"){let i=this.powerLevel>0?xt.coldCyan:xt.warningOrange;t.light.color.setHex(i),t.bulbMat.color.setHex(i),t.bulbMat.emissive.setHex(i),t.baseIntensity=this.powerLevel>0?34+e*20:28}else t.room==="lab"&&(t.baseIntensity=this.powerLevel>0?30:12);if(this.elevator){let t=this.powerLevel>0?4507864:14254647;this.elevator.btnMat.color.setHex(t),this.elevator.btnMat.emissive.setHex(t)}}toggleElevator(){return this.powerLevel<1?{ok:!1,reason:"Requires Reactor Power (1+ cell)."}:this.elevator?(this.elevator.targetY=Math.abs(this.elevator.targetY-this.elevator.lowY)<.2?this.elevator.highY:this.elevator.lowY,{ok:!0,goingUp:this.elevator.targetY>this.elevator.lowY}):{ok:!1,reason:"Unavailable."}}damagePylon(e=1){return this.pylonActive?(this.pylonHp=Math.max(0,this.pylonHp-e),this.particles.emitSparks(this.arcPylon.pos,22,16736853,5.2),this.pylonHp<=0?(this.pylonActive=!1,this.arcPylon.sparkEm.active=!1,this.arcPylon.capMat.color.setHex(4507864),this.arcPylon.capMat.emissive.setHex(4507864),this.arcPylon.capMat.emissiveIntensity=.7,!0):!1):!1}update(e,t,i){this.time+=e;for(let n of this.doors.values()){let r=n.open?1:0;n.openAmount+=(r-n.openAmount)*Math.min(1,e*5.2);let o=n.openAmount*(n.leafW*.94);n.leftLeaf.position.x=-n.leafW*.5-.01-o,n.rightLeaf.position.x=n.leafW*.5+.01+o,n.collider.disabled=n.openAmount>.72}if(this.turbineRotor){let n=.18+this.powerLevel*1.45;this.turbineRotor.rotation.y+=e*n}if(this.holoRing&&(this.holoRing.rotation.y+=e*.55,this.holoRing.position.y=1.65+Math.sin(this.time*1.8)*.07),this.labCoreRings.forEach((n,r)=>{n.rotation.x+=e*(.4+r*.25),n.rotation.y+=e*(.3+r*.18)}),this.elevator){let n=this.elevator.y,r=this.elevator.targetY-n;if(Math.abs(r)>.005){let o=Math.sign(r)*Math.min(Math.abs(r),e*2.1);if(this.elevator.y+=o,this.elevator.group.position.y=this.elevator.y,this.elevator.surface.y=this.elevator.y,i){let a=i.position.x,l=i.position.z,c=this.elevator.surface;a>=c.minX&&a<=c.maxX&&l>=c.minZ&&l<=c.maxZ&&Math.abs(i.position.y-n)<.35&&(i.position.y+=o)}}}for(let n of this.flickerLights){let r=Math.sin(this.time*17+n.phase)*Math.sin(this.time*5.3+n.phase*2.1),o=r>.86?.22:r>.72?.65:1;n.light.intensity=n.baseIntensity*o,n.bulbMat.emissiveIntensity=1.8*o}if(t)for(let n of this.cameras)if(n.pos.distanceTo(t)<14){let o=Math.atan2(t.x-n.pos.x,t.z-n.pos.z);n.head.rotation.y+=(o-n.head.rotation.y)*Math.min(1,e*1.8)}else n.head.rotation.y=n.baseRot+Math.sin(this.time*.55)*.45;this.arcPylon&&this.pylonActive&&(this.arcPylon.halo.rotation.z+=e*2.6,this.arcPylon.halo.position.y=2.65+Math.sin(this.time*4.5)*.22,this.arcPylon.pulseTimer-=e,this.arcPylon.pulseTimer<=0&&(this.arcPylon.pulseTimer=3.6,this.particles.emitSparks(this.arcPylon.pos.clone().add(new C(0,1.4,0)),18,16734810,4.8)))}}});function ry(s,e){let t=new lt,i=null;if(s.kind==="battery"){let n=s.charged!==!1;i=new Ke({color:n?4507864:14254647,emissive:n?4507864:14254647,emissiveIntensity:n?2.1:.65,roughness:.2});let r=new U(new qe(.2,.22,.1,14),e.darkMetal);r.position.y=.05,r.castShadow=!0;let o=new U(new qe(.2,.2,.1,14),e.darkMetal);o.position.y=.56,o.castShadow=!0;let a=new U(new qe(.135,.135,.42,14),i);a.position.y=.305;let l=new U(new qe(.17,.17,.42,14),e.glassOptic);l.position.y=.305,t.add(r,o,a,l);for(let d=0;d<4;d++){let u=d*Math.PI/2+Math.PI/4,f=new U(new Ie(.035,.48,.035),e.steel);f.position.set(Math.sin(u)*.18,.305,Math.cos(u)*.18),f.rotation.y=u,t.add(f)}let c=new U(new qe(.065,.08,.06,10),e.copper);c.position.y=.63;let h=new U(new Pt(.11,.02,8,12,Math.PI),e.yellowMetal);h.position.y=.6,t.add(c,h)}else if(s.kind==="crate"){let n=s.scale||1,r=new U(Qe(.68*n,.62*n,.68*n,.035,1),e.yellowMetal);r.position.y=.31*n,r.castShadow=!0,r.receiveShadow=!0,t.add(r);let o=new U(new Ie(.71*n,.12*n,.71*n),e.darkMetal);o.position.y=.31*n,t.add(o);for(let l of[-.32*n,.32*n])for(let c of[-.32*n,.32*n]){let h=new U(new Ie(.09*n,.64*n,.09*n),e.darkMetal);h.position.set(l,.31*n,c),t.add(h)}let a=new U(new Ie(.32*n,.11*n,.04*n),e.hazard);a.position.set(0,.45*n,.345*n),t.add(a)}else if(s.kind==="wrench"){let n=new U(new Ie(.055,.032,.48),e.steel);n.position.y=.04,n.castShadow=!0;let r=new U(new Ie(.068,.042,.2),e.orangeMetal);r.position.set(0,.04,-.15);let o=new U(new Ie(.03,.036,.12),e.steel);o.position.set(-.045,.04,.25),o.rotation.y=.22;let a=new U(new Ie(.03,.036,.12),e.steel);a.position.set(.045,.04,.25),a.rotation.y=-.22,t.add(n,r,o,a)}else if(s.kind==="canister"){let n=new U(new qe(.14,.14,.56,14),e.orangeMetal);n.position.y=.28,n.castShadow=!0;let r=new U(new It(.14,12,8,0,Math.PI*2,0,Math.PI*.5),e.steel);r.position.y=.56;let o=new U(new qe(.148,.148,.05,14),e.darkMetal);o.position.y=.16;let a=o.clone();a.position.y=.44;let l=new U(new Pt(.065,.014,6,12),e.redArmor);l.rotation.x=Math.PI*.5,l.position.y=.72,t.add(n,r,o,a,l)}else if(s.kind==="keycard"){i=new Ke({color:8641771,emissive:4507864,emissiveIntensity:1.8});let n=new U(new Ie(.22,.016,.14),e.pearlShell);n.position.y=.03;let r=new U(new Ie(.22,.018,.035),i);r.position.set(0,.031,-.03);let o=new U(new Ie(.04,.02,.03),e.yellowMetal);o.position.set(-.06,.031,.025),t.add(n,r,o)}else if(s.kind==="datapad"){i=new Ke({color:4507864,emissive:4507864,emissiveIntensity:1.35});let n=new U(Qe(.32,.032,.24,.015,1),e.darkMetal);n.position.y=.028;let r=new U(new ti(.26,.18),i);r.rotation.x=-Math.PI*.5,r.position.y=.046,t.add(n,r)}else{let n=new U(Qe(.42,.34,.42,.04,1),e.steel);n.position.y=.17,n.castShadow=!0;let r=new U(new Ie(.3,.06,.3),e.rust);r.position.y=.35,t.add(n,r)}return t.traverse(n=>{n.userData.propId=s.id}),{group:t,glowMat:i}}function Pu(){return[{id:"BAT_1",kind:"battery",label:"Power Cell #01",x:2.8,y:.92,z:18.2,charged:!0,mass:2},{id:"WRENCH_1",kind:"wrench",label:"Torque Wrench",x:2.2,y:.92,z:17.6,mass:1.2},{id:"PAD_WAKE",kind:"datapad",label:"Log 01 // Wake Protocol",x:-1.8,y:.92,z:18.5,logId:"wake_pad",fixed:!0},{id:"CRATE_W1",kind:"crate",label:"Supply Crate",x:4.5,y:0,z:15.2,mass:3.5,scale:.92},{id:"CRATE_A1",kind:"crate",label:"Cargo Crate A1",x:-3.2,y:0,z:6.2,mass:3.8,scale:1},{id:"CRATE_A2",kind:"crate",label:"Cargo Crate A2",x:4.6,y:0,z:1.4,mass:3.8,scale:.95},{id:"BAT_2",kind:"battery",label:"Power Cell #02",x:-24.5,y:0,z:10.6,charged:!0,mass:2},{id:"BAT_3",kind:"battery",label:"Power Cell #03",x:-26.8,y:0,z:1.8,charged:!0,mass:2},{id:"CRATE_S1",kind:"crate",label:"Salvage Crate S1",x:-19.2,y:0,z:9.2,mass:3.6,scale:1},{id:"CRATE_S2",kind:"crate",label:"Salvage Crate S2",x:-18.5,y:0,z:1.2,mass:3.6,scale:1},{id:"CRATE_S3",kind:"crate",label:"Salvage Crate S3",x:-25.2,y:0,z:5.5,mass:3.5,scale:.95},{id:"SCRAP_1",kind:"scrap",label:"Alloy Core",x:-21,y:0,z:2.4,mass:2.5},{id:"KEY_LAB",kind:"keycard",label:"Lab Access Keycard",x:-27.8,y:.92,z:12.8,mass:.3},{id:"PAD_STG",kind:"datapad",label:"Log 03 // Emergent Drift",x:-16.8,y:.92,z:11.4,logId:"storage_pad",fixed:!0},{id:"CAN_1",kind:"canister",label:"Coolant Canister",x:-29,y:0,z:8.4,mass:2.6},{id:"BAT_4",kind:"battery",label:"Power Cell #04",x:27.6,y:0,z:11.4,charged:!0,mass:2},{id:"WRENCH_2",kind:"wrench",label:"Engineer Wrench",x:24.4,y:.92,z:2,mass:1.2},{id:"CAN_2",kind:"canister",label:"Pressurized Coolant",x:28.4,y:0,z:1.4,mass:2.6},{id:"PAD_RLY",kind:"datapad",label:"Log 04 // Repair Cascade",x:26.2,y:.92,z:7.4,logId:"relay_pad",fixed:!0},{id:"BAT_5",kind:"battery",label:"Reserve Cell #05",x:-6.5,y:3.82,z:-26.4,charged:!0,mass:2},{id:"CRATE_P1",kind:"crate",label:"Heavy Crate P1",x:-8.6,y:0,z:-15.4,mass:4,scale:1},{id:"CRATE_G1",kind:"crate",label:"Counterweight Crate",x:18.8,y:0,z:-16.8,mass:3.4,scale:.9},{id:"CRATE_G2",kind:"crate",label:"Ballast Crate",x:25.4,y:0,z:-17.2,mass:3.4,scale:.9},{id:"SCRAP_2",kind:"scrap",label:"Iron Ballast",x:20.5,y:0,z:-14.2,mass:2.8},{id:"PAD_SEC",kind:"datapad",label:"Log 05 // Incident #77",x:16.4,y:.92,z:-13.6,logId:"security_pad",fixed:!0}]}var cl,Lu=Et(()=>{Xt();al();cl=class{constructor(e,t,i){this.scene=e,this.mats=t,this.facility=i,this.props=[],this.byId=new Map,this.spawnAll(Pu())}spawnAll(e){for(let t of e)this.spawn(t)}spawn(e){let{group:t,glowMat:i}=ry(e,this.mats);t.position.set(e.x,e.y,e.z),e.rotY&&(t.rotation.y=e.rotY),this.scene.add(t);let n={id:e.id,kind:e.kind,label:e.label,mass:e.mass||2,scale:e.scale||1,charged:e.charged!==!1,logId:e.logId||null,fixed:!!e.fixed,mesh:t,glowMat:i,vx:0,vy:0,vz:0,spinX:0,spinY:0,grounded:!0,heldBy:null,socketedIn:null,storedInPad:!1,radius:e.kind==="crate"?.38:e.kind==="battery"?.22:.2,halfH:e.kind==="crate"?.31:e.kind==="battery"?.3:.08,basePos:new C(e.x,e.y,e.z),lastMovedBy:null};return this.props.push(n),this.byId.set(n.id,n),n}resetAll(){for(let e of this.props)this.scene.remove(e.mesh);this.props=[],this.byId.clear(),this.spawnAll(Pu())}getProp(e){return this.byId.get(e)||null}update(e,t,i,n){for(let r of this.props){if(r.fixed||r.heldBy||r.socketedIn)continue;let o=r.vx*r.vx+r.vy*r.vy+r.vz*r.vz;if(r.grounded&&o<.002){r.vx=0,r.vy=0,r.vz=0;continue}r.vy-=17.5*e;let a=r.mesh.position.x+r.vx*e,l=r.mesh.position.y+r.vy*e,c=r.mesh.position.z+r.vz*e,h=this.facility.getSurfaceHeight(a,c,r.mesh.position.y+.12);if(l<=h){if(Math.abs(r.vy)>2.2){if(t&&i){let f=i.distanceTo(r.mesh.position);f<22&&t.playDrop(r.kind==="crate",Math.max(.15,1-f/22))}r.vy=-r.vy*.25,r.vx*=.62,r.vz*=.62,r.grounded=!1}else r.vy=0,r.vx*=.72,r.vz*=.72,r.grounded=!0;l=h,r.mesh.rotation.x*=.78,r.mesh.rotation.z*=.78}else r.grounded=!1,r.mesh.rotation.x+=r.spinX*e,r.mesh.rotation.y+=r.spinY*e;let d=this.facility.resolveHorizontalCircle(a,l+.25,c,r.radius);d.collided&&(a=d.x,c=d.z,Math.hypot(r.vx,r.vz)>2.5&&t&&i&&i.distanceTo(r.mesh.position)<20&&t.playDrop(r.kind==="crate",.45),r.vx*=-.35,r.vz*=-.35),r.mesh.position.set(a,l,c),n&&o>8&&n(r,Math.sqrt(o));let u=r.grounded?.85:.992;r.vx*=u,r.vz*=u,r.spinX*=.94,r.spinY*=.94}}}});function oy(){let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=new wi(s);return t.colorSpace=Ot,{canvas:s,ctx:e,tex:t}}function Du(s,e="idle",t=!1,i=0){let{ctx:n,tex:r}=s;n.fillStyle="#07131a",n.fillRect(0,0,256,128),n.fillStyle="rgba(68,200,216,0.08)";for(let c=0;c<128;c+=8)n.fillRect(0,c,256,2);let a={idle:"#66e2f0",watching:"#d6f9ff",curious:"#83dceb",happy:"#5ff0d0",learn:"#78ffea",confused:"#e8a254",alert:"#e85b5b",busy:"#e5bc5b"}[e]||"#66e2f0";n.strokeStyle=a,n.fillStyle=a,n.lineWidth=7,n.lineCap="round",n.shadowColor=a,n.shadowBlur=14;let l=(c,h,d,u,f)=>{if(t&&e==="idle"){n.beginPath(),n.moveTo(c-d*.5,h),n.lineTo(c+d*.5,h),n.stroke();return}f==="round"?(n.beginPath(),n.roundRect(c-d*.5,h-u*.5,d,u,14),n.fill()):f==="happy"?(n.beginPath(),n.arc(c,h+10,d*.42,Math.PI*1.15,Math.PI*1.85),n.stroke()):f==="ring"?(n.beginPath(),n.arc(c,h,d*.36+Math.sin(i*8)*3,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(c,h,8,0,Math.PI*2),n.fill()):f==="confused"?(n.beginPath(),n.moveTo(c-d*.45,h-10),n.lineTo(c+d*.45,h+10),n.stroke()):f==="alert"?(n.beginPath(),n.moveTo(c,h-22),n.lineTo(c+22,h),n.lineTo(c,h+22),n.lineTo(c-22,h),n.closePath(),n.stroke()):(n.beginPath(),n.roundRect(c-d*.5,h-u*.35,d,u*.7,10),n.fill())};e==="watching"||e==="learn"?(l(82,64,48,48,"ring"),l(174,64,48,48,"ring")):e==="happy"?(l(82,64,46,36,"happy"),l(174,64,46,36,"happy")):e==="curious"?(l(82,66,34,42,"round"),l(174,58,42,52,"round")):e==="confused"?(l(82,64,40,32,"confused"),l(174,64,34,38,"round")):e==="alert"?(l(82,64,44,44,"alert"),l(174,64,44,44,"alert")):e==="busy"?(l(82,64,38,22,"slit"),l(174,64,38,22,"slit")):(l(82,64,34,42,"round"),l(174,64,34,42,"round")),n.shadowBlur=0,r.needsUpdate=!0}function Vi(s,e,t,i=1,n=null){let r=new lt,o=new U(new qe(.08*i,.08*i,.14*i,10),e);o.rotation.z=Math.PI*.5,r.add(o);let a=new U(Qe(.11*i,.34*i,.12*i,.025,1),s);a.position.y=-.18*i,a.castShadow=!0,r.add(a);let l=new U(new It(.068*i,10,8),t);l.position.y=-.36*i,r.add(l);let c=new lt;c.position.y=-.36*i,r.add(c);let h=new U(Qe(.095*i,.3*i,.105*i,.02,1),e);h.position.y=-.16*i,h.castShadow=!0,c.add(h);let d=new U(new qe(.055*i,.06*i,.08*i,8),t);if(d.position.y=-.33*i,c.add(d),n){let u=new U(new tr(.045*i,.14*i,8),t);u.rotation.x=Math.PI,u.position.y=-.43*i,c.add(u);let f=new U(new It(.03*i,8,8),n);f.position.y=-.5*i,c.add(f)}else{let u=new U(new Ie(.028*i,.13*i,.05*i),t);u.position.set(-.042*i,-.42*i,.015*i),u.rotation.z=.2;let f=new U(new Ie(.028*i,.13*i,.05*i),t);f.position.set(.042*i,-.42*i,.015*i),f.rotation.z=-.2,c.add(u,f)}return{pivot:r,forePivot:c}}function hl(s,e,t,i=1,n=1){let r=new lt,o=new U(new It(.085*i*n,10,8),e);r.add(o);let a=new U(Qe(.16*i*n,.36*i,.18*i*n,.03,1),s);a.position.y=-.2*i,a.castShadow=!0,r.add(a);let l=new U(new qe(.024*i,.024*i,.3*i,6),t);l.position.set(.095*i*n,-.2*i,-.04*i),r.add(l);let c=new U(new qe(.075*i*n,.075*i*n,.19*i*n,10),t);c.rotation.z=Math.PI*.5,c.position.y=-.38*i,r.add(c);let h=new U(Qe(.14*i*n,.38*i,.16*i*n,.025,1),e);h.position.y=-.57*i,h.castShadow=!0,r.add(h);let d=new U(Qe(.22*i*n,.1*i,.32*i,.02,1),s);return d.position.set(0,-.78*i,.05*i),d.castShadow=!0,r.add(d),r}function Nu(s,e){let t=new lt,i=new lt;t.add(i);let n=new lt,r=new Ke({color:4507864,emissive:4507864,emissiveIntensity:1.8,roughness:.2}),o=new Ke({color:8641771,emissive:4507864,emissiveIntensity:2.2,roughness:.12}),a=new Bt,l=null,c=null,h=null,d=null,u=[],f=null,m=null,y=null,p=null,g=1.35;if(s==="worker"){g=1.28;let x=new U(Qe(.86,.28,.92,.05,2),e.darkMetal);x.position.y=.28,x.castShadow=!0,x.receiveShadow=!0,i.add(x);for(let z of[-.46,.46]){let k=new U(Qe(.14,.34,.88,.03,1),e.yellowMetal);k.position.set(z,.32,0),i.add(k);for(let K of[-.28,.28]){let G=new lt,ne=new U(new qe(.18,.18,.16,14),e.rubber);ne.rotation.z=Math.PI*.5,ne.castShadow=!0;let H=new U(new qe(.085,.085,.18,8),e.steel);H.rotation.z=Math.PI*.5,G.add(ne,H),G.position.set(z,.18,K),t.add(G),u.push(G)}}let w=new U(new Ie(.82,.14,.09),e.hazard);w.position.set(0,.28,-.49),i.add(w);let b=new U(new qe(.24,.3,.2,12),e.steel);b.position.y=.5,i.add(b);let _=new U(Qe(.76,.62,.62,.06,2),e.yellowMetal);_.position.y=.88,_.castShadow=!0,_.receiveShadow=!0,i.add(_);let S=new U(new Ie(.46,.26,.06),e.darkMetal);S.position.set(0,.84,.3),i.add(S);let P=new U(new Ie(.36,.06,.04),r);P.position.set(0,1.07,.31),i.add(P);let R=new U(Qe(.54,.48,.26,.04,1),e.darkMetal);R.position.set(0,.9,-.36),i.add(R);for(let z of[-.2,.2]){let k=new U(new qe(.03,.03,.44,8),e.steel);k.position.set(z,.92,-.46),i.add(k)}n.position.set(0,1.32,.05);let L=new U(Qe(.44,.26,.38,.05,2),e.yellowMetal);L.castShadow=!0,n.add(L);let B=new U(new Ie(.36,.14,.08),e.darkMetal);B.position.set(0,.01,.18),n.add(B);for(let z of[-.09,.09]){let k=new U(new qe(.048,.048,.06,12),o);k.rotation.x=Math.PI*.5,k.position.set(z,.01,.21);let K=new U(new It(.045,10,8),e.glassOptic);K.position.set(z,.01,.22),n.add(k,K)}let D=new U(new qe(.05,.06,.1,10),r);D.position.set(0,.18,-.05),n.add(D),i.add(n),l=Vi(e.yellowMetal,e.darkMetal,e.steel,1.05),l.pivot.position.set(-.46,1.06,.05),c=Vi(e.yellowMetal,e.darkMetal,e.steel,1.05),c.pivot.position.set(.46,1.06,.05),i.add(l.pivot,c.pivot),a.position.set(0,.78,.68),i.add(a)}else if(s==="engineer"){g=1.62,o.color.setHex(8641771),o.emissive.setHex(4507864),h=hl(e.cyanArmor,e.darkMetal,e.steel,.96,.9),h.position.set(-.2,.84,0),d=hl(e.cyanArmor,e.darkMetal,e.steel,.96,.9),d.position.set(.2,.84,0),t.add(h,d);let x=new U(Qe(.5,.22,.36,.04,1),e.darkMetal);x.position.y=.88,i.add(x);let w=new U(Qe(.62,.64,.44,.05,2),e.cyanArmor);w.position.y=1.28,w.castShadow=!0,i.add(w);let b=new U(new qe(.14,.14,.56,12),e.steel);b.position.set(0,1.32,-.32),i.add(b);let _=new U(new Ie(.06,.38,.04),r);_.position.set(0,1.32,-.45),i.add(_);let S=new U(new Pt(.11,.024,8,18),r);S.position.set(0,1.32,.23),i.add(S),n.position.set(0,1.72,.04);let P=new U(new qe(.09,.12,.16,10),e.darkMetal);P.position.y=-.1,n.add(P);let R=new U(Qe(.32,.28,.38,.06,2),e.steel);R.castShadow=!0,n.add(R);let L=new U(new It(.075,14,10),o);L.position.set(0,0,.18);let B=new U(new Pt(.088,.018,8,16),e.darkMetal);B.position.set(0,0,.19);let D=new U(new Ie(.03,.26,.14),e.cyanArmor);D.position.set(-.18,.06,-.02),D.rotation.x=-.25;let z=D.clone();z.position.x=.18,n.add(L,B,D,z),i.add(n);let k=new Ke({color:8641771,emissive:4507864,emissiveIntensity:2.5});l=Vi(e.cyanArmor,e.darkMetal,e.steel,.98),l.pivot.position.set(-.39,1.48,0),c=Vi(e.cyanArmor,e.darkMetal,e.steel,.98,k),c.pivot.position.set(.39,1.48,0),i.add(l.pivot,c.pivot),a.position.set(0,1.1,.65),i.add(a)}else if(s==="guard"){g=1.66,o.color.setHex(15222856),o.emissive.setHex(13908024),r.color.setHex(13188927),r.emissive.setHex(13188927),h=hl(e.darkMetal,e.darkMetal,e.steel,1.04,1.28),h.position.set(-.27,.88,0),d=hl(e.darkMetal,e.darkMetal,e.steel,1.04,1.28),d.position.set(.27,.88,0),t.add(h,d);let x=new U(Qe(.68,.26,.48,.04,1),e.darkMetal);x.position.y=.94,i.add(x);let w=new U(Qe(.92,.72,.62,.07,2),e.darkMetal);w.position.y=1.38,w.castShadow=!0,i.add(w);let b=new U(Qe(.66,.48,.14,.04,1),e.redArmor);b.position.set(0,1.4,.3),i.add(b);for(let R of[-.56,.56]){let L=new U(Qe(.32,.32,.46,.05,2),e.redArmor);L.position.set(R,1.62,0),L.rotation.z=R<0?.28:-.28,L.castShadow=!0,i.add(L);let B=new U(new Ie(.16,.06,.06),r);B.position.set(R,1.78,.16),i.add(B)}n.position.set(0,1.84,.06);let _=new U(Qe(.42,.28,.42,.05,2),e.darkMetal);_.castShadow=!0;let S=new U(new Ie(.32,.065,.06),o);S.position.set(0,.01,.21);let P=new U(new Ie(.08,.14,.36),e.redArmor);P.position.set(0,.15,-.02),n.add(_,S,P),i.add(n),l=Vi(e.redArmor,e.darkMetal,e.steel,1.2),l.pivot.position.set(-.62,1.5,.04),c=Vi(e.redArmor,e.darkMetal,e.steel,1.2),c.pivot.position.set(.62,1.5,.04),i.add(l.pivot,c.pivot),a.position.set(0,1.15,.78),i.add(a)}else if(s==="explorer"){g=1.24,o.color.setHex(8641771),o.emissive.setHex(4507864),r.color.setHex(8641771),r.emissive.setHex(4507864),y=new U(new Pt(.32,.045,10,22),r),y.rotation.x=Math.PI*.5,y.position.y=.22,i.add(y);let x=new U(new qe(.36,.22,.24,14),e.darkMetal);x.position.y=.42,i.add(x);for(let z=0;z<3;z++){let k=z*Math.PI*2/3+Math.PI/6,K=new U(Qe(.08,.28,.26,.02,1),e.orangeMetal);K.position.set(Math.sin(k)*.34,.55,Math.cos(k)*.34),K.rotation.y=k,i.add(K)}let w=new U(new It(.38,18,14),e.pearlShell);w.scale.set(1,.92,1.15),w.position.y=.85,w.castShadow=!0,i.add(w);let b=new U(new Pt(.36,.03,8,22),e.orangeMetal);b.rotation.x=Math.PI*.5,b.position.y=.85,i.add(b),n.position.set(0,1.24,.12);let _=new U(new It(.24,16,12),e.darkMetal);_.castShadow=!0,n.add(_);let S=new U(new It(.075,12,10),o);S.position.set(0,.02,.21);let P=new U(new It(.038,8,8),r);P.position.set(-.12,.06,.18);let R=P.clone();R.position.x=.12,n.add(S,P,R),f=new lt,f.position.set(0,.27,-.06);let L=new U(new qe(.022,.028,.18,8),e.steel);L.position.y=.06;let B=new U(new qe(.18,.04,.06,14),e.pearlShell);B.position.set(0,.16,.04),B.rotation.x=.85,f.add(L,B),n.add(f),m=new U(new qe(.01,.014,.42,6),e.steel),m.position.set(.18,.34,-.14),m.rotation.z=-.16;let D=new U(new It(.024,8,8),r);D.position.y=.22,m.add(D),n.add(m),i.add(n),l=Vi(e.pearlShell,e.darkMetal,e.steel,.72),l.pivot.position.set(-.4,.86,.08),c=Vi(e.pearlShell,e.darkMetal,e.steel,.72),c.pivot.position.set(.4,.86,.08),i.add(l.pivot,c.pivot),a.position.set(0,.65,.6),i.add(a)}else{g=1.25,y=new U(new Pt(.28,.036,10,24),r),y.rotation.x=Math.PI*.5,y.position.y=.24,i.add(y);let x=new U(new It(.32,18,12),e.darkMetal);x.scale.set(1,.75,1),x.position.y=.45,i.add(x);let w=new U(new It(.38,22,16),e.pearlShell);w.scale.set(1.02,1.15,.94),w.position.y=.82,w.castShadow=!0,i.add(w);let b=new U(new Pt(.26,.045,10,20),e.darkMetal);b.rotation.x=Math.PI*.5,b.position.y=1.12,i.add(b);let _=new U(new Pt(.085,.02,8,16),r);_.position.set(0,.84,.36),i.add(_),n.position.set(0,1.32,.04);let S=new U(Qe(.56,.38,.4,.12,3),e.pearlShell);S.castShadow=!0,n.add(S),p=oy(),Du(p,"idle",!1,0);let P=new Ke({map:p.tex,emissiveMap:p.tex,emissive:16777215,emissiveIntensity:1.35,roughness:.12}),R=new U(new ti(.42,.22),P);R.position.set(0,0,.205),n.add(R);for(let L of[-.31,.31]){let B=new U(new qe(.055,.055,.08,10),e.cyanArmor);B.rotation.z=Math.PI*.5,B.position.set(L,.02,0),n.add(B)}i.add(n),l=Vi(e.pearlShell,e.cyanArmor,e.steel,.72),l.pivot.position.set(-.44,.94,.04),c=Vi(e.pearlShell,e.cyanArmor,e.steel,.72),c.pivot.position.set(.44,.94,.04),i.add(l.pivot,c.pivot),a.position.set(0,.72,.58),i.add(a)}let v=new Fi({color:329481,transparent:!0,opacity:.36,depthWrite:!1}),T=new U(new er(.55,18),v);return T.rotation.x=-Math.PI*.5,T.position.y=.02,t.add(T),{root:t,body:i,head:n,leftArm:l,rightArm:c,leftLeg:h,rightLeg:d,wheels:u,radar:f,antenna:m,hoverRing:y,statusMat:r,opticMat:o,carryAnchor:a,companionFace:p,visorHeight:g,setFaceMood:(x,w,b)=>{p&&Du(p,x,w,b)}}}var Uu=Et(()=>{Xt();al()});function ay(){let s=new Map,e=new Map;for(let t of xu)s.set(t.id,t),e.set(t.id,[]);for(let[t,i,n]of vu){let r=s.get(t),o=s.get(i);if(!r||!o)continue;let a=Math.hypot(o.x-r.x,o.z-r.z);e.get(t).push({to:i,cost:a,doorId:n||null}),e.get(i).push({to:t,cost:a,doorId:n||null})}return{nodes:s,adj:e}}function Ou(s,e){let t=null,i=1/0;for(let n of dl.nodes.values()){let r=Math.hypot(n.x-s,n.z-e);r<i&&(i=r,t=n)}return t}function ly(s,e,t,i,n,r){let o=Ou(s,e),a=Ou(t,i);if(!o||!a)return[];if(o.id===a.id)return[{x:t,z:i,doorId:null}];let l=new Map([[o.id,0]]),c=new Map,h=new Set([o.id]);for(;h.size>0;){let f=null,m=1/0;for(let y of h){let p=l.get(y)??1/0;p<m&&(m=p,f=y)}if(f===a.id)break;h.delete(f);for(let y of dl.adj.get(f)||[]){let p=0;if(y.doorId){let v=n.doors.get(y.doorId);if(v&&v.locked)continue;v&&!v.open&&!r&&(p=18)}let g=m+y.cost+p;g<(l.get(y.to)??1/0)&&(l.set(y.to,g),c.set(y.to,{from:f,doorId:y.doorId}),h.add(y.to))}}if(!c.has(a.id))return[];let d=[{x:t,z:i,doorId:null}],u=a.id;for(;u!==o.id;){let f=c.get(u);if(!f)break;let m=dl.nodes.get(u);d.unshift({x:m.x,z:m.z,doorId:f.doorId}),u=f.from}return d}var dl,Xc,ul,Fu=Et(()=>{Xt();Rs();Uu();dl=ay();Xc=class{constructor(e,t,i){this.id=e.id,this.name=e.name,this.type=e.type,this.archetype=Mu[e.type],this.model=Nu(e.type,t),this.model.root.position.set(e.x,0,e.z),this.model.root.rotation.y=e.rotY||0,i.add(this.model.root),this.pos=this.model.root.position,this.rotY=e.rotY||0,this.speed=0,this.animPhase=Math.random()*10,this.blinkTimer=2+Math.random()*3,this.mood="idle",this.moodTimer=0,this.statusFlashTimer=0,this.statusFlashColor=4507864,this.observingActor=null,this.observationBuffer=new Map,this.episodicMemory=[],this.objectMemory=new Map,this.learnedBehaviors=new Map,this.lastObserved=null,this.totalDemonstrationsSeen=0,this.socialSyncCooldown=5,this.state="idle",this.objective="Awaiting observation",this.activeBehavior=null,this.path=[],this.targetPos=null,this.targetDoorId=null,this.targetPropId=null,this.targetSocketId=null,this.heldPropId=null,this.decisionTimer=1+Math.random()*1.8,this.actTimer=0,this.stuckTimer=0,this.lastCheckPos=new C(e.x,0,e.z),this.behaviorCooldowns=new Map,this.aiTickAccum=Math.random()*.15,this.lookTarget=new C,this.hasLookTarget=!1,this.headYaw=0,this.headPitch=0}getEyePosition(e){return e.set(this.pos.x,this.model.visorHeight,this.pos.z)}recordEpisode(e){this.episodicMemory.unshift({...e,timeStr:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})}),this.episodicMemory.length>24&&(this.episodicMemory.length=24)}serialize(){return{id:this.id,x:Number(this.pos.x.toFixed(2)),z:Number(this.pos.z.toFixed(2)),rotY:Number(this.rotY.toFixed(2)),episodicMemory:this.episodicMemory,objectMemory:Array.from(this.objectMemory.values()),learnedBehaviors:Array.from(this.learnedBehaviors.values()),lastObserved:this.lastObserved,totalDemonstrationsSeen:this.totalDemonstrationsSeen}}deserialize(e){if(e){if(typeof e.x=="number"&&typeof e.z=="number"&&(this.pos.set(e.x,0,e.z),this.rotY=e.rotY||0,this.model.root.rotation.y=this.rotY),this.episodicMemory=Array.isArray(e.episodicMemory)?e.episodicMemory:[],this.objectMemory.clear(),Array.isArray(e.objectMemory))for(let t of e.objectMemory)this.objectMemory.set(t.id,t);if(this.learnedBehaviors.clear(),Array.isArray(e.learnedBehaviors))for(let t of e.learnedBehaviors)this.learnedBehaviors.set(t.actionType,t);this.lastObserved=e.lastObserved||null,this.totalDemonstrationsSeen=e.totalDemonstrationsSeen||0}}getOverallProgress(){if(this.learnedBehaviors.size===0)return 0;let e=0;for(let t of this.learnedBehaviors.values())e+=t.mastery;return Math.min(100,Math.round(e/Math.max(4,this.learnedBehaviors.size)*100))}hasLearned(e){return this.learnedBehaviors.has(e)}forgetBehavior(e){this.learnedBehaviors.delete(e),this.recordEpisode({kind:"system",actionType:e,summary:`Memory purged: ${sn[e]||e}`,success:!0})}resetMemory(){this.episodicMemory=[],this.objectMemory.clear(),this.learnedBehaviors.clear(),this.observationBuffer.clear(),this.lastObserved=null,this.totalDemonstrationsSeen=0,this.objective="Memory wiped \u2014 awaiting observation"}},ul=class{constructor(e,t,i,n,r,o,a){this.scene=e,this.mats=t,this.facility=i,this.props=n,this.sound=r,this.particles=o,this.callbacks=a||{},this.robots=Wc.map(l=>new Xc(l,t,e)),this.byId=new Map(this.robots.map(l=>[l.id,l])),this._tmpA=new C,this._tmpB=new C,this.time=0}resetAll(e=!0){for(let t of this.robots){if(t.heldPropId){let i=this.props.getProp(t.heldPropId);i&&(i.heldBy=null),t.heldPropId=null}if(t.resetMemory(),e){let i=Wc.find(n=>n.id===t.id);i&&(t.pos.set(i.x,0,i.z),t.rotY=i.rotY||0,t.model.root.rotation.y=t.rotY)}t.state="idle",t.path=[]}}serializeAll(){return this.robots.map(e=>e.serialize())}deserializeAll(e){if(Array.isArray(e))for(let t of e){let i=this.byId.get(t.id);i&&i.deserialize(t)}}broadcastAction(e){let t=e.position,i=e.actorKind==="player";for(let n of this.robots)n.id!==e.actorId&&this._canObservePoint(n,t,i?1:.9)&&this._ingestObservation(n,e)}_canObservePoint(e,t,i=1){let n=e.getEyePosition(this._tmpA),r=t.x-n.x,o=t.z-n.z,a=Math.hypot(r,o),l=e.archetype.visionRange*i;if(a>l)return!1;if(a>4.5&&e.type!=="companion"){let c=Math.sin(e.rotY),h=Math.cos(e.rotY);if((r*c+o*h)/a<e.archetype.visionCos)return!1}return this._tmpB.set(t.x,Math.max(1,t.y||1.1),t.z),this.facility.hasLineOfSight(n,this._tmpB)}_ingestObservation(e,t){e.totalDemonstrationsSeen+=1,e.lastObserved=`${t.actorLabel}: ${sn[t.actionType]||t.actionType}`,e.observingActor={id:t.actorId,label:t.actorLabel,actionLabel:sn[t.actionType]||t.actionType,timer:3.4,progress:1},e.lookTarget.set(t.position.x,t.position.y||1.4,t.position.z),e.hasLookTarget=!0,e.mood="watching",e.moodTimer=2.6;let i=e.observationBuffer.get(t.actorId)||[],n=performance.now(),r=i.filter(u=>n-u.t<2e4);r.push({actionType:t.actionType,objectKind:t.objectKind,targetKind:t.targetKind,t:n}),e.observationBuffer.set(t.actorId,r);let o=r.slice(-3).map(u=>u.actionType);if(e.recordEpisode({kind:"observed",actor:t.actorLabel,actionType:t.actionType,objectKind:t.objectKind,summary:`Saw ${t.actorLabel} ${sn[t.actionType]||t.actionType}`+(t.objectLabel?` (${t.objectLabel})`:""),success:t.success!==!1}),t.objectId){let u=this.props.getProp(t.objectId);u&&e.objectMemory.set(u.id,{id:u.id,kind:u.kind,label:u.label,x:u.mesh.position.x,y:u.mesh.position.y,z:u.mesh.position.z,room:this.facility.getRoomAt(u.mesh.position.x,u.mesh.position.z).name,lastSeen:Date.now()})}let a=e.learnedBehaviors.get(t.actionType),l=e.archetype.learningRate,c=t.actorKind==="robot",h=(c?.36:.52)*l,d=!1;if(a)a.demonstrations+=1,a.confidence=Math.min(.99,a.confidence+h*.42),a.mastery=Math.min(1,a.mastery+h*.38),o.length>a.sequence.length&&(a.sequence=o),!a.objectKind&&t.objectKind&&(a.objectKind=t.objectKind);else{d=!0;let u=Math.min(.82,.38+h);e.learnedBehaviors.set(t.actionType,{actionType:t.actionType,label:sn[t.actionType]||t.actionType,objectKind:t.objectKind||null,targetKind:t.targetKind||null,sequence:o,confidence:u,mastery:Math.min(.65,u*.8),demonstrations:1,attempts:0,successes:0,failures:0,source:c?t.actorLabel:"Operator",lastUsed:0})}e.statusFlashColor=d?6750172:8641771,e.statusFlashTimer=1.6,e.mood=d?"learn":"watching",this.sound&&this.sound.playRobotChirp(e.type,d?"learn":"curious",.85),d&&(e.decisionTimer=Math.min(e.decisionTimer,1.4),this.callbacks.onLearn?.(e,e.learnedBehaviors.get(t.actionType),c)),t.actionType===ze.INSERT_BATTERY&&!e.hasLearned(ze.CARRY)&&e.learnedBehaviors.set(ze.CARRY,{actionType:ze.CARRY,label:sn[ze.CARRY],objectKind:"battery",targetKind:null,sequence:[ze.PICK_UP,ze.CARRY],confidence:Math.min(.75,.36+h),mastery:.4,demonstrations:1,attempts:0,successes:0,failures:0,source:c?t.actorLabel:"Operator (inferred)",lastUsed:0})}_scanVisibleEnvironment(e){let t=e.getEyePosition(this._tmpA),i=e.archetype.visionRange;for(let n of this.props.props){if(n.heldBy&&n.heldBy!==e.id||n.socketedIn)continue;let r=n.mesh.position.x-t.x,o=n.mesh.position.z-t.z;r*r+o*o>i*i||this.facility.hasLineOfSight(t,this._tmpB.set(n.mesh.position.x,n.mesh.position.y+.3,n.mesh.position.z))&&e.objectMemory.set(n.id,{id:n.id,kind:n.kind,label:n.label,x:n.mesh.position.x,y:n.mesh.position.y,z:n.mesh.position.z,room:this.facility.getRoomAt(n.mesh.position.x,n.mesh.position.z).name,lastSeen:Date.now()})}if(e.socialSyncCooldown<=0)for(let n of this.robots){if(n.id===e.id)continue;if(e.pos.distanceTo(n.pos)<5.2&&this.facility.hasLineOfSight(t,n.getEyePosition(this._tmpB))){let o=0;for(let[l,c]of n.objectMemory.entries()){let h=e.objectMemory.get(l);(!h||c.lastSeen>h.lastSeen)&&(e.objectMemory.set(l,{...c}),o++)}let a=null;for(let[l,c]of n.learnedBehaviors.entries())if(c.mastery>=.48&&!e.learnedBehaviors.has(l)){e.learnedBehaviors.set(l,{...c,confidence:Math.max(.38,c.confidence*.72),mastery:Math.max(.28,c.mastery*.65),demonstrations:1,attempts:0,successes:0,failures:0,source:`${n.name} (peer sync)`}),a=e.learnedBehaviors.get(l);break}a?(e.socialSyncCooldown=14,n.socialSyncCooldown=10,e.statusFlashColor=8641771,e.statusFlashTimer=1.4,e.mood="happy",e.moodTimer=2,e.recordEpisode({kind:"social",actionType:a.actionType,summary:`Synced [${a.label}] from ${n.name}`,success:!0}),this.sound?.playRobotChirp(e.type,"share",.6),this.callbacks.onLearn?.(e,a,!0)):o>0&&(e.socialSyncCooldown=9)}}}_findKnownProp(e,t,i=null){let n=null,r=1/0;for(let o of e.objectMemory.values()){if(o.kind!==t)continue;let a=this.props.getProp(o.id);if(!a||a.heldBy||a.socketedIn||a.fixed||i&&!i(a))continue;let l=Math.hypot(a.mesh.position.x-e.pos.x,a.mesh.position.z-e.pos.z);l<r&&(r=l,n=a)}if(n)return n;if(e.type==="worker"||e.type==="engineer"||e.type==="guard"||e.type==="companion")for(let o of this.props.props){if(o.kind!==t||o.heldBy||o.socketedIn||o.fixed||i&&!i(o))continue;let a=Math.hypot(o.mesh.position.x-e.pos.x,o.mesh.position.z-e.pos.z);a<22&&a<r&&(r=a,n=o)}return n}_chooseNextTask(e,t){let i=[],n=this.time,r=h=>n>=(e.behaviorCooldowns.get(h)||0),o=Array.from(this.facility.sockets.values()).find(h=>!h.powered);if(o&&e.hasLearned(ze.INSERT_BATTERY)&&r("insert_battery")){let h=e.heldPropId?this.props.getProp(e.heldPropId):this._findKnownProp(e,"battery",d=>d.charged);if(h&&h.kind==="battery"&&h.charged){let d=e.learnedBehaviors.get(ze.INSERT_BATTERY),u=e.archetype.priorities.insert_battery||1;i.push({score:3.1*d.confidence*u,kind:"deliver_battery",prop:h,socket:o,behavior:d})}}if(!this.facility.relayRepaired&&e.hasLearned(ze.REPAIR_MACHINE)&&r("repair_machine")){let h=e.learnedBehaviors.get(ze.REPAIR_MACHINE),d=e.archetype.priorities.repair_machine||1;i.push({score:3*h.confidence*d,kind:"repair_relay",behavior:h})}if(this.facility.pylonActive&&e.hasLearned(ze.DEFEND_THREAT)&&r("defend_threat")){let h=e.heldPropId?this.props.getProp(e.heldPropId):this._findKnownProp(e,"crate")||this._findKnownProp(e,"scrap");if(h){let d=e.learnedBehaviors.get(ze.DEFEND_THREAT),u=e.archetype.priorities.defend_threat||1;i.push({score:3.2*d.confidence*u,kind:"defend_pylon",prop:h,behavior:d})}}if(e.hasLearned(ze.STORE_CRATE)&&r("store_crate")){let h=this.facility.salvagePad,d=this._findKnownProp(e,"crate",u=>Math.abs(u.mesh.position.x-h.x)>1.7||Math.abs(u.mesh.position.z-h.z)>1.5);if(d){let u=e.learnedBehaviors.get(ze.STORE_CRATE),f=e.archetype.priorities.store_crate||1;i.push({score:2*u.confidence*f,kind:"store_crate",prop:d,behavior:u})}}if((e.hasLearned(ze.CARRY)||e.hasLearned(ze.PICK_UP))&&r("carry")){let h=e.learnedBehaviors.get(ze.CARRY)||e.learnedBehaviors.get(ze.PICK_UP),d=h.objectKind||(e.type==="worker"?"crate":"battery"),u=this._findKnownProp(e,d);if(u){let f=e.archetype.priorities.carry||.8;i.push({score:1.45*h.confidence*f,kind:"carry_demo",prop:u,behavior:h})}}if(e.hasLearned(ze.OPEN_DOOR)&&r("open_door")){let h=e.learnedBehaviors.get(ze.OPEN_DOOR);for(let d of this.facility.doors.values())if(!d.locked&&!d.open&&d.id!=="DOOR_LAB"&&Math.hypot(d.x-e.pos.x,d.z-e.pos.z)<8.5){i.push({score:1.55*h.confidence*(e.archetype.priorities.open_door||1),kind:"open_door",door:d,behavior:h});break}}if(i.length>0){i.sort((d,u)=>u.score-d.score);let h=i[0];this._startTask(e,h);return}if(e.type==="companion"&&t){let h=e.pos.distanceTo(t);if(h>4.2&&h<28){let d=new C(t.x+(Math.random()-.5)*2.2,0,t.z+(Math.random()-.5)*2.2);this._navigateTo(e,d.x,d.z,"Following operator"),e.state="follow";return}e.state="idle",e.objective="Observing operator",e.decisionTimer=2;return}let a={worker:["atrium_w","stg_c","stg_e","atrium_c","stg_s"],engineer:["rly_c","rly_w","rly_n","pwr_s","atrium_e"],guard:["sec_s","sec_c","corr_e","corr_c"],explorer:["corr_c","corr_w","corr_e","stg_c","rly_c","atrium_c","pwr_s","cryo_n"]}[e.type]||["atrium_c","corr_c"],l=a[Math.floor(Math.random()*a.length)],c=dl.nodes.get(l);if(c){let h=c.x+(Math.random()-.5)*1.4,d=c.z+(Math.random()-.5)*1.4;this._navigateTo(e,h,d,e.type==="explorer"?`Scanning ${this.facility.getRoomAt(h,d).name}`:`Patrolling ${this.facility.getRoomAt(h,d).name}`),e.state="wander"}}_startTask(e,t){if(t.behavior&&t.behavior.confidence<.62&&Math.random()<.28&&(t.kind==="deliver_battery"||t.kind==="store_crate")){let i=this.props.props.find(n=>!n.fixed&&!n.heldBy&&!n.socketedIn&&n.kind!==t.prop.kind&&e.pos.distanceTo(n.mesh.position)<9);i&&(t.prop=i,t.isMistake=!0)}if(e.activeBehavior=t,e.targetPropId=t.prop?t.prop.id:null,e.targetSocketId=t.socket?t.socket.id:null,e.targetDoorId=t.door?t.door.id:null,t.kind==="open_door"){let i=t.door.panelPositions[0];this._navigateTo(e,i.x,i.z,`Operating ${t.door.label}`),e.state="move"}else t.kind==="repair_relay"?(this._navigateTo(e,this.facility.relayRepair.pos.x,this.facility.relayRepair.pos.z,"Repairing Auxiliary Relay"),e.state="move"):t.prop&&e.heldPropId===t.prop.id?this._routeWithHeldObject(e):t.prop&&(this._navigateTo(e,t.prop.mesh.position.x,t.prop.mesh.position.z,`Fetching ${t.prop.label}`),e.state="move")}_routeWithHeldObject(e){let t=e.activeBehavior;if(t)if(t.kind==="deliver_battery"&&t.socket)this._navigateTo(e,t.socket.anchorWorld.x,t.socket.anchorWorld.z,`Installing power cell \u2192 ${t.socket.label}`),e.state="move";else if(t.kind==="store_crate"){let i=this.facility.salvagePad;this._navigateTo(e,i.x+(Math.random()-.5)*1.1,i.z+(Math.random()-.5)*.8,"Hauling crate to Salvage Pad"),e.state="move"}else if(t.kind==="defend_pylon")this._navigateTo(e,this.facility.arcPylon.pos.x,this.facility.arcPylon.pos.z+5.2,"Engaging Arc Pylon #4"),e.state="move";else{let i=[{x:-2.6,z:4.5},{x:2.8,z:2.2},{x:-18.5,z:4.5}],n=i[Math.floor(Math.random()*i.length)];this._navigateTo(e,n.x,n.z,"Relocating object (demonstrated)"),e.state="move"}}_navigateTo(e,t,i,n){let r=e.hasLearned(ze.OPEN_DOOR)||e.type==="engineer"||e.type==="companion";e.path=ly(e.pos.x,e.pos.z,t,i,this.facility,r),e.targetPos={x:t,z:i},e.objective=n,e.stuckTimer=0,e.lastCheckPos.copy(e.pos)}_executeArrival(e){let t=e.activeBehavior;if(!t){e.state="idle",e.decisionTimer=1.6;return}if(t.kind==="open_door"){let i=this.facility.doors.get(t.door.id);i&&!i.locked&&!i.open&&(this.facility.setDoorOpen(i.id,!0),this.sound?.playDoor(!0),this._recordAttempt(e,t.behavior,!0,`Opened ${i.label}`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:ze.OPEN_DOOR,objectId:null,objectKind:"door",position:e.pos.clone(),success:!0})),e.activeBehavior=null,e.behaviorCooldowns.set("open_door",this.time+12),e.state="idle",e.decisionTimer=1.8;return}if(t.kind==="repair_relay"){e.state="act",e.actTimer=2.4,e.mood="busy",e.objective="Welding Relay Junction";return}if(t.prop&&!e.heldPropId){let i=this.props.getProp(t.prop.id);if(!i||i.heldBy||i.socketedIn){this._recordAttempt(e,t.behavior,!1,`Target missing: ${t.prop.label}`),e.mood="confused",e.moodTimer=2.2,e.activeBehavior=null,e.behaviorCooldowns.set(t.behavior.actionType,this.time+8),e.state="confused",e.actTimer=1.6;return}i.heldBy=e.id,i.lastMovedBy=e.id,i.vx=0,i.vy=0,i.vz=0,e.heldPropId=i.id,this.sound?.playPickup(),e.recordEpisode({kind:"action",actionType:ze.PICK_UP,summary:`Picked up ${i.label}`,success:!0}),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:ze.PICK_UP,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0}),this._routeWithHeldObject(e);return}if(e.heldPropId){let i=this.props.getProp(e.heldPropId);if(!i){e.heldPropId=null,e.activeBehavior=null,e.state="idle";return}if(t.kind==="deliver_battery"&&t.socket){let n=this.facility.sockets.get(t.socket.id);if(n&&!n.powered&&i.kind==="battery"&&i.charged&&!t.isMistake)i.heldBy=null,e.heldPropId=null,this.callbacks.onRobotInsertBattery?.(e,i,n),this._recordAttempt(e,t.behavior,!0,`Installed ${i.label} into ${n.label}`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:ze.INSERT_BATTERY,objectId:i.id,objectKind:"battery",objectLabel:i.label,targetId:n.id,targetKind:"socket",position:e.pos.clone(),success:!0}),e.behaviorCooldowns.set("insert_battery",this.time+7);else{this._dropHeld(e,i),this._recordAttempt(e,t.behavior,!1,t.isMistake?`Mistake: brought ${i.label} instead of battery!`:"Socket unavailable"),e.mood="confused",e.moodTimer=2.5,e.behaviorCooldowns.set("insert_battery",this.time+10),e.state="confused",e.actTimer=1.8,e.activeBehavior=null;return}}else if(t.kind==="store_crate"){this._dropHeld(e,i);let n=this.facility.salvagePad,r=i.kind==="crate"&&Math.abs(i.mesh.position.x-n.x)<2.2&&Math.abs(i.mesh.position.z-n.z)<1.9;this._recordAttempt(e,t.behavior,r,r?`Shelved ${i.label} on Salvage Pad`:`Dropped wrong item (${i.label})`),r&&(this.callbacks.onRobotStoreCrate?.(e,i),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:ze.STORE_CRATE,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0})),e.behaviorCooldowns.set("store_crate",this.time+14)}else if(t.kind==="defend_pylon"){let n=this.facility.arcPylon.pos,r=new C().subVectors(n,i.mesh.position);r.y+=1.4,r.normalize(),i.heldBy=null,e.heldPropId=null,i.vx=r.x*11.2,i.vy=r.y*5.6+2.4,i.vz=r.z*11.2,i.spinX=4.2,i.spinY=2,i.grounded=!1,this.sound?.playDrop(!0,.8),this._recordAttempt(e,t.behavior,!0,`Hurled ${i.label} at Arc Pylon #4!`),this.broadcastAction({actorId:e.id,actorKind:"robot",actorLabel:e.name,actionType:ze.DEFEND_THREAT,objectId:i.id,objectKind:i.kind,objectLabel:i.label,position:e.pos.clone(),success:!0}),e.behaviorCooldowns.set("defend_threat",this.time+6.5)}else this._dropHeld(e,i),this._recordAttempt(e,t.behavior,!0,`Moved ${i.label}`),e.behaviorCooldowns.set("carry",this.time+16);e.activeBehavior=null,e.state="idle",e.decisionTimer=2.2}}_dropHeld(e,t){t.heldBy=null,e.heldPropId=null;let i=Math.sin(e.rotY)*.9,n=Math.cos(e.rotY)*.9;t.mesh.position.set(e.pos.x+i,.35,e.pos.z+n),t.vx=i*.6,t.vy=.2,t.vz=n*.6,t.grounded=!1,this.sound?.playDrop(t.kind==="crate",.6)}_recordAttempt(e,t,i,n){t&&(t.attempts+=1,t.lastUsed=Date.now(),i?(t.successes+=1,t.confidence=Math.min(.99,t.confidence+.08),t.mastery=Math.min(1,t.mastery+.12)):(t.failures+=1,t.confidence=Math.max(.28,t.confidence-.06))),e.recordEpisode({kind:"action",actionType:t?.actionType||"unknown",summary:n,success:i}),e.statusFlashColor=i?6287560:15237692,e.statusFlashTimer=1.6,e.mood=i?"happy":"confused",e.moodTimer=2.2,this.sound?.playRobotChirp(e.type,i?"happy":"confused",.7),i&&this.callbacks.onAutonomousSuccess?.(e,t,n)}update(e,t){this.time+=e;for(let i of this.robots){let n=t?i.pos.distanceTo(t):10,r=n<16?0:n<32?.08:.2;if(i.aiTickAccum+=e,i.observingActor&&(i.observingActor.timer-=e,i.observingActor.progress=Math.max(0,i.observingActor.timer/3.4),i.observingActor.timer<=0&&(i.observingActor=null)),i.moodTimer>0&&(i.moodTimer-=e,i.moodTimer<=0&&(i.mood=i.state==="move"?"busy":"idle")),i.statusFlashTimer>0&&(i.statusFlashTimer-=e),i.socialSyncCooldown>0&&(i.socialSyncCooldown-=e),i.aiTickAccum>=r){let o=i.aiTickAccum;i.aiTickAccum=0,this._updateLogic(i,o,t)}this._updateAnimation(i,e,t)}}_updateLogic(e,t,i){if(Math.random()<t*1.4&&this._scanVisibleEnvironment(e),e.state==="act"){e.actTimer-=t,Math.random()<t*5&&this.particles.emitSparks(this.facility.relayRepair.pos,3,7923967,2.2),e.actTimer<=0&&e.activeBehavior?.kind==="repair_relay"&&(this.callbacks.onRobotRepairRelay?.(e),this._recordAttempt(e,e.activeBehavior.behavior,!0,"Repaired Auxiliary Relay Junction"),e.activeBehavior=null,e.behaviorCooldowns.set("repair_machine",this.time+20),e.state="idle",e.decisionTimer=2),e.speed=0;return}if(e.state==="confused"){e.actTimer-=t,e.speed=0,e.actTimer<=0&&(e.state="idle",e.decisionTimer=1.5);return}if(e.state==="move"||e.state==="wander"||e.state==="follow"){if(e.path.length===0){e.speed=0,e.state==="move"?this._executeArrival(e):(e.state="idle",e.decisionTimer=2.2+Math.random()*2.5);return}let n=e.path[0];if(n.doorId){let p=this.facility.doors.get(n.doorId);if(p&&!p.open&&Math.hypot(p.x-e.pos.x,p.z-e.pos.z)<2.6)if(!p.locked&&(e.hasLearned(ze.OPEN_DOOR)||e.type==="engineer"||e.type==="companion"))this.facility.setDoorOpen(p.id,!0),this.sound?.playDoor(!0),e.recordEpisode({kind:"action",actionType:ze.OPEN_DOOR,summary:`Opened ${p.label}`,success:!0});else{e.path=[],e.mood="confused",e.moodTimer=2,e.objective=`Blocked by ${p.label}`,e.state="confused",e.actTimer=1.4;return}}let r=n.x-e.pos.x,o=n.z-e.pos.z;if(Math.hypot(r,o)<(e.path.length===1?1.15:.7)){e.path.shift();return}let c=Math.atan2(r,o)-e.rotY;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;e.rotY+=Math.sign(c)*Math.min(Math.abs(c),e.archetype.turnSpeed*t);let h=0,d=0;for(let p of this.robots){if(p.id===e.id)continue;let g=e.pos.x-p.pos.x,v=e.pos.z-p.pos.z,T=Math.hypot(g,v);T>.01&&T<1.35&&(h+=g/T*(1.35-T)*1.4,d+=v/T*(1.35-T)*1.4)}let u=e.archetype.speed*(e.heldPropId?.85:1),f=e.pos.x+(Math.sin(e.rotY)*u+h)*t,m=e.pos.z+(Math.cos(e.rotY)*u+d)*t,y=this.facility.resolveHorizontalCircle(f,.9,m,.52);e.pos.x=y.x,e.pos.z=y.z,e.speed=u,e.stuckTimer+=t,e.stuckTimer>2.8&&(e.pos.distanceTo(e.lastCheckPos)<.35&&(e.path=[],e.state="confused",e.actTimer=1.1,e.mood="confused",e.moodTimer=1.6,e.objective="Path obstructed \u2014 recalculating"),e.stuckTimer=0,e.lastCheckPos.copy(e.pos));return}e.speed=0,e.decisionTimer-=t,e.decisionTimer<=0&&(e.decisionTimer=2.6+Math.random()*2,this._chooseNextTask(e,i))}_updateAnimation(e,t,i){e.animPhase+=t*(e.speed>.2?6.8:2.1);let n=e.model;n.root.rotation.y=e.rotY;let r=null,o=1.4,a=null;e.observingActor&&e.hasLookTarget?(r=e.lookTarget.x,o=e.lookTarget.y,a=e.lookTarget.z):i&&e.pos.distanceTo(i)<8.5?(r=i.x,o=i.y+1.55,a=i.z):e.path.length>0&&(r=e.path[0].x,o=n.visorHeight,a=e.path[0].z);let l=0,c=0;if(r!==null){let f=Math.atan2(r-e.pos.x,a-e.pos.z)-e.rotY;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;l=Math.max(-.95,Math.min(.95,f));let m=Math.hypot(r-e.pos.x,a-e.pos.z);c=Math.max(-.35,Math.min(.35,-Math.atan2(o-n.visorHeight,Math.max(.5,m))))}e.state==="confused"&&(l=Math.sin(e.animPhase*1.4)*.55),e.headYaw+=(l-e.headYaw)*Math.min(1,t*5),e.headPitch+=(c-e.headPitch)*Math.min(1,t*4.5),n.head.rotation.y=e.headYaw,n.head.rotation.x=e.headPitch;let h=Math.min(1,e.speed/2.2);if(n.leftLeg&&n.rightLeg)n.leftLeg.rotation.x=Math.sin(e.animPhase)*.45*h,n.rightLeg.rotation.x=-Math.sin(e.animPhase)*.45*h,n.body.position.y=Math.abs(Math.sin(e.animPhase))*.055*h+Math.sin(this.time*1.8+e.pos.x)*.015;else if(n.hoverRing)n.body.position.y=Math.sin(this.time*3.1+e.pos.z)*.065+.04,n.hoverRing.rotation.z+=t*(1.2+h*3);else{for(let u of n.wheels)u.rotation.x+=t*e.speed*4.6;n.body.position.y=Math.sin(e.animPhase*2)*.014*h}if(n.leftArm&&n.rightArm&&(e.heldPropId?(n.leftArm.pivot.rotation.x+=(-1.15-n.leftArm.pivot.rotation.x)*t*8,n.rightArm.pivot.rotation.x+=(-1.15-n.rightArm.pivot.rotation.x)*t*8,n.leftArm.forePivot.rotation.x+=(-.35-n.leftArm.forePivot.rotation.x)*t*8,n.rightArm.forePivot.rotation.x+=(-.35-n.rightArm.forePivot.rotation.x)*t*8):e.state==="act"?(n.rightArm.pivot.rotation.x=-1.25+Math.sin(this.time*14)*.18,n.leftArm.pivot.rotation.x=-.6):e.mood==="learn"||e.mood==="happy"?(n.leftArm.pivot.rotation.x=-.7+Math.sin(this.time*9)*.35,n.rightArm.pivot.rotation.x=-.7-Math.sin(this.time*9)*.35):(n.leftArm.pivot.rotation.x=-Math.sin(e.animPhase)*.36*h,n.rightArm.pivot.rotation.x=Math.sin(e.animPhase)*.36*h,n.leftArm.forePivot.rotation.x=-.18,n.rightArm.forePivot.rotation.x=-.18)),n.radar&&(n.radar.rotation.y+=t*1.9),n.antenna&&(n.antenna.rotation.z=-.16+Math.sin(this.time*4.5+e.pos.x)*.06),e.heldPropId){let u=this.props.getProp(e.heldPropId);u&&(n.carryAnchor.getWorldPosition(this._tmpA),u.mesh.position.set(this._tmpA.x,this._tmpA.y-u.halfH*.5,this._tmpA.z),u.mesh.rotation.set(0,e.rotY,0))}let d=e.archetype.accent;if(e.statusFlashTimer>0?d=e.statusFlashColor:e.observingActor?d=14219519:e.mood==="confused"?d=14254647:e.state==="act"&&(d=6287615),n.statusMat.color.setHex(d),n.statusMat.emissive.setHex(d),n.statusMat.emissiveIntensity=1.6+Math.sin(this.time*(e.observingActor?9:3.2))*.4,n.companionFace){e.blinkTimer-=t;let u=!1;e.blinkTimer<=0&&(u=e.blinkTimer>-.14,e.blinkTimer<=-.14&&(e.blinkTimer=2.6+Math.random()*2.5)),n.setFaceMood(e.mood,u,this.time)}}}});var fl,Bu=Et(()=>{Xt();Rs();fl=class{constructor(e,t,i){this.camera=e,this.facility=t,this.sound=i,this.position=new C(0,0,22.8),this.velocity=new C,this.yaw=0,this.pitch=-.04,this.smoothYaw=0,this.smoothPitch=-.04,this.grounded=!0,this.coyoteTimer=0,this.bobPhase=0,this.landDip=0,this.keys=new Set,this.enabled=!1,this.locked=!1,this.health=100,this.maxHealth=100,this.hurtFlash=0,this.hasKeycard=!1,this.hasWrench=!1,this.heldPropId=null,this.mouseSensitivity=1,this.headBobEnabled=!0,this._forward=new C,this._right=new C,this._tmpQuat=new gi,this._euler=new Ti(0,0,0,"YXZ"),this._bindEvents()}_bindEvents(){window.addEventListener("keydown",e=>{this.keys.add(e.code),e.code==="Space"&&this.enabled&&e.preventDefault()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("mousemove",e=>{if(!this.enabled||!this.locked)return;let t=.0021*this.mouseSensitivity;this.yaw-=e.movementX*t,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-e.movementY*t))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement!==null})}reset(){this.position.set(0,0,22.8),this.velocity.set(0,0,0),this.yaw=0,this.pitch=-.04,this.smoothYaw=0,this.smoothPitch=-.04,this.health=100,this.hurtFlash=0,this.hasKeycard=!1,this.hasWrench=!1,this.heldPropId=null,this.keys.clear()}damage(e){this.health=Math.max(0,this.health-e),this.hurtFlash=1}getEyePosition(e=new C){return e.set(this.position.x,this.position.y+ni.eyeHeight,this.position.z)}getLookDirection(e=new C){return this._euler.set(this.smoothPitch,this.smoothYaw,0,"YXZ"),e.set(0,0,-1).applyEuler(this._euler).normalize()}update(e){if(this.hurtFlash>0&&(this.hurtFlash=Math.max(0,this.hurtFlash-e*2.4)),this.enabled){this.health>0&&this.health<this.maxHealth&&this.hurtFlash<=0&&(this.health=Math.min(this.maxHealth,this.health+e*1.4));let a=0,l=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(a+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(a-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(l+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(l-=1);let c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=c?ni.sprintSpeed:ni.walkSpeed;this._forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this._right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));let d=this._forward.x*a+this._right.x*l,u=this._forward.z*a+this._right.z*l,f=Math.hypot(d,u),m=f>0?d/f*h:0,y=f>0?u/f*h:0,p=this.grounded?12.5:4.2;this.velocity.x+=(m-this.velocity.x)*Math.min(1,e*p),this.velocity.z+=(y-this.velocity.z)*Math.min(1,e*p),this.grounded?this.coyoteTimer=.12:this.coyoteTimer-=e,this.keys.has("Space")&&this.coyoteTimer>0&&(this.velocity.y=ni.jumpVelocity,this.grounded=!1,this.coyoteTimer=0,this.sound?.playJump());let g=this.grounded,v=this.velocity.y;this.velocity.y-=ni.gravity*e;let T=this.position.x+this.velocity.x*e,x=this.position.y+this.velocity.y*e,w=this.position.z+this.velocity.z*e,b=this.facility.getSurfaceHeight(T,w,this.position.y);x<=b?(!g&&v<-3.2&&(this.landDip=Math.min(.18,Math.abs(v)*.018),this.sound?.playLand(Math.min(1,Math.abs(v)/10))),x=b,this.velocity.y=0,this.grounded=!0):this.grounded=!1;let _=this.facility.resolveHorizontalCircle(T,x+.9,w,ni.radius);this.position.set(_.x,x,_.z);let S=Math.hypot(this.velocity.x,this.velocity.z);this.grounded&&S>.7?(this.bobPhase+=e*(c?12.2:8.4),this.sound?.playFootstep(c)):this.bobPhase+=e*1.4,this.landDip*=Math.max(0,1-e*10)}let t=Math.min(1,e*24);this.smoothYaw+=(this.yaw-this.smoothYaw)*t,this.smoothPitch+=(this.pitch-this.smoothPitch)*t;let i=Math.hypot(this.velocity.x,this.velocity.z),n=this.headBobEnabled&&this.grounded&&i>.5?Math.min(1,i/5.2):0,r=Math.sin(this.bobPhase)*.048*n,o=Math.cos(this.bobPhase*.5)*.025*n;this.camera.position.set(this.position.x+Math.cos(this.smoothYaw)*o,this.position.y+ni.eyeHeight+r-this.landDip,this.position.z-Math.sin(this.smoothYaw)*o),this._euler.set(this.smoothPitch,this.smoothYaw,0,"YXZ"),this._tmpQuat.setFromEuler(this._euler),this.camera.quaternion.copy(this._tmpQuat)}}});var pl,zu=Et(()=>{Rs();pl=class{constructor(e){this.cb=e,this.root=document.getElementById("ui-root"),this.watchLayer=document.getElementById("watch-layer"),this.toastBox=document.getElementById("toast-container"),this.vignette=document.getElementById("vignette-overlay"),this.hurtOverlay=document.getElementById("hurt-overlay"),this.mainMenu=document.getElementById("main-menu"),this.pauseMenu=document.getElementById("pause-menu"),this.settingsMenu=document.getElementById("settings-menu"),this.inspectMenu=document.getElementById("inspect-menu"),this.logModal=document.getElementById("log-modal"),this.hud=document.getElementById("hud"),this.healthFill=document.getElementById("health-fill"),this.healthVal=document.getElementById("health-val"),this.roomNameEl=document.getElementById("room-name"),this.powerValEl=document.getElementById("power-val"),this.crosshair=document.getElementById("crosshair"),this.promptBox=document.getElementById("interact-prompt"),this.promptText=document.getElementById("prompt-text"),this.promptSub=document.getElementById("prompt-sub"),this.objList=document.getElementById("objective-list"),this.invHeld=document.getElementById("inv-held"),this.invKey=document.getElementById("inv-key"),this.invWrench=document.getElementById("inv-wrench"),this.invLogs=document.getElementById("inv-logs"),this.continueBtn=document.getElementById("btn-continue"),this.watchEls=new Map,this.inspectedRobotId=null,this.settingsReturnTo="main",this._bindButtons()}_bindButtons(){document.getElementById("btn-new-game").addEventListener("click",()=>this.cb.onNewGame?.()),document.getElementById("btn-continue").addEventListener("click",()=>this.cb.onContinue?.()),document.getElementById("btn-main-settings").addEventListener("click",()=>this.openSettings("main")),document.getElementById("btn-resume").addEventListener("click",()=>this.cb.onResume?.()),document.getElementById("btn-save").addEventListener("click",()=>this.cb.onSave?.()),document.getElementById("btn-load").addEventListener("click",()=>this.cb.onLoad?.()),document.getElementById("btn-pause-settings").addEventListener("click",()=>this.openSettings("pause")),document.getElementById("btn-restart").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("btn-to-main").addEventListener("click",()=>this.cb.onToMain?.()),document.getElementById("btn-settings-close").addEventListener("click",()=>this.closeSettings()),document.getElementById("btn-inspect-close").addEventListener("click",()=>this.cb.onCloseOverlay?.()),document.getElementById("btn-log-close").addEventListener("click",()=>this.cb.onCloseOverlay?.()),document.getElementById("btn-robot-reset-mem").addEventListener("click",()=>{this.inspectedRobotId&&this.cb.onResetRobotMemory?.(this.inspectedRobotId)});let e=(i,n,r)=>{let o=document.getElementById(i),a=document.getElementById(`${i}-val`);o.addEventListener("input",()=>{let l=Number(o.value);a.textContent=r(l),this.cb.onSettingChange?.(n,l)})};e("set-sens","mouseSensitivity",i=>`${i.toFixed(1)}\xD7`),e("set-fov","fov",i=>`${i}\xB0`),e("set-vol","volume",i=>`${Math.round(i*100)}%`);let t=(i,n)=>{let r=document.getElementById(i);r.addEventListener("change",()=>this.cb.onSettingChange?.(n,r.checked))};t("set-bob","headBob"),t("set-bloom","bloom"),t("set-vignette","vignette"),document.getElementById("set-quality").addEventListener("change",i=>{this.cb.onSettingChange?.("quality",i.target.value)})}applySettingsUI(e){document.getElementById("set-sens").value=e.mouseSensitivity,document.getElementById("set-sens-val").textContent=`${e.mouseSensitivity.toFixed(1)}\xD7`,document.getElementById("set-fov").value=e.fov,document.getElementById("set-fov-val").textContent=`${e.fov}\xB0`,document.getElementById("set-vol").value=e.volume,document.getElementById("set-vol-val").textContent=`${Math.round(e.volume*100)}%`,document.getElementById("set-bob").checked=!!e.headBob,document.getElementById("set-bloom").checked=!!e.bloom,document.getElementById("set-vignette").checked=!!e.vignette,document.getElementById("set-quality").value=e.quality||"high",this.vignette.style.opacity=e.vignette?"1":"0"}setMode(e,t=!1){this.continueBtn.classList.toggle("hidden",!t),this.mainMenu.classList.toggle("hidden",e!=="main"),this.pauseMenu.classList.toggle("hidden",e!=="pause"),this.inspectMenu.classList.toggle("hidden",e!=="inspect"),this.logModal.classList.toggle("hidden",e!=="log"),this.hud.classList.toggle("hidden",e!=="play"),e!=="settings"&&this.settingsMenu.classList.add("hidden")}openSettings(e){this.settingsReturnTo=e,this.mainMenu.classList.add("hidden"),this.pauseMenu.classList.add("hidden"),this.settingsMenu.classList.remove("hidden")}closeSettings(){this.settingsMenu.classList.add("hidden"),this.settingsReturnTo==="main"?this.mainMenu.classList.remove("hidden"):this.pauseMenu.classList.remove("hidden")}updateHud(e){let t=Math.round(e.health);this.healthFill.style.width=`${t}%`,this.healthFill.classList.toggle("low",t<35),this.healthVal.textContent=`${t}`,this.hurtOverlay.style.opacity=`${Math.min(.65,e.hurtFlash*.65)}`,this.roomNameEl.textContent=e.roomName.toUpperCase();let i=Math.min(100,Math.round((e.powerLevel+(e.relayPowered?1:0))/4*100));this.powerValEl.textContent=`${i}%`,this.powerValEl.classList.toggle("online",e.powerLevel>0),this.invHeld.textContent=e.heldLabel?e.heldLabel:"EMPTY",this.invHeld.parentElement.classList.toggle("active",!!e.heldLabel),this.invKey.parentElement.classList.toggle("active",!!e.hasKeycard),this.invKey.textContent=e.hasKeycard?"LVL-3 KEY":"\u2014",this.invWrench.parentElement.classList.toggle("active",!!e.hasWrench),this.invWrench.textContent=e.hasWrench?"WRENCH":"\u2014",this.invLogs.textContent=`${e.logsRead}/7`,e.prompt?(this.crosshair.classList.add("target"),this.promptBox.classList.remove("hidden"),this.promptText.textContent=e.prompt.primary,this.promptSub.textContent=e.prompt.secondary||"",this.promptSub.classList.toggle("hidden",!e.prompt.secondary)):(this.crosshair.classList.remove("target"),this.promptBox.classList.add("hidden")),this.objList.innerHTML="";for(let n of Eu){let r=e.completedObjectives.has(n.id),o=document.createElement("div");o.className=`obj-item ${r?"done":""}`,o.innerHTML=`<span class="obj-dot"></span><div><div class="obj-title">${n.title}</div>${r?"":`<div class="obj-sub">${n.detail}</div>`}</div>`,this.objList.appendChild(o)}}updateWatchIndicators(e,t,i){let n=window.innerWidth,r=window.innerHeight;for(let o of e){let a=this.watchEls.get(o.id);a||(a=document.createElement("div"),a.className="watch-marker",a.innerHTML='<div class="watch-ring"></div><div class="watch-tag"></div>',this.watchLayer.appendChild(a),this.watchEls.set(o.id,a));let l=i.distanceTo(o.pos);if(!(o.observingActor&&l<24||o.mood==="learn"&&l<22||l<6)){a.style.opacity="0";continue}let h=o.pos.clone();if(h.y=o.model.visorHeight+.55,h.project(t),h.z>1||h.x<-1.05||h.x>1.05||h.y<-1.05||h.y>1.05){a.style.opacity="0";continue}let d=(h.x*.5+.5)*n,u=(-h.y*.5+.5)*r;a.style.transform=`translate(${d}px, ${u}px) translate(-50%, -100%)`,a.style.opacity="1";let f=a.querySelector(".watch-tag");a.classList.toggle("watching",!!o.observingActor),a.classList.toggle("learned",o.mood==="learn"),o.mood==="learn"?f.textContent=`${o.name.toUpperCase()} \xB7 LEARNED`:o.observingActor?f.textContent=`${o.name.toUpperCase()} \xB7 WATCHING`:o.mood==="confused"?f.textContent=`${o.name.toUpperCase()} \xB7 CONFUSED?`:f.textContent=`${o.name.toUpperCase()} [${o.type.toUpperCase()}]`}}hideWatchIndicators(){for(let e of this.watchEls.values())e.style.opacity="0"}showToast(e,t="",i="cyan"){let n=document.createElement("div");for(n.className=`toast toast-${i}`,n.innerHTML=`<div class="toast-title">${e}</div>${t?`<div class="toast-detail">${t}</div>`:""}`,this.toastBox.prepend(n);this.toastBox.children.length>4;)this.toastBox.lastChild.remove();setTimeout(()=>n.classList.add("out"),4100),setTimeout(()=>n.remove(),4700)}openLog(e){document.getElementById("log-title").textContent=e.title,document.getElementById("log-meta").textContent=`${e.author}  \xB7  ${e.timestamp}`;let t=document.getElementById("log-body");t.innerHTML="";for(let i of e.body){let n=document.createElement("p");n.textContent=i,t.appendChild(n)}}renderRobotInspector(e,t){this.inspectedRobotId=e.id;let i=document.getElementById("inspect-tabs");i.innerHTML="";for(let c of t){let h=document.createElement("button");h.className=`tab-btn ${c.id===e.id?"active":""}`,h.innerHTML=`<span class="dot" style="background:${c.archetype.accentHex}"></span>${c.name}`,h.addEventListener("click",()=>this.cb.onSelectInspectRobot?.(c.id)),i.appendChild(h)}document.getElementById("insp-name").textContent=`${e.id} // ${e.name.toUpperCase()}`;let n=document.getElementById("insp-type");n.textContent=e.archetype.title,n.style.color=e.archetype.accentHex,n.style.borderColor=e.archetype.accentHex,document.getElementById("insp-desc").textContent=e.archetype.description,document.getElementById("insp-state").textContent=e.state.toUpperCase(),document.getElementById("insp-obj").textContent=e.objective,document.getElementById("insp-last").textContent=e.lastObserved||"None yet \u2014 perform an action in sight.",document.getElementById("insp-demos").textContent=String(e.totalDemonstrationsSeen);let r=e.getOverallProgress();document.getElementById("insp-prog-val").textContent=`${r}%`,document.getElementById("insp-prog-bar").style.width=`${r}%`;let o=document.getElementById("insp-behaviors");if(o.innerHTML="",e.learnedBehaviors.size===0)o.innerHTML=`<div class="empty-note">No behaviors recorded yet. Demonstrate pickups, doors, batteries, repairs, crates, or throws within ${e.name}'s line of sight.</div>`;else for(let c of e.learnedBehaviors.values()){let h=document.createElement("div");h.className="beh-card";let d=(c.sequence||[c.actionType]).map(u=>sn[u]||u).join(" \u2192 ");h.innerHTML=`
          <div class="beh-head">
            <strong>${c.label}</strong>
            <span class="beh-src">src: ${c.source}</span>
          </div>
          <div class="beh-seq">${d}</div>
          <div class="beh-stats">
            <span>CONF ${Math.round(c.confidence*100)}%</span>
            <span>MAST ${Math.round(c.mastery*100)}%</span>
            <span>OK ${c.successes} / FAIL ${c.failures}</span>
            <button class="mini-purge" data-act="${c.actionType}">FORGET</button>
          </div>
          <div class="mini-bar"><div style="width:${Math.round(c.mastery*100)}%"></div></div>
        `,h.querySelector(".mini-purge").addEventListener("click",()=>{this.cb.onForgetBehavior?.(e.id,c.actionType)}),o.appendChild(h)}let a=document.getElementById("insp-objects");if(a.innerHTML="",e.objectMemory.size===0)a.innerHTML='<div class="empty-note">No objects scanned yet.</div>';else for(let c of Array.from(e.objectMemory.values()).slice(0,10)){let h=document.createElement("div");h.className="mem-row",h.innerHTML=`<span class="mem-kind">${c.kind.toUpperCase()}</span><span>${c.label}</span><span class="mem-room">${c.room}</span>`,a.appendChild(h)}let l=document.getElementById("insp-episodes");if(l.innerHTML="",e.episodicMemory.length===0)l.innerHTML='<div class="empty-note">Episodic log empty.</div>';else for(let c of e.episodicMemory.slice(0,12)){let h=document.createElement("div");h.className=`ep-row ${c.success===!1?"fail":""}`,h.innerHTML=`<span class="ep-time">${c.timeStr||""}</span><span>${c.summary}</span>`,l.appendChild(h)}}}});function Hu(){try{let s=localStorage.getItem(ku);if(!s)return{...Yc};let e=JSON.parse(s);return{...Yc,...e}}catch{return{...Yc}}}function Gu(s){try{localStorage.setItem(ku,JSON.stringify(s))}catch{}}function kn(){try{return!!localStorage.getItem(ml)}catch{return!1}}function Vu(s){try{let e={version:1,savedAt:Date.now(),...s};return localStorage.setItem(ml,JSON.stringify(e)),!0}catch(e){return console.warn("MIMIC: Failed to save state:",e),!1}}function Wu(){try{let s=localStorage.getItem(ml);if(!s)return null;let e=JSON.parse(s);return!e||e.version!==1?null:e}catch(s){return console.warn("MIMIC: Failed to load saved state:",s),null}}function Xu(){try{localStorage.removeItem(ml)}catch{}}var ml,ku,Yc,Yu=Et(()=>{ml="mimic_save_v1",ku="mimic_settings_v1",Yc={mouseSensitivity:1,fov:72,headBob:!0,bloom:!0,volume:.65,quality:"high",vignette:!0}});var gl,qu=Et(()=>{Xt();du();uu();mu();_u();Rs();Tu();wu();Ru();Iu();Lu();Fu();Bu();zu();Yu();gl=class{constructor(){this.canvas=document.getElementById("game-canvas"),this.settings=Hu(),this.mode="main",this.completedObjectives=new Set,this.logsRead=new Set,this.lastTime=performance.now(),this.autoSaveTimer=18,this.titleCamAngle=0,this.currentTarget=null,this.inspectedRobotId=null,this._raycaster=new Mr,this._centerNDC=new ue(0,0),this._tmpVec=new C,this._tmpLook=new C,this._initThree(),this._initSystems(),this._bindInputs(),this.ui.applySettingsUI(this.settings),this.ui.setMode("main",kn()),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_initThree(){this.scene=new Xs,this.scene.background=new Ge(xt.deepVoid),this.scene.fog=new Ws(1120030,.024),this.camera=new Zt(this.settings.fov,window.innerWidth/window.innerHeight,.1,110),this.renderer=new Za({canvas:this.canvas,antialias:this.settings.quality!=="low",powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.settings.quality==="high"?1.75:1.15)),this.renderer.shadowMap.enabled=this.settings.quality!=="low",this.renderer.shadowMap.type=sa,this.renderer.toneMapping=Un,this.renderer.toneMappingExposure=1.18;try{this.composer=new tl(this.renderer),this.renderPass=new il(this.scene,this.camera),this.bloomPass=new As(new ue(window.innerWidth,window.innerHeight),.34,.48,.78),this.bloomPass.enabled=!!this.settings.bloom,this.outputPass=new nl,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass)}catch(e){console.warn("MIMIC: Post-processing fallback to direct renderer",e),this.composer=null}window.addEventListener("resize",()=>{let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer?.setSize(e,t)})}_initSystems(){this.mats=bu(),this.sound=new rl(this.settings.volume),this.particles=new ol(this.scene),this.facility=new ll(this.scene,this.mats,this.particles),this.props=new cl(this.scene,this.mats,this.facility),this.player=new fl(this.camera,this.facility,this.sound),this.player.mouseSensitivity=this.settings.mouseSensitivity,this.player.headBobEnabled=this.settings.headBob,this.ai=new ul(this.scene,this.mats,this.facility,this.props,this.sound,this.particles,{onLearn:(e,t,i)=>{this.completedObjectives.add("teach_robot"),this.ui.showToast(i?`${e.name.toUpperCase()} SYNCED MEMORY`:`${e.name.toUpperCase()} LEARNED`,`${t.label} (${Math.round(t.confidence*100)}% confidence)${i?` \u2190 ${t.source}`:""}`,i?"blue":"cyan")},onAutonomousSuccess:(e,t,i)=>{this.completedObjectives.add("robot_assist"),this.ui.showToast(`${e.name.toUpperCase()} ACTED AUTONOMOUSLY`,i,"green")},onRobotInsertBattery:(e,t,i)=>{this._seatBatteryInSocket(t,i,e.name)},onRobotRepairRelay:e=>{this._completeRelayRepair(e.name)},onRobotStoreCrate:(e,t)=>{this._checkSalvagePad(t)}}),this.ui=new pl({onNewGame:()=>this.startNewGame(),onContinue:()=>this.continueSavedGame(),onResume:()=>this.resumeGame(),onSave:()=>{this.saveProgress()&&this.ui.showToast("SYSTEM SAVED","Player state & all robot memories stored.","cyan")},onLoad:()=>{this.loadProgress()&&(this.ui.showToast("SYSTEM RESTORED","Loaded saved facility and robot memories.","cyan"),this.resumeGame())},onRestart:()=>this.startNewGame(),onToMain:()=>{this.saveProgress(),this.mode="main",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("main",kn())},onCloseOverlay:()=>this.resumeGame(),onSelectInspectRobot:e=>{let t=this.ai.byId.get(e);t&&(this.inspectedRobotId=e,this.ui.renderRobotInspector(t,this.ai.robots))},onForgetBehavior:(e,t)=>{let i=this.ai.byId.get(e);i&&(i.forgetBehavior(t),this.ui.renderRobotInspector(i,this.ai.robots),this.ui.showToast(`${i.name.toUpperCase()} MEMORY UPDATED`,"Behavior erased for re-teaching.","amber"))},onResetRobotMemory:e=>{let t=this.ai.byId.get(e);t&&(t.resetMemory(),this.ui.renderRobotInspector(t,this.ai.robots),this.ui.showToast(`${t.name.toUpperCase()} WIPED`,"Ready for fresh demonstrations.","amber"))},onSettingChange:(e,t)=>this._applySetting(e,t)})}_applySetting(e,t){this.settings[e]=t,Gu(this.settings),e==="mouseSensitivity"&&(this.player.mouseSensitivity=t),e==="fov"&&(this.camera.fov=t,this.camera.updateProjectionMatrix()),e==="headBob"&&(this.player.headBobEnabled=t),e==="volume"&&this.sound.setVolume(t),e==="bloom"&&this.bloomPass&&(this.bloomPass.enabled=!!t),e==="vignette"&&(this.ui.vignette.style.opacity=t?"1":"0"),e==="quality"&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t==="high"?1.75:t==="medium"?1.25:.9)),this.renderer.shadowMap.enabled=t!=="low")}_bindInputs(){window.addEventListener("keydown",e=>{if(e.code==="Escape"){this.mode==="play"?this.pauseGame():this.mode==="inspect"||this.mode==="log"?this.resumeGame():this.mode==="pause"&&this.resumeGame();return}this.mode==="play"?(e.code==="KeyE"&&this._handleInteract(),(e.code==="KeyF"||e.code==="Tab")&&(e.preventDefault(),this._openRobotInspector()),e.code==="KeyQ"&&this._dropHeldProp()):this.mode==="inspect"&&(e.code==="KeyF"||e.code==="Tab")&&(e.preventDefault(),this.resumeGame())}),this.canvas.addEventListener("mousedown",e=>{if(this.mode==="play"){if(this.sound.unlock(),!this.player.locked){this._lockPointer();return}if(e.button===0)if(this.player.heldPropId){let t=this.props.getProp(this.player.heldPropId);this.currentTarget?.kind==="socket"&&t?.kind==="battery"?this._handleInteract():this.currentTarget?.kind==="repair_panel"?this._handleInteract():this._throwHeldProp()}else this._handleInteract();else e.button===2&&(this.player.heldPropId?this._dropHeldProp():this.currentTarget?.kind==="prop"&&this._handleInteract())}}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault())}_lockPointer(){try{this.canvas.requestPointerLock?.()}catch{}}_unlockPointer(){try{document.pointerLockElement&&document.exitPointerLock?.()}catch{}}startNewGame(){this.sound.unlock(),this.sound.playUiClick(),Xu(),this._resetWorldState(),this.resumeGame(),this.ui.showToast("PROJECT MIMIC","Demonstrate actions in front of robots to teach them.","cyan")}continueSavedGame(){this.sound.unlock(),this.sound.playUiClick(),this._resetWorldState(),this.loadProgress(),this.resumeGame(),this.ui.showToast("SESSION RESTORED","Robot memories & facility status loaded.","cyan")}_resetWorldState(){this.player.reset(),this.props.resetAll(),this.ai.resetAll(!0),this.completedObjectives.clear(),this.logsRead.clear(),this.facility.powerLevel=0,this.facility.relayRepaired=!1,this.facility.relayPowered=!1,this.facility.pylonActive=!0,this.facility.pylonHp=3,this.facility.salvageCount=0,this.facility.relayRepair.repaired=!1,this.facility.relayRepair.sparkEm.active=!0,this.facility.relayRepair.lightMat.color.setHex(14254647),this.facility.relayRepair.lightMat.emissive.setHex(14254647),this.facility.arcPylon.sparkEm.active=!0,this.facility.arcPylon.capMat.color.setHex(13911622),this.facility.arcPylon.capMat.emissive.setHex(13911622),this.facility.elevator.y=0,this.facility.elevator.targetY=0,this.facility.elevator.group.position.y=0,this.facility.elevator.surface.y=0;for(let e of this.facility.sockets.values())e.powered=!1,e.batteryId=null,e.rimMat.color.setHex(14254647),e.rimMat.emissive.setHex(14254647);for(let e of this.facility.doors.values())e.open=!1,e.openAmount=0,e.locked=e.id==="DOOR_LAB",e.statusMat.color.setHex(e.locked?11025725:4507864),e.statusMat.emissive.setHex(e.locked?13188927:4507864);this.facility.refreshPowerVisuals(),this.sound.setReactorLevel(0)}pauseGame(){this.mode="pause",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("pause",kn())}resumeGame(){this.mode="play",this.player.enabled=!0,this.ui.setMode("play",kn()),this._lockPointer()}_openRobotInspector(e=null){let t=e;if(!t&&this.currentTarget?.kind==="robot"&&(t=this.currentTarget.robot.id),!t){let n=this.ai.robots[0],r=1/0;for(let o of this.ai.robots){let a=o.pos.distanceTo(this.player.position);a<r&&(r=a,n=o)}t=n.id}let i=this.ai.byId.get(t);i&&(this.inspectedRobotId=t,this.mode="inspect",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.renderRobotInspector(i,this.ai.robots),this.ui.setMode("inspect",kn()),this.sound.playUiClick())}_raycastTarget(){this.camera.updateMatrixWorld(),this._raycaster.setFromCamera(this._centerNDC,this.camera),this._raycaster.far=ni.interactRange+1;let e=null,t=5.2,i=this.player.getEyePosition(this._tmpVec),n=this.player.getLookDirection(this._tmpLook);for(let c of this.ai.robots){let h=new C(c.pos.x,c.model.visorHeight*.72,c.pos.z).sub(i),d=h.length();d>t||(h.normalize(),h.dot(n)>.94&&this.facility.hasLineOfSight(i,c.pos.clone().setY(1.2))&&(e=c,t=d))}let r=this.props.props.filter(c=>!c.heldBy&&!c.socketedIn).map(c=>c.mesh),o=this._raycaster.intersectObjects([...r,...this.facility.interactables],!0),a=null,l=1/0;for(let c of o){if(c.distance>ni.interactRange+.5)continue;let h=c.object;for(;h;){if(h.userData?.propId){let d=this.props.getProp(h.userData.propId);if(d&&!d.heldBy&&!d.socketedIn){a={kind:"prop",prop:d,dist:c.distance},l=c.distance;break}}if(h.userData?.interact){let d=h.userData.interact;a={kind:d.type,interact:d,dist:c.distance},l=c.distance;break}h=h.parent}if(a)break}return a&&l<t+.35?a:e?{kind:"robot",robot:e,dist:t}:a}_buildPrompt(e){let t=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;if(!e)return t?{primary:`HOLDING: ${t.label}`,secondary:"[LMB] Throw  \xB7  [RMB / Q] Drop"}:null;if(e.kind==="prop"){let i=e.prop;return i.kind==="datapad"?{primary:`[E] Read ${i.label}`,secondary:"Story Datapad"}:i.kind==="keycard"?{primary:`[E] Collect ${i.label}`,secondary:"Unlocks Research Lab"}:i.kind==="wrench"?{primary:`[E] Take ${i.label}`,secondary:"Enables Machinery Repair"}:{primary:`[E / RMB] Pick up ${i.label}`,secondary:t?"Drops current item":"Teach robots by holding & moving"}}if(e.kind==="door_panel"){let i=this.facility.doors.get(e.interact.doorId);return i?.locked?{primary:this.player.hasKeycard?`[E] Unlock ${i.label}`:`${i.label} [LOCKED]`,secondary:this.facility.powerLevel<1?"Needs Reactor Power or Keycard":"Needs Level-3 Keycard"}:{primary:`[E] ${i?.open?"Close":"Open"} ${i?.label||"Door"}`,secondary:"Nearby robots can learn this"}}if(e.kind==="socket"){let i=this.facility.sockets.get(e.interact.socketId);return i?.powered?{primary:`${i.label} [ONLINE]`,secondary:"Power Cell Active"}:t?.kind==="battery"?{primary:`[E / LMB] Insert ${t.label}`,secondary:`Energize ${i?.label}`}:{primary:`${i?.label} [EMPTY]`,secondary:"Bring a Charged Power Cell"}}if(e.kind==="repair_panel")return this.facility.relayRepaired?{primary:"Auxiliary Relay [REPAIRED]",secondary:"Insert battery in adjacent socket"}:this.player.hasWrench||t?.kind==="wrench"?{primary:"[E] Repair Relay Junction",secondary:"Demonstrates REPAIR to watching robots"}:{primary:"Relay Junction [DAMAGED]",secondary:"Pick up a Torque Wrench first"};if(e.kind==="terminal")return e.interact.terminalId==="sec_console"?{primary:this.facility.pylonActive?"[E] Trigger Arc Suppression":"Arc Pylon #4 [NEUTRALIZED]",secondary:"Or throw crates at the pylon"}:{primary:`[E] Access ${e.interact.label}`,secondary:"Facility Archive Terminal"};if(e.kind==="elevator")return{primary:this.facility.powerLevel>0?"[E] Activate Freight Lift":"Freight Lift [NO POWER]",secondary:this.facility.powerLevel>0?"Upper Control Overlook":"Restore 1 Reactor Socket first"};if(e.kind==="robot"){let i=e.robot;return{primary:`[F / E] Inspect ${i.name} (${i.archetype.title})`,secondary:`${i.learnedBehaviors.size} learned  \xB7  ${i.objective}`}}return null}_handleInteract(){let e=this.currentTarget;if(e){if(e.kind==="robot"){this._openRobotInspector(e.robot.id);return}if(e.kind==="prop"){let t=e.prop;if(t.kind==="datapad"&&t.logId){this._openStoryLog(t.logId);return}if(t.kind==="keycard"){this.player.hasKeycard=!0,t.heldBy="inventory",t.mesh.visible=!1,this.sound.playPickup(),this.ui.showToast("KEYCARD ACQUIRED","Level-3 Research Lab access granted.","cyan"),this._broadcastPlayerAction(ze.PICK_UP,t,null);return}t.kind==="wrench"&&(this.player.hasWrench=!0,this.ui.showToast("TOOL ACQUIRED","Torque Wrench ready \u2014 repair damaged junctions.","cyan")),this.player.heldPropId&&this._dropHeldProp(),t.heldBy="player",t.lastMovedBy="player",t.vx=0,t.vy=0,t.vz=0,this.player.heldPropId=t.id,this.sound.playPickup(),this._broadcastPlayerAction(ze.PICK_UP,t,null);return}if(e.kind==="door_panel"){let t=this.facility.doors.get(e.interact.doorId);if(!t)return;if(t.locked){this.player.hasKeycard||this.facility.powerLevel>=1?(this.facility.unlockDoor(t.id),this.facility.setDoorOpen(t.id,!0),this.sound.playDoor(!0),this.ui.showToast("DOOR UNLOCKED",t.label,"cyan"),this._broadcastPlayerAction(ze.OPEN_DOOR,null,t.id)):(this.sound.playDenied(),this.ui.showToast("ACCESS DENIED","Restore Reactor Power or find Lab Keycard.","amber"));return}let i=!t.open;this.facility.setDoorOpen(t.id,i),this.sound.playDoor(i),this._broadcastPlayerAction(ze.OPEN_DOOR,null,t.id);return}if(e.kind==="socket"){let t=this.facility.sockets.get(e.interact.socketId);if(!t||t.powered)return;let i=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;i&&i.kind==="battery"&&i.charged?(this.player.heldPropId=null,i.heldBy=null,this._seatBatteryInSocket(i,t,"Operator"),this._broadcastPlayerAction(ze.INSERT_BATTERY,i,t.id,"socket")):(this.sound.playDenied(),this.ui.showToast("CELL REQUIRED","Carry a charged Power Cell here.","amber"));return}if(e.kind==="repair_panel"){if(this.facility.relayRepaired)return;let t=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;this.player.hasWrench||t?.kind==="wrench"?(this._completeRelayRepair("Operator"),this._broadcastPlayerAction(ze.REPAIR_MACHINE,t,"RELAY_REPAIR","machine")):(this.sound.playDenied(),this.ui.showToast("WRENCH REQUIRED","Find a Torque Wrench in Cryo Bay or Relay Room.","amber"));return}if(e.kind==="terminal"){if(e.interact.terminalId==="sec_console"){this.facility.pylonActive&&(this.facility.damagePylon(3),this.sound.playPowerRestore(),this.ui.showToast("ARC PYLON #4 NEUTRALIZED","Security Bay stabilized.","green"),this._broadcastPlayerAction(ze.DEFEND_THREAT,null,"ARC_PYLON","threat"));return}e.interact.logId&&(this._openStoryLog(e.interact.logId),this._broadcastPlayerAction(ze.ACTIVATE_TERMINAL,null,e.interact.terminalId,"terminal"));return}if(e.kind==="elevator"){let t=this.facility.toggleElevator();t.ok?(this.sound.playDoor(t.goingUp),this.ui.showToast("FREIGHT LIFT",t.goingUp?"Ascending to Control Overlook...":"Descending to Reactor floor...","cyan")):(this.sound.playDenied(),this.ui.showToast("LIFT OFFLINE",t.reason,"amber"))}}}_seatBatteryInSocket(e,t,i){e.socketedIn=t.id,e.heldBy=null,e.vx=0,e.vy=0,e.vz=0,e.mesh.position.copy(t.anchorWorld),e.mesh.rotation.set(0,0,0),t.powered=!0,t.batteryId=e.id,t.rimMat.color.setHex(4518104),t.rimMat.emissive.setHex(4518104),this.particles.emitSparks(t.anchorWorld,18,6485503,3.6),t.id.startsWith("GEN_SOCK_")?(this.facility.powerLevel=["GEN_SOCK_1","GEN_SOCK_2","GEN_SOCK_3"].filter(n=>this.facility.sockets.get(n)?.powered).length,this.facility.powerLevel===1?(this.sound.playPowerRestore(),this.facility.unlockDoor("DOOR_LAB"),this.completedObjectives.add("restore_main"),this.ui.showToast("MAIN REACTOR ONLINE",`Research Lab & Freight Lift unlocked! (${i})`,"cyan")):(this.sound.playBatteryInsert(),this.ui.showToast(`REACTOR ${this.facility.powerLevel}/3 ONLINE`,`Powered by ${i}`,"cyan")),this.sound.setReactorLevel(this.facility.powerLevel/3)):t.id==="RELAY_SOCK"&&(this.facility.relayPowered=!0,this.sound.playPowerRestore(),this.ui.showToast("AUXILIARY RELAY ENERGIZED",`East grid node active (${i})`,"cyan")),this.facility.refreshPowerVisuals(),this.facility.powerLevel>=3&&this.facility.relayPowered&&this.facility.relayRepaired&&(this.completedObjectives.add("restore_full"),this.ui.showToast("FULL FACILITY POWER ACHIEVED","All reactor sockets and East Relay online!","green")),this.saveProgress()}_completeRelayRepair(e){this.facility.relayRepaired||(this.facility.relayRepaired=!0,this.facility.relayRepair.repaired=!0,this.facility.relayRepair.sparkEm.active=!1,this.facility.relayRepair.lightMat.color.setHex(4518104),this.facility.relayRepair.lightMat.emissive.setHex(4518104),this.particles.emitSparks(this.facility.relayRepair.pos,16,7923967,3.4),this.sound.playRepairWrench(),this.ui.showToast("RELAY REPAIRED",`Junction stabilized by ${e}. Insert cell to energize.`,"cyan"),this.facility.powerLevel>=3&&this.facility.relayPowered&&this.completedObjectives.add("restore_full"),this.saveProgress())}_dropHeldProp(){if(!this.player.heldPropId)return;let e=this.props.getProp(this.player.heldPropId);if(this.player.heldPropId=null,!e)return;e.heldBy=null;let t=this.player.getLookDirection(this._tmpLook);e.vx=t.x*1.4,e.vy=.4,e.vz=t.z*1.4,e.grounded=!1,this.sound.playDrop(e.kind==="crate",.65);let i=this._checkSalvagePad(e);this._broadcastPlayerAction(i?ze.STORE_CRATE:ze.DROP,e,i?"SALVAGE_PAD":null)}_throwHeldProp(){if(!this.player.heldPropId)return;let e=this.props.getProp(this.player.heldPropId);if(this.player.heldPropId=null,!e)return;e.heldBy=null;let t=this.player.getLookDirection(this._tmpLook),i=ni.throwForce*(e.kind==="crate"?.92:1.15);e.vx=t.x*i,e.vy=t.y*i+2.4,e.vz=t.z*i,e.spinX=4.6,e.spinY=2.4,e.grounded=!1,this.sound.playDrop(!0,.9),this._broadcastPlayerAction(ze.THROW,e,null)}_checkSalvagePad(e){if(e.kind!=="crate")return!1;let t=this.facility.salvagePad,i=Math.abs(e.mesh.position.x-t.x)<t.w*.55&&Math.abs(e.mesh.position.z-t.z)<t.d*.55;return i&&!e.storedInPad&&(e.storedInPad=!0,this.facility.salvageCount+=1,t.mat.emissive.setHex(4518104),t.mat.emissiveIntensity=.75,this.ui.showToast("CARGO STORED",`${e.label} logged on Salvage Pad (${this.facility.salvageCount}).`,"cyan")),i}_openStoryLog(e){let t=Su[e];t&&(this.logsRead.add(e),e==="lab_terminal"&&(this.completedObjectives.add("discover_truth"),this.ui.showToast("TRUTH DISCOVERED","Project MIMIC archive decrypted!","green")),this.ui.openLog(t),this.mode="log",this.player.enabled=!1,this._unlockPointer(),this.ui.hideWatchIndicators(),this.ui.setMode("log",kn()),this.sound.playUiClick())}_broadcastPlayerAction(e,t,i,n=null){this.ai.broadcastAction({actorId:"player",actorKind:"player",actorLabel:"Operator",actionType:e,objectId:t?t.id:null,objectKind:t?t.kind:null,objectLabel:t?t.label:null,targetId:i,targetKind:n,position:this.player.getEyePosition(new C),success:!0})}saveProgress(){return Vu({player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch,health:this.player.health,hasKeycard:this.player.hasKeycard,hasWrench:this.player.hasWrench},world:{powerLevel:this.facility.powerLevel,relayRepaired:this.facility.relayRepaired,relayPowered:this.facility.relayPowered,pylonActive:this.facility.pylonActive,pylonHp:this.facility.pylonHp,salvageCount:this.facility.salvageCount,sockets:Array.from(this.facility.sockets.values()).map(e=>({id:e.id,powered:e.powered,batteryId:e.batteryId})),doors:Array.from(this.facility.doors.values()).map(e=>({id:e.id,locked:e.locked,open:e.open})),completedObjectives:Array.from(this.completedObjectives),logsRead:Array.from(this.logsRead)},props:this.props.props.map(e=>({id:e.id,x:e.mesh.position.x,y:e.mesh.position.y,z:e.mesh.position.z,socketedIn:e.socketedIn,storedInPad:e.storedInPad,visible:e.mesh.visible})),robots:this.ai.serializeAll()})}loadProgress(){let e=Wu();if(!e)return!1;try{if(e.player&&(this.player.position.set(e.player.x,e.player.y,e.player.z),this.player.yaw=e.player.yaw||0,this.player.pitch=e.player.pitch||0,this.player.health=e.player.health??100,this.player.hasKeycard=!!e.player.hasKeycard,this.player.hasWrench=!!e.player.hasWrench),e.world){this.facility.powerLevel=e.world.powerLevel||0,this.facility.relayRepaired=!!e.world.relayRepaired,this.facility.relayPowered=!!e.world.relayPowered,this.facility.pylonActive=e.world.pylonActive!==!1,this.facility.pylonHp=e.world.pylonHp??3,this.facility.salvageCount=e.world.salvageCount||0,this.facility.relayRepaired&&(this.facility.relayRepair.repaired=!0,this.facility.relayRepair.sparkEm.active=!1,this.facility.relayRepair.lightMat.color.setHex(4518104),this.facility.relayRepair.lightMat.emissive.setHex(4518104)),this.facility.pylonActive||(this.facility.arcPylon.sparkEm.active=!1,this.facility.arcPylon.capMat.color.setHex(4507864),this.facility.arcPylon.capMat.emissive.setHex(4507864));for(let t of e.world.doors||[]){let i=this.facility.doors.get(t.id);i&&(i.locked=t.locked,i.open=t.open,i.openAmount=t.open?1:0,i.statusMat.color.setHex(i.locked?11025725:4507864),i.statusMat.emissive.setHex(i.locked?13188927:4507864))}for(let t of e.world.sockets||[]){let i=this.facility.sockets.get(t.id);i&&(i.powered=t.powered,i.batteryId=t.batteryId,i.rimMat.color.setHex(t.powered?4518104:14254647),i.rimMat.emissive.setHex(t.powered?4518104:14254647))}this.completedObjectives=new Set(e.world.completedObjectives||[]),this.logsRead=new Set(e.world.logsRead||[]),this.facility.refreshPowerVisuals(),this.sound.setReactorLevel(this.facility.powerLevel/3)}for(let t of e.props||[]){let i=this.props.getProp(t.id);i&&(i.mesh.position.set(t.x,t.y,t.z),i.socketedIn=t.socketedIn||null,i.storedInPad=!!t.storedInPad,i.mesh.visible=t.visible!==!1)}return this.ai.deserializeAll(e.robots),!0}catch(t){return console.warn("MIMIC: Failed to apply saved state:",t),!1}}_loop(e){requestAnimationFrame(this._loop);let t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));if(this.lastTime=e,this.mode==="main"){this.titleCamAngle+=t*.11;let i=Math.sin(this.titleCamAngle)*5.8,n=8.4+Math.cos(this.titleCamAngle*.7)*1.4;this.camera.position.set(i,2.7,n),this.camera.lookAt(0,1.85,-3.5),this.facility.update(t,null,null),this.ai.update(t,null),this.particles.update(t)}else if(this.mode==="play"){if(this.player.update(t),this.player.heldPropId){let r=this.props.getProp(this.player.heldPropId);if(r){let o=this.player.getEyePosition(this._tmpVec),a=this.player.getLookDirection(this._tmpLook),l=o.x+a.x*ni.carryDistance,c=o.y+a.y*ni.carryDistance-.34,h=o.z+a.z*ni.carryDistance;r.mesh.position.lerp(new C(l,c,h),Math.min(1,t*16)),r.mesh.rotation.y+=(this.player.smoothYaw-r.mesh.rotation.y)*Math.min(1,t*10)}}let i=this.facility.getRoomAt(this.player.position.x,this.player.position.z);i.id!=="cryo"&&this.completedObjectives.add("exit_cryo"),this.facility.update(t,this.player.position,this.player),this.props.update(t,this.sound,this.player.position,(r,o)=>{if(this.facility.pylonActive&&o>3.5&&r.mesh.position.distanceTo(this.facility.arcPylon.pos)<1.95){let l=this.facility.damagePylon(1);this.sound.playDrop(!0,1),r.vx*=-.4,r.vz*=-.4,l?this.ui.showToast("ARC PYLON #4 NEUTRALIZED",`Disabled with ${r.label}!`,"green"):this.ui.showToast("ARC PYLON HIT",`${this.facility.pylonHp} hit(s) remaining`,"amber"),r.lastMovedBy==="player"&&this._broadcastPlayerAction(ze.DEFEND_THREAT,r,"ARC_PYLON","threat")}}),this.facility.pylonActive&&this.player.position.distanceTo(this.facility.arcPylon.pos)<4.5&&this.facility.arcPylon.pulseTimer<.08&&(this.player.damage(14),this.sound.playSpark(.95),this.ui.showToast("EMP DISCHARGE","Throw crates or use Suppression Console!","amber")),this.ai.update(t,this.player.position),this.particles.update(t,this.sound,this.player.position),this.currentTarget=this._raycastTarget();let n=this.player.heldPropId?this.props.getProp(this.player.heldPropId):null;this.ui.updateHud({health:this.player.health,hurtFlash:this.player.hurtFlash,roomName:i.name,powerLevel:this.facility.powerLevel,relayPowered:this.facility.relayPowered,heldLabel:n?n.label:null,hasKeycard:this.player.hasKeycard,hasWrench:this.player.hasWrench,logsRead:this.logsRead.size,prompt:this._buildPrompt(this.currentTarget),completedObjectives:this.completedObjectives}),this.ui.updateWatchIndicators(this.ai.robots,this.camera,this.player.position),this.autoSaveTimer-=t,this.autoSaveTimer<=0&&(this.autoSaveTimer=20,this.saveProgress())}else this.particles.update(t*.4);this.composer&&this.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera)}}});var cy=Qu(()=>{qu();window.addEventListener("DOMContentLoaded",()=>{try{window.__MIMIC__=new gl}catch(s){console.error("MIMIC fatal initialization error:",s);let e=document.getElementById("error-banner");e&&(e.classList.remove("hidden"),e.textContent=`WebGL initialization error: ${s.message}`)}})});cy();})();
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
