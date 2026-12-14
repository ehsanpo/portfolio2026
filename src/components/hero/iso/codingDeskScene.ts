// Free-view 3D orthographic Canvas renderer for the homepage Coding Desk hero.
// Warm Paper & Cream studio desk (Color 1) with 360-deg yaw & clamped pitch orbit.

export interface CodingDeskController {
	setActive: (active: boolean) => void;
	destroy: () => void;
}

type Vec3 = readonly [number, number, number];
type Vec2 = readonly [number, number];

interface BoxColors {
	top: string;
	front: string;
	back: string;
	right: string;
	left: string;
	stroke: string;
	lineWidth?: number;
}

interface ResolvedTokens {
	ink: string;
	paper: string;
	cream: string;
	creamMuted: string;
	cubanSand: string;
	tomato: string;
	mustard: string;
	mint: string;
	cobalt: string;
	niagara: string;
	blush: string;
	foamGreen: string;
}

interface DeskTheme {
	stroke: string;
	plate: BoxColors;
	plateDetail: string;
	leg: BoxColors;
	foot: BoxColors;
	desk: BoxColors;
	matFill: string;
	matDash: string;
	wire: string;
	wireReturn: string;
	wirePulse: string;
	server: BoxColors;
	serverBay: string;
	serverVent: string;
	ledPowerOn: string;
	ledPowerOff: string;
	ledActOn: string;
	ledActOff: string;
	riser: BoxColors;
	monitorCase: BoxColors;
	screenBg: string;
	screenBar: string;
	screenCard: string;
	screenCardStroke: string;
	screenLine: string;
	screenTrack: string;
	screenDot: string;
	screenTitle: string;
	screenText: string;
	screenTextDim: string;
	screenAccent: string;
	screenAccentAlt: string;
	screenWarn: string;
	keyboard: BoxColors;
	kbWell: string;
	keycap: string;
	keycapEsc: string;
	keycapEnter: string;
	mouse: BoxColors;
	mouseWheel: string;
	potWall: string;
	potTop: string;
	potSoil: string;
	leaf: string;
	leafAlt: string;
	coaster: BoxColors;
	mugWall: string;
	mugTop: string;
	mugCoffee: string;
	steam: string;
	duckBody: string;
	duckWing: string;
	duckBeak: string;
	duckEye: string;
	duckGlint: string;
	speakerPad: BoxColors;
	speakerCab: BoxColors;
	speakerBaffle: string;
	speakerPort: string;
	speakerSurround: string;
	speakerCone: string;
	speakerDustCap: string;
	speakerTweeterRing: string;
	speakerTweeterDome: string;
	speakerLed: string;
	speakerBackDetail: string;
}

interface CameraState {
	yaw: number;
	pitch: number;
	cosY: number;
	sinY: number;
	cosP: number;
	sinP: number;
	viewDir: Vec3;
	scale: number;
	cx: number;
	cy: number;
}

interface DrawItem {
	layer: number;
	depth: number;
	draw: (ctx: CanvasRenderingContext2D) => void;
}

interface HitRegion {
	id: "ide" | "server" | "duck" | "mug";
	cx: number;
	cy: number;
	r: number;
}

const DEFAULT_YAW = Math.PI / 4;
const DEFAULT_PITCH = 0.44;
const MIN_PITCH = 0.18;
const MAX_PITCH = 1.24;

// Scene world constants (centered around WORLD_CENTER during projection)
const PW = 300;
const PD = 260;
const PLZ = 7;

const DESK_X = 35;
const DESK_Y = 50;
const DESK_W = 230;
const DESK_D = 145;
const DESK_Z = 64;
const DESK_H = 7;
const DESK_TOP_Z = DESK_Z + DESK_H;

const POLE_X = DESK_X + DESK_W / 2;
const POLE_Y = DESK_Y + 26;

const WORLD_CX = PW / 2;
const WORLD_CY = PD / 2;
const WORLD_CZ = 72;

function clamp(v: number, min: number, max: number): number {
	return v < min ? min : v > max ? max : v;
}

