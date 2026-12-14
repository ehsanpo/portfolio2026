import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./chevron-down.BsHv8vOD.js";import{t as r}from"./external-link.Bd6JuFjW.js";import{t as i}from"./createLucideIcon.azwddaXt.js";import{t as a}from"./eighth-notes.DoXXGDPX.js";import{t as o}from"./pause.znuXXHAP.js";import{t as s}from"./play.BcHg_KbC.js";import{t as c}from"./radio.D4hDWgjz.js";import{n as l,r as u,t as d}from"./deckClickSfx.s2oPolim.js";import{n as f,t as p}from"./volume-x.Ced9cOTM.js";import{_ as m,c as h,h as g,l as _,o as v,p as y,s as b,v as x}from"./audioSystem.B5yTtWi9.js";import{t as S}from"./jsx-runtime.DeJmsdMv.js";import{t as C}from"./utils.BfxvXZPL.js";var w={name:`maximize-2`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]};w.node;var T=i(w),E={name:`minimize-2`,size:24,node:[[`path`,{d:`m14 10 7-7`,key:`oa77jy`}],[`path`,{d:`M20 10h-6V4`,key:`mjg0md`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M4 14h6v6`,key:`rmj7iw`}]]};E.node;var D=i(E),O=e(t(),1),k=S(),A=()=>{let e=(0,O.useRef)(null),t=(0,O.useRef)(void 0),n=x(e=>e.isPlaying),r=(0,O.useRef)(n);r.current=n;let i=(0,O.useRef)(0),a=(0,O.useRef)(0),o=(0,O.useRef)(0);return(0,O.useEffect)(()=>{let n=e.current;if(!n)return;let s=n.parentElement;if(!s)return;let c=n.getContext(`2d`);if(!c)return;let l=(e,t)=>{if(e<=0||t<=0)return;let r=Math.floor(e),i=Math.floor(t);(n.width!==r||n.height!==i)&&(n.width=r,n.height=i)},u=s.getBoundingClientRect();l(u.width,u.height);let d=getComputedStyle(document.documentElement),f=d.getPropertyValue(`--color-primary`).trim()||`#f4b829`,p=d.getPropertyValue(`--color-secondary`).trim()||`#ef5b3b`,m=d.getPropertyValue(`--color-accent`).trim()||`#0ea5e9`,h=d.getPropertyValue(`--color-primary-600`).trim()||`#9333ea`,g=d.getPropertyValue(`--color-secondary-600`).trim()||`#2563eb`,v=[f,p,m,d.getPropertyValue(`--color-accent-300`).trim()||`#7dd3fc`,h,g,d.getPropertyValue(`--color-accent-600`).trim()||`#0284c7`],y=_.getAnalyser();y.fftSize=4096,y.smoothingTimeConstant=.5;let b=y.frequencyBinCount,x=new Uint8Array(b),S=window.matchMedia(`(prefers-reduced-motion: reduce)`),C=S.matches,w=performance.now(),T=(e,t,n,r,i,a,o,s,l)=>{c.beginPath(),c.strokeStyle=a,c.lineWidth=2.5,c.shadowBlur=14,c.shadowColor=a;let u=i-r,d=u*4;for(let i=0;i<=d;i++){let a=i/d,f=a*Math.PI*2-Math.PI/2,p=0;if(s){let e,t=a*4;e=Math.floor(t<1?t*u:t<2?(2-t)*u:t<3?(t-2)*u:(4-t)*u),e=Math.min(Math.max(0,e),u-1),p=((x[r+e]??0)/255)**1.8*o}else p=(Math.sin(f*6+l*1.6)*.5+Math.cos(f*3-l*1.1)*.5)*o*.18;let m=n+p,h=e+Math.cos(f)*m,g=t+Math.sin(f)*m;i===0?c.moveTo(h,g):c.lineTo(h,g)}c.closePath(),c.stroke()},E=()=>{let e=n.width,t=n.height;if(e===0||t===0)return;c.clearRect(0,0,e,t);let r=e/2,i=t/2,o=Math.min(e,t)/8,s=a.current,l=v[(s+2)%v.length]??f,u=v[(s+1)%v.length]??p,d=v[s%v.length]??m,h=(e,t)=>{c.beginPath(),c.arc(r,i,e,0,Math.PI*2),c.strokeStyle=t,c.globalAlpha=.55,c.lineWidth=2,c.stroke(),c.globalAlpha=1};h(o*.9,l),h(o*1.9,u),h(o*2.7,d)},D=()=>{if(!n)return;if(C){E();return}if(t.current=requestAnimationFrame(D),document.hidden)return;let e=n.width,s=n.height;if(e===0||s===0)return;let l=e/2,u=s/2,d=(performance.now()-w)*.001,h=Math.min(e,s)/8;if(c.save(),c.globalCompositeOperation=`destination-out`,c.fillStyle=`rgba(0, 0, 0, 0.22)`,c.fillRect(0,0,e,s),c.restore(),r.current){y.getByteFrequencyData(x);let e=0,t=0;for(let e=0;e<4;e++)t+=x[e]??0;for(let t=0;t<10;t++)e+=x[t]??0;let n=t/4,r=e/10;i.current+=(r-i.current)*.1;let s=i.current,c=performance.now();n>190&&c-o.current>350&&(a.current=(a.current+1)%v.length,o.current=c);let g=a.current,_=v[(g+2)%v.length]??f,b=v[(g+1)%v.length]??p,S=v[g%v.length]??m,C=r>0?s/r:0;T(l,u,h*.85,4,30,_,60*C,!0,d),T(l,u,h*1.95,30,100,b,80,!0,d),T(l,u,h*2.75,100,300,S,100,!0,d)}else{let e=a.current,t=v[(e+2)%v.length]??f,n=v[(e+1)%v.length]??p,r=v[e%v.length]??m;T(l,u,h*.85,4,30,t,45,!1,d),T(l,u,h*1.95,30,100,n,55,!1,d),T(l,u,h*2.75,100,300,r,65,!1,d)}},O=new ResizeObserver(e=>{for(let t of e){let{width:e,height:n}=t.contentRect;l(e,n),C&&E()}});O.observe(s);let k=e=>{C=e.matches,t.current&&=(cancelAnimationFrame(t.current),void 0),D()};return S.addEventListener(`change`,k),r.current&&_.resume(),D(),()=>{O.disconnect(),S.removeEventListener(`change`,k),t.current&&cancelAnimationFrame(t.current)}},[]),(0,k.jsx)(`div`,{className:`relative flex h-full min-h-[260px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#06080e] p-4 shadow-inner sm:min-h-[340px]`,children:(0,k.jsx)(`canvas`,{ref:e,className:`absolute inset-0 h-full w-full object-contain`})})},j=[{id:`dream-wave-photo`,name:`Dream Photo`,category:`Dream`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform sampler2D u_texture;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 p = uv - 0.5;
        p.x *= u_resolution.x / u_resolution.y;
        float r = length(p);
        float a = atan(p.y, p.x);

        // Dynamic vortex swirl + multi-frequency ripple warps
        float twist = (0.5 + u_bass * 1.5) * exp(-r * 2.0) * sin(u_time * 2.0);
        float waveX = sin(uv.y * 14.0 + u_time * 3.0 + u_bass * 5.0) * (0.02 + u_bass * 0.04);
        float waveY = cos(uv.x * 14.0 - u_time * 2.5 + u_mid * 4.0) * (0.02 + u_mid * 0.035);
        float shock = sin(r * 24.0 - u_time * 6.0 + u_bass * 8.0) * (0.015 + u_bass * 0.03);

        vec2 rotP = vec2(cos(a + twist), sin(a + twist)) * r;
        rotP.x /= u_resolution.x / u_resolution.y;
        vec2 distortedUv = rotP + 0.5 + vec2(waveX + shock, waveY + shock);

        // Multi-tap chromatic aberration split
        float split = 0.012 * (u_bass * 1.5 + 0.4);
        vec4 colR = texture2D(u_texture, clamp(distortedUv + vec2(split, 0.0), 0.0, 1.0));
        vec4 colG = texture2D(u_texture, clamp(distortedUv, 0.0, 1.0));
        vec4 colB = texture2D(u_texture, clamp(distortedUv - vec2(split * 0.8, 0.0), 0.0, 1.0));

        vec3 photo = vec3(colR.r, colG.g, colB.b);

        // Psychedelic aura highlights & luminous bloom
        float aura = pow(sin(r * 16.0 - u_time * 4.0 + u_treble * 6.0) * 0.5 + 0.5, 3.0);
        vec3 auraTint = vec3(
          sin(u_time + 0.0 + u_color_shift) * 0.5 + 0.5,
          sin(u_time + 2.0 + u_color_shift) * 0.5 + 0.5,
          sin(u_time + 4.0 + u_color_shift) * 0.5 + 0.5
        );

        vec3 col = mix(photo, photo * 1.4 + auraTint * 0.45, aura * (0.3 + u_mid * 0.6));
        col += vec3(1.0, 0.85, 0.4) * exp(-r * (6.0 - u_bass * 3.0)) * (u_bass * 1.2); // Core flare

        // Cinematic vignette
        float vign = 1.0 - smoothstep(0.35, 1.25, length(uv - 0.5));
        gl_FragColor = vec4(col * vign, 1.0);
      }
    `},{id:`fractal-continuous-morph`,name:`Continuous Morph`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform float u_beat_phase;

      // Cosine spectral palette
      vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
        return a + b * cos(6.28318 * (c * t + d));
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Slow, centered breathing motion (no aggressive shaking or wandering)
        float wanderX = sin(u_beat_phase * 0.15 + u_time * 0.02) * 0.08;
        float wanderY = cos(u_beat_phase * 0.12 + u_time * 0.015) * 0.05;
        uv += vec2(wanderX, wanderY);

        vec2 uv0 = uv;
        vec3 col = vec3(0.0015, 0.002, 0.005);

        // Continuous mode phase selector synced to sub-bass beat accumulator
        float modeCycle = mod(u_beat_phase, 8.0);
        float modeIndex = floor(modeCycle);
        float morphT = fract(modeCycle);
        morphT = smoothstep(0.0, 1.0, morphT); // Smooth continuous blend between equations

        // Story evolution: complexity blooms with sub bass and morph progression
        // At rest or beginning: only 1 or 2 clean minimalist lines; expands into intricate fractal layers on sub hits
        float complexity = 1.0 + clamp(u_bass * 2.5 + sin(u_beat_phase * 0.8) * 0.8, 0.0, 3.0);

        float scale = 1.08 + u_mid * 0.15;
        float rotA = u_beat_phase * 0.12 + u_time * 0.015 + u_bass * 0.15;
        mat2 rot = mat2(cos(rotA), -sin(rotA), sin(rotA), cos(rotA));

        for (float i = 0.0; i < 4.0; i++) {
          // Cleanly skip outer layers if complexity hasn't bloomed yet
          if (i > complexity) continue;
          float layerWeight = clamp(complexity - i, 0.0, 1.0);

          vec2 uvA;
          vec2 uvB;

          // Mode 0: Standard Domain folding
          uvA = fract(uv * scale) - 0.5;
          // Mode 1: Polar symmetry reflection
          uvB = abs(fract(uv * (scale + 0.1)) - 0.5);

          if (modeIndex >= 1.0 && modeIndex < 2.0) {
            uvA = uvB;
            uvB = abs(uv * rot * 1.25) - (0.3 + u_bass * 0.1); // Mode 2: Box hypercube
          } else if (modeIndex >= 2.0 && modeIndex < 3.0) {
            uvA = abs(uv * rot * 1.25) - (0.3 + u_bass * 0.1);
            uvB = fract(uv * 1.61803) - 0.5; // Mode 3: Golden ratio
          } else if (modeIndex >= 3.0 && modeIndex < 4.0) {
            uvA = fract(uv * 1.61803) - 0.5;
            float a = atan(uv.y, uv.x);
            float r = length(uv);
            uvB = vec2(cos(a * 4.0), sin(a * 4.0)) * fract(r * 1.2); // Mode 4: 4-fold vortex
          } else if (modeIndex >= 4.0 && modeIndex < 5.0) {
            float a = atan(uv.y, uv.x);
            float r = length(uv);
            uvA = vec2(cos(a * 4.0), sin(a * 4.0)) * fract(r * 1.2);
            uvB = fract(uv * (1.15 + sin(uv0.x * 2.5 + u_time * 0.5) * 0.12)) - 0.5; // Mode 5: Sinusoidal wave fold
          } else if (modeIndex >= 5.0 && modeIndex < 6.0) {
            uvA = fract(uv * (1.15 + sin(uv0.x * 2.5 + u_time * 0.5) * 0.12)) - 0.5;
            uvB = min(abs(fract(uv * 1.35) - 0.5), abs(fract(uv.yx * 1.35) - 0.5)); // Mode 6: Cross matrix
          } else if (modeIndex >= 6.0 && modeIndex < 7.0) {
            uvA = min(abs(fract(uv * 1.35) - 0.5), abs(fract(uv.yx * 1.35) - 0.5));
            uvB = fract(uv * (1.38 + u_bass * 0.15)) - 0.5; // Mode 7: Amethyst fold
          } else if (modeIndex >= 7.0) {
            uvA = fract(uv * (1.38 + u_bass * 0.15)) - 0.5;
            uvB = fract(uv * scale) - 0.5; // Back to Mode 0
          }

          vec2 mixedUv = mix(uvA, uvB, morphT);
          // Wide falloff
          float d = length(mixedUv) * exp(-length(uv0) * (0.8 + u_bass * 0.3));
          d = sin(d * 8.0 + u_time * (0.8 + u_bass * 0.8)) / 8.0;
          d = abs(d);

          // Multi-harmonic color palette morphing
          vec3 palA = palette(length(uv0) + i * 0.35 + u_time * 0.12, vec3(0.5, 0.45, 0.6), vec3(0.5, 0.45, 0.5), vec3(1.0, 1.0, 1.0), vec3(0.0, 0.33, 0.67));
          vec3 palB = palette(length(uv0) + i * 0.4 + u_time * 0.15, vec3(0.4, 0.6, 0.5), vec3(0.6, 0.5, 0.5), vec3(1.0, 1.0, 1.0), vec3(0.15, 0.4, 0.8));
          vec3 activeCol = mix(palA, palB, morphT);

          // Deep obsidian black void interval to cleanly cut through lines and prevent screen clutter
          float blackCut = sin(length(uv0) * 5.0 - u_time * 0.8 + i * 1.57 + u_beat_phase * 0.5);
          float blackPass = smoothstep(-0.25, 0.2, blackCut);
          activeCol = mix(vec3(0.0), activeCol, blackPass);

          // Luminous glowing neon lines with high-contrast razor core
          float lineGlow = pow((0.008 + u_treble * 0.015) / max(d, 0.0025), 1.25);
          col += activeCol * lineGlow * layerWeight;
          uv = mixedUv;
        }

        // Subdued dark horizontal scanlines
        float scanline = 0.96 + 0.04 * sin(gl_FragCoord.y * 1.5);
        col *= scanline;

        // Smooth cinematic edge fade
        vec2 normCoord = gl_FragCoord.xy / u_resolution.xy;
        float distEdge = min(min(normCoord.x, 1.0 - normCoord.x), min(normCoord.y, 1.0 - normCoord.y));
        float softFade = smoothstep(0.0, 0.12, distEdge);

        gl_FragColor = vec4(col * softFade, 1.0);
      }
    `},{id:`fractal-continuous-lsd`,name:`Continuous Acid Trip`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform float u_beat_phase;

      // Meditative trippy palette: deep electric indigo, ethereal teal, bioluminescent lavender
      vec3 lsdPalette(float t) {
        vec3 a = vec3(0.28, 0.32, 0.55);
        vec3 b = vec3(0.35, 0.45, 0.48);
        vec3 c = vec3(0.8, 0.9, 1.1);
        vec3 d = vec3(0.55, 0.85, 0.72);
        return a + b * cos(6.283185 * (c * t + d + u_color_shift * 0.12));
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Liquid fluid breathing warp driven by sub-bass transients
        float fluidBreath = sin(u_beat_phase * 0.25 + u_time * 0.04) * (0.09 + u_bass * 0.06);
        float fluidSwirl = cos(u_beat_phase * 0.2 + u_time * 0.035) * (0.07 + u_bass * 0.05);
        uv += vec2(fluidBreath, fluidSwirl);

        vec2 uv0 = uv;
        vec3 col = vec3(0.001, 0.001, 0.003);

        // 6 Continuous psychoactive topological modes driven by u_beat_phase
        float modeCycle = mod(u_beat_phase * 0.85, 6.0);
        float modeIndex = floor(modeCycle);
        float morphT = smoothstep(0.0, 1.0, fract(modeCycle));

        // Sub-bass bloom dynamics
        float complexity = 1.2 + clamp(u_bass * 2.6 + sin(u_beat_phase * 0.7) * 0.9, 0.0, 3.2);
        float globalRot = u_beat_phase * 0.14 + u_time * 0.03 + u_bass * 0.2;
        mat2 rMat = mat2(cos(globalRot), -sin(globalRot), sin(globalRot), cos(globalRot));

        for (float i = 0.0; i < 4.0; i++) {
          if (i > complexity) continue;
          float layerWeight = clamp(complexity - i, 0.0, 1.0);

          vec2 uvA;
          vec2 uvB;

          float r = length(uv);
          float a = atan(uv.y, uv.x);

          // Topo 0: Hyperbolic Poincaré disk inversion fold
          float pDenom = max(dot(uv, uv) + 0.35 + u_bass * 0.15, 0.001);
          vec2 topo0 = (uv * 1.35) / pDenom;
          topo0 = fract(topo0 * 1.1) - 0.5;

          // Topo 1: Infinite lotus petal fold (sacred mandala)
          float petal = cos(a * 6.0 + u_time * 0.4) * (0.28 + u_mid * 0.2);
          vec2 topo1 = vec2(cos(a + petal), sin(a + petal)) * fract(r * (1.3 + u_bass * 0.2)) - 0.5;

          // Topo 2: Melting kaleidoscopic torus
          float kAngle = mod(a, 3.14159 / 4.0) - (3.14159 / 8.0);
          vec2 kUv = vec2(cos(kAngle), sin(kAngle)) * r;
          vec2 topo2 = fract(kUv * 1.45 + sin(uv0.yx * 3.2 + u_time * 0.6) * 0.15) - 0.5;

          // Topo 3: Liquid feedback vortex
          float twist = (0.7 + u_bass * 1.2) * exp(-r * 1.4) * sin(u_beat_phase * 0.6);
          vec2 topo3 = vec2(cos(a + twist), sin(a + twist)) * fract(r * 1.6 + u_time * 0.1) - 0.5;

          // Topo 4: Sacred merkaba bloom fold
          vec2 m1 = abs(uv * rMat * 1.3) - (0.32 + u_bass * 0.12);
          vec2 m2 = abs(uv * mat2(0.7071, -0.7071, 0.7071, 0.7071) * 1.3) - (0.32 + u_bass * 0.12);
          vec2 topo4 = fract(min(m1, m2) * 1.25) - 0.5;

          // Topo 5: Radiant prismatic iris
          float irisWarp = sin(r * 12.0 - u_time * 1.2 + u_treble * 4.0) * 0.08;
          vec2 topo5 = fract(vec2(r + irisWarp, a / 6.28318) * vec2(2.2, 8.0)) - 0.5;

          if (modeIndex < 1.0) {
            uvA = topo0; uvB = topo1;
          } else if (modeIndex < 2.0) {
            uvA = topo1; uvB = topo2;
          } else if (modeIndex < 3.0) {
            uvA = topo2; uvB = topo3;
          } else if (modeIndex < 4.0) {
            uvA = topo3; uvB = topo4;
          } else if (modeIndex < 5.0) {
            uvA = topo4; uvB = topo5;
          } else {
            uvA = topo5; uvB = topo0;
          }

          vec2 mixedUv = mix(uvA, uvB, morphT);

          // Liquid organic warp distortion
          float d = length(mixedUv) * exp(-length(uv0) * (0.75 + u_bass * 0.35));
          d = sin(d * 9.0 + u_time * (0.9 + u_bass * 1.1) + sin(uv0.x * 4.0 + uv0.y * 4.0) * 0.3) / 9.0;
          d = abs(d);

          // Ethereal bioluminescent color distribution
          float colorParam = length(uv0) * 1.05 + i * 0.35 + u_time * 0.12 + u_beat_phase * 0.06;
          vec3 activeCol = lsdPalette(colorParam);

          // Crisp obsidian black voids cutting through bioluminescence
          float blackWave = sin(length(uv0) * 7.2 - u_time * 0.95 + i * 1.9 + u_beat_phase * 0.65);
          float voidMask = smoothstep(-0.15, 0.32, blackWave);
          activeCol = mix(vec3(0.0), activeCol, voidMask);

          // Glowing neon tendril lines
          float glowCore = pow((0.009 + u_treble * 0.02) / max(d, 0.0022), 1.3);
          col += activeCol * glowCore * layerWeight;
          uv = mixedUv;
        }

        // Chromatic dispersion shimmer
        col.r *= 1.05 + u_bass * 0.1;
        col.b *= 1.08 + u_treble * 0.1;

        // Cinematic edge vignette
        vec2 norm = gl_FragCoord.xy / u_resolution.xy;
        float edge = min(min(norm.x, 1.0 - norm.x), min(norm.y, 1.0 - norm.y));
        float softVignette = smoothstep(0.0, 0.14, edge);

        gl_FragColor = vec4(col * softVignette, 1.0);
      }
    `},{id:`fractal-continuous-dmt`,name:`Continuous Hyperspace`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform float u_beat_phase;

      // Vivid emerald, amethyst, gold, cyan hyperspace spectral radiance
      vec3 dmtPalette(float t) {
        vec3 a = vec3(0.5, 0.5, 0.5);
        vec3 b = vec3(0.55, 0.55, 0.55);
        vec3 c = vec3(1.0, 1.0, 0.9);
        vec3 d = vec3(0.2, 0.75, 0.5); // Emerald-gold-amethyst-cyan bias
        return a + b * cos(6.283185 * (c * t + d + u_color_shift * 0.12));
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Crisp non-Euclidean 4D lattice drift
        float driftX = sin(u_beat_phase * 0.18 + u_time * 0.025) * 0.06;
        float driftY = cos(u_beat_phase * 0.15 + u_time * 0.02) * 0.05;
        uv += vec2(driftX, driftY);

        vec2 uv0 = uv;
        vec3 col = vec3(0.001, 0.002, 0.004);

        // 6 Continuous 4D-projection fractal topologies synchronized on u_beat_phase
        float modeCycle = mod(u_beat_phase * 0.9, 6.0);
        float modeIndex = floor(modeCycle);
        float morphT = smoothstep(0.0, 1.0, fract(modeCycle));

        // Sub-bass transient responsiveness
        float complexity = 1.3 + clamp(u_bass * 2.8 + sin(u_beat_phase * 0.75) * 0.85, 0.0, 3.2);
        float rot4D = u_beat_phase * 0.15 + u_time * 0.025 + u_bass * 0.18;
        mat2 rMat = mat2(cos(rot4D), -sin(rot4D), sin(rot4D), cos(rot4D));

        for (float i = 0.0; i < 4.0; i++) {
          if (i > complexity) continue;
          float layerWeight = clamp(complexity - i, 0.0, 1.0);

          vec2 uvA;
          vec2 uvB;

          float r = length(uv);
          float a = atan(uv.y, uv.x);

          // Topo 0: Quaternion Julia 4D slice projection
          vec2 qz = uv * (1.35 + u_mid * 0.2);
          vec2 cJulia = vec2(-0.4 + sin(u_beat_phase * 0.2) * 0.15, 0.6 + cos(u_beat_phase * 0.18) * 0.12);
          vec2 qz2 = vec2(qz.x * qz.x - qz.y * qz.y, 2.0 * qz.x * qz.y) + cJulia;
          vec2 topo0 = fract(qz2) - 0.5;

          // Topo 1: Hyper-rhombus matrix (Aztec/alien glyph lattice)
          vec2 rh = abs(uv * rMat * (1.45 + u_bass * 0.2));
          vec2 topo1 = fract(vec2(rh.x + rh.y, abs(rh.x - rh.y)) * 1.2) - 0.5;

          // Topo 2: Sierpinski octahedral array fold
          vec2 oct = uv;
          oct = abs(oct);
          if (oct.x - oct.y < 0.0) oct = oct.yx;
          oct.x -= 0.45;
          oct = abs(oct);
          vec2 topo2 = fract(oct * 1.5) - 0.5;

          // Topo 3: Golden spiral warp tunnel
          float phi = 1.6180339887;
          float spiralAngle = a * (4.0 / 3.14159) + log(max(r, 0.01)) * phi;
          vec2 topo3 = fract(vec2(cos(spiralAngle), sin(spiralAngle)) * fract(r * 1.8) * 1.3) - 0.5;

          // Topo 4: Sacred labyrinth grid fold (impossible architecture)
          vec2 grid = fract(uv * 1.618) - 0.5;
          vec2 gridRot = fract(uv * rMat * 2.0) - 0.5;
          vec2 topo4 = min(abs(grid), abs(gridRot)) * 1.4 - 0.25;

          // Topo 5: Multidimensional hypercube unfolding
          vec2 hc = abs(uv * rMat * 1.35) - (0.35 + u_bass * 0.15);
          vec2 hcFold = abs(hc * mat2(0.866, -0.5, 0.5, 0.866)) - (0.2 + u_mid * 0.1);
          vec2 topo5 = fract(hcFold * 1.25) - 0.5;

          if (modeIndex < 1.0) {
            uvA = topo0; uvB = topo1;
          } else if (modeIndex < 2.0) {
            uvA = topo1; uvB = topo2;
          } else if (modeIndex < 3.0) {
            uvA = topo2; uvB = topo3;
          } else if (modeIndex < 4.0) {
            uvA = topo3; uvB = topo4;
          } else if (modeIndex < 5.0) {
            uvA = topo4; uvB = topo5;
          } else {
            uvA = topo5; uvB = topo0;
          }

          vec2 mixedUv = mix(uvA, uvB, morphT);

          // Deep mathematical non-Euclidean metric distance
          float d = length(mixedUv) * exp(-length(uv0) * (0.85 + u_bass * 0.4));
          d = sin(d * 10.0 + u_time * (1.0 + u_bass * 1.2)) / 10.0;
          d = abs(d);

          // Emerald / Amethyst / Gold / Cyan spectral radiance
          float paletteParam = length(uv0) * 1.35 + i * 0.42 + u_time * 0.14 + u_beat_phase * 0.1;
          vec3 activeCol = dmtPalette(paletteParam);

          // Deep cosmic black void geometry
          float cosmicVoid = sin(length(uv0) * 7.0 - u_time * 1.0 + i * 2.09 + u_beat_phase * 0.8);
          float voidPass = smoothstep(-0.22, 0.25, cosmicVoid);
          activeCol = mix(vec3(0.0), activeCol, voidPass);

          // Crisp hyper-detailed crystalline razor lines
          float crystalGlow = pow((0.0075 + u_treble * 0.022) / max(d, 0.0018), 1.35);
          col += activeCol * crystalGlow * layerWeight;
          uv = mixedUv;
        }

        // Fine multidimensional crystalline matrix scanlines
        float matrixHolo = 0.95 + 0.05 * sin(gl_FragCoord.y * 2.2 + gl_FragCoord.x * 0.5);
        col *= matrixHolo;

        // Clean cosmic perimeter fade
        vec2 norm = gl_FragCoord.xy / u_resolution.xy;
        float border = min(min(norm.x, 1.0 - norm.x), min(norm.y, 1.0 - norm.y));
        float fade = smoothstep(0.0, 0.12, border);

        gl_FragColor = vec4(col * fade, 1.0);
      }
    `},{id:`fractal-continuous-hyperspace-core`,name:`Hyperspace Core`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform float u_beat_phase;

      // Deep cosmic black void with gold, cyan laser accents & diamond white core
      vec3 corePalette(float t) {
        // High contrast gold (1.0, 0.78, 0.28) and electric cyan (0.1, 0.88, 1.0)
        vec3 a = vec3(0.5, 0.5, 0.5);
        vec3 b = vec3(0.55, 0.52, 0.58);
        vec3 c = vec3(1.0, 1.0, 1.0);
        vec3 d = vec3(0.12, 0.55, 0.88);
        return a + b * cos(6.283185 * (c * t + d + u_color_shift * 0.1));
      }

      void main() {
        // Normalized widescreen projection centered strictly at (0, 0)
        // Aspect ratio corrected so single singularity sits dead center and projects outward to screen corners
        vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Radial distance and angle from the single infinite center
        float r = length(p);
        float a = atan(p.y, p.x);

        // Sub-bass transient impact & continuous beat phase rotation
        float beatDrift = u_beat_phase * 0.16 + u_time * 0.035;
        float corePulse = 1.0 + u_bass * 0.45;

        // Monolithic sacred vortex expansion
        float twist = (0.9 + u_bass * 1.4) * exp(-r * 1.8) * sin(u_beat_phase * 0.45);
        float vortexAngle = a + twist + beatDrift;

        // Logarithmic tunnel depth mapping projecting from center to infinite screen corners
        float logR = log(max(r, 0.0008)) * 1.4;
        float tunnelDepth = logR - u_beat_phase * 0.65 - u_time * 0.25;

        vec3 col = vec3(0.0005, 0.001, 0.002);
        float complexity = 1.5 + clamp(u_bass * 2.5 + sin(u_beat_phase * 0.8) * 0.8, 0.0, 3.5);

        // Ray-marched radial hyper-lattice expanding from singularity
        for (float i = 0.0; i < 4.0; i++) {
          if (i > complexity) continue;
          float layerWeight = clamp(complexity - i, 0.0, 1.0);

          // Sacred geometry lattice folds (8-fold / 16-fold radial symmetry around single core)
          float symmetry = 8.0 + i * 4.0;
          float segment = 6.283185 / symmetry;
          float foldA = mod(vortexAngle + i * 0.26, segment) - segment * 0.5;

          // Hyper-lattice coordinates expanding outwards
          vec2 latticeCoord = vec2(
            sin(foldA) * r * (2.0 + i * 0.8) * corePulse,
            fract(tunnelDepth + i * 0.35) - 0.5
          );

          // Metric distance to crystalline razor structures
          float d = abs(sin(latticeCoord.x * 12.0 + latticeCoord.y * 8.0)) / (12.0 + u_bass * 6.0);
          d = min(d, abs(latticeCoord.y) * 0.35);

          // Gold and cyan laser accents
          float colorT = tunnelDepth * 0.45 + i * 0.32 + u_beat_phase * 0.12;
          vec3 laserCol = corePalette(colorT);

          // Deep cosmic black voids cutting between laser lattice beams
          float cosmicVoid = sin(r * 14.0 - u_beat_phase * 1.1 + i * 1.7) * cos(vortexAngle * 4.0);
          float voidPass = smoothstep(-0.15, 0.25, cosmicVoid);
          laserCol = mix(vec3(0.0), laserCol, voidPass);

          // Razor-sharp crystalline glow
          float laserGlow = pow((0.0065 + u_treble * 0.02) / max(d, 0.0012), 1.3);
          col += laserCol * laserGlow * layerWeight;
        }

        // Monolithic Singularity Core Flare (infinite portal center)
        float singularityCore = exp(-r * (12.0 - u_bass * 4.0));
        vec3 goldAccent = vec3(1.0, 0.84, 0.32);
        vec3 cyanAccent = vec3(0.2, 0.9, 1.0);
        vec3 coreColor = mix(goldAccent, cyanAccent, sin(u_beat_phase * 0.5) * 0.5 + 0.5);
        col += coreColor * singularityCore * (2.2 + u_bass * 3.0);

        // Edge-to-edge widescreen radial shockwave rings on sub-bass hits
        float shockwave = sin(r * 22.0 - u_beat_phase * 2.2 - u_time * 2.0);
        float ring = smoothstep(0.85, 0.98, shockwave) * (u_bass * 0.45);
        col += mix(cyanAccent, goldAccent, 0.5) * ring;

        // Subtle widescreen perimeter gradient
        vec2 norm = gl_FragCoord.xy / u_resolution.xy;
        float border = min(min(norm.x, 1.0 - norm.x), min(norm.y, 1.0 - norm.y));
        float fade = smoothstep(0.0, 0.04, border);

        gl_FragColor = vec4(col * fade, 1.0);
      }
    `},{id:`fractal-obsidian`,name:`Obsidian`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      vec3 pal(float t) {
        return vec3(0.08, 0.05, 0.12) + vec3(0.35, 0.25, 0.45) * cos(6.28318 * (vec3(1.0) * t + vec3(0.1, 0.35, 0.7) + u_color_shift * 0.1));
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.005, 0.007, 0.012);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_mid * 0.35)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.1 + u_bass * 0.5));
          vec3 c = pal(length(uv0) + i * 0.35 + u_time * 0.15);
          d = sin(d * 8.0 + u_time * (1.0 + u_bass * 2.0)) / 8.0;
          d = abs(d);
          col += c * pow((0.008 + u_treble * 0.015) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.25, length(uv0))), 1.0);
      }
    `},{id:`fractal-amethyst`,name:`Amethyst`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.01, 0.005, 0.02);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.45 + u_bass * 0.25)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.3);
          d = abs(sin(d * 9.0 + u_time * 1.2)) / 9.0;
          vec3 tint = mix(vec3(0.4, 0.05, 0.8), vec3(0.9, 0.2, 0.9), sin(i + u_time) * 0.5 + 0.5);
          col += tint * pow((0.009 + u_treble * 0.02) / d, 1.25);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-cyan-lattice`,name:`Cyan Web`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.004, 0.01, 0.016);

        for (float i = 0.0; i < 4.0; i++) {
          uv = abs(fract(uv * (1.35 + u_mid * 0.4)) - 0.5);
          float d = length(uv) * exp(-length(uv0) * (0.9 + u_bass * 0.4));
          d = abs(cos(d * 7.5 - u_time * 1.4)) / 7.5;
          vec3 tint = mix(vec3(0.0, 0.4, 0.8), vec3(0.05, 0.9, 0.75), sin(i * 1.5) * 0.5 + 0.5);
          col += tint * pow((0.007 + u_treble * 0.018) / d, 1.32);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.35, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-emerald`,name:`Emerald`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.005, 0.015, 0.008);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.28 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.2);
          d = abs(sin(d * 10.0 + u_time * 1.8 + u_bass * 2.5)) / 10.0;
          vec3 tint = mix(vec3(0.05, 0.8, 0.35), vec3(0.0, 0.45, 0.25), i / 4.0);
          col += tint * pow((0.008 + u_treble * 0.016) / d, 1.28);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.25, length(uv0))), 1.0);
      }
    `},{id:`fractal-solaris`,name:`Solaris`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.018, 0.008, 0.002);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.2 + u_bass * 0.4)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (0.8 + u_bass * 0.6));
          d = abs(sin(d * 8.0 + u_time * 2.2)) / 8.0;
          vec3 tint = mix(vec3(0.9, 0.25, 0.02), vec3(1.0, 0.75, 0.05), i / 3.0);
          col += tint * pow((0.009 + u_treble * 0.02) / d, 1.25);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.35, 1.35, length(uv0))), 1.0);
      }
    `},{id:`fractal-vortex`,name:`Spiral Fold`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float a = atan(uv.y, uv.x) + u_time * 0.3;
        float r = length(uv);
        uv = vec2(cos(a), sin(a)) * r;
        vec2 uv0 = uv;
        vec3 col = vec3(0.006, 0.008, 0.015);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.4 + u_mid * 0.35)) - 0.5;
          float d = length(uv) * exp(-r * (1.0 + u_bass * 0.5));
          d = abs(sin(d * 9.0 - u_time * 2.0)) / 9.0;
          vec3 tint = vec3(0.1, 0.6, 0.9) + vec3(0.5, 0.1, 0.6) * i * 0.25;
          col += tint * pow((0.008 + u_treble * 0.015) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, r)), 1.0);
      }
    `},{id:`fractal-kaleido`,name:`Kaleido Fold`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float a = atan(uv.y, uv.x);
        float seg = 3.14159 / 4.0;
        a = abs(mod(a, seg) - seg * 0.5);
        uv = vec2(cos(a), sin(a)) * length(uv);
        vec2 uv0 = uv;
        vec3 col = vec3(0.008, 0.004, 0.012);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.1);
          d = abs(sin(d * 8.5 + u_time * 1.5 + u_bass * 2.0)) / 8.5;
          vec3 tint = mix(vec3(0.8, 0.1, 0.5), vec3(0.2, 0.7, 1.0), sin(i + u_time) * 0.5 + 0.5);
          col += tint * pow((0.008 + u_treble * 0.016) / d, 1.28);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-monochrome`,name:`Ghost Silver`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.008);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.35 + u_mid * 0.35)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.2 + u_bass * 0.4));
          d = abs(sin(d * 8.0 + u_time * 1.4)) / 8.0;
          col += vec3(0.85, 0.9, 0.95) * pow((0.007 + u_treble * 0.015) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.35, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-crimson`,name:`Crimson`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.015, 0.003, 0.005);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_bass * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.0 + u_bass * 0.5));
          d = abs(sin(d * 9.0 + u_time * 1.8)) / 9.0;
          vec3 tint = mix(vec3(0.9, 0.05, 0.15), vec3(1.0, 0.3, 0.0), i / 3.0);
          col += tint * pow((0.008 + u_treble * 0.018) / d, 1.25);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-nebula-core`,name:`Deep Core`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.005, 0.008, 0.02);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_mid * 0.4)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.0);
          d = abs(sin(d * 7.0 - u_time * 1.6 + u_bass * 3.0)) / 7.0;
          vec3 tint = mix(vec3(0.2, 0.3, 0.95), vec3(0.8, 0.15, 0.85), i / 3.0);
          col += tint * pow((0.009 + u_treble * 0.016) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-quantum-matrix`,name:`Matrix Fold`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.004, 0.015, 0.006);

        for (float i = 0.0; i < 4.0; i++) {
          uv = abs(fract(uv * (1.4 + u_bass * 0.2)) - 0.5);
          float d = length(uv) * exp(-length(uv0) * 1.15);
          d = abs(cos(d * 8.0 + u_time * 2.0)) / 8.0;
          vec3 tint = mix(vec3(0.0, 0.9, 0.3), vec3(0.2, 0.8, 1.0), i / 3.0);
          col += tint * pow((0.008 + u_treble * 0.018) / d, 1.28);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-hyper-cube`,name:`HyperCube`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.008, 0.01, 0.02);

        for (float i = 0.0; i < 4.0; i++) {
          uv = abs(uv * (1.32 + u_mid * 0.35)) - 0.45;
          float d = max(abs(uv.x), abs(uv.y)) * exp(-length(uv0) * 1.0);
          d = abs(sin(d * 8.0 + u_time * 1.8)) / 8.0;
          vec3 tint = mix(vec3(0.1, 0.8, 0.9), vec3(0.9, 0.2, 0.6), i / 3.0);
          col += tint * pow((0.009 + u_treble * 0.02) / d, 1.26);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-aurora-fold`,name:`Aurora Fold`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.006, 0.012, 0.018);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.28 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (0.9 + u_bass * 0.5));
          d = abs(sin(d * 7.5 + u_time * 1.3 + sin(uv0.x * 4.0))) / 7.5;
          vec3 tint = mix(vec3(0.05, 0.85, 0.6), vec3(0.4, 0.1, 0.9), sin(i * 1.2 + u_time * 0.5) * 0.5 + 0.5);
          col += tint * pow((0.008 + u_treble * 0.016) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-electric-blue`,name:`Electric Blue`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.002, 0.006, 0.018);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.36 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.2 + u_bass * 0.4));
          d = abs(sin(d * 9.5 + u_time * 2.2)) / 9.5;
          col += vec3(0.1, 0.55, 1.0) * pow((0.008 + u_treble * 0.018) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-golden-ratio`,name:`Golden Ratio`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.012, 0.008, 0.002);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * 1.61803) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.0 + u_bass * 0.5));
          d = abs(sin(d * 8.0 + u_time * 1.5)) / 8.0;
          vec3 tint = mix(vec3(0.95, 0.75, 0.1), vec3(0.7, 0.35, 0.05), i / 3.0);
          col += tint * pow((0.008 + u_treble * 0.015) / d, 1.28);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-neon-prism`,name:`Neon Prism`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.008);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_mid * 0.35)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.1);
          d = abs(sin(d * 8.0 + u_time * 1.8 + i)) / 8.0;
          vec3 tint = vec3(
            sin(i * 1.5 + u_time) * 0.5 + 0.5,
            sin(i * 1.5 + 2.0 + u_time) * 0.5 + 0.5,
            sin(i * 1.5 + 4.0 + u_time) * 0.5 + 0.5
          );
          col += tint * pow((0.008 + u_treble * 0.016) / d, 1.26);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-cyber-cross`,name:`Cyber Cross`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.005, 0.008, 0.015);

        for (float i = 0.0; i < 4.0; i++) {
          uv = abs(uv * (1.35 + u_bass * 0.3)) - 0.35;
          float d = min(abs(uv.x), abs(uv.y)) * exp(-length(uv0) * 1.1);
          d = abs(sin(d * 8.0 + u_time * 2.0)) / 8.0;
          vec3 tint = mix(vec3(0.1, 0.9, 0.8), vec3(0.8, 0.1, 0.6), i / 3.0);
          col += tint * pow((0.008 + u_treble * 0.018) / d, 1.3);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-abyss`,name:`Abyss`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.002, 0.004, 0.008);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.4 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (1.4 + u_bass * 0.6));
          d = abs(sin(d * 10.0 + u_time * 1.2)) / 10.0;
          vec3 tint = mix(vec3(0.05, 0.25, 0.65), vec3(0.0, 0.7, 0.85), i / 3.0);
          col += tint * pow((0.007 + u_treble * 0.015) / d, 1.32);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.25, 1.2, length(uv0))), 1.0);
      }
    `},{id:`fractal-supernova`,name:`Supernova Fold`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.015, 0.006, 0.002);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.25 + u_bass * 0.4)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (0.8 + u_bass * 0.8));
          d = abs(sin(d * 9.0 + u_time * 2.5)) / 9.0;
          vec3 tint = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.9, 0.3), i / 3.0);
          col += tint * pow((0.009 + u_treble * 0.02) / d, 1.25);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.35, length(uv0))), 1.0);
      }
    `},{id:`fractal-infinity-pulse`,name:`Infinity Pulse`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.008, 0.005, 0.015);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.3 + u_mid * 0.35)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * 1.1);
          float pulse = sin(d * 8.0 - u_time * (2.0 + u_bass * 3.0));
          d = abs(pulse) / 8.0;
          vec3 tint = mix(vec3(0.5, 0.1, 0.9), vec3(0.1, 0.8, 1.0), sin(u_time + i) * 0.5 + 0.5);
          col += tint * pow((0.008 + u_treble * 0.017) / d, 1.28);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`winamp-spectrum`,name:`Classic EQ`,category:`EQ`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec3 col = vec3(0.015, 0.02, 0.035);

        float numBars = 32.0;
        float barIdx = floor(uv.x * numBars);
        float barNorm = barIdx / numBars;
        float withinBar = fract(uv.x * numBars);

        if (withinBar > 0.82) {
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        float freqWeight;
        if (barNorm < 0.25) freqWeight = u_bass * (1.15 - barNorm * 1.5);
        else if (barNorm < 0.65) freqWeight = u_mid * (0.8 + sin(barNorm * 3.1415) * 0.45);
        else freqWeight = u_treble * (0.6 + barNorm * 0.55);

        float noise = sin(barIdx * 0.85 + u_time * 5.0) * 0.04;
        float barHeight = clamp(freqWeight * 0.85 + noise, 0.04, 0.94);

        float numSegments = 28.0;
        float segIdx = floor(uv.y * numSegments);
        float segNorm = segIdx / numSegments;
        float withinSeg = fract(uv.y * numSegments);
        float isLed = step(0.18, withinSeg);

        float peakY = barHeight + 0.05 + sin(barIdx * 1.2 + u_time * 2.0) * 0.015;
        float isPeak = step(abs(uv.y - peakY), 0.009);

        if (uv.y <= barHeight && isLed > 0.5) {
          vec3 ledColor;
          if (segNorm < 0.55) ledColor = vec3(0.05, 0.95, 0.2);
          else if (segNorm < 0.80) ledColor = vec3(0.98, 0.85, 0.05);
          else ledColor = vec3(1.0, 0.15, 0.05);
          ledColor *= 0.85 + withinSeg * 0.35;
          col = ledColor;
        } else if (isPeak > 0.5 && withinBar < 0.82) {
          col = vec3(0.3, 0.85, 1.0);
        } else {
          if (isLed > 0.5 && withinBar < 0.82) col = vec3(0.03, 0.04, 0.055);
        }

        col -= sin(uv.y * u_resolution.y * 1.5) * 0.06;
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`eq-aura-orange`,name:`Dark Aura Orange`,category:`EQ`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec3 col = vec3(0.012, 0.007, 0.003); // Dark amber-black chassis

        float numBars = 36.0;
        float barIdx = floor(uv.x * numBars);
        float barNorm = barIdx / numBars;
        float withinBar = fract(uv.x * numBars);

        if (withinBar > 0.8) {
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        float energy = (barNorm < 0.25) ? u_bass * 1.25 : ((barNorm < 0.65) ? u_mid * 1.05 : u_treble * 1.15);
        float barHeight = clamp(energy * 0.88 + sin(barIdx * 0.45 + u_time * 5.0) * 0.04, 0.06, 0.94);

        // Segmented discrete blocks
        float numSegments = 26.0;
        float segIdx = floor(uv.y * numSegments);
        float segNorm = segIdx / numSegments;
        float withinSeg = fract(uv.y * numSegments);
        float isLed = step(0.2, withinSeg);

        // Peak hold
        float peakY = barHeight + 0.045 + sin(barIdx * 1.1 + u_time * 2.5) * 0.015;
        float isPeak = step(abs(uv.y - peakY), 0.008);

        if (uv.y <= barHeight && isLed > 0.5) {
          // Dark aura orange to fiery gold gradient
          vec3 auraOrange = mix(vec3(0.9, 0.25, 0.02), vec3(1.0, 0.6, 0.05), segNorm);
          if (segNorm > 0.82) auraOrange = vec3(1.0, 0.9, 0.35); // White hot peak
          col = auraOrange * (1.2 + u_bass * 0.4);
        } else if (isPeak > 0.5 && withinBar < 0.8) {
          col = vec3(1.0, 0.9, 0.5); // Peak cap
        } else {
          if (isLed > 0.5 && withinBar < 0.8) col = vec3(0.035, 0.015, 0.005);
        }

        // Horizontal amber scanlines
        float scan = sin(uv.y * u_resolution.y * 1.4) * 0.08;
        col -= scan;
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`eq-mirror-neon`,name:`Mirror EQ`,category:`EQ`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float centerDist = abs(uv.y - 0.5) * 2.0;
        vec3 col = vec3(0.01, 0.015, 0.025);

        float numBars = 40.0;
        float barIdx = floor(uv.x * numBars);
        float barNorm = barIdx / numBars;
        float withinBar = fract(uv.x * numBars);

        if (withinBar > 0.8) {
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        float weight = (barNorm < 0.3) ? u_bass : ((barNorm < 0.7) ? u_mid : u_treble);
        float h = clamp(weight * 0.9 + sin(barIdx * 0.5 + u_time * 4.0) * 0.05, 0.05, 0.95);

        float withinSeg = fract(centerDist * 20.0);
        float isLed = step(0.2, withinSeg);

        if (centerDist <= h && isLed > 0.5) {
          col = mix(vec3(0.0, 0.9, 1.0), vec3(1.0, 0.1, 0.8), centerDist) * (1.0 + u_bass * 0.5);
        } else if (isLed > 0.5) {
          col = vec3(0.02, 0.03, 0.04);
        }

        if (abs(uv.y - 0.5) < 0.005) col = vec3(1.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-continuous-morph`,name:`Continuous MilkDrop`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;
      uniform float u_beat_phase;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        float r = length(uv);
        float a = atan(uv.y, uv.x);

        // Continuous mode phase selector synced to sub-bass beat accumulator
        float modeCycle = mod(u_beat_phase, 5.0);
        float modeIndex = floor(modeCycle);
        float morphT = fract(modeCycle);
        morphT = smoothstep(0.0, 1.0, morphT);

        // Slow cinematic floating warp
        float driftTime = u_time * 0.4 + u_beat_phase * 0.1;
        vec2 drift = vec2(sin(driftTime * 0.7), cos(driftTime * 0.5)) * 0.08;
        vec2 p = uv + drift;

        // --- Equation 0: Supersymmetric Feedback Zoom & Twist ---
        float twist0 = 0.6 * sin(r * 4.5 - u_time * 2.2 + u_bass * 3.5);
        float zoom0 = 1.0 - 0.22 * sin(u_time * 1.6 + u_bass * 4.0);
        vec2 p0 = vec2(cos(a + twist0), sin(a + twist0)) * pow(max(r, 0.01), zoom0);
        p0 = abs(fract(p0 * 1.8) - 0.5);
        float v0 = sin(p0.x * 10.0 + u_time * 2.0) + sin(p0.y * 10.0 + u_time * 2.5) + sin((p0.x + p0.y) * 12.0 + u_bass * 5.0);
        v0 /= 3.0;

        // --- Equation 1: Radial Tunnel Warp Spiral ---
        float spiral1 = a * 4.0 + r * (7.0 + u_bass * 5.0) - u_time * 2.8;
        vec2 p1 = vec2(cos(spiral1), sin(spiral1)) * sqrt(max(r, 0.01));
        float v1 = sin(p1.x * 12.0 + u_time * 1.5) * cos(p1.y * 12.0 - u_mid * 4.0);

        // --- Equation 2: 8-Fold Acid Kaleidoscope Waves ---
        float segs = 8.0;
        float ka = abs(mod(a, 6.28318 / segs) - 3.14159 / segs);
        vec2 p2 = vec2(cos(ka), sin(ka)) * r;
        float v2 = sin(p2.x * 11.0 + u_time * 2.2) * cos(p2.y * 11.0 - u_bass * 4.5);

        // --- Equation 3: Metaball Fluid Vortices ---
        float v3 = sin(r * 10.0 - u_time * 2.5 + a * 5.0 + u_bass * 4.5);
        v3 += cos((uv.x + uv.y) * 7.5 + u_mid * 3.5);
        v3 *= 0.5;

        // --- Equation 4: Liquid Plasma Harmonic Drift ---
        vec2 p4 = uv;
        float pt = u_time * 1.4;
        p4.x += 0.22 * sin(3.0 * p4.y + pt + u_bass * 2.2);
        p4.y += 0.22 * cos(3.0 * p4.x + pt + u_mid * 2.2);
        float v4 = sin(length(p4) * 8.0 - pt * 1.2 + u_bass * 3.0);

        // Seamless continuous equation morphing
        float valA = v0;
        float valB = v1;
        if (modeIndex >= 1.0 && modeIndex < 2.0) {
          valA = v1;
          valB = v2;
        } else if (modeIndex >= 2.0 && modeIndex < 3.0) {
          valA = v2;
          valB = v3;
        } else if (modeIndex >= 3.0 && modeIndex < 4.0) {
          valA = v3;
          valB = v4;
        } else if (modeIndex >= 4.0) {
          valA = v4;
          valB = v0;
        }

        float val = mix(valA, valB, morphT);

        // Neon cyan, electric magenta & amber fluid palette
        vec3 colCyan = vec3(0.05, 0.9, 1.0);
        vec3 colMagenta = vec3(1.0, 0.1, 0.7);
        vec3 colAmber = vec3(1.0, 0.75, 0.2);

        float palT = val * 2.5 + u_time * 0.3 + u_color_shift;
        vec3 fluidCol = mix(colCyan, colMagenta, sin(palT) * 0.5 + 0.5);
        fluidCol = mix(fluidCol, colAmber, clamp(sin(palT * 1.4 + 2.0) * 0.6 + 0.2, 0.0, 1.0));

        // Clean obsidian black contrast gaps
        float contrastBand = sin(val * 4.0 + r * 3.0 - u_time * 0.8 + u_beat_phase * 0.5);
        float blackGap = smoothstep(-0.2, 0.3, contrastBand);
        fluidCol = mix(vec3(0.0), fluidCol, blackGap);

        // Luminous high-energy fluid trails & sharp bloom
        vec3 col = fluidCol * (0.6 + u_bass * 0.8);
        col += mix(colCyan, vec3(1.0), 0.5) * pow(abs(val), 6.0) * (0.8 + u_treble * 2.2);
        col += colAmber * exp(-r * (4.5 - u_bass * 2.0)) * (u_bass * 1.2);

        // Radial boundary falloff
        col *= exp(-r * 0.95);

        // Soft edge vignette
        vec2 normCoord = gl_FragCoord.xy / u_resolution.xy;
        float distEdge = min(min(normCoord.x, 1.0 - normCoord.x), min(normCoord.y, 1.0 - normCoord.y));
        float softFade = smoothstep(0.0, 0.12, distEdge);

        gl_FragColor = vec4(col * softFade, 1.0);
      }
    `},{id:`milkdrop-classic`,name:`MilkDrop`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float r = length(uv);
        float a = atan(uv.y, uv.x);

        float zoom = 1.0 - 0.18 * sin(u_time * 1.5 + u_bass * 3.0);
        float twist = 0.45 * sin(r * 5.0 - u_time * 2.0 + u_mid * 3.0);
        vec2 p = vec2(cos(a + twist), sin(a + twist)) * pow(r, zoom);

        p = abs(fract(p * 1.8) - 0.5);
        float v1 = sin(p.x * 10.0 + u_time * 2.0);
        float v2 = sin(p.y * 10.0 + u_time * 2.5);
        float v3 = sin((p.x + p.y) * 12.0 + u_bass * 4.0);
        float val = (v1 + v2 + v3) / 3.0;

        vec3 col = vec3(
          sin(val * 3.1415 + u_color_shift + 0.0) * 0.5 + 0.5,
          sin(val * 3.1415 + u_color_shift + 2.0) * 0.5 + 0.5,
          sin(val * 3.1415 + u_color_shift + 4.0) * 0.5 + 0.5
        );

        col *= pow(1.0 - clamp(r * 0.6, 0.0, 1.0), 1.8);
        col += vec3(0.05, 0.7, 1.0) * pow(abs(val), 8.0) * (0.8 + u_treble * 2.0);
        col *= (0.4 + u_bass * 1.4);
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-hyperswirl`,name:`MD Swirl`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float r = length(uv);
        float a = atan(uv.y, uv.x);

        float spiral = a * 4.0 + r * (8.0 + u_bass * 6.0) - u_time * 3.0;
        vec2 p = vec2(cos(spiral), sin(spiral)) * sqrt(r);

        float pattern = sin(p.x * 14.0 + u_time) * cos(p.y * 14.0 - u_mid * 4.0);
        vec3 col = vec3(
          sin(pattern * 2.0 + u_color_shift) * 0.5 + 0.5,
          sin(pattern * 2.0 + 2.1 + u_color_shift) * 0.5 + 0.5,
          sin(pattern * 2.0 + 4.2 + u_color_shift) * 0.5 + 0.5
        );

        col *= exp(-r * 1.4);
        col += vec3(1.0, 0.2, 0.7) * pow(abs(pattern), 5.0) * u_treble;
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-plasma-vortex`,name:`MD Vortex`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float r = length(uv);
        float a = atan(uv.y, uv.x);

        float v = sin(r * 12.0 - u_time * 3.0 + a * 6.0 + u_bass * 5.0);
        v += cos((uv.x + uv.y) * 8.0 + u_mid * 4.0);

        vec3 col = vec3(
          sin(v * 2.0 + u_color_shift) * 0.5 + 0.5,
          sin(v * 2.0 + 1.8 + u_color_shift) * 0.5 + 0.5,
          sin(v * 2.0 + 3.6 + u_color_shift) * 0.5 + 0.5
        );

        col *= exp(-r * 1.6);
        col += vec3(0.1, 0.9, 0.8) * pow(abs(v * 0.5), 6.0) * (0.8 + u_treble * 2.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-electric-roots`,name:`MD Electric`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec3 finalCol = vec3(0.008, 0.01, 0.02);

        for (float i = 1.0; i <= 3.0; i++) {
          uv = abs(uv * 1.4) - (0.35 + u_bass * 0.15);
          float d = length(uv);
          float lightning = sin(d * 18.0 - u_time * 6.0 * i + u_mid * 5.0);
          float intensity = pow(0.02 / (abs(lightning) + 0.01), 1.2);
          finalCol += vec3(0.2, 0.6, 1.0) * intensity * (0.4 / i);
        }

        finalCol += vec3(0.9, 0.1, 0.6) * u_bass * 0.6;
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `},{id:`milkdrop-acid-kaleido`,name:`MD Kaleido`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float a = atan(uv.y, uv.x);
        float r = length(uv);

        float segments = 8.0;
        a = abs(mod(a, 6.28318 / segments) - 3.14159 / segments);
        vec2 p = vec2(cos(a), sin(a)) * r;

        float k = sin(p.x * 12.0 + u_time * 2.0) * cos(p.y * 12.0 - u_bass * 4.0);
        vec3 col = vec3(0.01);
        col += vec3(0.8, 0.1, 0.9) * (sin(k * 4.0) * 0.5 + 0.5);
        col += vec3(0.1, 0.9, 0.3) * pow(abs(k), 4.0) * (1.0 + u_treble * 2.0);
        col *= exp(-r * 1.5);

        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-chromatic-pulse`,name:`MD Chroma`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float r = length(uv);

        float shift = 0.03 * (u_bass + 0.2);
        float rGlow = sin((r - shift) * 16.0 - u_time * 4.0);
        float gGlow = sin(r * 16.0 - u_time * 4.0);
        float bGlow = sin((r + shift) * 16.0 - u_time * 4.0);

        vec3 col = vec3(pow(abs(rGlow), 4.0), pow(abs(gGlow), 4.0), pow(abs(bGlow), 4.0));
        col *= exp(-r * 2.0) * (1.2 + u_treble * 1.8);
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-superluminal`,name:`MD Superluminal`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float a = atan(uv.y, uv.x);
        float r = length(uv);

        float beams = sin(a * 14.0 + u_time * 2.0 + sin(r * 10.0));
        float blast = pow(abs(beams), 6.0) / (r * 2.0 + 0.1);

        vec3 col = vec3(0.2, 0.4, 1.0) * blast * (0.8 + u_mid);
        col += vec3(1.0, 0.9, 0.3) * exp(-r * 6.0) * (2.0 + u_bass * 4.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-liquid-dream`,name:`MD Liquid`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;
      uniform float u_color_shift;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float t = u_time * 1.5;

        for (int i = 1; i <= 3; i++) {
          uv.x += 0.25 / float(i) * sin(float(i) * 3.0 * uv.y + t + u_bass * 2.0);
          uv.y += 0.25 / float(i) * cos(float(i) * 3.0 * uv.x + t + u_mid * 2.0);
        }

        float r = length(uv);
        vec3 col = vec3(
          sin(r * 8.0 + u_color_shift) * 0.5 + 0.5,
          sin(r * 8.0 + 2.0 + u_color_shift) * 0.5 + 0.5,
          sin(r * 8.0 + 4.0 + u_color_shift) * 0.5 + 0.5
        );

        col *= exp(-r * 1.2);
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`milkdrop-sacred-geometry`,name:`MD Sacred`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        float a = atan(uv.y, uv.x);
        float r = length(uv);

        float petals = 6.0;
        float shape = cos(a * petals + u_time * 1.8) * (0.2 + u_bass * 0.15) + 0.45;
        float diff = abs(r - shape);

        vec3 col = vec3(0.01);
        col += vec3(0.0, 0.9, 0.8) * exp(-diff * 25.0) * (1.2 + u_treble * 2.0);
        col += vec3(0.9, 0.1, 0.6) * exp(-abs(r - shape * 0.6) * 30.0);
        col += vec3(1.0) * exp(-r * 10.0) * u_bass;

        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`matrix-stream`,name:`Stream`,category:`MilkDrop`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      float hash(float n) { return fract(sin(n) * 43758.5453123); }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec3 col = vec3(0.008, 0.012, 0.015);

        float columns = 48.0;
        float colIdx = floor(uv.x * columns);
        float withinCol = fract(uv.x * columns);

        if (withinCol > 0.75) {
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        float colRand = hash(colIdx * 19.34);
        float fallSpeed = 0.6 + colRand * 1.2 + u_bass * 1.8;
        float yPos = fract(uv.y + u_time * fallSpeed);

        float cellY = floor(uv.y * 36.0);
        float glyphNoise = hash(colIdx + cellY * 7.13 + floor(u_time * (4.0 + u_treble * 8.0)));

        float trail = pow(yPos, 3.8);
        float head = exp(-(1.0 - yPos) * 28.0) * 3.0;

        vec3 streamColor = vec3(0.05, 0.95, 0.35);
        vec3 cyanGlitch = vec3(0.1, 0.85, 1.0);
        vec3 activeColor = mix(streamColor, cyanGlitch, step(0.82, colRand));

        col += activeColor * trail * glyphNoise * (1.0 + u_mid * 1.5);
        col += vec3(0.8, 1.0, 0.9) * head * (1.5 + u_bass * 2.0);
        col -= sin(uv.y * u_resolution.y * 1.8) * 0.08;

        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`mastering-vintage-rack`,name:`Vintage Master`,category:`Mastering`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec3 col = vec3(0.015, 0.014, 0.012); // Warm vintage chassis

        // Subdivide into 4 studio rack multi-band scopes:
        // Band 0: Sub-bass (20-120Hz), Band 1: Low-Mid (120-1kHz), Band 2: High-Mid (1-6kHz), Band 3: Air (6-20kHz)
        float bandIdx = floor(uv.y * 4.0);
        float localY = fract(uv.y * 4.0) * 2.0 - 1.0; // -1 to 1

        // Rack bezel division
        if (abs(localY) > 0.95) {
          col = vec3(0.035, 0.03, 0.025);
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        // Phosphor scope graticule lines
        float gridY = step(0.96, fract(localY * 5.0));
        float gridX = step(0.98, fract(uv.x * 20.0));
        col += vec3(0.02, 0.04, 0.02) * max(gridY, gridX);

        // Compute band waveform
        float wave = 0.0;
        vec3 traceColor;
        float rms = 0.0;

        if (bandIdx == 3.0) { // SUB-BASS (Bottom)
          wave = sin(uv.x * 12.0 - u_time * 6.0) * (u_bass * 0.75) + sin(uv.x * 24.0) * (u_bass * 0.2);
          traceColor = vec3(1.0, 0.45, 0.1); // Amber red
          rms = u_bass;
        } else if (bandIdx == 2.0) { // LOW-MID
          wave = sin(uv.x * 28.0 - u_time * 8.0) * (u_mid * 0.6) + cos(uv.x * 14.0) * 0.15;
          traceColor = vec3(0.95, 0.8, 0.15); // Warm yellow
          rms = u_mid * 0.85;
        } else if (bandIdx == 1.0) { // HIGH-MID
          wave = sin(uv.x * 55.0 - u_time * 12.0) * (u_mid * 0.5) + sin(uv.x * 110.0) * (u_treble * 0.2);
          traceColor = vec3(0.2, 0.95, 0.4); // Phosphor green
          rms = (u_mid + u_treble) * 0.5;
        } else { // AIR / HIGH (Top)
          wave = sin(uv.x * 90.0 - u_time * 16.0) * (u_treble * 0.65) + cos(uv.x * 180.0) * (u_treble * 0.3);
          traceColor = vec3(0.2, 0.85, 1.0); // Cyan
          rms = u_treble;
        }

        // Glowing phosphor oscilloscope trace
        float dist = abs(localY - wave);
        float beam = exp(-dist * 28.0) * 1.5;
        float core = exp(-dist * 120.0) * 2.5;
        col += traceColor * (beam + core);

        // Analog VU meter bar on right edge (x: 0.88 - 0.98)
        if (uv.x > 0.88 && uv.x < 0.98) {
          float vuNorm = (uv.x - 0.88) / 0.1;
          if (vuNorm <= rms) {
            vec3 vuCol = vuNorm < 0.7 ? vec3(0.1, 0.9, 0.2) : (vuNorm < 0.88 ? vec3(0.9, 0.8, 0.1) : vec3(1.0, 0.2, 0.1));
            col = mix(col, vuCol, 0.85);
          }
        }

        // CRT scanline and glass vignette
        col -= sin(uv.y * u_resolution.y * 1.5) * 0.05;
        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`mastering-cyber-minimal`,name:`Cyber Analytics`,category:`Mastering`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec3 col = vec3(0.005, 0.008, 0.012); // Jet obsidian dark

        // Hairline futuristic grid (ultra-thin 1px)
        vec2 grid = fract(uv * vec2(12.0, 8.0));
        float lines = step(0.97, grid.x) + step(0.96, grid.y);
        col += vec3(0.015, 0.03, 0.05) * lines;

        // Thin multi-band phase & frequency ribbons:
        // Ribbon 1: Sub/Bass (Low frequency wave)
        float w1 = sin(uv.x * 8.0 - u_time * 4.0) * (u_bass * 0.28) + 0.3;
        float d1 = abs(uv.y - w1);
        col += vec3(0.0, 0.8, 1.0) * exp(-d1 * 180.0) * 1.4;

        // Ribbon 2: Mid Harmonic (Mid frequency complex wave)
        float w2 = sin(uv.x * 24.0 + u_time * 5.0) * (u_mid * 0.22) + cos(uv.x * 12.0) * 0.05 + 0.5;
        float d2 = abs(uv.y - w2);
        col += vec3(0.7, 0.2, 1.0) * exp(-d2 * 200.0) * 1.3;

        // Ribbon 3: Treble / Phase Correlation (High frequency laser ribbon)
        float w3 = sin(uv.x * 60.0 - u_time * 8.0) * (u_treble * 0.18) + 0.7;
        float d3 = abs(uv.y - w3);
        col += vec3(1.0, 0.1, 0.5) * exp(-d3 * 220.0) * 1.5;

        // Digital HUD readouts & peak tick marks
        // Bottom audio telemetry line
        if (abs(uv.y - 0.08) < 0.002) col += vec3(0.2, 0.5, 0.8) * 0.6;
        if (abs(uv.y - 0.92) < 0.002) col += vec3(0.2, 0.5, 0.8) * 0.6;

        // Digital peak ticks along top HUD
        float ticks = step(0.85, fract(uv.x * 48.0)) * step(0.91, uv.y) * step(uv.y, 0.93);
        col += vec3(0.0, 0.9, 1.0) * ticks * (0.5 + u_treble);

        // Center correlation crosshair
        float chX = exp(-abs(uv.x - 0.5) * 400.0) * step(0.42, uv.y) * step(uv.y, 0.58);
        float chY = exp(-abs(uv.y - 0.5) * 400.0) * step(0.46, uv.x) * step(uv.x, 0.54);
        col += vec3(0.9, 0.9, 1.0) * (chX + chY) * 0.8;

        // True digital peak readouts on right side
        if (uv.x > 0.94) {
          float dbBar = uv.y;
          float curLevel = (u_bass * 0.5 + u_mid * 0.3 + u_treble * 0.2);
          if (dbBar <= curLevel) {
            col = mix(col, vec3(0.0, 0.9, 0.8), 0.9);
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `},{id:`fractal-hybrid-dual`,name:`Dual Morph`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.004, 0.006, 0.012);

        // Morph between Amethyst domain folding and Cyan web via harmonic balance
        float morph = sin(u_time * 0.4 + u_bass * 1.5) * 0.5 + 0.5;

        for (float i = 0.0; i < 4.0; i++) {
          // Fractal 1: Domain-scale Amethyst
          vec2 uvA = fract(uv * (1.35 + u_mid * 0.35)) - 0.5;
          float dA = length(uvA) * exp(-length(uv0) * (1.1 + u_bass * 0.4));
          dA = abs(sin(dA * 8.0 + u_time * 1.4)) / 8.0;

          // Fractal 2: Polar-box Kaleido fold
          vec2 uvB = abs(fract(uv * 1.45) - 0.5);
          float dB = length(uvB) * exp(-length(uv0) * 1.25);
          dB = abs(cos(dB * 7.5 - u_time * 1.2)) / 7.5;

          float d = mix(dA, dB, morph);
          vec3 tintA = mix(vec3(0.5, 0.05, 0.9), vec3(0.9, 0.1, 0.6), i / 3.0);
          vec3 tintB = mix(vec3(0.0, 0.6, 0.9), vec3(0.05, 0.95, 0.7), i / 3.0);
          vec3 tint = mix(tintA, tintB, morph);

          col += tint * pow((0.008 + u_treble * 0.016) / d, 1.28);
          uv = mix(uvA, uvB, morph);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.3, 1.3, length(uv0))), 1.0);
      }
    `},{id:`fractal-hybrid-hyper-nebula`,name:`Hyper Nebula`,category:`Fractal`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_bass;
      uniform float u_mid;
      uniform float u_treble;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 uv0 = uv;
        vec3 col = vec3(0.006, 0.004, 0.015);

        // Composite of Obsidian recursive iteration + continuous sinusoidal plasma feedback
        float t = u_time * 0.6;
        float plasma = sin(uv.x * 5.0 + t) + cos(uv.y * 5.0 - t) + sin((uv.x + uv.y) * 4.0 + u_bass * 3.0);

        for (float i = 0.0; i < 4.0; i++) {
          uv = fract(uv * (1.28 + plasma * 0.08 + u_mid * 0.3)) - 0.5;
          float d = length(uv) * exp(-length(uv0) * (0.95 + u_bass * 0.5));
          d = abs(sin(d * 8.5 + u_time * 1.5 + plasma * 0.5)) / 8.5;
          
          vec3 c = vec3(
            sin(i * 1.2 + u_time * 0.4) * 0.5 + 0.5,
            sin(i * 1.2 + 2.0) * 0.35 + 0.35,
            sin(i * 1.2 + 4.0) * 0.5 + 0.5
          );
          col += c * pow((0.008 + u_treble * 0.018) / d, 1.26);
        }

        gl_FragColor = vec4(col * (1.0 - smoothstep(0.35, 1.35, length(uv0))), 1.0);
      }
    `}],M=`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = (position + 1.0) * 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`,N=({presetId:e=`fractal-continuous-morph`})=>{let t=(0,O.useRef)(null),n=(0,O.useRef)(void 0),r=x(e=>e.isPlaying),i=(0,O.useRef)(r),a=(0,O.useRef)(0),o=(0,O.useRef)(1.2);return i.current=r,(0,O.useEffect)(()=>{let e=t.current;if(!e)return;let n=e.parentElement;if(!n)return;let r=(t,n)=>{if(t<=0||n<=0)return;let r=Math.min(window.devicePixelRatio||1,1.75),i=Math.floor(t*r),a=Math.floor(n*r);(e.width!==i||e.height!==a)&&(e.width=i,e.height=a)},i=n.getBoundingClientRect();r(i.width,i.height);let a=new ResizeObserver(e=>{for(let t of e){let{width:e,height:n}=t.contentRect;r(e,n)}});return a.observe(n),()=>a.disconnect()},[]),(0,O.useEffect)(()=>{let r=t.current;if(!r)return;let s=r.getContext(`webgl`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!s)return;let c=(e,t)=>{let n=s.createShader(e);return n?(s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)?n:(s.deleteShader(n),null)):null},l=j.find(t=>t.id===e&&t.category!==`Dream`&&t.category!==`Mastering`)??j.find(e=>e.id===`fractal-continuous-morph`)??j[0];if(!l)return;let u=c(s.VERTEX_SHADER,M),d=c(s.FRAGMENT_SHADER,l.fragmentShader);if(!u||!d)return;let f=s.createProgram();if(!f)return;if(s.attachShader(f,u),s.attachShader(f,d),s.linkProgram(f),!s.getProgramParameter(f,s.LINK_STATUS)){s.deleteProgram(f);return}s.useProgram(f);let p=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,p),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),s.STATIC_DRAW);let m=s.getAttribLocation(f,`position`);s.enableVertexAttribArray(m),s.vertexAttribPointer(m,2,s.FLOAT,!1,0,0);let h=s.getUniformLocation(f,`u_resolution`),g=s.getUniformLocation(f,`u_time`),v=s.getUniformLocation(f,`u_bass`),y=s.getUniformLocation(f,`u_mid`),b=s.getUniformLocation(f,`u_treble`),x=s.getUniformLocation(f,`u_color_shift`),S=s.getUniformLocation(f,`u_beat_phase`),C=_.getAnalyser();C.fftSize=1024;let w=C.frequencyBinCount,T=new Uint8Array(w),E=window.matchMedia(`(prefers-reduced-motion: reduce)`),D=E.matches,O=performance.now(),k=(e,t,n,i)=>{r.width!==0&&r.height!==0&&(s.viewport(0,0,r.width,r.height),s.uniform2f(h,r.width,r.height),s.uniform1f(g,e),s.uniform1f(v,t),s.uniform1f(y,n),s.uniform1f(b,i),s.uniform1f(x,a.current),S&&s.uniform1f(S,o.current),s.drawArrays(s.TRIANGLES,0,6))},A=()=>{if(!r||!s)return;if(D){k(4.2,.28,.22,.18);return}if(n.current=requestAnimationFrame(A),document.hidden)return;let e=(performance.now()-O)*.001,t=.16+Math.sin(e*.9)*.08,c=.14+Math.cos(e*.65)*.06,l=.12+Math.sin(e*1.15)*.05;if(i.current){C.getByteFrequencyData(T);let e=0,n=0,r=0,i=0;for(let t=0;t<4;t++)e+=T[t]??0;for(let e=0;e<12;e++)n+=T[e]??0;for(let e=20;e<80;e++)r+=T[e]??0;for(let e=100;e<200;e++)i+=T[e]??0;let s=e/4;t=n/12/255,c=r/60/255,l=i/100/255,s>190&&(a.current+=.04);let u=s/255,d=Math.max(0,u-.65);o.current+=3e-4+d*.0018}else o.current+=25e-5;k(e,t,c,l)},N=e=>{D=e.matches,n.current&&=(cancelAnimationFrame(n.current),void 0),A()};return E.addEventListener(`change`,N),i.current&&_.resume(),A(),()=>{E.removeEventListener(`change`,N),n.current&&cancelAnimationFrame(n.current),p&&s.deleteBuffer(p),f&&s.deleteProgram(f),u&&s.deleteShader(u),d&&s.deleteShader(d)}},[e]),(0,k.jsx)(`div`,{className:`relative flex h-full min-h-[260px] w-full flex-1 items-center justify-center overflow-hidden bg-[#020408] sm:min-h-[340px]`,children:(0,k.jsx)(`canvas`,{ref:t,className:`absolute inset-0 h-full w-full object-cover`})})},P=`orbit-rings`,ee=`fractal-continuous-morph`,F=28,I=15,L=[`C60`,`EX60`,`CrO2`,`HF`],R=(0,O.memo)(function({isPlaying:e}){return(0,k.jsxs)(`svg`,{viewBox:`0 0 64 64`,className:`audio-deck-reel size-[58px] shrink-0 sm:size-[74px]`,style:{animationDuration:`3.2s`,animationPlayState:e?`running`:`paused`},"aria-hidden":`true`,children:[(0,k.jsx)(`circle`,{cx:`32`,cy:`32`,r:`30`,fill:`#1b1814`,stroke:`#4d473e`,strokeWidth:`1.5`}),(0,k.jsx)(`circle`,{cx:`32`,cy:`32`,r:`24`,fill:`#100e0b`,stroke:`#6f685d`,strokeWidth:`1.1`}),(0,k.jsxs)(`g`,{stroke:`#c4bcb0`,strokeWidth:`2.2`,strokeLinecap:`round`,children:[(0,k.jsx)(`line`,{x1:`32`,y1:`10`,x2:`32`,y2:`18.5`}),(0,k.jsx)(`line`,{x1:`32`,y1:`45.5`,x2:`32`,y2:`54`}),(0,k.jsx)(`line`,{x1:`12.9`,y1:`21`,x2:`20.3`,y2:`25.2`}),(0,k.jsx)(`line`,{x1:`43.7`,y1:`38.8`,x2:`51.1`,y2:`43`}),(0,k.jsx)(`line`,{x1:`51.1`,y1:`21`,x2:`43.7`,y2:`25.2`}),(0,k.jsx)(`line`,{x1:`20.3`,y1:`38.8`,x2:`12.9`,y2:`43`})]}),(0,k.jsx)(`circle`,{cx:`32`,cy:`32`,r:`12.5`,fill:`#26221d`,stroke:`#bdb5a8`,strokeWidth:`1.4`}),(0,k.jsxs)(`g`,{fill:`#ebe5db`,children:[(0,k.jsx)(`rect`,{x:`30.4`,y:`21.4`,width:`3.2`,height:`4.2`,rx:`0.6`}),(0,k.jsx)(`rect`,{x:`30.4`,y:`38.4`,width:`3.2`,height:`4.2`,rx:`0.6`}),(0,k.jsx)(`rect`,{x:`21.4`,y:`30.4`,width:`4.2`,height:`3.2`,rx:`0.6`}),(0,k.jsx)(`rect`,{x:`38.4`,y:`30.4`,width:`4.2`,height:`3.2`,rx:`0.6`}),(0,k.jsx)(`rect`,{x:`23.9`,y:`24.2`,width:`3`,height:`3`,rx:`0.5`,transform:`rotate(45 25.4 25.7)`}),(0,k.jsx)(`rect`,{x:`37.1`,y:`36.8`,width:`3`,height:`3`,rx:`0.5`,transform:`rotate(45 38.6 38.3)`})]}),(0,k.jsx)(`circle`,{cx:`32`,cy:`32`,r:`5.5`,fill:`#090807`,stroke:`#6e675c`,strokeWidth:`1`})]})}),te=(0,O.memo)(function({title:e,artist:t,isPlaying:n,isLiveStream:r,radioStatus:i,tapeSpec:a}){let o=!!e,s=r?`AZ-RADI0 · LIVE STREAM`:o?e:`NO TAPE LOADED`,c=r?i===`connecting`?`Connecting to FM 98.4 Icecast stream…`:i===`error`?`Stream unavailable · Press Play to retry`:`FM 98.4 · Absolute Zero 24/7 Broadcast`:o?t||`Studio Recording`:`Select a cassette spine from the rack`,l=r?`FM 98.4`:`SIDE A`,u=r?`BROADCAST CARTRIDGE`:`TYPE II CrO2 · HIGH BIAS 70µs`,d=r?`LIVE`:a;return(0,k.jsx)(`div`,{className:`relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-5`,children:(0,k.jsxs)(`div`,{className:`audio-deck-cassette flex w-full max-w-[540px] flex-col justify-between gap-2.5 p-3 sm:gap-3 sm:p-4`,"data-cassette-shell":!0,children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`audio-deck-cassette-screw absolute top-2.5 left-2.5`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`audio-deck-cassette-screw absolute top-2.5 right-2.5`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`audio-deck-cassette-screw absolute bottom-2.5 left-2.5`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`audio-deck-cassette-screw absolute right-2.5 bottom-2.5`}),(0,k.jsxs)(`div`,{className:`mx-3 mt-0.5 flex items-center justify-between font-mono text-[9px] font-bold tracking-[0.14em] text-[#a89f91] uppercase`,children:[(0,k.jsx)(`span`,{children:d}),(0,k.jsx)(`span`,{className:`hidden sm:inline`,children:u}),(0,k.jsx)(`span`,{children:`AZ-DECK`})]}),(0,k.jsxs)(`div`,{className:`audio-deck-jcard mx-1.5 overflow-hidden rounded-[5px] px-3 py-2 sm:mx-2 sm:px-4 sm:py-2.5`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-2 border-b border-[#18120c]/15 pb-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#4a4136] uppercase`,children:[(0,k.jsxs)(`span`,{className:`inline-flex items-center gap-1.5`,children:[(0,k.jsx)(`span`,{className:C(`inline-block rounded-[2px] px-1.5 py-0.5 text-[8px] font-extrabold`,r?`bg-[#9e2b0e] text-[#f5f0e6]`:`bg-[#18120c] text-[#f5f0e6]`),children:l}),(0,k.jsx)(`span`,{children:r?`STEREO`:`TYPE II CrO2`})]}),(0,k.jsx)(`span`,{className:`tabular-nums`,children:d})]}),(0,k.jsxs)(`div`,{className:`mt-1.5 min-w-0`,children:[(0,k.jsx)(`p`,{className:`truncate font-mono text-xs font-extrabold tracking-tight text-[#18120c] sm:text-sm`,children:s}),(0,k.jsx)(`p`,{className:`mt-0.5 truncate font-mono text-[11px] font-medium text-[#4a4136]`,children:c})]}),(0,k.jsxs)(`div`,{className:`mt-2 flex h-[3px] w-full overflow-hidden rounded-full bg-[#18120c]/10`,children:[(0,k.jsx)(`span`,{className:`w-1/4 bg-[#9e2b0e]`}),(0,k.jsx)(`span`,{className:`w-1/4 bg-[#f08e3a]`}),(0,k.jsx)(`span`,{className:`w-1/4 bg-[#f4b829]`}),(0,k.jsx)(`span`,{className:`w-1/4 bg-[#41538f]`})]})]}),(0,k.jsxs)(`div`,{className:`audio-deck-cassette-window mx-2 flex min-h-[108px] items-center justify-between px-4 py-3 sm:mx-4 sm:min-h-[126px] sm:px-8`,children:[(0,k.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-x-10 top-1/2 h-[28px] -translate-y-1/2 rounded-[3px] opacity-90 sm:inset-x-16 sm:h-[34px]`,style:{background:`linear-gradient(180deg, #33291f 0%, #17120d 50%, #2a2118 100%)`,boxShadow:`inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 6px rgba(0,0,0,0.8)`}}),(0,k.jsx)(`div`,{className:`relative z-10 flex items-center justify-center rounded-full bg-[#1d1712] p-1 shadow-[0_0_0_5px_rgba(38,30,22,0.85),inset_0_2px_4px_rgba(0,0,0,0.9)]`,children:(0,k.jsx)(R,{isPlaying:n})}),(0,k.jsxs)(`div`,{className:`relative z-10 flex flex-col items-center gap-1 rounded-[4px] bg-[#0b0a08]/90 px-2.5 py-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)]`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-1.5 font-mono text-[8px] font-bold tracking-[0.14em] text-[#a89f91] tabular-nums`,children:[(0,k.jsx)(`span`,{children:`100`}),(0,k.jsx)(`span`,{className:`h-1.5 w-px bg-[#6e675c]`}),(0,k.jsx)(`span`,{children:`50`}),(0,k.jsx)(`span`,{className:`h-1.5 w-px bg-[#6e675c]`}),(0,k.jsx)(`span`,{children:`0`})]}),(0,k.jsx)(`span`,{className:C(`font-mono text-[9px] font-bold tracking-[0.18em] uppercase`,n?r?`text-[#f2674f]`:`text-[#f08e3a]`:`text-[#a89f91]`),children:n?`RUN`:o?`PAUSE`:`STBY`})]}),(0,k.jsx)(`div`,{className:`relative z-10 flex items-center justify-center rounded-full bg-[#1d1712] p-1 shadow-[0_0_0_3px_rgba(38,30,22,0.75),inset_0_2px_4px_rgba(0,0,0,0.9)]`,children:(0,k.jsx)(R,{isPlaying:n})})]}),(0,k.jsx)(`div`,{className:`mx-auto flex w-[76%] items-center justify-center`,children:(0,k.jsxs)(`div`,{"aria-hidden":`true`,className:`audio-deck-cassette-rail flex h-7 w-full items-center justify-between px-6 sm:h-8 sm:px-10`,children:[(0,k.jsx)(`span`,{className:`size-2.5 rounded-full bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.12)]`}),(0,k.jsx)(`span`,{className:`h-2.5 w-5 rounded-[2px] bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.1)]`}),(0,k.jsx)(`span`,{className:`h-2.5 w-5 rounded-[2px] bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.1)]`}),(0,k.jsx)(`span`,{className:`size-2.5 rounded-full bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.12)]`})]})})]})})}),z=(0,O.memo)(function({isPlaying:e}){return(0,k.jsxs)(`span`,{className:C(`inline-flex shrink-0 items-center gap-1 rounded-[2px] bg-[#f08e3a] px-1.5 py-0.5 font-mono text-[9px] font-black tracking-[0.08em] text-[#18120c] uppercase`,e&&`shadow-[0_0_8px_rgba(240,142,58,0.85)]`),children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:C(`size-1.5 rounded-full bg-[#18120c]`,e&&`animate-pulse motion-reduce:animate-none`)}),(0,k.jsx)(`span`,{children:e?`PLAY`:`LOAD`})]})}),ne=(0,O.memo)(function({isLiveStream:e,isPlaying:t,radioStatus:n,onToggle:r}){let i=e&&n===`error`?`Unavailable · Click to retry`:e&&n===`connecting`?`Connecting to stream…`:`192kbps · 24/7 Icecast`;return(0,k.jsx)(`div`,{className:`audio-deck-slot`,children:(0,k.jsx)(`button`,{type:`button`,onClick:r,"aria-pressed":e&&t,className:C(`audio-deck-spine min-h-[48px] cursor-pointer`,e&&`audio-deck-spine-live-active`),children:(0,k.jsxs)(`span`,{className:`audio-deck-spine-radio relative flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5`,children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`h-7 w-[3px] shrink-0 rounded-full bg-[#d4411f]`}),(0,k.jsxs)(`span`,{className:`flex shrink-0 flex-col items-start leading-none`,children:[(0,k.jsx)(`span`,{className:`font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#f2a896] uppercase`,children:`FM 98.4`}),(0,k.jsx)(`span`,{className:`mt-0.5 font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#c7beb0] uppercase`,children:`STEREO`})]}),(0,k.jsxs)(`span`,{className:`min-w-0 flex-1 border-l border-white/15 pl-2`,children:[(0,k.jsx)(`span`,{className:`block truncate font-mono text-xs font-extrabold tracking-[0.06em] text-[#f5f0e6] uppercase leading-tight`,children:v.title}),(0,k.jsx)(`span`,{className:`block truncate font-mono text-[9.5px] font-medium text-[#d4cabd] leading-tight`,children:i})]}),(0,k.jsxs)(`span`,{className:C(`inline-flex shrink-0 items-center gap-1 rounded-[2px] px-1.5 py-0.5 font-mono text-[9px] font-black tracking-[0.08em] uppercase`,e&&t?`bg-[#b52e12] text-[#f5f0e6] shadow-[0_0_8px_rgba(212,65,31,0.75)]`:`border border-[#d4411f]/75 bg-[#2a231e] text-[#f5f0e6]`),children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:C(`size-1.5 rounded-full bg-[#f5f0e6]`,e&&t&&`animate-pulse motion-reduce:animate-none`)}),(0,k.jsx)(`span`,{children:`LIVE`})]})]})})})}),re=(0,O.memo)(function({song:e,index:t,isActive:n,isPlaying:r,onSelect:i}){let a=t%5,o=(t+1).toString().padStart(2,`0`),s=n&&r;return(0,k.jsx)(`div`,{className:`audio-deck-slot`,children:(0,k.jsxs)(`button`,{type:`button`,onClick:()=>i(e),"aria-pressed":s,"data-spine-style":a,className:C(`audio-deck-spine min-h-[46px] cursor-pointer`,n&&`audio-deck-spine-active`),children:[a===0&&(0,k.jsxs)(`span`,{className:`audio-deck-spine-paper-0 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5`,children:[(0,k.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,k.jsx)(`span`,{className:`block truncate font-sans text-[12px] font-black tracking-[0.04em] text-[#8c1d0a] uppercase leading-tight [text-shadow:1px_1px_0_rgba(24,18,12,0.28)]`,children:e.title}),(0,k.jsx)(`span`,{className:`mt-0.5 block truncate font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#241e11] uppercase leading-tight`,children:e.artist})]}),n?(0,k.jsx)(z,{isPlaying:s}):(0,k.jsxs)(`span`,{className:`flex shrink-0 flex-col items-end leading-none`,children:[(0,k.jsxs)(`span`,{className:`font-mono text-[7.5px] font-bold tracking-[0.1em] text-[#2c2516] uppercase tabular-nums`,children:[`AZ-`,o]}),(0,k.jsxs)(`span`,{className:`mt-0.5 font-mono text-[10px] font-black tracking-[0.06em] text-[#18120c] uppercase tabular-nums`,children:[`VOL. `,o]})]})]}),a===1&&(0,k.jsxs)(`span`,{className:`audio-deck-spine-paper-1 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2 py-1.5`,children:[(0,k.jsxs)(`span`,{className:`flex w-[38px] shrink-0 flex-col items-start leading-none`,children:[(0,k.jsxs)(`span`,{className:`font-mono text-[7.5px] font-bold tracking-[0.06em] text-[#453f37] uppercase tabular-nums`,children:[`AZT `,o]}),(0,k.jsx)(`span`,{className:`mt-0.5 border border-[#453f37]/60 px-0.5 font-mono text-[6.5px] font-bold tracking-[0.06em] text-[#453f37] uppercase`,children:`CrO2`})]}),(0,k.jsxs)(`span`,{className:`min-w-0 flex-1 text-center`,children:[(0,k.jsx)(`span`,{className:`block truncate font-sans text-[11.5px] font-black tracking-[0.05em] text-[#b52e12] uppercase leading-tight`,children:e.title}),(0,k.jsx)(`span`,{className:`mt-0.5 block truncate font-mono text-[9px] font-semibold tracking-[0.08em] text-[#332d26] uppercase leading-tight`,children:e.artist})]}),n?(0,k.jsx)(z,{isPlaying:s}):(0,k.jsxs)(`span`,{"aria-hidden":`true`,className:`grid w-[22px] shrink-0 grid-cols-2 place-items-center gap-[3px]`,children:[(0,k.jsx)(`span`,{className:`size-1.5 rounded-full bg-[#231e18]`}),(0,k.jsx)(`span`,{className:`size-1.5 rounded-full bg-[#231e18]`}),(0,k.jsx)(`span`,{className:`size-1.5 rounded-full bg-[#231e18]`}),(0,k.jsx)(`span`,{className:`size-1.5 rounded-full bg-[#231e18]`})]})]}),a===2&&(0,k.jsxs)(`span`,{className:`audio-deck-spine-paper-2 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5`,children:[(0,k.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,k.jsx)(`span`,{className:`block truncate font-serif text-[12px] font-bold tracking-[0.04em] text-[#f7f5ee] uppercase leading-tight`,children:e.title}),(0,k.jsx)(`span`,{className:`mt-0.5 block truncate font-mono text-[9px] font-medium tracking-[0.06em] text-[#e6f4ec] uppercase leading-tight`,children:e.artist})]}),n?(0,k.jsx)(z,{isPlaying:s}):(0,k.jsxs)(`span`,{className:`flex shrink-0 flex-col items-center border border-[#f7f5ee]/85 px-1.5 py-0.5 leading-none`,children:[(0,k.jsx)(`span`,{className:`font-mono text-[8px] font-black tracking-[0.1em] text-[#f7f5ee] uppercase`,children:`AZC`}),(0,k.jsx)(`span`,{className:`mt-0.5 font-mono text-[7.5px] font-bold tracking-[0.08em] text-[#e6f4ec] tabular-nums`,children:o})]})]}),a===3&&(0,k.jsxs)(`span`,{className:`audio-deck-spine-paper-3 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5`,children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`h-6 w-[2px] shrink-0 bg-[#f4ecd8]/75`}),(0,k.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,k.jsx)(`span`,{className:`block truncate font-serif text-[11.5px] font-bold tracking-[0.09em] text-[#f4ecd8] uppercase leading-tight`,children:e.title}),(0,k.jsx)(`span`,{className:`mt-0.5 block truncate font-serif text-[10.5px] italic text-[#e5d5ad] leading-tight`,children:e.artist})]}),n?(0,k.jsx)(z,{isPlaying:s}):(0,k.jsxs)(`span`,{className:`shrink-0 border-l border-[#f4ecd8]/30 pl-1.5 font-mono text-[8px] font-bold tracking-[0.12em] text-[#e5decb] uppercase tabular-nums`,children:[`AZ-`,o]})]}),a===4&&(0,k.jsxs)(`span`,{className:`audio-deck-spine-paper-4 relative flex min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-[2px] px-2.5 py-1.5`,children:[(0,k.jsxs)(`span`,{className:`relative z-10 min-w-0 flex-1`,children:[(0,k.jsx)(`span`,{className:`block truncate font-serif text-[11.5px] font-bold tracking-[0.04em] text-[#18120c] uppercase leading-tight`,children:e.title}),(0,k.jsx)(`span`,{className:`mt-0.5 block truncate font-serif text-[10.5px] italic text-[#3b2b22] leading-tight`,children:e.artist})]}),(0,k.jsxs)(`span`,{"aria-hidden":`true`,className:`pointer-events-none flex h-10 shrink-0 items-stretch gap-1 -skew-x-18 opacity-90`,children:[(0,k.jsx)(`span`,{className:`w-[6px] bg-[#c93818]`}),(0,k.jsx)(`span`,{className:`w-[6px] bg-[#e0a214]`})]}),n?(0,k.jsx)(z,{isPlaying:s}):(0,k.jsxs)(`span`,{className:`relative z-10 shrink-0 font-mono text-[8px] font-extrabold tracking-[0.08em] text-[#18120c] uppercase tabular-nums`,children:[`TC `,o]})]})]})})}),ie=[{label:`Fractals`,options:j.filter(e=>e.category===`Fractal`).map(e=>({id:e.id,name:e.name}))},{label:`EQ & Spectrum`,options:j.filter(e=>e.category===`EQ`).map(e=>({id:e.id,name:e.name}))},{label:`MilkDrop`,options:j.filter(e=>e.category===`MilkDrop`).map(e=>({id:e.id,name:e.name}))},{label:`Orbit`,options:[{id:P,name:`Orbit Rings`}]}],ae=(0,O.memo)(function({canSeek:e,isLive:t,isPlaying:n,progress:r,currentTime:i,duration:a,currentTimeLabel:o,totalTimeLabel:s,onSeek:c}){let l=(0,O.useRef)(null),u=(0,O.useRef)(!1),d=(0,O.useCallback)(t=>{if(!e||!l.current||a<=0)return;let n=l.current.getBoundingClientRect();n.width<=0||c(Math.min(1,Math.max(0,(t-n.left)/n.width))*a)},[e,a,c]),f=t=>{e&&(u.current=!0,t.currentTarget.setPointerCapture(t.pointerId),d(t.clientX))},p=t=>{u.current&&e&&d(t.clientX)},m=e=>{u.current&&(u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId))},h=t=>{if(!e||a<=0)return;let n=null,r=null;switch(t.key){case`ArrowLeft`:case`ArrowDown`:n=-5;break;case`ArrowRight`:case`ArrowUp`:n=5;break;case`PageDown`:n=-15;break;case`PageUp`:n=I;break;case`Home`:r=0;break;case`End`:r=a;break;default:return}t.preventDefault(),c(r===null?Math.min(a,Math.max(0,i+(n??0))):r)},g=t?n?F:0:Math.round(r/100*F);return(0,k.jsxs)(`div`,{className:`flex min-w-0 flex-1 items-center gap-2 lg:flex-[1.6]`,children:[(0,k.jsx)(`span`,{className:`w-9 shrink-0 text-right font-mono text-[10px] font-semibold text-[var(--deck-ink-muted)] tabular-nums`,children:t?n?`ON`:`OFF`:o}),(0,k.jsx)(`div`,{ref:l,role:`slider`,tabIndex:e?0:-1,"aria-label":`Seek track`,"aria-valuemin":0,"aria-valuemax":Math.round(Number.isFinite(a)?a:0),"aria-valuenow":Math.round(Number.isFinite(i)?i:0),"aria-valuetext":t?n?`Live radio stream active`:`Live radio paused`:`${o} of ${s}`,"aria-disabled":!e,onPointerDown:f,onPointerMove:p,onPointerUp:m,onPointerCancel:m,onKeyDown:h,className:C(`audio-deck-well audio-deck-focus flex h-11 min-w-0 flex-1 touch-none items-center gap-[2px] rounded-[6px] px-2 py-2.5 select-none`,e?`cursor-pointer`:`cursor-default opacity-80`),children:Array.from({length:F},(e,n)=>(0,k.jsx)(`span`,{className:C(`h-full flex-1 rounded-[2px] transition-colors duration-100 motion-reduce:transition-none`,n<g?t?`bg-tomato/90`:`bg-[#f08e3a]`:`bg-black/25 dark:bg-white/10`)},n))}),(0,k.jsx)(`span`,{className:C(`w-9 shrink-0 font-mono text-[10px] font-semibold tabular-nums`,t?`text-brand dark:text-tomato`:`text-[var(--deck-ink-muted)]`),children:s})]})}),oe=({tracks:e=[]})=>{let{currentTrack:t,isPlaying:i,playTrack:v,pauseTrack:S,resumeTrack:w,setPlaylist:E,nextTrack:j,prevTrack:M,currentTime:F,duration:I,volume:R,isMuted:z,setVolume:oe,setMuted:se,requestSeek:ce}=x(),[B,V]=(0,O.useState)(`studio`),[H,U]=(0,O.useState)(`tape`),[W,le]=(0,O.useState)(ee),[G,ue]=(0,O.useState)(!1),[K,de]=(0,O.useState)(`idle`),q=(0,O.useRef)(null),J=y(t),fe=W===P,Y=(0,O.useMemo)(()=>!t||J?-1:e.findIndex(e=>e.src===t.id),[t,J,e]),X=Y>=0?L[Y%L.length]??`EX60`:`EX60`,pe=J?`FM 98.4 · LIVE`:t?`TYPE II CrO2 · ${X}`:`DECK READY`;(0,O.useEffect)(()=>g(de),[]),(0,O.useEffect)(()=>{let e=()=>{ue(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]);let me=async()=>{if(q.current){if(document.fullscreenElement)try{await document.exitFullscreen()}catch(e){console.error(`Exit fullscreen error:`,e)}else try{await q.current.requestFullscreen()}catch(e){console.error(`Fullscreen error:`,e)}}},Z=(0,O.useMemo)(()=>e.map(e=>({id:e.src,title:e.title,artist:e.artist,duration:`0:00`,src:e.src})),[e]),Q=e=>!Number.isFinite(e)||e<0?`0:00`:`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`,he=(0,O.useCallback)(e=>{_.resume(),V(`studio`);let n={id:e.src,title:e.title,artist:e.artist,duration:`0:00`,src:e.src};t?.id===e.src&&i?S():t?.id===e.src?w():(E(Z),v(n))},[t?.id,i,S,v,w,E,Z]),ge=(0,O.useCallback)(()=>{V(`studio`),m()},[]),_e=()=>{i&&S(),V(`soundcloud`)},ve=()=>{_.resume(),B===`soundcloud`&&V(`studio`),t?i?S():w():e.length>0&&e[0]&&he(e[0])},$=!J&&Number.isFinite(I)&&I>0,ye=J?i?100:0:$?F/I*100:0,be=J?`LIVE`:$?Q(I):t?.duration||`0:00`,xe=Q(F),Se=J&&K===`connecting`?`Connecting…`:J&&K===`error`?`Reconnect`:J&&i?`ON AIR`:`24/7 LIVE`,Ce=J?K===`connecting`?`TUNING`:K===`error`?`RETRY`:`FM LIVE`:i?`STUDIO · PLAY`:t?`STUDIO · PAUSE`:`STANDBY`,we=z?0:Math.round(R*100),Te=(0,O.useCallback)(e=>{let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`button:not(:disabled)`);if(!n)return;let r=n.getAttribute(`data-deck-unmute`)===`true`;d({muted:!r&&z})},[z]);return(0,k.jsx)(`div`,{ref:q,className:C(`audio-deck w-full transition-all duration-300 motion-reduce:transition-none`,G&&`fixed inset-0 z-50 flex h-dvh w-screen max-w-none flex-col justify-between bg-[#0e0d0b] p-3 sm:p-5`),"data-local-music-player":!0,children:(0,k.jsxs)(`div`,{onClickCapture:Te,className:C(`audio-deck-chassis flex flex-col p-3 sm:p-4`,G&&`h-full flex-1`),children:[(0,k.jsxs)(`div`,{className:`mb-3.5 flex flex-wrap items-center justify-between gap-2.5`,children:[(0,k.jsxs)(`div`,{className:`audio-deck-well inline-flex max-w-full flex-wrap items-center gap-1 rounded-[7px] p-1`,role:`tablist`,"aria-label":`Audio source`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":B===`studio`&&!J,onClick:()=>V(`studio`),className:C(`audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase`,B===`studio`&&!J&&`audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60`),children:[(0,k.jsx)(a,{className:C(`size-3.5`,B===`studio`&&!J&&`text-brand dark:text-[#f08e3a]`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`Studio Deck`}),(0,k.jsxs)(`span`,{className:`text-[var(--deck-ink-muted)] tabular-nums`,children:[`(`,e.length,`)`]})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":B===`studio`&&J,onClick:ge,className:C(`audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase`,B===`studio`&&J&&`audio-deck-key-active ring-1 ring-inset ring-tomato/60`),children:[(0,k.jsx)(`span`,{className:C(`size-2 rounded-full`,J&&i?`animate-pulse bg-tomato shadow-[0_0_6px_rgba(242,103,79,0.85)] motion-reduce:animate-none`:`bg-brand dark:bg-tomato`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`AZ-Radi0`}),(0,k.jsx)(`span`,{className:`hidden text-[var(--deck-ink-muted)] sm:inline`,children:`Live`})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":B===`soundcloud`,onClick:_e,className:C(`audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase`,B===`soundcloud`&&`audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60`),children:[(0,k.jsx)(c,{className:C(`size-3.5`,B===`soundcloud`&&`text-brand dark:text-[#f08e3a]`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`SoundCloud`})]})]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-2`,children:[J&&(0,k.jsxs)(`span`,{className:`audio-deck-lcd inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.1em] uppercase`,children:[(0,k.jsx)(`span`,{className:C(`relative z-10 size-1.5 rounded-full bg-[#18120c]`,i&&`animate-pulse motion-reduce:animate-none`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`relative z-10`,children:Se})]}),(0,k.jsx)(`button`,{type:`button`,onClick:me,className:`audio-deck-key flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase`,"aria-label":G?`Exit fullscreen player`:`Enter fullscreen player`,title:G?`Exit Fullscreen`:`Fullscreen Player`,children:G?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(D,{className:`size-3.5`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`hidden sm:inline`,children:`Exit Full`})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(T,{className:`size-3.5`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`hidden sm:inline`,children:`Full Screen`})]})})]})]}),B===`soundcloud`?(0,k.jsxs)(`div`,{className:C(`audio-deck-well relative flex flex-col gap-3 rounded-[8px] p-3 sm:p-4`,G?`flex-1`:`min-h-[460px]`),children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-2.5 dark:border-white/10`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`font-mono text-xs font-bold tracking-wider text-[var(--deck-ink)] uppercase`,children:`SoundCloud · eprumental`}),(0,k.jsx)(`p`,{className:`text-xs text-[var(--deck-ink-muted)]`,children:`Browse and stream tracks directly from Ehsan's SoundCloud catalog.`})]}),(0,k.jsxs)(`a`,{href:b,target:`_blank`,rel:`noopener noreferrer`,className:`audio-deck-key inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase`,children:[(0,k.jsx)(`span`,{children:`Open Profile`}),(0,k.jsx)(r,{className:`size-3.5`,"aria-hidden":`true`})]})]}),(0,k.jsx)(`div`,{className:`audio-deck-window min-h-[380px] flex-1`,children:(0,k.jsx)(`iframe`,{title:`Ehsan Pourhadi on SoundCloud`,width:`100%`,height:`420`,className:`relative z-10 h-full min-h-[380px] w-full`,allow:`autoplay`,src:h})})]}):(0,k.jsxs)(`div`,{className:C(`flex min-h-0 flex-col gap-3.5 lg:flex-row`,G?`flex-1`:`lg:h-[580px]`),children:[(0,k.jsxs)(`div`,{className:`audio-deck-well relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[8px] p-2.5 sm:p-3`,children:[(0,k.jsxs)(`div`,{className:`relative z-20 mb-2.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-black/10 pb-2.5 dark:border-white/10`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,k.jsxs)(`div`,{className:`audio-deck-well inline-flex items-center gap-1 rounded-[7px] p-1`,role:`tablist`,"aria-label":`Deck bay view`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":H===`tape`,onClick:()=>U(`tape`),className:C(`audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] uppercase`,H===`tape`&&`audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60`),children:[(0,k.jsx)(`span`,{className:C(`size-1.5 rounded-full`,H===`tape`&&i?`animate-pulse bg-[#f08e3a] shadow-[0_0_6px_rgba(240,142,58,0.85)] motion-reduce:animate-none`:H===`tape`?`bg-[#f08e3a]`:`bg-black/25 dark:bg-white/25`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`TAPE`})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":H===`visual`,onClick:()=>U(`visual`),className:C(`audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] uppercase`,H===`visual`&&`audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60`),children:[(0,k.jsx)(`span`,{className:C(`size-1.5 rounded-full`,H===`visual`&&i?`animate-pulse bg-[#f08e3a] shadow-[0_0_6px_rgba(240,142,58,0.85)] motion-reduce:animate-none`:H===`visual`?`bg-[#f08e3a]`:`bg-black/25 dark:bg-white/25`),"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`VISUAL`})]})]}),(0,k.jsx)(`span`,{className:`hidden font-mono text-[10px] font-semibold tracking-wider text-[var(--deck-ink-muted)] uppercase sm:inline`,children:H===`visual`?i?`Reactive`:`Ambient`:i?`Deck Running`:`Deck Standby`})]}),H===`visual`?(0,k.jsxs)(`div`,{className:`flex min-w-0 items-center gap-2`,children:[(0,k.jsx)(`label`,{htmlFor:`visualizer-style-select`,className:`shrink-0 font-mono text-[10px] font-bold tracking-[0.12em] text-[var(--deck-ink-muted)] uppercase`,children:`Style`}),(0,k.jsxs)(`div`,{className:`relative min-w-0`,children:[(0,k.jsx)(`select`,{id:`visualizer-style-select`,value:W,onChange:e=>le(e.target.value),className:`audio-deck-select min-h-[44px] w-full min-w-[160px] py-2 pr-9 pl-3 font-mono text-xs font-semibold sm:w-auto sm:min-w-[210px]`,children:ie.map(e=>(0,k.jsx)(`optgroup`,{label:e.label,children:e.options.map(e=>(0,k.jsx)(`option`,{value:e.id,children:e.name},e.id))},e.label))}),(0,k.jsx)(n,{className:`pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--deck-ink-muted)]`,"aria-hidden":`true`})]})]}):(0,k.jsxs)(`div`,{className:`audio-deck-bias-plate inline-flex min-h-[44px] items-center gap-2 rounded-[6px] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase`,"aria-live":`polite`,children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:C(`size-1.5 shrink-0 rounded-full`,J?`bg-tomato`:t?`bg-[#f08e3a]`:`bg-black/30 dark:bg-white/25`)}),(0,k.jsx)(`span`,{children:pe})]})]}),(0,k.jsx)(`div`,{className:`audio-deck-window relative z-10 flex min-h-[280px] flex-1 sm:min-h-[340px] lg:min-h-0`,children:H===`tape`?(0,k.jsx)(te,{title:t?.title??null,artist:t?.artist??null,isPlaying:i,isLiveStream:J,radioStatus:K,tapeSpec:X}):fe?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(A,{}),(0,k.jsx)(`div`,{className:`pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 justify-center`,children:(0,k.jsx)(`div`,{className:C(`h-24 w-24 rounded-full sm:h-28 sm:w-28`,i&&`animate-spin motion-reduce:animate-none`),style:{animationDuration:`3s`,background:`conic-gradient(from 0deg, hsl(0 0% 8%), hsl(0 0% 15%), hsl(0 0% 8%), hsl(0 0% 12%), hsl(0 0% 8%))`,boxShadow:`0 8px 32px hsl(0 0% 0% / 0.8), inset 0 0 20px hsl(0 0% 0% / 0.5), 0 0 0 4px hsl(0 0% 18%)`},children:(0,k.jsx)(`div`,{className:`flex h-full w-full items-center justify-center rounded-full`,style:{background:`radial-gradient(circle at 30% 30%, hsl(0 0% 25%), hsl(0 0% 10%) 60%, hsl(0 0% 5%))`},children:(0,k.jsx)(`div`,{className:`h-9 w-9 rounded-full sm:h-10 sm:w-10`,style:{background:`linear-gradient(145deg, #f2933f, #cf661d)`,boxShadow:`0 2px 8px rgba(240, 142, 58, 0.45)`},children:(0,k.jsx)(`div`,{className:`flex h-full w-full items-center justify-center rounded-full`,children:(0,k.jsx)(`div`,{className:`h-3 w-3 rounded-full bg-[#18120c]`})})})})})})]}):(0,k.jsx)(N,{presetId:W})})]}),(0,k.jsxs)(`div`,{className:`audio-deck-well flex min-w-0 w-full shrink-0 flex-col overflow-hidden rounded-[8px] lg:w-80 xl:w-96`,children:[(0,k.jsx)(`div`,{className:`border-b border-black/10 px-3.5 py-3 dark:border-white/10`,children:(0,k.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,k.jsx)(a,{className:`size-4 text-brand dark:text-tomato`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`font-mono text-xs font-bold tracking-[0.08em] text-[var(--deck-ink)] uppercase`,children:`Cassette Rack`}),(0,k.jsxs)(`span`,{className:`ml-auto font-mono text-[10px] font-semibold text-[var(--deck-ink-muted)] tabular-nums`,children:[`1 live · `,e.length,` tapes`]})]})}),(0,k.jsxs)(`div`,{className:`audio-deck-rack flex-1 overflow-x-hidden overflow-y-auto py-1`,children:[(0,k.jsx)(ne,{isLiveStream:J,isPlaying:i,radioStatus:K,onToggle:ge}),e.length===0?(0,k.jsx)(`div`,{className:`m-2 rounded-[4px] bg-[#1b1814] p-4 text-center font-mono text-xs text-[#a89f91]`,children:`No local music tracks found`}):e.map((e,n)=>(0,k.jsx)(re,{song:e,index:n,isActive:t?.id===e.src,isPlaying:i,onSelect:he},e.src))]})]})]}),(0,k.jsxs)(`div`,{className:`mt-3.5 flex flex-col gap-3 lg:flex-row lg:items-center`,children:[(0,k.jsxs)(`div`,{className:`audio-deck-lcd flex min-w-0 flex-1 flex-col justify-center rounded-[6px] px-3 py-2`,children:[(0,k.jsxs)(`div`,{className:`relative z-10 flex items-center justify-between gap-2 font-mono text-[9px] font-bold tracking-[0.1em] text-[#18120c] uppercase tabular-nums`,children:[(0,k.jsxs)(`span`,{className:`inline-flex min-w-0 items-center gap-1.5 truncate`,children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:C(`size-1.5 shrink-0 rounded-full`,i?`bg-[#18120c]`:`bg-[#18120c]/35`)}),(0,k.jsx)(`span`,{className:`truncate`,children:Ce})]}),(0,k.jsx)(`span`,{className:`shrink-0`,children:J?`FM 98.4`:`${xe}/${be}`})]}),(0,k.jsx)(`p`,{className:`relative z-10 mt-0.5 truncate font-mono text-xs font-bold leading-tight text-[#18120c]`,children:t?.title||`No track selected`}),(0,k.jsx)(`p`,{className:`relative z-10 truncate font-mono text-[11px] font-normal leading-tight text-[#18120c]`,children:J?K===`connecting`?`Connecting to AZ-Radi0…`:K===`error`?`Stream unavailable. Press Play to retry`:`Absolute Zero 24/7 Live Stream`:t?.artist||`Select a track or tune into AZ-Radi0`})]}),(0,k.jsxs)(`div`,{className:`audio-deck-well flex shrink-0 items-center justify-center gap-1 rounded-[7px] p-1`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:M,disabled:!t||J,"aria-label":`Previous track`,className:`audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] disabled:cursor-not-allowed disabled:opacity-40`,children:(0,k.jsx)(u,{className:`size-4`,"aria-hidden":`true`})}),(0,k.jsxs)(`button`,{type:`button`,onClick:ve,"aria-label":i?`Pause`:`Play`,className:C(`audio-deck-key relative inline-flex h-11 min-w-[54px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] px-3`,i&&`audio-deck-key-active ring-1 ring-inset ring-tomato/55`),children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,className:C(`absolute top-1.5 right-1.5 size-1.5 rounded-full transition-colors motion-reduce:transition-none`,i?J?`bg-tomato shadow-[0_0_5px_rgba(242,103,79,0.9)]`:`bg-[#f08e3a] shadow-[0_0_5px_rgba(240,142,58,0.85)]`:`bg-black/20 dark:bg-white/15`)}),i?(0,k.jsx)(o,{className:`size-4 fill-current`,"aria-hidden":`true`}):(0,k.jsx)(s,{className:`ml-0.5 size-4 fill-current`,"aria-hidden":`true`})]}),(0,k.jsx)(`button`,{type:`button`,onClick:j,disabled:!t||J,"aria-label":`Next track`,className:`audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] disabled:cursor-not-allowed disabled:opacity-40`,children:(0,k.jsx)(l,{className:`size-4`,"aria-hidden":`true`})})]}),(0,k.jsx)(ae,{canSeek:$,isLive:J,isPlaying:i,progress:ye,currentTime:F,duration:I,currentTimeLabel:xe,totalTimeLabel:be,onSeek:ce}),(0,k.jsxs)(`div`,{className:`audio-deck-well flex shrink-0 items-center gap-1.5 rounded-[7px] p-1 lg:w-40`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>se(!z),"aria-label":z?`Unmute`:`Mute`,"aria-pressed":z,"data-deck-unmute":z?`true`:void 0,className:C(`audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px]`,z&&`audio-deck-key-active`),children:z||R===0?(0,k.jsx)(p,{className:`size-4`,"aria-hidden":`true`}):(0,k.jsx)(f,{className:`size-4`,"aria-hidden":`true`})}),(0,k.jsxs)(`div`,{className:`relative flex h-11 min-w-[64px] flex-1 items-center px-1.5`,children:[(0,k.jsx)(`input`,{type:`range`,min:0,max:100,value:we,onChange:e=>{oe(Number(e.target.value)/100),z&&se(!1)},"aria-label":`Volume`,className:`peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0`}),(0,k.jsx)(`div`,{className:`pointer-events-none relative h-2 w-full overflow-hidden rounded-full bg-black/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--deck-focus)] dark:bg-black/60`,children:(0,k.jsx)(`div`,{className:`absolute inset-y-0 left-0 rounded-full bg-[#f08e3a]`,style:{width:`${we}%`}})})]})]})]})]})})};export{oe as default};