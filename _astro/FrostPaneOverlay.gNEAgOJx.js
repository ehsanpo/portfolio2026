import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";var r=e(t(),1),i=n(),a=96,o=64,s=`
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
	vUv = aPosition * 0.5 + 0.5;
	gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,c=`
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uIntensity;
uniform sampler2D uMeltMap;

float hash21(vec2 p) {
	p = fract(p * vec2(127.1, 311.7));
	p += dot(p, p + 34.53);
	return fract(p.x * p.y);
}

float noise2(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm2(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
	for (int i = 0; i < 4; i++) {
		v += a * noise2(p);
		p = m * p * 2.07 + vec2(13.2, -7.8);
		a *= 0.5;
	}
	return v;
}

void main() {
	vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
	vec2 p = vUv * aspect;

	// Subtle crystalline frost strictly along outer viewport edges and corners (center stays 100% clear)
	vec2 edgeDist = abs(vUv - 0.5) * 2.0;
	float borderMask = smoothstep(0.56, 1.0, max(edgeDist.x * 0.96, edgeDist.y * 0.98));
	float cornerBoost = smoothstep(0.7, 1.32, length(edgeDist));

	float macroFrost = fbm2(p * 3.8 + vec2(2.4, -1.7));
	float crystalGrain = fbm2(p * 18.0 + vec2(macroFrost * 1.4, -macroFrost * 1.1));
	float crystalRidge = pow(abs(crystalGrain - 0.5) * 2.0, 1.35);
	float microSparkle = pow(noise2(p * 68.0 + vec2(crystalGrain * 2.2)), 3.6);

	float baseFrost = clamp(
		(borderMask * 0.72 + cornerBoost * 0.42) * (0.52 + 0.58 * macroFrost) +
		crystalGrain * borderMask * 0.34 +
		crystalRidge * cornerBoost * 0.2,
		0.0,
		1.0
	);

	// Organic melt-and-refreeze field warped by frost crystal grain (soft feathered thaw, no hard circle)
	float meltRaw = texture2D(uMeltMap, vUv).r;
	float grainWarp = (macroFrost - 0.5) * 0.34 + (crystalGrain - 0.5) * 0.18;
	float meltSignal = meltRaw + grainWarp * smoothstep(0.0, 0.28, meltRaw);
	float melted = smoothstep(0.08, 0.74, meltSignal);
	float frostRemain = 1.0 - melted;

	// Delicate wet-ice specular sheen along the active thawing / refreezing edge
	float meltRim = melted * frostRemain * 4.0 * borderMask;

	// Pseudo-refraction normal from frost grain gradient
	float gx = fbm2((p + vec2(0.006, 0.0)) * 12.0) - fbm2((p - vec2(0.006, 0.0)) * 12.0);
	float gy = fbm2((p + vec2(0.0, 0.006)) * 12.0) - fbm2((p - vec2(0.0, 0.006)) * 12.0);
	float refractSpec = clamp((gx * 0.7 + gy * 0.7) * 5.6 + 0.5, 0.0, 1.0);

	vec3 frostTint = mix(vec3(0.46, 0.8, 0.97), vec3(0.92, 0.98, 1.0), refractSpec * 0.62 + crystalGrain * 0.38);
	frostTint += vec3(0.96, 0.99, 1.0) * microSparkle * 0.58;
	frostTint += vec3(0.84, 0.96, 1.0) * meltRim * 0.28;
	frostTint *= (0.94 + 0.06 * sin(uTime * 0.55 + macroFrost * 5.0));

	float totalAlpha = clamp(baseFrost * frostRemain * 0.35 * uIntensity, 0.0, 0.36);

	gl_FragColor = vec4(frostTint * totalAlpha, totalAlpha);
}
`;function l(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function u({className:e=``,maxDpr:t=1.5,frostIntensity:n=1,refreezeSeconds:u=3.5}){let d=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let e=d.current;if(!e)return;let r=e.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:`high-performance`});if(!r)return;let i=Math.max(1,Math.min(1.5,t)),f=Math.max(.2,Math.min(1.2,n)),p=Math.max(2,Math.min(6,u)),m=l(r,r.VERTEX_SHADER,s),h=l(r,r.FRAGMENT_SHADER,c);if(!m||!h){m&&r.deleteShader(m),h&&r.deleteShader(h);return}let g=r.createProgram();if(!g){r.deleteShader(m),r.deleteShader(h);return}if(r.attachShader(g,m),r.attachShader(g,h),r.linkProgram(g),!r.getProgramParameter(g,r.LINK_STATUS)){r.deleteProgram(g),r.deleteShader(m),r.deleteShader(h);return}let _=r.createBuffer(),v=r.createTexture();if(!_||!v){_&&r.deleteBuffer(_),v&&r.deleteTexture(v),r.deleteProgram(g),r.deleteShader(m),r.deleteShader(h);return}r.bindBuffer(r.ARRAY_BUFFER,_),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW);let y=6144,b=new Float32Array(y),x=new Uint8Array(y);r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,v),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.LUMINANCE,a,o,0,r.LUMINANCE,r.UNSIGNED_BYTE,x);let S=r.getAttribLocation(g,`aPosition`),C=r.getUniformLocation(g,`uResolution`),w=r.getUniformLocation(g,`uTime`),ee=r.getUniformLocation(g,`uIntensity`),te=r.getUniformLocation(g,`uMeltMap`);r.useProgram(g),r.enableVertexAttribArray(S),r.vertexAttribPointer(S,2,r.FLOAT,!1,0,0),r.uniform1i(te,0),r.clearColor(0,0,0,0);let T=0,E=0,D=1,O=null,k=!1,A=!1,j=0,M=1.4,N=!1,P=!1,F=null,I=null,L=window.matchMedia(`(prefers-reduced-motion: reduce)`),R=L.matches,z=(e,t,n)=>{let r=Math.abs(e-.5)*2,i=Math.abs(t-.5)*2;if(Math.max(r,i)<.44)return;let o=T>0&&E>0?T/E:1.6,s=.145,c=s/Math.max(.6,o),l=1/c,u=Math.max(0,Math.floor((e-c*1.45)*95)),d=Math.min(95,Math.ceil((e+c*1.45)*95)),f=Math.max(0,Math.floor((t-s*1.45)*63)),p=Math.min(63,Math.ceil((t+s*1.45)*63));for(let r=f;r<=p;r++){let i=(r/63-t)*6.8965517241379315,o=i*i,s=r*a;for(let t=u;t<=d;t++){let r=(t/95-e)*l,i=r*r+o;if(i>=2.1)continue;let a=Math.exp(-i*1.65)*n,c=s+t,u=Math.min(1,(b[c]??0)+a);u>(b[c]??0)&&(b[c]=u,N=!0,P=!0)}}},ne=e=>{if(!N)return;let t=e/p,n=Math.exp(-e*.24),r=!1;for(let e=0;e<y;e++){let i=b[e]??0;if(i<=0){x[e]=0;continue}let a=i*n-t*.65;a<=.004?(b[e]=0,x[e]=0):(b[e]=a,x[e]=Math.min(255,Math.round(a*255)),r=!0)}N=r,P=!0},re=()=>{P&&!A&&(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,v),r.texSubImage2D(r.TEXTURE_2D,0,0,0,a,o,r.LUMINANCE,r.UNSIGNED_BYTE,x),P=!1)},B=t=>{k||A||T===0||E===0||(re(),r.viewport(0,0,e.width,e.height),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(g),r.uniform2f(C,e.width,e.height),r.uniform1f(w,t),r.uniform1f(ee,f),r.drawArrays(r.TRIANGLES,0,6))},V=()=>{O!==null&&(window.cancelAnimationFrame(O),O=null)},H=e=>{if(k||A||R||document.hidden){O=null;return}j===0&&(j=e);let t=Math.min(.05,Math.max(.001,(e-j)/1e3));j=e,M+=t,ne(t),B(M),O=window.requestAnimationFrame(H)},U=()=>{k||A||document.hidden||(R?(V(),b.fill(0),x.fill(0),N=!1,P=!0,B(1.4)):O===null&&(j=0,O=window.requestAnimationFrame(H)))},W=()=>{let t=e.getBoundingClientRect(),n=Math.max(1,Math.round(t.width)),r=Math.max(1,Math.round(t.height)),a=Math.min(window.devicePixelRatio||1,i);(n!==T||r!==E||a!==D)&&(T=n,E=r,D=a,e.width=Math.round(T*D),e.height=Math.round(E*D),B(M))},G=e=>{if(R||T<=0||E<=0)return;let t=Math.max(0,Math.min(1,e.clientX/T)),n=Math.max(0,Math.min(1,1-e.clientY/E));if(F===null||I===null)z(t,n,.72);else{let e=t-F,r=n-I,i=Math.max(1,Math.min(8,Math.ceil(Math.hypot(e,r)/.025))),a=i>1?.56:.68;for(let t=1;t<=i;t++){let n=t/i;z(F+e*n,I+r*n,a)}}F=t,I=n},K=()=>{F=null,I=null},q=e=>{e.relatedTarget===null&&(F=null,I=null)},J=()=>{document.hidden?(F=null,I=null,V()):U()},Y=e=>{R=e.matches,U()},X=e=>{e.preventDefault(),A=!0,V()},Z=()=>{A=!1,P=!0,W(),U()},Q=new ResizeObserver(()=>{W()});Q.observe(e);let $=()=>{k||(k=!0,V(),Q.disconnect(),window.removeEventListener(`pointermove`,G),window.removeEventListener(`pointerleave`,K),window.removeEventListener(`mouseout`,q),window.removeEventListener(`blur`,K),document.removeEventListener(`visibilitychange`,J),L.removeEventListener(`change`,Y),e.removeEventListener(`webglcontextlost`,X),e.removeEventListener(`webglcontextrestored`,Z),document.removeEventListener(`astro:before-swap`,$),A||(r.bindTexture(r.TEXTURE_2D,null),r.deleteTexture(v),r.bindBuffer(r.ARRAY_BUFFER,null),r.deleteBuffer(_),r.deleteProgram(g),r.deleteShader(m),r.deleteShader(h)))};return window.addEventListener(`pointermove`,G,{passive:!0}),window.addEventListener(`pointerleave`,K),window.addEventListener(`mouseout`,q),window.addEventListener(`blur`,K),document.addEventListener(`visibilitychange`,J),L.addEventListener(`change`,Y),e.addEventListener(`webglcontextlost`,X),e.addEventListener(`webglcontextrestored`,Z),document.addEventListener(`astro:before-swap`,$),W(),U(),$},[t,n,u]),(0,i.jsx)(`canvas`,{ref:d,"aria-hidden":`true`,className:`pointer-events-none fixed inset-0 z-20 h-full w-full bg-transparent ${e}`.trim()})}export{u as FrostPaneOverlay,u as default};