function dot3(a: Vec3, b: Vec3): number {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function resolveStyleGuideTokens(host: HTMLElement): ResolvedTokens {
	const probe = document.createElement("span");
	probe.style.position = "absolute";
	probe.style.width = "0";
	probe.style.height = "0";
	probe.style.pointerEvents = "none";
	probe.style.visibility = "hidden";
	host.appendChild(probe);

	const read = (expr: string, fallback: string): string => {
		probe.style.color = "";
		probe.style.color = expr;
		const resolved = window.getComputedStyle(probe).color;
		return resolved || fallback;
	};

	const tokens: ResolvedTokens = {
		ink: read("var(--ink)", "#231e16"),
		paper: read("var(--paper)", "#f2efe7"),
		cream: read("var(--cream)", "#efe6d5"),
		creamMuted: read("var(--cream-muted)", "#e3d7c1"),
		cubanSand: read("var(--cuban-sand)", "#c7b293"),
		tomato: read("var(--tomato)", "#f16043"),
		mustard: read("var(--mustard)", "#f4b829"),
		mint: read("var(--mint)", "#93d3b0"),
		cobalt: read("var(--cobalt)", "#85d1d8"),
		niagara: read("var(--niagara)", "#6086a3"),
		blush: read("var(--blush)", "#f3a6bb"),
		foamGreen: read("var(--foam-green)", "#b5d69c"),
	};

	probe.remove();
	return tokens;
}

function buildTheme(t: ResolvedTokens): DeskTheme {
	return {
		stroke: t.ink,
		plate: {
			top: t.paper,
			front: t.creamMuted,
			back: t.cubanSand,
			right: t.cubanSand,
			left: t.creamMuted,
			stroke: t.ink,
		},
		plateDetail: t.niagara,
		leg: {
			top: t.niagara,
			front: t.ink,
			back: t.ink,
			right: t.ink,
			left: t.niagara,
			stroke: t.ink,
		},
		foot: {
			top: t.ink,
			front: t.ink,
			back: t.ink,
			right: t.ink,
			left: t.ink,
			stroke: t.ink,
		},
		desk: {
			top: t.cream,
			front: t.creamMuted,
			back: t.cubanSand,
			right: t.cubanSand,
			left: t.creamMuted,
			stroke: t.ink,
		},
		matFill: t.niagara,
		matDash: t.paper,
		wire: t.ink,
		wireReturn: t.niagara,
		wirePulse: t.mustard,
		server: {
			top: t.niagara,
			front: t.niagara,
			back: t.ink,
			right: t.ink,
			left: t.niagara,
			stroke: t.ink,
		},
		serverBay: t.ink,
		serverVent: t.cubanSand,
		ledPowerOn: t.mint,
		ledPowerOff: t.niagara,
		ledActOn: t.mustard,
		ledActOff: t.cubanSand,
		riser: {
			top: t.niagara,
			front: t.ink,
			back: t.ink,
			right: t.ink,
			left: t.niagara,
			stroke: t.ink,
		},
		monitorCase: {
			top: t.niagara,
			front: t.ink,
			back: t.niagara,
			right: t.ink,
			left: t.ink,
			stroke: t.ink,
		},
		screenBg: t.ink,
		screenBar: t.niagara,
		screenCard: t.ink,
		screenCardStroke: t.niagara,
		screenLine: t.niagara,
		screenTrack: t.niagara,
		screenDot: t.cream,
		screenTitle: t.paper,
		screenText: t.mint,
		screenTextDim: t.creamMuted,
		screenAccent: t.mustard,
		screenAccentAlt: t.cobalt,
		screenWarn: t.blush,
		keyboard: {
			top: t.paper,
			front: t.creamMuted,
			back: t.cubanSand,
			right: t.cubanSand,
			left: t.creamMuted,
			stroke: t.ink,
		},
		kbWell: t.ink,
		keycap: t.cream,
		keycapEsc: t.tomato,
		keycapEnter: t.mustard,
		mouse: {
			top: t.paper,
			front: t.creamMuted,
			back: t.cubanSand,
			right: t.cubanSand,
			left: t.creamMuted,
			stroke: t.ink,
		},
		mouseWheel: t.mustard,
		potWall: t.blush,
		potTop: t.cream,
		potSoil: t.ink,
		leaf: t.mint,
		leafAlt: t.foamGreen,
		coaster: {
			top: t.blush,
			front: t.blush,
			back: t.blush,
			right: t.blush,
			left: t.blush,
			stroke: t.ink,
		},
		mugWall: t.paper,
		mugTop: t.cream,
		mugCoffee: t.ink,
		steam: t.paper,
		duckBody: t.mustard,
		duckWing: t.cream,
		duckBeak: t.tomato,
		duckEye: t.ink,
		duckGlint: t.paper,
		speakerPad: {
			top: t.ink,
			front: t.ink,
			back: t.ink,
			right: t.ink,
			left: t.ink,
			stroke: t.ink,
		},
		speakerCab: {
			top: t.niagara,
			front: t.ink,
			back: t.niagara,
			right: t.ink,
			left: t.niagara,
			stroke: t.ink,
		},
		speakerBaffle: t.ink,
		speakerPort: t.niagara,
		speakerSurround: t.cubanSand,
		speakerCone: t.mustard,
		speakerDustCap: t.ink,
		speakerTweeterRing: t.paper,
		speakerTweeterDome: t.cobalt,
		speakerLed: t.mint,
		speakerBackDetail: t.paper,
	};
}

function makeCamera(yaw: number, pitch: number, width: number, height: number): CameraState {
	const cosY = Math.cos(yaw);
	const sinY = Math.sin(yaw);
	const cosP = Math.cos(pitch);
	const sinP = Math.sin(pitch);
	const scale = Math.min(width / 485, height / 415);
	return {
		yaw,
		pitch,
		cosY,
		sinY,
		cosP,
		sinP,
		viewDir: [sinY * cosP, cosY * cosP, sinP],
		scale,
		cx: width / 2,
		cy: height * 0.465,
	};
}

function projectPoint(cam: CameraState, p: Vec3): Vec2 {
	const x = p[0] - WORLD_CX;
	const y = p[1] - WORLD_CY;
	const z = p[2] - WORLD_CZ;
	const x1 = x * cam.cosY - y * cam.sinY;
	const y1 = x * cam.sinY + y * cam.cosY;
	const sx = cam.cx + x1 * cam.scale;
	const sy = cam.cy + (-z * cam.cosP + y1 * cam.sinP) * cam.scale;
	return [sx, sy];
}

function pointDepth(cam: CameraState, p: Vec3): number {
	return (
		(p[0] - WORLD_CX) * cam.viewDir[0] +
		(p[1] - WORLD_CY) * cam.viewDir[1] +
		(p[2] - WORLD_CZ) * cam.viewDir[2]
	);
}

function applyFaceTransform(
	ctx: CanvasRenderingContext2D,
	cam: CameraState,
	origin: Vec3,
	uVec: Vec3,
	vVec: Vec3,
): void {
	const [ox, oy] = projectPoint(cam, origin);
	const [ux, uy] = projectPoint(cam, [
		origin[0] + uVec[0],
		origin[1] + uVec[1],
		origin[2] + uVec[2],
	]);
	const [vx, vy] = projectPoint(cam, [
		origin[0] + vVec[0],
		origin[1] + vVec[1],
		origin[2] + vVec[2],
	]);
	ctx.transform(ux - ox, uy - oy, vx - ox, vy - oy, ox, oy);
}

function drawPoly(
	ctx: CanvasRenderingContext2D,
	cam: CameraState,
	pts: readonly Vec3[],
	fill: string | null,
	stroke: string | null,
	lineWidth = 1.2,
): void {
	if (pts.length < 3) return;
	ctx.beginPath();
	for (let i = 0; i < pts.length; i++) {
		const [sx, sy] = projectPoint(cam, pts[i]!);
		if (i === 0) ctx.moveTo(sx, sy);
		else ctx.lineTo(sx, sy);
	}
	ctx.closePath();
	if (fill) {
		ctx.fillStyle = fill;
		ctx.fill();
	}
	if (stroke) {
		ctx.strokeStyle = stroke;
		ctx.lineWidth = lineWidth;
		ctx.lineJoin = "round";
		ctx.stroke();
	}
}

function drawPolyline(
	ctx: CanvasRenderingContext2D,
	cam: CameraState,
	pts: readonly Vec3[],
	stroke: string,
	lineWidth = 1.25,
	dash?: readonly number[],
	dashOffset = 0,
): void {
	if (pts.length < 2) return;
	ctx.save();
	ctx.beginPath();
	for (let i = 0; i < pts.length; i++) {
		const [sx, sy] = projectPoint(cam, pts[i]!);
		if (i === 0) ctx.moveTo(sx, sy);
		else ctx.lineTo(sx, sy);
	}
	ctx.strokeStyle = stroke;
	ctx.lineWidth = lineWidth;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	if (dash) {
		ctx.setLineDash([...dash]);
		ctx.lineDashOffset = dashOffset;
	}
	ctx.stroke();
	ctx.restore();
}

interface OrientedFaceCallbacks {
	top?: (ctx: CanvasRenderingContext2D) => void;
	front?: (ctx: CanvasRenderingContext2D) => void;
	back?: (ctx: CanvasRenderingContext2D) => void;
	right?: (ctx: CanvasRenderingContext2D) => void;
	left?: (ctx: CanvasRenderingContext2D) => void;
}

function pushOrientedBox(
	items: DrawItem[],
	cam: CameraState,
	layer: number,
	cx: number,
	cy: number,
	z: number,
	w: number,
	d: number,
	h: number,
	rotZ: number,
	colors: BoxColors,
	decals?: OrientedFaceCallbacks,
	depthBias = 0,
): void {
	const cosR = Math.cos(rotZ);
	const sinR = Math.sin(rotZ);
	const hw = w / 2;
	const hd = d / 2;

	const toWorld = (lx: number, ly: number, lz: number): Vec3 => [
		cx + lx * cosR - ly * sinR,
		cy + lx * sinR + ly * cosR,
		z + lz,
	];

	const uAxis: Vec3 = [cosR, sinR, 0];
	const vAxis: Vec3 = [-sinR, cosR, 0];
	const zDown: Vec3 = [0, 0, -1];

	const faces: Array<{
		normal: Vec3;
		pts: readonly Vec3[];
		fill: string;
		origin: Vec3;
		u: Vec3;
		v: Vec3;
		decal?: (ctx: CanvasRenderingContext2D) => void;
	}> = [
		{
			normal: [0, 0, 1],
			pts: [
				toWorld(-hw, -hd, h),
				toWorld(hw, -hd, h),
				toWorld(hw, hd, h),
				toWorld(-hw, hd, h),
			],
			fill: colors.top,
			origin: toWorld(-hw, -hd, h),
			u: uAxis,
			v: vAxis,
			decal: decals?.top,
		},
		{
			normal: [-sinR, cosR, 0],
			pts: [
				toWorld(-hw, hd, h),
				toWorld(hw, hd, h),
				toWorld(hw, hd, 0),
				toWorld(-hw, hd, 0),
			],
			fill: colors.front,
			origin: toWorld(-hw, hd, h),
			u: uAxis,
			v: zDown,
			decal: decals?.front,
		},
		{
			normal: [sinR, -cosR, 0],
			pts: [
				toWorld(hw, -hd, h),
				toWorld(-hw, -hd, h),
				toWorld(-hw, -hd, 0),
				toWorld(hw, -hd, 0),
			],
			fill: colors.back,
			origin: toWorld(hw, -hd, h),
			u: [-cosR, -sinR, 0],
			v: zDown,
			decal: decals?.back,
		},
		{
			normal: [cosR, sinR, 0],
			pts: [
				toWorld(hw, hd, h),
				toWorld(hw, -hd, h),
				toWorld(hw, -hd, 0),
				toWorld(hw, hd, 0),
			],
			fill: colors.right,
			origin: toWorld(hw, hd, h),
			u: [sinR, -cosR, 0],
			v: zDown,
			decal: decals?.right,
		},
		{
			normal: [-cosR, -sinR, 0],
			pts: [
				toWorld(-hw, -hd, h),
				toWorld(-hw, hd, h),
				toWorld(-hw, hd, 0),
				toWorld(-hw, -hd, 0),
			],
			fill: colors.left,
			origin: toWorld(-hw, -hd, h),
			u: vAxis,
			v: zDown,
			decal: decals?.left,
		},
	];

	const centerDepth = pointDepth(cam, [cx, cy, z + h / 2]) + depthBias;
	const lw = colors.lineWidth ?? 1.2;

	items.push({
		layer,
		depth: centerDepth,
		draw(ctx) {
			for (const f of faces) {
				if (dot3(f.normal, cam.viewDir) <= 0.001) continue;
				drawPoly(ctx, cam, f.pts, f.fill, colors.stroke, lw);
				if (f.decal) {
					ctx.save();
					applyFaceTransform(ctx, cam, f.origin, f.u, f.v);
					f.decal(ctx);
					ctx.restore();
				}
			}
		},
	});
}

function pushBox(
	items: DrawItem[],
	cam: CameraState,
	layer: number,
	x: number,
	y: number,
	z: number,
	w: number,
	d: number,
	h: number,
	colors: BoxColors,
	decals?: OrientedFaceCallbacks,
	depthBias = 0,
): void {
	pushOrientedBox(items, cam, layer, x + w / 2, y + d / 2, z, w, d, h, 0, colors, decals, depthBias);
}

function pushCylinder(
	items: DrawItem[],
	cam: CameraState,
	layer: number,
	cx: number,
	cy: number,
	z: number,
	r: number,
	h: number,
	wallFill: string,
	topFill: string,
	stroke: string,
	topDecal?: (ctx: CanvasRenderingContext2D) => void,
): void {
	const segs = 16;
	const depth = pointDepth(cam, [cx, cy, z + h / 2]);

	items.push({
		layer,
		depth,
		draw(ctx) {
			const topRing: Vec3[] = [];
			const botRing: Vec3[] = [];
			for (let i = 0; i < segs; i++) {
				const a = (i / segs) * Math.PI * 2;
				const px = cx + Math.cos(a) * r;
				const py = cy + Math.sin(a) * r;
				topRing.push([px, py, z + h]);
				botRing.push([px, py, z]);
			}

			const visibleQuads: Array<{ depth: number; pts: readonly Vec3[] }> = [];
			for (let i = 0; i < segs; i++) {
				const next = (i + 1) % segs;
				const midA = ((i + 0.5) / segs) * Math.PI * 2;
				const normal: Vec3 = [Math.cos(midA), Math.sin(midA), 0];
				if (dot3(normal, cam.viewDir) <= 0.001) continue;
				const midPt: Vec3 = [cx + Math.cos(midA) * r, cy + Math.sin(midA) * r, z + h / 2];
				visibleQuads.push({
					depth: pointDepth(cam, midPt),
					pts: [topRing[i]!, topRing[next]!, botRing[next]!, botRing[i]!],
				});
			}
			visibleQuads.sort((a, b) => a.depth - b.depth);

			for (const q of visibleQuads) {
				drawPoly(ctx, cam, q.pts, wallFill, wallFill, 0.7);
			}

			if (visibleQuads.length > 0) {
				const projTop = topRing.map((p) => projectPoint(cam, p));
				const projBot = botRing.map((p) => projectPoint(cam, p));
				let minIdx = 0;
				let maxIdx = 0;
				for (let i = 1; i < segs; i++) {
					if (projTop[i]![0] < projTop[minIdx]![0]) minIdx = i;
					if (projTop[i]![0] > projTop[maxIdx]![0]) maxIdx = i;
				}
				ctx.save();
				ctx.strokeStyle = stroke;
				ctx.lineWidth = 1.2;
				ctx.beginPath();
				ctx.moveTo(projTop[minIdx]![0], projTop[minIdx]![1]);
				ctx.lineTo(projBot[minIdx]![0], projBot[minIdx]![1]);
				ctx.moveTo(projTop[maxIdx]![0], projTop[maxIdx]![1]);
				ctx.lineTo(projBot[maxIdx]![0], projBot[maxIdx]![1]);
				ctx.stroke();

				ctx.beginPath();
				let started = false;
				for (let i = 0; i <= segs; i++) {
					const idx = i % segs;
					const a = (idx / segs) * Math.PI * 2;
					if (dot3([Math.cos(a), Math.sin(a), 0], cam.viewDir) >= 0) {
						const [bx, by] = projBot[idx]!;
						if (!started) {
							ctx.moveTo(bx, by);
							started = true;
						} else {
							ctx.lineTo(bx, by);
						}
					} else {
						started = false;
					}
				}
				ctx.stroke();
				ctx.restore();
			}

			if (dot3([0, 0, 1], cam.viewDir) > 0.001) {
				drawPoly(ctx, cam, topRing, topFill, stroke, 1.2);
				if (topDecal) {
					ctx.save();
					applyFaceTransform(ctx, cam, [cx, cy, z + h], [1, 0, 0], [0, 1, 0]);
					topDecal(ctx);
					ctx.restore();
				}
			}
		},
	});
}

function drawRoundedRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	w: number,
	h: number,
	r: number,
): void {
	const radius = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.lineTo(x + w - radius, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
	ctx.lineTo(x + w, y + h - radius);
	ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
	ctx.lineTo(x + radius, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
	ctx.lineTo(x, y + radius);
	ctx.quadraticCurveTo(x, y, x + radius, y);
	ctx.closePath();
}

function pushStudioSpeaker(
	items: DrawItem[],
	cam: CameraState,
	cx: number,
	cy: number,
	rotZ: number,
	theme: DeskTheme,
	wooferPulse: number,
): void {
	const padH = 3;
	const cabW = 22;
	const cabD = 22;
	const cabH = 34;

	pushOrientedBox(items, cam, 3, cx, cy, DESK_TOP_Z, cabW + 2, cabD + 2, padH, rotZ, theme.speakerPad, undefined, -1);

	pushOrientedBox(
		items,
		cam,
		3,
		cx,
		cy,
		DESK_TOP_Z + padH,
		cabW,
		cabD,
		cabH,
		rotZ,
		theme.speakerCab,
		{
			front(ctx) {
				ctx.fillStyle = theme.speakerBaffle;
				ctx.strokeStyle = theme.stroke;
				ctx.lineWidth = 0.85;
				drawRoundedRect(ctx, 1.8, 1.8, cabW - 3.6, cabH - 3.6, 1.2);
				ctx.fill();
				ctx.stroke();

				ctx.beginPath();
				ctx.arc(cabW - 4.4, 4.4, 1.05, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerLed;
				ctx.fill();

				const twY = 9.8;
				ctx.beginPath();
				ctx.arc(cabW / 2, twY, 4.1, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerTweeterRing;
				ctx.fill();
				ctx.strokeStyle = theme.stroke;
				ctx.lineWidth = 0.7;
				ctx.stroke();

				ctx.beginPath();
				ctx.arc(cabW / 2, twY, 2.0, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerTweeterDome;
				ctx.fill();

				const wfY = 21.8;
				const coneR = 6.2 + wooferPulse * 0.25;
				ctx.beginPath();
				ctx.arc(cabW / 2, wfY, 7.2, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerSurround;
				ctx.fill();
				ctx.strokeStyle = theme.stroke;
				ctx.lineWidth = 0.8;
				ctx.stroke();

				ctx.beginPath();
				ctx.arc(cabW / 2, wfY, coneR, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerCone;
				ctx.fill();
				ctx.strokeStyle = theme.stroke;
				ctx.lineWidth = 0.7;
				ctx.stroke();

				ctx.beginPath();
				ctx.arc(cabW / 2, wfY, 2.3, 0, Math.PI * 2);
				ctx.fillStyle = theme.speakerDustCap;
				ctx.fill();

				ctx.fillStyle = theme.speakerPort;
				drawRoundedRect(ctx, 4.5, cabH - 4.4, cabW - 9, 1.9, 0.8);
				ctx.fill();
			},
			back(ctx) {
				ctx.strokeStyle = theme.speakerBackDetail;
				ctx.lineWidth = 0.75;
				for (let x = 4; x <= cabW - 4; x += 2.6) {
					ctx.beginPath();
					ctx.moveTo(x, 4);
					ctx.lineTo(x, 18);
					ctx.stroke();
				}
				ctx.beginPath();
				ctx.arc(7.5, 24.5, 2.2, 0, Math.PI * 2);
				ctx.arc(14.5, 24.5, 2.2, 0, Math.PI * 2);
				ctx.stroke();
				ctx.fillStyle = theme.speakerLed;
				ctx.fillRect(cabW / 2 - 2.5, 28.5, 5, 2);
			},
		},
	);
}

function pushRubberDuck(
	items: DrawItem[],
	cam: CameraState,
	cx: number,
	cy: number,
	baseZ: number,
	theme: DeskTheme,
	jumpOffset: number,
): void {
	const z = baseZ + jumpOffset;
	const facing = -0.35;
	const cosF = Math.cos(facing);
	const sinF = Math.sin(facing);

	const localToWorld = (lx: number, ly: number, lz: number): Vec3 => [
		cx + lx * cosF - ly * sinF,
		cy + lx * sinF + ly * cosF,
		z + lz,
	];

	const duckDepth = pointDepth(cam, [cx, cy, z + 7]);

	items.push({
		layer: 3,
		depth: duckDepth,
		draw(ctx) {
			interface DuckPart {
				depth: number;
				render: () => void;
			}
			const parts: DuckPart[] = [];

			const addSpherePart = (
				lx: number,
				ly: number,
				lz: number,
				rx: number,
				ry: number,
				fill: string,
				strokeColor: string | null,
				lw = 1.15,
			) => {
				const wp = localToWorld(lx, ly, lz);
				const [sx, sy] = projectPoint(cam, wp);
				parts.push({
					depth: pointDepth(cam, wp),
					render() {
						ctx.beginPath();
						ctx.ellipse(sx, sy, rx * cam.scale, ry * cam.scale, 0, 0, Math.PI * 2);
						ctx.fillStyle = fill;
						ctx.fill();
						if (strokeColor) {
							ctx.strokeStyle = strokeColor;
							ctx.lineWidth = lw;
							ctx.stroke();
						}
					},
				});
			};

			const tailTip = localToWorld(0, -8.5, 6.2);
			const tailL = localToWorld(-3.2, -3.8, 3.2);
			const tailR = localToWorld(3.2, -3.8, 3.2);
			const tailB = localToWorld(0, -5.8, 2.0);
			parts.push({
				depth: pointDepth(cam, localToWorld(0, -6.2, 4.2)),
				render() {
					drawPoly(ctx, cam, [tailTip, tailL, tailB, tailR], theme.duckBody, theme.stroke, 1.1);
				},
			});

			addSpherePart(0, -1.6, 4.3, 5.4, 4.2, theme.duckBody, theme.stroke, 1.2);
			addSpherePart(0, 1.4, 4.5, 5.1, 4.2, theme.duckBody, theme.stroke, 1.2);
			addSpherePart(-4.4, -0.3, 4.8, 2.2, 1.5, theme.duckWing, theme.stroke, 0.9);
			addSpherePart(4.4, -0.3, 4.8, 2.2, 1.5, theme.duckWing, theme.stroke, 0.9);
			addSpherePart(0, 3.2, 10.2, 4.2, 4.0, theme.duckBody, theme.stroke, 1.2);

			const beakBaseL = localToWorld(-2.0, 6.4, 9.8);
			const beakBaseR = localToWorld(2.0, 6.4, 9.8);
			const beakTip = localToWorld(0, 10.2, 9.3);
			const beakTop = localToWorld(0, 7.0, 10.8);
			parts.push({
				depth: pointDepth(cam, localToWorld(0, 8.2, 9.7)),
				render() {
					drawPoly(ctx, cam, [beakBaseL, beakTip, beakBaseR, beakTop], theme.duckBeak, theme.stroke, 1.05);
				},
			});

			for (const side of [-1, 1] as const) {
				const eyePos = localToWorld(side * 2.5, 5.9, 11.4);
				const eyeNormal: Vec3 = [
					side * 0.62 * cosF - 0.78 * sinF,
					side * 0.62 * sinF + 0.78 * cosF,
					0.15,
				];
				if (dot3(eyeNormal, cam.viewDir) > 0.08) {
					const [ex, ey] = projectPoint(cam, eyePos);
					parts.push({
						depth: pointDepth(cam, eyePos) + 0.8,
						render() {
							ctx.beginPath();
							ctx.arc(ex, ey, 1.05 * cam.scale, 0, Math.PI * 2);
							ctx.fillStyle = theme.duckEye;
							ctx.fill();
							ctx.beginPath();
							ctx.arc(ex - 0.3 * cam.scale, ey - 0.3 * cam.scale, 0.35 * cam.scale, 0, Math.PI * 2);
							ctx.fillStyle = theme.duckGlint;
							ctx.fill();
						},
					});
				}
			}

			parts.sort((a, b) => a.depth - b.depth);
			for (const part of parts) part.render();
		},
	});
}

export function mountCodingDeskScene(canvas: HTMLCanvasElement): CodingDeskController {
	const ctx = canvas.getContext("2d");
	if (!ctx) {
		return {
			setActive() {},
			destroy() {},
		};
	}

	let tokens = resolveStyleGuideTokens(canvas.parentElement ?? document.documentElement);
	let theme = buildTheme(tokens);

	const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
	let isActive = true;
	let isVisible = true;
	let isTabVisible = !document.hidden;
	let rafId: number | null = null;
	let lastFrame = 0;

	let yaw = DEFAULT_YAW;
	let pitch = DEFAULT_PITCH;
	let velYaw = 0;
	let velPitch = 0;
	let dragging = false;
	let pointerId: number | null = null;
	let lastX = 0;
	let lastY = 0;
	let dragMoved = 0;

	let serverPower = true;
	let radarDeg = 0;
	let packetOffset = 0;
	let compileProgress = -1;
	let duckBounce = 0;
	let steamBoost = 0;
	let animTime = 0;

	let cssW = 520;
	let cssH = 420;
	let hitRegions: HitRegion[] = [];

	const resizeCanvas = () => {
		const rect = canvas.getBoundingClientRect();
		cssW = Math.max(260, Math.round(rect.width || 520));
		cssH = Math.max(240, Math.round(rect.height || 420));
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const targetW = Math.round(cssW * dpr);
		const targetH = Math.round(cssH * dpr);
		if (canvas.width !== targetW || canvas.height !== targetH) {
			canvas.width = targetW;
			canvas.height = targetH;
		}
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};

	const renderFrame = () => {
		ctx.clearRect(0, 0, cssW, cssH);
		const cam = makeCamera(yaw, pitch, cssW, cssH);
		const items: DrawItem[] = [];
		const nextHits: HitRegion[] = [];

		// Layer 0: Ground plate with recessed inner frame & corner screws
		pushBox(items, cam, 0, 0, 0, 0, PW, PD, PLZ, theme.plate, {
			top(c) {
				c.strokeStyle = theme.plateDetail;
				c.lineWidth = 0.9;
				drawRoundedRect(c, 10, 10, PW - 20, PD - 20, 4);
				c.stroke();
				const screws: readonly Vec2[] = [
					[18, 18],
					[PW - 18, 18],
					[18, PD - 18],
					[PW - 18, PD - 18],
				];
				for (const [sx, sy] of screws) {
					c.beginPath();
					c.arc(sx, sy, 3.2, 0, Math.PI * 2);
					c.stroke();
				}
			},
		});

		// Layer 1: Desk cantilever legs, leveling feet & stretcher crossbar
		const legThick = 8;
		pushBox(items, cam, 1, DESK_X + 8, DESK_Y + 10, PLZ, legThick + 8, DESK_D - 20, 3, theme.foot);
		pushBox(items, cam, 1, DESK_X + 12, DESK_Y + 14, PLZ + 3, legThick, DESK_D - 28, DESK_Z - PLZ - 3, theme.leg);
		pushBox(items, cam, 1, DESK_X + 20, DESK_Y + DESK_D / 2 - 4, DESK_Z - 24, DESK_W - 40, 8, 8, theme.leg);
		pushBox(items, cam, 1, DESK_X + DESK_W - 16 - legThick, DESK_Y + 10, PLZ, legThick + 8, DESK_D - 20, 3, theme.foot);
		pushBox(items, cam, 1, DESK_X + DESK_W - 12 - legThick, DESK_Y + 14, PLZ + 3, legThick, DESK_D - 28, DESK_Z - PLZ - 3, theme.leg);

		// Layer 2: Desk slab + stitched desk mat + coiled keyboard cable
		const matX = 30;
		const matY = 24;
		const matW = DESK_W - 60;
		const matD = DESK_D - 36;
		const kbX = DESK_X + 61;
		const kbY = DESK_Y + 84;
		const kbW = 82;
		const kbD = 32;

		pushBox(items, cam, 2, DESK_X, DESK_Y, DESK_Z, DESK_W, DESK_D, DESK_H, theme.desk, {
			top(c) {
				c.fillStyle = theme.matFill;
				c.strokeStyle = theme.stroke;
				c.lineWidth = 1;
				drawRoundedRect(c, matX, matY, matW, matD, 4);
				c.fill();
				c.stroke();

				c.save();
				c.strokeStyle = theme.matDash;
				c.lineWidth = 0.85;
				c.setLineDash([2.5, 2.5]);
				drawRoundedRect(c, matX + 3, matY + 3, matW - 6, matD - 6, 3);
				c.stroke();
				c.restore();

				c.beginPath();
				const startX = kbX - DESK_X + kbW / 2;
				const startY = kbY - DESK_Y;
				const endX = 56;
				const endY = 44;
				for (let i = 0; i <= 24; i++) {
					const t = i / 24;
					const px = startX + (endX - startX) * t;
					const py = startY + (endY - startY) * t + Math.sin(t * Math.PI * 6) * 2.2;
					if (i === 0) c.moveTo(px, py);
					else c.lineTo(px, py);
				}
				c.strokeStyle = theme.wireReturn;
				c.lineWidth = 1.1;
				c.stroke();
			},
		});

		// Ethernet conduit from server to monitor riser
		const srvX = DESK_X + 6;
		const srvY = DESK_Y + 6;
		const srvW = 32;
		const srvD = 32;
		const srvUnitH = 11;
		const conduitPts: readonly Vec3[] = [
			[srvX + srvW / 2, srvY + 4, DESK_TOP_Z + 10],
			[srvX + srvW / 2, DESK_Y + 4, DESK_TOP_Z + 1.5],
			[DESK_X + 68, DESK_Y + 4, DESK_TOP_Z + 1.5],
			[DESK_X + 114, DESK_Y + 6, DESK_TOP_Z + 1.5],
			[POLE_X, POLE_Y - 2, DESK_TOP_Z + 6],
		];
		items.push({
			layer: 2.5,
			depth: pointDepth(cam, [DESK_X + 80, DESK_Y + 5, DESK_TOP_Z + 2]),
			draw(c) {
				drawPolyline(c, cam, conduitPts, theme.wire, 1.35);
				if (serverPower) {
					drawPolyline(c, cam, conduitPts, theme.wirePulse, 2.2, [10, 34], packetOffset);
				}
			},
		});

		// Layer 3: Objects on the desk
		// 3-Node Homelab Server Cluster
		const blinkBucket = Math.floor(animTime / 0.48);
		pushBox(items, cam, 3, srvX, srvY, DESK_TOP_Z, srvW, srvD, srvUnitH * 3 + 4, theme.server, {
			front(c) {
				for (let u = 0; u < 3; u++) {
					const bayY = 2 + u * srvUnitH;
					c.fillStyle = theme.serverBay;
					c.strokeStyle = theme.stroke;
					c.lineWidth = 0.7;
					drawRoundedRect(c, 2.5, bayY, srvW - 5, srvUnitH - 2.4, 1);
					c.fill();
					c.stroke();

					c.strokeStyle = theme.serverVent;
					c.lineWidth = 0.75;
					c.beginPath();
					c.moveTo(5, bayY + 3);
					c.lineTo(srvW - 14, bayY + 3);
					c.moveTo(5, bayY + 5.6);
					c.lineTo(srvW - 14, bayY + 5.6);
					c.stroke();

					c.beginPath();
					c.arc(srvW - 9.5, bayY + 4.3, 1.35, 0, Math.PI * 2);
					c.fillStyle = serverPower ? theme.ledPowerOn : theme.ledPowerOff;
					c.fill();

					const actOn = serverPower && (blinkBucket + u * 2) % 3 === 0;
					c.beginPath();
					c.arc(srvW - 5.5, bayY + 4.3, 1.15, 0, Math.PI * 2);
					c.fillStyle = actOn ? theme.ledActOn : theme.ledActOff;
					c.fill();
				}
			},
			back(c) {
				c.strokeStyle = theme.serverVent;
				c.lineWidth = 0.7;
				for (let u = 0; u < 3; u++) {
					const by = 3 + u * srvUnitH;
					c.strokeRect(4, by, srvW - 8, srvUnitH - 4);
				}
			},
		});
		const [srvHx, srvHy] = projectPoint(cam, [srvX + srvW / 2, srvY + srvD / 2, DESK_TOP_Z + 18]);
		nextHits.push({ id: "server", cx: srvHx, cy: srvHy, r: 22 * cam.scale });

		// Dual monitor riser clamp, twin poles & crossbar
		pushBox(items, cam, 3, POLE_X - 16, POLE_Y - 6, DESK_TOP_Z, 32, 14, 6, theme.riser);
		pushBox(items, cam, 3, POLE_X - 11, POLE_Y - 1, DESK_TOP_Z + 6, 5, 5, 44, theme.riser);
		pushBox(items, cam, 3, POLE_X + 6, POLE_Y - 1, DESK_TOP_Z + 6, 5, 5, 44, theme.riser);
		pushBox(items, cam, 3, POLE_X - 58, POLE_Y + 1, DESK_TOP_Z + 38, 116, 4.5, 4.5, theme.riser);

		const drawMonitorBack = (w: number, h: number) => (c: CanvasRenderingContext2D) => {
			c.strokeStyle = theme.stroke;
			c.lineWidth = 0.8;
			c.strokeRect(w / 2 - 7, h / 2 - 7, 14, 14);
			for (let i = -12; i <= 12; i += 4) {
				c.beginPath();
				c.moveTo(w / 2 + i, 5);
				c.lineTo(w / 2 + i, 11);
				c.stroke();
			}
		};

		// Left Portrait Monitor (Git DAG & Telemetry)
		const leftW = 42;
		const leftH = 52;
		const monBaseZ = DESK_TOP_Z + 20;
		pushOrientedBox(
			items,
			cam,
			3,
			POLE_X - 66,
			DESK_Y + 42,
			monBaseZ,
			leftW,
			3.8,
			leftH,
			0.14,
			theme.monitorCase,
			{
				front(c) {
					c.fillStyle = theme.screenBg;
					c.fillRect(1.2, 1.2, leftW - 2.4, leftH - 2.4);
					c.fillStyle = theme.screenBar;
					c.fillRect(1.2, 1.2, leftW - 2.4, 6.5);

					c.font = '700 3.6px "GeistMono", ui-monospace, monospace';
					c.fillStyle = theme.screenTitle;
					c.fillText("GIT DAG", 3.5, 5.6);

					c.strokeStyle = theme.screenLine;
					c.lineWidth = 0.8;
					c.beginPath();
					c.moveTo(6.5, 12.5);
					c.lineTo(6.5, 30.5);
					c.stroke();

					const nodes: readonly [number, string, boolean][] = [
						[12.5, "e89c1 HEAD", true],
						[18.5, "4b10f desk", false],
						[24.5, "77a2d dsp", false],
						[30.5, "19c08 core", false],
					];
					c.font = '500 3.0px "GeistMono", ui-monospace, monospace';
					for (const [ny, label, head] of nodes) {
						c.beginPath();
						c.arc(6.5, ny, head ? 1.6 : 1.2, 0, Math.PI * 2);
						c.fillStyle = head ? theme.screenAccent : theme.screenDot;
						c.fill();
						c.fillStyle = head ? theme.screenText : theme.screenTextDim;
						c.fillText(label, 10.5, ny + 1);
					}

					c.fillStyle = theme.screenCard;
					c.strokeStyle = theme.screenCardStroke;
					c.lineWidth = 0.65;
					c.fillRect(3, 35.5, leftW - 6, 13.5);
					c.strokeRect(3, 35.5, leftW - 6, 13.5);

					c.fillStyle = theme.screenText;
					c.fillText("CPU", 5, 40.6);
					c.fillStyle = theme.screenTrack;
					c.fillRect(15, 38.4, 21, 2.2);
					c.fillStyle = theme.screenAccent;
					c.fillRect(15, 38.4, 10, 2.2);

					c.fillStyle = theme.screenText;
					c.fillText("RAM", 5, 46.2);
					c.fillStyle = theme.screenTrack;
					c.fillRect(15, 44.0, 21, 2.2);
					c.fillStyle = theme.screenAccentAlt;
					c.fillRect(15, 44.0, 15.5, 2.2);
				},
				back: drawMonitorBack(leftW, leftH),
			},
		);

		// Center Panoramic IDE Monitor
		const centerW = 82;
		const centerH = 54;
		pushOrientedBox(
			items,
			cam,
			3,
			POLE_X,
			DESK_Y + 38,
			monBaseZ,
			centerW,
			4,
			centerH,
			0,
			theme.monitorCase,
			{
				front(c) {
					c.fillStyle = theme.screenBg;
					c.fillRect(1.2, 1.2, centerW - 2.4, centerH - 2.4);
					c.fillStyle = theme.screenBar;
					c.fillRect(1.2, 1.2, centerW - 2.4, 7);

					const dots = [theme.screenWarn, theme.screenAccent, theme.screenText];
					for (let i = 0; i < 3; i++) {
						c.beginPath();
						c.arc(4.8 + i * 3.6, 4.7, 1.1, 0, Math.PI * 2);
						c.fillStyle = dots[i]!;
						c.fill();
					}
					c.font = '700 3.5px "GeistMono", ui-monospace, monospace';
					c.fillStyle = theme.screenTitle;
					c.fillText("main.rs", 17, 5.8);
					c.fillStyle = theme.screenTextDim;
					c.fillText("desk.ts", 38, 5.8);

					const codeLines = [
						"01 fn render_desk() {",
						"02   let rig = Studio::new();",
						"03   rig.mount_monitors();",
						"04   rig.sync_nodes(3);",
						"05   rig.duck.listen();",
						"06   rig.ship_clean()",
						"07 }",
					];
					c.font = '500 3.1px "GeistMono", ui-monospace, monospace';
					codeLines.forEach((line, idx) => {
						c.fillStyle =
							idx === 2
								? theme.screenText
								: idx === 4
									? theme.screenAccent
									: idx === 5
										? theme.screenAccentAlt
										: theme.screenTextDim;
						c.fillText(line, 3.8, 13.8 + idx * 4.8);
					});

					if (reducedMotionQuery.matches || blinkBucket % 2 === 0) {
						c.fillStyle = theme.screenAccent;
						c.fillRect(51, 34.8, 2.2, 3.8);
					}

					for (let m = 0; m < 9; m++) {
						const mw = 4 + ((m * 5) % 6);
						c.fillStyle = m % 3 === 0 ? theme.screenAccent : theme.screenTrack;
						c.fillRect(70, 10.5 + m * 3.6, mw, 1.7);
					}

					c.fillStyle = theme.screenBar;
					c.fillRect(1.2, centerH - 7.2, centerW - 2.4, 6);
					c.font = '700 3.3px "GeistMono", ui-monospace, monospace';
					c.fillStyle = theme.screenTitle;
					c.fillText(compileProgress >= 0 ? "BUILDING..." : "NORMAL · RUST · OK", 3.8, centerH - 3.0);

					if (compileProgress >= 0) {
						c.fillStyle = theme.screenAccent;
						c.fillRect(1.2, centerH - 8.8, (centerW - 2.4) * clamp(compileProgress, 0, 1), 1.6);
					}
				},
				back: drawMonitorBack(centerW, centerH),
			},
		);
		const [ideHx, ideHy] = projectPoint(cam, [POLE_X, DESK_Y + 38, monBaseZ + centerH / 2]);
		nextHits.push({ id: "ide", cx: ideHx, cy: ideHy, r: 34 * cam.scale });

		// Right Monitor (Tests & Live Radar)
		const rightW = 42;
		const rightH = 52;
		pushOrientedBox(
			items,
			cam,
			3,
			POLE_X + 66,
			DESK_Y + 42,
			monBaseZ,
			rightW,
			3.8,
			rightH,
			-0.14,
			theme.monitorCase,
			{
				front(c) {
					c.fillStyle = theme.screenBg;
					c.fillRect(1.2, 1.2, rightW - 2.4, rightH - 2.4);
					c.fillStyle = theme.screenBar;
					c.fillRect(1.2, 1.2, rightW - 2.4, 6.5);

					c.font = '700 3.5px "GeistMono", ui-monospace, monospace';
					c.fillStyle = theme.screenTitle;
					c.fillText("TESTS 24/24", 3.5, 5.6);

					c.font = '500 3.1px "GeistMono", ui-monospace, monospace';
					c.fillStyle = theme.screenText;
					c.fillText("[OK] iso_3d", 3.8, 13.5);
					c.fillText("[OK] dsp_bus", 3.8, 19.0);
					c.fillText("[OK] a11y_aa", 3.8, 24.5);

					const rx = rightW / 2;
					const ry = 38.5;
					c.strokeStyle = theme.screenLine;
					c.lineWidth = 0.7;
					c.beginPath();
					c.arc(rx, ry, 9.5, 0, Math.PI * 2);
					c.stroke();
					c.beginPath();
					c.arc(rx, ry, 5, 0, Math.PI * 2);
					c.stroke();
					c.beginPath();
					c.moveTo(rx - 9.5, ry);
					c.lineTo(rx + 9.5, ry);
					c.moveTo(rx, ry - 9.5);
					c.lineTo(rx, ry + 9.5);
					c.stroke();

					const rad = (radarDeg * Math.PI) / 180;
					c.strokeStyle = theme.screenAccent;
					c.lineWidth = 1.1;
					c.beginPath();
					c.moveTo(rx, ry);
					c.lineTo(rx + Math.cos(rad) * 8.8, ry + Math.sin(rad) * 8.8);
					c.stroke();

					c.fillStyle = theme.screenAccentAlt;
					c.beginPath();
					c.arc(rx + Math.cos(rad - 0.5) * 5.2, ry + Math.sin(rad - 0.5) * 5.2, 1.25, 0, Math.PI * 2);
					c.fill();
				},
				back: drawMonitorBack(rightW, rightH),
			},
		);

		// Studio Monitor Speakers (flanking left & right, angled slightly inward)
		const wooferPulse = reducedMotionQuery.matches ? 0 : Math.sin(animTime * 4.5) * 0.5 + 0.5;
		pushStudioSpeaker(items, cam, DESK_X + 16, DESK_Y + 74, 0.32, theme, wooferPulse);
		pushStudioSpeaker(items, cam, DESK_X + DESK_W - 16, DESK_Y + 74, -0.32, theme, wooferPulse);

		// Succulent in geometric pot
		const potX = DESK_X + DESK_W - 18;
		const potY = DESK_Y + 20;
		pushCylinder(items, cam, 3, potX, potY, DESK_TOP_Z, 6, 10, theme.potWall, theme.potTop, theme.stroke, (c) => {
			c.beginPath();
			c.arc(0, 0, 4.6, 0, Math.PI * 2);
			c.fillStyle = theme.potSoil;
			c.fill();
		});
		items.push({
			layer: 3,
			depth: pointDepth(cam, [potX, potY, DESK_TOP_Z + 12]) + 1.5,
			draw(c) {
				const [cx0, cy0] = projectPoint(cam, [potX, potY, DESK_TOP_Z + 10.5]);
				for (let i = 0; i < 6; i++) {
					const a = (i / 6) * Math.PI * 2;
					const [lx, ly] = projectPoint(cam, [
						potX + Math.cos(a) * 4.4,
						potY + Math.sin(a) * 4.4,
						DESK_TOP_Z + 13.5,
					]);
					c.beginPath();
					c.moveTo(cx0, cy0);
					c.quadraticCurveTo((cx0 + lx) / 2, (cy0 + ly) / 2 - 4 * cam.scale, lx, ly);
					c.quadraticCurveTo((cx0 + lx) / 2, (cy0 + ly) / 2 + 2.2 * cam.scale, cx0, cy0);
					c.closePath();
					c.fillStyle = i % 2 === 0 ? theme.leaf : theme.leafAlt;
					c.fill();
					c.strokeStyle = theme.stroke;
					c.lineWidth = 0.9;
					c.stroke();
				}
			},
		});

		// 65% Mechanical Keyboard
		const kbH = 5;
		pushBox(items, cam, 3, kbX, kbY, DESK_TOP_Z, kbW, kbD, kbH, theme.keyboard, {
			top(c) {
				c.fillStyle = theme.kbWell;
				drawRoundedRect(c, 2.5, 2.5, kbW - 5, kbD - 5, 1.4);
				c.fill();

				const rows = 4;
				const cols = 12;
				const kw = (kbW - 9) / cols;
				const kd = (kbD - 8) / rows;
				c.strokeStyle = theme.stroke;
				c.lineWidth = 0.45;
				for (let r = 0; r < rows; r++) {
					for (let col = 0; col < cols; col++) {
						if (r === rows - 1 && col >= 3 && col <= 8) continue;
						const fill =
							r === 0 && col === 0
								? theme.keycapEsc
								: r === 2 && col === cols - 1
									? theme.keycapEnter
									: theme.keycap;
						c.fillStyle = fill;
						c.fillRect(4.5 + col * kw + 0.5, 4 + r * kd + 0.5, kw - 1.1, kd - 1.1);
						c.strokeRect(4.5 + col * kw + 0.5, 4 + r * kd + 0.5, kw - 1.1, kd - 1.1);
					}
				}
				c.fillStyle = theme.keycap;
				c.fillRect(4.5 + 3 * kw + 0.5, 4 + (rows - 1) * kd + 0.5, 6 * kw - 1.1, kd - 1.1);
				c.strokeRect(4.5 + 3 * kw + 0.5, 4 + (rows - 1) * kd + 0.5, 6 * kw - 1.1, kd - 1.1);
			},
		});

		// Ergonomic Mouse
		const mX = DESK_X + 152;
		const mY = DESK_Y + 90;
		pushBox(items, cam, 3, mX, mY, DESK_TOP_Z, 14, 21, 5.5, theme.mouse, {
			top(c) {
				c.fillStyle = theme.mouseWheel;
				c.strokeStyle = theme.stroke;
				c.lineWidth = 0.6;
				drawRoundedRect(c, 5.5, 3, 3, 6.2, 1);
				c.fill();
				c.stroke();
			},
		});

		// Yellow Rubber Duck Toy
		const duckX = DESK_X + 186;
		const duckY = DESK_Y + 106;
		const jumpOffset = duckBounce > 0 ? Math.sin(duckBounce * Math.PI) * 9 : 0;
		pushRubberDuck(items, cam, duckX, duckY, DESK_TOP_Z, theme, jumpOffset);
		const [duckHx, duckHy] = projectPoint(cam, [duckX, duckY, DESK_TOP_Z + 8]);
		nextHits.push({ id: "duck", cx: duckHx, cy: duckHy, r: 16 * cam.scale });

		// Steaming Espresso Mug on Coaster
		const mugX = DESK_X + 40;
		const mugY = DESK_Y + 108;
		pushBox(items, cam, 3, mugX - 7, mugY - 7, DESK_TOP_Z, 14, 14, 1.5, theme.coaster, undefined, -1.5);
		pushCylinder(items, cam, 3, mugX, mugY, DESK_TOP_Z + 1.5, 4.6, 9, theme.mugWall, theme.mugTop, theme.stroke, (c) => {
			c.beginPath();
			c.arc(0, 0, 3.5, 0, Math.PI * 2);
			c.fillStyle = theme.mugCoffee;
			c.fill();
		});
		items.push({
			layer: 3,
			depth: pointDepth(cam, [mugX + 4.8, mugY, DESK_TOP_Z + 6]) + 1.2,
			draw(c) {
				const [hx, hy] = projectPoint(cam, [mugX + 4.8, mugY, DESK_TOP_Z + 6]);
				c.save();
				c.strokeStyle = theme.stroke;
				c.lineWidth = 1.4;
				c.beginPath();
				c.moveTo(hx - 1, hy - 2.6 * cam.scale);
				c.bezierCurveTo(
					hx + 4 * cam.scale,
					hy - 2.6 * cam.scale,
					hx + 4 * cam.scale,
					hy + 2.6 * cam.scale,
					hx - 1,
					hy + 2.6 * cam.scale,
				);
				c.stroke();

				const [sx, sy] = projectPoint(cam, [mugX, mugY, DESK_TOP_Z + 11.5]);
				c.strokeStyle = theme.steam;
				c.lineWidth = 1.15;
				c.lineCap = "round";
				for (let i = 0; i < 3; i++) {
					const offset = (i - 1) * 3 * cam.scale;
					const phase = reducedMotionQuery.matches ? i * 1.4 : animTime * 2.2 + i * 2.1;
					const dy = reducedMotionQuery.matches ? 0 : -((phase % 2.4) * 1.8) * cam.scale;
					const dx = reducedMotionQuery.matches ? 0 : Math.sin(phase * 1.6) * 1.2 * cam.scale;
					c.globalAlpha = clamp(0.32 + Math.sin(phase) * 0.2 + steamBoost * 0.38, 0.15, 0.9);
					c.beginPath();
					c.moveTo(sx + offset + dx, sy + dy);
					c.quadraticCurveTo(
						sx + offset + dx + (i === 1 ? 2.5 : -2.5) * cam.scale,
						sy + dy - 5.5 * cam.scale,
						sx + offset + dx,
						sy + dy - 11 * cam.scale,
					);
					c.stroke();
				}
				c.restore();
			},
		});
		const [mugHx, mugHy] = projectPoint(cam, [mugX, mugY, DESK_TOP_Z + 6]);
		nextHits.push({ id: "mug", cx: mugHx, cy: mugHy, r: 14 * cam.scale });

		// Strict vertical layer first, then back-to-front along camera view vector
		items.sort((a, b) => (a.layer !== b.layer ? a.layer - b.layer : a.depth - b.depth));
		for (const item of items) {
			item.draw(ctx);
		}
		hitRegions = nextHits;
	};

	const stopLoop = () => {
		if (rafId !== null) {
			window.cancelAnimationFrame(rafId);
			rafId = null;
		}
	};

	const needsLoop = (): boolean => {
		if (!isActive || !isVisible || !isTabVisible) return false;
		if (!reducedMotionQuery.matches) return true;
		return dragging;
	};

	const tick = (now: number) => {
		rafId = null;
		if (!isActive || !isVisible || !isTabVisible) return;

		const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
		lastFrame = now;

		if (!reducedMotionQuery.matches) {
			animTime += dt;
			radarDeg = (radarDeg + dt * 68) % 360;
			if (serverPower) {
				packetOffset -= dt * 28;
				if (packetOffset < -44) packetOffset = 0;
			}
			if (steamBoost > 0) steamBoost = Math.max(0, steamBoost - dt * 1.4);
			if (duckBounce > 0) duckBounce = Math.max(0, duckBounce - dt * 2.6);
			if (compileProgress >= 0) {
				compileProgress += dt * 0.85;
				if (compileProgress >= 1) compileProgress = -1;
			}

			if (!dragging && (Math.abs(velYaw) > 0.0002 || Math.abs(velPitch) > 0.0002)) {
				yaw += velYaw * dt;
				pitch = clamp(pitch + velPitch * dt, MIN_PITCH, MAX_PITCH);
				const decay = Math.exp(-dt * 6.5);
				velYaw *= decay;
				velPitch *= decay;
			}
		}

		renderFrame();

		if (needsLoop()) {
			rafId = window.requestAnimationFrame(tick);
		}
	};

	const syncLoop = () => {
		if (needsLoop()) {
			if (rafId === null) {
				lastFrame = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		} else {
			stopLoop();
			if (isActive) renderFrame();
		}
	};

	const onPointerDown = (e: PointerEvent) => {
		if (e.button !== 0 && e.pointerType === "mouse") return;
		dragging = true;
		pointerId = e.pointerId;
		lastX = e.clientX;
		lastY = e.clientY;
		dragMoved = 0;
		velYaw = 0;
		velPitch = 0;
		canvas.classList.add("is-grabbing");
		try {
			canvas.setPointerCapture(e.pointerId);
		} catch {
			// Ignore capture errors on synthetic events
		}
		syncLoop();
	};

	const onPointerMove = (e: PointerEvent) => {
		if (!dragging || e.pointerId !== pointerId) return;
		const dx = e.clientX - lastX;
		const dy = e.clientY - lastY;
		lastX = e.clientX;
		lastY = e.clientY;
		dragMoved += Math.hypot(dx, dy);

		const dYaw = -dx * 0.0085;
		const dPitch = dy * 0.0065;
		yaw += dYaw;
		pitch = clamp(pitch + dPitch, MIN_PITCH, MAX_PITCH);

		if (!reducedMotionQuery.matches) {
			velYaw = dYaw * 55;
			velPitch = dPitch * 55;
		}
		renderFrame();
	};

	const handlePropClick = (clientX: number, clientY: number) => {
		const rect = canvas.getBoundingClientRect();
		const px = clientX - rect.left;
		const py = clientY - rect.top;
		for (let i = hitRegions.length - 1; i >= 0; i--) {
			const hit = hitRegions[i]!;
			if (Math.hypot(px - hit.cx, py - hit.cy) <= hit.r) {
				if (hit.id === "ide") compileProgress = 0;
				else if (hit.id === "server") serverPower = !serverPower;
				else if (hit.id === "duck") duckBounce = 1;
				else if (hit.id === "mug") steamBoost = 1;
				renderFrame();
				return;
			}
		}
	};

	const endDrag = (e: PointerEvent, allowClick: boolean) => {
		if (!dragging || e.pointerId !== pointerId) return;
		dragging = false;
		canvas.classList.remove("is-grabbing");
		try {
			if (canvas.hasPointerCapture(e.pointerId)) {
				canvas.releasePointerCapture(e.pointerId);
			}
		} catch {
			// Ignore release errors
		}
		pointerId = null;

		if (allowClick && dragMoved < 6) {
			velYaw = 0;
			velPitch = 0;
			handlePropClick(e.clientX, e.clientY);
		} else if (reducedMotionQuery.matches) {
			velYaw = 0;
			velPitch = 0;
		}
		syncLoop();
	};

	const onPointerUp = (e: PointerEvent) => endDrag(e, true);
	const onPointerCancel = (e: PointerEvent) => endDrag(e, false);

	const onKeyDown = (e: KeyboardEvent) => {
		const stepYaw = 0.14;
		const stepPitch = 0.09;
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			yaw -= stepYaw;
			renderFrame();
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			yaw += stepYaw;
			renderFrame();
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			pitch = clamp(pitch + stepPitch, MIN_PITCH, MAX_PITCH);
			renderFrame();
		} else if (e.key === "ArrowDown") {
			e.preventDefault();
			pitch = clamp(pitch - stepPitch, MIN_PITCH, MAX_PITCH);
			renderFrame();
		} else if (e.key === "0") {
			e.preventDefault();
			yaw = DEFAULT_YAW;
			pitch = DEFAULT_PITCH;
			velYaw = 0;
			velPitch = 0;
			renderFrame();
		}
	};

	canvas.addEventListener("pointerdown", onPointerDown);
	canvas.addEventListener("pointermove", onPointerMove);
	canvas.addEventListener("pointerup", onPointerUp);
	canvas.addEventListener("pointercancel", onPointerCancel);
	canvas.addEventListener("keydown", onKeyDown);

	const resizeObserver = new ResizeObserver(() => {
		resizeCanvas();
		renderFrame();
	});
	resizeObserver.observe(canvas);

	const intersectionObserver = new IntersectionObserver((entries) => {
		const entry = entries[0];
		if (!entry) return;
		isVisible = entry.isIntersecting;
		syncLoop();
	});
	intersectionObserver.observe(canvas);

	const onVisibilityChange = () => {
		isTabVisible = !document.hidden;
		syncLoop();
	};
	document.addEventListener("visibilitychange", onVisibilityChange);
	reducedMotionQuery.addEventListener("change", syncLoop);

	const themeObserver = new MutationObserver(() => {
		tokens = resolveStyleGuideTokens(canvas.parentElement ?? document.documentElement);
		theme = buildTheme(tokens);
		renderFrame();
	});
	themeObserver.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	});

	resizeCanvas();
	renderFrame();
	syncLoop();

	return {
		setActive(active: boolean) {
			isActive = active;
			syncLoop();
		},
		destroy() {
			isActive = false;
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			themeObserver.disconnect();
			document.removeEventListener("visibilitychange", onVisibilityChange);
			reducedMotionQuery.removeEventListener("change", syncLoop);
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", onPointerUp);
			canvas.removeEventListener("pointercancel", onPointerCancel);
			canvas.removeEventListener("keydown", onKeyDown);
		},
	};
}
