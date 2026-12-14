import { useEffect, useRef } from "react";

export interface FrostPaneOverlayProps {
	className?: string;
	maxDpr?: number;
	frostIntensity?: number;
	/** Approximate seconds for a fully melted edge patch to refreeze. */
	refreezeSeconds?: number;
}

const MELT_GRID_W = 96;
const MELT_GRID_H = 64;

const VERTEX_SHADER_SOURCE = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
	vUv = aPosition * 0.5 + 0.5;
	gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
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
`;

function compileShader(
	gl: WebGLRenderingContext,
	type: number,
	source: string
): WebGLShader | null {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		gl.deleteShader(shader);
		return null;
	}
	return shader;
}

export function FrostPaneOverlay({
	className = "",
	maxDpr = 1.5,
	frostIntensity = 1,
	refreezeSeconds = 3.5,
}: FrostPaneOverlayProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const gl = canvas.getContext("webgl", {
			alpha: true,
			antialias: false,
			depth: false,
			stencil: false,
			premultipliedAlpha: true,
			powerPreference: "high-performance",
		});

		if (!gl) return;

		const clampedDprCap = Math.max(1, Math.min(1.5, maxDpr));
		const clampedIntensity = Math.max(0.2, Math.min(1.2, frostIntensity));
		const clampedRefreezeSec = Math.max(2.0, Math.min(6.0, refreezeSeconds));

		const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
		const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
		if (!vertexShader || !fragmentShader) {
			if (vertexShader) gl.deleteShader(vertexShader);
			if (fragmentShader) gl.deleteShader(fragmentShader);
			return;
		}

		const program = gl.createProgram();
		if (!program) {
			gl.deleteShader(vertexShader);
			gl.deleteShader(fragmentShader);
			return;
		}

		gl.attachShader(program, vertexShader);
		gl.attachShader(program, fragmentShader);
		gl.linkProgram(program);

		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			gl.deleteShader(vertexShader);
			gl.deleteShader(fragmentShader);
			return;
		}

		const quadBuffer = gl.createBuffer();
		const meltTexture = gl.createTexture();
		if (!quadBuffer || !meltTexture) {
			if (quadBuffer) gl.deleteBuffer(quadBuffer);
			if (meltTexture) gl.deleteTexture(meltTexture);
			gl.deleteProgram(program);
			gl.deleteShader(vertexShader);
			gl.deleteShader(fragmentShader);
			return;
		}

		gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
			gl.STATIC_DRAW
		);

		const cellCount = MELT_GRID_W * MELT_GRID_H;
		const meltField = new Float32Array(cellCount);
		const meltBytes = new Uint8Array(cellCount);

		gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, meltTexture);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texImage2D(
			gl.TEXTURE_2D,
			0,
			gl.LUMINANCE,
			MELT_GRID_W,
			MELT_GRID_H,
			0,
			gl.LUMINANCE,
			gl.UNSIGNED_BYTE,
			meltBytes
		);

		const aPosition = gl.getAttribLocation(program, "aPosition");
		const uResolution = gl.getUniformLocation(program, "uResolution");
		const uTime = gl.getUniformLocation(program, "uTime");
		const uIntensity = gl.getUniformLocation(program, "uIntensity");
		const uMeltMap = gl.getUniformLocation(program, "uMeltMap");

		gl.useProgram(program);
		gl.enableVertexAttribArray(aPosition);
		gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
		gl.uniform1i(uMeltMap, 0);
		gl.clearColor(0, 0, 0, 0);

		let width = 0;
		let height = 0;
		let dpr = 1;
		let rafId: number | null = null;
		let isDestroyed = false;
		let isContextLost = false;
		let lastTime = 0;
		let elapsed = 1.4;
		let hasActiveMelt = false;
		let textureDirty = false;

		let prevPointerX: number | null = null;
		let prevPointerY: number | null = null;

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reducedMotion = motionQuery.matches;

		const depositMeltBrush = (nx: number, ny: number, strength: number) => {
			// Only warm the outer frosted rim so the clear center never accumulates trails
			const edgeX = Math.abs(nx - 0.5) * 2;
			const edgeY = Math.abs(ny - 0.5) * 2;
			if (Math.max(edgeX, edgeY) < 0.44) return;

			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			const radiusY = 0.145;
			const radiusX = radiusY / Math.max(0.6, aspect);
			const invRx = 1 / radiusX;
			const invRy = 1 / radiusY;

			const minGx = Math.max(0, Math.floor((nx - radiusX * 1.45) * (MELT_GRID_W - 1)));
			const maxGx = Math.min(MELT_GRID_W - 1, Math.ceil((nx + radiusX * 1.45) * (MELT_GRID_W - 1)));
			const minGy = Math.max(0, Math.floor((ny - radiusY * 1.45) * (MELT_GRID_H - 1)));
			const maxGy = Math.min(MELT_GRID_H - 1, Math.ceil((ny + radiusY * 1.45) * (MELT_GRID_H - 1)));

			for (let gy = minGy; gy <= maxGy; gy++) {
				const uvY = gy / (MELT_GRID_H - 1);
				const dy = (uvY - ny) * invRy;
				const dy2 = dy * dy;
				const rowOffset = gy * MELT_GRID_W;

				for (let gx = minGx; gx <= maxGx; gx++) {
					const uvX = gx / (MELT_GRID_W - 1);
					const dx = (uvX - nx) * invRx;
					const d2 = dx * dx + dy2;
					if (d2 >= 2.1) continue;

					// Smooth Gaussian warmth brush (feathered edges, zero hard circle)
					const warmth = Math.exp(-d2 * 1.65) * strength;
					const idx = rowOffset + gx;
					const nextVal = Math.min(1, (meltField[idx] ?? 0) + warmth);
					if (nextVal > (meltField[idx] ?? 0)) {
						meltField[idx] = nextVal;
						hasActiveMelt = true;
						textureDirty = true;
					}
				}
			}
		};

		const stepRefreeze = (dt: number) => {
			if (!hasActiveMelt) return;

			// Smoothly refreeze melted patches back over ~refreezeSeconds (~3.5s)
			const linearDecay = dt / clampedRefreezeSec;
			const expFactor = Math.exp(-dt * 0.24);
			let anyRemaining = false;

			for (let i = 0; i < cellCount; i++) {
				const v = meltField[i] ?? 0;
				if (v <= 0) {
					meltBytes[i] = 0;
					continue;
				}
				const next = v * expFactor - linearDecay * 0.65;
				if (next <= 0.004) {
					meltField[i] = 0;
					meltBytes[i] = 0;
				} else {
					meltField[i] = next;
					meltBytes[i] = Math.min(255, Math.round(next * 255));
					anyRemaining = true;
				}
			}

			hasActiveMelt = anyRemaining;
			textureDirty = true;
		};

		const uploadMeltTexture = () => {
			if (!textureDirty || isContextLost) return;
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, meltTexture);
			gl.texSubImage2D(
				gl.TEXTURE_2D,
				0,
				0,
				0,
				MELT_GRID_W,
				MELT_GRID_H,
				gl.LUMINANCE,
				gl.UNSIGNED_BYTE,
				meltBytes
			);
			textureDirty = false;
		};

		const renderFrame = (timeSec: number) => {
			if (isDestroyed || isContextLost || width === 0 || height === 0) return;

			uploadMeltTexture();

			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.useProgram(program);

			gl.uniform2f(uResolution, canvas.width, canvas.height);
			gl.uniform1f(uTime, timeSec);
			gl.uniform1f(uIntensity, clampedIntensity);

			gl.drawArrays(gl.TRIANGLES, 0, 6);
		};

		const stopLoop = () => {
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
		};

		const tick = (now: number) => {
			if (isDestroyed || isContextLost || reducedMotion || document.hidden) {
				rafId = null;
				return;
			}

			if (lastTime === 0) lastTime = now;
			const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
			lastTime = now;
			elapsed += dt;

			stepRefreeze(dt);
			renderFrame(elapsed);
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = () => {
			if (isDestroyed || isContextLost || document.hidden) return;
			if (reducedMotion) {
				stopLoop();
				meltField.fill(0);
				meltBytes.fill(0);
				hasActiveMelt = false;
				textureDirty = true;
				renderFrame(1.4);
				return;
			}
			if (rafId === null) {
				lastTime = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			const nextW = Math.max(1, Math.round(rect.width));
			const nextH = Math.max(1, Math.round(rect.height));
			const nextDpr = Math.min(window.devicePixelRatio || 1, clampedDprCap);

			if (nextW === width && nextH === height && nextDpr === dpr) return;

			width = nextW;
			height = nextH;
			dpr = nextDpr;

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			renderFrame(elapsed);
		};

		const handlePointerMove = (event: PointerEvent) => {
			if (reducedMotion || width <= 0 || height <= 0) return;
			const nx = Math.max(0, Math.min(1, event.clientX / width));
			const ny = Math.max(0, Math.min(1, 1 - event.clientY / height));

			if (prevPointerX === null || prevPointerY === null) {
				depositMeltBrush(nx, ny, 0.72);
			} else {
				const dx = nx - prevPointerX;
				const dy = ny - prevPointerY;
				const dist = Math.hypot(dx, dy);
				const steps = Math.max(1, Math.min(8, Math.ceil(dist / 0.025)));
				const perStepStrength = steps > 1 ? 0.56 : 0.68;
				for (let s = 1; s <= steps; s++) {
					const t = s / steps;
					depositMeltBrush(prevPointerX + dx * t, prevPointerY + dy * t, perStepStrength);
				}
			}

			prevPointerX = nx;
			prevPointerY = ny;
		};

		const handlePointerLeave = () => {
			prevPointerX = null;
			prevPointerY = null;
		};

		const handleMouseOut = (event: MouseEvent) => {
			if (event.relatedTarget === null) {
				prevPointerX = null;
				prevPointerY = null;
			}
		};

		const handleVisibilityChange = () => {
			if (document.hidden) {
				prevPointerX = null;
				prevPointerY = null;
				stopLoop();
			} else {
				startLoop();
			}
		};

		const handleMotionChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
			startLoop();
		};

		const handleContextLost = (event: Event) => {
			event.preventDefault();
			isContextLost = true;
			stopLoop();
		};

		const handleContextRestored = () => {
			isContextLost = false;
			textureDirty = true;
			resize();
			startLoop();
		};

		const resizeObserver = new ResizeObserver(() => {
			resize();
		});
		resizeObserver.observe(canvas);

		const cleanup = () => {
			if (isDestroyed) return;
			isDestroyed = true;
			stopLoop();
			resizeObserver.disconnect();
			window.removeEventListener("pointermove", handlePointerMove);
			window.removeEventListener("pointerleave", handlePointerLeave);
			window.removeEventListener("mouseout", handleMouseOut);
			window.removeEventListener("blur", handlePointerLeave);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			motionQuery.removeEventListener("change", handleMotionChange);
			canvas.removeEventListener("webglcontextlost", handleContextLost);
			canvas.removeEventListener("webglcontextrestored", handleContextRestored);
			document.removeEventListener("astro:before-swap", cleanup);

			if (!isContextLost) {
				gl.bindTexture(gl.TEXTURE_2D, null);
				gl.deleteTexture(meltTexture);
				gl.bindBuffer(gl.ARRAY_BUFFER, null);
				gl.deleteBuffer(quadBuffer);
				gl.deleteProgram(program);
				gl.deleteShader(vertexShader);
				gl.deleteShader(fragmentShader);
			}
		};

		window.addEventListener("pointermove", handlePointerMove, { passive: true });
		window.addEventListener("pointerleave", handlePointerLeave);
		window.addEventListener("mouseout", handleMouseOut);
		window.addEventListener("blur", handlePointerLeave);
		document.addEventListener("visibilitychange", handleVisibilityChange);
		motionQuery.addEventListener("change", handleMotionChange);
		canvas.addEventListener("webglcontextlost", handleContextLost);
		canvas.addEventListener("webglcontextrestored", handleContextRestored);
		document.addEventListener("astro:before-swap", cleanup);

		resize();
		startLoop();

		return cleanup;
	}, [maxDpr, frostIntensity, refreezeSeconds]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className={`pointer-events-none fixed inset-0 z-20 h-full w-full bg-transparent ${className}`.trim()}
		/>
	);
}

export default FrostPaneOverlay;
